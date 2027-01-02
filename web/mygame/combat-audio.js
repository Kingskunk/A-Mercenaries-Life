// Sound only. Never use Math.random here: combat page replays seed the game's dice.
(function () {
  "use strict";
  const clips = window.COMBAT_CLIPS || {};
  const voices = {
    "axe woman": "f", "crossbow woman": "f", "brigand boy": "m", "broad brigand": "m",
    "lyra": "f",
    "giles stroud": "m", "bailiff kelm": "m", "bronner trent": "m", "joss grell": "m",
    "martin crake": "m", "driver": "m", "sefton rook": "m", "sabine kess": "f", "alyndra": "f", "ilyra": "f",
    "kark": "m", "cade": "m", "lyle hurst": "m", "nolan hurst": "m", "daven marsh": "m",
    "soren": "m", "taskmaster berek": "m", "thistle": "m", "titch": "m",
    "everard marchmont": "m", "sergeant pryce": "m", "derrick kestner": "m", "dunstan penrose": "m",
    "bennet cole": "m",
    "bryn caldwell": "f", "ros hay": "f"
  };
  // Role names are reused. Only bind them where the story identifies the
  // speaker. Look up the caller again after a load or a change of roster.
  const sceneVoices = {
    alderford: { "rennick's dock-guard (left)":"m", "rennick's dock-guard (right)":"m" },
    ashstone_barrow: { spearman:"m", "gang leader":"m", "the factor":"m" },
    black_oath_enforcer: { "hired dock tough":"m" },
    black_oath_night_list: { knifeman:"m", slinger:"m" },
    black_oath_short_purse: { "orren's scales guard (left)":"m", "orren's scales guard (right)":"m" },
    black_oath_third_vote: {
      "oath deckhand 1":"m", "oath deckhand 2":"m", "oath slinger":"m",
      "barque knifeman":"m", "barque axeman":"m", "barque spearman":"m", "rigging slinger":"m",
      "hold knifeman":"m", "hold axeman":"m", "barque captain":"m", "scarred hookman":"m",
      "stern archer":"m", "stern axeman":"m"
    },
    false_mark: { "half-orc maceman":"m", "bridge slinger":"m", "bridge guard":"m", "young driver":"m", "road tough":"m", "loft lookout":"m" },
    hall_writ: { "rough friend":"m" },
    horn_and_hide: { "hired drover":"m", "second drover":"m" },
    lyra_nine_court: { "grey-coated mage":"m", "cloaked enforcer":"m", "lean cleaner":"m" },
    no_early_bird: { "rowdy carter":"m", "drunk drover":"m" },
    old_debt: { cutthroat:"m", "ridge scout":"m" },
    port_valen: { axeman:"m", slinger:"m" },
    room_fours_baggage: { "crake's bruiser":"m", "crake's bowman":"m" },
    short_weight: { "estate hand":"m", "second estate hand":"m" },
    singing_tunnel: { "yard thug":"m", "ore bruiser":"m" },
    six_miles_east: { "half-elf archer":"m", "warehouse hand":"m" },
    sour_casks: { "hired guard":"m" },
    stolen_raven: {
      "thickset deserter":"m", "broad axeman":"m", "lanky deserter":"m",
      "rim bowman":"m", "rim slinger":"m", "lip spearman":"m",
      "gate billman":"m", "gate swordsman":"m", "camp archer":"m",
      "veteran spearman":"m", "veteran maceman":"m", "veteran swordsman":"m", "veteran bowman":"m",
      "deserter swordsman":"m", "deserter spearman":"m", "deserter axeman":"m",
      "carrion shieldman":"m", "carrion spearman":"m", "carrion archer":"f"
    },
    tar_and_teeth: { "smuggler boatman":"m", "smuggler crossbowman":"m" },
    the_dry_vault: { "heavy yard guard":"m", "lean yard guard":"m", "close thief":"m" },
    uncut_coat: { "carrowmark sergeant":"m", "carrowmark spearman":"m", "carrowmark bowman":"m" },
    valen_reach_alyndra: { "outlaw axeman":"m", "crossbow sniper":"m", "crossbow skirmisher":"m" },
    when_the_water_runs: { "hired guard":"m", "second guard":"m" }
  };
  let bountyVoice;
  function origin(s) {
    const stack = s.choice_subscene_stack || [];
    for (let j = stack.length - 1; j >= 0; --j) {
      const frame = stack[j], scene = lower(frame.name).split("/").pop();
      if (/^combat(?:_|$)/.test(scene)) continue;
      return {scene, label:frame.resumeLabel};
    }
    return {};
  }
  function outlawVoice(s, name) {
    // The notice's own person (bounty-data.js bountyPerson). Never infer gender from the spelling.
    const seed = Number(s.bh_seed), region = s[s.bh_slot + "region"];
    if (!bountyVoice || bountyVoice.seed !== seed || bountyVoice.region !== region) {
      const made = window.Overworld && window.Overworld.bountyPerson(region, seed);
      if (!made) return "";
      bountyVoice = { seed, region, name: lower(made.full), gender: made.gender };
    }
    return bountyVoice.name === name ? bountyVoice.gender : "";
  }
  function humanVoice({scene, label}, name, s) {
    // The robber in front is a man or a woman by the trip's own roll (te_person).
    if (scene === "travel_events" && name === "robber" && s.te_sub) return s.te_sub === "she" ? "f" : "m";
    if (scene === "black_oath_enforcer" && label === "job2_fight" && name === "canal skimmer") return "m";
    if (scene === "port_valen_dredge_end" && label === "shroud_fight" && /^(knifeman|slinger)$/.test(name)) return "m";
    return (sceneVoices[scene] && sceneVoices[scene][name]) || voices[name] ||
      (/\b(woman|girl)\b/.test(name) ? "f" : /\b(man|boy)\b/.test(name) ? "m" : "");
  }
  let seed = Date.now() >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const yes = v => v === true || v === "true";
  const lower = v => String(v || "").toLowerCase();
  const human = a => a.kind === "human";
  // These profiles are independent of the rules' creature types. A profile may
  // omit a layer or voice. Nothing loops the sound of moving once it is in reach, so one whose
  // presence is its legs or its digging (stalks) goes quiet there, or changes to the loop it names as engaged. Body is what your weapon meets:
  // flesh unless named, a hard shell, wood, or the weapon the creature itself carries (an arms key).
  // Near is how loud its own noises are under the blows, for one that would sound lifeless at .20,
  // and far the same out of reach, where the rest play at .16.
  const profiles = {
    canine: { presence:"canine", attack:"canine", contact:550, voice:"canine" },
    fox: { attack:"fox", contact:200, voice:"canine", light:true },
    boar: { presence:"boar", attack:"boar", contact:250, voice:"boar" },
    rat: { presence:"vermin", attack:"rat", contact:350, voice:"vermin", light:true },
    snake: { presence:"serpentine", attack:"snake", contact:200, voice:"serpentine", light:true },
    spider: { body:"shell", presence:"spider", stalks:true, engaged:"spider_close", near:.30, attack:"spider", contact:200, voice:"spider", collapse:true },
    centipede: { body:"shell", presence:"centipede", stalks:true, engaged:"centipede_close", near:.30, attack:"centipede", contact:250, voice:"insectoid", light:true },
    insect: { body:"shell", presence:"insect", attack:"bite", voice:"insectoid", light:true },
    stirge: { presence:"flying", attack:"stirge", contact:350, voice:"flying", light:true },
    zombie: { presence:"zombie", near:.25, attack:"zombie", contact:250, voice:"undead" },
    ghoul: { presence:"ghoul", attack:"ghoul", contact:300, voice:"ghoul" },
    skeleton: { body:"blade", presence:"skeletal", attack:"rusted_blade", contact:200, voice:"skeleton", collapse:true },
    draugr: { body:"blade", presence:"draugr", near:.28, attack:"draugr", contact:250, pain:"undead", death:"draugr", armored:true },
    wight: { body:"blade", presence:"undead", near:.30, attack:"rusted_blade", contact:200, voice:"undead" },
    undead: { presence:"undead", near:.30, attack:"whoosh", voice:"undead" },
    plant: { body:"wood", presence:"plant", attack:"plant", contact:250, death:"plant", collapse:true },
    frog: { presence:"frog", attack:"frog", contact:350, voice:"frog", light:true },
    elk: { presence:"elk", attack:"elk", contact:250, voice:"elk" },
    werewolf: { presence:"werewolf", attack:"werewolf", contact:250, pain:"werewolf", death:"canine" },
    mimic: { body:"wood", presence:"mimic", attack:"mimic", contact:200, voice:"mimic", near:.30, collapse:true },
    burrower: { body:"shell", presence:"burrower", stalks:true, engaged:"burrower_close", near:.24, attack:"burrower", contact:200, voice:"monster" },
    lake_jaw: { body:"shell", presence:"lake_jaw", attack:"lake_jaw", contact:150, pain:"monster", death:"lake_jaw", collapse:true },
    frost_giant: { body:"heavy", presence:"frost_giant", attack:"frost_giant", contact:250, voice:"monster" },
    // Regrows names the sounds of one that drops without dying: down_, rise_, death_..._fire, and its breathing on the ground, combat_<presence>_down.
    troll: { presence:"troll", near:.5, far:.36, attack:"troll", contact:250, voice:"troll", collapse:true, regrows:"troll", blunt:"troll" },
    colossus: { presence:"monstrous", attack:"whoosh", voice:"monster" },
    // Special is the sound of its second move. Lines is a call it makes now and then.
    leucrotta: { presence:"leucrotta", attack:"leucrotta", special:"leucrotta_kick",
      contact:250, voice:"leucrotta", lines:"leucrotta" },
    monster: { presence:"monstrous", voice:"monster" },
    beast: { presence:"beast_snarls_growls", voice:"beast" },
    quiet: { attack:"whoosh" }
  };
  // Explicit library identities beat generic categories. Named variants sharing
  // a template (e.g. beast) can be mapped here without changing encounter text.
  const byType = {
    skeleton_archer:"skeleton", mire_rat:"rat", twig_blight:"plant", young_mimic:"mimic",
    young_frost_giant:"frost_giant", lacedon:"ghoul", zombie:"zombie", draugr:"draugr",
    wight:"wight", skeleton:"skeleton", leucrotta:"leucrotta", troll:"troll"
  };
  const byName = [
    [/\b(werewolf|solaine)\b/, "werewolf"],
    [/\b(wolf|wolves|dogs?|hounds?|scarred grey alpha)\b/, "canine"],
    [/\bfox\b/, "fox"], [/\bboars?\b/, "boar"], [/\b(rats?|vermin|rodent)\b/, "rat"],
    [/\b(viper|snake|serpent)\b/, "snake"], [/\bspider\b/, "spider"],
    [/\bcentipede\b/, "centipede"], [/\b(scorpion|insect|beetle|wasp)\b/, "insect"],
    [/\b(stirge|bat)\b/, "stirge"], [/\b(skeleton|skeletal)\b/, "skeleton"],
    [/\b(lacedon|ghoul|silt-lurker)\b/, "ghoul"], [/\b(zombie|risen corpse)\b/, "zombie"],
    [/\bdraugr\b/, "draugr"], [/\bwight\b/, "wight"], [/\b(undead|shade)\b/, "undead"],
    [/\b(blight|plant|treant)\b/, "plant"], [/\b(frog|toad)\b/, "frog"], [/\b(elk|deer)\b/, "elk"],
    [/\bmimic\b/, "mimic"], [/\bburrower\b/, "burrower"], [/\blake jaw\b/, "lake_jaw"],
    [/\bfrost giant\b/, "frost_giant"], [/\bcolossus\b/, "colossus"], [/\btrolls?\b/, "troll"],
    [/\b(horse|goat|hawk|raven)\b/, "quiet"], [/\b(bear|lion|beast)\b/, "beast"]
  ];
  function species(name, type, category) {
    if (Object.prototype.hasOwnProperty.call(byType, type)) return byType[type];
    for (const [pattern, key] of byName) if (pattern.test(name)) return key;
    if (type === "beast" || category === "beast") return "beast";
    if (category === "undead" || category === "plant") return category;
    return /^(giant|monster|monstrosity)$/.test(category) ? "monster" : "human";
  }
  // What a human fighter swings: the sound of the swing, and what meets a parry.
  // "wood" is any weapon with a wooden shaft, "heavy" an iron head, "steel" a blade.
  const arms = {
    blade:{swing:"sword_attack", meets:"steel"}, light:{swing:"attack_whoosh", meets:"steel"},
    great:{swing:"attack_heavy", meets:"steel"}, heavy:{swing:"attack_heavy", meets:"heavy"},
    haft:{swing:"attack_haft", meets:"wood"}, polearm:{swing:"attack_heavy", meets:"wood"},
    fist:{swing:"attack_whoosh"}, bow:{swing:"attack_whoosh"}
  };
  const armsByType = { guard:"heavy", hedge_mage:"haft", warlock:"blade", hookman:"haft", spell_knight:"blade" };
  const armsByName = [
    [/bow|sling|\bdart/, "bow"], [/unarmed|fists/, "fist"], [/greatsword/, "great"],
    [/greatclub|halberd|glaive/, "polearm"], [/hand ?axe|light hammer|hatchet/, "light"],
    [/axe|maul|hammer|mace|morningstar|flail|war pick/, "heavy"],
    [/staff|spear|\bpike|javelin|\bclub|cudgel|hookman|\btorch/, "haft"],
    [/sword|blade|rapier|scimitar|knife|dagger|stiletto|sickle|moonshard|claw/, "blade"]
  ];
  function arm(name, type, damage) {
    if (Object.prototype.hasOwnProperty.call(armsByType, type)) return arms[armsByType[type]];
    // The library type comes first, since a person's name may only look like a weapon.
    for (const text of [type, name]) {
      for (const [pattern, key] of armsByName) if (pattern.test(text)) return arms[key];
    }
    // An unnamed blunt weapon may be bare hands, so it never rings or knocks.
    return damage === "bludgeoning" ? arms.fist : arms.blade;
  }
  // The clash of two human weapons: the loop behind a duel, or a single parry.
  function clash(a, b) {
    if (!a.meets || !b.meets) return "";
    if (a.meets === "wood" || b.meets === "wood") return a.meets === b.meets ? "wood" : "haft";
    return a.meets === "heavy" || b.meets === "heavy" ? "heavy" : "sword";
  }
  // Ringing steel sounds louder than a dull thud at the same level, so these loops play lower.
  const bright = { combat_duel:.7, combat_melee_flesh:.7, combat_spider_close:.6, combat_centipede_close:.6 };
  // A sword, a knife or an axe cuts. A spear or anything blunt lands with a thud, and so do claws.
  const cuts = a => a.damage !== "bludgeoning" && (!a.profile || a.profile.body === "blade") &&
    (a.arm.meets === "steel" || a.damage === "slashing");
  // The blows traded with a creature in reach. One that carries a weapon rings like a duel. Shell,
  // wood and flesh have their own loops. A blade bites into wood and a mace cracks it, but a staff
  // or a club only knocks, as it does against another staff.
  function blows(fighter, creature) {
    const body = creature.profile.body || "flesh";
    if (arms[body]) {
      const kind = clash(fighter.arm, arms[body]);
      return kind && "combat_duel" + (kind === "sword" ? "" : "_" + kind);
    }
    if (body === "shell") return "combat_melee_shell";
    if (body === "wood") {
      if (fighter.damage !== "bludgeoning") return "combat_melee_wood";
      return fighter.arm.meets === "wood" ? "combat_duel_wood" : "combat_melee_wood_blunt";
    }
    // The shared blunt loop has raking claws in it. Blunt names a loop without them.
    if (fighter.damage === "bludgeoning" && creature.profile.blunt) return "combat_melee_" + creature.profile.blunt + "_blunt";
    return fighter.damage === "bludgeoning" ? "combat_melee_flesh_blunt" : "combat_melee_flesh";
  }
  function actor(s, side, i, source = origin(s)) {
    const pc = side === "player", p = "combat_" + side + i + "_";
    const get = k => s[p + k];
    const name = lower(pc ? s.name : get("name"));
    const id = pc ? lower(s.equipped_weapon_id + " " + s.weapon) : [name, get("type_id"), get("flavor_type"), get("creature_type")].join(" ").toLowerCase();
    const outlaw = source.scene === "bounty_hunt" && side === "enemy" && i === 1 &&
      !yes(s.bh_beast) && name && name === lower(s.bh_who);
    const kind = pc || outlaw ? "human" : species(name, lower(get("type_id") || get("flavor_type")), lower(get("creature_type")));
    const gender = pc ? lower(s.gender) : outlaw ? outlawVoice(s, name) : kind === "human" ? humanVoice(source, name, s) : "";
    const profile = profiles[kind];
    const armored = pc ? /chain|plate|scale|breastplate|splint|ring_mail/.test(s.equipped_armor_id) : yes(get("metal_armor"));
    const type = lower(get("type_id") || get("flavor_type"));
    const ranged = (pc ? s.weapon_type : get("weapon_type")) === "ranged";
    // A torch is a length of wood with a flame on the end, so it lands like a club.
    const torch = pc && yes(s.combat_torch_on);
    const damage = torch ? "bludgeoning" : pc ? s.weapon_damage_type : get("dmg_type");
    // The main hand decides for the player. An archer in reach has drawn a sidearm.
    const held = pc ? arm(lower(s.weapon || s.equipped_weapon_id), "", damage) :
      ranged ? arm("", "", get("sidearm_dmg_type")) : arm(name, type, damage);
    // A troll on the ground trades no blows until it gets up, so it only breathes.
    const down = !pc && yes(get("down"));
    return { key: side + i, side, i, name, id, kind, profile, armored, gender, arm: held, down,
      hp: Number(pc ? s.hp_current : get("hp")), max: Number(pc ? s.hp_max : get("max_hp")),
      out: !pc && get("out"), close: Number(get("range")) <= 0 && !down,
      cantrip: !pc && get("spell_base_id"),
      dodging: yes(pc ? s.dodge_active : get("dodging")),
      shield: yes(pc ? s.shield_active : get("shield_on")),
      ranged, damage, torch };
  }
  function roster(s) {
    const source = origin(s);
    const list = [actor(s, "player", 0, source)];
    for (const side of ["enemy", "ally"]) {
      const count = Math.min(side === "enemy" ? 6 : 4, Number(s["combat_" + side + "_count"]));
      for (let i = 1; i <= count; i++) {
        const a = actor(s, side, i, source);
        if (a.name && a.name !== "none") list.push(a);
      }
    }
    return list;
  }
  function voice(a, event) {
    if (!human(a)) return a.profile[event] || a.profile.voice;
    if (/^(woman|female|f)$/.test(a.gender)) return "human_female";
    if (/^(man|male|m)$/.test(a.gender)) return "human_male";
    // Stable fallback for anonymous opponents, including after reload.
    let hash = a.i;
    for (const ch of a.name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    return hash % 3 === 0 ? "human_female" : "human_male";
  }
  // The effort heard behind an unarmored fight is the foe's, so it takes the foe's voice.
  // With men and women in reach both are heard, the foe being fought a little louder.
  function grunts(want, close, foe, level) {
    const bed = a => voice(a, "pain") === "human_female" ? "combat_humanoid_female" : "combat_humanoid";
    const lead = bed(foe), other = close.filter(human).map(bed).find(key => key !== lead);
    want[lead] = other ? level * .8 : level;
    if (other) want[other] = level * .55;
  }
  function mix(list, siege, selected) {
    const live = list.filter(a => a.hp > 0 && !a.out);
    const enemies = live.filter(a => a.side === "enemy");
    const want = {};
    if (!enemies.length || list[0].hp <= 0 || siege) return want;
    const close = enemies.filter(a => a.close);
    const archers = live.filter(a => a.ranged && !a.cantrip && !/mage|caster|wizard|sling|javelin|dart/.test(a.id));
    const unarmed = /unarmed|fists/.test(list[0].id);
    const brawl = unarmed && enemies.every(a => human(a) && a.damage === "bludgeoning" && !a.armored);
    // Pair the presence to one living foe. Prefer a selected
    // target in reach, then another engaged creature, then a distant one.
    const creatures = enemies.filter(a => a.profile);
    const focus = creatures.find(a => a.i === Number(selected));
    const creature = focus && focus.close ? focus : creatures.find(a => a.close) || focus || creatures[0];
    // The person being fought: the selected foe in reach, or the first one there.
    const foe = close.find(a => human(a) && a.i === Number(selected)) || close.find(human);
    const humanMelee = !!foe;
    if (creature) {
      const p = creature.profile;
      // You trade the blows, or a companion does when you hold a bow. Bare hands keep their own loop.
      const fighter = creature.close && (unarmed ? list[0] : live.find(a => human(a) && a.arm.meets &&
        (a.side === "player" || (a.side === "ally" && a.close))));
      const trade = fighter && (unarmed ? "combat_unarmed" : blows(fighter, creature));
      if (trade) want[trade] = humanMelee ? .26 : .36;
      const own = creature.down && p.regrows ? p.presence + "_down" : creature.close && p.stalks ? p.engaged : p.presence;
      if (own) want["combat_" + own] = creature.down ? .30 : !creature.close ? p.far || .16 : trade ? p.near || .20 : humanMelee ? .28 : .38;
    }
    if (creature && creature.close) {
      if (humanMelee && live.some(a => human(a) && a.armored)) want.combat_metal = .34;
      else if (humanMelee) grunts(want, close, foe, .34);
    } else if (humanMelee) {
      if (brawl) want.combat_unarmed = .46;
      else {
        const fighters = live.filter(human);
        const texture = level => {
          if (fighters.some(a => a.armored)) want.combat_metal = level;
          else grunts(want, close, foe, level);
        };
        if (fighters.length >= 3) {
          texture(.4);
        } else {
          // The clash follows both weapons. A bow or a bare hand has none.
          const kind = clash(list[0].arm, foe.arm);
          if (kind) want[kind === "sword" ? "combat_duel" : "combat_duel_" + kind] = .36;
          else if (unarmed) want.combat_unarmed = .36;
          texture(kind || unarmed ? .20 : .34);
        }
      }
    }
    if (archers.length && enemies.some(a => !a.close)) {
      want[archers.length >= 3 ? "combat_archery_volley" : "combat_archery"] = .32;
    }
    // Count both sides. A duel stays audible and even a full roster can't
    // exceed the original mix. Recompute on resume and as reserves enter.
    const intensity = Math.min(1, .68 + .09 * Math.log2(Math.max(1, live.length - 1)));
    for (const key in want) want[key] *= intensity * (bright[key] || 1);
    return want;
  }
  const signatureSpells = {
    toll_the_dead:"spell_bell", dissonant_whispers:"spell_whispers",
    misty_step:"spell_mist", shatter:"spell_shatter", cloud_of_daggers:"spell_daggers"
  };
  function magic(id) {
    if (signatureSpells[id]) return signatureSpells[id];
    if (/fire|burn|flame|scorch|heat_metal|hellish/.test(id)) return "fire_spell";
    if (/ice|frost|cold|agathys/.test(id)) return "ice_spell";
    if (/thunder|lightning|shock|witch_bolt|storm/.test(id)) return "magic_storm";
    if (/wind|gust/.test(id)) return "wind_spell_impact";
    if (/heal|cure|bless|radiant|sacred|guiding|smite|divine|sanctuary/.test(id)) return "magic_divine";
    if (/chill_touch|necrotic|hex|bane|fear|hadar|soul|death|dead|sickness|enfeeble|false_life/.test(id)) return "magic_dark";
    if (/thorn|vine|entangle|ensnare|poison|web|hunter|nature/.test(id)) return "magic_nature";
    return "magic_arcane";
  }
  function swing(a, ranged, thrown) {
    if (thrown) return "attack_thrown";
    if (ranged) return /crossbow/.test(a.id) ? "attack_crossbow" : /sling/.test(a.id) ? "attack_sling" :
      /javelin|dart|thrown/.test(a.id) ? "attack_thrown" : "attack_bow";
    if (a.profile) {
      if (a.profile.attack) return "attack_" + a.profile.attack;
      return a.damage === "slashing" ? "attack_claws" : a.damage === "piercing" ? "attack_bite" : "attack_whoosh";
    }
    return a.arm.swing;
  }
  const last = {}, loops = new Map(), playing = new Set();
  function swap(s) {
    const id = lower(s.weapon || s.equipped_weapon_id);
    const steel = /sword|stiletto|blade|knife|dagger|rapier|scimitar|moonshard|sickle/.test(id) &&
      !/bow|axe|maul|hammer|mace|morningstar|flail|pick|club|spear|staff|pike|javelin|glaive|halberd/.test(id);
    effect(s, steel ? "swap_steel" : "swap_gear", 0, .45);
  }
  let quietUntil = 0;
  // The leucrotta's stolen call is a monster sound. It fills a quiet moment, never over a blow, and
  // stops when it falls. Nobody outside a fight is ever heard speaking.
  let lineAt = 0, line = null;
  function stolenLine(list, siege) {
    const now = Date.now();
    if (line && !playing.has(line)) line = null;
    const speaker = gain && !siege && list && list[0].hp > 0 &&
      list.find(a => a.side === "enemy" && a.hp > 0 && !a.out && a.profile && a.profile.lines);
    if (!speaker) {
      if (line) {
        line.pause();
        playing.delete(line);
        line = null;
      }
      if (!list) lineAt = 0;
      return;
    }
    if (!lineAt) lineAt = now + 7000 + random() * 5000;
    if (line || now < lineAt || now < quietUntil || queue.length || playing.size) return;
    lineAt = now + 60000 + random() * 40000;
    quietUntil = now + 4500;
    line = startEffect("voice_" + speaker.profile.lines, speaker.close ? .46 : .36, -1);
  }
  let base = "", gain = 0, previous = null, page, replay = false, queue = [], recent = [];
  function clip(key) {
    const files = clips[key];
    if (!files || !base) return;
    const pool = files.length > 1 ? files.filter(f => f !== last[key]) : files;
    last[key] = pool[Math.floor(random() * pool.length)];
    return new Audio(base + "combat/" + last[key]);
  }
  function play(el) {
    const p = el.play();
    if (p && p.catch) p.catch(() => playing.delete(el));
  }
  function cue(key, delay, level, priority = 0, victim = "") {
    if (!gain || !clips[key] || replay) return;
    queue.push({key, at: Date.now() + delay, level: level * (.9 + .2 * random()), priority, victim, page});
  }
  let duckUntil = 0, duckLevel = 1;
  // A restarting <audio loop> leaves a short hole, plain to hear in a hiss. So a loop never restarts:
  // just before a copy ends, the next take (or the same one) starts and fades in over two seconds.
  // The old copy keeps its plain loop until then, so a slow load brings the hole back, never silence.
  const BLEND = 2.6;
  const ending = el => isFinite(el.duration) && el.duration > BLEND * 2 && el.duration - el.currentTime <= BLEND;
  function startLoop(key) {
    const el = clip(key);
    if (!el) return;
    el.loop = true;
    el.take = last[key];
    el.volume = 0;
    el.onerror = () => { el.failed = true; };
    const p = el.play();
    if (p && p.catch) p.catch(el.onerror);
    return el;
  }
  function audible(el) {
    return !el.failed && !el.paused && el.readyState >= 3;
  }
  function updateLoops(want, now) {
    for (const key in want) {
      if (loops.has(key) || !gain) continue;
      const el = startLoop(key);
      if (el) loops.set(key, { el, level: 0 });
    }
    for (const [key, layer] of loops) {
      const target = want[key] || 0;
      // Smooth roster changes separately from master volume and foreground cues.
      layer.level += (target - layer.level) * (target ? .22 : .4);
      if (!gain || (!target && layer.level < .001)) {
        layer.el.pause();
        if (layer.next) layer.next.pause();
        loops.delete(key);
        continue;
      }
      const volume = layer.level * gain * duckLevel;
      if (!layer.next && target && volume && ending(layer.el)) {
        layer.next = startLoop(key);
        layer.deadline = now + 8000;
        layer.fade = 0;
      }
      if (layer.next) {
        if (layer.next.failed || now >= layer.deadline) {
          layer.next.pause();
          layer.next = null;
          last[key] = layer.el.take;
        } else if (audible(layer.next)) {
          layer.el.loop = false;
          layer.fade = Math.min(1, layer.fade + .05);
          layer.next.volume = volume * Math.sqrt(layer.fade);
          if (layer.fade >= 1) {
            layer.el.pause();
            layer.el = layer.next;
            layer.next = null;
          }
        }
      }
      layer.el.volume = volume * Math.sqrt(layer.next ? 1 - layer.fade : 1);
    }
  }
  function startEffect(key, level, priority) {
    const el = clip(key);
    if (!el) return;
    el.priority = priority;
    el.level = level;
    el.volume = gain * level;
    el.onended = el.onerror = () => playing.delete(el);
    playing.add(el);
    play(el);
    recent.push(key);
    if (recent.length > 30) recent.shift();
    return el;
  }
  function playback(want) {
    const now = Date.now();
    queue.sort((a, b) => b.priority - a.priority);
    queue = queue.filter(c => {
      if (!gain || now - c.at > 600) return false;
      if (now < c.at) return true;
      if (playing.size >= 7) {
        let replace;
        for (const sound of playing) {
          if (sound.priority < c.priority && (!replace || sound.priority < replace.priority)) replace = sound;
        }
        if (!replace) return false;
        replace.pause();
        playing.delete(replace);
      }
      if (startEffect(c.key, c.level, c.priority)) {
        // Overlapping attacks extend the dip without multiplying it.
        const finish = c.priority === 3;
        duckLevel = Math.min(duckLevel, finish ? .46 : .66);
        duckUntil = Math.max(duckUntil, now + (finish ? 800 : 350));
        quietUntil = Math.max(quietUntil, now + 2400);
      }
      return false;
    });
    if (!gain || !Object.keys(want).length) {
      duckLevel = 1;
      duckUntil = 0;
    } else if (now >= duckUntil) duckLevel = Math.min(1, duckLevel + .05);
    updateLoops(want, now);
    for (const el of playing) {
      el.volume = gain * el.level;
      if (!gain) { el.pause(); playing.delete(el); }
    }
  }
  // One action per actor per page. A volley shares one action across its targets.
  // Resolve reactions from the committed roster after fortitude, surrender and rescue.
  const actors = new Set(), reactions = new Set(), critical = new Set(), effects = new Set(), burned = new Set();
  const contactTimes = new Map(), volleys = new Map(), fell = new Map();
  let spellPending = false;
  function newPage(s, resumed) {
    page = s.page_id;
    replay = resumed;
    actors.clear();
    reactions.clear();
    critical.clear();
    burned.clear();
    fell.clear();
    contactTimes.clear();
    volleys.clear();
    effects.clear();
    spellPending = false;
    if (resumed) {
      previous = null;
      queue = [];
      if (window.CombatVFX) window.CombatVFX.resume(s);
    }
  }
  function action(s, key, priority = false) {
    if (!yes(s.combat_engaged)) return;
    if (page !== s.page_id) newPage(s, false);
    if (replay || actors.has(key) || (actors.size >= 3 && !priority)) return;
    const at = Math.min(2, actors.size) * 300 + (key === "player0" && effects.has("read_scroll") ? 300 : 0);
    actors.add(key);
    return at;
  }
  // Fire finished this enemy (enemy_troll_check in combat.txt).
  function burn(s, slot) {
    if (page !== s.page_id) newPage(s, false);
    burned.add("enemy" + slot);
  }
  // A fallen troll is back on its feet. Returns how long its blow on the same page waits for the bones
  // to set. When a companion drops it right before its turn, the fall is heard first.
  function rise(a) {
    const old = previous && previous.find(b => b.key === a.key && b.name === a.name);
    if (!old || !old.down || a.down || a.hp <= 0 || a.out || !a.profile || !a.profile.regrows) return 0;
    const wait = fell.has(a.key) ? Math.max(0, fell.get(a.key) + 1700 - Date.now()) : 0;
    old.down = false;
    cue("rise_" + a.profile.regrows, wait, .8, 2);
    return wait ? wait + 900 : 1500;
  }
  function shove(s, key, moved) {
    const at = action(s, key);
    if (at === undefined) return;
    cue("attack_whoosh", at, .4);
    if (yes(moved)) cue("impact_blunt", at + 150, .58);
  }
  function walk(s, from) {
    const delta = Number(s.combat_lane_player_position) - Number(from);
    if (delta) effect(s, delta > 0 ? "move_advance" : "move_retreat", 0, .43);
  }
  const projectiles = {
    magic_missile: { type:"dart", opening:"dart_charge", gap:130 },
    scorching_ray: { type:"ray", opening:"ray_ignite", gap:180 },
    eldritch_blast: { type:"blast", opening:"blast_charge", gap:200 }
  };
  function startVolley(s, caster, id, opening) {
    const spec = projectiles[id];
    if (!spec || !yes(s.combat_engaged)) return;
    if (page !== s.page_id) newPage(s, false);
    if (volleys.has(caster)) return volleys.get(caster);
    const at = action(s, caster);
    // Overflow casters still resolve visually when the mixer's voice budget is full.
    if (at === undefined && (replay || !window.CombatVFX || actors.has(caster))) return;
    const volley = {next:(at ?? 600) + (opening ? 150 : 0), barrier:false, index:0, silent:at === undefined};
    volleys.set(caster, volley);
    if (opening && !volley.silent) cue(spec.opening, at, .46);
    return volley;
  }
  function enemyVolley(s, id, count) {
    const volley = startVolley(s, "enemy" + s.combat_active_target, id, true);
    if (volley) volley.count = Number(count);
  }
  function projectile(s, caster, id, victim, hit, count, blocked = false) {
    const volley = startVolley(s, caster, id, !caster.startsWith("enemy"));
    if (!volley) return;
    const spec = projectiles[id];
    if (count === undefined) count = id === "magic_missile" ? volley.count || 1 : 1;
    for (let i = 0; i < count; i++) {
      const launch = volley.next, contact = launch + 150;
      volley.next += spec.gap;
      if (window.CombatVFX) window.CombatVFX.spell(s,id,caster,victim,{
        hit:yes(hit), blocked, roll:caster === "player0", index:volley.index++, delay:launch, travel:150
      });
      if (volley.silent) continue;
      cue(spec.type + "_flight", launch, .44, 1, victim);
      if (blocked) {
        if (!volley.barrier) cue("magic_barrier", contact, .63, 1, victim);
        volley.barrier = true;
      } else if (yes(hit)) {
        cue(spec.type + "_hit", contact, .42, 0, victim);
        contactTimes.set(victim, Date.now() + contact);
      }
    }
  }
  function effect(s, key, delay = 0, level = .62) {
    if (!yes(s.combat_engaged) || !clips[key]) return;
    if (page !== s.page_id) newPage(s, false);
    if (replay || effects.has(key)) return;
    effects.add(key);
    cue(key, delay, level);
  }
  function scroll(s, item) {
    if (!yes(s.combat_engaged) || !/^scroll_/.test(item) || item !== s.combat_scroll_id) return;
    if (page !== s.page_id) newPage(s, false);
    if (replay || effects.has("read_scroll")) return;
    // Some spells announce their cast before spending the scroll, others after.
    for (const c of queue) if (c.page === page && c.victim === "playerSpell") c.at += 300;
    effect(s, "read_scroll", 0, .36);
  }
  function webBreak(s, prefix) {
    if (/web$/.test(s[prefix + "restrained_src"])) effect(s, "web_break");
  }
  function item(s, id) {
    const at = action(s, "player0");
    if (at === undefined) return;
    const victim = "enemy" + s.combat_active_target;
    cue("attack_thrown", at, .58, 0, victim);
    if (["alchemists_fire","grease_flask","philter_of_remembrance"].includes(id)) {
      cue("glass_shatter", at + 200, .55, 0, victim);
    }
    if (id === "alchemists_fire") {
      const wet = s.combat_throw_wet === "soaked" || s.combat_throw_patch === "doused";
      cue("fire_spell", at + 350, wet ? .24 : .64, 0, victim);
    } else if (id === "philter_of_remembrance") cue("magic_arcane", at + 350, .36);
    else if (id === "water_jug") {
      cue("water_splash", at + 250, .54, 0, victim);
      if (s.combat_throw_wet === "steam") cue("wind_spell_impact", at + 350, .25);
    }
  }
  function miss(s, a, target, ranged, thrown, roll) {
    if (!target) return;
    const pc = target.side === "player";
    const gap = Number(roll.dc) - Number(roll.total);
    const near = !yes(roll.nat1) && gap > 0;
    if ((pc && yes(s.combat_shield_triggered)) || (near && target.shield && gap <= 5)) return "magic_barrier";
    if (target.dodging) return "attack_whoosh";
    if (near && pc && yes(s.shield_equipped) && gap <= Math.max(1, Number(s.shield_ac) || 0)) return "impact_shield";
    if (ranged) return !thrown && !/sling|dart|javelin/.test(a.id) ? "bow_missed" : undefined;
    if (near && gap <= 2 && human(a) && human(target) && !target.ranged &&
        !/unarmed|fists/.test(target.id)) {
      const kind = clash(a.arm, target.arm);
      return kind ? kind + "_parry" : undefined;
    }
  }
  function attack(s, side, slot, victim, hit, spell, crit, roll = {}) {
    const a = actor(s, side, slot), pc = side === "player";
    const target = roster(s).find(b => b.key === victim);
    const sidearm = !pc && yes(side === "enemy" ? s.combat_enemy_used_sidearm : s.combat_ally_atk_used_sidearm);
    // A cantrip can replace the basic attack. Resolve it before dispatching
    // volleys so an enemy's at-will Eldritch Blast also gets its beam.
    if (!spell && !sidearm) spell = a.cantrip;
    // The active enemy's second move can use another part of its body and another kind of damage.
    const special = side === "enemy" && !sidearm && !roll.reaction && !spell &&
      Number(slot) === Number(s.combat_active_target) && yes(s.combat_enemy_move2_used);
    if (special) a.damage = lower(s.combat_enemy_dmg_type) || a.damage;
    const fx = window.CombatVFX;
    if (fx && victim && (!replay || page !== s.page_id)) {
      if (yes(hit) && yes(crit)) fx.result(s, victim, "critical");
      if (roll.ward) fx.result(s, victim, "ward");
      if (!yes(hit) && (spell || a.cantrip) && !roll.save && side === "enemy" && !yes(s.combat_enemy_used_sidearm)) {
        fx.result(s, victim, spell === "magic_missile" ? "shield" : fx.missReason(s, target, roll));
      }
    }
    // Enemy rays are resolved on separate pages. Magic Missile is a single
    // damage packet with one d4 per dart, even when Shield negates it.
    if (side === "enemy" && projectiles[spell]) {
      const darts = spell === "magic_missile";
      const blocked = !yes(hit) && (darts || (victim === "player0" && yes(s.combat_shield_triggered)));
      projectile(s, a.key, spell, victim, hit, undefined, blocked);
      if (yes(hit) && yes(crit)) critical.add(victim);
      if (roll.ward) effect(s, "magic_barrier", 300);
      return;
    }
    const lethal = yes(hit) && target && (target.hp <= 0 || (pc && s.combat_enemy_hp <= 0));
    const key = roll.reaction ? "reaction" + a.key : a.key;
    let at = action(s, key, lethal || roll.reaction);
    if (at !== undefined && !roll.reaction) at += rise(a);
    // Player spells have target-specific hooks after their roll. Ally volleys
    // already emitted each projectile, so skip the end-of-cast summary.
    if (spell && !pc && victim && !projectiles[spell] && fx && !replay) {
      fx.spell(s,spell,a.key,victim,{hit:yes(hit),save:!!roll.save,delay:at ?? 600,
        blocked:!yes(hit) && fx.missReason(s,target,roll) === "shield"});
    }
    const thrown = pc && !roll.reaction && yes(s.combat_throw_on);
    const ranged = thrown || (a.ranged && !sidearm && !roll.reaction);
    const travel = ranged ? 300 : (a.profile && a.profile.contact) || 150;
    // The mixer limits simultaneous voices. Silent and overflow strikes still have a visual.
    const missSound = !spell && !yes(hit) && miss(s, a, target, ranged, thrown, roll);
    if (!spell && victim && fx && yes(s.combat_engaged) && !replay) {
      fx.strike(s, {key, actor:a, victim, hit:yes(hit), special, sidearm, thrown, ranged,
        outcome:yes(hit) ? null : fx.missReason(s, target, roll), parry:/_parry$/.test(missSound || ""),
        delay:at === undefined ? 600 : at, travel});
    }
    if (at === undefined) return;
    if (yes(hit) && yes(crit)) critical.add(victim);
    if (spell) {
      cue(magic(lower(spell)), at, .85, 0, pc ? "playerSpell" : victim);
      if (pc) spellPending = /acid/.test(spell) ? "acid_sizzle" : "spell_impact";
      const blocked = !yes(hit) && ((victim === "player0" && yes(s.combat_shield_triggered)) ||
        (target && target.shield && (spell === "magic_missile" || (roll.dc > roll.total && roll.dc - roll.total <= 5))));
      if (blocked || roll.ward) effect(s,"magic_barrier",at + 300);
      else if (yes(hit)) cue("spell_impact", at + 300, .48, 0, victim);
      return;
    }
    const motion = special && a.profile && a.profile.special ? "attack_" + a.profile.special : swing(a, ranged, thrown);
    const bite = motion === "attack_canine";
    const contact = at + travel;
    if (a.profile && yes(hit)) contactTimes.set(victim, Date.now() + contact);
    cue(motion, at, bite ? .6 : .74, 0, yes(hit) ? victim : "");
    let impact;
    if (!yes(hit)) {
      impact = missSound;
      if (impact === motion) return;
    } else if (roll.ward) impact = "magic_barrier";
    else if (pc && !ranged && /unarmed|fists/.test(a.id)) impact = "impact_punch";
    else if (yes(crit)) impact = "impact_heavy";
    else if (target && target.armored) impact = a.damage === "bludgeoning" && !ranged ? "impact_armor_blunt" : "impact_armor";
    else if (a.damage === "bludgeoning") impact = "impact_blunt";
    else impact = /attack_(bow|crossbow)/.test(motion) ? "bow_impact_hit" :
      !ranged && cuts(a) ? "impact_blade" : "impact_flesh";
    if (impact === "magic_barrier") effect(s, impact, contact);
    else if (impact) cue(impact, contact, impact === "attack_whoosh" ? .32 : impact === "impact_blade" ? .6 : .74, 0, yes(hit) ? victim : "");
    if (a.torch && yes(hit)) cue("ray_ignite", contact, .35, 0, victim);
    // A critical cut is the heavy blow with the slice on top.
    if (impact === "impact_heavy" && !ranged && cuts(a)) cue("impact_blade", contact, .5, 0, victim);
  }
  function settle(s, list, ending) {
    if (page !== s.page_id) newPage(s, false);
    if (previous && !replay) {
      for (const a of list) {
        const old = previous.find(b => b.key === a.key && b.name === a.name);
        if (!old || old.out || a.out || old.hp <= 0) continue;
        const pc = a.side === "player";
        const rescued = pc && ending && s.combat_outcome === "rescued";
        const down = rescued || a.hp <= 0;
        if (rise(a)) continue;
        const felled = a.down && !old.down && a.profile && a.profile.regrows;
        if (!rescued && !felled && a.hp >= old.hp) continue;
        if (spellPending && a.side === "enemy") {
          const impact = effects.has("read_scroll") ? 500 : 200;
          cue(spellPending, impact, .48, 0, a.key);
          contactTimes.set(a.key, Date.now() + impact);
          spellPending = false;
        }
        const key = a.key + (down ? "down" : "hurt");
        if (reactions.has(key)) continue;
        reactions.add(key);
        let time = (effects.has("read_scroll") ? 600 : 300) + Math.min(2, reactions.size - 1) * 200;
        if (contactTimes.has(a.key)) time = Math.max(time, contactTimes.get(a.key) - Date.now() + 100);
        if (down || felled) {
          for (const c of queue) if (c.page === page && (c.victim === a.key ||
              (c.victim === "playerSpell" && a.side === "enemy"))) {
            c.priority = 2;
            time = Math.max(time, c.at - Date.now() + 100);
          }
          // The recording has the fall in it, and a breath to say it isn't dead.
          if (!down) {
            cue("down_" + felled, time, .83, 3);
            fell.set(a.key, Date.now() + time);
            continue;
          }
          const ko = pc ? rescued || !yes(s.combat_player_can_die) :
            a.side === "ally" || (Number(s.combat_nonlethal_slot) > 0 ?
            Number(s.combat_nonlethal_slot) === a.i : yes(s.combat_is_nonlethal));
          const fire = burned.has(a.key) && a.profile && a.profile.regrows;
          const death = fire ? fire + "_fire" : voice(a, "death");
          if (death && (!ko || human(a))) cue((ko ? "knockout_" : "death_") + death, time, .83, 3);
          // Burned where it lay, it has no further to fall.
          if (fire ? !old.down : ko || !a.profile || !a.profile.collapse) {
            cue(a.armored || (a.profile && a.profile.armored) ? "body_fall_armored" : "body_fall", time + 300, a.profile && a.profile.light ? .24 : .56, 1);
          }
        } else {
          const severity = (old.hp - a.hp) / Math.max(1, a.max);
          const crit = critical.has(a.key);
          const chance = pc ? (severity >= .5 ? 1 : severity >= .25 ? .9 : severity >= .1 ? .75 : .5)
            : (severity >= .5 ? .9 : severity >= .25 ? .65 : severity >= .1 ? .35 : .15);
          const pain = voice(a, "pain");
          if (pain && (crit || random() < chance)) {
            if (pc) {
              const heavy = crit || severity >= .25;
              cue(heavy ? "player_pain_heavy" : "player_pain_light", time, heavy ? .68 : .47);
            } else cue("pain_" + pain, time, .66);
          }
        }
      }
    }
    previous = list;
  }
  function tick(s, path, volume, siege) {
    base = path;
    gain = base ? volume : 0;
    const active = s && yes(s.combat_engaged);
    if (!active && !previous && !loops.size && !queue.length && !playing.size) return;
    const list = active ? roster(s) : null;
    if (active) settle(s, list, false);
    else previous = null;
    playback(active ? mix(list, siege, s.combat_player_chosen_target) : {});
    stolenLine(list, siege);
  }
  window.CombatAudio = {
    tick, attack, shove, burn, item, effect, webBreak, swap, walk, projectile, enemyVolley, scroll,
    begin(s) { previous = roster(s); if (page !== s.page_id) newPage(s, false); },
    resume(s) { newPage(s, true); },
    snapshot(s) { settle(s, roster(s), false); },
    end(s) { settle(s, roster(s), true); previous = null; },
    spell(s, id) { attack(s, "player", 0, "", false, id, false); },
    npcSpell(s, prefix, id) {
      const match = /^combat_(ally|enemy)(\d+)_$/.exec(prefix);
      if (match) attack(s, match[1], Number(match[2]), "", false, id, false);
    },
    targets(s) { return yes(s.combat_engaged) ? mix(roster(s), false, s.combat_player_chosen_target) : {}; },
    humanVoices(s) {
      return roster(s).filter(human).map(a => ({
        slot: a.key, name: a.name, tag: a.gender || "fallback", voice: voice(a, "pain")
      }));
    },
    debug() { return { loops: Array.from(loops.keys()), takes: { ...last }, recent: recent.slice(), playing: playing.size, pending: queue.length }; }
  };
})();
