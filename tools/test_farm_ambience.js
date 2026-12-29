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
const catalogue = fs.readFileSync(path.join(root,"Resources & Quest","AMBIENCE_CATALOGUE.md"),"utf8");
const generated = new Set(w.AMBIENCE_FILES
  .filter(name => /^(cave_stream$|cave_(drip|draught|grit)_|crypt_stone_settle_|mine_pick_taps_|(camp|cellar|farm|fort|guard|hall|hill|home|inn|office|rain|sacred|shop|shore|silt|stable|town|warehouse|wild|wood)_)/.test(name)
    && !["farm_interior_day","farm_outdoor_day"].includes(name))
  .map(name => name.replace(/_\d+$/, "")));
for (const stem of generated) {
  assert(catalogue.includes("`"+stem+"`"), "Missing ambience catalogue entry for "+stem);
}
console.log("Checked "+generated.size+" generated ambience entries");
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
{
  for(const scene of ["Langston/langston_hall","hartwell/hartwell/hartwell_hall","harwick/harwick/harwick_hall"]){
    const hall=enter(scene,12);
    assert(hall.interior_town && hall.ambience_background_chatter && !hall.city_indoor);
    for(const state of [{day_of_week:"Hallowday"},{street_life:"empty"},{time_period:"Dusk"}]){
      assert(!enter(scene,12,state).ambience_background_chatter);
    }
  }
  const steward=(h,extra)=>enter("stenmark/black_pike/muster_hall",h,{scenery_subplace:"bp_mh_office",current_district:"black_pike",...extra});
  const stewardDay=steward(14,{time_period:"Afternoon"});
  assert(stewardDay.interior_street===0.32 && stewardDay.interior_village && stewardDay.ambience_background_chatter===0.06);
  assert(!steward(14,{time_period:"Afternoon",weather_severity:3}).interior_street);
  assert(!steward(14,{time_period:"Afternoon",street_life:"empty"}).ambience_background_chatter);
  const stewardDusk=steward(20,{time_period:"Dusk"});
  assert(stewardDusk.shop_room && !stewardDusk.interior_street && !stewardDusk.ambience_background_chatter);
  const work=enter("port_valen/port_valen",12,{scenery_subplace:"ysolde_workroom"});
  assert(work.home_hearth && work.interior_city && !work.city_indoor);
  const loft=enter("timbermouth/barleycross/lane",12,{scenery_subplace:"barleycross_hayloft"});
  assert(loft.home_room && loft.farm_outdoor_day && !loft.city_indoor);
  const forge=enter("port_valen/port_valen_middle_ward",12,{scenery_subplace:"middle_ward_halda_forge",shop_open:"halda"});
  assert(forge.interior_city && forge.village_blacksmith_ambience && !forge.city_indoor);
  const press=enter("hartwell/palmcote/short_weight",23,{scenery_subplace:"palmcote_pressing_house"});
  assert(press.cellar_overhead && press.nature_outdoors_night && !press.home_room);
  assert(!w.AMBIENCE_FILES.includes("cellar_room"));
}
{
  const floor=enter("port_valen/port_valen_dredge_end",12,{scenery_subplace:"black_lantern_floor"});
  const back=enter("port_valen/port_valen_dredge_end",12,{scenery_subplace:"black_lantern_back"});
  assert(floor.gaming_tables && floor.ambience_background_chatter===0.48);
  assert(back.curtain_chatter && !back.gaming_tables && !back.ambience_background_chatter);
  const pavilion=enter("prologue/alderford",12,{scenery_subplace:"prologue_cadre_pavilion",weather_wet:true});
  assert(pavilion.pavilion_camp && pavilion.interior_canvas && pavilion.rain_roof && !pavilion.military_camp_ambience);
  const original=w.Scenery.placeNames;
  w.Scenery.placeNames=s=>[s.scenery_subplace];
  const sample=(name,h=12)=>enter("",h,{scenery_subplace:name});
  assert(!w.AMBIENCE_FILES.some(k=>k.startsWith("indoor_underground_silence")));
  const library=sample("langston_true_sun_temple_library");
  assert(library.stone_hush && library.home_room);
  assert(sample("ashstone_barrow_coffin_hall").stone_hush);
  assert(sample("redvein_south_tunnel").cave_tunnel_underground_quiet_calm_heavysilence===0.15);
  assert(sample("ashstone_barrow_glacier_spine").cold_cave_wind_cracking_ice_no_flowing_water===0.39);
  assert(sample("barolo_vineyard_roads").wild_meadow===0.54);
  assert(sample("grey_gorge_rim_camp").mountain_road_day===0.34);
  assert(sample("the_splitjaw_ravines").mountain_road_day===0.34);
  assert(sample("hartwell_keep",23).city_night===0.13);
  assert(sample("port_valen_wreck_bell_pier").medieval_harbour===0.49);
  assert(sample("the_brackwater_marshes",23).nature_outdoors_night===0.24);
  w.Scenery.placeNames=original;
}
{
  const civic=(time_period,extra={})=>enter("port_valen/port_valen_civic_heights",12,
    {scenery_subplace:"civic_council_hall",time_period,...extra});
  const noon=civic("Midday"), start=played.length;
  assert(!noon.city_indoor && noon.interior_city && noon.interior_street && noon.ambience_background_chatter===0.46);
  advance(5);
  assert.strictEqual(played.length,start+1);
  assert(/(sacred_steps|hall_bench|office_papers)_[1-4]\.ogg/.test(played.at(-1).url));
  const morning=civic("Morning"), late=civic("Afternoon");
  assert(noon.ambience_background_chatter>morning.ambience_background_chatter && morning.ambience_background_chatter>late.ambience_background_chatter);
  const storm=civic("Afternoon",{weather_severity:3,weather_wet:true});
  assert(storm.rain_roof && !storm.interior_city && storm.ambience_background_chatter>late.ambience_background_chatter);
  const gallery=civic("Midday",{scenery_subplace:"civic_council_gallery"});
  assert(!gallery.city_indoor && gallery.ambience_background_chatter<late.ambience_background_chatter && gallery.interior_city<noon.interior_city);
  assert(played.at(-1).paused);
  advance(5);
  assert(/(hall_bench|office_papers)_[1-4]\.ogg/.test(played.at(-1).url));
  assert(!civic("Dusk").ambience_background_chatter && played.at(-1).paused);
  assert(!civic("Midday",{day_of_week:"Hallowday"}).ambience_background_chatter);
  advance(35);
  assert.strictEqual(played.length,start+2);
}
{
  const hall="port_valen/marlcross/cross_hall";
  const day=enter(hall,12,{current_district:"port_valen"}), start=played.length;
  assert(day.home_room && day.interior_village && day.interior_street);
  assert(!day.city_indoor && !day.interior_city && !day.home_hearth);
  advance(5);
  const first=played.at(-1);
  assert.strictEqual(played.length,start+1);
  assert(/(office_papers|hall_bench)_[1-4]\.ogg/.test(first.url));
  first.ended=true;
  advance(29);
  assert.strictEqual(played.length,start+2);
  assert(played.at(-1).url.includes(first.url.includes("papers") ? "hall_bench_" : "office_papers_"));
  const rain=enter(hall,12,{weather_wet:true});
  assert(rain.rain_roof && !rain.home_hearth && rain.interior_village);
  const storm=enter(hall,12,{weather_severity:3,weather_wet:true});
  assert(storm.home_hearth && storm.rain_roof && !storm.interior_village);
  const night=enter(hall,23);
  assert(night.home_room && !night.interior_village && !night.home_hearth && played.at(-1).paused);
  advance(40);
  for(const [scene,flag] of [["Langston/barolo/village_heads_hall","ba_ok_hall"],["Langston/broadmead/village_heads_hall","bm_ok_hall"],["harwick/esthorpe/esthorpe_gathering_hall","eth_ok_hall"]]){
    const mix=enter(scene,12,{[flag]:false,weather_severity:3});
    assert(mix.home_room && !mix.home_hearth && !mix.city_indoor);
    advance(10);
  }
  assert.strictEqual(played.length,start+2);
}
{
  const barn="alderford/whitefold/fleecefold";
  const mix=enter(barn,12), n=played.length;
  assert(mix.generic_village === 0.32 && mix.home_room && !mix.warehouse_room && !mix.hill_breeze_stone);
  const rain=enter(barn,12,{weather_wet:true});
  assert(rain.generic_village === 0.32 && rain.rain_roof > 0.18 && rain.weather_rain > 0);
  assert(Math.abs(Math.hypot(rain.rain_roof,rain.weather_rain)-0.3)<1e-6);
  advance(5);
  assert.strictEqual(played.length,n+1);
  assert(/(farm_sheep|shop_cloth|office_papers)_[1-4]\.ogg/.test(played.at(-1).url));
  const storm=enter(barn,12,{campaign_day:7,weight_road_hook_declined_day:7,weather_wet:true,weather_severity:3});
  assert(storm.rain_roof > rain.rain_roof && storm.weather_storm && storm.generic_village === 0.08 && played.at(-1).paused);
  advance(25);
  assert(played.at(-1).url.includes("farm_sheep_"));
  const closed=enter(barn,18,{time_period:"Dusk"});
  assert(closed.generic_village_night && !closed.generic_village && played.at(-1).paused);
  advance(45);
  assert.strictEqual(played.length,n+2);
}
{
  const farm="timbermouth/barleycross/pellam_farm", cottage={scenery_subplace:"pellam_cottage"};
  for(const art of [false,true]){
    w.SCENERY_ART={pellam_cottage:art};
    const mix=enter(farm,23,{...cottage,weather_wet:true});
    assert(mix.home_hearth && mix.home_room && mix.nature_outdoors_night && mix.rain_roof===0.18 && !mix.weather_rain);
    assert(!enter(farm,12).home_room);
  }
  delete w.SCENERY_ART;
  assert(enter("alderford/talia_loft").river_current_stream);
  assert(enter("alderford/janna_alcove").home_hearth);
  const manor="port_valen/varren_quests/varren_errand";
  assert(enter(manor,21,{scenery_subplace:"varren_fireside_parlor"}).home_hearth);
  assert(!enter(manor,21,{scenery_subplace:"varren_manor_grounds"}).home_room);
  for(const [scene,scenery_subplace] of [
    ["overworld/greybank_frying_pan","greybank_cottage_inside"],
    ["port_valen/lyra_quests/lyra_evenings","dredge_lyra_loft"],
    ["port_valen/port_valen_dredge_end","dredge_corve_private_chamber"]
  ]){
    const n=played.length, mix=enter(scene,12,{scenery_subplace});
    assert(mix.home_room && !mix.home_hearth && !mix.quiet_tavern);
    advance(145);
    assert.strictEqual(played.length,n);
  }
  const lane=enter("port_valen/port_valen_holdings",23,{scenery_subplace:"mw_holding_floor",mw_holding_hearth_upgrade:true});
  assert(lane.home_room && !lane.home_hearth && !lane.city_indoor);
  advance(40);
  assert(played.at(-1).url.includes("home_floorboard_"));
  const lina="hartwell/palmcote/lina_verner", state={scenery_subplace:"palmcote_verner_cottage"};
  assert(enter(lina,12,state).home_hearth && played.at(-1).paused);
  advance(25);
  assert(/home_(chair|crockery)_/.test(played.at(-1).url));
  for(const extra of [{combat_engaged:true},{ambience_intimacy:true},{ambience_force_kind:"none"}]){
    const n=played.length;
    enter(lina,12,{...state,...extra});
    assert(played.at(-1).paused);
    advance(90);
    assert.strictEqual(played.length,n);
  }
  for(const key of ["floorboard","chair","crockery"]) for(let i=1;i<=4;i++){
    const name="home_"+key+"_"+i;
    assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
  }
}
for (const [scene,scenery_subplace,hour,pattern] of [
  ["alderford/factors_hall","",12,/office_(ledger|papers|quill)/],
  ["port_valen/vane_debrief","vane_contract_office",11,/office_(ledger|papers)/],
  ["alderford/rennick","generic_counting_house_office",12,/office_(ledger|papers)/],
  ["forts/bounty_hold","alderford_gatehouse_guardroom",23,/guard_(keys|mail)/],
  ["forts/bounty_hold","timbermouth_watch_post",12,/guard_(keys|mail)/],
  ["forts/bounty_hold","langston_watch_room",2,/guard_(keys|mail)/],
  ["port_valen/radiant/hall_watch","",23,/warehouse_beam/],
  ["hartwell/hartwell/one_door_too_many","town_warehouse_loft",12,/warehouse_beam/]
]){
  const state={scenery_subplace,weather_wet:true};
  const mix=enter(scene,hour,state), start=played.length;
  assert.strictEqual(mix.rain_roof,0.18);
  assert.strictEqual(!!mix.shore_pilings,scene.endsWith("/hall_watch"));
  assert((mix.home_room || mix.shop_room) && !mix.warehouse_room);
  advance(40);
  assert.strictEqual(played.length,start+1);
  assert(pattern.test(played.at(-1).url),scene);
  enter(scene,hour,{...state,combat_engaged:true});
  assert(played.at(-1).paused);
}
for (const [scene,scenery_subplace,hour,extra] of [
  ["alderford/factors_hall","",23],
  ["port_valen/port_valen","port_valen_weigh_house",18,{time_period:"Dusk"}],
  ["port_valen/port_valen_civic_heights","civic_saint_althea_chapel",12],
  ["port_valen/radiant/hall_watch","",22,{ambience_force_kind:"none"}],
  ["hartwell/hartwell/one_door_too_many","generic_warehouse_undercroft",12],
  ["hartwell/hartwell/one_door_too_many","hartwell_mimic_cellar",12]
]){
  const start=played.length, mix=enter(scene,hour,{scenery_subplace,...extra});
  if(extra && extra.ambience_force_kind) assert(!Object.keys(mix).length);
  if(scene.endsWith("/one_door_too_many")) assert.deepStrictEqual(Object.keys(mix),["cellar_overhead"]);
  advance(100);
  assert.strictEqual(played.length,start,scene);
}
for(const stem of ["office_ledger","office_papers","office_quill","guard_keys","guard_mail","warehouse_beam"]) for(let i=1;i<=4;i++){
  const name=stem+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
for (const [scene,shop_open,room,keys,scenery_subplace,prefix] of [
  ["Langston/cord_and_kettle","lgstore",0.68,"drawer|parcel"],
  ["Langston/tomlin_shop","tomlin",0.8,"glass_vials|mortar"],
  ["port_valen/port_valen_middle_ward","ambrose",0.8,"glass_vials|mortar"],
  ["hartwell/hartwell/hartwell_trades_row","htclothier",0.56,"cloth|shears"],
  ["alderford/shuttle_and_bolt","afdraper",0.56,"cloth|shears"],
  ["dunmow/loomgate_drapery","dmdraper",0.56,"cloth|shears"],
  ["dunmow/sabras_still_room","dmstill",0.8,"glass_vials|mortar"],
  ["dunmow/hargrave_goldsmiths","dmjeweler",0.68,"drawer|parcel"],
  ["dunmow/bent_penny_pawn","dmpawn",0.68,"drawer|parcel"],
  ["dunmow/telford_books","dmbooks",0.68,"quill|ledger|papers",undefined,"office_"],
  ["port_valen/port_valen_upper_wharves","inklamp",0.68,"quill|ledger|papers",undefined,"office_"],
  ["dunmow/vale_gate_smithy","dmsmith",0,"bellows|quench"],
  ["timbermouth/workshops","works",0,"bellows|quench"],
  ["port_valen/port_valen_middle_ward","halda",0,"bellows|quench","middle_ward_halda_forge"]
]) {
  const state={shop_open,scenery_subplace,weather_wet:true,weather_severity:3};
  const mix=enter(scene,12,state);
  if(room) {
    assert.strictEqual(mix.shop_room,room);
    assert(!mix.city_indoor && !mix.interior_street, "no street traffic in a storm");
  }
  else assert(mix.village_blacksmith_ambience && !mix.shop_room);
  if(shop_open==="halda") assert(!mix.city_indoor && !mix.interior_city);
  const start=played.length;
  advance(25);
  assert.strictEqual(played.length,start+1);
  assert(new RegExp((prefix||"shop_")+"("+keys+")_[1-4]\\.ogg").test(played.at(-1).url));
  enter(scene,12,{...state,combat_engaged:true});
  assert(played.at(-1).paused);
  advance(75);
  assert.strictEqual(played.length,start+1);
}
{
  const shop="Langston/cord_and_kettle", state={shop_open:"lgstore"};
  const start=played.length, mix=enter(shop,12,state);
  assert(mix.shop_room && mix.interior_street === 0.52 && mix.interior_town > 0.52 && mix.interior_town < 0.54 && !mix.city_indoor);
  advance(5);
  assert.strictEqual(played.length,start+1);
  const first=played.at(-1);
  first.ended=true;
  advance(3);
  assert.strictEqual(played.length,start+1);
  advance(18);
  assert.strictEqual(played.length,start+2);
  assert(!played.at(-1).url.includes(first.url.includes("drawer") ? "drawer" : "parcel"));
  assert(!enter(shop,12,{...state,street_life:"empty"}).interior_street);
  assert(!enter(shop,23,state).interior_street);
  assert(!enter(shop,12,{...state,combat_engaged:true}).interior_street);
  assert(played.at(-1).paused);
  assert(enter(shop,12).interior_town);
  assert(enter("port_valen/port_valen_middle_ward",12,{shop_open:"ambrose"}).interior_city);
  assert(enter("harwick/addercombe/levy_store",12,{shop_open:"adc_levy"}).interior_village);
  for (const extra of [{street_life:"empty"},{weather_severity:3},{combat_engaged:true},{ambience_intimacy:true},{ambience_lute_active:true},{ambience_force_kind:"none"}]) {
    assert(!enter(shop,12,{...state,...extra}).interior_town);
  }
  assert(!enter(shop,23,state).interior_town);
  for (const key of ["shop_room","home_room","interior_street","interior_canvas","interior_city","interior_town","interior_village"]) {
    assert(w.AMBIENCE_FILES.includes(key) && fs.existsSync(path.join(root,"ambience",key+".ogg")));
  }
}
for(const state of [{},{shop_open:"tomlin",ambience_force_kind:"shop"},{shop_open:"tomlin",ambience_force_kind:"none"}]){
  const start=played.length;
  assert(!enter("Langston/tomlin_shop",23,state).shop_room);
  advance(80);
  assert.strictEqual(played.length,start);
}
for(const key of ["parcel","drawer","glass_vials","mortar","cloth","shears","bellows","quench"]) for(let i=1;i<=4;i++){
  const name="shop_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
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
{
  // The archery lodge: open meadow and a grass breeze, faint hens from the green, the outdoor night after dark.
  const lodge="harwick/esthorpe/archery_lodge", district={current_district:"esthorpe"};
  const day=enter(lodge,12,district);
  assert(day.grassland_openfields_meadows_daytime && day.hill_breeze_grass && !day.generic_village && !day.farm_outdoor_day, "lodge day");
  assert.strictEqual(String(w.Ambience.place().spec.accents),"hens");
  const start=played.length;
  advance(25);
  assert.strictEqual(played.length,start+1);
  assert(played[start].url.includes("farm_hens_"));
  played[start].ended=true;
  const night=enter(lodge,23,district);
  assert(night.nature_outdoors_night && !night.generic_village_night && !night.generic_village_town_night, "lodge night");
  advance(150);
  assert.strictEqual(played.length,start+1, "no cues at night");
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
  if(scene.endsWith("/tide_house")) assert(mix.shore_tide===0.10 && mix.interior_village && !mix.interior_city);
  else assert(!mix.shore_tide && !mix.shore_pilings && !mix.small_waves_river);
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
  ["hk","Harwick",null,"small_town_or_large_village_day","generic_village_town_night"]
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
for(const bty_origin of ["fg","sw","fn","fw","bs"]){
  const day=enter("forts/bounty_board",11,{bty_origin});
  assert(day.fort_courtyard && !day.military_camp_ambience);
  advance(25);
  assert(played.at(-1).url.includes("town_steps_"));
  const night=enter("forts/bounty_board",23,{bty_origin}), n=played.length;
  assert(night.fort_courtyard < day.fort_courtyard && !night.military_camp_ambience);
  advance(40);
  assert.strictEqual(played.length,n+Number(bty_origin!=="fw"));
  if(played.length>n) assert(/town_steps_|stable_hooves_/.test(played.at(-1).url));
}
for(const [yardName,hour,cue] of [
  ["fellgate",12,"fort_shield_drill"],["carrowmark",11,"fort_shield_drill"],
  ["stonewatch",10,"town_wagon"],["black_sinks",11,"town_wagon"],
  ["carrowmark",9,"town_smith"],["dennholt/dennholt_gate",12,"stable_tack"]
]){
  const scene="forts/"+yardName;
  assert(enter(scene,hour).fort_courtyard);
  const start=played.length;
  advance(25);
  played.at(-1).ended=true;
  advance(71);
  const sounds=played.slice(start).map(a=>a.url);
  assert(sounds.some(u=>u.includes(cue)),scene+" "+sounds);
  for(const state of [{street_life:"empty"},{weather_severity:3},{combat_engaged:true}]){
    enter(scene,hour,state);
    const n=played.length;
    advance(100);
    assert.strictEqual(played.length,n);
  }
}
for(const [scene,scenery_subplace,key] of [
  ["prologue/camp_night","prologue_carrion_compound","camp_fire"],
  ["prologue/battle_black_sinks","black_sinks_bivouac","camp_fire"],
  ["port_valen/port_valen","kestrel_watchtower_room","shore_tide"]
]){
  const mix=enter(scene,23,{scenery_subplace});
  assert(mix[key] && !mix.military_camp_ambience,scene);
}
assert(enter("prologue/dawn_trial",7).military_camp_ambience);
for(let i=1;i<=4;i++) assert(w.AMBIENCE_FILES.includes("fort_shield_drill_"+i));
for(const scene of [ht+"hartwell_keep","forts/bounty_board"]){
  const state={bty_origin:"ht"};
  const day=enter(scene,12,state);
  assert(day.city_day && !day.military_camp_ambience);
  assert(day.wind_against_stone_creeking_timber_distantsound_needstobelayerd);
  advance(25);
  assert(played.at(-1).url.includes("town_steps_"));
  const night=enter(scene,23,state), count=played.length;
  assert(night.hill_breeze_stone && night.city_night===0.13 && !night.military_camp_ambience && !night.city_day);
  advance(150);
  assert.strictEqual(played.length,count);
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
  [ht+"room_fours_baggage","merchant","rb_room4"],
  ["harwick/harwick/grey_ram","coaching","hk_gr_room"]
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
  assert.strictEqual(enter(scene,10,{weather_wet:true}).rain_roof,0.18);
}
for(const [origin,style] of [["ht","merchant"],["af","rough"],["nv","coaching"],["ml","rural"]]){
  const s={rj_perf_venue:1,rj_perf_origin:origin,rj_perf_where:origin==="ml"?"village":"town"};
  const perf="port_valen/radiant/hall_perform", key="inn_"+style;
  const normal=enter(perf,22,s), song=enter(perf,22,{...s,ambience_lute_active:true});
  assert(song[key]>0 && song[key]<normal[key] && song.ode_to_the_queen_lute===0.34);
}
assert(enter(port,22,{scenery_subplace:"generic_tavern_inn"}).inn_rough);
assert(enter("Langston/wolves_of_langston_chapter_1",10,{scenery_subplace:"langston_pickled_hen_funeral"}).crowded_tavern===1);
for (const [scene,scenery_subplace] of [
  [ht+"golden_press","ht_gp_yard"],[ht+"room_fours_baggage","rb_yard"],["harwick/harwick/grey_ram","hk_gr_yard"],
  ["timbermouth/split_pine_inn","tm_inn_yard"],["alderford/drowned_oar","af_oar_stable_yard"],
  ["port_valen/port_valen_middle_ward","mw_inn_stable_yard"],["stable_yard",""]
]){
  const state={scenery_subplace,weather_wet:true,horse_rate:2};
  const mix=enter(scene,10,state);
  assert(mix.stable_stalls && mix.city_day && !mix.inn_merchant && !mix.quiet_tavern,scene);
  assert.strictEqual(mix.weather_rain,0.6);
  const night=enter(scene,23,state);
  assert(night.city_night && night.stable_stalls>0 && night.stable_stalls<mix.stable_stalls);
}
{ // the Grey Ram's bath house shares Port Valen's Conduit Baths picture and its steam loop, not the inn hall
  const bath=enter("harwick/harwick/grey_ram",12,{scenery_subplace:"hk_gr_bath"});
  assert(bath.bathhouse_ambience && !bath.inn_coaching && !bath.quiet_tavern);
}
assert(enter("stable_yard",12,{horse_rate:1}).generic_village);
assert(enter("Langston/fallowmere/grey_gander",12,{scenery_subplace:"fallowmere_grey_gander_yard"}).stable_stalls);
enter(ht+"golden_press",12,{scenery_subplace:"ht_gp_yard"});
advance(25);
assert(/stable_(hooves|tack)|farm_horse/.test(played.at(-1).url));
assert(enter(ht+"golden_press",12).inn_merchant && played.at(-1).paused);
{
  const civic="port_valen/port_valen_civic_heights", nave={scenery_subplace:"civic_cathedral_nave"};
  const day=enter(civic,12,nave);
  assert(day.sacred_nave && !day.city_indoor);
  assert(enter(civic,12,{...nave,day_of_week:"Hallowday"}).sacred_nave>day.sacred_nave);
  advance(25);
  assert(/sacred_(steps|pew)/.test(played.at(-1).url));
  const n=played.length;
  assert(enter(civic,23,nave).sacred_nave<day.sacred_nave && played.at(-1).paused);
  advance(150);
  assert.strictEqual(played.length,n);
  const side=enter(civic,12,{scenery_subplace:"civic_saint_althea_chapel"});
  assert(side.sacred_nave && !side.river_current_stream);
  assert(enter("alderford/chapel").river_current_stream);
  assert(enter("prologue/alderford",12,{scenery_subplace:"prologue_chapel"}).sacred_nave);
  assert(enter(civic,12,{scenery_subplace:"civic_cathedral_exterior"}).city_day);
  assert(!enter("Langston/wolves_of_langston_chapter_6",12,{scenery_subplace:"langston_true_sun_temple_rotunda"}).sacred_nave);
}
for(const key of ["stable_tack","stable_hooves","sacred_pew","sacred_steps"]) for(let i=1;i<=4;i++){
  const name=key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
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
  if(!["road","woodroad","forest","plains","hills"].includes(node.kind)) continue;
  const state={ow_pos,ow_on:true,current_district:"overworld"};
  const hills={sj:"wild_ravine",gg:"wild_ravine",rf:"wild_ridge",sh:"wild_ridge",hm:"hill_breeze_grass",wn:"hill_breeze_grass"};
  const layer={road:node.also==="hills"?"hill_breeze_grass":"wild_verge",woodroad:"wood_edge",forest:"wood_holt",plains:"wild_meadow",hills:hills[ow_pos]}[node.kind];
  const day=enter(world,11,state);
  assert(day[layer] && day[walk] && !day.horseback_travel,node.name);
  if(node.kind==="woodroad") assert(day.forest_day>day.grassland_openfields_meadows_daytime);
  const ride=enter(world,22,{...state,has_horse:true});
  assert(ride[layer] && ride.horseback_travel && !ride[walk],node.name);
  const rest=enter(camp,22,{...state,has_horse:true});
  assert(rest[layer] && !rest.horseback_travel && !rest[walk],node.name);
  if(["r2","ar2","ua","ln","dl","gg"].includes(ow_pos)) assert(rest.river_current_stream,node.name);
  assert.deepStrictEqual(enter("calendar",22,{...state,choice_subscene_stack:[{name:camp}]}),rest);
  const storm=enter(world,11,{...state,weather_severity:3,weather_wet:true});
  assert(!storm[layer] && storm.weather_storm);
  const wooded=["forest","woodroad"].includes(node.kind);
  assert.strictEqual(!!storm.rain_canopy,wooded,node.name);
  const rain=enter(camp,22,{...state,weather_wet:true});
  assert.strictEqual(!!rain.rain_canopy,wooded,node.name);
  assert(Math.abs(Math.hypot(rain.weather_rain,rain.rain_canopy||0)-0.6)<1e-6);
  const sleet=enter(world,11,{...state,weather_wet:true,weather_cold:true,weather_severity:2});
  assert(sleet.weather_wind && sleet.weather_rain && !sleet.weather_thunder);
  const snow=enter(world,11,{...state,weather_cold:true,weather:"Snow"});
  assert(snow.weather_wind && !snow.weather_rain && !snow.rain_canopy);
  if(["wild_ridge","wild_ravine"].includes(layer)) assert.strictEqual(snow[layer],day[layer]);
  const whiteout=enter(world,11,{...state,weather_cold:true,weather:"Blizzard",weather_severity:3});
  assert(whiteout.weather_blizzard && !whiteout.weather_wind && !whiteout[layer]);
  routes++;
}
assert(routes>0);
{
  const storm={weather_wet:true,weather_severity:3};
  const room=enter("Langston/fallowmere/grey_gander",12,storm);
  assert(room.rain_roof>room.weather_storm && room.weather_thunder);
  for(const ambience_force_kind of ["mine_tunnel","undercroft","temple_crypt","underwater","none"]){
    const mix=enter(world,12,{...storm,ambience_force_kind});
    assert(!mix.weather_storm && !mix.rain_roof && !mix.rain_canopy);
    if(["underwater","none"].includes(ambience_force_kind)) assert(!mix.weather_thunder);
    else assert(mix.weather_thunder>0 && mix.weather_thunder<room.weather_thunder);
  }
}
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
const swamp={ow_on:true,ow_pos:"bx"};
assert(enter(world,10,swamp).marshland_ambience_wind_birds_shallowwater_reeds);
assert(enter(camp,22,swamp).marsh_insects);
for(const [pos,hour,cold,allowed] of [
  ["bx",11,false,/shore_ducks|wild_(reeds|wings)/],["bx",22,false,/wild_(frogs|reeds)/],
  ["r2",23,true,/wild_reeds/],["hm",10,false,/farm_sheep/],
  ["sj",12,false,/wild_(raven|scree)/],["rf",22,false,/wild_scree/]
]){
  const state={ow_on:true,ow_pos:pos,weather_cold:cold};
  const start=played.length;
  enter(camp,hour,state);
  advance(40);
  assert.strictEqual(played.length,start+1,pos);
  assert(allowed.test(played.at(-1).url),pos);
  enter(camp,hour,{...state,weather_severity:3,weather_wet:true});
  assert(played.at(-1).paused);
  advance(80);
  assert.strictEqual(played.length,start+1);
}
const arch=enter("overworld/valen_reach_alyndra",12,{scenery_subplace:"grey_river_gorge_arch"});
assert(arch.wild_ravine && arch.river_current_stream);
for(const key of ["lark","wings","brush","owl","woodpecker","frogs","reeds","raven","scree"]) for(let i=1;i<=4;i++){
  const name="wild_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
const pitch={ow_on:true,ow_pos:"cp",has_horse:true,has_camp_kit:true,has_tinderbox:true};
for(const flag of ["has_tinderbox","known_fire_bolt","known_prestidigitation","ow_camp_fire_shared"]){
  const fire={ow_on:true,ow_pos:"cp",[flag]:true};
  assert.strictEqual(enter(camp,22,fire).camp_fire,0.42);
  assert.strictEqual(enter(camp,22,{...fire,known_control_flames:true}).camp_fire,0.29);
}
assert(!enter(camp,22,{ow_on:true,ow_pos:"cp",known_control_flames:true}).camp_fire);
for(const [scene,extra] of [
  ["calendar",{choice_subscene_stack:[{name:camp}]}],
  ["overworld/travel_events",{ow_event_id:"share_fire"}],
  ["overworld/travel_events",{ow_event_id:"camp_beasts"}],
  [world,{ow_camp_locked:true,ow_camp_ok:true,locked_ow_camp_page_id:8,page_id:8}]
]){
  const mix=enter(scene,22,{...pitch,...extra});
  assert(mix.camp_fire && !mix.horseback_travel && !mix[walk]);
}
for (const [state,allowed] of [
  [{has_tinderbox:true},/hall_hearth/],
  [{has_camp_kit:true},/camp_(canvas|bedding)/],
  [{has_horse:true,weather_wet:true},/camp_horse_breath/],
  [{has_horse:true},/camp_horse_(breath|graze)/]
]){
  enter(camp,22,{ow_on:true,ow_pos:"cp",...state});
  const start=played.length;
  advance(27);
  assert.strictEqual(played.length,start+1);
  assert(allowed.test(played.at(-1).url));
  const road=enter(world,22,pitch);
  assert(played.at(-1).paused && !road.camp_fire && road.horseback_travel);
}
const forestStart=played.length;
enter(camp,22,{...pitch,ow_pos:"lf"});
let lastCue=-Infinity;
for(let i=0;i<180;i++){
  const before=played.length;
  advance(1);
  if(played.length>before){
    assert(now-lastCue>=12000);
    lastCue=now;
    played.at(-1).ended=true;
  }
}
const heard=played.slice(forestStart).map(el=>el.url);
assert(heard.some(u=>/camp_|hall_hearth/.test(u)) && heard.some(u=>/wild_|wood_branch/.test(u)));
assert(!enter(camp,22,{...pitch,combat_engaged:true}).camp_fire);
for(const key of ["canvas","bedding","horse_graze","horse_breath"]) for(let i=1;i<=4;i++){
  const name="camp_"+key+"_"+i;
  assert(w.AMBIENCE_FILES.includes(name) && fs.existsSync(path.join(root,"ambience",name+".ogg")));
}
{
  vm.runInNewContext(fs.readFileSync(path.join(root,"web/mygame/scenery-data.js"),"utf8"),w);
  function underground(dg_pos,extra={}){
    const dg_table=dg_pos.startsWith("dab_")?"deep_ashstone_barrow":"ashstone_barrow";
    return enter("ruins/"+dg_table,23,{dg_in_run:true,dg_table,dg_pos,...extra});
  }
  const pool=underground("asb_r7"), tunnel=underground("asb_j25"), artery=underground("asb_r8");
  assert(pool.waterfall_ambience>artery.waterfall_ambience && artery.waterfall_ambience>tunnel.waterfall_ambience);
  assert(tunnel.cave_stream>artery.cave_stream && artery.cave_stream>pool.cave_stream);
  let start=played.length;
  advance(25);
  assert.strictEqual(played.length,start+1);
  assert.match(played.at(-1).url,/cave_drip_[1-4]/);
  assert.strictEqual(underground("asb_r8",{combat_engaged:true}).cave_stream,artery.cave_stream*0.45);
  assert(played.at(-1).paused);
  assert(underground("asb_x2").waterfall_ambience);
  assert.deepStrictEqual(Object.keys(underground("asb_x2",{scenery_subplace:"ashstone_barrow_underwater_pool"})),["ambience_undewater"]);
  advance(80);
  for(const pos of ["asb_r5","asb_r6","dab_j6"]){
    const dry=underground(pos);
    assert(!dry.waterfall_ambience && !dry.cave_stream);
    advance(80);
  }
  assert.strictEqual(played.length,start+1);
  assert(underground("dab_j4").cave_stream && !underground("dab_r5").cave_stream);
  enter("alderford/redvein/singing_tunnel",12,{scenery_subplace:"redvein_south_tunnel"});
  advance(25);
  assert.strictEqual(played.length,start+2);
  assert.match(played.at(-1).url,/cave_drip_[1-4]/);
  assert.notStrictEqual(played.at(-1).url,played.at(-2).url);
  for(const [pos,extra,pattern] of [
    ["asb_j27",{},/cave_(grit|draught)/],["asb_j34",{},/cave_grit/],
    ["asb_r1",{},/crypt_stone_settle|cave_draught/],["asb_r10",{},/crypt_stone_settle/],
    ["dab_r1",{},/cave_grit/],["dab_j6",{dab_slab_up:true},/cave_draught/],
    ["dab_r2",{dab_bridge_down:true},/crypt_stone_settle/]
  ]){
    const before=played.length, mix=underground(pos,extra);
    if(pos==="asb_j27") assert(mix.cave_stream>0 && mix.cave_stream<artery.cave_stream);
    else assert(!mix.cave_stream);
    advance(23);
    assert.strictEqual(played.length,before);
    advance(17);
    assert.strictEqual(played.length,before+1,pos);
    assert.match(played.at(-1).url,pattern);
    played.at(-1).ended=true;
    advance(58);
    assert.strictEqual(played.length,before+1);
    underground(pos,{...extra,combat_engaged:true});
    advance(150);
    assert.strictEqual(played.length,before+1);
  }
  delete w.SCENERY_ART;
}
{
  const scene="port_valen/port_valen_silt_conduits";
  const source=fs.readFileSync(path.join(root,"web/mygame/scenes",scene+".txt"),"utf8");
  const positions=Array.from(source.matchAll(/^\*label pvsc_n_([jrx]\d+)\b/gm),m=>m[1]);
  assert.strictEqual(positions.length,18);
  for(const pos of positions){
    const state={dg_in_run:true,dg_table:"silt_conduits",dg_pos:"silt_"+pos};
    const low=enter(scene,18,{...state,time_period:"Dusk",dg_tide:"high"});
    const high=enter(scene,22,{...state,time_period:"Night",dg_tide:"low"});
    assert.notDeepStrictEqual(low,high,pos);
    assert.deepStrictEqual(enter("dungeon",4,{...state,time_period:"Pre-Dawn",choice_subscene_stack:[{name:scene}]}),high);
    assert.deepStrictEqual(enter(scene,10,{...state,time_period:"Morning",dg_dark:true}),low);
    if(["j4","r3","r5","r6","x2","x3","x4"].includes(pos)){
      assert(!low.silt_tide_below && high.silt_tide_below,pos);
      for(const mix of [low,high]) assert(!mix.sewer && !mix.silt_tide && !mix.cave_stream,pos);
    }
    if(pos==="r2") assert(low.silt_tide_below && !high.silt_tide_below && high.silt_tide>0.5);
    if(pos==="r1") assert(high.silt_tide>low.silt_tide);
    const combat=enter(scene,22,{...state,dg_tide:"high",combat_engaged:true});
    for(const key of Object.keys(high)) assert.strictEqual(combat[key],high[key]*0.45);
  }
  const state={dg_in_run:true,dg_table:"silt_conduits",dg_pos:"silt_r1",time_period:"Night"};
  assert.deepStrictEqual(Object.keys(enter(scene,22,{...state,ambience_force_kind:"none"})),[]);
  assert.strictEqual(enter("prologue/alderford",22,{scenery_subplace:"prologue_sewer"}).sewer,1);
}
{
  for(const [scene,scenery_subplace,pattern] of [
    ["Langston/barolo/sour_casks","barolo_wine_cellar",/warehouse_beam/],
    ["port_valen/simeon_penn","generic_domestic_cellar",/home_floorboard/],
    ["prologue/alderford","prologue_granary_undercroft",/cave_drip/]
  ]){
    const mix=enter(scene,12,{scenery_subplace,weather_wet:true});
    assert(mix.cellar_overhead && !mix.warehouse_room && !mix.city_indoor && !mix.rain_roof && !mix.weather_rain,scene);
    assert.strictEqual(!!mix.river_current_stream,scene==="prologue/alderford");
    const start=played.length;
    advance(40);
    assert.strictEqual(played.length,start+1);
    assert.match(played.at(-1).url,pattern);
  }
  const scene="alderford/redvein/singing_tunnel";
  const state={scenery_subplace:"redvein_south_tunnel",rv_st_stage:2};
  const start=played.length;
  enter(scene,12,state);
  advance(2);
  assert.strictEqual(played.length,start+1);
  assert.match(played.at(-1).url,/mine_pick_taps_[1-4]/);
  played.at(-1).ended=true;
  advance(26);
  assert.strictEqual(played.length,start+2);
  assert.notStrictEqual(played.at(-1).url,played.at(-2).url);
  for(const extra of [{rv_st_found_wall:true},{rv_st_gas_burned_player:true},{rv_st_undead_dead:true},{rv_st_stage:3}]){
    enter(scene,12,{...state,...extra});
    assert(played[start+1].paused);
    advance(26);
  }
  assert(played.slice(start+2).every(a=>a.url.includes("cave_drip")));
}
const count=played.length;
enter(camp,23,{ow_on:true,ow_pos:"cp"});
advance(150);
assert.strictEqual(played.length,count);
for(const args of [["Langston/fallowmere/grey_gander",12,{combat_engaged:true}],["Langston/wolves_of_langston_chapter_1",12,{scenery_subplace:"langston_pickled_hen_funeral"}],[ht+"golden_press",12,{scenery_subplace:"ht_gp_yard",weather_severity:3}],["harwick/esthorpe/esthorpe",12,{weather_severity:3,weather_wet:true}],["hartwell/oxworth/oxworth",12,{ambience_force_kind:"village"}],["timbermouth/barleycross/pellam_farm",12,{scenery_subplace:"pellam_cottage"}]]) {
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
