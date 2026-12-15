/*
 * GENERATED FILE -- do not hand-edit. Produced by tools/gen_equipment_data.js from
 * web/mygame/scenes/equipment.txt's apply_<slot>_loadout tables. Regenerate with
 * `node tools/gen_equipment_data.js`, or just run `node compile.js`, which does it
 * automatically before bundling play_game.html.
 *
 * Shape: window.EQUIPMENT_CATALOG.<slot> is an array of { ids: [...], fields: {...}, fade?: { until, fields } }.
 * A fade block (a timed-magic weapon) applies its fields once campaign_day is past the stat named in until.
 * Each field value is either { type: "literal", value } or { type: "statRef", value }
 * -- a statRef means "read this off window.stats at apply-time" (used by the
 * "starting" weapon/sidearm entries, which copy from starting_weapon_desc etc.
 * instead of a fixed string). See equipment-panel.js's applyCatalogEntry for how
 * these get resolved.
 */
window.EQUIPMENT_CATALOG = {
  "weapon": [
    {
      "ids": [
        "starting"
      ],
      "fields": {
        "weapon_light": {
          "type": "statRef",
          "value": "starting_weapon_light"
        },
        "weapon_ammo": {
          "type": "statRef",
          "value": "starting_weapon_ammo"
        },
        "weapon_versatile": {
          "type": "statRef",
          "value": "starting_weapon_versatile"
        },
        "weapon_heavy": {
          "type": "statRef",
          "value": "starting_weapon_heavy"
        },
        "weapon": {
          "type": "statRef",
          "value": "starting_weapon"
        },
        "weapon_desc": {
          "type": "statRef",
          "value": "starting_weapon_desc"
        },
        "weapon_damage": {
          "type": "statRef",
          "value": "starting_weapon_damage"
        },
        "weapon_damage_type": {
          "type": "statRef",
          "value": "starting_weapon_damage_type"
        },
        "weapon_type": {
          "type": "statRef",
          "value": "starting_weapon_type"
        },
        "weapon_hands": {
          "type": "statRef",
          "value": "starting_weapon_hands"
        },
        "weapon_prose": {
          "type": "statRef",
          "value": "starting_weapon"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        }
      }
    },
    {
      "ids": [
        "timber_axe"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "battleaxe"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Battleaxe"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "battleaxe"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "stiletto"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "stiletto"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Stiletto"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "stiletto"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "road_club"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "wooden club"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Wooden Club"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "club"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rough_spear"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "rough spear"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Rough Spear"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "rough spear"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "cord_sling"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "cord sling"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Cord Sling"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "sling"
        },
        "weapon_reach": {
          "type": "literal",
          "value": "medium"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "hunting_bow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "hunting bow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Hunting Bow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "hunting bow"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": "arrow"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_quarterstaff"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "ash quarterstaff"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Ash Quarterstaff"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "ash quarterstaff"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_spear"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "spear"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Spear"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "spear"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_shortbow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "shortbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Shortbow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "shortbow"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": "arrow"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "flimsy_jeweled_dagger"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "jeweled dagger"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Flimsy Jeweled Dagger"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "jeweled dagger"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "scrapling_claw_weapon"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "scrapling claw"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Scrapling Claw"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "hooked wooden claw"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      },
      "fade": {
        "indent": 2,
        "until": "magic_until_scrapling_claw_weapon",
        "fields": {
          "weapon_magic": {
            "type": "literal",
            "value": 0
          },
          "weapon_magical": {
            "type": "literal",
            "value": false
          }
        }
      }
    },
    {
      "ids": [
        "moonshard"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "moonshard"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Moonshard"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "pale dagger"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longsword"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "longsword"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Longsword"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "longsword"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "shortsword"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "shortsword"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Shortsword"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "shortsword"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rapier"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "rapier"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Rapier"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "rapier"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "scimitar"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "scimitar"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Scimitar"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "scimitar"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "warhammer"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "warhammer"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Warhammer"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "warhammer"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greataxe"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "greataxe"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Greataxe"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d12 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "greataxe"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longbow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "longbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Longbow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "longbow"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": "arrow"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "mace"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "mace"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Mace"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "mace"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "handaxe"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "handaxe"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Handaxe"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "handaxe"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greatsword"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "greatsword"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Greatsword"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "2d6 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "greatsword"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "maul"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "maul"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Maul"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "2d6 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "maul"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "morningstar"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "morningstar"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Morningstar"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "morningstar"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "flail"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "flail"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Flail"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "flail"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "war_pick"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "war pick"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "War Pick"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "war pick"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "sickle"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "sickle"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Sickle"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "sickle"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "light_hammer"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "light hammer"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Light Hammer"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "light hammer"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "javelin"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "javelin"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Javelin"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "javelin"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greatclub"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "greatclub"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Greatclub"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "greatclub"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "dart"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "dart"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Dart"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "dart"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "light_crossbow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "light crossbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Light Crossbow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "light crossbow"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "pike"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "pike"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Pike"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d10 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "pike"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "glaive"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "glaive"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Glaive"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d10 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "glaive"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "halberd"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "halberd"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Halberd"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d10 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "halberd"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "heavy_crossbow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "heavy crossbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Heavy Crossbow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d10 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "heavy crossbow"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longsword_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "longsword"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Longsword +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "longsword"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rapier_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "rapier"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Rapier +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "rapier"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "dagger_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "dagger"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Dagger +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "dagger"
        },
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "mace_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "mace"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Mace +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "mace"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "shortbow_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "shortbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Shortbow +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "shortbow"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": "arrow"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greataxe_plus1"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "greataxe"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Greataxe +1"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d12 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "greataxe"
        },
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "ice_spiked_greatclub"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "greatclub"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Ice Spiked Greatclub"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "greatclub"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 1
        },
        "weapon_magical": {
          "type": "literal",
          "value": true
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 4
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": "cold"
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": true
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "ash_spear"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "spear"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Spear"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "reach"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "spear"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "felling_axe"
      ],
      "fields": {
        "weapon_heavy": {
          "type": "literal",
          "value": true
        },
        "weapon": {
          "type": "literal",
          "value": "broadaxe"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Broadaxe"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d12 slashing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "broadaxe"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "matched_dagger"
      ],
      "fields": {
        "weapon_light": {
          "type": "literal",
          "value": true
        },
        "weapon": {
          "type": "literal",
          "value": "dagger"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Dagger"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "finesse"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "dagger"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "hand_crossbow"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "crossbow"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Crossbow"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "weapon_type": {
          "type": "literal",
          "value": "ranged"
        },
        "weapon_reach": {
          "type": "literal",
          "value": "medium"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "crossbow"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "weapon": {
          "type": "literal",
          "value": "unarmed"
        },
        "weapon_desc": {
          "type": "literal",
          "value": "Unarmed"
        },
        "weapon_damage": {
          "type": "literal",
          "value": "1 bludgeoning"
        },
        "weapon_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "weapon_type": {
          "type": "literal",
          "value": "melee"
        },
        "weapon_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "weapon_prose": {
          "type": "literal",
          "value": "bare fists"
        },
        "weapon_magic": {
          "type": "literal",
          "value": 0
        },
        "weapon_magical": {
          "type": "literal",
          "value": false
        },
        "weapon_silvered": {
          "type": "literal",
          "value": false
        },
        "weapon_adamantine": {
          "type": "literal",
          "value": false
        },
        "weapon_flimsy": {
          "type": "literal",
          "value": false
        },
        "weapon_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "weapon_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "weapon_crit_stun": {
          "type": "literal",
          "value": false
        },
        "weapon_reach": {
          "type": "literal",
          "value": "long"
        },
        "weapon_ammo": {
          "type": "literal",
          "value": ""
        },
        "weapon_versatile": {
          "type": "literal",
          "value": ""
        },
        "weapon_heavy": {
          "type": "literal",
          "value": false
        },
        "weapon_light": {
          "type": "literal",
          "value": false
        }
      }
    }
  ],
  "sidearm": [
    {
      "ids": [
        "starting"
      ],
      "fields": {
        "sidearm_light": {
          "type": "statRef",
          "value": "starting_weapon_light"
        },
        "sidearm_versatile": {
          "type": "statRef",
          "value": "starting_weapon_versatile"
        },
        "sidearm_heavy": {
          "type": "statRef",
          "value": "starting_weapon_heavy"
        },
        "sidearm": {
          "type": "statRef",
          "value": "starting_weapon"
        },
        "sidearm_desc": {
          "type": "statRef",
          "value": "starting_weapon_desc"
        },
        "sidearm_damage": {
          "type": "statRef",
          "value": "starting_weapon_damage"
        },
        "sidearm_damage_type": {
          "type": "statRef",
          "value": "starting_weapon_damage_type"
        },
        "sidearm_type": {
          "type": "statRef",
          "value": "starting_weapon_type"
        },
        "sidearm_hands": {
          "type": "statRef",
          "value": "starting_weapon_hands"
        },
        "sidearm_prose": {
          "type": "statRef",
          "value": "starting_weapon"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        }
      }
    },
    {
      "ids": [
        "ash_spear"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "spear"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Spear"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "spear"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "felling_axe"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "felling axe"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Felling Axe"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "felling axe"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "matched_dagger"
      ],
      "fields": {
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm": {
          "type": "literal",
          "value": "dagger"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Dagger"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "dagger"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "hand_crossbow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "crossbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Holstered Crossbow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "medium"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "crossbow"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "timber_axe"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "battleaxe"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Battleaxe"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "battleaxe"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "stiletto"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "stiletto"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Stiletto"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "stiletto"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "road_club"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "wooden club"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Hung Wooden Club"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "club"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rough_spear"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "rough spear"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Rough Spear"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "rough spear"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "cord_sling"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "cord sling"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Coiled Cord Sling"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "sling"
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "medium"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "hunting_bow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "hunting bow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Hunting Bow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "hunting bow"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_quarterstaff"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "ash quarterstaff"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Ash Quarterstaff"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "ash quarterstaff"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_spear"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "spear"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Spear"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "spear"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d8"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longshade_shortbow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "shortbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Shortbow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "shortbow"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "flimsy_jeweled_dagger"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "jeweled dagger"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Flimsy Jeweled Dagger"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "jeweled dagger"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "scrapling_claw_weapon"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "scrapling claw"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Hung Scrapling Claw"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "hooked wooden claw"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      },
      "fade": {
        "indent": 2,
        "until": "magic_until_scrapling_claw_weapon",
        "fields": {
          "sidearm_magic": {
            "type": "literal",
            "value": 0
          },
          "sidearm_magical": {
            "type": "literal",
            "value": false
          }
        }
      }
    },
    {
      "ids": [
        "moonshard"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "moonshard"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Moonshard"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "pale dagger"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longsword"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "longsword"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Longsword"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "longsword"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "shortsword"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "shortsword"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Shortsword"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "shortsword"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rapier"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "rapier"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Rapier"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "rapier"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "scimitar"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "scimitar"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Scimitar"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "scimitar"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "warhammer"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "warhammer"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Warhammer"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "warhammer"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greataxe"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "greataxe"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Greataxe"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d12 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "greataxe"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longbow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "longbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Longbow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "longbow"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "mace"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "mace"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Mace"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "mace"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "handaxe"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "handaxe"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Handaxe"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "handaxe"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greatsword"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "greatsword"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Greatsword"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "2d6 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "greatsword"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "maul"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "maul"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Maul"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "2d6 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "maul"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "morningstar"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "morningstar"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Morningstar"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "morningstar"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "flail"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "flail"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Flail"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "flail"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "war_pick"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "war pick"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung War Pick"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "war pick"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "sickle"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "sickle"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Hooked Sickle"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "sickle"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "light_hammer"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "light hammer"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Light Hammer"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "light hammer"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "javelin"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "javelin"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Javelin"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "javelin"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greatclub"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "greatclub"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Greatclub"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "greatclub"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "dart"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "dart"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Tucked Dart"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "dart"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "light_crossbow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "light crossbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Light Crossbow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "light crossbow"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "pike"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "pike"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Pike"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d10 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "pike"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "glaive"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "glaive"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Glaive"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d10 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "glaive"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "halberd"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "halberd"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Halberd"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d10 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "reach"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "halberd"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "heavy_crossbow"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "heavy crossbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Heavy Crossbow"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d10 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "heavy crossbow"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "longsword_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "longsword"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Longsword +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "longsword"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": "1d10"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rapier_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "rapier"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Rapier +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "rapier"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "dagger_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "dagger"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Sheathed Dagger +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d4 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "finesse"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "dagger"
        },
        "sidearm_light": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "mace_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "mace"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Mace +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "mace"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "shortbow_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "shortbow"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Shortbow +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d6 piercing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "piercing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "ranged"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "shortbow"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "greataxe_plus1"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "greataxe"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Greataxe +1"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d12 slashing"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "slashing"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "greataxe"
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": true
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "ice_spiked_greatclub"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "greatclub"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "Slung Ice Spiked Greatclub"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "1d8 bludgeoning"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "bludgeoning"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "melee"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "two_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "greatclub"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 1
        },
        "sidearm_magical": {
          "type": "literal",
          "value": true
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 4
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": "cold"
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": true
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "sidearm": {
          "type": "literal",
          "value": "none"
        },
        "sidearm_desc": {
          "type": "literal",
          "value": "None"
        },
        "sidearm_damage": {
          "type": "literal",
          "value": "none"
        },
        "sidearm_damage_type": {
          "type": "literal",
          "value": "none"
        },
        "sidearm_type": {
          "type": "literal",
          "value": "none"
        },
        "sidearm_hands": {
          "type": "literal",
          "value": "one_handed"
        },
        "sidearm_prose": {
          "type": "literal",
          "value": "empty hand"
        },
        "sidearm_magic": {
          "type": "literal",
          "value": 0
        },
        "sidearm_magical": {
          "type": "literal",
          "value": false
        },
        "sidearm_silvered": {
          "type": "literal",
          "value": false
        },
        "sidearm_adamantine": {
          "type": "literal",
          "value": false
        },
        "sidearm_flimsy": {
          "type": "literal",
          "value": false
        },
        "sidearm_bonus_dmg_sides": {
          "type": "literal",
          "value": 0
        },
        "sidearm_bonus_dmg_type": {
          "type": "literal",
          "value": ""
        },
        "sidearm_crit_stun": {
          "type": "literal",
          "value": false
        },
        "sidearm_reach": {
          "type": "literal",
          "value": "long"
        },
        "sidearm_versatile": {
          "type": "literal",
          "value": ""
        },
        "sidearm_heavy": {
          "type": "literal",
          "value": false
        },
        "sidearm_light": {
          "type": "literal",
          "value": false
        }
      }
    }
  ],
  "armor": [
    {
      "ids": [
        "starting"
      ],
      "fields": {
        "armor": {
          "type": "statRef",
          "value": "starting_armor"
        },
        "armor_desc": {
          "type": "statRef",
          "value": "starting_armor_desc"
        },
        "armor_type": {
          "type": "statRef",
          "value": "starting_armor_type"
        },
        "armor_prose": {
          "type": "statRef",
          "value": "starting_armor"
        },
        "armor_base_ac": {
          "type": "statRef",
          "value": "starting_armor_base_ac"
        },
        "armor_dex_cap": {
          "type": "statRef",
          "value": "starting_armor_dex_cap"
        },
        "armor_tier": {
          "type": "statRef",
          "value": "starting_armor_tier"
        }
      }
    },
    {
      "ids": [
        "brigandine"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "brigandine"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Studded Gambeson"
        },
        "armor_type": {
          "type": "literal",
          "value": "brigandine"
        },
        "armor_prose": {
          "type": "literal",
          "value": "gambeson"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 13
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "chain_jack"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "chain-jack"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Iron Chain Shirt"
        },
        "armor_type": {
          "type": "literal",
          "value": "chain_jack"
        },
        "armor_prose": {
          "type": "literal",
          "value": "chain shirt"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 13
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "plate_harness"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "plate-harness"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Iron Plate Harness"
        },
        "armor_type": {
          "type": "literal",
          "value": "plate_harness"
        },
        "armor_prose": {
          "type": "literal",
          "value": "plate harness"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 18
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 0
        },
        "armor_tier": {
          "type": "literal",
          "value": "heavy"
        }
      }
    },
    {
      "ids": [
        "court_coat"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "court-coat"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Envoy's Court Coat"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "charcoal wool coat"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "poisoners_robes"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "poisoners-robes"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Poisoner's Robes"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "dark green robes"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "hide_armor"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "hide-armor"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Hide Armor"
        },
        "armor_type": {
          "type": "literal",
          "value": "hide"
        },
        "armor_prose": {
          "type": "literal",
          "value": "hide armor"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 12
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "padded_armor"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "padded-armor"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Padded Armor"
        },
        "armor_type": {
          "type": "literal",
          "value": "padded"
        },
        "armor_prose": {
          "type": "literal",
          "value": "padded armor"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "leather_armor"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "leather-armor"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Leather Armor"
        },
        "armor_type": {
          "type": "literal",
          "value": "leather"
        },
        "armor_prose": {
          "type": "literal",
          "value": "leather armor"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "studded_leather"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "studded-leather"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Studded Leather"
        },
        "armor_type": {
          "type": "literal",
          "value": "studded_leather"
        },
        "armor_prose": {
          "type": "literal",
          "value": "studded leather"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 12
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "ring_mail"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "ring-mail"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Ring Mail"
        },
        "armor_type": {
          "type": "literal",
          "value": "ring_mail"
        },
        "armor_prose": {
          "type": "literal",
          "value": "ring mail"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 14
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 0
        },
        "armor_tier": {
          "type": "literal",
          "value": "heavy"
        }
      }
    },
    {
      "ids": [
        "breastplate"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "breastplate"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Breastplate"
        },
        "armor_type": {
          "type": "literal",
          "value": "breastplate"
        },
        "armor_prose": {
          "type": "literal",
          "value": "breastplate"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 14
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "scale_mail"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "scale-mail"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Scale Mail"
        },
        "armor_type": {
          "type": "literal",
          "value": "scale_mail"
        },
        "armor_prose": {
          "type": "literal",
          "value": "scale mail"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 14
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "half_plate"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "half-plate"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Half Plate"
        },
        "armor_type": {
          "type": "literal",
          "value": "half_plate"
        },
        "armor_prose": {
          "type": "literal",
          "value": "half plate"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 15
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 2
        },
        "armor_tier": {
          "type": "literal",
          "value": "medium"
        }
      }
    },
    {
      "ids": [
        "chain_mail"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "chain-mail"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Chain Mail"
        },
        "armor_type": {
          "type": "literal",
          "value": "chain_mail"
        },
        "armor_prose": {
          "type": "literal",
          "value": "chain mail"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 16
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 0
        },
        "armor_tier": {
          "type": "literal",
          "value": "heavy"
        }
      }
    },
    {
      "ids": [
        "splint_mail"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "splint-mail"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Splint Mail"
        },
        "armor_type": {
          "type": "literal",
          "value": "splint_mail"
        },
        "armor_prose": {
          "type": "literal",
          "value": "splint mail"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 17
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 0
        },
        "armor_tier": {
          "type": "literal",
          "value": "heavy"
        }
      }
    },
    {
      "ids": [
        "linen_tunic"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "linen-tunic"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Linen Tunic"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "linen tunic"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "wool_doublet"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "wool-doublet"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Wool Doublet"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "wool doublet"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "greatcoat"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "greatcoat"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Greatcoat"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "heavy wool greatcoat"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "raincoat"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "raincoat"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Raincoat"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "waxed raincoat"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "buff_coat"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "buff-coat"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Scaled Coat"
        },
        "armor_type": {
          "type": "literal",
          "value": "buff_coat"
        },
        "armor_prose": {
          "type": "literal",
          "value": "scaled coat"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "leather",
        "leather_cuirass"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "leather"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Leather Armor"
        },
        "armor_type": {
          "type": "literal",
          "value": "leather"
        },
        "armor_prose": {
          "type": "literal",
          "value": "leather armor"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "thief_leather"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "leather"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Leather Jerkin"
        },
        "armor_type": {
          "type": "literal",
          "value": "leather"
        },
        "armor_prose": {
          "type": "literal",
          "value": "leather jerkin"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "scout_wraps"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "leather"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Scout Wraps"
        },
        "armor_type": {
          "type": "literal",
          "value": "leather"
        },
        "armor_prose": {
          "type": "literal",
          "value": "scout wraps"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 11
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "light"
        }
      }
    },
    {
      "ids": [
        "cloth",
        "scholars_cassock"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Scholar's Robe"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "scholar's robe"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "reinforced_doublet"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Canvas Jacket"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "canvas jacket"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "tailored_vest"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Travel Coat"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "travel coat"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "traveling_cloak"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_desc": {
          "type": "literal",
          "value": "Traveling Robes"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "traveling robes"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "armor": {
          "type": "literal",
          "value": "none"
        },
        "armor_desc": {
          "type": "literal",
          "value": "None"
        },
        "armor_type": {
          "type": "literal",
          "value": "cloth"
        },
        "armor_prose": {
          "type": "literal",
          "value": "linen shirt"
        },
        "armor_base_ac": {
          "type": "literal",
          "value": 10
        },
        "armor_dex_cap": {
          "type": "literal",
          "value": 99
        },
        "armor_tier": {
          "type": "literal",
          "value": "none"
        }
      }
    }
  ],
  "head": [
    {
      "ids": [
        "none"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Bare Head"
        },
        "head_prose": {
          "type": "literal",
          "value": "bare head"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "arming_cap"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Linen Cap"
        },
        "head_prose": {
          "type": "literal",
          "value": "linen cap"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "camo_hood"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Mottled Hood"
        },
        "head_prose": {
          "type": "literal",
          "value": "mottled hood"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "scholar_coif"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Scholar's Cap"
        },
        "head_prose": {
          "type": "literal",
          "value": "linen cap"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "torvald_iron_sallet"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Iron Skullcap"
        },
        "head_prose": {
          "type": "literal",
          "value": "iron skullcap"
        },
        "head_ac": {
          "type": "literal",
          "value": 1
        },
        "head_is_armor": {
          "type": "literal",
          "value": true
        }
      }
    },
    {
      "ids": [
        "torvald_hide_cap"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Leather Watch Cap"
        },
        "head_prose": {
          "type": "literal",
          "value": "watch cap"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "felt_hat"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Felt Hat"
        },
        "head_prose": {
          "type": "literal",
          "value": "felt hat"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "fur_cap"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Fur Cap"
        },
        "head_prose": {
          "type": "literal",
          "value": "fur cap"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "jewelry_crescent_earrings"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Crescent-Moon Earrings"
        },
        "head_prose": {
          "type": "literal",
          "value": "silver crescent earrings"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "straw_hat"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Straw Hat"
        },
        "head_prose": {
          "type": "literal",
          "value": "straw hat"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "wool_cap"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Wool Cap"
        },
        "head_prose": {
          "type": "literal",
          "value": "wool cap"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "rain_hood"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Rain Hood"
        },
        "head_prose": {
          "type": "literal",
          "value": "waxed rain hood"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "head_desc": {
          "type": "literal",
          "value": "Bare Head"
        },
        "head_prose": {
          "type": "literal",
          "value": "bare head"
        },
        "head_ac": {
          "type": "literal",
          "value": 0
        },
        "head_is_armor": {
          "type": "literal",
          "value": false
        }
      }
    }
  ],
  "cloak": [
    {
      "ids": [
        "starting_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "cloak"
        }
      }
    },
    {
      "ids": [
        "wool_mantle"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Wool Mantle"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "wool mantle"
        }
      }
    },
    {
      "ids": [
        "camo_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Mottled Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "mottled cloak"
        }
      }
    },
    {
      "ids": [
        "weather_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Marcher Weather Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "marcher cloak"
        }
      }
    },
    {
      "ids": [
        "talia_oiled_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Talia's Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "oiled cloak"
        }
      }
    },
    {
      "ids": [
        "broadcloth_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Traveler's Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "broadcloth cloak"
        }
      }
    },
    {
      "ids": [
        "storm_cape"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Storm Cape"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "storm cape"
        }
      }
    },
    {
      "ids": [
        "winter_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Winter Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "winter cloak"
        }
      }
    },
    {
      "ids": [
        "summer_duster"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Summer Duster"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "linen duster"
        }
      }
    },
    {
      "ids": [
        "grave_mantle"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Draugr's Grave-Mantle"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "grave-mantle"
        }
      }
    },
    {
      "ids": [
        "wool_cloak"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "Wool Cloak"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "wool cloak"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "cloak_desc": {
          "type": "literal",
          "value": "None"
        },
        "cloak_prose": {
          "type": "literal",
          "value": "bare shoulders"
        }
      }
    }
  ],
  "hands": [
    {
      "ids": [
        "starting_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "gloves"
        }
      }
    },
    {
      "ids": [
        "leather_wraps"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Leather Wraps"
        },
        "hands_prose": {
          "type": "literal",
          "value": "leather wraps"
        }
      }
    },
    {
      "ids": [
        "archer_bracers"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Archer Bracers"
        },
        "hands_prose": {
          "type": "literal",
          "value": "archer bracers"
        }
      }
    },
    {
      "ids": [
        "scribe_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Scribe's Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "writing gloves"
        }
      }
    },
    {
      "ids": [
        "rorik_grip_wraps"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Grip Wraps"
        },
        "hands_prose": {
          "type": "literal",
          "value": "grip wraps"
        }
      }
    },
    {
      "ids": [
        "lined_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Lined Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "lined gloves"
        }
      }
    },
    {
      "ids": [
        "scholar_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Lamplight Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "fine black gloves"
        }
      }
    },
    {
      "ids": [
        "masters_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Spellseeker Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "fitted black gloves"
        }
      }
    },
    {
      "ids": [
        "leather_gloves"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "Leather Gloves"
        },
        "hands_prose": {
          "type": "literal",
          "value": "leather gloves"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "hands_desc": {
          "type": "literal",
          "value": "None"
        },
        "hands_prose": {
          "type": "literal",
          "value": "bare hands"
        }
      }
    }
  ],
  "waist": [
    {
      "ids": [
        "starting_belt"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Leather Belt"
        },
        "waist_prose": {
          "type": "literal",
          "value": "leather belt"
        }
      }
    },
    {
      "ids": [
        "soldiers_belt"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Soldier's Belt"
        },
        "waist_prose": {
          "type": "literal",
          "value": "soldier's belt"
        }
      }
    },
    {
      "ids": [
        "scabbard_belt"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Scabbard Belt"
        },
        "waist_prose": {
          "type": "literal",
          "value": "scabbard belt"
        }
      }
    },
    {
      "ids": [
        "satchel_harness"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Satchel Harness"
        },
        "waist_prose": {
          "type": "literal",
          "value": "satchel harness"
        }
      }
    },
    {
      "ids": [
        "rorik_campaign_belt"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Campaign Belt"
        },
        "waist_prose": {
          "type": "literal",
          "value": "campaign belt"
        }
      }
    },
    {
      "ids": [
        "sustaining_belt"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Sustaining Belt"
        },
        "waist_prose": {
          "type": "literal",
          "value": "fur belt"
        }
      }
    },
    {
      "ids": [
        "wool_sash"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "Wool Sash"
        },
        "waist_prose": {
          "type": "literal",
          "value": "wool sash"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "waist_desc": {
          "type": "literal",
          "value": "None"
        },
        "waist_prose": {
          "type": "literal",
          "value": "unbelted waist"
        }
      }
    }
  ],
  "feet": [
    {
      "ids": [
        "starting_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "boots"
        }
      }
    },
    {
      "ids": [
        "marching_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Marching Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "marching boots"
        }
      }
    },
    {
      "ids": [
        "scout_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Scout Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "scout boots"
        }
      }
    },
    {
      "ids": [
        "riding_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Riding Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "riding boots"
        }
      }
    },
    {
      "ids": [
        "talia_deck_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Talia's Deck Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "deck boots"
        }
      }
    },
    {
      "ids": [
        "brant_iron_heel_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Brant's Iron-Heel Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "iron-heeled boots"
        }
      }
    },
    {
      "ids": [
        "waxed_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Rain Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "waxed riding boots"
        }
      }
    },
    {
      "ids": [
        "winter_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Winter Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "winter boots"
        }
      }
    },
    {
      "ids": [
        "dancing_slippers"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Swallowstep Shoes"
        },
        "feet_prose": {
          "type": "literal",
          "value": "soft black shoes"
        }
      }
    },
    {
      "ids": [
        "wooden_clogs"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Wooden Clogs"
        },
        "feet_prose": {
          "type": "literal",
          "value": "wooden clogs"
        }
      }
    },
    {
      "ids": [
        "hobnailed_boots"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Hobnailed Boots"
        },
        "feet_prose": {
          "type": "literal",
          "value": "hobnailed boots"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "feet_desc": {
          "type": "literal",
          "value": "Bare Feet"
        },
        "feet_prose": {
          "type": "literal",
          "value": "bare feet"
        }
      }
    }
  ],
  "neck": [
    {
      "ids": [
        "wool_muffler"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Wool Muffler"
        },
        "neck_prose": {
          "type": "literal",
          "value": "wool muffler"
        }
      }
    },
    {
      "ids": [
        "silk_neckcloth"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Silvertongue Cravat"
        },
        "neck_prose": {
          "type": "literal",
          "value": "grey silk cravat"
        }
      }
    },
    {
      "ids": [
        "lesser_amulet_of_the_beast"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Lesser Amulet of the Beast"
        },
        "neck_prose": {
          "type": "literal",
          "value": "carved horn pendant"
        }
      }
    },
    {
      "ids": [
        "jewelry_drop_pendant"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Drop Pendant"
        },
        "neck_prose": {
          "type": "literal",
          "value": "silver drop pendant"
        }
      }
    },
    {
      "ids": [
        "jewelry_gold_necklace"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Fine Gold Necklace"
        },
        "neck_prose": {
          "type": "literal",
          "value": "fine gold necklace"
        }
      }
    },
    {
      "ids": [
        "jewelry_emerald_pearl_necklace"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Emerald Pearl Necklace"
        },
        "neck_prose": {
          "type": "literal",
          "value": "emerald pearl necklace"
        }
      }
    },
    {
      "ids": [
        "jewelry_ruby_pearl_necklace"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Ruby Pearl Necklace"
        },
        "neck_prose": {
          "type": "literal",
          "value": "ruby pearl necklace"
        }
      }
    },
    {
      "ids": [
        "linen_scarf"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Linen Scarf"
        },
        "neck_prose": {
          "type": "literal",
          "value": "linen scarf"
        }
      }
    },
    {
      "ids": [
        "none"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Bare Throat"
        },
        "neck_prose": {
          "type": "literal",
          "value": "bare throat"
        }
      }
    },
    {
      "ids": [
        "hearthstone_talisman"
      ],
      "fields": {
        "neck_desc": {
          "type": "literal",
          "value": "Torvald's Hearthstone Talisman"
        },
        "neck_prose": {
          "type": "literal",
          "value": "hearthstone talisman"
        }
      }
    }
  ],
  "ring": [
    {
      "ids": [
        "none"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Bare Finger"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "bare finger"
        }
      }
    },
    {
      "ids": [
        "toll_seal_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Officer's Signet Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "signet ring"
        }
      }
    },
    {
      "ids": [
        "althea_votive_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Althea's Stone Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "river-stone ring"
        }
      }
    },
    {
      "ids": [
        "janna_forged_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Janna's Iron Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "stamped iron ring"
        }
      }
    },
    {
      "ids": [
        "talia_cord_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Talia's River-Cord Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "braided river-cord ring"
        }
      }
    },
    {
      "ids": [
        "night_eye_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Night-Eye Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "black horn ring"
        }
      }
    },
    {
      "ids": [
        "slipknife_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Slipknife Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "broad dark ring"
        }
      }
    },
    {
      "ids": [
        "jewelry_silver_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Silver Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "plain silver ring"
        }
      }
    },
    {
      "ids": [
        "jewelry_gold_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Gold Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "plain gold ring"
        }
      }
    },
    {
      "ids": [
        "jewelry_sapphire_gold_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Sapphire Gold Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "sapphire gold ring"
        }
      }
    },
    {
      "ids": [
        "jewelry_ruby_gold_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Ruby Gold Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "ruby gold ring"
        }
      }
    },
    {
      "ids": [
        "jewelry_diamond_gold_ring"
      ],
      "fields": {
        "new_ring_desc": {
          "type": "literal",
          "value": "Diamond Gold Ring"
        },
        "new_ring_prose": {
          "type": "literal",
          "value": "diamond gold ring"
        }
      }
    }
  ]
};
// id -> the short text for what a worn item does (weather cuts, score bonus), from equipment.txt garment_traits.
window.GARMENT_HINTS = {
  "starting": "Weather wear: cold -15%, rain -15%, heat +20%",
  "starting_cloak": "Weather wear: cold -40%, rain -40%",
  "wool_mantle": "Weather wear: cold -65%, rain -30%",
  "weather_cloak": "Weather wear: cold -30%, rain -65%",
  "camo_cloak": "Weather wear: cold -40%, rain -40%",
  "talia_oiled_cloak": "Weather wear: cold -50%, rain -80%",
  "talia_deck_boots": "Weather wear: rain -30%",
  "brant_iron_heel_boots": "Weather wear: rain -20%; Caulked Grip +2",
  "torvald_iron_sallet": "Weather wear: rain -10%, heat +10%",
  "torvald_hide_cap": "Weather wear: cold -10%, rain -5%",
  "brigandine": "Weather wear: cold -20%, rain -10%, heat +20%",
  "chain_jack": "Weather wear: cold -10%, rain -5%, heat +15%",
  "plate_harness": "Weather wear: cold -15%, rain -20%, heat +35%",
  "broadcloth_cloak": "Weather wear: cold -55%, rain -45%",
  "storm_cape": "Weather wear: cold -30%, rain -75%",
  "winter_cloak": "Weather wear: cold -90%, rain -40%, heat +40%",
  "summer_duster": "Weather wear: cold -10%, rain -30%, heat -60%",
  "felt_hat": "Weather wear: rain -15%, heat -25%",
  "fur_cap": "Weather wear: cold -20%",
  "grave_mantle": "Weather wear: cold -60%, rain -25%, heat +15%",
  "lined_gloves": "Weather wear: cold -20%",
  "scholar_gloves": "+1 INT",
  "masters_gloves": "+2 INT",
  "waxed_boots": "Weather wear: cold -10%, rain -25%",
  "winter_boots": "Weather wear: cold -25%",
  "dancing_slippers": "+1 DEX",
  "wool_muffler": "Weather wear: cold -10%",
  "silk_neckcloth": "+1 CHA",
  "court_coat": "Weather wear: cold -25%, rain -10%; +2 CHA",
  "poisoners_robes": "Weather wear: cold -10%, rain -10%",
  "wooden_clogs": "Weather wear: rain -15%",
  "hide_armor": "Weather wear: cold -20%, rain -10%, heat +20%",
  "padded_armor": "Weather wear: cold -15%, rain -5%, heat +15%",
  "leather_armor": "Weather wear: cold -10%, rain -10%, heat +5%",
  "studded_leather": "Weather wear: cold -10%, rain -15%, heat +10%",
  "ring_mail": "Weather wear: cold -15%, rain -15%, heat +25%",
  "breastplate": "Weather wear: cold -5%, rain -15%, heat +15%",
  "scale_mail": "Weather wear: cold -15%, rain -15%, heat +20%",
  "half_plate": "Weather wear: cold -10%, rain -20%, heat +25%",
  "chain_mail": "Weather wear: cold -15%, rain -10%, heat +25%",
  "splint_mail": "Weather wear: cold -15%, rain -15%, heat +30%",
  "linen_tunic": "Weather wear: heat -25%",
  "wool_doublet": "Weather wear: cold -15%, rain -10%",
  "greatcoat": "Weather wear: cold -30%, rain -15%, heat +25%",
  "raincoat": "Weather wear: cold -15%, rain -35%, heat +15%",
  "wool_cloak": "Weather wear: cold -60%, rain -25%, heat +15%",
  "straw_hat": "Weather wear: rain -5%, heat -35%",
  "wool_cap": "Weather wear: cold -10%",
  "rain_hood": "Weather wear: cold -10%, rain -25%",
  "leather_gloves": "Weather wear: cold -10%, rain -15%",
  "linen_scarf": "Weather wear: heat -15%",
  "hobnailed_boots": "Weather wear: cold -10%, rain -10%; Sure Footing +1",
  "wool_sash": "Weather wear: cold -15%, heat +10%"
};
