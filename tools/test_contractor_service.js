#!/usr/bin/env node
// Run the game scenes and their refresh replays. Each case starts a new campaign.
"use strict";
const fs = require("fs");
const assert=require("node:assert/strict"),path=require("node:path"),dir=path.join(__dirname,"play_scripts");
const files=fs.readdirSync(dir,{recursive:true}).filter(f=>f.endsWith(".json"));
function fixture(name){let f=files.find(f=>path.basename(f)===name+".json");assert.ok(f,name);return JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"))}
const {play}=require("./scripted_play.js");

let cases=0, checks=0, failures=0;
function run(test, expected, incident, verify) {
  const t = typeof test === 'string' ? fixture(test) : test;
  cases++;
  try {
    const o=play({...t,refresh:true});
    assert.deepEqual(o.errors,[]);
    assert.deepEqual(o.expectFails,[]);
    assert.deepEqual(o.refreshDiffs,[]);
    checks+=o.refreshChecks;
    const records=JSON.parse(o.s.hall_service);
    const counts=Object.fromEntries(Object.entries(records).map(([id,r])=>[id,r.counts]));
    if (expected !== undefined) {
      const [id,kind]=(expected||"").split(".");
      assert.deepEqual(counts, expected ? {[id]:{[kind]:1}} : {});
      if (expected) {
        const delta=kind==="courier" && Number(t.stats["cr_credit_"+id]||0)<4 ? 0 : 1;
        assert.equal(records[id].credits,delta);
        assert.equal(Number(o.s["hall_jobs_"+id]),Number(t.stats["hall_jobs_"+id]||0)+delta);
      }
    }
    if (incident !== undefined) assert.deepEqual(JSON.parse(o.s.hall_incidents), incident);
    if (verify) verify(o);
    return o.s;
  } catch(e) {
    failures++;
    console.error(typeof test==="string"?test:t.label,expected,e.message.slice(0,450));
  }
}
function group(expected,names){
  for(const name of names.split(" "))run(name,expected);
}
group("scales.singing_tunnel","redvein_singing_tunnel_blackmail_widows redvein_singing_tunnel_expose_mara");
group("scales.the_weight_of_the_road","heroic_weight_road_full_account");
group("scales.burnt_smithy","ashrun_forge_notice_returned");
group("scales.overdue_peddler","peddler_news_pouch_return_all");
group("gault.one_door_too_many","hartwell_one_door_ordinary hartwell_one_door_restitution hartwell_one_door_silence");
group("gault.bolted_mare","broadmead_mare_beat5_brawled broadmead_mare_beat5_law_ride broadmead_mare_beat5_paid_lead broadmead_mare_beat5_recovered broadmead_mare_beat5_settled");
group("gault.bell_in_the_beans","fallowmere_bell_relieved");
group("gault.sour_casks","sour_casks_bribed sour_casks_quiet_leverage sour_casks_turned_in");
group("gault.wolves_of_langston_chapter_6","wolves_langston_ch6_pay_insignia");
group(null,"wolves_langston_ch6_pay_no_insignia ashrun_forge_bribed broadmead_mare_beat5_lost sour_casks_bribed_caught sour_casks_escaped fallowmere_bell_consecrated fallowmere_bell_slain");

// All existing board and jail payout fixtures, including a refusal at the wrong jail.
let payouts=0;
for (const f of files.filter(f=>/bounty.*hand_in|bounty_jail/.test(f))) {
  const name=path.basename(f,".json"), s=fixture(name).stats;
  const kind=s.bty1_beast?"beast":s.bty1_alive?"live":"dead";
  run(name,name.includes("other_region")?null:s.bty1_gov+"."+kind);
  payouts++;
}
assert.ok(payouts>=24);
run("bounty_night_bribe_take",null,{scales:{bounty_bribe:1}});
run("bounty_night_bribe_refuse",null,{});
run("bounty_night_mates_give",null,{scales:{released:1}});
run("bounty_prisoner_camp_escaped",null,{scales:{escaped:1}});
run("bounty_night_ropes_escaped",null,{scales:{escaped:1}});
run("radiant_writ_bribe",null,{gault:{writ_bribe:1}});
run("radiant_writ_turnin","gault.writ");
run("radiant_stray_turnin","gault.stray");
run("radiant_supply_deliver","gault.supply");
run("radiant_road_job_turnin","scales.survey");
const hazard=fixture("radiant_road_job_turnin");
hazard.stats.rds_kind="bounty";
hazard.expect.text=["Paid: 1 Silver Mark, 1 Copper Bit."];
run(hazard,"scales.hazard");
for (const id of ["gault","scales"]) run("courier_deliver_credits_"+id,id+".courier");
const first=fixture("courier_deliver_credits_scales");
Object.assign(first.stats,{hall_scales_registered:false,cr_credit_scales:0,hall_jobs_scales:0});
run(first,"scales.courier",{},o=>assert.equal(Insignia.serviceCount(o.s,"scales","courier"),1));

function radiant(kind,label,extra={}) {
  return {scene:"port_valen/radiant/hall_"+kind,label,gosub:true,stats:{
    has_hall_insignia:true,hall_gault_registered:true,hall_scales_registered:true,campaign_day:13,...extra}};
}
for(const [k,key] of [["watch","watch"],["pests","pest"],["perform","perf"],["haul","haul"]]){
  for(const origin of ["watch","haul"].includes(k)?["pv"]:["pv","lg"]){
    const id=origin==="pv"?"scales":"gault", p="rj_"+key+"_";
    run(radiant(k,"rj_"+key+"_pay",{[p+"stage"]:"active",[p+"origin"]:origin,[p+"gov"]:id}),id+"."+k);
  }
}
for (const [from,to,gov] of [["lg","tm","gault"],["tm","lg","scales"]]){
  const escort=radiant("escort","es_pay",{rj_escort_stage:"active",rj_escort_from:from,rj_escort_to:to,rj_escort_until:13,es_start:from,rj_escort_pos:"head",rj_escort_gov:gov,rj_escort_cur:3,rj_escort_road:true});
  run(escort,gov+".escort");
}
const cart=radiant("road","rd_cart",{rds_stage:"active",rds_fee:25,rds_kind:"cart",rds_gov:"gault",rds_subtype:"axle"});
cart.steps=[{pick:"Cut a stout"}];
run(cart,"gault.cart");

run("level_count_insignia_ranks",null,{},o=>assert.equal(Number(o.s.quests_finished),2));
const expired={campaign_day:15};
for(const key of ["rj_haul","rj_watch","rj_pest","rj_perf","rj_escort","crs1","crs2","crs3","rds","sus","sts","wrs"]){
  expired[key+"_until"]=14;
  if(key.startsWith("crs")) expired[key+"_on"]=true;
  else expired[key+"_stage"]="active";
}
run({scene:"port_valen/radiant/radiant_hub",label:"rh_check",gosub:true,stats:expired},null,{scales:{job_expired:12}});
run({scene:"forts/bounty_board",label:"bb_hand_flags",gosub:true,stats:{campaign_day:15,bty_origin:"fg",bty1_until:14,bty1_on:true,bty1_done:true,bty1_gov:"scales",bty1_region:"reach"}},null,{scales:{bounty_expired:1}},o=>assert.equal(o.s.bty_in1,false));

// Sign a generated notice, finish it and visit a second board during the same posting.
const sign=fixture("fellgate_bounty_sign");
sign.stats.bty1_bribed=true;
sign.stats.bty1_mates_loose=true;
const signed=run(sign,null,{},o=>{
  assert.equal(o.s.bty1_bribed,false);
  assert.equal(o.s.bty1_mates_loose,false);
});
if(signed){
  const hand=fixture("fellgate_bounty_hand_in");
  hand.stats.bty1_key=signed.bty1_key;
  const paid=run(hand,"scales.dead");
  if(paid){
    const repeat={scene:"forts/bounty_board",label:"bb_prepare",gosub:true,
      stats:{campaign_day:40,bty_origin:"sw",has_hall_insignia:true,bty_closed:paid.bty_closed}};
    run(repeat,null,{},o=>{
      const keys=[1,2,3,4,5].filter(n=>o.s["btp"+n+"_on"]).map(n=>o.s["btp"+n+"_key"]);
      assert.ok(!keys.includes(signed.bty1_key));
      assert.ok(keys.includes(signed.bty2_key));
      const lane=signed.bty1_key.split(":")[1];
      assert.ok(Overworld.bountyBoard("reach",40,o.s).every(p=>p.key!==signed.bty1_key));
      assert.ok(Overworld.bountyBoard("reach",40).some(p=>p.key===signed.bty1_key));
      assert.ok(Array.from({length:100},(_,n)=>Overworld.bountyBoard("reach",41+n,o.s))
        .some(board=>board.some(p=>String(p.lane)===lane && p.key!==signed.bty1_key)));
    });
  }
}
run({scene:"forts/bounty_board",label:"bb_hand_do",gosub:true,
  stats:{bty_hand_n:1,bty1_on:false,bty1_done:false,bty1_pay:90,bty1_gov:"scales"}},
  null,{},o=>assert.equal(o.purseDelta,0));
for (const label of ["rv_st_end_clean","rv_st_blackmail_greedy","rv_st_mara_expose"]) {
  const example=fixture("redvein_singing_tunnel_expose_mara");
  const t={scene:example.scene,label,rand:"high",stats:example.stats};
  if(label==="rv_st_mara_expose") Object.assign(t.stats,{rv_st_reward_claimed:true,rv_st_berek_dead:true,rv_st_insignia_credited:false});
  run(t,"scales.singing_tunnel");
}
for(const label of ["rj_pest_leave","rj_pest_fled","rj_pest_rescued"]) {
  run(radiant("pests",label,{rj_pest_stage:"active"}),null,{},o=>assert.equal(o.s.rj_pest_stage,"active"));
}
run(radiant("escort","es_missed",{es_start:"pv",rj_escort_stage:"active",rj_escort_gov:"scales"}),null,{scales:{missed_departure:1}});
for(const [from,to,gov] of [["lg","tm","gault"],["tm","lg","scales"]]){
  run(radiant("escort","es_pay",{has_hall_insignia:false,hall_scales_registered:false,hall_gault_registered:false,
    rj_escort_stage:"active",rj_escort_from:from,rj_escort_to:to,rj_escort_until:13,es_start:from,
    rj_escort_pos:"head",rj_escort_gov:gov,rj_escort_cur:3,rj_escort_road:true}),gov+".escort",{},o=>{
    assert.equal(o.s.has_hall_insignia,false);
    assert.equal(Insignia.serviceCount(o.s,gov,"escort"),0);
    Insignia.issue(o.s);
    Insignia.register(o.s,gov);
    assert.equal(Insignia.serviceCount(o.s,gov,"escort"),1);
  });
}

// Exercise the real current-build cookie writer and engine restoration path.
run("fellgate_bounty_hand_in","scales.dead",{},o=>{
  const s=o.s, sc=s.scene, expected=s.hall_service;
  const raw=computeCookie(s,sc.temps,sc.lineNum,sc.indent);
  s.hall_service="{}";
  restoreGame(JSON.parse(raw));
  assert.equal(stats.hall_service,expected);
  assert.equal(Insignia.serviceCount(stats,"scales","bounties"),1);
});
console.log({cases,checks,failures});
if(failures)process.exitCode=1;
