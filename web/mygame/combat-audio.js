// Sound only. Never use Math.random here: combat page replays seed the game's dice.
(function () {
  "use strict";
  const clips = window.COMBAT_CLIPS || {};
  const voices = {
    "axe woman": "f", "crossbow woman": "f", "brigand boy": "m", "broad brigand": "m",
    "giles stroud": "m", "bailiff kelm": "m", "bronner trent": "m", "joss grell": "m",
    "martin crake": "m", "sefton rook": "m", "sabine kess": "f", "alyndra": "f", "ilyra": "f",
    "kark": "m", "cade": "m", "lyle hurst": "m", "nolan hurst": "m", "daven marsh": "m",
    "soren": "m", "malkin": "m", "overseer berek": "m", "thistle": "m", "titch": "m"
  };
  let seed = Date.now() >>> 0;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const yes = v => v === true || v === "true";
  const lower = v => String(v || "").toLowerCase();
  const human = a => a.kind === "human";
  // These profiles are independent of the rules' creature types. A profile may
  // omit a layer or voice. Never substitute generic skittering for missing motion.
  const profiles = {
    canine: { presence:"canine", movement:"canine_movement", attack:"canine", contact:550, voice:"canine" },
    fox: { movement:"canine_movement", attack:"fox", contact:200, voice:"canine", light:true },
    boar: { presence:"boar", movement:"boar_movement", attack:"boar", contact:250, voice:"boar" },
    rat: { presence:"vermin", movement:"rat_movement", attack:"rat", contact:350, voice:"vermin", light:true },
    snake: { presence:"serpentine", movement:"snake_movement", attack:"snake", contact:200, voice:"serpentine", light:true },
    spider: { presence:"spider", attack:"spider", contact:200, voice:"spider", collapse:true },
    centipede: { presence:"centipede", attack:"centipede", contact:250, voice:"insectoid", light:true },
    insect: { presence:"insect", attack:"bite", voice:"insectoid", light:true },
    stirge: { presence:"flying", attack:"stirge", contact:350, voice:"flying", light:true },
    zombie: { presence:"undead", movement:"shamble", attack:"zombie", contact:250, voice:"undead" },
    ghoul: { presence:"ghoul", attack:"ghoul", contact:300, voice:"ghoul" },
    skeleton: { presence:"skeletal", movement:"bone_steps", attack:"rusted_blade", contact:200, voice:"skeleton", collapse:true },
    draugr: { presence:"draugr", attack:"draugr", contact:250, pain:"undead", death:"draugr", armored:true },
    wight: { presence:"undead", attack:"rusted_blade", contact:200, voice:"undead" },
    undead: { presence:"undead", attack:"whoosh", voice:"undead" },
    plant: { presence:"plant", attack:"plant", contact:250, death:"plant", collapse:true },
    frog: { presence:"frog", attack:"frog", contact:350, voice:"frog", light:true },
    elk: { presence:"elk", attack:"elk", contact:250, voice:"elk" },
    werewolf: { presence:"werewolf", attack:"werewolf", contact:250, pain:"werewolf", death:"canine" },
    mimic: { presence:"mimic", attack:"mimic", contact:200, pain:"monster", death:"mimic", collapse:true },
    burrower: { presence:"burrower", attack:"burrower", contact:200, voice:"monster" },
    lake_jaw: { presence:"lake_jaw", attack:"lake_jaw", contact:150, pain:"monster", death:"lake_jaw", collapse:true },
    frost_giant: { presence:"frost_giant", movement:"heavy_movement", attack:"frost_giant", contact:250, voice:"monster" },
    colossus: { presence:"monstrous", movement:"heavy_movement", attack:"whoosh", voice:"monster" },
    monster: { presence:"monstrous", voice:"monster" },
    beast: { presence:"beast_snarls_growls", voice:"beast" },
    quiet: { attack:"whoosh" }
  };
  // Explicit library identities beat generic categories. Named variants sharing
  // a template (e.g. beast) can be mapped here without changing encounter text.
  const byType = {
    skeleton_archer:"skeleton", mire_rat:"rat", twig_blight:"plant", young_mimic:"mimic",
    young_frost_giant:"frost_giant", lacedon:"ghoul", zombie:"zombie", draugr:"draugr",
    wight:"wight", skeleton:"skeleton"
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
    [/\b(blight|plant|treant)\b/, "plant"], [/\bfrog\b/, "frog"], [/\b(elk|deer)\b/, "elk"],
    [/\bmimic\b/, "mimic"], [/\bburrower\b/, "burrower"], [/\blake jaw\b/, "lake_jaw"],
    [/\bfrost giant\b/, "frost_giant"], [/\bcolossus\b/, "colossus"],
    [/\b(horse|goat|hawk|raven)\b/, "quiet"], [/\b(bear|lion|beast)\b/, "beast"]
  ];
  function species(name, type, category) {
    if (Object.prototype.hasOwnProperty.call(byType, type)) return byType[type];
    for (const [pattern, key] of byName) if (pattern.test(name)) return key;
    if (type === "beast" || category === "beast") return "beast";
    if (category === "undead" || category === "plant") return category;
    return /^(giant|monster|monstrosity)$/.test(category) ? "monster" : "human";
  }
  function actor(s, side, i) {
    const pc = side === "player", p = "combat_" + side + i + "_";
    const get = k => s[p + k];
    const name = lower(pc ? s.name : get("name"));
    const id = pc ? lower(s.equipped_weapon_id + " " + s.weapon) : [name, get("type_id"), get("flavor_type"), get("creature_type")].join(" ").toLowerCase();
    const gender = pc ? lower(s.gender) : voices[name] || (/\b(woman|girl)\b/.test(name) ? "f" : /\b(man|boy)\b/.test(name) ? "m" : "");
    const kind = pc ? "human" : species(name, lower(get("type_id") || get("flavor_type")), lower(get("creature_type")));
    const profile = profiles[kind];
    const armored = pc ? /chain|plate|scale|breastplate|splint|ring_mail/.test(s.equipped_armor_id) : yes(get("metal_armor"));
    return { key: side + i, side, i, name, id, kind, profile, armored, gender,
      hp: Number(pc ? s.hp_current : get("hp")), max: Number(pc ? s.hp_max : get("max_hp")),
      out: !pc && get("out"), close: Number(get("range")) <= 0, cantrip: !pc && get("spell_base_id"),
      dodging: yes(pc ? s.dodge_active : get("dodging")),
      shield: yes(pc ? s.shield_active : get("shield_on")),
      ranged: (pc ? s.weapon_type : get("weapon_type")) === "ranged",
      damage: pc ? s.weapon_damage_type : get("dmg_type") };
  }
  function roster(s) {
    const list = [actor(s, "player", 0)];
    for (const side of ["enemy", "ally"]) {
      const count = Math.min(side === "enemy" ? 6 : 4, Number(s["combat_" + side + "_count"]));
      for (let i = 1; i <= count; i++) {
        const a = actor(s, side, i);
        if (a.name && a.name !== "none") list.push(a);
      }
    }
    return list;
  }
  function mix(list, siege, selected) {
    const live = list.filter(a => a.hp > 0 && !a.out);
    const enemies = live.filter(a => a.side === "enemy");
    const want = {};
    if (!enemies.length || list[0].hp <= 0 || siege) return want;
    const close = enemies.filter(a => a.close);
    const archers = live.filter(a => a.ranged && !a.cantrip && !/mage|caster|wizard|sling|javelin|dart/.test(a.id));
    const unarmed = /unarmed|fists/.test(list[0].id) && enemies.every(a => human(a) && a.damage === "bludgeoning" && !a.armored);
    // Keep presence and movement paired to one living foe. Prefer a selected
    // target in reach, then another engaged creature, then a distant one.
    const creatures = enemies.filter(a => a.profile);
    const focus = creatures.find(a => a.i === Number(selected));
    const creature = focus && focus.close ? focus : creatures.find(a => a.close) || focus || creatures[0];
    const humanMelee = close.some(human);
    if (creature) {
      const p = creature.profile;
      if (p.presence) want["combat_" + p.presence] = creature.close ? (humanMelee ? .28 : .38) : .16;
      if (creature.close && p.movement) {
        want["combat_" + p.movement] = humanMelee || p.light ? .23 : .34;
      }
    }
    if (creature && creature.close) {
      if (humanMelee) want[live.some(a => human(a) && a.armored) ? "combat_metal" : "combat_humanoid"] = .34;
    } else if (humanMelee) {
      if (unarmed) want.combat_unarmed = .46;
      else {
        const fighters = live.filter(human);
        const texture = fighters.some(a => a.armored) ? "combat_metal" : "combat_humanoid";
        if (fighters.length >= 3) {
          // Footsteps and cloth only support the more recognizable fight sounds.
          want[texture] = .4;
          want[fighters.length >= 6 ? "combat_group" : "combat_skirmish"] = .16;
        } else {
          want.combat_duel = .36;
          want[texture] = .20;
        }
      }
    }
    if (archers.length && enemies.some(a => !a.close)) {
      want[archers.length >= 3 ? "combat_archery_volley" : "combat_archery"] = .32;
    }
    // Count both sides. A duel stays audible and even a full roster can't
    // exceed the original mix. Recompute on resume and as reserves enter.
    const intensity = Math.min(1, .68 + .09 * Math.log2(Math.max(1, live.length - 1)));
    for (const key in want) want[key] *= intensity;
    return want;
  }
  function magic(id) {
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
    return /sword|blade|rapier|scimitar|knife|dagger|axeman/.test(a.id) ? "sword_attack" : "attack_whoosh";
  }
  const last = {}, loops = new Map(), playing = new Set();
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
  const rotateAt = now => now + 24000 + random() * 16000;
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
    let rotating = Array.from(loops.values()).some(layer => layer.next);
    for (const key in want) {
      if (loops.has(key) || !gain) continue;
      const el = startLoop(key);
      if (el) loops.set(key, { el, level: 0, rotateAt: rotateAt(now) });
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
      let volume = layer.level * gain * duckLevel;
      if (key === "combat_skirmish" || key === "combat_group") {
        // Wait for the companion audio to start, including on slow loads.
        const backing = loops.get(want.combat_metal ? "combat_metal" : "combat_humanoid");
        volume = Math.min(volume, backing && audible(backing.el) ? backing.level * gain * duckLevel * .4 : 0);
      }
      // Only one extra stream at a time. Keep the old take until the new
      // one can actually play, then crossfade over two seconds.
      if (!rotating && target && volume && clips[key].length > 1 && now >= layer.rotateAt) {
        layer.next = startLoop(key);
        layer.deadline = now + 8000;
        layer.fade = 0;
        rotating = true;
      }
      if (layer.next) {
        if (layer.next.failed || now >= layer.deadline) {
          layer.next.pause();
          layer.next = null;
          last[key] = layer.el.take;
          layer.rotateAt = rotateAt(now);
        } else if (audible(layer.next)) {
          layer.fade = Math.min(1, layer.fade + .05);
          layer.next.volume = volume * Math.sqrt(layer.fade);
          if (layer.fade >= 1) {
            layer.el.pause();
            layer.el = layer.next;
            layer.next = null;
            layer.rotateAt = rotateAt(now);
          }
        }
      }
      layer.el.volume = volume * Math.sqrt(layer.next ? 1 - layer.fade : 1);
    }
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
      const el = clip(c.key);
      if (el) {
        el.priority = c.priority;
        el.level = c.level;
        el.volume = gain * c.level;
        el.onended = el.onerror = () => playing.delete(el);
        playing.add(el);
        play(el);
        // Overlapping attacks extend the dip without multiplying it.
        const finish = c.priority === 3;
        duckLevel = Math.min(duckLevel, finish ? .46 : .66);
        duckUntil = Math.max(duckUntil, now + (finish ? 800 : 350));
        recent.push(c.key);
        if (recent.length > 30) recent.shift();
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
  // One representative attack per actor per page, even for multi-ray spells.
  // Resolve reactions from the committed roster after fortitude, surrender and rescue.
  const actors = new Set(), reactions = new Set(), critical = new Set(), effects = new Set();
  const contactTimes = new Map();
  let spellPending = false;
  function newPage(s, resumed) {
    page = s.page_id;
    replay = resumed;
    actors.clear();
    reactions.clear();
    critical.clear();
    contactTimes.clear();
    effects.clear();
    spellPending = false;
    if (resumed) { previous = null; queue = []; }
  }
  function action(s, key, priority = false) {
    if (!yes(s.combat_engaged)) return;
    if (page !== s.page_id) newPage(s, false);
    if (replay || actors.has(key) || (actors.size >= 3 && !priority)) return;
    const at = Math.min(2, actors.size) * 300;
    actors.add(key);
    return at;
  }
  function shove(s, key, moved) {
    const at = action(s, key);
    if (at === undefined) return;
    cue("attack_whoosh", at, .4);
    if (yes(moved)) cue("impact_blunt", at + 150, .58);
  }
  function effect(s, key, delay = 0, level = .62) {
    if (!yes(s.combat_engaged) || !clips[key]) return;
    if (page !== s.page_id) newPage(s, false);
    if (replay || effects.has(key)) return;
    effects.add(key);
    cue(key, delay, level);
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
    else if (id === "water_jug" && s.combat_throw_wet === "steam") cue("wind_spell_impact", at + 250, .25);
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
        !/unarmed|fists/.test(target.id) && a.damage !== "bludgeoning") return "sword_parry";
  }
  function attack(s, side, slot, victim, hit, spell, crit, roll = {}) {
    const a = actor(s, side, slot), pc = side === "player";
    const target = roster(s).find(b => b.key === victim);
    const lethal = yes(hit) && target && (target.hp <= 0 || (pc && s.combat_enemy_hp <= 0));
    const at = action(s, roll.reaction ? "reaction" + a.key : a.key, lethal || roll.reaction);
    if (at === undefined) return;
    if (yes(hit) && yes(crit)) critical.add(victim);
    const sidearm = !pc && yes(side === "enemy" ? s.combat_enemy_used_sidearm : s.combat_ally_atk_used_sidearm);
    if (!spell && !sidearm) spell = a.cantrip;
    if (spell) {
      cue(magic(lower(spell)), at, .85, 0, pc ? "playerSpell" : victim);
      if (pc) spellPending = /acid/.test(spell) ? "acid_sizzle" : "spell_impact";
      const blocked = !yes(hit) && ((victim === "player0" && yes(s.combat_shield_triggered)) ||
        (target && target.shield && (spell === "magic_missile" || (roll.dc > roll.total && roll.dc - roll.total <= 5))));
      if (blocked || roll.ward) effect(s,"magic_barrier",at + 300);
      else if (yes(hit)) cue("spell_impact", at + 300, .48, 0, victim);
      return;
    }
    const thrown = pc && !roll.reaction && yes(s.combat_throw_on);
    const ranged = thrown || (a.ranged && !sidearm && !roll.reaction);
    const motion = swing(a, ranged, thrown);
    const bite = motion === "attack_canine";
    const contact = at + (ranged ? 300 : (a.profile && a.profile.contact) || 150);
    if (a.profile && yes(hit)) contactTimes.set(victim, Date.now() + contact);
    cue(motion, at, bite ? .6 : .74, 0, yes(hit) ? victim : "");
    let impact;
    if (!yes(hit)) {
      impact = miss(s, a, target, ranged, thrown, roll);
      if (impact === motion) return;
    } else if (roll.ward) impact = "magic_barrier";
    else if (pc && !ranged && /unarmed|fists/.test(a.id)) impact = "impact_punch";
    else if (yes(crit)) impact = "impact_heavy";
    else if (target && target.armored) impact = "impact_armor";
    else if (a.damage === "bludgeoning") impact = "impact_blunt";
    else impact = /attack_(bow|crossbow)/.test(motion) ? "bow_impact_hit" : "impact_flesh";
    if (impact === "magic_barrier") effect(s, impact, contact);
    else if (impact) cue(impact, contact, impact === "attack_whoosh" ? .32 : .74, 0, yes(hit) ? victim : "");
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
  function settle(s, list, ending) {
    if (page !== s.page_id) newPage(s, false);
    if (previous && !replay) {
      for (const a of list) {
        const old = previous.find(b => b.key === a.key && b.name === a.name);
        if (!old || old.out || a.out || old.hp <= 0) continue;
        const pc = a.side === "player";
        const rescued = pc && ending && s.combat_outcome === "rescued";
        const down = rescued || a.hp <= 0;
        if (!rescued && a.hp >= old.hp) continue;
        if (spellPending && a.side === "enemy") {
          cue(spellPending, 200, .48, 0, a.key);
          spellPending = false;
        }
        const key = a.key + (down ? "down" : "hurt");
        if (reactions.has(key)) continue;
        reactions.add(key);
        let time = 300 + Math.min(2, reactions.size - 1) * 200;
        if (contactTimes.has(a.key)) time = Math.max(time, contactTimes.get(a.key) - Date.now() + 100);
        if (down) {
          for (const c of queue) if (c.page === page && (c.victim === a.key ||
              (c.victim === "playerSpell" && a.side === "enemy"))) {
            c.priority = 2;
            time = Math.max(time, c.at - Date.now() + 100);
          }
          const ko = pc ? rescued || !yes(s.combat_player_can_die) :
            a.side === "ally" || (Number(s.combat_nonlethal_slot) > 0 ?
            Number(s.combat_nonlethal_slot) === a.i : yes(s.combat_is_nonlethal));
          const death = voice(a, "death");
          if (death && (!ko || human(a))) cue((ko ? "knockout_" : "death_") + death, time, .83, 3);
          if (ko || !a.profile || !a.profile.collapse) {
            cue(a.armored || (a.profile && a.profile.armored) ? "body_fall_armored" : "body_fall", time + 300, a.profile && a.profile.light ? .24 : .56, 1);
          }
        } else {
          const severity = (old.hp - a.hp) / Math.max(1, a.max);
          const chance = severity >= .5 ? .9 : severity >= .25 ? .65 : severity >= .1 ? .35 : .15;
          const pain = voice(a, "pain");
          if (pain && (critical.has(a.key) || random() < chance)) cue("pain_" + pain, time, .66);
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
  }
  window.CombatAudio = {
    tick, attack, shove, item, effect, webBreak,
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
    debug() { return { loops: Array.from(loops.keys()), takes: { ...last }, recent: recent.slice(), playing: playing.size, pending: queue.length }; }
  };
})();
