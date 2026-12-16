/*
 * EQUIPMENT PANEL ENGINE -- the write-back half of the Inventory panel. Reads
 * window.EQUIPMENT_CATALOG (generated from equipment.txt by tools/gen_equipment_data.js)
 * and mutates window.stats directly, mirroring equipment.txt's apply_<slot>_loadout /
 * recalculate_armor_class / toggle_shield_equipped / swap_active_sidearm labels.
 *
 * This is a deliberate, scoped exception to "ChoiceScript is the only place game rules
 * live" -- see the design discussion this was built from: the alternative (a real
 * JS-invokes-a-ChoiceScript-subroutine bridge) is architecturally possible in this engine
 * (gosub_scene's resume state lives in stats.choice_subscene_stack, and headless.js
 * already proves a DOM-free Scene can run real .txt logic) but is a much bigger, riskier
 * piece of engine-level plumbing. This mirror keeps the risk small and contained:
 *   - Item DATA (names/damage/AC per id) is never hand-duplicated -- it's parsed
 *     straight from equipment.txt by gen_equipment_data.js, so it can't drift.
 *   - Only the RULES are hand-ported here, and they're intentionally small and stable:
 *     recalcArmorClass (~15 lines) and the two-handed-weapon-drops-shield rule (~5
 *     lines). tools/check_ac_formula_sync.js runs the REAL recalculate_armor_class
 *     headlessly against random equipment/class combos and diffs it against
 *     recalcArmorClass below, so a future edit to the real formula that isn't mirrored
 *     here gets caught by that script, not discovered by a player.
 *   - Attunement (hearthstone_talisman) is deliberately NOT handled here -- it cascades
 *     into recalculate_attuned_bonuses (startup.txt), which touches CON and HP max. Left
 *     entirely to the Dossier's existing Equipment menu.
 */
