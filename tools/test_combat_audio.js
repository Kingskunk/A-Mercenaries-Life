// Run with node tools/test_combat_audio.js. No device, network or service key needed.
"use strict";
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { play } = require("./scripted_play");
require("../web/mygame/combat-audio-data");
require("../web/mygame/combat-audio");
let now = 0, heard = [], media = [], shots = [], hold = false;
Date.now = () => now;
global.Audio = class {
  constructor(src) {
    this.file = src.split("?")[0];
    assert.ok(fs.existsSync(path.join(__dirname, "..", this.file)), this.file);
  }
  play() {
    if (!this.loop) {
      heard.push(path.basename(this.file, ".ogg").replace(/_\d+$/, ""));
      shots.push(this);
      if (!hold) this.onended();
    } else media.push(this);
  }
  pause() { this.paused = true; }
};
const audio = window.CombatAudio;
function tick(s, gain = 1, count = 16) {
  for (let i = 0; i < count; i++) {
    audio.tick(s, "ambience/", gain, false);
    now += 100;
  }
}
function reset() {
  audio.resume({ page_id: -1 });
  tick({}, 0);
  tick({});
  heard = [];
  media = [];
  shots = [];
  hold = false;
}
for (const list of Object.values(window.COMBAT_CLIPS)) {
  for (const f of list) new Audio("ambience/combat/" + f);
}
const base = { combat_engaged:true, page_id:2, hp_current:20, hp_max:20, gender:"woman",
  combat_enemy_count:1, combat_enemy1_name:"Axe Woman", combat_enemy1_hp:12,
  combat_enemy1_max_hp:12, combat_enemy1_range:0, combat_enemy1_creature_type:"humanoid" };
for (const out of ["fled", "surrendered", "reserve"]) {
  reset();
  audio.begin(base);
  tick({...base, combat_enemy1_hp:0, combat_enemy1_out:out});
  assert.deepEqual(heard, []);
}
reset();
audio.begin(base);
const hurt = {...base, combat_enemy1_hp:0};
tick(hurt);
assert.deepEqual(heard, ["death_human_female", "body_fall"]);
tick(hurt);
audio.resume(base);
audio.begin(base);
audio.spell(base, "fire_bolt");
tick(hurt);
assert.equal(heard.length, 2);
reset();
audio.begin(base);
audio.spell(base, "fire_bolt");
tick(base, 0);
tick(base);
assert.deepEqual(heard, []);
const two = {...base, combat_enemy_count:2, combat_enemy2_name:"Giles Stroud",
  combat_enemy2_hp:10, combat_nonlethal_slot:2, combat_enemy2_range:0};
reset();
const opening = play({scene:"combat", label:"fight_wolf_pair", preset:"Vanguard Line Fighter",
  seed:1, steps:[], stats:{hp_current:50, hp_max:50}});
assert.deepEqual(opening.errors, []);
assert.deepEqual(Object.keys(audio.targets(opening.s)), ["combat_canine"]);
const wolves = {...opening.s, combat_enemy1_range:0};
// A roster change softens the same loops, even with no death cue.
const pairLevel = audio.targets(wolves).combat_canine;
const solo = {...wolves, combat_enemy2_out:"fled"};
const soloLevel = audio.targets(solo).combat_canine;
assert.ok(soloLevel > 0 && soloLevel < pairLevel);
for (const out of ["reserve", "surrendered"]) {
  assert.equal(audio.targets({...wolves, combat_enemy2_out:out}).combat_canine, soloLevel);
}
assert.equal(audio.targets({...wolves, combat_enemy2_hp:0}).combat_canine, soloLevel);
assert.ok(audio.targets({...wolves,combat_ally_count:1,combat_ally1_name:"Guard",combat_ally1_hp:8}).combat_canine > pairLevel);
tick(wolves,1,40);
const growl = media.find(el => /combat_canine_\d/.test(el.file));
tick(solo,1,1);
assert.ok(growl.volume > soloLevel && growl.volume < pairLevel);
tick(wolves,1,20);
audio.effect(wolves,"attack_canine");
audio.effect(wolves,"impact_heavy");
tick(wolves,1,1);
assert.ok(growl.volume > pairLevel*.6 && growl.volume < pairLevel*.7);
tick(wolves);
assert.ok(Math.abs(growl.volume-pairLevel) < .001);
// Slow load, equal-power handoff, then mute during another transition.
for (const el of media) el.readyState = 4;
now += 41000;
tick(wolves,1,2);
assert.equal(media.length,3);
const incoming = media[2];
assert.equal(incoming.volume,0);
assert.notEqual(incoming.file,growl.file);
incoming.readyState = 4;
tick(wolves,1,10);
assert.ok(incoming.volume > 0 && growl.volume > 0);
assert.ok(Math.abs(Math.hypot(incoming.volume,growl.volume)-pairLevel)<.001);
tick(wolves,1,10);
assert.ok(growl.paused && !incoming.paused);
tick(wolves,1,1);
assert.equal(media.length,4);
tick(wolves,0,1);
assert.ok(media.every(el=>el.paused));
reset();
tick(wolves);
assert.deepEqual(audio.debug().loops.sort(), ["combat_canine","combat_canine_movement"]);
tick({...wolves, combat_enemy2_hp:0});
assert.deepEqual(audio.debug().loops.sort(), ["combat_canine","combat_canine_movement"]);
reset();
const attacked = play({scene:"combat",label:"fight_wolf_pair",preset:"Vanguard Line Fighter",
  seed:1,steps:[{pick:"End your turn"}],stats:{hp_current:50,hp_max:50}});
