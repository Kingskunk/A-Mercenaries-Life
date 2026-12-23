"use strict";
const path = require("path");
const GAME = path.join(__dirname, "..", "web", "mygame");

const noop = () => {};
const store = {};
global.window = global;
global.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
global.document = { body: null, addEventListener: noop, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
global.MutationObserver = function () { this.observe = noop; this.disconnect = noop; };
global.addEventListener = noop;
require(path.join(__dirname, "rp_knowledge_load.js"))(GAME);
require(path.join(__dirname, "rp_schedules_load.js"))(GAME);
require(path.join(GAME, "rp-data.js"));
require(path.join(__dirname, "rp_characters_load.js"))(GAME);
require(path.join(GAME, "rp.js"));
const RP = global.RPEngine;


const assert = require("node:assert/strict");
const fs = require("fs");
global.document.readyState = "loading";
for (const name of ["ambience-data", "scenery-data", "scenery", "ambience", "rp-audio"]) require(path.join(GAME, name + ".js"));
const files = AMBIENCE_FILES.filter(name => name.startsWith("rp_"));
assert.equal(files.length, 68);
for (const name of files) assert.equal(fs.readFileSync(path.join(GAME,"../../ambience",name+".ogg")).toString("ascii",0,4),"OggS");
const parse = tags => RP.parseSceneReadyResponse("Test. " + tags.split(" ").map(t => "**["+t+"]**").join(" "));
const all = parse("BREATHING_SOFT BREATHING_HEAVY BREATHING_OFF FEMALE_MOANS_ON FEMALE_MOANS_SOFT FEMALE_MOANS_INTENSE FEMALE_MOANS_MUFFLED FEMALE_MOANS_OFF MALE_MOANS_ON MALE_MOANS_SOFT MALE_MOANS_INTENSE MALE_MOANS_MUFFLED MALE_MOANS_OFF KISSING_ON KISSING_OFF BED_CREAK_SLOW BED_CREAK_FAST BED_CREAK_OFF SFX_KISS SFX_GASP BED_SQUEAK_SLOW BED_SQUEAK_FAST BED_SQUEAK_OFF PACE_SLOWER PACE_NORMAL PACE_FASTER BODY_SLAP_SLOW BODY_SLAP_FAST BODY_SLAP_OFF ACT_COMPLETE");
assert.equal(all.cues.length,29);
assert.equal(all.text,"Test.");
assert(all.actComplete);
assert(!files.some(n=>n.startsWith("rp_oral_")));
const retired = parse("MOANS_ON MOANS_INTENSE ORAL_FAST ORAL_OFF");
assert.deepEqual(retired.cues,[]);
assert.equal(retired.text,"Test.");
assert.deepEqual(parse("FEMALE_MOANS_ON MALE_MOANS_OFF").cues,[["female_moans","soft"],["male_moans","off"]]);
const played = [];
global.Audio = class {
  constructor(src) {this.src=src;}
  play() {played.push(this.src);return Promise.resolve();}
  pause() {}
};
const mix = () => Object.keys(RPAudio.mix());
for (const voiceGender of ["male","female"]) for (const gender of ["man","woman"]) {
  global.stats = {gender, ambience_intimacy:true, rp_active_scene:"lyra_loft", ambience_force_kind:"village_room"};
  const cfg = {voiceGender,bedFrame:true};
  const run = (saved,tags,both=true) => RPAudio.apply(saved,tags ? parse(tags).cues : [],cfg,stats,both);
  const state = run(false,"BREATHING_SOFT FEMALE_MOANS_INTENSE MALE_MOANS_INTENSE KISSING_ON BED_CREAK_FAST SFX_GASP SFX_KISS");
  const names = mix();
  assert.equal(names.length,6);
  for (const name of names) assert(Ambience.targets()[name]>0,name);
  RPAudio.tick("ambience/",.5);
  assert(played.at(-2).includes("gasp_"+voiceGender));
  assert(played.at(-1).includes("rp_kiss_"));
  RPAudio.stop();
  run(JSON.parse(JSON.stringify(state)),"");
  assert.deepEqual(mix(),names);
  run(state,"",false);
  assert.equal(mix().length,4);
  assert(mix().some(n => n.includes("moans_intense_"+voiceGender)));
  run(state,"BREATHING_OFF FEMALE_MOANS_OFF MALE_MOANS_OFF KISSING_OFF BED_CREAK_OFF");
  assert.equal(mix().length,0);
  const extra = run(state,"BED_CREAK_OFF BED_SQUEAK_SLOW KISSING_OFF PACE_SLOWER");
  assert.equal(extra.loops.kissing,undefined);
  assert.equal(extra.pace,-1);
  const active = mix();
  for (const name of active) {
    assert(Ambience.targets()[name]>0,name);
    assert.equal(RPAudio.mix()[name].rate,/^rp_bed/.test(name) ? .9 : 1);
  }
  const restored = run(JSON.parse(JSON.stringify(extra)),"");
  assert.deepEqual(mix(),active);
  assert.equal(restored.pace,-1);
  assert.equal(run(extra,"PACE_SLOWER PACE_SLOWER PACE_SLOWER").pace,-3);
  assert.equal(run(extra,"PACE_NORMAL").pace,0);
  assert.equal(run(extra,"BED_SQUEAK_OFF").pace,0);
  const legacy = run({loops:{moans:"muffled",oral:"slow"},takes:{oral_slow_npc:1}},"");
  assert.equal(mix().length,2);
  assert(!legacy.loops.oral && !legacy.loops.moans && !legacy.takes.oral_slow_npc);
  const independent = run(false,"FEMALE_MOANS_ON MALE_MOANS_MUFFLED");
  assert.equal(mix().length,2);
  const female = mix().filter(n=>n.includes("moans_soft_female_"));
  const male = mix().filter(n=>n.includes("moans_muffled_male_"));
  assert.equal(female.length,Number(voiceGender==="female")+Number(gender==="woman"));
  assert.equal(male.length,2-female.length);
  run(independent,"MALE_MOANS_OFF");
  assert.deepEqual(mix(),female);
  run(independent,"FEMALE_MOANS_OFF");
  assert.deepEqual(mix(),male);
  run(independent,"",false);
  assert.equal(mix().length,1);
  assert(mix()[0].includes("_"+voiceGender+"_"));
  cfg.bedFrame=false;
  const contact = run(false,"BODY_SLAP_SLOW BED_CREAK_FAST PACE_SLOWER");
  assert.equal(mix().length,1);
  assert.match(mix()[0],/^rp_body_slap_slow_[123]$/);
  assert.equal(RPAudio.mix()[mix()[0]].rate,.9);
  const fast = run(JSON.parse(JSON.stringify(contact)),"BODY_SLAP_FAST BREATHING_SOFT PACE_NORMAL");
  assert(mix().some(n => /^rp_body_slap_fast_[123]$/.test(n) && Ambience.targets()[n]>0));
  const quiet = run(fast,"BODY_SLAP_OFF");
  assert.deepEqual(quiet.loops,{breathing:"soft"});
  assert(mix().every(n => n.startsWith("rp_breathing_")));
  run(true,"BED_CREAK_FAST BED_SQUEAK_FAST");
  assert.equal(mix().length,2);
  assert(mix().every(n => n.includes("moans_soft")));
  RPAudio.stop();
}
for (const [key,cfg] of Object.entries(RP_DATA)) if (!cfg.kind || cfg.kind==="intimate") {
  assert(cfg.voiceGender,key);
  assert.equal(cfg.bedFrame,!["hanna_windmill","fluralainn_grove"].includes(key),key);
}
stats.rp_active_scene="none";
assert.equal(Ambience.targets().female_moans,.18);
console.log("RP audio checks passed");
