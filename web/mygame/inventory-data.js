/*
 * INVENTORY DATA -- read by inventory.js, same relationship lorebook-data.js has to
 * lorebook.js. This is a static catalog: display text (name/description/category) for
 * every "carried gear" item, since ChoiceScript only stores a has_x boolean for each one
 * (see choicescript_stats.txt's "CARRIED GEAR & SATCHEL" section) -- the flavor text
 * itself only exists as literal strings in that scene, not as a stat, so it has to be
 * duplicated here once rather than parsed out of rendered game text.
 *
 * The "Equipped Loadout" slots are NOT duplicated the same way -- weapon_desc, armor_desc,
 * head_desc, etc. are themselves plain live stats (computed by equipment.txt's
 * apply_<slot>_loadout labels), so EQUIPPED_SLOTS below just names which stat fields to
 * read, and inventory.js reads them live off window.stats with zero duplicated text.
 *
 * `owned`/`equipped`/`badge`/`description` may be a plain value or a function(s) that
 * takes the live stats object, same convention as lorebook-data.js's `unlock`/`body`.
 */
(typeof window !== "undefined" ? window : global).INVENTORY = {   // global in the node test harnesses, which read the load rules through *script
  categories: [
    { id: "weapons", label: "Weapons" },
    { id: "apparel", label: "Apparel" },
    { id: "accessories", label: "Accessories & Trinkets" },
    { id: "mounts", label: "Mount" },
    { id: "valuables", label: "Valuables" },
    { id: "provisions", label: "Provisions & Trail Gear" },
    { id: "documents", label: "Documents & Leverage" },
    { id: "consumables", label: "Consumables" },
    { id: "misc", label: "Misc" }
  ],

  // Always-present gear slots, shown regardless of any has_x flag. `stat` names the
  // live field(s) inventory.js reads off window.stats -- see its render code for how
  // each shape (weapon/armor/plain/ring/shield/attune) is displayed.
  // `bucket` (+ `ringSlot` for rings) names which EquipmentEngine slot this is.
  //
  // `swappable: true` is the ONLY thing that turns a slot's control on -- and it's set
  // to match the equip choices the game has always offered (the Dossier's codex_equipment_* pages, removed 2026-10-21, listed exactly these) EXACTLY, not by what
  // EquipmentEngine could technically do. That list (read it before touching this one):
  //   - Weapon: "switch back to starting" (ALWAYS offered) + has_x alternates. Never
  //     offers "unarmed" -- that's a narrative-only state, not a player action.
  //   - Head: "switch back to your ORIGIN's default" (arming_cap/camo_hood/scholar_coif,
  //     ALWAYS offered) + has_x alternates. Never offers "bare head".
  //   - Shield: a toggle (has_shield gates it, not ownership of an id).
  //   - Sidearm: no direct picker at all -- only the "swap with weapon" action (its own
  //     button below, not this per-slot control).
  //   - Armor: "switch back to starting" + has_x alternates (Halda's Forge armor), as of the Port Valen forge.
  //   - Cloak: "switch back to your ORIGIN's cloak" (wool_mantle/camo_cloak/weather_cloak, ALWAYS
  //     offered) + has_x alternates (Talia's oiled cloak), as of the exposure traits (calendar.txt
  //     cloak_traits). Never offers "no cloak".
  //   - Hands, Waist, Feet: "switch back to your ORIGIN's piece" (ALWAYS offered) + has_x alternates (the
  //     tailor's stock, Talia's and Brant's boots, Rorik's camp gifts), as of the Gilt Needle. Never "bare".
  //   - Neck, Rings: NO equip choice in the real menu
  //     (apparel is explicitly commented "Cosmetic" there; accessories only ever gains
  //     one-way neck pieces, which aren't modeled here yet -- manage it from the
  //     Dossier). Building a swap control for slots that were never a player-facing
  //     ability produced a real dead end (a slot with only one candidate collapses to no
  //     control at all once you leave that candidate) -- see the git history on this file
  //     for what that bug looked like. Don't re-add `swappable` to these without ALSO
  //     checking whether the real menu has grown a matching choice for that slot.
  //
  // `always(s)` (weapon, head) returns id(s) that must appear in the dropdown regardless
  // of has_x ownership, mirroring the menu's own "switch back to X" option.
  equippedSlots: [
    {
      label: "Primary Weapon", shape: "weapon", desc: "weapon_desc", dmg: "weapon_damage", bucket: "weapon",
      swappable: true, always: function () { return ["starting"]; }
    },
    { label: "Sidearm", shape: "weapon", desc: "sidearm_desc", dmg: "sidearm_damage", bucket: "sidearm" },
    {
      label: "Armor", shape: "armor", desc: "armor_desc", armorType: "armor_type", bucket: "armor",
      swappable: true, always: function () { return ["starting"]; }
    },
    { label: "Shield", shape: "shield", bucket: "shield", swappable: true },
    {
      label: "Head", shape: "headwear", desc: "head_desc", ac: "head_ac", isArmor: "head_is_armor", bucket: "head",
      swappable: true,
      always: function (s) {
        return ["none"];   // nobody starts in headwear; a hat or helm can always come off (equipment.txt apply_head_loadout)
      }
    },
    {
      label: "Cloak", shape: "plain", desc: "cloak_desc", bucket: "cloak",
      swappable: true,
      always: function (s) {
        return ["starting_cloak"];   // the same plain cloak for every origin (equipment.txt apply_cloak_loadout)
      }
    },
    {
      label: "Hands", shape: "plain", desc: "hands_desc", bucket: "hands",
      swappable: true,
      always: function (s) {
        return ["starting_gloves"];   // the same plain gloves for every origin (equipment.txt apply_hands_loadout)
      }
    },
    {
      label: "Waist", shape: "plain", desc: "waist_desc", bucket: "waist",
      swappable: true,
      always: function (s) {
        return ["starting_belt"];   // the same leather belt for every origin (equipment.txt apply_waist_loadout)
      }
    },
    {
      label: "Feet", shape: "plain", desc: "feet_desc", bucket: "feet",
      swappable: true,
      always: function (s) {
        return ["starting_boots"];   // the same plain boots for every origin (equipment.txt apply_feet_loadout)
      }
    },
    // Neck and rings became swappable 2026-10-02 (the dossier already offers neck pieces; rings had no menu at all and were only ever put on by the story).
    // Both can be taken off: "none" is a bare throat or finger. A neck is not offered the way back while the Hearthstone is attuned (that is broken with its
    // own option, which ChoiceScript carries out because it changes CON and max HP).
    {
      label: "Neck", shape: "plain", desc: "neck_desc", bucket: "neck", swappable: true,
      always: function (s) { return truthy(s.hearthstone_attuned) ? [] : ["none"]; }
    },
    { label: "Ring (1)", shape: "plain", desc: "ring1_desc", bucket: "ring", ringSlot: "1", swappable: true, always: function () { return ["none"]; } },
    { label: "Ring (2)", shape: "plain", desc: "ring2_desc", bucket: "ring", ringSlot: "2", swappable: true, always: function () { return ["none"]; } }
  ],

  // GEN:BEGIN load_config -- generated by tools/gen_gear.js from tools/gear_catalog.json (capacity, coin_weights, starting_weights); edit the catalog, not this block
  load: {"capacityBase":0,"capacityPerStr":15,"capacityHorse":0,"containers":[{"id":"saddlebags","name":"Saddlebags","capacity":480,"needs":"has_horse","page":"","needsReason":"Your horse is not with you.","at":"horse_where","atReason":"With your horse at {place}.","dungeon":"waits","rider":true,"stationary":false,"note":""},{"id":"lead_bags","name":"Lead Bags","capacity":480,"needs":"mount_led_on","page":"","needsReason":"You are leading no mount.","at":"","atReason":"","dungeon":"waits","rider":false,"stationary":false,"note":"C8b (MECHANIC_IDEAS.md, Mount roster): the bags of the mount on the lead rein. inventory.js names it for the led mount and sizes it by its kind; mount-data.js moves what is in it to and from the mount record when the lead is taken up or let go."},{"id":"lantern_lane","name":"Lantern Lane Storage","capacity":400,"needs":"mw_holding_storage_upgrade","page":"stow_page_lantern_lane","needsReason":"You are not at No. 7 Lantern Lane.","at":"","atReason":"","dungeon":"waits","rider":false,"stationary":true,"note":""},{"id":"thorne_hall","name":"Thorne Hall Chest","capacity":200,"needs":"adc_th_been_up","page":"stow_page_thorne_hall","needsReason":"You are not in your room at Thorne Hall.","at":"","atReason":"","dungeon":"waits","rider":false,"stationary":true,"note":""},{"id":"camp","name":"Camp Stash","capacity":50,"needs":"","page":"stow_page_camp","needsReason":"Your camp is not here.","at":"","atReason":"","dungeon":"","rider":false,"stationary":true,"note":""}],"overPctPerPoint":1,"overPctCap":50,"ceilingMult":2,"coin":{"copper":0.02,"silver":0.02,"gold":0.02},"body":{"human":160,"halfling":40,"elf":120,"dwarf":150,"tiefling":150,"hexblood":150,"half_orc":200,"default":160},"starting":{"armor":{"simple clothes":3,"barbarian clothes":4,"leather armor":10,"scale mail":45},"weapons":{"dagger":1,"longsword":3,"broadaxe":7,"quarterstaff":4,"shortbow":2,"falchion":3},"sidearms":{"ash_spear":3,"hand_crossbow":3,"matched_dagger":1},"sidearm_by_class":{"fighter":"ash_spear","barbarian":"ash_spear","wizard":"hand_crossbow","warlock":"hand_crossbow","rogue":"matched_dagger","bard":"matched_dagger","ranger":"matched_dagger"},"clothing":{"starting_cloak":3,"starting_gloves":0.5,"starting_belt":1,"starting_boots":3}}},
  // GEN:END load_config

  items: [
    // GEN:BEGIN gear_items -- generated by tools/gen_gear.js from tools/gear_catalog.json; edit the catalog, not this block
    {
      id: "timber_axe", category: "weapons", owned: "has_timber_axe", slot: "Weapon",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_timber_axe) || 0); return "Battleaxe" + (n > 1 ? " ×" + n : ""); },
      description: "Broad-bearded one-handed war axe of dark forged iron on a pale ash haft.",
      traits: "1d8 Slashing, Versatile (1d10)",
      badge: function (s) { return s.equipped_weapon_id === "timber_axe" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "timber_axe" }
    },
    {
      id: "stiletto", category: "weapons", owned: "has_stiletto", slot: "Weapon",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_stiletto) || 0); return "Stiletto" + (n > 1 ? " ×" + n : ""); },
      description: "Slender square-section dark-steel thrusting dagger with a needle point and cord-wrapped grip.",
      traits: "1d4 Piercing, Finesse",
      badge: function (s) { return s.equipped_weapon_id === "stiletto" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "stiletto" }
    },
    {
      id: "road_club", category: "weapons", owned: "has_road_club", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_road_club) || 0); return "Wooden Club" + (n > 1 ? " ×" + n : ""); },
      description: "Knotted dark hardwood club banded with hammered iron at the head.",
      traits: "1d4 Bludgeoning, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "road_club" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "road_club" }
    },
    {
      id: "cord_sling", category: "weapons", owned: "has_cord_sling", slot: "Weapon",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cord_sling) || 0); return "Cord Sling" + (n > 1 ? " ×" + n : ""); },
      description: "Braided brown hemp cord sling with a worn leather stone pouch.",
      traits: "1d4 Bludgeoning, Ranged, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "cord_sling" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "cord_sling" }
    },
    {
      id: "hunting_bow", category: "weapons", owned: "has_hunting_bow", slot: "Weapon, two-handed",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hunting_bow) || 0); return "Hunting Bow" + (n > 1 ? " ×" + n : ""); },
      description: "Plain reddish-brown yew stave bow strung with waxed hemp.",
      traits: "1d6 Piercing, Ranged, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "hunting_bow" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "hunting_bow" }
    },
    {
      id: "iron_crowbar", category: "provisions", owned: "has_iron_crowbar",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_crowbar) || 0); return "Iron Prybar" + (n > 1 ? " ×" + n : ""); },
      description: "Three-foot octagonal bar of dark cold-forged iron with a curved claw, chisel heel, and tempered wedges."
    },
    {
      id: "torvald_iron_sallet", category: "apparel", owned: "has_torvald_iron_sallet", slot: "Head",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_torvald_iron_sallet) || 0); return "Iron Skullcap" + (n > 1 ? " ×" + n : ""); },
      description: "Plain riveted dark-steel skullcap with a small smith's touchmark stamped at the brow.",
      traits: "+1 AC, Counts as Armor; rain -10%, heat +10%",
      badge: function (s) { return s.equipped_head_id === "torvald_iron_sallet" ? "Equipped, +1 AC" : "Stowed"; },
      equip: { slot: "head", id: "torvald_iron_sallet" }
    },
    {
      id: "torvald_hide_cap", category: "apparel", owned: "has_torvald_hide_cap", slot: "Head",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_torvald_hide_cap) || 0); return "Leather Watch Cap" + (n > 1 ? " ×" + n : ""); },
      description: "Close-fitting stiffened dark-brown leather skullcap.",
      traits: "Weather wear: cold -10%, rain -5%",
      badge: function (s) { return s.equipped_head_id === "torvald_hide_cap" ? "Equipped" : "Stowed"; },
      equip: { slot: "head", id: "torvald_hide_cap" }
    },
    {
      id: "brigandine", category: "apparel", owned: "has_brigandine", slot: "Body armor",
      weight: 20, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_brigandine) || 0); return "Studded Gambeson" + (n > 1 ? " ×" + n : ""); },
      description: "Drab olive-brown quilted wool-and-canvas coat with rows of dull iron studs sewn between the layers.",
      traits: "Medium Armor: AC 13 + DEX, max +2; cold -20%, rain -10%, heat +20%",
      badge: function (s) { return s.equipped_armor_id === "brigandine" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "brigandine" }
    },
    {
      id: "chain_jack", category: "apparel", owned: "has_chain_jack", slot: "Body armor",
      weight: 20, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_chain_jack) || 0); return "Iron Chain Shirt" + (n > 1 ? " ×" + n : ""); },
      description: "Oiled grey iron mail shirt of hand-closed rings over dark grey wool lining, doubled at neck and hips.",
      traits: "Medium Armor: AC 13 + DEX, max +2; cold -10%, rain -5%, heat +15%",
      badge: function (s) { return s.equipped_armor_id === "chain_jack" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "chain_jack" }
    },
    {
      id: "plate_harness", category: "apparel", owned: "has_plate_harness", slot: "Body armor",
      weight: 65, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_plate_harness) || 0); return "Iron Plate Harness" + (n > 1 ? " ×" + n : ""); },
      description: "Overlapping burnished-iron plates riveted over a dark mail coat, with hinged shoulders and lapped hip plates.",
      traits: "Heavy Armor: AC 18, no DEX bonus; cold -15%, rain -20%, heat +35%",
      badge: function (s) { return s.equipped_armor_id === "plate_harness" ? "Worn, Heavy Armor" : "Stowed"; },
      equip: { slot: "armor", id: "plate_harness" }
    },
    {
      id: "warming_liniment", category: "consumables", owned: "has_warming_liniment",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_warming_liniment) || 0); return "Warming Liniment" + (n > 1 ? " ×" + n : ""); },
      description: "Waxed-paper twist of grey camphor-and-thyme tallow for stiff joints.",
      badge: function (s) { return "+1 STR for 12 hours" + (function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Warming Liniment") return true; } return false; }(s) ? " · active, using it refreshes" : ""); },
      useLabel: function (s) { return function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Warming Liniment") return true; } return false; }(s) ? "Refresh" : "Use"; },
      use: true
    },
    {
      id: "clear_head_draught", category: "consumables", owned: "has_clear_head_draught",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_clear_head_draught) || 0); return "Clear-Head Draught" + (n > 1 ? " ×" + n : ""); },
      description: "Corked glass bottle of clear amber pine-and-mint tonic with a sharp bitter scent.",
      badge: function (s) { return "+1 WIS for 12 hours" + (function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Clear-Head Draught") return true; } return false; }(s) ? " · active, using it refreshes" : ""); },
      useLabel: function (s) { return function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Clear-Head Draught") return true; } return false; }(s) ? "Refresh" : "Use"; },
      use: true
    },
    {
      id: "philter_of_remembrance", category: "consumables", owned: "has_philter_of_remembrance",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_philter_of_remembrance) || 0); return "Philter of Remembrance" + (n > 1 ? " ×" + n : ""); },
      description: "Small rope-necked glass flask of slowly swirling pink-and-violet scent that stirs vivid memories.",
      badge: function (s) { return "+1 CHA for 4 hours" + (function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Philter of Remembrance") return true; } return false; }(s) ? " · active, using it refreshes" : ""); },
      useLabel: function (s) { return function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === "Philter of Remembrance") return true; } return false; }(s) ? "Refresh" : "Use"; },
      use: true
    },
    {
      id: "althea_phial", category: "consumables", owned: "has_althea_phial",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_althea_phial) || 0); return "Saint Althea's Water" + (n > 1 ? " ×" + n : ""); },
      description: "Wax-stoppered clay flask of clear, faintly herbal blessed cistern-water steeped with wild angelica and mountain arnica.",
      badge: "Restores 2d4+2 HP",
      use: true
    },
    {
      id: "linen_bandage", category: "consumables", owned: "has_linen_bandage",
      weight: 0.2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_linen_bandage) || 0); return "Linen Bandage" + (n > 1 ? " ×" + n : ""); },
      description: "Clean strip of white boiled linen rolled tight around a green comfrey leaf pad and tied with thread.",
      badge: "+1 HP from your next sleep",
      use: true
    },
    {
      id: "lye_soap", category: "consumables", owned: "has_lye_soap",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lye_soap) || 0); return "Lye Soap" + (n > 1 ? " ×" + n : ""); },
      description: "Brown-paper twist of grey lye-soap shavings, enough for one wash by a stream or the shore.",
      badge: "Hygiene back to Clean, with water at hand",
      use: true
    },
    {
      id: "trail_rations", category: "consumables", owned: "has_trail_rations",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_trail_rations) || 0); return "Trail Rations" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth-wrapped hard pale biscuit, dark dried sausage, and wrinkled raisins, a full meal for the road.",
      badge: "Clears hunger, like a meal",
      use: true
    },
    {
      id: "heartwood_fruit", category: "consumables", owned: "has_heartwood_fruit",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_heartwood_fruit) || 0); return "Heartwood Fruit" + (n > 1 ? " ×" + n : ""); },
      description: "Small pale cream-colored fruit, firm and smooth as a river stone, from the old tree in the Longshade.",
      badge: "One training session, once a day",
      use: true
    },
    {
      id: "honey", category: "provisions", owned: "has_honey",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_honey) || 0); return "Honey" + (n > 1 ? " ×" + n : ""); },
      description: "Small wax-sealed stoneware jar of clear amber honey, for the pot, pastry, or market stall."
    },
    {
      id: "honeycomb", category: "consumables", owned: "has_honeycomb",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_honeycomb) || 0); return "Honeycomb" + (n > 1 ? " ×" + n : ""); },
      description: "Slab of dark-gold wild honeycomb wrapped in broad green leaves.",
      badge: "Holds off about 9 hours of hunger",
      use: true
    },
    {
      id: "boar_meat", category: "provisions", owned: "has_boar_meat",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_boar_meat) || 0); return "Pork Meat" + (n > 1 ? " ×" + n : ""); },
      description: "Leaf-wrapped haunch of dark, close-grained wild pork for the fire or a trapper's trade."
    },
    {
      id: "venison", category: "provisions", owned: "has_venison",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_venison) || 0); return "Venison" + (n > 1 ? " ×" + n : ""); },
      description: "Leaf-wrapped haunch of lean dark-red elk venison for the fire or a trapper's trade."
    },
    {
      id: "beef", category: "provisions", owned: "has_beef",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_beef) || 0); return "Beef" + (n > 1 ? " ×" + n : ""); },
      description: "Waxed-paper parcel of dark-red butchered beef off the autumn drove, for the pot."
    },
    {
      id: "barley_loaf", category: "consumables", owned: "has_barley_loaf",
      weight: 0.75, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_barley_loaf) || 0); return "Bread" + (n > 1 ? " ×" + n : ""); },
      description: "Dense dark-crusted loaf of barley and oat flour from a village oven.",
      badge: "Holds off about 12 hours of hunger",
      use: true
    },
    {
      id: "grain", category: "provisions", owned: "has_grain",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_grain) || 0); return "Grain" + (n > 1 ? " ×" + n : ""); },
      description: "Tied two-pound burlap sack of dry golden-tan whole grain, clean from the threshing floor."
    },
    {
      id: "cheese", category: "consumables", owned: "has_cheese",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cheese) || 0); return "Cheese" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth-wrapped wedge of pale yellow sharp hard cheese coated in protective rind wax.",
      badge: "Holds off about 12 hours of hunger",
      use: true
    },
    {
      id: "butter", category: "provisions", owned: "has_butter",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_butter) || 0); return "Butter" + (n > 1 ? " ×" + n : ""); },
      description: "Pale yellow salted block of churned village butter wrapped in damp muslin."
    },
    {
      id: "animal_fat", category: "provisions", owned: "has_animal_fat",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_animal_fat) || 0); return "Animal Fat" + (n > 1 ? " ×" + n : ""); },
      description: "White waxy slab of rendered lard or tallow set in a clay lid, for the pan, lamp, or leather."
    },
    {
      id: "orchard_apple", category: "consumables", owned: "has_orchard_apple",
      weight: 0.25, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_orchard_apple) || 0); return "Orchard Apple" + (n > 1 ? " ×" + n : ""); },
      description: "Firm green-and-red tart apple from a hedgerow orchard, rubbed clean.",
      badge: "Holds off about 6 hours of hunger",
      use: true
    },
    {
      id: "grapes", category: "consumables", owned: "has_grapes",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_grapes) || 0); return "Grapes" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy bunch of dark purple vineyard grapes, dusty with natural bloom.",
      badge: "Holds off about 5 hours of hunger",
      use: true
    },
    {
      id: "wine", category: "provisions", owned: "has_wine",
      weight: 20, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wine) || 0); return "Wine Cask" + (n > 1 ? " ×" + n : ""); },
      description: "Small iron-hooped oak cask of red vineyard wine, its staves stained dark around the bung."
    },
    {
      id: "olives", category: "consumables", owned: "has_olives",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_olives) || 0); return "Olives" + (n > 1 ? " ×" + n : ""); },
      description: "Small clay pot of brined green olives packed tight with a sprig of bitter herb.",
      badge: "Holds off about 4 hours of hunger",
      use: true
    },
    {
      id: "oil", category: "provisions", owned: "has_oil",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_oil) || 0); return "Olive Oil" + (n > 1 ? " ×" + n : ""); },
      description: "Wax-stoppered two-handled clay jar of pale golden pressed olive oil."
    },
    {
      id: "flax", category: "provisions", owned: "has_flax",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_flax) || 0); return "Flax" + (n > 1 ? " ×" + n : ""); },
      description: "Twine-bound bale of pale silky retted flax fibre, combed straight for the loom."
    },
    {
      id: "linen", category: "provisions", owned: "has_linen",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_linen) || 0); return "Linen Cloth" + (n > 1 ? " ×" + n : ""); },
      description: "Folded bolt of pale off-white close-woven linen cloth, cut fresh from the loom."
    },
    {
      id: "root_vegetable_bundle", category: "provisions", owned: "has_root_vegetable_bundle",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_root_vegetable_bundle) || 0); return "Root-Vegetable Bundle" + (n > 1 ? " ×" + n : ""); },
      description: "String-tied bundle of scrubbed orange carrots and pale purple-topped turnips for the pot."
    },
    {
      id: "farm_eggs", category: "provisions", owned: "has_farm_eggs",
      weight: 0.75, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_farm_eggs) || 0); return "Eggs" + (n > 1 ? " ×" + n : ""); },
      description: "Six speckled brown eggs cushioned in dry straw inside a lidded chip basket."
    },
    {
      id: "onions", category: "provisions", owned: "has_onions",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_onions) || 0); return "Onions" + (n > 1 ? " ×" + n : ""); },
      description: "Four dry coppery-skinned onions braided together by their papery stems."
    },
    {
      id: "potatoes", category: "provisions", owned: "has_potatoes",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_potatoes) || 0); return "Potatoes" + (n > 1 ? " ×" + n : ""); },
      description: "Coarse cloth net of small waxy brown-skinned potatoes, scrubbed but still dusted with soil."
    },
    {
      id: "tomatoes", category: "provisions", owned: "has_tomatoes",
      weight: 0.75, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_tomatoes) || 0); return "Tomatoes" + (n > 1 ? " ×" + n : ""); },
      description: "Shallow chip basket of ripe red garden tomatoes for cooking down in a pot."
    },
    {
      id: "dressed_chicken", category: "provisions", owned: "has_dressed_chicken",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_dressed_chicken) || 0); return "Chicken Meat" + (n > 1 ? " ×" + n : ""); },
      description: "Plucked pale farm chicken wrapped in waxed paper and tied at the legs with twine."
    },
    {
      id: "fish", category: "provisions", owned: "has_fish",
      weight: 0.75, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fish) || 0); return "Fish" + (n > 1 ? " ×" + n : ""); },
      description: "Whole silver-scaled fish packed in coarse salt and damp straw for the pan or pot."
    },
    {
      id: "grey_pike", category: "provisions", owned: "has_grey_pike",
      weight: 3, stow: true, stack: true,
      cooksAs: "fish",
      name: function (s) { var n = 1 + (Number(s.spare_grey_pike) || 0); return "Grey Pike" + (n > 1 ? " ×" + n : ""); },
      description: "A long pike with a flat snout and pale markings along its olive-green sides."
    },
    {
      id: "lake_trout", category: "provisions", owned: "has_lake_trout",
      weight: 1.5, stow: true, stack: true,
      cooksAs: "fish",
      name: function (s) { var n = 1 + (Number(s.spare_lake_trout) || 0); return "Lake Trout" + (n > 1 ? " ×" + n : ""); },
      description: "A broad-bodied trout with silver sides and a dark back speckled with pale spots."
    },
    {
      id: "brook_trout", category: "provisions", owned: "has_brook_trout",
      weight: 0.75, stow: true, stack: true,
      cooksAs: "fish",
      name: function (s) { var n = 1 + (Number(s.spare_brook_trout) || 0); return "Brook Trout" + (n > 1 ? " ×" + n : ""); },
      description: "A small trout with red spots along its sides and white edges on its orange fins."
    },
    {
      id: "silver_eel", category: "provisions", owned: "has_silver_eel",
      weight: 1.5, stow: true, stack: true,
      cooksAs: "fish",
      name: function (s) { var n = 1 + (Number(s.spare_silver_eel) || 0); return "Silver Eel" + (n > 1 ? " ×" + n : ""); },
      description: "A long, slender eel with a dark back, silver sides and a tapering tail."
    },
    {
      id: "cabbage", category: "provisions", owned: "has_cabbage",
      weight: 1.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cabbage) || 0); return "Cabbage" + (n > 1 ? " ×" + n : ""); },
      description: "Firm round green field cabbage with dusty outer leaves, for soups, braises, and pickling."
    },
    {
      id: "pumpkin", category: "provisions", owned: "has_pumpkin",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pumpkin) || 0); return "Pumpkin" + (n > 1 ? " ×" + n : ""); },
      description: "Squat hard-rinded orange pumpkin with a dry curling stem, for roasting, stews, or storage."
    },
    {
      id: "hemp_rope", category: "provisions", owned: "has_hemp_rope",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hemp_rope) || 0); return "Hemp Rope" + (n > 1 ? " ×" + n : ""); },
      description: "Fifty feet of thumb-thick dark tarred hemp rope, coiled tight and tied off."
    },
    {
      id: "pitch_torch", category: "provisions", owned: "has_pitch_torch",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pitch_torch) || 0); return "Torch" + (n > 1 ? " ×" + n : ""); },
      description: "Pine stave bound with dark tarred rag and dipped black in pitch."
    },
    {
      id: "lamp_oil", category: "provisions", owned: "has_lamp_oil",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lamp_oil) || 0); return "Oil" + (n > 1 ? " ×" + n : ""); },
      description: "Stoppered dull-tin flask of clear pale lamp oil for lanterns."
    },
    {
      id: "hooded_lantern", category: "provisions", owned: "has_hooded_lantern",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hooded_lantern) || 0); return "Hooded Lantern" + (n > 1 ? " ×" + n : ""); },
      description: "Blackened iron lantern with amber horn windows and a sliding tin shutter."
    },
    {
      id: "tool_kit", category: "provisions", owned: "has_tool_kit",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_tool_kit) || 0); return "Repair Kit" + (n > 1 ? " ×" + n : ""); },
      description: "Rolled brown canvas pouch holding a claw hammer, chisel, awl, pliers, folding saw, and soft wire."
    },
    {
      id: "shovel", category: "provisions", owned: "has_shovel",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_shovel) || 0); return "Shovel" + (n > 1 ? " ×" + n : ""); },
      description: "Long-handled shovel with a flat dark-iron blade and a smooth worn ash handle."
    },
    {
      id: "lute", category: "provisions", owned: "has_lute",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lute) || 0); return "Lute" + (n > 1 ? " ×" + n : ""); },
      description: "Pear-bellied pale maple lute with seven gut strings, a worn pick-guard, and one mismatched wooden peg."
    },
    {
      id: "tinderbox", category: "provisions", owned: "has_tinderbox",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_tinderbox) || 0); return "Flint and Tinderbox" + (n > 1 ? " ×" + n : ""); },
      description: "Dented dull-tin box holding an iron striker, grey flint lump, and blackened char-cloth."
    },
    {
      id: "water_jug", category: "provisions", owned: "has_water_jug",
      weight: 1, stow: true, stack: true,
      held: { var: "jug_full", extra: 7, full: "full of water", empty: "empty" },
      traits: function (s) { var n = 1 + (Number(s.spare_water_jug) || 0), f = Math.max(0, Math.min(n, Number(s.jug_full) || 0)); return n === 1 ? (f ? "Full of water" : "Empty") : n + " jugs: " + f + " " + "full of water" + ", " + (n - f) + " empty"; },
      name: function (s) { var n = 1 + (Number(s.spare_water_jug) || 0); return "Water Jug" + (n > 1 ? " ×" + n : ""); },
      description: "Brown-glazed clay jug with a corded cork stopper and a leather-wrapped grip."
    },
    {
      id: "scroll_magic_missile", category: "consumables", owned: "has_scroll_magic_missile",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_magic_missile) || 0); return "Magic Missile Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Tight roll of cream paper tied with blue thread, its three lines dusted in silver.",
      badge: "Read in a fight: three darts of force that never miss"
    },
    {
      id: "scroll_healing_word", category: "consumables", owned: "has_scroll_healing_word",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_healing_word) || 0); return "Healing Word Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Folded slip of pale paper sealed with green wax, holding one bright line of script.",
      badge: "Read in a fight, as a bonus action: heal 2d4 plus your casting modifier"
    },
    {
      id: "scroll_mage_armor", category: "consumables", owned: "has_scroll_mage_armor",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_mage_armor) || 0); return "Mage Armor Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Long narrow pale scroll lettered in careful dark columns and tied with plain grey cord.",
      badge: "Read: base AC 13 + Dexterity for 24 hours, with no armor worn",
      use: true
    },
    {
      id: "scroll_bane", category: "consumables", owned: "has_scroll_bane",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_bane) || 0); return "Bane Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Curl of dark paper written in thin red ink.",
      badge: "Read in a fight: up to three foes make a Charisma save or are Baned for 10 rounds"
    },
    {
      id: "scroll_false_life", category: "consumables", owned: "has_scroll_false_life",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_false_life) || 0); return "False Life Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Stiff yellowed sheet rolled on a wooden spindle, lettered in ink pale as bone.",
      badge: "Read: 1d4 + 4 temporary hit points for 12 hours",
      use: true
    },
    {
      id: "scroll_detect_magic", category: "consumables", owned: "has_scroll_detect_magic",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_detect_magic) || 0); return "Detect Magic Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Narrow grey slip with a ring of script round a blank center.",
      badge: "Read where magic may lie: it stands in for the spell, once"
    },
    {
      id: "scroll_jump", category: "consumables", owned: "has_scroll_jump",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_jump) || 0); return "Jump Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Pale paper bearing one blue line that rises in a sharp curve.",
      badge: "Read where a leap is needed: it stands in for Jump, once"
    },
    {
      id: "scroll_speak_with_animals", category: "consumables", owned: "has_scroll_speak_with_animals",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_speak_with_animals) || 0); return "Animal Speech Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Brown scroll in looping script with a small inked bird.",
      badge: "Read where an animal may answer: it stands in for Speak with Animals, once"
    },
    {
      id: "scroll_charm_person", category: "consumables", owned: "has_scroll_charm_person",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_charm_person) || 0); return "Charm Person Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Soft pink-edged sheet in curling script.",
      badge: "Read where a conversation offers Charm Person: it stands in for the spell, once"
    },
    {
      id: "scroll_remove_curse", category: "consumables", owned: "has_scroll_remove_curse",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_remove_curse) || 0); return "Remove Curse Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Pale scroll sealed with white wax stamped with a broken chain.",
      badge: "Lifts a curse",
      use: true
    },
    {
      id: "scroll_grease", category: "consumables", owned: "has_scroll_grease",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_grease) || 0); return "Grease Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Greasy, finger-marked slip that smells of tallow.",
      badge: "Read in a fight: a slick under a foe and everything beside it, Dexterity save or fall"
    },
    {
      id: "scroll_burning_hands", category: "consumables", owned: "has_scroll_burning_hands",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_burning_hands) || 0); return "Burning Hands Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Scorched-edged strip of paper, warm to the touch.",
      badge: "Read in a fight: 3d6 fire to every foe beside you, Dexterity save for half"
    },
    {
      id: "scroll_thunderwave", category: "consumables", owned: "has_scroll_thunderwave",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_thunderwave) || 0); return "Thunderwave Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Tightly rolled strip of paper that hums faintly.",
      badge: "Read in a fight: 2d8 thunder to every foe beside you, Constitution save for half and a shove"
    },
    {
      id: "scroll_shatter", category: "consumables", owned: "has_scroll_shatter",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_shatter) || 0); return "Shatter Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Stiff strip of paper that rings when flicked.",
      badge: "Read in a fight: 3d8 thunder to a foe and every foe beside them, Constitution save for half"
    },
    {
      id: "scroll_web", category: "consumables", owned: "has_scroll_web",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_web) || 0); return "Web Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Tacky strip of paper that clings to the fingers.",
      badge: "Read in a fight: sticky webbing over a foe's ground, Dexterity save or Restrained, for as long as you hold concentration"
    },
    {
      id: "scroll_hold_person", category: "consumables", owned: "has_scroll_hold_person",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_hold_person) || 0); return "Hold Person Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Cold, stiff strip of paper that barely bends.",
      badge: "Read in a fight: a person in reach makes a Wisdom save or is Paralyzed, for as long as you hold concentration"
    },
    {
      id: "scroll_scorching_ray", category: "consumables", owned: "has_scroll_scorching_ray",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_scorching_ray) || 0); return "Scorching Ray Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Warm strip of paper with browned edges.",
      badge: "Read in a fight: three rays of fire, 2d6 each, at the foes you choose"
    },
    {
      id: "scroll_feather_fall", category: "consumables", owned: "has_scroll_feather_fall",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_feather_fall) || 0); return "Feather Fall Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Long, thin strip of paper that drifts instead of dropping.",
      badge: "Read where a long drop is coming: it stands in for Feather Fall, once"
    },
    {
      id: "scroll_disguise_self", category: "consumables", owned: "has_scroll_disguise_self",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_disguise_self) || 0); return "Disguise Self Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Square of paper whose ink changes shade as you look.",
      badge: "Read where another face would help: it stands in for Disguise Self, once"
    },
    {
      id: "scroll_chromatic_orb", category: "consumables", owned: "has_scroll_chromatic_orb",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_chromatic_orb) || 0); return "Chromatic Orb Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Rolled paper ending in a ring of six coloured inks.",
      badge: "Read in a fight: an orb of the element you name, 3d8 on a hit"
    },
    {
      id: "scroll_ice_knife", category: "consumables", owned: "has_scroll_ice_knife",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_ice_knife) || 0); return "Ice Knife Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Cold strip of paper with frost beaded on its ink.",
      badge: "Read in a fight: a shard of ice, 1d10 on a hit, then it bursts in 2d6 cold over the foe's spot"
    },
    {
      id: "scroll_ray_of_sickness", category: "consumables", owned: "has_scroll_ray_of_sickness",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_ray_of_sickness) || 0); return "Ray of Sickness Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Yellowed, sour-smelling strip of paper.",
      badge: "Read in a fight: a sickly ray, 2d8 poison on a hit, and the foe is Poisoned"
    },
    {
      id: "scroll_witch_bolt", category: "consumables", owned: "has_scroll_witch_bolt",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_witch_bolt) || 0); return "Witch Bolt Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper that lifts the hair on your arm.",
      badge: "Read in a fight: an arc of lightning, 2d12 on a hit, and it can strike again on later turns while you hold concentration"
    },
    {
      id: "scroll_sleep", category: "consumables", owned: "has_scroll_sleep",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_sleep) || 0); return "Sleep Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Soft, lavender-scented square of paper.",
      badge: "Read in a fight: a foe and those beside them make a Wisdom save or grow drowsy, then fall asleep"
    },
    {
      id: "scroll_hideous_laughter", category: "consumables", owned: "has_scroll_hideous_laughter",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_hideous_laughter) || 0); return "Hideous Laughter Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper covered in grinning doodles.",
      badge: "Read in a fight: a foe makes a Wisdom save or falls helpless with laughter, for as long as you hold concentration"
    },
    {
      id: "scroll_cure_wounds", category: "consumables", owned: "has_scroll_cure_wounds",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_cure_wounds) || 0); return "Cure Wounds Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Warm pale strip of paper carrying clean copper-colored script, comforting to hold.",
      badge: "Read in a fight: heal yourself or an ally beside you for 2d8"
    },
    {
      id: "scroll_armor_of_agathys", category: "consumables", owned: "has_scroll_armor_of_agathys",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_armor_of_agathys) || 0); return "Armor of Agathys Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Stiff, frost-rimed strip of paper.",
      badge: "Read in a fight: a casing of frost, 5 temporary hit points, and 5 cold to any foe that strikes you in melee"
    },
    {
      id: "scroll_blindness", category: "consumables", owned: "has_scroll_blindness",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_blindness) || 0); return "Blindness Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Heavily black-inked strip of paper.",
      badge: "Read in a fight: a foe you can see makes a Constitution save or is Blinded for up to ten rounds"
    },
    {
      id: "scroll_blur", category: "consumables", owned: "has_scroll_blur",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_blur) || 0); return "Blur Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper whose letters swim like heat haze.",
      badge: "Read in a fight: your outline smears, and attacks against you have disadvantage while you hold concentration"
    },
    {
      id: "scroll_mirror_image", category: "consumables", owned: "has_scroll_mirror_image",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_mirror_image) || 0); return "Mirror Image Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper with one line written three times.",
      badge: "Read in a fight: three copies of you appear, and a blow may strike one of them instead"
    },
    {
      id: "scroll_misty_step", category: "consumables", owned: "has_scroll_misty_step",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_misty_step) || 0); return "Misty Step Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Small slip of paper damp with silver mist.",
      badge: "Read in a fight: step through silver mist, a band away from the nearest foe, with no opportunity attack"
    },
    {
      id: "scroll_invisibility", category: "consumables", owned: "has_scroll_invisibility",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_invisibility) || 0); return "Invisibility Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper thin enough to see through.",
      badge: "Read in a fight: you vanish from every eye until you attack or cast, while you hold concentration"
    },
    {
      id: "scroll_ray_of_enfeeblement", category: "consumables", owned: "has_scroll_ray_of_enfeeblement",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_ray_of_enfeeblement) || 0); return "Ray of Enfeeblement Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Limp, greyish strip of paper.",
      badge: "Read in a fight: a black ray saps a foe's strength, and its blows grow weaker while you hold concentration"
    },
    {
      id: "scroll_cloud_of_daggers", category: "consumables", owned: "has_scroll_cloud_of_daggers",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_cloud_of_daggers) || 0); return "Cloud of Daggers Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper nicked all along its edges.",
      badge: "Read in a fight: spinning blades fill a foe's spot, 4d4 slashing now and again at each turn's end"
    },
    {
      id: "scroll_heat_metal", category: "consumables", owned: "has_scroll_heat_metal",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_heat_metal) || 0); return "Heat Metal Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Scorched strip of paper that smells of a forge.",
      badge: "Read in a fight: a foe's metal glows red-hot, 2d8 fire now and again on later turns while you hold concentration"
    },
    {
      id: "scroll_alarm", category: "consumables", owned: "has_scroll_alarm",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_alarm) || 0); return "Alarm Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Short strip of paper that rings faintly when flicked.",
      badge: "Read where you make camp: it stands in for Alarm, once"
    },
    {
      id: "scroll_comprehend_languages", category: "consumables", owned: "has_scroll_comprehend_languages",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_comprehend_languages) || 0); return "Comprehend Languages Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Rolled paper whose script changes each time you look.",
      badge: "Read over writing you cannot make out: it stands in for Comprehend Languages, once"
    },
    {
      id: "scroll_cause_fear", category: "consumables", owned: "has_scroll_cause_fear",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_cause_fear) || 0); return "Cause Fear Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Strip of paper inked in a coiling purple.",
      badge: "Read in a fight: a foe makes a Wisdom save or is Frightened"
    },
    {
      id: "scroll_expeditious_retreat", category: "consumables", owned: "has_scroll_expeditious_retreat",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scroll_expeditious_retreat) || 0); return "Expeditious Retreat Scroll" + (n > 1 ? " ×" + n : ""); },
      description: "Narrow strip of paper in a hurried, leaning hand.",
      badge: "Read in a fight: you Dash at once, and can Dash as a bonus action each turn while you hold concentration"
    },
    {
      id: "book_hearth_book", category: "misc", owned: "has_book_hearth_book",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_book_hearth_book) || 0); return "The Hearth Book" + (n > 1 ? " ×" + n : ""); },
      description: "Plain brown leather-bound cookbook with a cracked spine, its pale pages spotted with old grease.",
      badge: function (s) { var r = Number(s.book_hearth_book_read) || 0; return r >= 7 ? "Finished: its recipes are learned" : (r === 0 ? "Read an hour a day for 7 days" : "Read " + r + " of 7 days" + (Number(s.book_hearth_book_day) === Number(s.campaign_day) ? ", today's reading done" : "")); },
      useLabel: "Read",
      book: { days: 7, minutes: 60, read: "book_hearth_book_read", day: "book_hearth_book_day" },
      use: true
    },
    {
      id: "book_primer_of_wards", category: "misc", owned: "has_book_primer_of_wards",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_book_primer_of_wards) || 0); return "Primer of Wards" + (n > 1 ? " ×" + n : ""); },
      description: "Slim green cloth-bound herbal filled with hand-copied wards and faded ink drawings of plants.",
      badge: function (s) { var r = Number(s.book_primer_of_wards_read) || 0; return r >= 7 ? "Finished: its recipes are learned" : (r === 0 ? "Read an hour a day for 7 days" : "Read " + r + " of 7 days" + (Number(s.book_primer_of_wards_day) === Number(s.campaign_day) ? ", today's reading done" : "")); },
      useLabel: "Read",
      book: { days: 7, minutes: 60, read: "book_primer_of_wards_read", day: "book_primer_of_wards_day" },
      use: true
    },
    {
      id: "fishing_rod", category: "misc", owned: "has_fishing_rod",
      weight: 1.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fishing_rod) || 0); return "Fishing Rod" + (n > 1 ? " ×" + n : ""); },
      description: "Jointed pale ash rod with a cork grip, wooden reel of waxed line, and small tin of hooks.",
      badge: "Fish for an hour at a river, lake, stream or the shore: a Survival check for a catch",
      useLabel: "Fish",
      fishing: true,
      use: true
    },
    {
      id: "cooking_pot", category: "provisions", owned: "has_cooking_pot",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cooking_pot) || 0); return "Iron Cooking Pot" + (n > 1 ? " ×" + n : ""); },
      description: "Blackened lidded iron pot with a wire bail for cooking over a campfire."
    },
    {
      id: "dripping_roasted_boar", category: "consumables", owned: "has_dripping_roasted_boar",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_dripping_roasted_boar) || 0); return "Dripping-Roasted Boar" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth-wrapped thick slice of dark-roasted boar, glossy with seasoned brown dripping.",
      badge: "A full meal: +1 STR for 12 hours, +2 temporary HP",
      use: true
    },
    {
      id: "onion_seared_venison", category: "consumables", owned: "has_onion_seared_venison",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_onion_seared_venison) || 0); return "Onion-Seared Venison" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth-wrapped strips of dark-seared lean venison packed with a heap of soft caramelized brown onions.",
      badge: "A full meal: +1 DEX for 12 hours, +2 temporary HP",
      use: true
    },
    {
      id: "pot_braised_chicken", category: "consumables", owned: "has_pot_braised_chicken",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pot_braised_chicken) || 0); return "Pot-Braised Chicken and Roots" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth-wrapped quarter of golden-brown braised chicken with tender orange carrots and pale turnips.",
      badge: "A full meal: +1 CON for 12 hours, +2 temporary HP",
      use: true
    },
    {
      id: "riverfish_barley_pottage", category: "consumables", owned: "has_riverfish_barley_pottage",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_riverfish_barley_pottage) || 0); return "Riverfish and Barley Pottage" + (n > 1 ? " ×" + n : ""); },
      description: "Covered stoneware crock of thick pale pottage packed with flaked white riverfish and swollen barley.",
      badge: "A full meal: +1 CON for 10 hours, +2 temporary HP",
      use: true
    },
    {
      id: "tomato_riverfish_broth", category: "consumables", owned: "has_tomato_riverfish_broth",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_tomato_riverfish_broth) || 0); return "Tomato Riverfish Broth" + (n > 1 ? " ×" + n : ""); },
      description: "Stoppered clay crock of rich red tomato broth flecked with tender white riverfish.",
      badge: "A full meal: +1 WIS for 10 hours, +2 temporary HP",
      use: true
    },
    {
      id: "smoked_sausage_braise", category: "consumables", owned: "has_smoked_sausage_braise",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_smoked_sausage_braise) || 0); return "Pork and Cabbage Braise" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of soft pale-green cabbage braised in savory gravy with browned pork.",
      badge: "A full meal: +1 STR for 10 hours, +2 temporary HP",
      use: true
    },
    {
      id: "pumpkin_onion_soup", category: "consumables", owned: "has_pumpkin_onion_soup",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pumpkin_onion_soup) || 0); return "Pumpkin and Onion Soup" + (n > 1 ? " ×" + n : ""); },
      description: "Stoppered stoneware crock of thick bright-orange pumpkin and sweet onion soup.",
      badge: "A full meal: +1 WIS for 8 hours, +1 temporary HP",
      use: true
    },
    {
      id: "field_garden_stew", category: "consumables", owned: "has_field_garden_stew",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_field_garden_stew) || 0); return "Field-Garden Stew" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of orange carrots, pale turnips, and green cabbage in a thick brown broth.",
      badge: "A full meal: +1 CON for 8 hours, +1 temporary HP",
      use: true
    },
    {
      id: "honeyed_barley_porridge", category: "consumables", owned: "has_honeyed_barley_porridge",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_honeyed_barley_porridge) || 0); return "Honeyed Barley Porridge" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of firm pale-tan barley porridge marbled with glossy amber honey.",
      badge: "A full meal: +1 INT for 8 hours, +1 temporary HP",
      use: true
    },
    {
      id: "apple_barley_porridge", category: "consumables", owned: "has_apple_barley_porridge",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_apple_barley_porridge) || 0); return "Apple Barley Porridge" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of thick tan barley porridge studded with soft chunks of golden stewed apple.",
      badge: "A full meal: +1 CON for 8 hours, +1 temporary HP",
      use: true
    },
    {
      id: "acorn_truffle_pottage", category: "consumables", owned: "has_acorn_truffle_pottage",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_acorn_truffle_pottage) || 0); return "Acorn-Truffle Pottage" + (n > 1 ? " ×" + n : ""); },
      description: "Covered stoneware crock of rich dark-brown potato pottage flecked with earthy black acorn truffle.",
      badge: "A full meal: +1 INT for 12 hours, +2 temporary HP",
      use: true
    },
    {
      id: "brambleberry_barley_pudding", category: "consumables", owned: "has_brambleberry_barley_pudding",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_brambleberry_barley_pudding) || 0); return "Brambleberry Barley Pudding" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of dense pale barley pudding streaked dark purple with crushed brambleberries.",
      badge: "A full meal: +1 CHA for 12 hours, +2 temporary HP",
      use: true
    },
    {
      id: "buttered_potato_mash", category: "consumables", owned: "has_buttered_potato_mash",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_buttered_potato_mash) || 0); return "Buttered Potato Mash" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of smooth cream-white potato mash pooled with melted yellow salted butter.",
      badge: "A full meal: +1 DEX for 8 hours, +1 temporary HP",
      use: true
    },
    {
      id: "cheese_onion_soup", category: "consumables", owned: "has_cheese_onion_soup",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cheese_onion_soup) || 0); return "Cheese and Onion Soup" + (n > 1 ? " ×" + n : ""); },
      description: "Stoppered clay crock of rich brown onion soup sealed under a browned crust of melted yellow cheese.",
      badge: "A full meal: +1 CHA for 10 hours, +2 temporary HP",
      use: true
    },
    {
      id: "pork_potato_hash", category: "consumables", owned: "has_pork_potato_hash",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pork_potato_hash) || 0); return "Pork and Potato Hash" + (n > 1 ? " ×" + n : ""); },
      description: "Covered clay crock of diced browned pork and golden-crisp fried potato chunks.",
      badge: "A full meal: +1 STR for 10 hours, +2 temporary HP",
      use: true
    },
    {
      id: "chalk_sticks", category: "provisions", owned: "has_chalk_sticks",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_chalk_sticks) || 0); return "Chalk Sticks" + (n > 1 ? " ×" + n : ""); },
      description: "Six sticks of soft white chalk tied with string."
    },
    {
      id: "camp_kit", category: "provisions", owned: "has_camp_kit",
      weight: 25, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_camp_kit) || 0); return "Camp Kit" + (function () { var w = Number(s.camp_kit_wear) || 0; return w >= 16 ? " (Ragged)" : w >= 8 ? " (Worn)" : ""; })() + (n > 1 ? " ×" + n : ""); },
      description: "Rolled olive-grey wool bedroll wrapped around a drab canvas tent, wooden poles, pegs, bone needle, and waxed thread."
    },
    {
      id: "waxed_oilcloth", category: "provisions", owned: "has_waxed_oilcloth",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_waxed_oilcloth) || 0); return "Oilcloth Sheet" + (n > 1 ? " ×" + n : ""); },
      description: "Stiff dark-tan canvas square soaked in linseed oil and wax to turn rain."
    },
    {
      id: "lockpick_set", category: "provisions", owned: "has_lockpick_set",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lockpick_set) || 0); return "Lockpick Set" + (n > 1 ? " ×" + n : ""); },
      description: "Dark-brown leather roll holding slim steel picks, tension wrenches, and a hooked rake."
    },
    {
      id: "spectacles", category: "provisions", owned: "has_spectacles",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_spectacles) || 0); return "Spectacles" + (n > 1 ? " ×" + n : ""); },
      description: "Clear ground-glass lenses in a slender bent brass frame, kept in a slim leather case."
    },
    {
      id: "padlock", category: "provisions", owned: "has_padlock",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_padlock) || 0); return "Padlock and Key" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy dull-brass padlock with a hardened grey steel shackle and two iron keys on a cord."
    },
    {
      id: "door_bolt", category: "provisions", owned: "has_door_bolt",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_door_bolt) || 0); return "Door Bolt" + (n > 1 ? " ×" + n : ""); },
      description: "Black forged-iron slide-bolt with its keeper plate and four wood screws wrapped in cloth."
    },
    {
      id: "iron_manacles", category: "provisions", owned: "has_iron_manacles",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_manacles) || 0); return "Iron Manacles" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy hinged dark-iron cuffs joined by a short linked chain, with one iron key on a ring."
    },
    {
      id: "broadcloth_cloak", category: "apparel", owned: "has_broadcloth_cloak", slot: "Cloak",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_broadcloth_cloak) || 0); return "Traveler's Cloak" + (n > 1 ? " ×" + n : ""); },
      description: "Full-length cloak of stout undyed broadcloth.",
      traits: "Weather wear: cold -55%, rain -45%",
      badge: function (s) { return s.equipped_cloak_id === "broadcloth_cloak" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "broadcloth_cloak" }
    },
    {
      id: "storm_cape", category: "apparel", owned: "has_storm_cape", slot: "Cloak",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_storm_cape) || 0); return "Storm Cape" + (n > 1 ? " ×" + n : ""); },
      description: "Short dark-ochre waxed cape of canvas-backed wool rubbed shiny with beeswax.",
      traits: "Weather wear: cold -30%, rain -75%",
      badge: function (s) { return s.equipped_cloak_id === "storm_cape" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "storm_cape" }
    },
    {
      id: "winter_cloak", category: "apparel", owned: "has_winter_cloak", slot: "Cloak",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_winter_cloak) || 0); return "Winter Cloak" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy grey cloak lined in marten fur, with a tall collar.",
      traits: "Weather wear: cold -90%, rain -40%, heat +40%",
      badge: function (s) { return s.equipped_cloak_id === "winter_cloak" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "winter_cloak" }
    },
    {
      id: "summer_duster", category: "apparel", owned: "has_summer_duster", slot: "Cloak",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_summer_duster) || 0); return "Summer Duster" + (n > 1 ? " ×" + n : ""); },
      description: "Loose ankle-length coat of bleached off-white linen with wide sleeves and a vented back.",
      traits: "Weather wear: cold -10%, rain -30%, heat -60%",
      badge: function (s) { return s.equipped_cloak_id === "summer_duster" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "summer_duster" }
    },
    {
      id: "felt_hat", category: "apparel", owned: "has_felt_hat", slot: "Head",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_felt_hat) || 0); return "Felt Hat" + (n > 1 ? " ×" + n : ""); },
      description: "Pressed grey felt hat with a broad brim.",
      traits: "Weather wear: rain -15%, heat -25%",
      badge: function (s) { return s.equipped_head_id === "felt_hat" ? "Worn" : "Stowed"; },
      equip: { slot: "head", id: "felt_hat" }
    },
    {
      id: "fur_cap", category: "apparel", owned: "has_fur_cap", slot: "Head",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fur_cap) || 0); return "Fur Cap" + (n > 1 ? " ×" + n : ""); },
      description: "Close dark-brown wool cap with pale rabbit-fur ear flaps tied under the chin with a leather lace.",
      traits: "Weather wear: cold -20%",
      badge: function (s) { return s.equipped_head_id === "fur_cap" ? "Worn" : "Stowed"; },
      equip: { slot: "head", id: "fur_cap" }
    },
    {
      id: "sustaining_belt", category: "apparel", owned: "has_sustaining_belt", slot: "Waist",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_sustaining_belt) || 0); return "Sustaining Belt" + (n > 1 ? " ×" + n : ""); },
      description: "Wide belt faced with soft grey fur.",
      traits: "Needs less food: you starve a day later per point of CON modifier (at least one)",
      badge: function (s) { return s.equipped_waist_id === "sustaining_belt" ? "Worn" : "Stowed"; },
      equip: { slot: "waist", id: "sustaining_belt" }
    },
    {
      id: "grave_mantle", category: "apparel", owned: "has_grave_mantle", slot: "Cloak",
      weight: 4.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_grave_mantle) || 0); return "Draugr's Grave-Mantle" + (n > 1 ? " ×" + n : ""); },
      description: "Dark burial mantle, frost along the folds; once a day it holds you up when a blow should drop you.",
      traits: "Once a day, when a blow drops you to 0 HP: a CON save (DC 5 + the damage) leaves you standing at 1 HP",
      badge: function (s) { return s.equipped_cloak_id === "grave_mantle" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "grave_mantle" }
    },
    {
      id: "lined_gloves", category: "apparel", owned: "has_lined_gloves", slot: "Hands",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lined_gloves) || 0); return "Lined Gloves" + (n > 1 ? " ×" + n : ""); },
      description: "Supple russet-brown leather gloves lined with pale combed fleece and long cuffs.",
      traits: "Weather wear: cold -20%",
      badge: function (s) { return s.equipped_hands_id === "lined_gloves" ? "Worn" : "Stowed"; },
      equip: { slot: "hands", id: "lined_gloves" }
    },
    {
      id: "scholar_gloves", category: "apparel", owned: "has_scholar_gloves", slot: "Hands",
      weight: 0.5, stow: true, stack: false,
      name: "Lamplight Gloves",
      description: "Fine black kid gloves cut close for close work.",
      traits: "+1 INT",
      badge: function (s) { return s.equipped_hands_id === "scholar_gloves" ? "Worn" : "Stowed"; },
      equip: { slot: "hands", id: "scholar_gloves" },
      statBonus: true
    },
    {
      id: "masters_gloves", category: "apparel", owned: "has_masters_gloves", slot: "Hands",
      weight: 0.5, stow: true, stack: false,
      name: "Spellseeker Gloves",
      description: "Black kid gloves fitted finger by finger and stitched in silk.",
      traits: "+2 INT",
      badge: function (s) { return s.equipped_hands_id === "masters_gloves" ? "Worn" : "Stowed"; },
      equip: { slot: "hands", id: "masters_gloves" },
      statBonus: true
    },
    {
      id: "waxed_boots", category: "apparel", owned: "has_waxed_boots", slot: "Feet",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_waxed_boots) || 0); return "Rain Boots" + (n > 1 ? " ×" + n : ""); },
      description: "Knee-high dark-brown oiled calfskin boots with waxed seams.",
      traits: "Weather wear: cold -10%, rain -25%",
      badge: function (s) { return s.equipped_feet_id === "waxed_boots" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "waxed_boots" }
    },
    {
      id: "winter_boots", category: "apparel", owned: "has_winter_boots", slot: "Feet",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_winter_boots) || 0); return "Winter Boots" + (n > 1 ? " ×" + n : ""); },
      description: "Thick-soled dark-brown leather boots lined with grey pressed felt and laced high to a wool snow-cuff.",
      traits: "Weather wear: cold -25%",
      badge: function (s) { return s.equipped_feet_id === "winter_boots" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "winter_boots" }
    },
    {
      id: "dancing_slippers", category: "apparel", owned: "has_dancing_slippers", slot: "Feet",
      weight: 1, stow: true, stack: false,
      name: "Swallowstep Shoes",
      description: "Flat black kid shoes with a thin flexible sole.",
      traits: "+1 DEX",
      badge: function (s) { return s.equipped_feet_id === "dancing_slippers" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "dancing_slippers" },
      statBonus: true
    },
    {
      id: "wool_muffler", category: "apparel", owned: "has_wool_muffler", slot: "Neck",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_muffler) || 0); return "Wool Muffler" + (n > 1 ? " ×" + n : ""); },
      description: "Long knitted grey wool muffler.",
      traits: "Weather wear: cold -10%",
      badge: function (s) { return s.equipped_neck_id === "wool_muffler" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "wool_muffler" }
    },
    {
      id: "silk_neckcloth", category: "apparel", owned: "has_silk_neckcloth", slot: "Neck",
      weight: 0.2, stow: true, stack: false,
      name: "Silvertongue Cravat",
      description: "Dove-grey silk neckcloth folded in the Quarter fashion.",
      traits: "+1 CHA",
      badge: function (s) { return s.equipped_neck_id === "silk_neckcloth" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "silk_neckcloth" },
      statBonus: true
    },
    {
      id: "court_coat", category: "apparel", owned: "has_court_coat", slot: "Body armor",
      weight: 4, stow: true, stack: false,
      name: "Envoy's Court Coat",
      description: "Long-skirted charcoal wool coat with covered buttons and a dark silk lining, cut close through the shoulder.",
      traits: "Cloth armor: AC 10 + DEX; cold -25%, rain -10%; +2 CHA",
      badge: function (s) { return s.equipped_armor_id === "court_coat" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "court_coat" },
      statBonus: true
    },
    {
      id: "bramble_heart", category: "provisions", owned: "has_bramble_heart",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_bramble_heart) || 0); return "Gnarled Bramble Heart" + (n > 1 ? " ×" + n : ""); },
      description: "Fist-sized knot of black bramble grown into a warm heart; once a day it calls up Blight Twigs in a fight."
    },
    {
      id: "poisoners_robes", category: "apparel", owned: "has_poisoners_robes", slot: "Body armor",
      weight: 3, stow: true, stack: false,
      name: "Poisoner's Robes",
      description: "Dull green-black wool robes stitched at hem and cuff with faintly bitter dark thread.",
      traits: "Cloth armor: AC 10 + DEX; +1d4 to the poison damage of your spells; cold -10%, rain -10%",
      badge: function (s) { return s.equipped_armor_id === "poisoners_robes" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "poisoners_robes" }
    },
    {
      id: "longshade_quarterstaff", category: "weapons", owned: "has_longshade_quarterstaff", slot: "Weapon",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longshade_quarterstaff) || 0); return "Ash Quarterstaff" + (n > 1 ? " ×" + n : ""); },
      description: "Six-foot staff of straight-grained Longshade ash, planed round and oiled.",
      traits: "1d6 Bludgeoning, Versatile (1d8)",
      badge: function (s) { return s.equipped_weapon_id === "longshade_quarterstaff" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longshade_quarterstaff" }
    },
    {
      id: "longshade_spear", category: "weapons", owned: "has_longshade_spear", slot: "Weapon",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longshade_spear) || 0); return "Spear" + (n > 1 ? " ×" + n : ""); },
      description: "Seven-foot ash shaft with a leaf-bladed iron head.",
      traits: "1d6 Piercing, Reach, Versatile (1d8)",
      badge: function (s) { return s.equipped_weapon_id === "longshade_spear" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longshade_spear" }
    },
    {
      id: "longshade_shortbow", category: "weapons", owned: "has_longshade_shortbow", slot: "Weapon, two-handed",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longshade_shortbow) || 0); return "Shortbow" + (n > 1 ? " ×" + n : ""); },
      description: "Short ash stave bow backed with sinew and strung with waxed hemp.",
      traits: "1d6 Piercing, Ranged, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "longshade_shortbow" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longshade_shortbow" }
    },
    {
      id: "wooden_clogs", category: "apparel", owned: "has_wooden_clogs", slot: "Feet",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wooden_clogs) || 0); return "Wooden Clogs" + (n > 1 ? " ×" + n : ""); },
      description: "Deep-heeled pale ash-wood clogs carved from the block, tarred black inside the toe.",
      traits: "Weather wear: rain -15%",
      badge: function (s) { return s.equipped_feet_id === "wooden_clogs" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "wooden_clogs" }
    },
    {
      id: "iron_ore", category: "provisions", owned: "has_iron_ore",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_ore) || 0); return "Iron Ore" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy lumpy chunk of rusty-red iron ore, dusting the fingers with red grit."
    },
    {
      id: "limestone", category: "provisions", owned: "has_limestone",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_limestone) || 0); return "Limestone" + (n > 1 ? " ×" + n : ""); },
      description: "Six-pound chunk of pale chalk-dusted quarry limestone, for masonry or burning into lime."
    },
    {
      id: "iron_bar", category: "provisions", owned: "has_iron_bar",
      weight: 2.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_bar) || 0); return "Iron Bar" + (n > 1 ? " ×" + n : ""); },
      description: "Single hammer-marked rectangular bar of dark-grey wrought iron from a smith's rack."
    },
    {
      id: "longshade_timber", category: "provisions", owned: "has_longshade_timber",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longshade_timber) || 0); return "Timber" + (n > 1 ? " ×" + n : ""); },
      description: "Squared length of pale seasoned Longshade ash with both ends sealed in dark pitch."
    },
    {
      id: "charcoal", category: "provisions", owned: "has_charcoal",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_charcoal) || 0); return "Charcoal" + (n > 1 ? " ×" + n : ""); },
      description: "Coarse soot-smudged sack of light black Ashrun charcoal, smelling of the earth clamp."
    },
    {
      id: "salt", category: "provisions", owned: "has_salt",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_salt) || 0); return "Salt" + (n > 1 ? " ×" + n : ""); },
      description: "Hard-packed two-pound canvas sack of coarse salt, for curing and the cook-pot."
    },
    {
      id: "beeswax", category: "provisions", owned: "has_beeswax",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_beeswax) || 0); return "Beeswax" + (n > 1 ? " ×" + n : ""); },
      description: "Wrapped one-pound cake of clean golden beeswax, faintly honey-scented, for candles and sealing."
    },
    {
      id: "furs", category: "provisions", owned: "has_furs",
      weight: 1.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_furs) || 0); return "Furs" + (n > 1 ? " ×" + n : ""); },
      description: "Twine-tied bundle of soft russet fox and dark-brown marten pelts laid skin to skin."
    },
    {
      id: "leather", category: "provisions", owned: "has_leather",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_leather) || 0); return "Leather" + (n > 1 ? " ×" + n : ""); },
      description: "Tied stack of stiff bark-tanned leather hides in three shades of warm brown."
    },
    {
      id: "wool", category: "provisions", owned: "has_wool",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool) || 0); return "Wool" + (n > 1 ? " ×" + n : ""); },
      description: "Cloth sack of greasy off-white washed sheep's fleece, smelling faintly of the fold."
    },
    {
      id: "hemp", category: "provisions", owned: "has_hemp",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hemp) || 0); return "Hemp" + (n > 1 ? " ×" + n : ""); },
      description: "Twine-bound bale of pale golden-grey retted hemp fibre, combed straight for rope and coarse cloth."
    },
    {
      id: "ale", category: "provisions", owned: "has_ale",
      weight: 12, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_ale) || 0); return "Ale Cask" + (n > 1 ? " ×" + n : ""); },
      description: "Squat wax-bunged oak cask of brown barley ale, its staves still damp from the brewhouse."
    },
    {
      id: "clay", category: "provisions", owned: "has_clay",
      weight: 8, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_clay) || 0); return "Clay" + (n > 1 ? " ×" + n : ""); },
      description: "Coarse sacking holding cold, heavy kneaded lumps of wet red-brown lake clay for the potter's wheel."
    },
    {
      id: "pottery", category: "provisions", owned: "has_pottery",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pottery) || 0); return "Pottery" + (n > 1 ? " ×" + n : ""); },
      description: "Straw-packed set of plain terracotta-red fired earthenware: a lidded crock, jug, and bowl."
    },
    {
      id: "ironware", category: "provisions", owned: "has_ironware",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_ironware) || 0); return "Ironware" + (n > 1 ? " ×" + n : ""); },
      description: "Soot-black forged iron cooking pot packed inside with strap hinges and square nails."
    },
    {
      id: "wool_cloth", category: "provisions", owned: "has_wool_cloth",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_cloth) || 0); return "Wool Cloth" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy folded bolt of undyed oatmeal-grey close-woven wool cloth, cut fresh from the loom."
    },
    {
      id: "flimsy_jeweled_dagger", category: "weapons", owned: "has_flimsy_jeweled_dagger", slot: "Weapon",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_flimsy_jeweled_dagger) || 0); return "Flimsy Jeweled Dagger" + (n > 1 ? " ×" + n : ""); },
      description: "Showy narrow-bladed polished dagger with a gilt hilt set with bright colored glass stones.",
      traits: "1d4 Piercing, Finesse, Flimsy (-1 to attack)",
      badge: function (s) { return s.equipped_weapon_id === "flimsy_jeweled_dagger" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "flimsy_jeweled_dagger" }
    },
    {
      id: "scrapling_claw_weapon", category: "weapons", owned: "has_scrapling_claw_weapon", slot: "Weapon",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scrapling_claw_weapon) || 0); return "Scrapling Claw" + (n > 1 ? " ×" + n : ""); },
      description: "Knotted pale-grey wooden limb ending in hooked claws, bound tight in a stitched brown leather grip.",
      traits: "1d4 Bludgeoning, One-Handed, Magic +1, fades after a week",
      badge: function (s) { return s.equipped_weapon_id === "scrapling_claw_weapon" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "scrapling_claw_weapon" }
    },
    {
      id: "grease_flask", category: "consumables", owned: "has_grease_flask",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_grease_flask) || 0); return "Grease Flask" + (n > 1 ? " ×" + n : ""); },
      description: "Stoppered clay flask of thick yellow rendered tallow and pitch-oil, made for throwing.",
      badge: "Thrown: a foe that fails a Dex save slips when it moves"
    },
    {
      id: "alchemists_fire", category: "consumables", owned: "has_alchemists_fire",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_alchemists_fire) || 0); return "Alchemist's Fire" + (n > 1 ? " ×" + n : ""); },
      description: "Sealed glass flask of sticky amber alchemical oil that catches fire in open air.",
      badge: "Thrown: 1d4 fire, then burns for 3 turns"
    },
    {
      id: "fire_arrow", category: "consumables", owned: "has_fire_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fire_arrow) || 0); return "Fire Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Ash-shafted arrow wound behind its iron head with black pitch-soaked cord that catches flame in open air.",
      badge: "Shot: your bow attack plus 1d4 fire, then burns for 2 turns"
    },
    {
      id: "ice_arrow", category: "consumables", owned: "has_ice_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_ice_arrow) || 0); return "Ice Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Pale ash-shafted arrow tipped with a sliver of frost-white flint packed in damp green moss.",
      badge: "Shot: your bow attack plus 1d4 cold, and the target is slowed"
    },
    {
      id: "barbed_arrow", category: "consumables", owned: "has_barbed_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_barbed_arrow) || 0); return "Barbed Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Ash-shafted arrow with a broad iron head filed back into rows of hooks.",
      badge: "Shot: your bow attack, and the target bleeds: 2 damage a turn for 3 turns"
    },
    {
      id: "roaring_thunder_arrow", category: "consumables", owned: "has_roaring_thunder_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_roaring_thunder_arrow) || 0); return "Roaring Thunder Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Thick-shafted arrow with a hollow wooden head of split slats bound in pale cord.",
      badge: "Shot: your bow attack, and the target is knocked back one step (Large or smaller)"
    },
    {
      id: "undead_slaying_arrow", category: "consumables", owned: "has_undead_slaying_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_undead_slaying_arrow) || 0); return "Undead Slaying Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Arrow with a black iron head feathered along both edges with small silver hooks.",
      badge: "Shot: your bow attack plus 1d6 radiant against the undead"
    },
    {
      id: "arcane_interference_arrow", category: "consumables", owned: "has_arcane_interference_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_arcane_interference_arrow) || 0); return "Arcane Interference Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Arrow with a clear crystal head glowing pale gold from within.",
      badge: "Shot: your bow attack, and a spell the target is concentrating on ends"
    },
    {
      id: "many_targets_arrow", category: "consumables", owned: "has_many_targets_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_many_targets_arrow) || 0); return "Many Targets Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Arrow with an open steel head, a ring of metal drawn out to a point.",
      badge: "Shot: your bow attack, and up to 3 other foes in range take half the weapon's damage"
    },
    {
      id: "acid_arrow", category: "consumables", owned: "has_acid_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_acid_arrow) || 0); return "Acid Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Arrow with a long glass vial of bright green acid for a head, stoppered with wax.",
      badge: "Shot: your bow attack plus 1d4 acid; foes beside the target save or take it too"
    },
    {
      id: "lightning_arrow", category: "consumables", owned: "has_lightning_arrow",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lightning_arrow) || 0); return "Lightning Arrow" + (n > 1 ? " ×" + n : ""); },
      description: "Arrow with a round glass head, a thread of blue light flickering inside it.",
      badge: "Shot: your bow attack plus 1d4 lightning; foes beside the target save or take it too"
    },
    {
      id: "oil_of_accuracy", category: "consumables", owned: "has_oil_of_accuracy",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_oil_of_accuracy) || 0); return "Oil of Accuracy" + (n > 1 ? " ×" + n : ""); },
      description: "Small flask of pale gold oil that sits level in the glass however it is tilted.",
      badge: "Coats your weapon for 10 rounds: +2 to hit",
      coating: { title: "Oil of Accuracy", text: "+2 to hit", hit: 2, damage: 0, magical: false },
      use: true
    },
    {
      id: "diluted_oil_of_sharpness", category: "consumables", owned: "has_diluted_oil_of_sharpness",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_diluted_oil_of_sharpness) || 0); return "Diluted Oil of Sharpness" + (n > 1 ? " ×" + n : ""); },
      description: "Flask of thin silver-grey oil with a faint cold shimmer.",
      badge: "Coats your weapon for 10 rounds: +1 to hit and damage, and it counts as magical",
      coating: { title: "Diluted Oil of Sharpness", text: "+1 to hit and damage, and it counts as magical", hit: 1, damage: 1, magical: true },
      use: true
    },
    {
      id: "oil_of_combustion", category: "consumables", owned: "has_oil_of_combustion",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_oil_of_combustion) || 0); return "Oil of Combustion" + (n > 1 ? " ×" + n : ""); },
      description: "Squat flask of dark red oil with its stopper wired down.",
      badge: "Coats your weapon for 10 rounds: a hit soaks the target for 2 turns, and fire then sets off a 3d6 blast around it",
      coating: { title: "Oil of Combustion", text: "A hit soaks the target for 2 turns, and fire then sets off a 3d6 blast around it", hit: 0, damage: 0, magical: false },
      use: true
    },
    {
      id: "oil_of_bane", category: "consumables", owned: "has_oil_of_bane",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_oil_of_bane) || 0); return "Oil of Bane" + (n > 1 ? " ×" + n : ""); },
      description: "Flask of violet oil with slow black threads turning in it.",
      badge: "Coats your weapon for 10 rounds: a hit means a DC 11 Charisma save or Baned for 2 turns",
      coating: { title: "Oil of Bane", text: "A hit means a DC 11 Charisma save or Baned for 2 turns", hit: 0, damage: 0, magical: false },
      use: true
    },
    {
      id: "basic_poison", category: "consumables", owned: "has_basic_poison",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_basic_poison) || 0); return "Basic Poison" + (n > 1 ? " ×" + n : ""); },
      description: "Small vial of thick, cloudy green poison.",
      badge: "Coats your weapon for 10 rounds: a hit means a DC 11 Constitution save or Poisoned for 3 turns",
      coating: { title: "Basic Poison", text: "A hit means a DC 11 Constitution save or Poisoned for 3 turns", hit: 0, damage: 0, magical: false },
      use: true
    },
    {
      id: "simple_toxin", category: "consumables", owned: "has_simple_toxin",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_simple_toxin) || 0); return "Simple Toxin" + (n > 1 ? " ×" + n : ""); },
      description: "Small vial of thin yellow toxin that smells of bitter almonds.",
      badge: "Coats your weapon for 10 rounds: a hit means a DC 11 Constitution save or 1d4 poison damage on the target's next turn",
      coating: { title: "Simple Toxin", text: "A hit means a DC 11 Constitution save or 1d4 poison damage on the target's next turn", hit: 0, damage: 0, magical: false },
      use: true
    },
    {
      id: "mortar_pestle", category: "provisions", owned: "has_mortar_pestle",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_mortar_pestle) || 0); return "Mortar and Pestle" + (n > 1 ? " ×" + n : ""); },
      description: "Small green-stained bronze mortar and grey stone pestle for grinding herbs into poultices and salves."
    },
    {
      id: "empty_potion_vial", category: "provisions", owned: "has_empty_potion_vial",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_empty_potion_vial) || 0); return "Empty Potion Vial" + (n > 1 ? " ×" + n : ""); },
      description: "Small clear-glass vial with a snug cork stopper and a tiny brass wire tag."
    },
    {
      id: "portable_burner", category: "provisions", owned: "has_portable_burner",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_portable_burner) || 0); return "Portable Burner" + (n > 1 ? " ×" + n : ""); },
      description: "Squat three-legged brass burner with a banded wooden body, small oil well, and lipped pan."
    },
    {
      id: "herbalists_field_notes", category: "misc", owned: "has_herbalists_field_notes",
      weight: 0.5, stow: true, stack: false,
      name: "Herbalist's Field Notes",
      description: "Weathered oil-spotted notebook tied with fraying green cord, recording Green Honey Mash (shadefern and honeycomb), Restful Balsam, and Winterward Tea."
    },
    {
      id: "mending_draught", category: "consumables", owned: "has_mending_draught",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_mending_draught) || 0); return "Mending Draught" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of clear green liquid that smells of wet moss and warm stone.",
      badge: "The next proper sleep restores 2 extra HP",
      use: true
    },
    {
      id: "potion_barkskin", category: "consumables", owned: "has_potion_barkskin",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_potion_barkskin) || 0); return "Potion of Barkskin" + (n > 1 ? " ×" + n : ""); },
      description: "Green glass vial of murky brown brew smelling of oak bark and wet earth.",
      badge: "For 1 hour: your armor class is at least 16",
      use: true
    },
    {
      id: "brine_antivenom", category: "consumables", owned: "has_brine_antivenom",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_brine_antivenom) || 0); return "Brine Antivenom" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of cloudy grey-green liquid with a sharp tang of salt.",
      badge: "For 4 hours: resistance to poison damage and advantage on saves against poison",
      use: true
    },
    {
      id: "healing_potion", category: "consumables", owned: "has_healing_potion",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_healing_potion) || 0); return "Healing Potion" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of clear red liquid, honey and rosehip.",
      badge: "Restores 2d4+2 HP",
      use: true
    },
    {
      id: "fire_resistance_potion", category: "consumables", owned: "has_fire_resistance_potion",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fire_resistance_potion) || 0); return "Fire Resistance Potion" + (n > 1 ? " ×" + n : ""); },
      description: "Squat glass vial of glowing orange-gold liquid, warm to the touch and smelling of cinders.",
      badge: "For 1 hour: resistance to fire damage",
      use: true
    },
    {
      id: "cold_resistance_potion", category: "consumables", owned: "has_cold_resistance_potion",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_cold_resistance_potion) || 0); return "Cold Resistance Potion" + (n > 1 ? " ×" + n : ""); },
      description: "Slim glass vial of pale blue liquid, frosted white on the outside and smelling of mint and snow.",
      badge: "For 1 hour: resistance to cold damage",
      use: true
    },
    {
      id: "heroism_potion", category: "consumables", owned: "has_heroism_potion",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_heroism_potion) || 0); return "Heroism Potion" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy glass vial of bright gold liquid that sheds a faint steady glow.",
      badge: "Gain 10 temporary HP (the larger of this and any you hold)",
      use: true
    },
    {
      id: "wolfsbane_antidote", category: "consumables", owned: "has_wolfsbane_antidote",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wolfsbane_antidote) || 0); return "Wolfsbane Antidote" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of cloudy blue-green liquid with violet petals drifting in it.",
      badge: "Ends the Poisoned condition",
      use: true
    },
    {
      id: "tidebreath_elixir", category: "consumables", owned: "has_tidebreath_elixir",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_tidebreath_elixir) || 0); return "Tidebreath Elixir" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of pale, bubbling liquid that smells of cold sea air.",
      badge: "Ten minutes of held breath for one submerged route or dive",
      use: true
    },
    {
      id: "darksight_tonic", category: "consumables", owned: "has_darksight_tonic",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_darksight_tonic) || 0); return "Darksight Tonic" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of milky blue liquid with a faint chill to the glass.",
      badge: "For 4 hours: the dark no longer hampers sight if you have no darkvision",
      use: true
    },
    {
      id: "fortifying_tonic", category: "consumables", owned: "has_fortifying_tonic",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_fortifying_tonic) || 0); return "Fortifying Tonic" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of warm amber liquid that glows faintly when shaken.",
      badge: "Gain 4 temporary HP",
      use: true
    },
    {
      id: "restful_balsam", category: "consumables", owned: "has_restful_balsam",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_restful_balsam) || 0); return "Restful Balsam" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of thick golden balsam that smells of resin and silverleaf.",
      badge: "The next proper sleep leaves you Well Rested for 12 hours",
      use: true
    },
    {
      id: "clearhead_tea", category: "consumables", owned: "has_clearhead_tea",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_clearhead_tea) || 0); return "Clearhead Tea" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of pale gold tea that smells of crushed leaves and berries.",
      badge: "Clears a clouded mind, then +2 to your next INT or WIS check within 4 hours",
      use: true
    },
    {
      id: "winterward_tea", category: "consumables", owned: "has_winterward_tea",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_winterward_tea) || 0); return "Winterward Tea" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of dark red-brown tea, warm to hold even when cold.",
      badge: "For 12 hours: cold exposure is cut by half",
      use: true
    },
    {
      id: "surestep_cordial", category: "consumables", owned: "has_surestep_cordial",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_surestep_cordial) || 0); return "Surestep Cordial" + (n > 1 ? " ×" + n : ""); },
      description: "A stoppered vial of sweet, deep-purple cordial with a trace of truffle.",
      badge: "For 8 hours: +3 to footing checks on slick stone, fords, wet timber and loose scree",
      use: true
    },
    {
      id: "moonshard", category: "weapons", owned: "has_moonshard", slot: "Weapon",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_moonshard) || 0); return "Moonshard" + (n > 1 ? " ×" + n : ""); },
      description: "Slender dagger with a pale silver-white blade that sheds a cool moonlit shimmer when drawn.",
      traits: "1d4 Piercing, Finesse; casts Light while in hand, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "moonshard" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "moonshard" }
    },
    {
      id: "longsword", category: "weapons", owned: "has_longsword", slot: "Weapon",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longsword) || 0); return "Longsword" + (n > 1 ? " ×" + n : ""); },
      description: "Straight double-edged steel blade over a yard long, with a plain iron cross guard and dark leather grip.",
      traits: "1d8 Slashing, Versatile (1d10)",
      badge: function (s) { return s.equipped_weapon_id === "longsword" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longsword" }
    },
    {
      id: "shortsword", category: "weapons", owned: "has_shortsword", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_shortsword) || 0); return "Shortsword" + (n > 1 ? " ×" + n : ""); },
      description: "Short broad steel thrusting blade with a plain iron guard and dark cord-wrapped wooden grip.",
      traits: "1d6 Piercing, Finesse, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "shortsword" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "shortsword" }
    },
    {
      id: "rapier", category: "weapons", owned: "has_rapier", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_rapier) || 0); return "Rapier" + (n > 1 ? " ×" + n : ""); },
      description: "Long narrow bright-steel blade with a needle point and a swept guard of bent steel bars.",
      traits: "1d8 Piercing, Finesse, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "rapier" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "rapier" }
    },
    {
      id: "scimitar", category: "weapons", owned: "has_scimitar", slot: "Weapon",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scimitar) || 0); return "Scimitar" + (n > 1 ? " ×" + n : ""); },
      description: "Curved single-edged steel blade widening toward the tip, with a brass pommel and wrapped grip.",
      traits: "1d6 Slashing, Finesse, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "scimitar" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "scimitar" }
    },
    {
      id: "warhammer", category: "weapons", owned: "has_warhammer", slot: "Weapon",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_warhammer) || 0); return "Warhammer" + (n > 1 ? " ×" + n : ""); },
      description: "Square dark-iron hammerhead with a back spike set on a pale ash haft.",
      traits: "1d8 Bludgeoning, Versatile (1d10)",
      badge: function (s) { return s.equipped_weapon_id === "warhammer" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "warhammer" }
    },
    {
      id: "greataxe", category: "weapons", owned: "has_greataxe", slot: "Weapon, two-handed",
      weight: 7, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_greataxe) || 0); return "Greataxe" + (n > 1 ? " ×" + n : ""); },
      description: "Wide crescent steel axe head mounted on a long two-handed ash haft.",
      traits: "1d12 Slashing, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "greataxe" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "greataxe" }
    },
    {
      id: "longbow", category: "weapons", owned: "has_longbow", slot: "Weapon, two-handed",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longbow) || 0); return "Longbow" + (n > 1 ? " ×" + n : ""); },
      description: "Man-tall single-stave pale yew longbow strung with waxed hemp.",
      traits: "1d8 Piercing, Ranged, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "longbow" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longbow" }
    },
    {
      id: "mace", category: "weapons", owned: "has_mace", slot: "Weapon",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_mace) || 0); return "Mace" + (n > 1 ? " ×" + n : ""); },
      description: "Flanged dark-iron mace head mounted on a short iron-bound wooden haft.",
      traits: "1d6 Bludgeoning, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "mace" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "mace" }
    },
    {
      id: "handaxe", category: "weapons", owned: "has_handaxe", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_handaxe) || 0); return "Handaxe" + (n > 1 ? " ×" + n : ""); },
      description: "Small dark-iron bearded axe on a short scarred ash haft hung at the belt.",
      traits: "1d6 Slashing, One-Handed",
      badge: function (s) { return s.equipped_weapon_id === "handaxe" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "handaxe" }
    },
    {
      id: "greatsword", category: "weapons", owned: "has_greatsword", slot: "Weapon, two-handed",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_greatsword) || 0); return "Greatsword" + (n > 1 ? " ×" + n : ""); },
      description: "Long heavy two-handed steel blade with a wide iron cross guard and dark leather grip.",
      traits: "2d6 Slashing, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "greatsword" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "greatsword" }
    },
    {
      id: "maul", category: "weapons", owned: "has_maul", slot: "Weapon, two-handed",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_maul) || 0); return "Maul" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy square block of dark iron set on a long two-handed ash haft.",
      traits: "2d6 Bludgeoning, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "maul" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "maul" }
    },
    {
      id: "morningstar", category: "weapons", owned: "has_morningstar", slot: "Weapon",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_morningstar) || 0); return "Morningstar" + (n > 1 ? " ×" + n : ""); },
      description: "Spiked dark-iron ball mounted on a stout ash haft bound in worn brown leather.",
      traits: "1d8 Piercing",
      badge: function (s) { return s.equipped_weapon_id === "morningstar" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "morningstar" }
    },
    {
      id: "flail", category: "weapons", owned: "has_flail", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_flail) || 0); return "Flail" + (n > 1 ? " ×" + n : ""); },
      description: "Ribbed dark-iron head hung on a short iron chain from a turned wooden handle.",
      traits: "1d8 Bludgeoning",
      badge: function (s) { return s.equipped_weapon_id === "flail" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "flail" }
    },
    {
      id: "war_pick", category: "weapons", owned: "has_war_pick", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_war_pick) || 0); return "War Pick" + (n > 1 ? " ×" + n : ""); },
      description: "Narrow down-curved dark-iron spike on a short ash haft.",
      traits: "1d8 Piercing, Versatile (1d10)",
      badge: function (s) { return s.equipped_weapon_id === "war_pick" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "war_pick" }
    },
    {
      id: "sickle", category: "weapons", owned: "has_sickle", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_sickle) || 0); return "Sickle" + (n > 1 ? " ×" + n : ""); },
      description: "Hooked bright-edged iron blade set into a short worn wooden handle.",
      traits: "1d4 Slashing, Light",
      badge: function (s) { return s.equipped_weapon_id === "sickle" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "sickle" }
    },
    {
      id: "light_hammer", category: "weapons", owned: "has_light_hammer", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_light_hammer) || 0); return "Light Hammer" + (n > 1 ? " ×" + n : ""); },
      description: "Small square-faced dark-iron hammer on a short ash haft.",
      traits: "1d4 Bludgeoning, Light, Thrown",
      badge: function (s) { return s.equipped_weapon_id === "light_hammer" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "light_hammer" }
    },
    {
      id: "javelin", category: "weapons", owned: "has_javelin", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_javelin) || 0); return "Javelin" + (n > 1 ? " ×" + n : ""); },
      description: "Slender pale ash shaft with a narrow leaf-shaped iron point.",
      traits: "1d6 Piercing, Thrown",
      badge: function (s) { return s.equipped_weapon_id === "javelin" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "javelin" }
    },
    {
      id: "greatclub", category: "weapons", owned: "has_greatclub", slot: "Weapon, two-handed",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_greatclub) || 0); return "Greatclub" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy length of gnarled brown oak root shaved smooth at the two-handed grip.",
      traits: "1d8 Bludgeoning, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "greatclub" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "greatclub" }
    },
    {
      id: "dart", category: "weapons", owned: "has_dart", slot: "Weapon",
      weight: 0.25, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_dart) || 0); return "Dart" + (n > 1 ? " ×" + n : ""); },
      description: "Short weighted dark-iron spike flighted with white goose feathers.",
      traits: "1d4 Piercing, Finesse, Thrown",
      badge: function (s) { return s.equipped_weapon_id === "dart" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "dart" }
    },
    {
      id: "light_crossbow", category: "weapons", owned: "has_light_crossbow", slot: "Weapon, two-handed",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_light_crossbow) || 0); return "Light Crossbow" + (n > 1 ? " ×" + n : ""); },
      description: "Short pale ash stock fitted with a dark horn-and-sinew bow and an iron trigger.",
      traits: "1d8 Piercing, Ranged, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "light_crossbow" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "light_crossbow" }
    },
    {
      id: "pike", category: "weapons", owned: "has_pike", slot: "Weapon, two-handed",
      weight: 18, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pike) || 0); return "Pike" + (n > 1 ? " ×" + n : ""); },
      description: "Long pale ash shaft with a small four-sided iron spearhead and riveted iron side-straps.",
      traits: "1d10 Piercing, Reach, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "pike" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "pike" }
    },
    {
      id: "glaive", category: "weapons", owned: "has_glaive", slot: "Weapon, two-handed",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_glaive) || 0); return "Glaive" + (n > 1 ? " ×" + n : ""); },
      description: "Long single-edged curved steel blade socketed onto a seven-foot ash haft.",
      traits: "1d10 Slashing, Reach, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "glaive" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "glaive" }
    },
    {
      id: "halberd", category: "weapons", owned: "has_halberd", slot: "Weapon, two-handed",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_halberd) || 0); return "Halberd" + (n > 1 ? " ×" + n : ""); },
      description: "Dark-iron axe blade, back hook, and top spike riveted onto a six-foot ash haft.",
      traits: "1d10 Slashing, Reach, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "halberd" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "halberd" }
    },
    {
      id: "heavy_crossbow", category: "weapons", owned: "has_heavy_crossbow", slot: "Weapon, two-handed",
      weight: 18, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_heavy_crossbow) || 0); return "Heavy Crossbow" + (n > 1 ? " ×" + n : ""); },
      description: "Thick dark oak stock fitted with a grey steel bow and an iron crank windlass.",
      traits: "1d10 Piercing, Ranged, Two-Handed",
      badge: function (s) { return s.equipped_weapon_id === "heavy_crossbow" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "heavy_crossbow" }
    },
    {
      id: "longsword_plus1", category: "weapons", owned: "has_longsword_plus1", slot: "Weapon",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_longsword_plus1) || 0); return "Longsword +1" + (n > 1 ? " ×" + n : ""); },
      description: "Straight double-edged bright-steel longsword with a plain iron cross guard, its mirror-clean edge free of nicks.",
      traits: "1d8 Slashing, Versatile (1d10), Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "longsword_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "longsword_plus1" }
    },
    {
      id: "rapier_plus1", category: "weapons", owned: "has_rapier_plus1", slot: "Weapon",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_rapier_plus1) || 0); return "Rapier +1" + (n > 1 ? " ×" + n : ""); },
      description: "Slender needle-pointed pale-steel rapier in a swept guard of finely bent steel bars.",
      traits: "1d8 Piercing, Finesse, Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "rapier_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "rapier_plus1" }
    },
    {
      id: "dagger_plus1", category: "weapons", owned: "has_dagger_plus1", slot: "Weapon",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_dagger_plus1) || 0); return "Dagger +1" + (n > 1 ? " ×" + n : ""); },
      description: "Plain double-edged bright-steel dagger with a pale carved bone grip and a keen unmarred edge.",
      traits: "1d4 Piercing, Finesse, Thrown, Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "dagger_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "dagger_plus1" }
    },
    {
      id: "mace_plus1", category: "weapons", owned: "has_mace_plus1", slot: "Weapon",
      weight: 4, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_mace_plus1) || 0); return "Mace +1" + (n > 1 ? " ×" + n : ""); },
      description: "Flanged iron mace darkened with age on a short iron-bound haft, every flange filed razor-sharp.",
      traits: "1d6 Bludgeoning, Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "mace_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "mace_plus1" }
    },
    {
      id: "shortbow_plus1", category: "weapons", owned: "has_shortbow_plus1", slot: "Weapon, two-handed",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_shortbow_plus1) || 0); return "Shortbow +1" + (n > 1 ? " ×" + n : ""); },
      description: "Compact recurved bow of polished dark horn and pale wood with a taut waxed string.",
      traits: "1d6 Piercing, Ranged, Two-Handed, Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "shortbow_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "shortbow_plus1" }
    },
    {
      id: "greataxe_plus1", category: "weapons", owned: "has_greataxe_plus1", slot: "Weapon, two-handed",
      weight: 7, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_greataxe_plus1) || 0); return "Greataxe +1" + (n > 1 ? " ×" + n : ""); },
      description: "Wide crescent steel axe head on a long ash haft bound in aged green-patina bronze.",
      traits: "1d12 Slashing, Two-Handed, Magic +1, Magic +1",
      badge: function (s) { return s.equipped_weapon_id === "greataxe_plus1" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "greataxe_plus1" }
    },
    {
      id: "ice_spiked_greatclub", category: "weapons", owned: "has_ice_spiked_greatclub", slot: "Weapon, two-handed",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_ice_spiked_greatclub) || 0); return "Ice Spiked Greatclub" + (n > 1 ? " ×" + n : ""); },
      description: "Massive dark-iron bell clapper bound with rough hide at the grip, its heavy knob bristling with pale blue-white ice spikes.",
      traits: "1d8 Bludgeoning, Two-Handed, Magic +1, +1d4 Cold, Stuns on a critical hit",
      badge: function (s) { return s.equipped_weapon_id === "ice_spiked_greatclub" ? "Equipped" : ""; },
      equip: { slot: "weapon", id: "ice_spiked_greatclub" }
    },
    {
      id: "hide_armor", category: "apparel", owned: "has_hide_armor", slot: "Body armor",
      weight: 12, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hide_armor) || 0); return "Hide Armor" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy coat of overlapping tawny-brown cured hides laced together, with rough fur left on the shoulders.",
      traits: "Medium Armor: AC 12 + DEX, max +2; cold -20%, rain -10%, heat +20%",
      badge: function (s) { return s.equipped_armor_id === "hide_armor" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "hide_armor" }
    },
    {
      id: "padded_armor", category: "apparel", owned: "has_padded_armor", slot: "Body armor",
      weight: 8, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_padded_armor) || 0); return "Padded Armor" + (n > 1 ? " ×" + n : ""); },
      description: "Unbleached off-white diamond-quilted gambeson of layered linen and wool, laced at the throat and buckled at the waist.",
      traits: "Light Armor: AC 11 + DEX; cold -15%, rain -5%, heat +15%",
      badge: function (s) { return s.equipped_armor_id === "padded_armor" ? "Worn, Light Armor" : "Stowed"; },
      equip: { slot: "armor", id: "padded_armor" }
    },
    {
      id: "leather_armor", category: "apparel", owned: "has_leather_armor", slot: "Body armor",
      weight: 10, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_leather_armor) || 0); return "Leather Armor" + (n > 1 ? " ×" + n : ""); },
      description: "Shaped cuirass of boiled chestnut leather buckled at the sides, with layered shoulder caps.",
      traits: "Light Armor: AC 11 + DEX; cold -10%, rain -10%, heat +5%",
      badge: function (s) { return s.equipped_armor_id === "leather_armor" ? "Worn, Light Armor" : "Stowed"; },
      equip: { slot: "armor", id: "leather_armor" }
    },
    {
      id: "studded_leather", category: "apparel", owned: "has_studded_leather", slot: "Body armor",
      weight: 13, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_studded_leather) || 0); return "Studded Leather" + (n > 1 ? " ×" + n : ""); },
      description: "Close-fitted dark-brown boiled-leather coat set with rows of dull iron rivets.",
      traits: "Light Armor: AC 12 + DEX; cold -10%, rain -15%, heat +10%",
      badge: function (s) { return s.equipped_armor_id === "studded_leather" ? "Worn, Light Armor" : "Stowed"; },
      equip: { slot: "armor", id: "studded_leather" }
    },
    {
      id: "ring_mail", category: "apparel", owned: "has_ring_mail", slot: "Body armor",
      weight: 40, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_ring_mail) || 0); return "Ring Mail" + (n > 1 ? " ×" + n : ""); },
      description: "Long dark-brown leather coat sewn collar-to-knee with heavy flat iron rings.",
      traits: "Heavy Armor: AC 14 (no DEX); cold -15%, rain -15%, heat +25%",
      badge: function (s) { return s.equipped_armor_id === "ring_mail" ? "Worn, Heavy Armor" : "Stowed"; },
      equip: { slot: "armor", id: "ring_mail" }
    },
    {
      id: "breastplate", category: "apparel", owned: "has_breastplate", slot: "Body armor",
      weight: 20, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_breastplate) || 0); return "Breastplate" + (n > 1 ? " ×" + n : ""); },
      description: "Fitted burnished-steel chest and back plates strapped at the sides, with a dark leather skirt below the waist.",
      traits: "Medium Armor: AC 14 + DEX, max +2; cold -5%, rain -15%, heat +15%",
      badge: function (s) { return s.equipped_armor_id === "breastplate" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "breastplate" }
    },
    {
      id: "scale_mail", category: "apparel", owned: "has_scale_mail", slot: "Body armor",
      weight: 45, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_scale_mail) || 0); return "Scale Mail" + (n > 1 ? " ×" + n : ""); },
      description: "Knee-length dark-brown leather coat overlapped with rows of dull stamped iron scales, laced across chest and shoulders.",
      traits: "Medium Armor: AC 14 + DEX, max +2; cold -15%, rain -15%, heat +20%",
      badge: function (s) { return s.equipped_armor_id === "scale_mail" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "scale_mail" }
    },
    {
      id: "half_plate", category: "apparel", owned: "has_half_plate", slot: "Body armor",
      weight: 40, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_half_plate) || 0); return "Half Plate" + (n > 1 ? " ×" + n : ""); },
      description: "Shaped burnished-steel plates buckled over a dark padded coat across the chest, shoulders, and shins.",
      traits: "Medium Armor: AC 15 + DEX, max +2; cold -10%, rain -20%, heat +25%",
      badge: function (s) { return s.equipped_armor_id === "half_plate" ? "Worn, Medium Armor" : "Stowed"; },
      equip: { slot: "armor", id: "half_plate" }
    },
    {
      id: "chain_mail", category: "apparel", owned: "has_chain_mail", slot: "Body armor",
      weight: 55, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_chain_mail) || 0); return "Chain Mail" + (n > 1 ? " ×" + n : ""); },
      description: "Full knee-length hauberk of oiled grey riveted iron rings over dark quilting, sleeved to the wrists.",
      traits: "Heavy Armor: AC 16 (no DEX); cold -15%, rain -10%, heat +25%",
      badge: function (s) { return s.equipped_armor_id === "chain_mail" ? "Worn, Heavy Armor" : "Stowed"; },
      equip: { slot: "armor", id: "chain_mail" }
    },
    {
      id: "splint_mail", category: "apparel", owned: "has_splint_mail", slot: "Body armor",
      weight: 60, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_splint_mail) || 0); return "Splint Mail" + (n > 1 ? " ×" + n : ""); },
      description: "Narrow vertical strips of dull tempered steel riveted onto dark leather, buckled over grey mail at elbows and knees.",
      traits: "Heavy Armor: AC 17 (no DEX); cold -15%, rain -15%, heat +30%",
      badge: function (s) { return s.equipped_armor_id === "splint_mail" ? "Worn, Heavy Armor" : "Stowed"; },
      equip: { slot: "armor", id: "splint_mail" }
    },
    {
      id: "lesser_amulet_of_the_beast", category: "apparel", owned: "has_lesser_amulet_of_the_beast", slot: "Neck",
      weight: 0.2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_lesser_amulet_of_the_beast) || 0); return "Lesser Amulet of the Beast" + (n > 1 ? " ×" + n : ""); },
      description: "Carved pendant of smooth dark horn on a braided brown leather cord.",
      traits: "Resistance to natural attacks from Beast creatures",
      badge: function (s) { return s.equipped_neck_id === "lesser_amulet_of_the_beast" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "lesser_amulet_of_the_beast" }
    },
    {
      id: "iron_gap_poster", category: "misc", owned: "has_iron_gap_poster",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_gap_poster) || 0); return "Iron Gap Wanted Poster" + (n > 1 ? " ×" + n : ""); },
      description: "Large thick cream sheet, singed brown along one edge, bearing an ink portrait of a scarred half-orc and the Iron Gap constabulary mark."
    },
    {
      id: "solaines_unfinished_letter", category: "misc", owned: "has_solaines_unfinished_letter",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_solaines_unfinished_letter) || 0); return "Solaine's Unfinished Letter" + (n > 1 ? " ×" + n : ""); },
      description: "Tear-stained pale sheet in an elegant looping dark hand, addressed to Tomlin with lines crossed out."
    },
    {
      id: "bloodstained_lavender_ribbon", category: "misc", owned: "has_bloodstained_lavender_ribbon",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_bloodstained_lavender_ribbon) || 0); return "Bloodstained Lavender Ribbon" + (n > 1 ? " ×" + n : ""); },
      description: "Lavender silk hair ribbon in a double bow, stained with blood."
    },
    {
      id: "burnt_holy_vestments", category: "misc", owned: "has_burnt_holy_vestments",
      weight: 0.8, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_burnt_holy_vestments) || 0); return "Burnt Holy Vestments" + (n > 1 ? " ×" + n : ""); },
      description: "Charred white vestments, restitched in places."
    },
    {
      id: "mayors_letter", category: "misc", owned: "has_mayors_letter",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_mayors_letter) || 0); return "The Mayor's Letter" + (n > 1 ? " ×" + n : ""); },
      description: "Short square-handed letter on heavy buff paper, sealed with plain Hall wax."
    },
    {
      id: "iron_gap_warrant", category: "misc", owned: "has_iron_gap_warrant",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_iron_gap_warrant) || 0); return "Iron Gap Warrant" + (n > 1 ? " ×" + n : ""); },
      description: "Rolled cream vellum bounty warrant from a leather case, bearing the Iron Gap constabulary stamp for the Wolf of the Road."
    },
    {
      id: "morvath_signet", category: "valuables", owned: "has_morvath_signet",
      weight: 0.05, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_morvath_signet) || 0); return "Gold Signet Ring" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy gold signet, a fish cut in a black stone."
    },
    {
      id: "factors_amulet", category: "valuables", owned: "has_factors_amulet",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_factors_amulet) || 0); return "Dark Amulet" + (n > 1 ? " ×" + n : ""); },
      description: "Palm-wide disc of dark metal on a waxed cord, cut with rings of small marks."
    },
    {
      id: "soul_gem_empty", category: "valuables", owned: "has_soul_gem_empty",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_soul_gem_empty) || 0); return "Empty Soul Gem" + (n > 1 ? " ×" + n : ""); },
      description: "Clear stone the size of an egg, dark inside and cold."
    },
    {
      id: "soul_gem_filled", category: "valuables", owned: "has_soul_gem_filled",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_soul_gem_filled) || 0); return "Filled Soul Gem" + (n > 1 ? " ×" + n : ""); },
      description: "Clear stone the size of an egg, with a deep blue light turning inside.",
      badge: "A short rest at once, with no time passing; the gem is left empty",
      use: true
    },
    {
      id: "pickled_hen_tankard", category: "misc", owned: "has_pickled_hen_tankard",
      weight: 1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_pickled_hen_tankard) || 0); return "Damaged Tankard" + (n > 1 ? " ×" + n : ""); },
      description: "Chewed pewter tankard stamped with the Pickled Hen's name."
    },
    {
      id: "gem_agate", category: "valuables", owned: "has_gem_agate",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_agate) || 0); return "Agate" + (n > 1 ? " ×" + n : ""); },
      description: "Polished red-orange stone with fine pale bands."
    },
    {
      id: "gem_citrine", category: "valuables", owned: "has_gem_citrine",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_citrine) || 0); return "Citrine" + (n > 1 ? " ×" + n : ""); },
      description: "Clear golden stone with a warm-cut face."
    },
    {
      id: "gem_quartz", category: "valuables", owned: "has_gem_quartz",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_quartz) || 0); return "Clear Quartz" + (n > 1 ? " ×" + n : ""); },
      description: "Pale transparent crystal with a clean faceted face."
    },
    {
      id: "gem_aquamarine", category: "valuables", owned: "has_gem_aquamarine",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_aquamarine) || 0); return "Aquamarine" + (n > 1 ? " ×" + n : ""); },
      description: "Clear blue stone the colour of sunlit shallows."
    },
    {
      id: "gem_opal", category: "valuables", owned: "has_gem_opal",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_opal) || 0); return "Opal" + (n > 1 ? " ×" + n : ""); },
      description: "Milk-pale stone with ember and green colour under the surface."
    },
    {
      id: "gem_pearl", category: "valuables", owned: "has_gem_pearl",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_pearl) || 0); return "Pearl" + (n > 1 ? " ×" + n : ""); },
      description: "Single round pearl with a soft cream lustre."
    },
    {
      id: "gem_sapphire", category: "valuables", owned: "has_gem_sapphire",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_sapphire) || 0); return "Sapphire" + (n > 1 ? " ×" + n : ""); },
      description: "Deep blue stone cut in a careful oval."
    },
    {
      id: "gem_ruby", category: "valuables", owned: "has_gem_ruby",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_ruby) || 0); return "Ruby" + (n > 1 ? " ×" + n : ""); },
      description: "Deep red stone with a strong steady fire."
    },
    {
      id: "gem_emerald", category: "valuables", owned: "has_gem_emerald",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_emerald) || 0); return "Emerald" + (n > 1 ? " ×" + n : ""); },
      description: "Rich green rectangular stone with a stepped cut."
    },
    {
      id: "gem_diamond", category: "valuables", owned: "has_gem_diamond",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_gem_diamond) || 0); return "Diamond" + (n > 1 ? " ×" + n : ""); },
      description: "Clear hard stone cut into bright cold facets."
    },
    {
      id: "jewelry_silver_ring", category: "accessories", owned: "has_jewelry_silver_ring", slot: "Ring",
      weight: 0.1, stow: true, stack: false,
      name: "Silver Ring",
      description: "Broad polished silver ring, plain enough for engraving.",
      badge: function (s) { return (s.equipped_ring1_id === "jewelry_silver_ring" || s.equipped_ring2_id === "jewelry_silver_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "jewelry_silver_ring" }
    },
    {
      id: "jewelry_gold_ring", category: "accessories", owned: "has_jewelry_gold_ring", slot: "Ring",
      weight: 0.1, stow: true, stack: false,
      name: "Gold Ring",
      description: "Smooth yellow-gold ring with a nearly invisible join.",
      badge: function (s) { return (s.equipped_ring1_id === "jewelry_gold_ring" || s.equipped_ring2_id === "jewelry_gold_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "jewelry_gold_ring" }
    },
    {
      id: "jewelry_crescent_earrings", category: "accessories", owned: "has_jewelry_crescent_earrings", slot: "Head",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_jewelry_crescent_earrings) || 0); return "Crescent-Moon Earrings" + (n > 1 ? " ×" + n : ""); },
      description: "Matched silver crescent earrings with tiny dark glass beads.",
      traits: "Head slot; matched silver crescents",
      badge: function (s) { return s.equipped_head_id === "jewelry_crescent_earrings" ? "Equipped" : ""; },
      equip: { slot: "head", id: "jewelry_crescent_earrings" }
    },
    {
      id: "jewelry_drop_pendant", category: "accessories", owned: "has_jewelry_drop_pendant", slot: "Neck",
      weight: 0.1, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_jewelry_drop_pendant) || 0); return "Drop Pendant" + (n > 1 ? " ×" + n : ""); },
      description: "Pale cut-glass drop in silver wire on a fine chain.",
      traits: "Neck slot; pale cut-glass drop",
      badge: function (s) { return s.equipped_neck_id === "jewelry_drop_pendant" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "jewelry_drop_pendant" }
    },
    {
      id: "jewelry_gold_necklace", category: "accessories", owned: "has_jewelry_gold_necklace", slot: "Neck",
      weight: 0.2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_jewelry_gold_necklace) || 0); return "Fine Gold Necklace" + (n > 1 ? " ×" + n : ""); },
      description: "Fine yellow-gold link necklace with a worked central drop.",
      traits: "Neck slot; fine worked gold",
      badge: function (s) { return s.equipped_neck_id === "jewelry_gold_necklace" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "jewelry_gold_necklace" }
    },
    {
      id: "jewelry_emerald_pearl_necklace", category: "accessories", owned: "has_jewelry_emerald_pearl_necklace", slot: "Neck",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_jewelry_emerald_pearl_necklace) || 0); return "Emerald Pearl Necklace" + (n > 1 ? " ×" + n : ""); },
      description: "Pale pearl necklace ending in a deep green emerald drop.",
      traits: "Neck slot; pearls and emerald drop",
      badge: function (s) { return s.equipped_neck_id === "jewelry_emerald_pearl_necklace" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "jewelry_emerald_pearl_necklace" }
    },
    {
      id: "jewelry_ruby_pearl_necklace", category: "accessories", owned: "has_jewelry_ruby_pearl_necklace", slot: "Neck",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_jewelry_ruby_pearl_necklace) || 0); return "Ruby Pearl Necklace" + (n > 1 ? " ×" + n : ""); },
      description: "Pale pearl necklace ending in a dark red ruby drop.",
      traits: "Neck slot; pearls and ruby drop",
      badge: function (s) { return s.equipped_neck_id === "jewelry_ruby_pearl_necklace" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "jewelry_ruby_pearl_necklace" }
    },
    {
      id: "jewelry_sapphire_gold_ring", category: "accessories", owned: "has_jewelry_sapphire_gold_ring", slot: "Ring",
      weight: 0.1, stow: true, stack: false,
      name: "Sapphire Gold Ring",
      description: "Deep blue sapphire set above a leaf-chased gold band.",
      badge: function (s) { return (s.equipped_ring1_id === "jewelry_sapphire_gold_ring" || s.equipped_ring2_id === "jewelry_sapphire_gold_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "jewelry_sapphire_gold_ring" }
    },
    {
      id: "jewelry_ruby_gold_ring", category: "accessories", owned: "has_jewelry_ruby_gold_ring", slot: "Ring",
      weight: 0.1, stow: true, stack: false,
      name: "Ruby Gold Ring",
      description: "Deep red ruby set in a heavy worked gold band.",
      badge: function (s) { return (s.equipped_ring1_id === "jewelry_ruby_gold_ring" || s.equipped_ring2_id === "jewelry_ruby_gold_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "jewelry_ruby_gold_ring" }
    },
    {
      id: "jewelry_diamond_gold_ring", category: "accessories", owned: "has_jewelry_diamond_gold_ring", slot: "Ring",
      weight: 0.1, stow: true, stack: false,
      name: "Diamond Gold Ring",
      description: "Clear diamond set above a leaf-chased gold band.",
      badge: function (s) { return (s.equipped_ring1_id === "jewelry_diamond_gold_ring" || s.equipped_ring2_id === "jewelry_diamond_gold_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "jewelry_diamond_gold_ring" }
    },
    {
      id: "linen_tunic", category: "apparel", owned: "has_linen_tunic", slot: "Body armor",
      weight: 2, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_linen_tunic) || 0); return "Linen Tunic" + (n > 1 ? " ×" + n : ""); },
      description: "Loose-cut tunic of pale unbleached linen with a laced throat and rolled cuffs.",
      traits: "Cloth armor: AC 10 + DEX; heat -25%",
      badge: function (s) { return s.equipped_armor_id === "linen_tunic" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "linen_tunic" }
    },
    {
      id: "wool_doublet", category: "apparel", owned: "has_wool_doublet", slot: "Body armor",
      weight: 3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_doublet) || 0); return "Wool Doublet" + (n > 1 ? " ×" + n : ""); },
      description: "Fitted moss-green wool doublet lined with plain linen, buttoned cleanly to the throat.",
      traits: "Cloth armor: AC 10 + DEX; cold -15%, rain -10%",
      badge: function (s) { return s.equipped_armor_id === "wool_doublet" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "wool_doublet" }
    },
    {
      id: "greatcoat", category: "apparel", owned: "has_greatcoat", slot: "Body armor",
      weight: 6, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_greatcoat) || 0); return "Greatcoat" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy double-breasted coat of fulled peat-brown wool with a wide folded collar and pale bone buttons.",
      traits: "Cloth armor: AC 10 + DEX; cold -30%, rain -15%, heat +25%",
      badge: function (s) { return s.equipped_armor_id === "greatcoat" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "greatcoat" }
    },
    {
      id: "raincoat", category: "apparel", owned: "has_raincoat", slot: "Body armor",
      weight: 5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_raincoat) || 0); return "Raincoat" + (n > 1 ? " ×" + n : ""); },
      description: "Sturdy dark weathered-brown waxed-canvas storm coat with a high collar, short shoulder capelet, and horn buttons.",
      traits: "Cloth armor: AC 10 + DEX; cold -15%, rain -35%, heat +15%",
      badge: function (s) { return s.equipped_armor_id === "raincoat" ? "Worn, Cloth Armor" : "Stowed"; },
      equip: { slot: "armor", id: "raincoat" }
    },
    {
      id: "wool_cloak", category: "apparel", owned: "has_wool_cloak", slot: "Cloak",
      weight: 4.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_cloak) || 0); return "Wool Cloak" + (n > 1 ? " ×" + n : ""); },
      description: "Thick river-fulled russet wool cloak with an iron pin.",
      traits: "Weather wear: cold -60%, rain -25%, heat +15%",
      badge: function (s) { return s.equipped_cloak_id === "wool_cloak" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "wool_cloak" }
    },
    {
      id: "straw_hat", category: "apparel", owned: "has_straw_hat", slot: "Head",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_straw_hat) || 0); return "Straw Hat" + (n > 1 ? " ×" + n : ""); },
      description: "Broad-brimmed hat of plaited wheat straw.",
      traits: "Weather wear: rain -5%, heat -35%",
      badge: function (s) { return s.equipped_head_id === "straw_hat" ? "Worn" : "Stowed"; },
      equip: { slot: "head", id: "straw_hat" }
    },
    {
      id: "wool_cap", category: "apparel", owned: "has_wool_cap", slot: "Head",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_cap) || 0); return "Wool Cap" + (n > 1 ? " ×" + n : ""); },
      description: "Coarse-knit heather-grey wool cap with a folded cuff.",
      traits: "Weather wear: cold -10%",
      badge: function (s) { return s.equipped_head_id === "wool_cap" ? "Worn" : "Stowed"; },
      equip: { slot: "head", id: "wool_cap" }
    },
    {
      id: "rain_hood", category: "apparel", owned: "has_rain_hood", slot: "Head",
      weight: 0.7, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_rain_hood) || 0); return "Rain Hood" + (n > 1 ? " ×" + n : ""); },
      description: "Deep dark-brown waxed-canvas hood with a short shoulder skirt and leather throat ties.",
      traits: "Weather wear: cold -10%, rain -25%",
      badge: function (s) { return s.equipped_head_id === "rain_hood" ? "Worn" : "Stowed"; },
      equip: { slot: "head", id: "rain_hood" }
    },
    {
      id: "leather_gloves", category: "apparel", owned: "has_leather_gloves", slot: "Hands",
      weight: 0.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_leather_gloves) || 0); return "Leather Gloves" + (n > 1 ? " ×" + n : ""); },
      description: "Sturdy stitched work gloves of waxed brown calfskin.",
      traits: "Weather wear: cold -10%, rain -15%",
      badge: function (s) { return s.equipped_hands_id === "leather_gloves" ? "Worn" : "Stowed"; },
      equip: { slot: "hands", id: "leather_gloves" }
    },
    {
      id: "linen_scarf", category: "apparel", owned: "has_linen_scarf", slot: "Neck",
      weight: 0.3, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_linen_scarf) || 0); return "Linen Scarf" + (n > 1 ? " ×" + n : ""); },
      description: "Light strip of pale undyed linen worn loose at the throat.",
      traits: "Weather wear: heat -15%",
      badge: function (s) { return s.equipped_neck_id === "linen_scarf" ? "Worn" : "Stowed"; },
      equip: { slot: "neck", id: "linen_scarf" }
    },
    {
      id: "hobnailed_boots", category: "apparel", owned: "has_hobnailed_boots", slot: "Feet",
      weight: 4.5, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_hobnailed_boots) || 0); return "Hobnailed Boots" + (n > 1 ? " ×" + n : ""); },
      description: "Heavy dark-brown oxhide boots with thick double soles studded in iron hobnails.",
      traits: "Weather wear: cold -10%, rain -10%; Sure Footing +1",
      badge: function (s) { return s.equipped_feet_id === "hobnailed_boots" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "hobnailed_boots" }
    },
    {
      id: "wool_sash", category: "apparel", owned: "has_wool_sash", slot: "Waist",
      weight: 0.8, stow: true, stack: true,
      name: function (s) { var n = 1 + (Number(s.spare_wool_sash) || 0); return "Wool Sash" + (n > 1 ? " ×" + n : ""); },
      description: "Thick band of charcoal-and-russet striped fulled wool wound snug at the waist.",
      traits: "Weather wear: cold -15%, heat +10%",
      badge: function (s) { return s.equipped_waist_id === "wool_sash" ? "Worn" : "Stowed"; },
      equip: { slot: "waist", id: "wool_sash" }
    },
    // GEN:END gear_items
    // ---- weapons ----

    // ---- apparel ----
    {
      id: "talia_oiled_cloak", category: "apparel", owned: "has_talia_oiled_cloak",
      weight: 4,
      name: "Talia's Cloak",
      description: "Heavy oil-dark charcoal wool cloak, rubbed thick with tallow wax against river spray and marsh rot.",
      badge: function (s) { return s.equipped_cloak_id === "talia_oiled_cloak" ? "Worn" : "Stowed"; },
      equip: { slot: "cloak", id: "talia_oiled_cloak" }
    },
    {
      id: "rorik_grip_wraps", category: "apparel", owned: "has_rorik_grip_wraps",
      weight: 0.5,
      name: "Rorik's Grip Wraps",
      description: "Black tarred linen cord wound snug across the palms and knuckles for a sure grip.",
      badge: function (s) { return s.equipped_hands_id === "rorik_grip_wraps" ? "Worn" : "Stowed"; },
      equip: { slot: "hands", id: "rorik_grip_wraps" }
    },
    {
      id: "rorik_campaign_belt", category: "apparel", owned: "has_rorik_campaign_belt",
      weight: 1,
      name: "Rorik's Campaign Belt",
      description: "Broad dark-brown saddle-leather belt riveted along its length with dull iron studs and a heavy iron buckle.",
      badge: function (s) { return s.equipped_waist_id === "rorik_campaign_belt" ? "Worn" : "Stowed"; },
      equip: { slot: "waist", id: "rorik_campaign_belt" }
    },
    {
      id: "talia_deck_boots", category: "apparel", owned: "has_talia_deck_boots",
      weight: 4,
      name: "Talia's Deck Boots",
      description: "Mid-calf dark-brown leather brine-shed boots, rubbed dark and slick with rendered tallow wax along every seam.",
      badge: function (s) { return s.equipped_feet_id === "talia_deck_boots" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "talia_deck_boots" }
    },
    {
      id: "brant_iron_heel_boots", category: "apparel", owned: "has_brant_iron_heel_boots",
      weight: 5,
      name: "Brant's Iron-Heel Boots",
      description: "Heavy bull-hide boots pitch-sealed against estuary damp, fitted with caulked iron heel-plates for slipway grip. While worn: rain exposure -20%; Caulked Grip +2 on footing checks.",
      badge: function (s) { return s.equipped_feet_id === "brant_iron_heel_boots" ? "Worn" : "Stowed"; },
      equip: { slot: "feet", id: "brant_iron_heel_boots" }
    },

    // ---- the mount (hand-written: it is not gear, so it is not in tools/gear_catalog.json) ----
    {
      id: "horse", category: "mounts", owned: "has_horse",
      weight: 0,
      keep: "You would never leave your mount behind.",   // a keep tag (web/mygame/discard.js): the reason it can never be thrown away
      name: function (s) { return String(s.horse_name || "Horse"); },
      description: function (s) {
        var K = window.MountKinds ? window.MountKinds.of(s) : { words: { breed: "horse" } };
        var parts = ["Your", String(s.horse_coat || "").trim(), (K.words.breed && K.words.breed !== "horse" ? K.words.breed : ""), String(s.horse_sex || "mare").trim()];
        return parts.filter(Boolean).join(" ") + ", bridled and saddled.";
      },
      badge: function () { return "Ridden"; }
    },
    // ---- accessories & trinkets ----
    {
      id: "toll_seal_ring", category: "accessories", owned: "has_toll_seal_ring",
      weight: 0.1,
      name: "Officer's Signet Ring",
      description: "Tarnished silver band from a customs officer, stamped with a three-headed imperial hawk. Worn, it lets you cast Guidance.",
      badge: function (s) { return (s.equipped_ring1_id === "toll_seal_ring" || s.equipped_ring2_id === "toll_seal_ring") ? "Worn" : ""; },
      equip: { slot: "ring", id: "toll_seal_ring" }
    },
    {
      id: "night_eye_ring", category: "accessories", owned: "has_night_eye_ring",
      weight: 0.1,
      name: "Night-Eye Ring",
      description: "Black horn polished smooth by many thumbs, a smuggler's ring from the Silt-Gate Vault. Worn, you see in the dark: no light needed, and none of the penalties of fighting blind.",
      badge: function (s) { return (s.equipped_ring1_id === "night_eye_ring" || s.equipped_ring2_id === "night_eye_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "night_eye_ring" }
    },
    {
      id: "slipknife_ring", category: "accessories", owned: "has_slipknife_ring",
      weight: 0.1,
      name: "Slipknife Ring",
      description: "A broad, plain ring of dark metal that is always warm. Lyra stole it from the Black Oath and hid it in the frame of her aunt's loom, and she gave it to you. Worn, it turns blades aside: +1 Armor Class and +1 to all saving throws.",
      badge: function (s) { return (s.equipped_ring1_id === "slipknife_ring" || s.equipped_ring2_id === "slipknife_ring") ? "Worn and attuned" : "Stowed"; },
      equip: { slot: "ring", id: "slipknife_ring" }
    },
    {
      id: "althea_votive_ring", category: "accessories", owned: "has_althea_votive_ring",
      weight: 0.1,
      name: "Althea's Stone Ring",
      description: "Flat river stone, silver-wired, taken from Saint Althea's altar offerings. +1 Medicine while worn.",
      badge: function (s) { return (s.equipped_ring1_id === "althea_votive_ring" || s.equipped_ring2_id === "althea_votive_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "althea_votive_ring" },
      skillBonus: { medicine: 1 }
    },
    {
      id: "janna_forged_ring", category: "accessories", owned: "has_janna_forged_ring",
      weight: 0.1,
      name: "Janna's Iron Ring",
      description: "Hammered wrought iron inlaid with copper and marked with Janna's diamond touchmark. +1 Athletics while worn.",
      badge: function (s) { return (s.equipped_ring1_id === "janna_forged_ring" || s.equipped_ring2_id === "janna_forged_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "janna_forged_ring" },
      skillBonus: { athletics: 1 }
    },
    {
      id: "talia_cord_ring", category: "accessories", owned: "has_talia_cord_ring",
      weight: 0.1,
      name: "Talia's River-Cord Ring",
      description: "Waxed hemp and dark leather braided around a pale river shell in brass wire. +1 Perception while worn.",
      badge: function (s) { return (s.equipped_ring1_id === "talia_cord_ring" || s.equipped_ring2_id === "talia_cord_ring") ? "Worn" : "Stowed"; },
      equip: { slot: "ring", id: "talia_cord_ring" },
      skillBonus: { perception: 1 }
    },
    {
      id: "silverstar", category: "accessories", owned: "has_silverstar",
      weight: 0.1,
      name: "The Silverstar",
      description: "A silver starburst brooch from Solaine of the Radiant Order, made to protect common folk and monster hunters. It holds a single charge of Remove Curse, touch, and glows brightly when it discharges. It renews itself with each new season; it holds one charge at a time.",
      badge: function (s) { return truthy(s.silverstar_charged) ? "One charge held" : "Spent, renews with the season"; }
    },
    {
      id: "hearthstone_talisman", category: "accessories", owned: "has_hearthstone_talisman",
      weight: 1,
      name: "Torvald's Hearthstone Talisman",
      description: "Polished charcoal-dark lodestone banded in cold-hammered iron on a stout braided dark-brown oxhide cord.",
      badge: function (s) { return truthy(s.hearthstone_attuned) ? "Attuned, +1 Constitution" : "Not Attuned"; },
      // Attuning cascades into recalculate_attuned_bonuses (startup.txt), which touches CON and max HP, so the panel never writes it itself: inventory.js hands
      // it to ChoiceScript (choicescript_stats codex_attune_do), the same way a piece with an ability-score bonus is handed to codex_equip_do.
      equip: { slot: "neck", id: "hearthstone_talisman", attune: true }
    },
    {
      id: "shield", category: "accessories", owned: "has_shield",
      weight: 5,
      name: "Studded Shield",
      description: "Round weathered oak shield bound in dark leather and faced with dull iron studs around a hammered iron boss.",
      badge: function (s) { return (truthy(s.shield_equipped) && (s.equipped_shield_id || "shield") === "shield") ? "Equipped, +1 AC" : "Stowed, +1 AC"; },
      equip: { slot: "shield", id: "shield" }
    },
    {
      id: "steel_shield", category: "accessories", owned: "has_steel_shield",
      weight: 8,
      name: "Steel Shield",
      description: "Forged grey steel heater shield, rolled at the rim and strapped inside with heavy dark leather.",
      badge: function (s) { return (truthy(s.shield_equipped) && s.equipped_shield_id === "steel_shield") ? "Equipped, +2 AC" : "Stowed, +2 AC"; },
      equip: { slot: "shield", id: "steel_shield" }
    },

    // ---- provisions & trail gear ----
    {
      id: "scrap_steel", category: "provisions",
      weight: 2,
      owned: function (s) { return Number(s.scrap_steel) > 0; },
      name: function (s) { return "Scrap Steel (" + Number(s.scrap_steel) + ")"; },
      description: "Tied bundle of rusted bent blades and dull iron fittings, worth a little to a smith by weight.",
      badge: "Sells to a smith"
    },
    {
      id: "frog_slime", category: "provisions",
      weight: 0.5,
      owned: function (s) { return Number(s.frog_slime) > 0; },
      name: function (s) { return "Frog Slime (" + Number(s.frog_slime) + ")"; },
      description: "Stoppered glass jar of cold, clear greenish slime scraped from a giant frog. Ambrose buys it by the jar.",
      badge: "Sells to a herbalist",
      // An alchemy ingredient since 2026-12-21 (A Primer of Wards teaches its two potions; nothing is brewed from it before that).
      alchemy: { source: "giant_frog", form: "slime", rarity: "common", potency: 1, effects: ["resist_fire", "resist_frost"] }
    },
    {
      id: "centipede_gland", category: "provisions",
      weight: 0.2,
      owned: function (s) { return Number(s.centipede_gland) > 0; },
      name: function (s) { return "Centipede Gland (" + Number(s.centipede_gland) + ")"; },
      description: "Bulbous pale-yellow venom sac cut from a giant centipede and wrapped in oiled paper. Ambrose buys it by the piece.",
      badge: "Sells to a herbalist"
    },
    {
      id: "viper_venom", category: "provisions",
      weight: 0.2,
      owned: function (s) { return Number(s.viper_venom) > 0; },
      name: function (s) { return "Viper Venom (" + Number(s.viper_venom) + ")"; },
      description: "Small stoppered glass phial of thin amber-yellow venom milked from a giant viper.",
      badge: "Sells to a herbalist"
    },
    {
      id: "giant_spider_venom", category: "provisions",
      weight: 0.2,
      owned: function (s) { return Number(s.giant_spider_venom) > 0; },
      name: function (s) { return "Spider Venom (" + Number(s.giant_spider_venom) + ")"; },
      description: "Small stoppered glass phial of cloudy pale-green venom drawn from a giant spider's fangs.",
      badge: "Sells to a herbalist"
    },
    {
      id: "bone_shard", category: "provisions",
      weight: 0.1,
      owned: function (s) { return Number(s.bone_shard) > 0; },
      name: function (s) { return "Bone Shard (" + Number(s.bone_shard) + ")"; },
      description: "A splinter of old bone shot through with fine violet veins, left when a risen skeleton is destroyed.",
      badge: "Sells to a herbalist",
      alchemy: { source: "ashstone_barrow", form: "bone", rarity: "uncommon", potency: 1, effects: ["resist_frost", "barkskin"] }
    },
    {
      id: "myrrhcap", category: "provisions",
      weight: 0.1,
      owned: function (s) { return Number(s.myrrhcap) > 0; },
      name: function (s) { return "Myrrhcap (" + Number(s.myrrhcap) + ")"; },
      description: "A pale mushroom that glows a faint, cold blue and weeps a black, tarry gum at its gills. It grows only where a leyline runs close.",
      badge: "Sells to a herbalist",
      alchemy: { source: "ashstone_barrow", form: "mushroom", rarity: "uncommon", potency: 1, effects: ["resist_fire", "barkskin"] }
    },
    {
      id: "scrapling_claw", category: "provisions",
      weight: 0.5,
      owned: function (s) { return Number(s.scrapling_claw) > 0; },
      name: function (s) { return "Scrapling Claw (" + Number(s.scrapling_claw) + ")"; },
      description: "Hooked pale-grey claw of knotted dead wood, still sharp at the tip. Roi Sunderhammer may know what to make of it."
    },
    {
      id: "sage", category: "provisions",
      weight: 0.1,
      owned: function (s) { return Number(s.sage) > 0; },
      name: function (s) { return "Sage (" + Number(s.sage) + ")"; },
      description: "Grey-green leaves, soft as felt, that smell of dust and warm resin.",
      alchemy: { source: "rois_grove", form: "herb", rarity: "common", potency: 1, effects: ["restore", "purge"] }
    },
    {
      id: "hornwort", category: "provisions",
      weight: 0.1,
      owned: function (s) { return Number(s.hornwort) > 0; },
      name: function (s) { return "Hornwort (" + Number(s.hornwort) + ")"; },
      description: "A dripping handful of feathery water-weed, dark green and slick to hold.",
      alchemy: { source: "rois_grove", form: "weed", rarity: "uncommon", potency: 1, effects: ["restore", "valor"] }
    },
    {
      id: "wolfsbane", category: "provisions",
      weight: 0.1,
      owned: function (s) { return Number(s.wolfsbane) > 0; },
      name: function (s) { return "Wolfsbane (" + Number(s.wolfsbane) + ")"; },
      description: "Hooded blue flowers on a bundled stem. Every part of it is poison, and Tomlin handles it with gloves.",
      alchemy: { source: "rois_grove", form: "flower", rarity: "uncommon", potency: 1, effects: ["valor", "purge"] }
    },
    {
      id: "grave_ichor", category: "provisions",
      weight: 0.5,
      owned: function (s) { return Number(s.grave_ichor) > 0; },
      name: function (s) { return "Grave Ichor (" + Number(s.grave_ichor) + ")"; },
      description: "Stoppered glass phial of thick oil-black fluid drawn from the drowned dead. Ambrose buys it by the phial.",
      badge: "Sells to a herbalist"
    },
    {
      id: "raw_hide", category: "provisions", weight: 3,
      owned: function (s) { return Number(s.raw_hide) > 0; },
      name: function (s) { return "Raw Hide (" + Number(s.raw_hide) + ")"; },
      description: "A rolled brown animal pelt, scraped rough and still green from skinning. A trapper or the Hide Yard buys it by the piece.",
      badge: "Sells to a trapper"
    },
    {
      id: "boar_tusk", category: "provisions", weight: 0.5,
      owned: function (s) { return Number(s.boar_tusk) > 0; },
      name: function (s) { return "Boar Tusk (" + Number(s.boar_tusk) + ")"; },
      description: "A curved tusk, yellowed and ridged. A trapper buys it by the piece.",
      badge: "Sells to a trapper"
    },
    {
      id: "elk_antler", category: "provisions", weight: 1.5,
      owned: function (s) { return Number(s.elk_antler) > 0; },
      name: function (s) { return "Elk Antler (" + Number(s.elk_antler) + ")"; },
      description: "A branching antler, brown and ridged. A trapper buys it by the piece.",
      badge: "Sells to a trapper"
    },
    // Forage ingredients keep their future alchemy information here, rather than in their
    // descriptions: effects can remain unknown to the player until they discover them.
    {
      id: "sluice_moss", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.sluice_moss) > 0; },
      name: function (s) { return "Sluice-moss (" + Number(s.sluice_moss) + ")"; },
      description: "Green-grey moss scraped from wet brick seams in the Silt-Gate Channels.",
      badge: "Ingredient",
      alchemy: { source: "silt_gates", form: "moss", rarity: "common", potency: 1, effects: ["mend", "resist_poison"] }
    },
    {
      id: "brinecap", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.brinecap) > 0; },
      name: function (s) { return "Brinecap (" + Number(s.brinecap) + ")"; },
      description: "Squat brown-capped fungus speckled white with dried salt, gathered above the channel's high-water line.",
      badge: "Ingredient",
      alchemy: { source: "silt_gates", form: "fungus", rarity: "common", potency: 1, effects: ["resist_poison", "hold_breath"] }
    },
    {
      id: "pale_crackroot", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.pale_crackroot) > 0; },
      name: function (s) { return "Pale Crackroot (" + Number(s.pale_crackroot) + ")"; },
      description: "Chalk-pale roots pulled from a fissure where the street above has found the dark.",
      badge: "Ingredient",
      alchemy: { source: "silt_gates", form: "root", rarity: "uncommon", potency: 1, effects: ["hold_breath", "keen_sight"] }
    },
    {
      id: "cistern_spores", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.cistern_spores) > 0; },
      name: function (s) { return "Cistern Spores (" + Number(s.cistern_spores) + ")"; },
      description: "Folded paper packet of fine pale-ochre dry spores collected from an old culvert beyond the reach of the tide.",
      badge: "Ingredient",
      alchemy: { source: "silt_gates", form: "spore", rarity: "rare", potency: 1, effects: ["keen_sight", "fortify_health"] }
    },
    {
      id: "glowmold", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.glowmold) > 0; },
      name: function (s) { return "Glowmold (" + Number(s.glowmold) + ")"; },
      description: "Scraped patch of damp pale-green mold that gives off a faint blue-green glow in the dark.",
      badge: "Ingredient",
      alchemy: { source: "silt_gates", form: "mold", rarity: "uncommon", potency: 1, effects: ["fortify_health", "mend"] }
    },
    {
      id: "silverleaf", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.silverleaf) > 0; },
      name: function (s) { return "Silverleaf (" + Number(s.silverleaf) + ")"; },
      description: "Soft silver-backed leaves gathered from a rare break in Longshade's canopy.",
      badge: "Ingredient",
      alchemy: { source: "longshade_forest", form: "herb", rarity: "common", potency: 1, effects: ["mend_rest", "clear_mind"] }
    },
    {
      id: "oakheart_balsam", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.oakheart_balsam) > 0; },
      name: function (s) { return "Oakheart Balsam (" + Number(s.oakheart_balsam) + ")"; },
      description: "A fragrant amber resin collected from a scored oak or fallen beech.",
      badge: "Ingredient",
      alchemy: { source: "longshade_forest", form: "resin", rarity: "common", potency: 1, effects: ["mend_rest", "resist_cold"] }
    },
    {
      id: "shadefern", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.shadefern) > 0; },
      name: function (s) { return "Shadefern (" + Number(s.shadefern) + ")"; },
      description: "A cool, dark-green fern cut from wet stone beneath the oldest trees.",
      badge: "Ingredient",
      alchemy: { source: "longshade_forest", form: "fern", rarity: "uncommon", potency: 1, effects: ["resist_cold", "fortify_health"] }
    },
    {
      id: "acorn_truffle", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.acorn_truffle) > 0; },
      name: function (s) { return "Acorn Truffle (" + Number(s.acorn_truffle) + ")"; },
      description: "A knobbly brown truffle unearthed from the leaf mold below an old oak.",
      badge: "Ingredient",
      alchemy: { source: "longshade_forest", form: "truffle", rarity: "rare", potency: 1, effects: ["fortify_health", "surefooted"] }
    },
    {
      id: "brambleberry", category: "provisions", weight: 0.1,
      owned: function (s) { return Number(s.brambleberry) > 0; },
      name: function (s) { return "Brambleberry (" + Number(s.brambleberry) + ")"; },
      description: "A tart, near-black berry picked from briars along a game trail.",
      badge: "Ingredient",
      alchemy: { source: "longshade_forest", form: "berry", rarity: "uncommon", potency: 1, effects: ["surefooted", "clear_mind"] }
    },
    {
      id: "odessa_salve", category: "provisions", owned: "prep_odessa_salve",
      weight: 0.5,
      name: "Tin of Camphor Fat",
      description: "Small tin of pale yellow, pungent herbal lanolin balm from Surgeon Odessa."
    },
    {
      id: "fish_cache", category: "provisions", owned: "found_fish_cache",
      weight: 5,
      name: "Aruaca Provisions Cache",
      description: "Oilcloth-wrapped bundle of dark smoked river fish, strips of dried meat, and pale rushlight candle stubs."
    },
    {
      id: "kestrel_dispatch", category: "provisions",
      weight: 0.1,
      owned: function (s) { return truthy(s.errand_kestrel_unlocked) && !truthy(s.visited_bivouac_kestrel); },
      name: "Sentry Dispatch Order",
      description: "Weathered pine dispatch board clipped with orders beside a bundle of straightened iron bodkins."
    },
    {
      id: "ysolde_requisition", category: "provisions",
      weight: 0.1,
      owned: function (s) { return truthy(s.errand_ysolde_unlocked) && !truthy(s.visited_bivouac_ysolde); },
      name: "Cadre Supply Requisition",
      description: "Small slatted wood crate of yellow beeswax tapers and stamped reagent requisition chits."
    },
    {
      id: "vanguard_grease_chit", category: "provisions",
      weight: 0.1,
      owned: function (s) { return truthy(s.errand_vanguard_unlocked) && !truthy(s.visited_bivouac_lyra); },
      name: "Armorer's Grease Chit",
      description: "Folded grey paper chit signed in dark ink for a measure of armorer's blade-grease."
    },
    {
      id: "customs_vellum", category: "provisions",
      weight: 0.1,
      owned: function (s) { return truthy(s.found_customs_vellum) && !truthy(s.turned_in_customs_vellum); },
      name: "Grey Waterway Toll Register",
      description: "Water-stained provincial toll ledger on heavy vellum, stamped with a cracked red imperial three-headed hawk wax seal."
    },
    {
      id: "waterproof_gear", category: "provisions", owned: "prep_waterproof_gear",
      weight: 4,
      name: "Waterproofing Grease Tins",
      description: "Two sealed tin boxes of pale-amber rendered mutton wax and hoof oil for boots and bowstring seams."
    },

    // ---- documents & leverage ----
    {
      id: "rotten_rib_splinter", category: "documents", owned: "has_rotten_rib_splinter",
      weight: 0.5,
      name: "Sap-Weeping Spruce Splinter",
      description: "A wet, pitch-stained splinter of green mountain spruce sheared from the fourth rib of Slipway Two.",
      badge: "Physical Evidence"
    },
    {
      id: "pellam_pouch", category: "documents", owned: "has_pellam_pouch",
      weight: 0.2,
      name: "Leaf-Stitched Pouch",
      description: "A small leather pouch with a green leaf stitched on the flap, the thread gone grey. Someone sewed it with care.",
      badge: "Evidence"
    },
    {
      id: "ressa_hale_ring", category: "documents", owned: "has_ressa_hale_ring",
      weight: 0.05,
      name: function (s) { return (truthy(s.hale_ring_cassia_spoken) || truthy(s.hale_ring_oswin_spoken)) ? "Ressa Hale's Ring" : "Engraved Gold Ring"; },
      description: function (s) { return truthy(s.hale_ring_cut_known) ? "A worn gold ring engraved R. H., set with a small diamond cut in an unusual, deliberate pattern." : "A worn gold ring engraved R. H., set with a small, sharply cut diamond."; },
      badge: "Quest Item"
    },
    {
      id: "diverted_timber_waybill", category: "documents", owned: "has_diverted_timber_waybill",
      weight: 0.1,
      name: "Diverted Timber Waybill",
      description: "Cream parchment transit waybill stamped in dark wax with Master Hendryk's personal proof-mark, falsely condemning naval heartwood for worm-rot.",
      badge: "Evidence"
    },
    {
      id: "silt_gate_payout_slip", category: "documents", owned: "has_silt_gate_payout_slip",
      weight: 0.1,
      name: "Broker's Payout Slip",
      description: "Folded yellow wax-vellum slip in cramped dark ink, listing the night-sergeants who take weekly payoffs to leave the Silt-Gates unwatched.",
      badge: "Leverage"
    },
    {
      id: "hall_insignia", category: "documents", owned: "has_hall_insignia",
      weight: 0.2,
      name: "Contractor's Insignia",
      description: function (s) {
        var mat = s.insignia_material || "brass";
        var shape = s.insignia_shape || "disc";
        return "A palm-sized " + mat + " contractor's " + shape + ". It records your name, the terms of what you sign, and your rank with each authority that has registered you. The signature in it is yours alone.";
      },
      badge: function (s) {
        var records = insignia().registrations(s);
        if (records.length > 2) return records.length + " authorities";
        return records.map(function (record) { return record.rankName; }).join(" · ");
      }
    },
    {
      id: "letter_of_credit", category: "documents", owned: "has_letter_of_credit",
      weight: 0.1,
      name: "Gilded Scales Letter of Credit",
      description: function (s) {
        return "Redeemable in Port Valen or Alderford — worth " + formatCoinAmount(Number(s.letter_of_credit_value) || 0) + ".";
      }
    },

    // ---- consumables ----
    // (Saint Althea's phial, Ambrose's liniment and draught come from the catalog, in the generated block above.)
  ]
};

