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
const seen = [], styles = [], saved = {};
const ctx = new Proxy({
  createLinearGradient() { return {addColorStop(){}}; },
  translate(x,y) { assert.ok(Number.isFinite(x+y)); },
  stroke() { paints++; }
}, {get:(o,k) => o[k] || (()=>{})});
const canvas = {style:{}, setAttribute(){}, getContext:()=>ctx, remove(){removed=true;}};
const stage = {querySelector(selector) {
  if (selector === ".stageLane") return {getBoundingClientRect:()=>({left:0,right:600,width:600,top:0,height:100})};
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
  styles
};
env.window=env;
const source = fs.readFileSync(path.join(__dirname,"../web/mygame/combat-vfx.js"),"utf8");
// Observe styles without publishing a production debug API.
vm.runInNewContext(source.replace("draw(c,e,a,b,now);","styles.push(e.type); draw(c,e,a,b,now);"),env);
const fx=window.CombatVFX=env.CombatVFX;
function advance(ms) {
  now+=ms;
  const run=callback;
  callback=null;
  if (run) run(now);
}
const wolves=play({scene:"combat",label:"fight_wolf_pair",preset:"Vanguard Line Fighter",
  seed:1,steps:[{pick:"End your turn"}],stats:{hp_current:50,hp_max:50}});
assert.deepEqual(wolves.errors,[]);
advance(10);
advance(300);
assert.deepEqual(new Set(seen),new Set(["enemy:1","player:0","enemy:2"]));
assert.ok(styles.every(k=>k==="fangs"));
assert.ok(paints>0);
advance(1000);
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
assert.ok(!callback);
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
console.log("Combat VFX passed: muted Wolf Pair, melee, ranged, thrown, replay, misses, spells and effect settings.");