(function () {
  "use strict";

  var EQ = window.EquipmentEngine = window.EquipmentEngine || {};

  function truthy(v) { return v === true || v === "true"; }
  function num(v) { var n = Number(v); return isNaN(n) ? 0 : n; }

  function catalog() { return (window.EQUIPMENT_CATALOG || {}); }

  function findEntry(bucket, id) {
    var list = catalog()[bucket] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].ids.indexOf(id) !== -1) return list[i];
    }
    return null;
  }

  function resolveFieldValue(field, s) {
    if (!field) return undefined;
    return field.type === "statRef" ? s[field.value] : field.value;
  }

  // Ring entries are keyed on item_id and set new_ring_desc/new_ring_prose (matching
  // equipment.txt's apply_ring_loadout, which is itself parametrized by slot) -- remap
  // those two generic field names onto ring1_/ring2_ before writing them into stats.
  function fieldNameForSlot(bucket, fieldName, ringSlot) {
    if (bucket !== "ring") return fieldName;
    if (fieldName === "new_ring_desc") return "ring" + ringSlot + "_desc";
    if (fieldName === "new_ring_prose") return "ring" + ringSlot + "_prose";
    return fieldName;
  }

  // Mirrors apply_<slot>_loadout: look up the id's catalog entry and write its fields.
  function applyCatalogEntry(bucket, id, s, ringSlot) {
    var entry = findEntry(bucket, id);
    if (!entry) return false;
    Object.keys(entry.fields).forEach(function (fieldName) {
      var value = resolveFieldValue(entry.fields[fieldName], s);
      s[fieldNameForSlot(bucket, fieldName, ringSlot)] = value;
    });
    // A timed-magic weapon (the scrapling claw): once the campaign day is past the day its magic held to, equipping it brings the plain stats back, as equipment.txt's nested check does.
    if (entry.fade && num(s.campaign_day) > num(s[entry.fade.until])) {
      Object.keys(entry.fade.fields).forEach(function (fieldName) {
        s[fieldNameForSlot(bucket, fieldName, ringSlot)] = resolveFieldValue(entry.fade.fields[fieldName], s);
      });
    }
    return true;
  }

  // Mirrors apply_weapon_loadout's trailing shield rule (equipment.txt lines ~99-104):
  // a two-handed weapon always drops the shield; switching back to a one-handed weapon
  // restores it if the player still wants it up.
  function applyWeaponShieldRule(s) {
    // Tavern Brawler (the feat): bare fists deal 1d4, as apply_weapon_loadout sets after its id table.
    if (truthy(s.feat_tavern_brawler) && s.weapon === "unarmed") s.weapon_damage = "1d4 bludgeoning";
    if (s.weapon_hands === "two_handed") {
      s.shield_equipped = false;
    } else if ((truthy(s.has_shield) || truthy(s.has_steel_shield)) && truthy(s.wants_shield_equipped)) {
      if (!s.equipped_shield_id || s.equipped_shield_id === "none") {
        s.equipped_shield_id = truthy(s.has_steel_shield) ? "steel_shield" : "shield";
        applyCatalogEntry("shield", s.equipped_shield_id, s);
      }
      s.shield_equipped = true;
    }
  }

  // Mirrors recalculate_armor_class (equipment.txt lines ~511-543) exactly. Kept in
  // lockstep by tools/check_ac_formula_sync.js -- if you edit the real label, run that
  // script and fix this to match before shipping.
  EQ.recalcArmorClass = function recalcArmorClass(s) {
    // Base AC and the DEX cap come from the worn armor (apply_armor_loadout: armor_base_ac, armor_dex_cap; 99 = no cap, 0 = heavy).
    // Number(): a save/restore can hand these back as strings.
    var baseAc = Number(s.armor_base_ac) || 0;
    var dexCap = Number(s.armor_dex_cap);
    var effectiveDexMod = Number(s.dex_mod) || 0;
    // Medium Armor Master (the feat): +3 rather than +2 from DEX in medium armor, with DEX 16 or more.
    if (truthy(s.feat_medium_armor_master) && s.armor_tier === "medium" && (Number(s.dexterity) || 0) >= 16 && dexCap === 2) dexCap = 3;
    if (effectiveDexMod > dexCap) effectiveDexMod = dexCap;
    if (s.armor_type === "cloth") {
      if (num(s.mage_armor_minutes_left) > 0 && !truthy(s.head_is_armor)) baseAc = 13;
      if (s.character_class === "barbarian" && !truthy(s.head_is_armor)) baseAc = 10 + (Number(s.con_mod) || 0);
    }
    var ac = baseAc + effectiveDexMod;
    if (truthy(s.head_is_armor) && Number(s.head_ac) > 0) ac += Number(s.head_ac);
    if (truthy(s.shield_equipped)) {
      if (s.shield_prose === "free off-hand") applyCatalogEntry("shield", s.equipped_shield_id || "shield", s);
      ac += (Number(s.shield_ac) > 0 ? Number(s.shield_ac) : 1);
    } else {
      s.shield_prose = "free off-hand";
    }
    if (s.fighting_style === "defense") ac += 1;
    if (s.equipped_ring1_id === "slipknife_ring" || s.equipped_ring2_id === "slipknife_ring") ac += 1;   // the Slipknife Ring
    s.armor_class = ac;
    EQ.recalcProficiency(s);
  };

  // Mirrors armor_tier (apply_armor_loadout), armor_prof_check and recalculate_proficiency in
  // equipment.txt, so the sidebar's "not proficient" warning follows a panel swap immediately.
  // Nothing is grandfathered: the class kit is trained by construction. Also mirrors the casting rule (2026-10-25): untrained armor or a shield sets spells_blocked and refreshes the known_ spell flags.
  EQ.recalcProficiency = function recalcProficiency(s) {
    // armor_tier is set with the armor itself (apply_armor_loadout), so a panel swap already carries it.
    var tier = s.armor_tier || "none";
    var c = s.character_class, ok = false;
    if (tier === "none" || c === "none") ok = true;
    if (c === "fighter") ok = true;
    if ((c === "barbarian" || c === "ranger") && tier !== "heavy") ok = true;
    if ((c === "bard" || c === "rogue" || c === "warlock") && tier === "light") ok = true;
    s.armor_nonprof = !ok;
    // Shields: fighter, barbarian and ranger are trained. Mirrors shield_prof_check in equipment.txt.
    var shieldOk = c === "fighter" || c === "barbarian" || c === "ranger" || c === "none";
    s.shield_nonprof = truthy(s.shield_equipped) && !shieldOk;
    s.spells_blocked = !!(s.armor_nonprof || s.shield_nonprof);
    s.spells_blocked_why = s.armor_nonprof ? "You are not trained in the armor you wear, and it spoils your casting." : (s.shield_nonprof ? "You are not trained in the shield you carry, and it spoils your casting." : "");
    EQ.refreshKnown(s);
  };

  // Mirrors refresh_known_spells (character_progression.txt): known_<spell> is true when the spell is in one of the character's slots AND casting is not spoiled; what an item grants
  // (item_cantrip, the worn ring's cantrip) is not the character's own casting and stays. Every known_ stat is a spell, so the ids come from the stats themselves.
  // The slots to read are spell-data.js's own list (window.SPELL_SLOTS, part of it generated from tools/spell_book.json), less item_cantrip, which the
  // line at the end of this function grants whether or not casting is spoiled. This was a hand-written copy and it went stale: it stopped at slot 3 while
  // the book grew to 12 wizard, 6 warlock and 8 bard slots, so refreshing equipment set a bard's fourth verse or a warlock's third pact spell back to
  // unknown. Read at call time, so the script load order in index.html does not matter.
  function knownSlots() {
    var all = window.SPELL_SLOTS || [];
    return all.filter(function (f) { return f !== "item_cantrip"; });
  }
  EQ.refreshKnown = function refreshKnown(s) {
    var blocked = truthy(s.spells_blocked), KNOWN_SLOTS = knownSlots();
    Object.keys(s).forEach(function (k) {
      if (k.indexOf("known_") !== 0) return;
      var id = k.slice(6);
      s[k] = !blocked && KNOWN_SLOTS.some(function (slot) { return s[slot] === id; });
    });
    if (truthy(s.inv_otherworldly_leap) && !blocked) s.known_jump = true;
    if (truthy(s.feature_fiend_spells) && !blocked) { s.known_burning_hands = true; s.known_scorching_ray = true; s.known_command = true; }
    if (truthy(s.feature_animal_speaker) && !blocked) s.known_speak_with_animals = true;
    if (truthy(s.feature_dread_ambusher) && !blocked) s.known_disguise_self = true;
    // Fey-Touched and Shadow-Touched (the feats): the feat's 2nd-level spell and the one chosen with it.
    if (truthy(s.feat_fey_touched) && !blocked) { s.known_misty_step = true; if (("known_" + s.feat_fey_spell) in s) s["known_" + s.feat_fey_spell] = true; }
    if (truthy(s.feat_shadow_touched) && !blocked) { s.known_invisibility = true; if (("known_" + s.feat_shadow_spell) in s) s["known_" + s.feat_shadow_spell] = true; }
    // Worn items that grant a cantrip (mirrors refresh_known_spells in character_progression.txt).
    s.item_cantrip = "none";
    s.item_cantrip_desc = "";
    if ((s.equipped_ring1_id === "toll_seal_ring" || s.equipped_ring2_id === "toll_seal_ring") && !s.known_guidance) {
      s.item_cantrip = "guidance";
      s.item_cantrip_desc = "Guidance, from the Officer's Signet Ring: a soft, murmured working that steadies your hand or sharpens your mind for one task. It lasts only while you wear the ring.";
    }
    if (s.item_cantrip && s.item_cantrip !== "none" && ("known_" + s.item_cantrip) in s) s["known_" + s.item_cantrip] = true;
  };

  // The slot-id stat each bucket's equip state lives in (mirrors equip_<slot>'s own
  // "*set equipped_x_id new_x_id" line). Ring is handled separately (two slots).
  var ID_STAT = {
    weapon: "equipped_weapon_id", sidearm: "equipped_sidearm_id", armor: "equipped_armor_id",
    head: "equipped_head_id", cloak: "equipped_cloak_id", hands: "equipped_hands_id",
    waist: "equipped_waist_id", feet: "equipped_feet_id", neck: "equipped_neck_id"
  };

  // Top-level write action -- the only thing the Inventory panel calls directly.
  // ringSlot is "1" or "2", only meaningful when bucket === "ring".
  EQ.equipItem = function equipItem(bucket, id, ringSlot) {
    var s = window.stats;
    if (!s) return;
    if (bucket === "shield") {
      if (id === "none") {
        s.equipped_shield_id = "none";
        applyCatalogEntry("shield", "none", s);
        s.shield_equipped = false;
        s.wants_shield_equipped = false;
      } else if (id) {
        if (s.weapon_hands !== "two_handed") {
          s.equipped_shield_id = id;
          applyCatalogEntry("shield", id, s);
          s.shield_equipped = true;
          s.wants_shield_equipped = true;
        }
      } else if (s.weapon_hands !== "two_handed") {
        if (truthy(s.shield_equipped)) {
          s.shield_equipped = false;
          s.wants_shield_equipped = false;
        } else {
          if (!s.equipped_shield_id || s.equipped_shield_id === "none") {
            s.equipped_shield_id = truthy(s.has_steel_shield) ? "steel_shield" : (truthy(s.has_shield) ? "shield" : "none");
            applyCatalogEntry("shield", s.equipped_shield_id, s);
          }
          if (s.equipped_shield_id && s.equipped_shield_id !== "none") {
            s.shield_equipped = true;
            s.wants_shield_equipped = true;
          }
        }
      }
      EQ.recalcArmorClass(s);
      return;
    }
    if (bucket === "ring") {
      s["equipped_ring" + ringSlot + "_id"] = id;
      applyCatalogEntry("ring", id, s, ringSlot);
      EQ.recalcArmorClass(s);   // the Slipknife Ring is +1 AC
      return;
    }
    var idStat = ID_STAT[bucket];
    if (!idStat) return;
    // Mirrors equip_hands / equip_waist: Rorik's camp gifts have no ownership flag, so note them before they are swapped out.
    if (bucket === "hands" && s.equipped_hands_id === "rorik_grip_wraps" && id !== "rorik_grip_wraps") s.has_rorik_grip_wraps = true;
    if (bucket === "waist" && s.equipped_waist_id === "rorik_campaign_belt" && id !== "rorik_campaign_belt") s.has_rorik_campaign_belt = true;
    // Mirrors equip_weapon's swap-instead-of-overwrite guard (equipment.txt): if this id is
    // already sitting in the sidearm slot, swap the two rather than duplicating it into both
    // and orphaning the old weapon -- sidearm items have no has_x flag to fall back on.
    if (bucket === "weapon" && id === s.equipped_sidearm_id) {
      s.equipped_sidearm_id = s.equipped_weapon_id;
      applyCatalogEntry("sidearm", s.equipped_sidearm_id, s);
    }
    s[idStat] = id;
    applyCatalogEntry(bucket, id, s);
    if (bucket === "weapon") applyWeaponShieldRule(s);
    if (bucket === "weapon" || bucket === "armor" || bucket === "head") EQ.recalcArmorClass(s);
  };

  // Mirrors swap_active_sidearm (equipment.txt lines ~420-428).
  EQ.swapSidearm = function swapSidearm() {
    var s = window.stats;
    if (!s) return;
    var holdId = s.equipped_weapon_id;
    s.equipped_weapon_id = s.equipped_sidearm_id;
    s.equipped_sidearm_id = holdId;
    applyCatalogEntry("weapon", s.equipped_weapon_id, s);
    applyCatalogEntry("sidearm", s.equipped_sidearm_id, s);
    applyWeaponShieldRule(s);
    EQ.recalcArmorClass(s);
  };

  // For the panel's dropdowns: every id this bucket's catalog knows about, with its
  // resolved display description. Filtering to what the player can actually pick from
  // is the panel's job (inventory.js), not this engine's -- it just answers "what would
  // this id look like."
  EQ.describeOption = function describeOption(bucket, id, ringSlot) {
    var entry = findEntry(bucket, id);
    if (!entry) return id;
    var s = window.stats || {};
    var descField = bucket === "ring" ? "new_ring_desc" : (bucket + "_desc");
    var f = entry.fields[descField];
    return f ? resolveFieldValue(f, s) : id;
  };

  EQ.getEquippedId = function getEquippedId(bucket, ringSlot) {
    var s = window.stats || {};
    if (bucket === "shield") return truthy(s.shield_equipped) ? (s.equipped_shield_id || "shield") : "none";
    if (bucket === "ring") return s["equipped_ring" + ringSlot + "_id"] || "none";
    var idStat = ID_STAT[bucket];
    return idStat ? s[idStat] : undefined;
  };

  EQ.catalogIdsForSlot = function catalogIdsForSlot(bucket) {
    var list = catalog()[bucket] || [];
    var ids = [];
    list.forEach(function (entry) { entry.ids.forEach(function (id) { ids.push(id); }); });
    return ids;
  };
})();