// What the worn rings add to one skill ("medicine", "sleight_of_hand"), from each ring's own `skillBonus` field: { total, label }, the label reading "Althea's Stone Ring +1".
// Going through the items counts a ring once even when both slots name it. The sidebar, the fight bar and the manual read this; the roll adds its own in dice_engine.txt
// roll_d20_check, so a new ring needs its line there and its field here.
(typeof window !== "undefined" ? window : global).wornSkillBonus = function (s, skill) {
  var total = 0, names = [];
  INVENTORY.items.forEach(function (it) {
    var n = (it.skillBonus && it.skillBonus[skill]) || 0;
    if (!n || (s.equipped_ring1_id !== it.id && s.equipped_ring2_id !== it.id)) return;
    total += n;
    names.push(it.name + (n < 0 ? " −" : " +") + Math.abs(n));
  });
  return { total: total, label: names.join(", ") };
};

function insignia() { return (typeof window !== "undefined" ? window : global).Insignia; }

/*
 * THE CONTRACTOR'S INSIGNIA. The same brass disc carries the holder's unique magical signature and separate registrations.
 * Each authority keeps its own job count and rank. Insignia.refresh derives ranks from the applicable ladder, which can
 * require finished jobs, a story flag, or both. A rank is "none" until the authority has registered the player.
 * Insignia.issue issues the disc. Insignia.register adds an authority's registration, and Insignia.credit records a finished
 * job for that authority. The callers keep their own replay guards. To add an authority, give it an entry in REGISTRATIONS
 * and define its job count, rank, courier count, registered flag and promotion flags in startup_parts/23.
 * Shared contract scenes get eligibility, gate copy and credit text from canTake, needText, line and courierLine.
 * The ranks are the user's: Gilded Scales Open > Bonded > Sealed > Named (commercial reliability and access to sensitive contracts); House Gault Listed > Proven > Vouched > Commissioned (service,
 * noble sponsorship and delegated authority; Commissioned is granted by the Countess and never earned by repetition, and it does not make the player noble or a retainer); House Karr Hired > Tested > Trusted
 * > Ironmarked (paid work, an appointee's word, the Baron's own mark; Ironmarked is no oath). House Karr is Stenmark's (Resources & Quest/STENMARK_PLAN.md, Insignia ranks): nothing registers with it until stenmark_open.
 */
