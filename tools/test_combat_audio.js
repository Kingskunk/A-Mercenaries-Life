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
function storyFight(scene, label, stats = {}) {
  reset();
  const result = play({scene, label, preset:"Vanguard Line Fighter", seed:1, steps:[],
    stats:{hp_current:50, hp_max:50, ...stats}});
  assert.deepEqual(result.errors, []);
  assert.ok(result.s.combat_engaged, label);
  return result.s;
}
function tags(s) {
  return Object.fromEntries(audio.humanVoices(s).filter(a=>a.slot!=="player0").map(a=>[a.name,a.tag]));
}
const court = storyFight("port_valen/lyra_quests/lyra_nine_court","nine_court_appraiser_fight",
  {nc_mage_hp:20, nc_cleaner_fled:false, nc_cleaner_range:1});
assert.deepEqual(tags(court),{lyra:"f","grey-coated mage":"m","cloaked enforcer":"m","lean cleaner":"m"});
audio.begin(court);
tick({...court, combat_ally1_hp:0});
assert.ok(heard.includes("knockout_human_female"));
assert.deepEqual(tags(storyFight("alderford/redvein/old_debt","rv_od_ruin_fight",{rv_od_scout_down:false})),
  {ilyra:"f",cutthroat:"m","ridge scout":"m",soren:"m"});
assert.deepEqual(tags(storyFight("ruins/ashstone_barrow","ab_rook_fight",{ab_rook_named:false})),{"gang leader":"m"});
assert.deepEqual(tags(storyFight("ruins/ashstone_barrow","ab_sev_fight",{ab_sev_factor:true})),{"the factor":"m"});
const shroud = storyFight("port_valen/port_valen_dredge_end","shroud_fight");
assert.deepEqual(tags(shroud),{knifeman:"m",slinger:"m"});
assert.deepEqual(tags({...shroud,choice_subscene_stack:[{name:"port_valen/port_valen_dredge_end",resumeLabel:"ambush"}]}),
  {knifeman:"fallback",slinger:"fallback"});
const deck = storyFight("port_valen/black_oath/black_oath_third_vote","tv_wave1_fight");
assert.equal(Object.keys(tags(deck)).length,10);
assert.ok(Object.values(tags(deck)).every(tag=>tag==="m"));
const bountyGenders = new Set();
for (let seed=1; seed<=40; seed++) {
  const race = window.NameGen.pickRace(seed,"village");
  const made = window.NameGen.make(race,"any","marches",seed);
  const bounty = {...base,choice_subscene_stack:[{name:"forts/bounty_hunt"},{name:"combat"}],
    bh_seed:seed,bh_who:made.full,bh_beast:false,combat_enemy1_name:made.full};
  assert.equal(tags(bounty)[made.full.toLowerCase()],made.gender);
  bountyGenders.add(made.gender);
  assert.deepEqual(tags({...bounty,combat_enemy1_name:"Outlaw Archer"}),{"outlaw archer":"fallback"});
}
assert.equal(bountyGenders.size,2);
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
for (const [pick, sound] of [["Second Wind","player_wind"],["Swap Weapons","swap_gear"],["Intimidate","player_intimidate"]]) {
  reset();
  const result = play({scene:"combat",label:"fight_wolf_pair",preset:"Vanguard Line Fighter",
    seed:1,steps:[{pick}],stats:{hp_current:15,hp_max:50}});
  assert.deepEqual(result.errors,[]);
  tick(result.s);
  assert.deepEqual(heard,[sound]);
}
reset();
for (const [pick,key] of [["Hide","ready_cloth"],["Arcane Ward: 1st level","magic_barrier"],
  ["Toll the Dead","spell_bell"],["Reckless Attack","player_effort"]]) {
  reset();
  const r = play({scene:"combat",label:"fight_library",seed:1,
    preset:pick==="Reckless Attack"?"Vanguard Berserker":"Cadre Battle-Abjurer",
    stats:{combat_lib_1:"swordsman",combat_enemy_range:2,hp_current:40,hp_max:50,
      character_level:3,wizard_subclass:"abjurer",wizard_cantrip_2:"toll_the_dead",
      arcane_ward_created:true,arcane_ward_hp:1},steps:[{pick}]});
  assert.deepEqual(r.errors,[]);
  tick(r.s);
  assert.ok(heard.includes(key),pick+" "+heard);
}
reset();
const opening = play({scene:"combat", label:"fight_wolf_pair", preset:"Vanguard Line Fighter",
  seed:1, steps:[], stats:{hp_current:50, hp_max:50}});
