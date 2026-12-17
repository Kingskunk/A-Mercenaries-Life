const fs = require("fs"), vm = require("vm"), assert = require("assert"), path = require("path");
const root = path.join(__dirname, ".."), events = {}, timers = {}, played = [];
let now = 10000;
class Audio {
  constructor() { this.paused = true; }
  set src(url) { this.url = url; if (url && this.onloadedmetadata) this.onloadedmetadata(); }
  addEventListener() {}
  play() {
    this.paused = false;
    if (!this.loop) played.push(this);
  }
  pause() { this.paused = true; }
}
const document = {readyState:"loading", addEventListener(k, f) { events[k] = f; }, removeEventListener(){}, getElementById(){}};
const w = {document, Audio, Date:{now:()=>now}, setInterval(f, ms){timers[ms]=f;}, Overworld:{nodes:{}}};
w.window = w;
for (const script of ["scenery", "ambience-data", "ambience"]) {
  vm.runInNewContext(fs.readFileSync(path.join(root,"web/mygame",script+".js"),"utf8"), w);
}
events.DOMContentLoaded();
events.pointerdown();
function enter(sceneName, clock_hour=12, extra={}) {
  w.stats = {sceneName, clock_hour, ...extra};
  w.Ambience.update();
  return w.Ambience.targets();
}
function advance(seconds) {
  for(let i=0;i<seconds*10;i++) {
    now+=100;
    if (now%1000===0) timers[1000]();
    timers[100]();
  }
}
for (const [id,town,scene,bed,keys] of [
  ["fv","Barleycross","timbermouth/barleycross/barleycross","small_town_or_large_village_day","cart,hens,cow"],
  ["rn2","Oxworth","hartwell/oxworth/oxworth","generic_village","cow,cart"],
  ["es","Esthorpe","harwick/esthorpe/esthorpe","farm_outdoor_day","hens,cart"],
  ["fm","Fallowmere","Langston/fallowmere/fallowmere","generic_village","cart"]
]) {
  w.Overworld.nodes[id]={kind:"village",name:town};
  assert(enter("overworld",12,{ow_on:true,ow_pos:id})[bed],town);
  assert.strictEqual(String(w.Ambience.place().spec.accents),keys);
  assert(enter(scene)[bed],scene);
  assert.strictEqual(String(w.Ambience.place().spec.accents),keys);
  const start=played.length;
  advance(25);
  assert.strictEqual(played.length,start+1);
  const first=played[start];
  assert(keys.split(",").some(k=>first.url.includes("farm_"+k+"_")));
  first.ended=true;
  advance(71);
  assert.notStrictEqual(played[start+1].url,first.url);
  assert(enter(scene,23)[id==="fv"?"generic_village_town_night":"generic_village_night"]);
  assert(played[start+1].paused);
  advance(40);
  assert(played.at(-1).url.includes("farm_dog_"));
  enter(scene,12,{combat_engaged:true});
  assert(played.at(-1).paused);
  advance(150);
  assert.strictEqual(played.length,start+3);
}
for (const [scene,keys,extra] of [
  ["Langston/broadmead/broadmead","horse,sheep,cart","river_current_stream"],
  ["Langston/broadmead/remount_yard","horse"],
  ["harwick/caldby/caldby","sheep","hill_breeze_grass"],
  ["harwick/caldby/caldby_market","sheep","hill_breeze_grass"],
  ["alderford/whitefold/whitefold","sheep,quarry,cart","hill_breeze_stone"],
  ["forts/dennholt/dennholt","quarry,cart"],
  ["forts/dennholt/dennholt_market","quarry,cart"]
]) {
  const district={current_district:scene.split("/")[1]};
  const day=enter(scene,12,district);
  assert.strictEqual(String(w.Ambience.place().spec.accents),keys,scene);
  if (extra) assert(day[extra]);
  if (scene==="harwick/caldby/caldby") assert(day.river_current_stream);
  const start=played.length;
  advance(25);
  assert(keys.split(",").some(k=>played[start].url.includes("farm_"+k+"_")));
  const night=enter(scene,23,district);
  assert(played[start].paused);
  if (extra) assert(night[extra]);
  advance(80);
  if (keys.includes("sheep") && keys.includes("horse")) assert(played.at(-1).url.includes("farm_dog_"));
  else assert.strictEqual(played.length,start+1);
  const storm=enter(scene,12,{...district, weather_wet:true,weather_severity:3});
  assert(storm.weather_storm && !storm.hill_breeze_grass && !storm.hill_breeze_stone);
}
const port="port_valen/port_valen", vault="port_valen/MiddlewardQuest/the_dry_vault";
for(const [scene,district,sub,water,calls,boats] of [
  ["port_valen/brinewick/brinewick","brinewick","","shore_tide","gull",false],
  ["hartwell/millstow/millstow","millstow","","small_waves_river","ducks",false],
  ["hartwell/millstow/lake_landing","millstow","","small_waves_river","ducks,mooring",true],
  ["hartwell/millstow/tar_and_teeth","millstow","millstow_southern_cove","small_waves_river","ducks",false],
  [port,"harbor","","shore_pilings","gull,mooring",true],
  [port,"harbor","port_valen_fishmongers_slip","shore_pilings","gull,nets,mooring",true],
  [port,"harbor","port_valen_iron_wharves","shore_pilings","gull,mooring",true],
  [port,"harbor","port_valen_wreck_bell_pier","shore_pilings","gull,mooring",true],
  [vault,"middle_ward","rudge_shipping_yard","shore_pilings","gull,mooring",true],
  [vault,"middle_ward","city_harbour","shore_pilings","gull,mooring",true]
]){
  const state={current_district:district,scenery_subplace:sub};
  const day=enter(scene,12,state);
  assert(day[water],scene+" "+sub);
  assert.strictEqual(String(w.Ambience.place().spec.accents),calls);
  advance(25);
  assert(calls.split(",").some(k=>played.at(-1).url.includes("shore_"+k+"_")));
  const n=played.length, night=enter(scene,23,state);
  assert(played.at(-1).paused && night[water] && !night.medieval_harbour);
  advance(80);
  assert.strictEqual(played.length,n+Number(boats));
  if(boats) assert(played.at(-1).url.includes("shore_mooring_"));
  enter(scene,12,{...state,combat_engaged:true});
  advance(80);
  assert.strictEqual(played.length,n+Number(boats));
}
for(const [scene,district,sub] of [[vault,"harbor","generic_counting_house_office"],["port_valen/brinewick/tide_house","brinewick"],["port_valen/marlcross/marlcross","marlcross"],["hartwell/millstow/turning_sail","millstow"]]){
  const mix=enter(scene,12,{current_district:district,scenery_subplace:sub});
  assert(!mix.shore_tide && !mix.shore_pilings && !mix.small_waves_river);
}
for(const key of ["gull","ducks","mooring","nets"]) for(let i=1;i<=4;i++){
  const name="shore_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
const ash="timbermouth/ashrun_holt/", tm="timbermouth/timbermouth";
for(const [scene,district,canopy,calls] of [
  [tm,"timbermouth","wood_edge","bird,saw,axe"],
  ["timbermouth/workshops","timbermouth","wood_edge","bird,saw,axe"],
  ["timbermouth/market","timbermouth","wood_edge","bird,saw,axe"],
  ["timbermouth/wagon_lot","timbermouth","wood_edge","bird,saw,axe"],
  [ash+"ashrun_holt","ashrun_holt","wood_holt","bird,branch,axe"],
  [ash+"work_yards","ashrun_holt","wood_holt","axe,saw,bird,fall"],
  [ash+"hide_yard","ashrun_holt","wood_holt","bird,branch"],
  [ash+"burnt_smithy","ashrun_holt","wood_holt","bird,branch"]
]){
  const state={current_district:district};
  const day=enter(scene,10,state);
  assert(day[canopy],scene);
  assert.strictEqual(String(w.Ambience.place().spec.accents),calls);
  advance(25);
  assert(calls.split(",").some(k=>played.at(-1).url.includes("wood_"+k+"_")));
  const night=enter(scene,23,state);
  assert(played.at(-1).paused && night[canopy]);
  if(canopy==="wood_holt") assert(night.river_current_stream>day.river_current_stream);
  advance(40);
  assert(played.at(-1).url.includes("wood_branch_"));
  const n=played.length;
  assert(!enter(scene,10,{...state,weather_severity:3,weather_wet:true})[canopy]);
  advance(90);
  assert.strictEqual(played.length,n);
}
for(const [hour,day_of_week] of [[6],[12],[13],[18],[10,"Hallowday"]]){
  enter(tm,hour,{current_district:"timbermouth",day_of_week});
  assert.strictEqual(String(w.Ambience.place().spec.accents),"bird,branch");
}
enter(ash+"work_yards",12,{day_of_week:"Hallowday"});
assert(w.Ambience.place().spec.accents.includes("saw"));
for(const [id,name,layer] of [["tm","Timbermouth","wood_edge"],["fo","Ashrun Holt","wood_holt"]]){
  w.Overworld.nodes[id]={name,kind:id==="tm"?"town":"village"};
  assert(enter("overworld",10,{ow_on:true,ow_pos:id})[layer]);
}
for(const scene of ["timbermouth/split_pine_inn","timbermouth/workshops",ash+"longhouse",ash+"ashrun_house"]){
  const mix=enter(scene,10,{current_district:"timbermouth",shop_open:"works"});
  assert(!mix.wood_edge && !mix.wood_holt && !mix.river_current_stream);
}
for(const key of ["bird","axe","fall","saw","branch"]) for(let i=1;i<=4;i++){
  const name="wood_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
const ht="hartwell/hartwell/";
for(const [id,name,scene,bed,night] of [
  ["af","Alderford","alderford/alderford","small_town_or_large_village_day","generic_village_town_night"],
  ["lg","Langston","Langston/langston","medieval_town_day","generic_village_town_night"],
  ["ht","Hartwell",ht+"hartwell","city_day","city_night"],
  ["hk","Harwick",null,"small_town_or_large_village_day","generic_village_night"]
]){
  w.Overworld.nodes[id]={name,kind:"town"};
  const tile=enter("overworld",10,{ow_on:true,ow_pos:id});
  assert(tile[bed],name);
  const state=scene?{current_district:name.toLowerCase()}:{ow_on:true,ow_pos:id};
  const day=enter(scene||"overworld",10,state);
  assert.deepStrictEqual(day,tile);
  if(id==="af") assert(Object.keys(day).some(k=>k.startsWith("watermill_")));
  advance(25);
  assert(played.at(-1).url.includes("town_"));
  assert(enter(scene||"overworld",23,state)[night]);
  advance(40);
  assert(/town_(patrol|steps)_/.test(played.at(-1).url));
  const n=played.length;
  enter(scene||"overworld",12,{...state,street_life:"empty",weather_severity:3});
  advance(100);
  assert.strictEqual(played.length,n);
}
for(const scene of ["Langston/market",ht+"hartwell_market","alderford/lower_wharf_market",ht+"hartwell_trades_row"]){
  enter(scene,10);
  assert(w.Ambience.place().spec.accents.includes("trade"));
  enter(scene,10,{day_of_week:"Hallowday"});
  assert.strictEqual(w.Ambience.place().spec.accents.includes("trade"),scene==="alderford/lower_wharf_market");
}
for(const bty_origin of ["fg","sw","fn","fw","bs","ht"]){
  const day=enter("forts/bounty_board",11,{bty_origin});
  assert.strictEqual(day.military_camp_ambience,1);
  assert.strictEqual(enter("forts/bounty_board",23,{bty_origin}).military_camp_ambience,0.32);
  advance(40);
  assert(played.at(-1).url.includes("town_patrol_"));
}
for(const [scene,extra] of [["Langston/pickled_hen",{}],["alderford/factors_hall",{}],[ht+"hartwell_trades_row",{shop_open:"htsmith"}],[ht+"one_door_too_many",{scenery_subplace:"hartwell_mimic_cellar"}]]){
  enter(scene,10,extra);
  assert(!w.Ambience.place().spec.accents,scene);
}
for(const key of ["steps","smith","trade","patrol","wagon"]) for(let i=1;i<=4;i++){
  const name="town_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
const venues=[
  ["Langston/fallowmere/grey_gander","rural","village_inn_room"],
  ["timbermouth/ashrun_holt/ashrun_house","rural","ashrun_holt_inn_room"],
  ["Langston/broadmead/crooked_halter","coaching","village_inn_room"],
  ["Langston/barolo/red_stave","coaching","village_inn_room"],
  ["Langston/pickled_hen","coaching","pickled_hen_room"],
  ["timbermouth/split_pine_inn","coaching","town_inn_room"],
  ["alderford/drowned_oar","rough","village_inn_room"],
  ["hartwell/oxworth/yoke_and_horn","rough","village_inn_room"],
  ["alderford/redvein/red_lantern","rough","village_inn_room"],
  [ht+"golden_press","merchant","golden_press_room"],
  [ht+"room_fours_baggage","merchant","rb_room4"]
];
for(const [scene,style,room] of venues){
  const key="inn_"+style;
  const day=enter(scene,10), night=enter(scene,22);
  assert(day[key] && day.quiet_tavern && !day.crowded_tavern,scene);
  assert(night[key]>day[key] && night.crowded_tavern,scene);
  const late=enter(scene,3);
  assert(late[key]<day[key] && !late.crowded_tavern);
  const upstairs=enter(scene,22,{scenery_subplace:room});
  assert(upstairs[key+"_upstairs"] && !upstairs[key] && !upstairs.crowded_tavern,scene);
  assert.deepStrictEqual(enter("economy",10,{choice_subscene_stack:[{name:scene}]}),day);
  assert(enter(scene,10,{weather_wet:true}).weather_rain<0.2);
}
for(const [origin,style] of [["ht","merchant"],["af","rough"],["nv","coaching"],["ml","rural"]]){
  const s={rj_perf_venue:1,rj_perf_origin:origin,rj_perf_where:origin==="ml"?"village":"town"};
  const perf="port_valen/radiant/hall_perform", key="inn_"+style;
  const normal=enter(perf,22,s), song=enter(perf,22,{...s,ambience_lute_active:true});
  assert(song[key]>0 && song[key]<normal[key] && song.ode_to_the_queen_lute===0.34);
}
assert(enter(port,22,{scenery_subplace:"generic_tavern_inn"}).inn_rough);
assert(enter("Langston/wolves_of_langston_chapter_1",10,{scenery_subplace:"langston_pickled_hen_funeral"}).crowded_tavern===1);
assert(!enter(ht+"golden_press",10,{scenery_subplace:"ht_gp_yard"}).inn_merchant);
assert(!enter(ht+"golden_press",10,{ambience_force_kind:"none"}).inn_merchant);
const hallKeys=["tankard","bench","dishes","laugh","hearth","door","dice","steps"];
for(const key of hallKeys) for(let i=1;i<=4;i++){
  const name="hall_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
for(const [scene,style,room] of venues){
  const before=played.length;
  enter(scene,22);
  advance(25);
  assert.strictEqual(played.length,before+1,scene);
  const first=played.at(-1);
  assert(first.url.includes("hall_") && !first.loop);
  if(style==="merchant") assert(!/hall_(tankard|bench|door)_/.test(first.url));
  first.ended=true;
  advance(46);
  assert.strictEqual(played.length,before+2);
  assert.notStrictEqual(played.at(-1).url.split("_").at(-2),first.url.split("_").at(-2));
  enter(scene,22,{scenery_subplace:room});
  assert(played.at(-1).paused);
  advance(150);
  assert.strictEqual(played.length,before+2);
  enter(scene,3);
  advance(40);
  assert(/hall_(steps|hearth)_/.test(played.at(-1).url));
  assert(played.at(-1).volume<0.025);
  enter(scene,22,{ambience_lute_active:true});
  assert(played.at(-1).paused);
  advance(80);
  assert.strictEqual(played.length,before+3);
}
enter("alderford/drowned_oar",21);
let lastLaugh=-Infinity,lastEvent=now,prior=played.length;
for(let i=0;i<600;i++){
  advance(1);
  if(played.length===prior) continue;
  const el=played.at(-1);
  if(i>24) assert(now-lastEvent>=20000 && now-lastEvent<=46000);
  if(el.url.includes("hall_laugh_")){
    assert(now-lastLaugh>=120000);
    lastLaugh=now;
  }
  el.ended=true;
  lastEvent=now;
  prior=played.length;
}
vm.runInNewContext(fs.readFileSync(path.join(root,"web/mygame/overworld-data.js"),"utf8"),w);
const walk="footsteps_or_wagon_or_horse_pc_layered", world="overworld/overworld", camp="overworld/camp";
let routes=0;
for(const [ow_pos,node] of Object.entries(w.Overworld.nodes)){
  if(!["road","woodroad","forest","plains"].includes(node.kind)) continue;
  const state={ow_pos,ow_on:true,current_district:"overworld"};
  const layer={road:node.also==="hills"?"hill_breeze_grass":"wild_verge",woodroad:"wood_edge",forest:"wood_holt",plains:"wild_meadow"}[node.kind];
  const day=enter(world,11,state);
  assert(day[layer] && day[walk] && !day.horseback_travel,node.name);
  if(node.kind==="woodroad") assert(day.forest_day>day.grassland_openfields_meadows_daytime);
  const ride=enter(world,22,{...state,has_horse:true});
  assert(ride[layer] && ride.horseback_travel && !ride[walk],node.name);
  const rest=enter(camp,22,{...state,has_horse:true});
  assert(rest[layer] && !rest.horseback_travel && !rest[walk],node.name);
  if(["r2","ar2","ua","ln","dl"].includes(ow_pos)) assert(rest.river_current_stream,node.name);
  assert.deepStrictEqual(enter("calendar",22,{...state,choice_subscene_stack:[{name:camp}]}),rest);
  const storm=enter(world,11,{...state,weather_severity:3,weather_wet:true});
  assert(!storm[layer] && storm.weather_storm);
  routes++;
}
assert(routes>0);
console.log("Checked walking, riding and camping on",routes,"map tiles");
for(const [pos,h,keys] of [["lf",10,["woodpecker","brush","wings"]],["ln",22,["owl","branch","brush"]],["cp",11,["lark","wings"]]]){
  const state={ow_on:true,ow_pos:pos}, start=played.length;
  enter(world,h,state);
  advance(h===22?40:25);
  assert.strictEqual(played.length,start+1);
  assert(keys.some(k=>played.at(-1).url.includes("_"+k+"_")));
  const battle=enter(world,h,{...state,combat_engaged:true});
  assert(!battle[walk] && played.at(-1).paused);
  advance(80);
  assert.strictEqual(played.length,start+1);
}
for(const key of ["lark","wings","brush","owl","woodpecker"]) for(let i=1;i<=4;i++){
  const name="wild_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
const count=played.length;
enter(camp,23,{ow_on:true,ow_pos:"cp"});
advance(150);
assert.strictEqual(played.length,count);
for(const args of [["Langston/fallowmere/grey_gander",12,{combat_engaged:true}],["Langston/wolves_of_langston_chapter_1",12,{scenery_subplace:"langston_pickled_hen_funeral"}],[ht+"golden_press",12,{scenery_subplace:"ht_gp_yard"}],["harwick/esthorpe/esthorpe",12,{weather_severity:3,weather_wet:true}],["hartwell/oxworth/oxworth",12,{ambience_force_kind:"village"}],["timbermouth/barleycross/pellam_farm",12,{scenery_subplace:"pellam_cottage"}]]) {
  enter(...args);
  advance(150);
  assert.strictEqual(played.length,count);
}
assert(enter("timbermouth/barleycross/pellam_farm").farm_outdoor_day);
advance(25);
assert.strictEqual(played.length,count+1);
w.Ambience.toggleMute();
assert(played.at(-1).paused);
for (const key of ["hens","cow","dog","cart","sheep","quarry","horse"]) for(let i=1;i<=4;i++){
  const name="farm_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
console.log("Settlement, waterfront, woodland and inn ambience tests passed");