(typeof window !== "undefined" ? window : global).Insignia = (function () {
  var REGISTRATIONS = {
    scales: {
      region: "Valen Reach", government: "The Gilded Scales", jobs: "hall_jobs_scales", rank: "hall_insignia_rank_scales", creditVar: "cr_credit_scales", registeredVar: "hall_scales_registered",
      registered: function (s) { return truthy(s.has_hall_insignia) && truthy(s.hall_scales_registered); },
      // any Insignia may take a Gilded Scales board's work: finishing the first job registers it with the Scales
      canTake: function (s) { return truthy(s.has_hall_insignia); },
      needText: "The Hall's seal marks the posting as work for a bearer of a Contractor's Insignia. Any Hiring Hall or Factor's Hall in the Valen Reach issues the disc.",
      register: function (s) { s.has_hall_insignia = true; s.hall_scales_registered = true; },
      ladder: [{ id: "open" }, { id: "bonded", jobs: 25 }, { id: "sealed", jobs: 50, flag: "hall_scales_sealed", requirement: "Requires promotion by the Scales." }, { id: "named", jobs: 80, flag: "hall_scales_named", requirement: "Requires promotion by the Scales." }]
    },
    gault: {
      region: "Western Vale", government: "House Gault", jobs: "hall_jobs_gault", rank: "hall_insignia_rank_gault", creditVar: "cr_credit_gault", registeredVar: "hall_gault_registered",
      registered: function (s) { return truthy(s.has_hall_insignia) && truthy(s.hall_gault_registered); },
      // House Gault's work requires registration, Listed or above
      canTake: function (s) { return truthy(s.has_hall_insignia) && truthy(s.hall_gault_registered); },
      needText: "You reach for the posting, and the counterseal at its foot marks House Gault's work. This posting requires a Contractor's Insignia registered with House Gault. The clerks at any town hall in the Western Vale can register a disc you carry or issue one already registered.",
      register: function (s) { s.hall_gault_registered = true; },
      // who has spoken for him toward Vouched: one steward, and Sir Gervase Thorne (Double Watch)
      sponsors: function (s) {
        var steward = { kemp: "Steward Harland Kemp", garside: "Steward Edwin Garside", balfour: "Mayor Eamon Balfour" }[s.hall_gault_vouched_by], out = [];
        if (steward) out.push(steward);
        if (truthy(s.hall_gault_vouched_thorne)) out.push("Sir Gervase Thorne");
        return out;
      },
      ladder: [{ id: "listed" }, { id: "proven", jobs: 20 }, { id: "vouched", jobs: 40, flag: "hall_gault_vouched", requirement: "A sponsor must vouch for you." }, { id: "commissioned", jobs: 65, flag: "hall_gault_commissioned", requirement: "Requires the Countess’s commission." }]
    },
    karr: {
      region: "Stenmark", government: "House Karr", jobs: "hall_jobs_karr", rank: "hall_insignia_rank_karr", creditVar: "cr_credit_karr", registeredVar: "hall_karr_registered",
      registered: function (s) { return truthy(s.has_hall_insignia) && truthy(s.hall_karr_registered); },
      // House Karr's work requires registration, Hired or above. Only the two towns have a counter.
      canTake: function (s) { return truthy(s.has_hall_insignia) && truthy(s.hall_karr_registered); },
      needText: "The mark at the foot of the posting is House Karr's. You need a Contractor's Insignia registered with House Karr to take it. The Muster Halls in Brandreth and Black Pike can register one you carry or sell you one.",
      register: function (s) { s.hall_karr_registered = true; },
      ladder: [{ id: "hired" }, { id: "tested", jobs: 15 }, { id: "trusted", jobs: 35, flag: "hall_karr_trusted", requirement: "A Steward or a fort Captain must sign your Insignia." }, { id: "ironmarked", jobs: 60, flag: "hall_karr_ironmarked", requirement: "Requires the Baron’s own mark." }]
    }
  };
  // A sparse string stat survives ChoiceScript saves and page snapshots. Read-only queries never migrate a save.
  var SERVICE = {
    jobs: { courier: "Courier deliveries", escort: "Caravan escorts", haul: "House moves", perform: "Performances",
      pests: "Pest control", survey: "Road surveys", cart: "Roadside assistance", hazard: "Road hazards",
      stray: "Lost animals", supply: "Supply orders", watch: "Night watches", writ: "Writs served" },
    bounties: { live: "Prisoners delivered alive", dead: "Outlaws confirmed dead", beast: "Beasts hunted" },
    commissions: { singing_tunnel: "The Singing Tunnel", the_weight_of_the_road: "The Weight of the Road",
      one_door_too_many: "One Door Too Many", sour_casks: "The Sour Casks", bolted_mare: "The Mare on the Down",
      bell_in_the_beans: "The Bell in the Beans", wolves_of_langston_chapter_6: "The Wolves of Langston",
      burnt_smithy: "Sparks in the Holt", overdue_peddler: "Word of Aldis Pellam", show_of_hands: "Show of Hands" }
  };
  function readLedger(s) {
    return JSON.parse(s.hall_service || "{}");
  }
  function record(s, id, kind, earnsCredit) {
    var ledger = readLedger(s), row = ledger[id] || { counts: {}, credits: 0 };
    row.counts[kind] = (row.counts[kind] || 0) + 1;
    if (earnsCredit) row.credits++;
    row.day = Number(s.campaign_day) || 0;
    ledger[id] = row;
    s.hall_service = JSON.stringify(ledger);
  }
  function service(s, id, ledger) {
    if (!Object.prototype.hasOwnProperty.call(REGISTRATIONS, id)) return null;
    var reg = REGISTRATIONS[id], rank = rankOf(s, id);
    if (rank === "none") return null;
    var row = (ledger || readLedger(s))[id] || {}, counts = row.counts || {};
    var index = reg.ladder.findIndex(function (r) { return r.id === rank; });
    var next = reg.ladder[index + 1], credits = jobsOf(s, id);
    var result = { id: id, name: reg.government, region: reg.region, rank: rank, tier: index,
      credits: credits, earlier: Math.max(0, credits - (row.credits || 0)), day: row.day || 0,
      courierProgress: Number(s[reg.creditVar]) || 0, courierSet: COURIER_SET,
      next: next && next.id, target: next && next.jobs,
      requirement: next && next.flag && !truthy(s[next.flag]) ? next.requirement : "",
      sponsors: reg.sponsors ? reg.sponsors(s) : [],
      totals: {}, sections: {} };
    Object.keys(SERVICE).forEach(function (group) {
      result.totals[group] = 0;
      result.sections[group] = Object.keys(SERVICE[group]).map(function (key) {
        var count = counts[key] || 0;
        result.totals[group] += count;
        result.totals[key] = count;
        return { label: SERVICE[group][key], count: count };
      });
    });
    return result;
  }
  function jobsOf(s, id) { return Number(s[REGISTRATIONS[id].jobs]) || 0; }
  function rankOf(s, id) {
    var registration = REGISTRATIONS[id], rank = "none";
    if (!registration.registered(s)) return rank;
    for (var i = 0; i < registration.ladder.length; i++) {
      var rung = registration.ladder[i];
      if (rung.jobs !== undefined && jobsOf(s, id) < rung.jobs) break;
      if (rung.flag !== undefined && !truthy(s[rung.flag])) break;
      rank = rung.id;
    }
    return rank;
  }
  function refresh(s) { for (var id in REGISTRATIONS) s[REGISTRATIONS[id].rank] = rankOf(s, id); }
  function registrationOf(id) { return REGISTRATIONS[id] || REGISTRATIONS.scales; }   // anything unknown is a Gilded Scales job, as every job was before the Vale
  var COURIER_SET = 5;   // deliveries that count as one finished job with the issuing authority
  return {
    // Only the author knows about these events. The public service APIs never return them.
    incident: function (s, id, event) {
      if (!Object.prototype.hasOwnProperty.call(REGISTRATIONS, id)) return;
      var data = JSON.parse(s.hall_incidents || "{}"), row = data[id] || {};
      row[event] = (row[event] || 0) + 1;
      data[id] = row;
      s.hall_incidents = JSON.stringify(data);
    },
    incidentCount: function (s, id, event) {
      var row = JSON.parse(s.hall_incidents || "{}")[id];
      return row && typeof row[event] === "number" ? row[event] : 0;
    },
    // Each authority contributes once when its second rank is reached.
    progressionCount: function (s) {
      return Object.keys(REGISTRATIONS).filter(function (id) {
        var rank = rankOf(s, id);
        return rank !== "none" && rank !== REGISTRATIONS[id].ladder[0].id;
      }).length;
    },
    serviceCount: function (s, id, kind) {
      var entry = service(s, id);
      return entry && typeof entry.totals[kind] === "number" ? entry.totals[kind] : 0;
    },
    serviceRecords: function (s) {
      var ledger = readLedger(s);
      return Object.keys(REGISTRATIONS).map(function (id) { return service(s, id, ledger); }).filter(Boolean);
    },
    bountyPaid: function (s, id, slot) {
      var prefix = "bty" + slot + "_";
      this.credit(s, id, truthy(s[prefix + "beast"]) ? "beast" : truthy(s[prefix + "alive"]) ? "live" : "dead");
    },
    registrations: function (s) {
      var out = [];
      for (var id in REGISTRATIONS) {
        var r = rankOf(s, id);
        if (r !== "none") out.push({ id: id, government: REGISTRATIONS[id].government, rank: r, rankName: r.charAt(0).toUpperCase() + r.slice(1), jobs: jobsOf(s, id) });
      }
      return out;
    },
    ids: function () { return Object.keys(REGISTRATIONS); },
    ladder: function (id) { return REGISTRATIONS[id].ladder.map(function (r) { return r.id; }); },
    // what the next rank still requires, for a clerk to read out: { next: rung id ("" at the top or unregistered), jobsLeft: jobs still to finish, flagNeeded: a promotion or grant is also required }
    next: function (s, id) {
      var registration = REGISTRATIONS[id], r = rankOf(s, id), at = -1;
      for (var i = 0; i < registration.ladder.length; i++) if (registration.ladder[i].id === r) at = i;
      if (r === "none" || at < 0 || at >= registration.ladder.length - 1) return { next: "", jobsLeft: 0, flagNeeded: false };
      var rung = registration.ladder[at + 1];
      return { next: rung.id, jobsLeft: rung.jobs !== undefined ? Math.max(0, rung.jobs - jobsOf(s, id)) : 0, flagNeeded: rung.flag !== undefined && !truthy(s[rung.flag]) };
    },
    refresh: refresh,
    // shared board eligibility, gate copy, credit lines and courier progress keep the wording and rules in one place.
    // Every COURIER_SET deliveries credit one job with the authority that issued the parcel.
    canTake: function (s, id) { return !!registrationOf(id).canTake(s); },
    needText: function (id) { return registrationOf(id).needText; },
    line: function (s, id) { var p = registrationOf(id), n = Number(s[p.jobs]) || 0; return "Insignia · " + p.government + " · " + n + (n === 1 ? " job" : " jobs") + " finished"; },
    courierDelivered: function (s, id) {
      var p = registrationOf(id), key = Object.keys(REGISTRATIONS).filter(function (k) { return REGISTRATIONS[k] === p; })[0], c = (Number(s[p.creditVar]) || 0) + 1;
      if (!p.registered(s)) this.register(s, key);
      if (c >= COURIER_SET) { s[p.creditVar] = 0; this.credit(s, key, "courier"); }
      else { s[p.creditVar] = c; record(s, key, "courier", false); }
    },
    courierLine: function (s, id) {
      var p = registrationOf(id), c = Number(s[p.creditVar]) || 0;
      return c === 0 ? this.line(s, id) : "Insignia · " + p.government + " · Courier work: " + c + " of " + COURIER_SET + " deliveries toward the next job";
    },
    // issue: a government's hall sells the blank disc. Registration is handled by register.
    issue: function (s) { s.has_hall_insignia = true; refresh(s); },
    register: function (s, id) { REGISTRATIONS[id].register(s); refresh(s); },
    // finishing a job registers the player with the employer if needed and records the job;
    // crossing into Rank 2 updates quests_finished immediately so refresh checks stay identical
    // on pages that ran advance_time before crediting the Insignia.
    credit: function (s, id, kind) {
      if (kind) record(s, id, kind, true);
      var prev = rankOf(s, id);
      // The wagon master also hires travellers without a disc. Keep their work on file
      // until registration without issuing a free disc or bypassing the local hall.
      if (!REGISTRATIONS[id].registered(s) && (kind !== "escort" || this.canTake(s, id))) REGISTRATIONS[id].register(s);
      s[REGISTRATIONS[id].jobs] = jobsOf(s, id) + 1;
      refresh(s);
      var next = rankOf(s, id), r1 = REGISTRATIONS[id].ladder[0].id;
      if ((prev === "none" || prev === r1) && next !== "none" && next !== r1) {
        s.quests_finished = (Number(s.quests_finished) || 0) + 1;
        if (Number(s.level_up_sessions_needed) > 0 && Number(s.training_sessions) >= Number(s.level_up_sessions_needed) && s.quests_finished >= Number(s.level_up_quests_needed)) s.level_up_ready = true;
      }
    }
  };
})();

// Shared with lorebook-data.js's own local copy of this idea (core.truthy in
// lorebook.js) -- kept here too so this file has no load-order dependency on it.
function truthy(v) { return v === true || v === "true"; }

// Mirrors startup.txt's describe_silver_amount (10 silver = 1 gold crown) so the
// Letter of Credit's value reads the same here as it does on the dossier page.
function formatCoinAmount(totalSilver) {
  var gold = (totalSilver - (totalSilver % 10)) / 10;
  var silver = totalSilver % 10;
  var goldStr = gold === 1 ? "1 Gold Crown" : (gold + " Gold Crowns");
  var silverStr = silver === 1 ? "1 Silver Mark" : (silver + " Silver Marks");
  if (gold > 0 && silver > 0) return goldStr + ", " + silverStr;
  return gold > 0 ? goldStr : silverStr;
}
