// node tools/test_combat_vfx.js
// Real attack hooks, synthetic stage geometry and a controllable animation clock.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {play} = require("./scripted_play");
require("../web/mygame/combat-audio");
const audio = window.CombatAudio;
let now = 0, callback, paints = 0, removed = false;
const seen = [], styles = [], queued = [], saved = {};
const ctx = new Proxy({
  measureText(text) {return {width:text.length*6};},
  fillText(text) {badges.push(text);},
  createLinearGradient() { return {addColorStop(){}}; },
  translate(x,y) { assert.ok(Number.isFinite(x+y)); },
  stroke() { paints++; }
}, {get:(o,k) => o[k] || (()=>{})});
const canvas = {style:{}, setAttribute(){}, getContext:()=>ctx, remove(){removed=true;}};
const stage = {querySelector(selector) {
  if (selector === ".stageLane") return {getBoundingClientRect:()=>({left:0,right:600,width:600,top:0,height:100})};
  if (!selector.includes(".stageMedal")) return {classList:{add(){}}};
  const key = selector.match(/data-link="(.*?)"/)[1];
  seen.push(key);
  return {getBoundingClientRect:()=>({left:key==="player:0"?90:490,top:40,width:28,height:28}),
    closest:()=>({getBoundingClientRect:()=>({top:0,bottom:100})})};
}};
const env = {
  performance:{now:()=>now}, Path2D:class {}, Event:class {},
  document:{documentElement:{dataset:{}},addEventListener(){},dispatchEvent(){},
    createElement:()=>canvas,body:{appendChild(){}},getElementById:id=>id==="battleStage"?stage:null},
  localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},
  requestAnimationFrame(fn){ callback=fn; return 1; },cancelAnimationFrame(){ callback=null; },
  styles, queued
};
env.window=env;
const source = fs.readFileSync(path.join(__dirname,"../web/mygame/combat-vfx.js"),"utf8");
// Observe styles without publishing a production debug API.
vm.runInNewContext(source
  .replace("draw(c,e,a,b,now);","styles.push(e.type); draw(c,e,a,b,now);")
  .replace("strikes.push({source,target,start,end,hit,blocked,index",
    "queued.push({id,source,target,hit,blocked,index,color:spec[1]}); strikes.push({source,target,start,end,hit,blocked,index"),env);
const fx=window.CombatVFX=env.CombatVFX;
function advance(ms) {
  now+=ms;
  const run=callback;
  callback=null;
  if (run) run(now);
}
const badges=[];
const wolves=play({scene:"combat",label:"fight_wolf_pair",preset:"Vanguard Line Fighter",
  seed:1,steps:[{pick:"End your turn"}],stats:{hp_current:50,hp_max:50}});
assert.deepEqual(wolves.errors,[]);
advance(10);
advance(300);
assert.deepEqual(new Set(seen),new Set(["enemy:1","player:0","enemy:2"]));
assert.ok(styles.every(k=>k==="fangs"));
assert.ok(paints>0);
advance(2100);
assert.ok(removed && !callback);
let page=200;
const base={combat_engaged:true,combat_enemy_count:1,combat_enemy1_hp:12,combat_enemy1_max_hp:12,
  combat_enemy1_name:"Archer",combat_enemy1_type_id:"archer",combat_enemy1_weapon_type:"ranged",
  hp_current:30,hp_max:30};
