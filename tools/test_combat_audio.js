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
    } else {
      this.started = now;
      media.push(this);
    }
  }
  get duration() { return 16; }
  get currentTime() { return (now - this.started) / 1000 % 16; }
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
// Real notices from every region's board: the voice must match the description the player read.
for (const region of Object.keys(window.Overworld.bountyRegions)) {
  const bountyGenders = new Set();
  for (let day=0; day<400; day+=5) for (const post of window.Overworld.bountyBoard(region,day)) {
    if (post.beast) continue;
    const bounty = {...base,choice_subscene_stack:[{name:"forts/bounty_hunt"},{name:"combat"}],
      bh_slot:"bty2_",bty2_region:region,bh_seed:post.seed,bh_who:post.who,bh_beast:false,combat_enemy1_name:post.who};
    const [heardAs] = audio.humanVoices(bounty).filter(a=>a.slot==="enemy1");
    assert.match(heardAs.tag,/^[mf]$/,region+" "+post.who);
    assert.equal(heardAs.voice,heardAs.tag==="f"?"human_female":"human_male");
    const word = /\b(woman|man)\b/.exec(post.look);
    if (word) assert.equal(heardAs.tag,word[1]==="woman"?"f":"m",post.who+": "+post.look);
    bountyGenders.add(heardAs.tag);
    assert.deepEqual(tags({...bounty,combat_enemy1_name:"Outlaw Archer"}),{"outlaw archer":"fallback"});
  }
  assert.equal(bountyGenders.size,2,region);
}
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
// Nobody breathes, steps or fidgets with gear between turns, whether fresh, hurt, enraged or just struck.
const breaths = /^player_(breath|quick|pant|effort|wounded|fury)$/;
for (const change of [{},{is_raging:true},{hp_current:25},{hp_current:10}]) {
  reset();
  const s = {...wolves,hp_current:50,...change};
  tick(s,1,20);
  tick({...s,hp_current:s.hp_current - 4},1,600);
  assert.ok(!heard.some(key=>/^(ready|move)_/.test(key)),heard.join(","));
  assert.ok(!heard.some(key=>breaths.test(key)),heard.join(","));
}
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
const growls = () => media.filter(el => /combat_canine_\d/.test(el.file));
const growl = growls()[0];
tick(solo,1,1);
assert.ok(growl.volume > soloLevel && growl.volume < pairLevel);
tick(wolves,1,20);
audio.effect(wolves,"attack_canine");
audio.effect(wolves,"impact_heavy");
tick(wolves,1,1);
assert.ok(growl.volume > pairLevel*.6 && growl.volume < pairLevel*.7);
tick(wolves);
assert.ok(Math.abs(growl.volume-pairLevel) < .001);
// The next take starts just before the first one ends: slow load, equal-power handoff, then mute.
for (const el of media) el.readyState = 4;
const left = () => growl.duration - growl.currentTime;
while (left() > 2.7) { tick(wolves,1,1); assert.equal(growls().length,1); }
tick(wolves,1,2);
assert.equal(growls().length,2);
const incoming = growls()[1];
assert.equal(incoming.volume,0);
assert.notEqual(incoming.file,growl.file);
incoming.readyState = 4;
tick(wolves,1,10);
assert.ok(incoming.volume > 0 && growl.volume > 0);
assert.ok(Math.abs(Math.hypot(incoming.volume,growl.volume)-pairLevel)<.001);
tick(wolves,1,10);
assert.ok(growl.paused && !incoming.paused);
assert.ok(!growl.loop && incoming.loop);
tick(wolves,1,1);
assert.equal(growls().length,2);
tick(wolves,0,1);
assert.ok(media.every(el=>el.paused));
reset();
tick(wolves);
assert.deepEqual(audio.debug().loops.sort(), ["combat_canine","combat_melee_flesh"]);
tick({...wolves, combat_enemy2_hp:0});
assert.deepEqual(audio.debug().loops.sort(), ["combat_canine","combat_melee_flesh"]);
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
assert.deepEqual(audio.debug().loops.sort(), ["combat_humanoid","combat_humanoid_female"]);
tick({...two, combat_enemy2_hp:0});
assert.ok(audio.debug().loops.includes("combat_duel_heavy"));
reset();
audio.begin(two);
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
  // Legs on stone are heard as it stalks, never while it stands and bites. Then it hisses instead.
  if (family === "spider") {
    const near = audio.targets({...s,combat_enemy1_range:0});
    assert.deepEqual(Object.keys(near), ["combat_melee_shell","combat_spider_close"]);
    assert.ok(near.combat_spider_close < near.combat_melee_shell);
  }
  else assert.ok(far[key] < audio.targets({...s,combat_enemy1_range:0})[key]);
}
const mixed = audio.targets({...two,combat_enemy2_name:"Grey Wolf"});
assert.ok(mixed.combat_canine && mixed.combat_humanoid_female);
// The grunts behind a fight share the voice of the foe being fought, tagged or not.
for (const [name, tag] of [["Axe Woman","f"],["Giles Stroud","m"],["Everard Marchmont","m"],["Bryn Caldwell","f"],
  ["Road-Cutter"],["Second Robber"],["Sneak Thief"]]) {
  const s = {...base,combat_enemy1_name:name};
  const foe = audio.humanVoices(s).find(a=>a.slot === "enemy1");
  if (tag) assert.equal(foe.tag,tag,name);
  assert.deepEqual(Object.keys(audio.targets(s)).filter(k=>/^combat_humanoid/.test(k)),
    [foe.voice === "human_female" ? "combat_humanoid_female" : "combat_humanoid"],name);
}
// The road robber's voice follows the pronoun the page rolled.
for (const [sub, tag] of [["she","f"],["he","m"]]) {
  assert.equal(tags({...base,combat_enemy1_name:"Robber",te_sub:sub,choice_subscene_stack:[{name:"overworld/travel_events"}]}).robber,tag);
}
// With a man and a woman in reach both are heard, and the chosen foe leads.
for (const [pick, lead, other] of [[1,"combat_humanoid_female","combat_humanoid"],[2,"combat_humanoid","combat_humanoid_female"]]) {
  const beds = audio.targets({...two,combat_player_chosen_target:pick});
  assert.ok(beds[lead] > beds[other] && beds[other] > 0);
}
// One of them alone, down, or out of reach leaves a single voice. Metal armor leaves none.
const one = audio.targets({...two,combat_enemy2_range:1});
assert.ok(one.combat_humanoid_female && !one.combat_humanoid);
assert.ok(!audio.targets({...two,combat_enemy1_hp:0}).combat_humanoid_female);
const plated = audio.targets({...two,combat_enemy2_metal_armor:true});
assert.ok(plated.combat_metal && !plated.combat_humanoid && !plated.combat_humanoid_female);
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
  ["Elk","beast","elk","elk"],["Chest","young_mimic","mimic","mimic"],
  ["Giant Burrower","beast","burrower","monster"],["Lake Jaw","beast","lake_jaw","monster"],
  ["Huge Guard","young_frost_giant","frost_giant","monster"],
  ["The Thing in the Fog","leucrotta","leucrotta","leucrotta"],["Troll","troll","troll","troll"]
]) {
  reset();
  const s = {...base,combat_enemy1_name:name,combat_enemy1_type_id:type,weapon:"longsword"};
  audio.begin(s);
  audio.attack(s,"enemy",1,"player0",true,"",false);
  tick(s);
  assert.equal(heard[0],"attack_"+attack,name);
  for (const key of Object.keys({...audio.targets(s),...audio.targets({...s,combat_enemy1_range:1})})) {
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
// The leucrotta: its kick has its own swing and a blunt impact, but only on its own turn's second move.
const beast = {...base,combat_enemy1_name:"The Thing in the Fog",combat_enemy1_type_id:"leucrotta",
  combat_enemy1_dmg_type:"piercing",combat_active_target:1,combat_enemy_dmg_type:"bludgeoning"};
for (const [extra,roll,expected] of [
  [{combat_enemy_move2_used:true},{},["attack_leucrotta_kick","impact_blunt"]],
  [{combat_enemy_move2_used:true},{reaction:true},["attack_leucrotta","impact_flesh"]],
  [{combat_enemy_move2_used:true,combat_active_target:2},{},["attack_leucrotta","impact_flesh"]],
  [{combat_enemy_move2_used:false},{},["attack_leucrotta","impact_flesh"]]
]) {
  reset();
  audio.attack({...beast,...extra},"enemy",1,"player0",true,"",false,roll);
  tick({...beast,...extra});
  assert.deepEqual(heard,expected);
  used.add(expected[0]);
}
// The troll: dropping isn't dying. It falls with a breath left, stops trading blows, and gets up
// before it hits back. Fire gives it its own end, with no second fall when it was burned on the ground.
const troll = {...base,combat_enemy1_name:"Troll",combat_enemy1_type_id:"troll",combat_enemy1_max_hp:70,
  combat_enemy1_hp:9,weapon:"longsword",combat_active_target:1};
const felled = {...troll,page_id:3,combat_enemy1_hp:1,combat_enemy1_down:true};
function dropTroll() {
  reset();
  audio.begin(troll);
  tick(troll);
  audio.attack(felled,"player",0,"enemy1",true,"",false);
  tick(felled);
}
// Its roar leads the blows, which come in bursts far louder than their average.
assert.ok(audio.targets(troll).combat_melee_flesh && audio.targets(troll).combat_troll > audio.targets(troll).combat_melee_flesh);
assert.deepEqual(Object.keys(audio.targets(felled)),["combat_troll_down"]);
used.add("combat_troll_down");
dropTroll();
assert.deepEqual(heard,["sword_attack","impact_blade","down_troll"]);
tick({...felled,page_id:4});
assert.equal(heard.length,3);
const risen = {...felled,page_id:5,combat_enemy1_hp:10,combat_enemy1_down:false};
audio.attack(risen,"enemy",1,"player0",true,"",false);
heard = [];
tick(risen,1,40);
assert.deepEqual(heard.slice(0,2),["rise_troll","attack_troll"]);
assert.equal(heard.filter(k=>k==="rise_troll").length,1);
heard.forEach(key=>used.add(key));
// Getting up with no blow to follow still sounds, and a refresh of that page stays quiet.
dropTroll();
used.add("down_troll");
heard = [];
tick(risen);
assert.deepEqual(heard,["rise_troll"]);
heard = [];
audio.resume(risen);
audio.attack(risen,"enemy",1,"player0",true,"",false);
tick(risen,1,40);
assert.deepEqual(heard,[]);
for (const [fire,expected] of [[true,["death_troll_fire"]],[false,["death_troll"]]]) {
  dropTroll();
  heard = [];
  const dead = {...felled,page_id:4,combat_enemy1_hp:0,combat_enemy1_down:false};
  if (fire) audio.burn(dead,1);
  tick(dead);
  assert.deepEqual(heard,expected);
  used.add(expected[0]);
}
reset();
audio.begin(troll);
tick(troll);
audio.burn({...troll,page_id:3},1);
tick({...troll,page_id:3,combat_enemy1_hp:0});
assert.deepEqual(heard,["death_troll_fire","body_fall"]);
// Its stolen call is rare, wait for quiet, and stop the moment it falls.
const spoken = () => heard.filter(k=>k==="voice_leucrotta").length;
reset();
tick(beast,1,65);
assert.equal(spoken(),0);
tick(beast,1,2400);
assert.ok(spoken() >= 2 && spoken() <= 4,"spoken "+spoken());
used.add("voice_leucrotta");
assert.deepEqual(Object.keys(window.COMBAT_CLIPS).filter(k=>k.startsWith("voice_")),["voice_leucrotta"]);
reset();
hold = true;
for (let i=0;i<300 && !spoken();i++) tick({...beast,combat_player_hidden:true},1,1);
const words1 = shots.find(el=>/voice_leucrotta/.test(el.file));
assert.ok(words1 && !words1.paused);
tick({...beast,combat_enemy1_hp:0},1,1);
assert.ok(words1.paused);
reset();
tick({...beast,combat_enemy1_name:"Unknown",combat_enemy1_type_id:"monstrosity"},1,600);
assert.equal(spoken(),0);
// No fight loops the sound of moving, and nobody's grunt is heard against creatures alone.
assert.deepEqual(Object.keys(window.COMBAT_CLIPS).filter(k=>/movement|footwork|shamble|steps|skirmish|group/.test(k)),[]);
assert.deepEqual(Object.keys(audio.targets({...beast,equipped_armor_id:"chain_mail"})),["combat_melee_flesh","combat_leucrotta"]);
for (const line of fs.readFileSync(path.join(__dirname,"../Resources & Quest/CREATURE_AUDIO.txt"),"utf8").trim().split(/\r?\n/)) {
  if (line.startsWith("#")) continue;
  const [family,count] = line.toLowerCase().split("|");
  assert.equal(window.COMBAT_CLIPS[family].length,Number(count),family);
  assert.ok(used.has(family),"Unused creature sound "+family);
}
const pair = {...two,combat_enemy1_name:"Grey Wolf",combat_enemy2_name:"Wild Boar",combat_player_chosen_target:2};
assert.deepEqual(Object.keys(audio.targets(pair)),["combat_melee_flesh","combat_boar"]);
assert.deepEqual(Object.keys(audio.targets({...pair,combat_enemy2_hp:0})),["combat_melee_flesh","combat_canine"]);
assert.deepEqual(Object.keys(audio.targets({...base,combat_enemy1_name:"Unknown",combat_enemy1_type_id:"beast"})),["combat_melee_flesh","combat_beast_snarls_growls"]);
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
// The player's main hand and the foe's weapon set the duel, the swing, the hit and the parry.
for (const [weapon, damage, type, foeDamage, bed, swing, parry] of [
  ["longsword","slashing","spell_knight","slashing","combat_duel","sword_attack","sword_parry"],
  ["ash quarterstaff","bludgeoning","spell_knight","slashing","combat_duel_haft","attack_haft","haft_parry"],
  ["greataxe","slashing","spell_knight","slashing","combat_duel_heavy","attack_heavy","heavy_parry"],
  ["greatsword","slashing","swordsman","slashing","combat_duel","attack_heavy","sword_parry"],
  ["handaxe","slashing","knifeman","piercing","combat_duel","attack_whoosh","sword_parry"],
  ["longsword","slashing","spearman","piercing","combat_duel_haft","sword_attack","haft_parry"],
  ["spear","piercing","hedge_mage","bludgeoning","combat_duel_wood","attack_haft","wood_parry"],
  ["halberd","slashing","guard","bludgeoning","combat_duel_haft","attack_heavy","haft_parry"],
  ["mace","bludgeoning","axeman","slashing","combat_duel_heavy","attack_heavy","heavy_parry"],
  ["shortbow","piercing","swordsman","slashing",undefined,"attack_bow",undefined],
  ["unarmed","bludgeoning","swordsman","slashing","combat_unarmed","attack_whoosh",undefined]
]) {
  const s = {...base,combat_enemy1_name:"Rolf",combat_enemy1_type_id:type,combat_enemy1_dmg_type:foeDamage,
    combat_enemy1_metal_armor:true,weapon,weapon_damage_type:damage,
    weapon_type:weapon === "shortbow" ? "ranged" : "melee"};
  assert.deepEqual(Object.keys(audio.targets(s)).filter(key=>/duel|unarmed/.test(key)),bed ? [bed] : [],weapon+" "+type);
  reset();
  audio.attack(s,"player",0,"enemy1",true,"",false);
  tick(s);
  const landed = weapon === "unarmed" ? "impact_punch" : damage === "bludgeoning" ? "impact_armor_blunt" : "impact_armor";
  assert.deepEqual(heard,[swing,landed],weapon);
  reset();
  audio.attack(s,"enemy",1,"player0",false,"",false,{dc:17,total:16});
  tick(s);
  assert.equal(heard[1],parry,weapon+" "+heard);
}
// On bare skin or hide a blade slices. Spears, blunt weapons and claws thud.
for (const [weapon, damage, wound] of [
  ["longsword","slashing","impact_blade"],["dagger","piercing","impact_blade"],["greataxe","slashing","impact_blade"],
  ["halberd","slashing","impact_blade"],["spear","piercing","impact_flesh"],["mace","bludgeoning","impact_blunt"]
]) {
  const s = {...base,combat_enemy1_name:"Grey Wolf",combat_enemy1_dmg_type:"slashing",weapon,weapon_damage_type:damage,weapon_type:"melee"};
  reset();
  audio.attack(s,"player",0,"enemy1",true,"",false);
  tick(s);
  assert.equal(heard[1],wound,weapon);
  reset();
  audio.attack(s,"player",0,"enemy1",true,"",true);
  tick(s);
  assert.deepEqual(heard.slice(1,3),wound === "impact_blade" ? ["impact_heavy","impact_blade"] : ["impact_heavy"],weapon+" crit");
  reset();
  audio.attack(s,"enemy",1,"player0",true,"",false);
  tick(s);
  assert.equal(heard[1],"impact_flesh","claws");
}
// A foe with no known blunt weapon may be swinging fists, so nothing rings.
assert.equal(audio.targets({...base,combat_enemy1_name:"Drunk Drover",combat_enemy1_dmg_type:"bludgeoning",weapon:"longsword"}).combat_duel,undefined);
// Blows are traded with a creature in reach, by what your weapon meets, and stay louder than its own noises.
const blade = {weapon:"longsword",weapon_damage_type:"slashing"}, staff = {weapon:"ash quarterstaff",weapon_damage_type:"bludgeoning"};
for (const [name, held, bed] of [
  ["Zombie",blade,"combat_melee_flesh"],["Zombie",staff,"combat_melee_flesh_blunt"],["Lacedon",blade,"combat_melee_flesh"],
  ["Grey Wolf",blade,"combat_melee_flesh"],["Grey Wolf",staff,"combat_melee_flesh_blunt"],["Troll",blade,"combat_melee_flesh"],["Troll",staff,"combat_melee_troll_blunt"],
  ["Giant Spider",blade,"combat_melee_shell"],["Giant Centipede",staff,"combat_melee_shell"],["Giant Burrower",blade,"combat_melee_shell"],
  ["Skeleton Warrior",blade,"combat_duel"],["Draugr",staff,"combat_duel_haft"],
  ["Wight",{weapon:"mace",weapon_damage_type:"bludgeoning"},"combat_duel_heavy"],
  ["Young Frost Giant",blade,"combat_duel_heavy"],["Twig Blight",blade,"combat_melee_wood"],
  ["Young Mimic",blade,"combat_melee_wood"],["Young Mimic",staff,"combat_duel_wood"],
  ["Young Mimic",{weapon:"mace",weapon_damage_type:"bludgeoning"},"combat_melee_wood_blunt"],
  ["Young Mimic",{weapon:"spear",weapon_damage_type:"piercing"},"combat_melee_wood"],
  ["Young Mimic",{weapon:"unarmed",weapon_damage_type:"bludgeoning"},"combat_unarmed"],
  ["Zombie",{weapon:"unarmed",weapon_damage_type:"bludgeoning"},"combat_unarmed"]
]) {
  const s = {...base,...held,combat_enemy1_name:name}, near = audio.targets(s);
  const loud = Object.keys(near).filter(key=>/melee|duel|unarmed/.test(key));
  assert.deepEqual(loud,[bed],name+" "+held.weapon);
  for (const key in near) if (key !== bed && key !== "combat_troll") assert.ok(near[key] < near[bed],name+" "+key);
  assert.ok(!Object.keys(audio.targets({...s,combat_enemy1_range:1})).some(key=>/melee|duel|unarmed/.test(key)),name);
}
// With a bow in hand, only a companion in reach trades blows.
const archer = {...base,weapon:"shortbow",weapon_type:"ranged",weapon_damage_type:"piercing",combat_enemy1_name:"Zombie"};
assert.deepEqual(Object.keys(audio.targets(archer)),["combat_zombie"]);
const helped = {...archer,combat_ally_count:1,combat_ally1_name:"Rook",combat_ally1_hp:10,combat_ally1_max_hp:10,
  combat_ally1_range:0,combat_ally1_type_id:"swordsman",combat_ally1_dmg_type:"slashing"};
assert.ok(audio.targets(helped).combat_melee_flesh);
assert.ok(!audio.targets({...helped,combat_ally1_range:1}).combat_melee_flesh);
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
assert.deepEqual(Object.keys(audio.targets(giant)),["combat_melee_shell","combat_burrower_close"]);
assert.deepEqual(Object.keys(audio.targets({...giant,combat_enemy1_name:"Giant Centipede"})),["combat_melee_shell","combat_centipede_close"]);
assert.ok(audio.targets({...giant,combat_enemy1_name:"Draugr"}).combat_draugr);
assert.deepEqual(Object.keys(audio.targets({...giant,combat_enemy1_range:1})),["combat_burrower"]);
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
assert.deepEqual(heard.slice(-5),["sword_attack","impact_heavy","impact_blade","death_human_female","body_fall"]);
assert.equal(shots.filter(el=>el.paused).length,5);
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
  command_flee_provokes_oa:["magic_arcane","attack_haft"],
  bm_riposte_counters_a_miss:["sword_attack","impact_blade"],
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
  if (name === "giant_spider_bite_venom") assert.deepEqual(audio.debug().loops.sort(),["combat_melee_shell","combat_spider_close"]);
  console.log(name, heard.join(", "));
}
// Troll fights with the sounds running on every page, as a player hears them.
// A companion may cry out too, by chance, so human voices are left out.
const trollSounds = list => list.filter(k=>/^(down|rise|death|pain)_(?!human)/.test(k));
for (const [name,expected] of Object.entries({
  troll_gets_back_up:["down_troll","rise_troll"],
  troll_ally_blow_gets_up:["down_troll","rise_troll"],
  troll_torch_finishes:["down_troll","death_troll_fire"],
  troll_fire_finishes:["death_troll_fire"],
  troll_crit_finishes:["death_troll"]
})) {
  reset();
  const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,"play_scripts/combat",name+".json")));
  const result = play({...fixture, refresh:false, refreshText:false, onMenu:s=>tick(s,1,40)});
  assert.deepEqual(result.errors, []);
  tick(result.s,1,40);
  console.log(name, heard.join(", "));
  assert.deepEqual(trollSounds(heard),expected,name+": "+heard);
}