assert.deepEqual(attacked.errors, []);
tick(attacked.s);
assert.equal(heard.filter(key=>key==="attack_canine").length,2);
assert.ok(!heard.includes("attack_bite"));
assert.ok(!audio.debug().loops.includes("combat_creature_melee"));
reset();
audio.begin(wolves);
audio.attack(wolves,"enemy",1,"player0",true,"",true);
const bitten = {...wolves,hp_current:42};
tick(bitten,1,6);
assert.deepEqual(heard,["attack_canine"]);
tick(bitten,1,2);
assert.deepEqual(heard.slice(1),["impact_heavy","pain_human_male"]);
assert.deepEqual(audio.targets({...two, combat_enemy1_range:1, combat_enemy2_range:1}), {});
assert.deepEqual(Object.keys(audio.targets({...two, weapon:"unarmed", combat_enemy1_dmg_type:"bludgeoning",
  combat_enemy2_dmg_type:"bludgeoning"})), ["combat_unarmed"]);
reset();
tick(two);
const footsteps = media.find(el => el.file.includes("combat_skirmish"));
const backing = media.find(el => el.file.includes("combat_humanoid"));
assert.equal(footsteps.volume, 0);
backing.readyState = 4;
tick(two);
assert.ok(footsteps.volume > 0 && footsteps.volume < backing.volume);
tick({...two, combat_enemy2_hp:0});
assert.ok(!audio.debug().loops.includes("combat_skirmish") && audio.debug().loops.includes("combat_duel"));
reset();
audio.begin(two);
assert.ok(audio.targets(two).combat_skirmish);
tick({...two, combat_enemy2_hp:0, combat_enemy1_hp:0});
assert.ok(heard.includes("knockout_human_male") && heard.includes("death_human_female"));
reset();
audio.begin(base);
audio.end({...base, hp_current:1, combat_outcome:"rescued"});
tick({});
assert.deepEqual(heard, ["knockout_human_female","body_fall"]);
reset();
audio.begin(base);
tick({...base, combat_enemy1_name:"Skeleton Warrior"});
assert.ok(audio.debug().loops.includes("combat_skeletal"));
tick({...base, combat_enemy1_name:"Skeleton Warrior",combat_enemy1_hp:0});
assert.deepEqual(heard, ["death_skeleton"]);
assert.equal(audio.debug().loops.length, 0);
for (const [name, family] of [["Giant Spider","spider"],["Giant Viper","serpentine"],
  ["Lacedon","ghoul"],["Elderly Stirge","flying"],["Skeleton Warrior","skeletal"]]) {
  const s = {...base, combat_enemy1_range:1, combat_enemy1_name:name};
  const key = "combat_" + family;
  const far = audio.targets(s);
  assert.deepEqual(Object.keys(far), [key]);
  assert.ok(far[key] < audio.targets({...s,combat_enemy1_range:0})[key]);
}
const mixed = audio.targets({...two,combat_enemy2_name:"Grey Wolf"});
assert.ok(mixed.combat_canine && mixed.combat_humanoid && mixed.combat_canine_movement);
// Check all new families in use, including the death/pain split and shared templates.
const used = new Set();
for (const [name,type,attack,voice] of [
  ["Feral Dog","beast","canine","canine"],["Estate Hound","beast","canine","canine"],
  ["Scarred Grey Alpha","beast","canine","canine"],["Solaine","beast","werewolf","werewolf"],
  ["Fox","beast","fox","canine"],["Wild Boar","beast","boar","boar"],
  ["Black Mire-Rat (Lead)","mire_rat","rat","vermin"],["Giant Viper","beast","snake","serpentine"],
  ["Giant Spider","beast","spider","spider"],["Young Centipede","beast","centipede","insectoid"],
  ["Elderly Stirge","beast","stirge","flying"],["Risen Soldier","zombie","zombie","undead"],
  ["Second Silt-Lurker","lacedon","ghoul","ghoul"],["Sentry","skeleton","rusted_blade","skeleton"],
  ["Old Guard","draugr","draugr","undead"],["Malkin","wight","rusted_blade","undead"],
  ["Scrapling","twig_blight","plant",null],["Giant Frog","beast","frog","frog"],
  ["Elk","beast","elk","elk"],["Chest","young_mimic","mimic","monster"],
  ["Giant Burrower","beast","burrower","monster"],["Lake Jaw","beast","lake_jaw","monster"],
  ["Huge Guard","young_frost_giant","frost_giant","monster"]
]) {
  reset();
  const s = {...base,combat_enemy1_name:name,combat_enemy1_type_id:type,weapon:"longsword"};
  audio.begin(s);
  audio.attack(s,"enemy",1,"player0",true,"",false);
  tick(s);
  assert.equal(heard[0],"attack_"+attack,name);
  for (const key of Object.keys(audio.targets(s))) {
    assert.ok(window.COMBAT_CLIPS[key],key);
    assert.notEqual(key,"combat_creature_melee");
    used.add(key);
  }
  const hurtFoe = {...s,page_id:3,combat_enemy1_hp:3};
  audio.attack(hurtFoe,"player",0,"enemy1",true,"",true);
  tick(hurtFoe);
  if (voice) assert.ok(heard.includes("pain_"+voice),name+" "+heard);
  tick({...hurtFoe,page_id:4,combat_enemy1_hp:0});
  assert.ok(heard.some(k=>k.startsWith("death_")),name+" "+heard);
  heard.forEach(key=>used.add(key));
}
for (const line of fs.readFileSync(path.join(__dirname,"../Resources & Quest/CREATURE_AUDIO.txt"),"utf8").trim().split(/\r?\n/)) {
  if (line.startsWith("#")) continue;
  const [family,count] = line.toLowerCase().split("|");
  assert.equal(window.COMBAT_CLIPS[family].length,Number(count),family);
  assert.ok(used.has(family),"Unused creature sound "+family);
}
const pair = {...two,combat_enemy1_name:"Grey Wolf",combat_enemy2_name:"Wild Boar",combat_player_chosen_target:2};
assert.deepEqual(Object.keys(audio.targets(pair)),["combat_boar","combat_boar_movement"]);
assert.deepEqual(Object.keys(audio.targets({...pair,combat_enemy2_hp:0})),["combat_canine","combat_canine_movement"]);
assert.deepEqual(Object.keys(audio.targets({...base,combat_enemy1_name:"Unknown",combat_enemy1_type_id:"beast"})),["combat_beast_snarls_growls"]);
reset();
audio.attack({...base,combat_enemy1_type_id:"skeleton_archer",combat_enemy1_weapon_type:"ranged"},"enemy",1,"player0",true,"",false);
tick(base);
assert.equal(heard[0],"attack_bow");
for (const [extra, gap, expected] of [
  [{shield_equipped:true,shield_ac:2}, 2, "impact_shield"],
  [{shield_equipped:true,shield_ac:2}, 6, undefined],
  [{dodge_active:true}, 1, "attack_whoosh"],
  [{combat_shield_triggered:true}, 1, "magic_barrier"],
  [{}, 1, "sword_parry"]
]) {
  reset();
  const s = {...base,combat_enemy1_name:"Swordsman",combat_enemy1_dmg_type:"slashing",...extra};
  audio.attack(s,"enemy",1,"player0",false,"",false,{dc:17,total:17-gap});
  tick(s);
  assert.deepEqual(heard, expected ? ["sword_attack",expected] : ["sword_attack"]);
}
reset();
for (let page_id=3;page_id<15;page_id++) {
  const s = {...base,page_id};
  audio.spell(s,"healing_word");
  tick(s);
}
assert.equal(shots.length,12);
assert.ok(new Set(shots.map(el=>el.volume)).size > 1);
for (const [i,el] of shots.entries()) {
  assert.ok(el.volume >= .85*.9 && el.volume <= .85*1.1);
  if (i) assert.notEqual(el.file, shots[i-1].file);
}
reset();
audio.attack({...base,weapon:"unarmed",weapon_damage_type:"bludgeoning"},"player",0,"enemy1",true,"",false);
tick(base);
assert.deepEqual(heard,["attack_whoosh","impact_punch"]);
for (const [name,expected] of [["Twig Blight",["death_plant"]],["Elderly Stirge",["death_flying","body_fall"]]]) {
  reset();
  const s = {...base,combat_enemy1_name:name};
  audio.begin(s);
  tick({...s,combat_enemy1_hp:0});
  assert.deepEqual(heard,expected);
}
reset();
const bones = {...base,combat_enemy1_name:"Skeleton Warrior",weapon:"longsword"};
audio.begin(bones);
audio.attack(bones,"player",0,"enemy1",true,"",true);
tick({...bones,combat_enemy1_hp:5});
assert.ok(heard.includes("pain_skeleton"));
const giant = {...base,combat_enemy1_name:"Giant Burrower"};
assert.deepEqual(Object.keys(audio.targets(giant)),["combat_burrower"]);
assert.ok(!audio.targets({...giant,combat_enemy1_range:1}).combat_heavy_movement);
for (const source of ["net","spider_web","combat_enemy1_web"]) {
  reset();
  const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,"play_scripts/combat/restrained_player_break_free.json")));
  fixture.steps[0].set.combat_player_restrained_src = source;
  const result = play({...fixture,refresh:false,refreshText:false});
  assert.deepEqual(result.errors,[]);
  tick(result.s);
  assert.equal(heard.includes("web_break"),source !== "net");
}
reset();
hold = true;
for (let page_id=3;page_id<10;page_id++) {
  const s = {...base,page_id};
  audio.spell(s,"healing_word");
  tick(s);
}
assert.equal(audio.debug().playing,7);
audio.attack({...hurt,page_id:10,weapon:"longsword"},"player",0,"enemy1",true,"",true);
tick({...hurt,page_id:10});
assert.deepEqual(heard.slice(-4),["sword_attack","impact_heavy","death_human_female","body_fall"]);
assert.equal(shots.filter(el=>el.paused).length,4);
assert.equal(audio.debug().playing,7);
for (const [name, required] of Object.entries({
  command_flee_provokes_oa:["magic_arcane","attack_whoosh"],
  bm_riposte_counters_a_miss:["sword_attack","impact_flesh"],
  ai_shove_onto_grease:["attack_whoosh","impact_blunt"],
  ai_ally_shoves_foe_onto_grease:["attack_whoosh","impact_blunt"],
  player_frightened_check_disadvantage:["attack_whoosh"],
  dry_alchemists_fire_catches:["attack_thrown","glass_shatter","fire_spell"],
  combat_item_philter_stun:["attack_thrown","glass_shatter","magic_arcane"],
  water_throw_hit:["attack_thrown"],
  grease_throw_trent:["attack_thrown","glass_shatter"],
  thrown_handaxe_from_pack:["attack_thrown","impact_flesh"],
  npc_spell_magic_missile_shield_blocks:["magic_arcane","magic_barrier"],
  npc_react_shield_turns_hit:["magic_barrier"],
  npc_react_shield_vs_ally:["magic_barrier"],
  combat_potion_heroism:["potion_drink"],
  potion_give_ally_heal:["potion_drink"],
  combat_potion_antidote_not_poisoned:[],
  acid_splash_spot_burst:["acid_sizzle"],
  hunger_of_hadar_cold_and_acid:["acid_sizzle"],
  chromatic_orb_thunder:["magic_storm"],
  cantrip_scale_fire_bolt_level5:["fire_spell","spell_impact"],
  ally_caster_fire_bolt:["fire_spell"],
  fiend_blessing_fight_ending_kill:["death_vermin","body_fall"],
  ally_finishing_blow_nonlethal:["knockout_human_male"],
  giant_spider_bite_venom:["attack_spider"],
  ability_multiattack_archer:["attack_bow"],
  replay_chosen_target_kill:["death_vermin"],
  crit_weapon_hunters_mark_doubles:["impact_heavy"]
})) {
  reset();
  const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,"play_scripts/combat",name+".json")));
  const result = play({...fixture, refresh:false, refreshText:false});
  assert.deepEqual(result.errors, []);
  tick(result.s);
  for (const family of required) assert.ok(heard.includes(family), name + ": " + heard);
  if (name === "combat_potion_antidote_not_poisoned") assert.ok(!heard.includes("potion_drink"));
  if (name === "water_throw_hit") assert.ok(!heard.includes("glass_shatter"));
  if (name === "giant_spider_bite_venom") assert.ok(audio.debug().loops.includes("combat_spider"));
  console.log(name, heard.join(", "));
}