for(const [weapon,expected] of Object.entries({longsword:"slash",handaxe:"cleave",warhammer:"smash",
  unarmed:"punch",dagger:"stab",spear:"thrust",shortbow:"arrow",light_crossbow:"bolt",
  sling:"stone",throw_handaxe:"handaxe",throw_light_hammer:"hammer",throw_dagger:"knife",throw_javelin:"javelin"})){
  const ranged=/bow|sling|throw/.test(weapon);
  const s={...base,page_id:page++,weapon,weapon_type:ranged?"ranged":"melee",
    combat_throw_on:weapon.startsWith("throw"),combat_throw_id:weapon.slice(6)};
  styles.length=0;
  for(let i=0;i<2;i++) audio.attack(s,"player",0,"enemy1",true,"",false);
  assert.equal(fx.contact("enemy:1"),ranged?300:150);
  advance(110);
  assert.deepEqual(styles,[expected]);
  advance(200); advance(500);
  assert.equal(callback,null);
  audio.resume(s);
  audio.attack(s,"player",0,"enemy1",true,"",false);
  assert.equal(callback,null);
}
const shoot=(spell="",hit=true)=>audio.attack({...base,page_id:page++},"enemy",1,"player0",hit,spell,false);
shoot("fire_bolt");
advance(100);
assert.equal(styles.at(-1),"ember");
advance(700);
shoot("",false);
assert.equal(fx.contact("player:0"),0);
advance(150);
assert.equal(styles.at(-1),"arrow");
fx.setMode("off");
assert.ok(!callback);
shoot();
assert.ok(!callback);
fx.setMode("reduced");
shoot();
advance(50);
assert.equal(fx.contact("player:0"),0);
assert.equal(saved.amp_combat_vfx_v1,"reduced");
fx.clear();
assert.ok(!callback);
fx.setMode("full");
function notice(run,expected) {
  fx.clear();
  badges.length=0;
  run();
  advance(1000);
  assert.ok(badges.some(b=>b.includes(expected)), expected+" missing from "+badges);
}
for (const [extra,roll,label] of [
  [{shield_equipped:true,shield_ac:2},{dc:17,total:15},"BLOCKED"],
  [{shield_equipped:true,shield_ac:2},{dc:17,total:15,nat1:true},"MISS"],
  [{dodge_active:true},{dc:17,total:14},"DODGED"],
  [{dodge_active:true},{dc:17,total:8},"MISS"],
  [{shield_active:true},{dc:17,total:15},"SHIELD"],
  [{},{mirror:"a duplicate takes it"},"MIRROR IMAGE"]
]) notice(()=>audio.attack({...base,...extra,page_id:page++},"enemy",1,"player0",false,"",false,roll),label);
fx.clear();
const packet={...base,page_id:page++};
fx.defense(packet,"combat_enemy_",1,false,true,true,"cold");
assert.ok(!callback,"cancelling defenses should show no modifier");
fx.resume(packet);
fx.result(packet,"combat_enemy1_","saved");
assert.ok(!callback,"restored page replayed a save");
for (const [name,label] of Object.entries({
  defense_ally_archer_vs_nonmagic_immune:"IMMUNE",
  defense_ally_archer_vs_nonmagic_resist:"RESISTED",
  crit_enemy_nat20_on_player:"CRITICAL",
  crit_ally_nat20:"CRITICAL",
  weapon_defense_hex_packet_necrotic_immune:"NECROTIC · IMMUNE",
  wet_player_double_cold:"COLD · VULNERABLE",
  enemy_conc_damage_ends_fear:"CONCENTRATION LOST",
  enemy_conc_damage_save_holds:"SAVED",
  npc_spell_magic_missile_shield_blocks:"SHIELD",
  npc_react_shield_turns_hit:"SHIELD"
})) {
  audio.resume({page_id:-1});
  const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,"play_scripts/combat",name+".json")));
  notice(()=>{
    const r=play({...fixture,refresh:false,refreshText:false});
    assert.deepEqual(r.errors,[],name);
  },label);
}
// Inspect the actual queued shots before the simulated animation clock advances.
const cast={...base,page_id:page++};
queued.length=0;
fx.setMode("off");
fx.spell(cast,"fire_bolt","player0","enemy1");
assert.equal(queued.length,0);
fx.setMode("reduced");
fx.spell(cast,"fire_bolt","player0","enemy1");
fx.spell(cast,"fire_bolt","player0","enemy1");
assert.equal(queued.length,1);
assert.equal(fx.contact("enemy:1"),0);
audio.resume(cast);
fx.spell(cast,"witch_bolt","player0","enemy1");
audio.projectile(cast,"player0","magic_missile","enemy1",true,5);
assert.equal(queued.length,1);
fx.setMode("full");
for (const [name,id,targets] of [
  ["magic_missile_upcast_3rd_level","magic_missile","11111"],
  ["magic_missile_split_kill_finishing_lines","magic_missile","1122"],
  ["scroll_magic_missile_cancel","magic_missile",""],
  ["scorching_ray_stacked_rays_target_down","scorching_ray","1"],
  ["scorching_ray_wizard_split_rays","scorching_ray","13"],
  ["scorching_ray_upcast_3rd_level_warlock","scorching_ray","122"],
  ["eldritch_blast_level5_split_beams","eldritch_blast","12"],
  ["fireball_burst_at_spot","fireball","12"],
  ["npc_spell_magic_missile_shield_blocks","magic_missile","000"],
  ["npc_spell_ally_eldritch_blast","eldritch_blast","A"],
  ["burning_hands_catches_ally","burning_hands","1A"],
  ["ally_caster_shatter_area","shatter","21"],
  ["booming_blade_trigger","booming_blade","1"],
  ["ray_of_enfeeblement_weakens_blows","ray_of_enfeeblement","1"],
  ["cure_wounds_spell_cast","cure_wounds","0"],
  ["healing_word_upcast_2nd_level","healing_word","0"],
  ["npc_heal_healing_word_self","healing_word","1"],
  ["false_life_base_control","false_life","0"],
  ["blade_ward_cast_action","blade_ward","0"],
  ["absorb_elements_test","absorb_elements","0"],
  ["npc_react_shield_turns_hit","shield","1"],
  ["blur_scroll_read","blur","0"],
  ["mirror_image_scroll_read","mirror_image","0"],
  ["misty_step_scroll_read","misty_step","0"],
  ["invisibility_scroll_read","invisibility","0"],
  ["potion_give_ally_heal","potion","A"],
  ["extra_attack_action_surge_after_one_swing","action_surge","0"],
  ["rage_mage_poison_not_halved","rage","0"],
  ["crit_weapon_hunters_mark_doubles","hunters_mark","1"],
  ["web_fire_burns_patch","web","1"],
  ["giant_spider_web_restrains","web_launch","0"],
  ["scroll_mage_armor_in_fight","mage_armor","0"],
  ["ai_warded_agathys_melee_turns_foe","agathys","0"],
  ["grease_spell_cast","grease","1"],
  ["npc_spell_grease_prone_player","grease","0"],
  ["ally_caster_grease","grease","1"],
  ["tactical_shift_free_step","second_wind","0"],
  ["valor_ally_inspiration_ac","bardic_inspiration","A"],
  // Condition spells (2026-12-19): the player's casts and NPCs' both settle on the target.
  ["hold_person_fails_dexterity_save","hold_person","1"],
  ["blindness_bard_casts","blindness","1"],
  ["faerie_fire_outlines_spot","faerie_fire","12"],
  ["hideous_laughter_turn_lost","hideous_laughter","1"],
  ["sleep_drowsy_then_asleep","sleep","12"],
  ["bane_upcast_2nd_level","bane","1234"],
  ["npc_spell_sleep_at_player","sleep","0"],
  ["npc_spell_faerie_fire_at_player","faerie_fire","0"],
  ["npc_spell_hideous_laughter_at_ally","hideous_laughter","A"],
  ["npc_spell_ray_of_enfeeblement_at_player","ray_of_enfeeblement","0"],
  ["ally_caster_sleep_spot","sleep","12"],
  ["ally_caster_faerie_fire_spot","faerie_fire","12"],
  ["ally_caster_hold_person","hold_person","1"],
  ["npc_spell_chromatic_orb_at_player","chromatic_orb","0"],
  ["ally_caster_chromatic_orb_vulnerable","chromatic_orb","1"],
  // Ally healing (2026-12-19): from the ally to the player, to another ally, and to itself.
  ["ally_heal_player_healing_word","healing_word","0"],
  ["ally_heal_other_ally","healing_word","2"],
  ["ally_heal_cure_wounds_takes_turn","cure_wounds","0"],
  // Witch Bolt from NPCs (2026-12-19): the cast, then a zap down the arc on each later turn.
  ["npc_spell_witch_bolt_at_player","witch_bolt","000"],
  ["ally_caster_witch_bolt","witch_bolt","111"],
  // Cloud of Daggers from NPCs (2026-12-19): a strike on each cut, the cast and every turn that ends or steps in the blades.
  ["npc_spell_cloud_of_daggers_at_player","cloud_of_daggers","00101"],
  ["npc_spell_cloud_of_daggers_moves","cloud_of_daggers","01"],
  ["ally_caster_cloud_of_daggers","cloud_of_daggers","1"]
]) {
  audio.resume({page_id:-1});
  queued.length=0;
  const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,"play_scripts/combat",name+".json")));
  const r=play({...fixture,refresh:false,refreshText:false});
  assert.deepEqual(r.errors,[],name);
  const hits=queued.filter(e=>e.id===id);
  assert.equal(hits.map(e=>e.target==="ally:1"?"A":e.target.split(":")[1]).join(""),targets,name);
  // An NPC's orb takes the element it chose (cold at the player, fire at the fire-vulnerable blight), not the player's last pick.
  if(name==="npc_spell_chromatic_orb_at_player") assert.ok(hits.every(e=>e.color==="#89e7ff"&&e.source==="enemy:1"),name);
  if(name==="ally_caster_chromatic_orb_vulnerable") assert.ok(hits.every(e=>e.color==="#ff7938"&&e.source==="ally:1"),name);
  if(name.startsWith("npc_spell_")&&id!=="chromatic_orb") assert.ok(hits.every(e=>e.source==="enemy:1"),name);
  if(name.startsWith("ally_heal_")) assert.ok(hits.every(e=>e.source==="ally:1"),name);
  if(name.includes("shield_blocks")) assert.ok(hits.every(e=>e.blocked&&!e.hit));
  if(name.includes("upcast_3rd_level_warlock")) assert.deepEqual(hits.map(e=>e.hit),[true,false,true]);
  if(name==="ally_caster_shatter_area") assert.ok(hits.every(e=>e.source==="ally:1"));
  for(let i=0;i<16;i++) advance(80);
}
console.log("Combat VFX passed: weapons, defenses, replay, settings, targeted spells, volleys, area spells, heals, wards and class features.");