assert.deepEqual(opening.errors, []);
assert.deepEqual(Object.keys(audio.targets(opening.s)), ["combat_canine"]);
const wolves = {...opening.s, combat_enemy1_range:0};
for (const [weapon, expected] of Object.entries({
  longsword:"blade", greatsword:"heavy", battleaxe:"heavy", quarterstaff:"haft",
  spear:"haft", longbow:"bow", crossbow:"crossbow", unarmed:"cloth"
})) {
  reset();
  const stance = {...wolves,weapon,shield_equipped:false,equipped_armor_id:"none",armor_tier:"none"};
  tick(stance,1,27);
  assert.deepEqual(heard,[]);
  tick(stance,1,30);
  assert.deepEqual(heard,["ready_"+expected]);
  assert.ok(shots[0].volume < .23);
}
for (const [change, voice] of [[{is_raging:true},"player_fury"],[{hp_current:10},"player_wounded"]]) {
  reset();
  tick({...wolves,...change},1,125);
  assert.ok(heard.includes(voice),heard.join(","));
}
for (const silent of [opening.s,{...wolves,combat_player_hidden:true},{...wolves,combat_player_paralyzed:1},
  {...wolves,combat_player_asleep:1},{...wolves,player_stunned:true}]) {
  reset();
  tick(silent,1,150);
  assert.deepEqual(heard,[]);
}
reset();
hold = true;
tick(wolves,1,55);
assert.ok(heard[0].startsWith("ready_"));
tick({},1,1);
assert.ok(shots[0].paused);
reset();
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
assert.deepEqual(heard.slice(1),["impact_heavy","player_pain_heavy"]);
reset();
audio.begin(wolves);
tick({...wolves,hp_current:20});
assert.deepEqual(heard,["player_pain_heavy"]);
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
reset();
audio.walk({...base,combat_lane_player_position:3},3);
tick(base);
assert.deepEqual(heard,[]);
reset();
audio.projectile(base,"player0","scorching_ray","enemy1",false);
audio.projectile(base,"player0","scorching_ray","enemy2",true);
audio.projectile(base,"player0","scorching_ray","enemy2",true);
audio.projectile(base,"player0","scorching_ray","enemy2",false);
tick(base);
assert.equal(heard.filter(k=>k==="ray_flight").length,4);
assert.equal(heard.filter(k=>k==="ray_hit").length,2);
audio.resume(base);
audio.projectile(base,"player0","magic_missile","enemy1",true,5);
audio.walk({...base,combat_lane_player_position:4},3);
tick(base);
assert.equal(heard.length,7);
const counts = {
  magic_missile_base_control:{dart_flight:3,dart_hit:3},
  magic_missile_upcast_test:{dart_flight:4,dart_hit:4},
  magic_missile_upcast_3rd_level:{dart_flight:5,dart_hit:5,dart_charge:1},
  scroll_magic_missile_cast:{dart_flight:3,read_scroll:1},
  scroll_magic_missile_cancel:{dart_flight:0,dart_charge:0,read_scroll:0},
  scorching_ray_stacked_rays_target_down:{ray_flight:1,ray_hit:1},
  scorching_ray_wizard_split_rays:{ray_ignite:1,ray_flight:2},
  scorching_ray_upcast_3rd_level_warlock:{ray_ignite:1,ray_flight:3,ray_hit:2},
  scorching_ray_scroll_cancel:{ray_flight:0,ray_ignite:0},
  eldritch_blast_level5_split_beams:{blast_charge:1,blast_flight:2},
  eldritch_blast_agonizing_shared_hit:{blast_flight:1},
  npc_spell_magic_missile_shield_blocks:{dart_charge:1,dart_flight:3,magic_barrier:1,dart_hit:0},
  npc_spell_at_ally_magic_missile:{dart_flight:3,dart_hit:3},
  npc_spell_scorching_ray_three_rays:{ray_ignite:1,ray_flight:3},
  // The second ray drops the guard, so the third never fires.
  npc_spell_at_ally_scorching_ray:{ray_ignite:1,ray_flight:2,knockout_human_male:1},
  tactical_shift_free_step:{move_retreat:1},
  lane_cross_push_past:{move_advance:2,move_retreat:1},
  feat_misty_step:{move_retreat:0,move_advance:0,spell_mist:1},
  shatter_scroll_read:{read_scroll:1,spell_shatter:1},
  cloud_of_daggers_scroll_read:{read_scroll:1,spell_daggers:1},
  valor_ally_inspiration_ac:{bard_inspire:1},
  rogue_steady_aim_advantage:{player_breath:1},
  giant_spider_web_restrains:{web_launch:1},
  hellish_rebuke_shared_roll_high:{fire_spell:1},
  absorb_elements_test:{magic_barrier:1},
  npc_react_absorb_elements_fire:{magic_barrier:1},
  dissonant_whispers_base_control:{spell_whispers:1}
};
for (const [name, required] of Object.entries({
  ...Object.fromEntries(Object.keys(counts).map(name=>[name,[]])),
  wh_plain_rage_below_level_3:["player_rage"],
  wh_eagle_rage_dash_disengage:["player_rage"],
  extra_attack_action_surge_after_one_swing:["player_surge"],
  command_flee_provokes_oa:["magic_arcane","attack_whoosh"],
  bm_riposte_counters_a_miss:["sword_attack","impact_flesh"],
  ai_shove_onto_grease:["attack_whoosh","impact_blunt"],
  ai_ally_shoves_foe_onto_grease:["attack_whoosh","impact_blunt"],
  player_frightened_check_disadvantage:["attack_whoosh"],
  dry_alchemists_fire_catches:["attack_thrown","glass_shatter","fire_spell"],
  combat_item_philter_stun:["attack_thrown","glass_shatter","magic_arcane"],
  water_throw_hit:["attack_thrown","water_splash"],
  grease_throw_trent:["attack_thrown","glass_shatter"],
  thrown_handaxe_from_pack:["attack_thrown","impact_flesh"],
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
  if (heard.includes("read_scroll")) assert.equal(heard[0],"read_scroll",name);
  for (const [key,n] of Object.entries(counts[name] || {})) {
    assert.equal(heard.filter(k=>k===key).length,n,name + ": " + heard);
  }
  if (name === "combat_potion_antidote_not_poisoned") assert.ok(!heard.includes("potion_drink"));
  if (name === "water_throw_hit") assert.ok(!heard.includes("glass_shatter"));
  if (name === "giant_spider_bite_venom") assert.ok(audio.debug().loops.includes("combat_spider"));
  console.log(name, heard.join(", "));
}
