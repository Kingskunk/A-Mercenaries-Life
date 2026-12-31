#!/usr/bin/env node
/*
 * check_overworld_map.js -- the overworld's tiles and roads live in web/mygame/overworld-data.js (read by the map panel and, through *script, by the scene). The scene lists NO
 * tiles: the panel writes the tile the player picked into ow_dest and presses one fixed option, so the data file is the only place a tile exists. This checks the data is well formed,
 * so a bad entry cannot crash a journey or strand a tile:
 *   1. every road joins two tiles that exist and has a length, and no road is listed twice;
 *   2. the map is one connected piece (every tile can reach every other);
 *   3. no two tiles sit on one spot, and every tile has a name, a kind (one the panel has a colour for), an info line and a "here" line;
 *   4. tile ids are plain lowercase words (they go into a saved variable), and the scene still offers its Travel and camp options and the startup variables it needs;
 *   5. every route comes with its legs (the scene charges a journey leg by leg), and the legs add up to the route's miles and minutes.
 * Run: node tools/check_overworld_map.js        Exit code 1 if anything disagrees.
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");

global.window = {};
require(path.join(GAME, "overworld-data.js"));
require(path.join(GAME, "caravan-data.js"));
require(path.join(GAME, "travel-events-data.js"));
const O = global.window.Overworld;
const scene = fs.readFileSync(path.join(GAME, "scenes", "overworld", "overworld.txt"), "utf8");
const startup = fs.readFileSync(path.join(GAME, "scenes", "startup.txt"), "utf8");
const css = fs.readFileSync(path.join(GAME, "overworldmap.css"), "utf8");

let bad = 0;
function fail(msg) { console.error("  FAIL: " + msg); bad++; }

// road events on a solo journey: every row has an id, tile kinds the map knows, territories that exist, and four weights; the scene has a label for it
const travelScene = fs.readFileSync(path.join(GAME, "scenes", "overworld", "travel_events.txt"), "utf8");
const overworldScene = fs.readFileSync(path.join(GAME, "scenes", "overworld", "overworld.txt"), "utf8");
((O.travelEvents || []).concat((O.campEvents || []).map((e) => Object.assign({ camp: true }, e)))).forEach((e) => {
  if (e.ford && !Object.keys(O.nodes).some((k) => O.nodes[k].ford)) fail("road event " + e.id + " needs a ford tile, and no tile has the ford flag");
  if (!/^[a-z_]+$/.test(String(e.id))) fail("a road event has an id that is not plain lowercase words");
// the kinds a solo event can meet: travel-events-data.js soloEligible (the wagon halt kinds, plus marsh and plains since 2026-12-04)
  (e.kinds || []).forEach((k) => { if (!["road", "forest", "hills", "marsh", "plains"].includes(k)) fail("road event " + e.id + " lists a tile kind it can never happen on: " + k); });
  (e.territories || []).forEach((t) => { if (!O.territories[t]) fail("road event " + e.id + " names a territory that does not exist: " + t); });
  (e.when || []).forEach((w) => { if (!["day", "dusk", "dark"].includes(w)) fail("road event " + e.id + " has a time of day the planner does not know: " + w); });
  if (!Array.isArray(e.weight) || e.weight.length !== 4 || e.weight.some((w) => !Number.isInteger(w) || w < 0)) fail("road event " + e.id + " needs four whole-number weights, one for each danger from 0 to 3");
  if (!new RegExp("^\\*label te_" + e.id + "\\s*$", "m").test(travelScene)) fail("road event " + e.id + " has no *label te_" + e.id + " in overworld/travel_events.txt");
  if (!overworldScene.includes('ow_event_id = "' + e.id + '"')) fail("road event " + e.id + " is not dispatched in overworld.txt ow_event");
});

require(path.join(GAME, "overworld-art.js"));
const ART = global.window.OVERWORLD_ART || {};
(O.features || []).forEach((f) => {
  if (!f.id || !f.name || !f.kind || !f.info) fail("a map feature has no id, name, kind or info (the card text)");
  if (!/^[a-z]+$/.test(f.kind) || !new RegExp("\\.ow-f-" + f.kind + "\\b").test(css)) fail("feature " + f.id + " has kind \"" + f.kind + "\", which overworldmap.css has no .ow-f- colour for");
  const art = ART[f.art];
  if (!art) fail("feature " + f.id + " has art \"" + f.art + "\", which is not in overworld-art.js (draw web/mygame/overworld-art/" + f.art + ".svg and run node tools/gen_overworld_art.js)");
  else if (!(art.baked ? (window.OVERWORLD_RASTER && window.OVERWORLD_RASTER.tiles) : (art.paths && art.paths.length)) || !(art.unit > 0) || !Array.isArray(art.bbox) || art.bbox.length !== 4 || !art.bbox.every(Number.isFinite)) fail("the art of feature " + f.id + " has no paths, no unit or no bounding box");
});
const ids = Object.keys(O.nodes);
// a tile with a "requires" flag is hidden until the flag is true: closed, nothing may route to or through it; open, it must join the map like any other
ids.filter((id) => O.nodes[id].requires).forEach((id) => {
  const flag = O.nodes[id].requires;
  if (!/^[a-z][a-z0-9_]*$/.test(flag)) fail("tile " + id + " requires \"" + flag + "\", which is not a plain flag name");
  global.window.stats = {};
  if (O.isOpen(id)) fail("tile " + id + " is open with its flag unset");
  if (O.route("pv", id).ok || O.route(id, "pv").ok) fail("tile " + id + " can be routed to while hidden");
  O.edges.forEach((e) => { if ((e[0] === id || e[1] === id)) { const other = e[0] === id ? e[1] : e[0]; if (O.nodes[other].requires === undefined && O.route(other, "pv").ok === false) fail("a hidden tile cut " + other + " off from the map"); } });
  global.window.stats = {}; global.window.stats[flag] = true;
  if (!O.isOpen(id)) fail("tile " + id + " stays hidden with its flag set");
});
// a hiddenUntil tile (its own flag or its territory's) is not drawn and not on any road until the flag is true, and startup.txt creates the flag
ids.filter((id) => O.hiddenFlag(id)).forEach((id) => {
  const flag = O.hiddenFlag(id);
  if (!new RegExp("^\\*create " + flag + " false\\s*$", "m").test(startup)) fail("tile " + id + " is hidden until \"" + flag + "\", which startup.txt does not create as false");
  global.window.stats = {};
  if (O.isShown(id) || O.isOpen(id) || O.route("pv", id).ok || O.route(id, "pv").ok) fail("tile " + id + " can be seen or reached while hidden");
  global.window.stats = {}; global.window.stats[flag] = true;
  if (!O.isShown(id)) fail("tile " + id + " stays hidden with its flag set");
});
// with every flag unset, the tiles the player can see still make one map
global.window.stats = {};
{ const open = ids.filter((id) => O.isOpen(id)); open.forEach((id) => { if (!O.route("pv", id).ok) fail("a hidden tile cuts " + id + " off from the map"); }); }
const hiddenFlags = ids.map((id) => O.nodes[id].requires).concat(ids.map((id) => O.hiddenFlag(id))).filter(Boolean);
global.window.stats = {}; hiddenFlags.forEach((f) => { global.window.stats[f] = true; });
ids.forEach((id) => { const n = O.nodes[id]; if (n.ford !== undefined && (n.ford !== true || n.kind !== "road")) fail("tile " + id + " has a ford flag that is not true, or is not on a road tile"); });
const KINDS = ["city", "town", "village", "fort", "road", "woodroad", "hills", "forest", "marsh", "plains", "ruin", "cave"];
const seenEdges = {};
O.edges.forEach((e) => {
  [e[0], e[1]].forEach((id) => { if (!O.nodes[id]) fail("a road joins \"" + id + "\", which is not a tile"); });
  if (!(e[2] > 0)) fail("the road " + e[0] + "-" + e[1] + " has no length");
  if (e[3] !== undefined && !(O.terrains && O.terrains[e[3]])) fail("the way " + e[0] + "-" + e[1] + " has terrain \"" + e[3] + "\", which is not in TERRAIN (" + Object.keys(O.terrains || {}).join(", ") + ")");
  const k = [e[0], e[1]].sort().join("-");
  if (seenEdges[k]) fail("the road " + k + " is listed twice"); seenEdges[k] = true;
});
ids.forEach((a) => ids.forEach((b) => { if (!O.route(a, b).ok) fail("no way from " + a + " to " + b); }));
// Wagons keep to roads (2026-12-31): every caravan line needs a way with no track on it, short enough for the escort.
O.caravanLines.forEach((ln) => {
  const r = O.wagonRoute(ln.from, ln.to), tag = "the wagon line from " + ln.from + " to " + ln.to;
  if (!r.ok) { fail(tag + " has no way by road"); return; }
  if (r.legs.some((l) => l.terrain !== "road")) fail(tag + " leaves the road: " + r.path.join(" > "));
  if (r.legs.length > O.convoyMaxLegs) fail(tag + " is " + r.legs.length + " legs by road, more than the escort's " + O.convoyMaxLegs);
});
const spots = {};
ids.forEach((id) => {
  const n = O.nodes[id], k = n.x + "," + n.y;
  if (!/^[a-z][a-z0-9_]*$/.test(id)) fail("tile id \"" + id + "\" must be a lowercase word (it is stored in a saved variable)");
  if (spots[k]) fail(id + " and " + spots[k] + " sit on one spot"); spots[k] = id;
  ["name", "kind", "info", "here"].forEach((f) => { if (!n[f]) fail("tile " + id + " has no " + f); });
  if (n.climate !== undefined && !(Number.isInteger(n.climate) && n.climate >= -3 && n.climate <= 3)) fail("tile " + id + " has a climate that is not a whole number from -3 to 3");
  ["hereNight", "hereStorm"].forEach((f) => { if (n[f] !== undefined && !(typeof n[f] === "string" && n[f])) fail("tile " + id + " has a " + f + " that is not a sentence"); });
  if (n.also !== undefined && (!KINDS.includes(n.also) || n.also === n.kind)) fail("tile " + id + " has an \"also\" of \"" + n.also + "\", which must be a different kind from " + KINDS.join(", "));
  if (n.water !== undefined && !(typeof n.water === "string" && n.water)) fail("tile " + id + " has a water that is not a short phrase");
  if (n.fish !== undefined && ["river", "lake", "stream"].indexOf(n.fish) < 0) fail("tile " + id + " has a fish that is not river, lake or stream");
  if (n.fish !== undefined && !n.water) fail("tile " + id + " has fish but no water");
  if (["road", "woodroad", "forest", "hills", "marsh", "plains", "ruin", "cave"].includes(n.kind) && !n.walk) fail("tile " + id + " is a " + n.kind + " tile with no walk text, which the caravan escort prints when the line comes in");
  if (n.danger !== undefined && !(Number.isInteger(n.danger) && n.danger >= 0 && n.danger <= 3)) fail("tile " + id + " has a danger of " + n.danger + ", which must be a whole number from 0 to 3");
  if (O.territories && O.territories[n.territory] && O.territories[n.territory].patrol !== undefined && !(Number.isInteger(O.territories[n.territory].patrol) && Math.abs(O.territories[n.territory].patrol) <= 3)) fail("territory " + n.territory + " has a patrol that is not a whole number from -3 to 3");
  if (!n.territory || !(O.territories && O.territories[n.territory])) fail("tile " + id + " has territory \"" + n.territory + "\", which is not in TERRITORIES");
  if (n.kind && !KINDS.includes(n.kind)) fail("tile " + id + " has kind \"" + n.kind + "\", which the panel has no colour for (" + KINDS.join(", ") + ")");
  if (n.kind && !new RegExp("\\.ow-k-" + n.kind + " \\.ow-dot").test(css)) fail("overworldmap.css has no colour for kind \"" + n.kind + "\"");
});
// governments: a territory names the authority its jobs credit (inventory-data.js Insignia), and every tile resolves to a real one
{
  global.window = global;
  require(path.join(GAME, "inventory-data.js"));
  const ids = global.Insignia.ids();
  Object.keys(O.territories).forEach((t) => { if (!ids.includes(O.territories[t].government)) fail("territory " + t + " has government \"" + O.territories[t].government + "\", which is not a recognized Insignia authority (" + ids.join(", ") + ")"); });
  Object.keys(O.nodes).forEach((id) => { if (!ids.includes(O.governmentOf(id))) fail("tile " + id + " resolves to government \"" + O.governmentOf(id) + "\", which is not a recognized Insignia authority"); });
  if (O.governmentOf("lg") !== "gault" || O.governmentOf("tm") !== "scales") fail("governmentOf does not split the Vale (gault) from the Reach (scales)");
}
// weather zones: every zone rolls by a profile calendar.txt knows, every territory, tile override and district names a zone that exists, and startup.txt creates the stats the swap uses
{
  const Z = O.weatherZones || {};
  if (!O.weatherZones || !O.weatherSync) fail("Overworld exports no weatherZones / weatherSync");
  if (!Z[O.defaultWeatherZone]) fail("defaultWeatherZone \"" + O.defaultWeatherZone + "\" is not in WEATHER_ZONES");
  Object.keys(Z).forEach((z) => { if (!(O.weatherProfiles || []).includes(Z[z].profile)) fail("weather zone " + z + " has profile \"" + Z[z].profile + "\", which WEATHER_PROFILES does not list"); });
  Object.keys(O.territories).forEach((t) => { if (!Z[O.territories[t].weather]) fail("territory " + t + " has weather \"" + O.territories[t].weather + "\", which is not in WEATHER_ZONES"); });
  Object.keys(O.nodes).forEach((id) => { if (O.nodes[id].weather !== undefined && !Z[O.nodes[id].weather]) fail("tile " + id + " has weather \"" + O.nodes[id].weather + "\", which is not in WEATHER_ZONES"); });
  Object.keys(O.districtZone || {}).forEach((d) => { if (!Z[O.districtZone[d]]) fail("district " + d + " maps to weather zone \"" + O.districtZone[d] + "\", which is not in WEATHER_ZONES"); });
  ["wx_zone", "wx_slots", "wx_force_zone", "wx_profile", "wx_fresh", "wx_more", "wx_cur", "wx_queue", "wx_hold"].forEach((v) => { if (!new RegExp("^\\*create " + v + " ", "m").test(startup)) fail("startup.txt does not create " + v); });
  // the swap: leaving a zone parks its weather, coming back loads it, and a first visit carries the weather across
  const st = { ow_on: true, ow_pos: "fg", wx_zone: "reach", wx_slots: "", weather: "Rain", weather_tomorrow: "Fog", forecast_missed: false, rain_streak: 2, dry_streak: 0 };
  if (O.weatherSync(st)) fail("weatherSync swapped on a tile in the zone the stats already belong to");
  st.ow_pos = "wv"; if (!O.weatherSync(st) || st.wx_zone !== "vale" || st.weather !== "Rain") fail("weatherSync did not move the player into a zone entered for the first time");
  if (st.wx_fresh !== true || st.wx_profile !== "open_country") fail("weatherSync did not flag a first visit as wx_fresh with the zone's profile");
  st.wx_fresh = false;   // calendar.txt wx_fresh_roll clears it
  st.weather = "Clear"; st.weather_tomorrow = "Overcast"; st.rain_streak = 0; st.ow_pos = "fg"; O.weatherSync(st);
  if (st.wx_zone !== "reach" || st.weather !== "Rain" || st.weather_tomorrow !== "Fog" || st.rain_streak !== 2) fail("weatherSync did not bring a parked zone back as it was left");
  st.ow_pos = "lg"; O.weatherSync(st); if (st.weather !== "Clear" || st.weather_tomorrow !== "Overcast" || st.rain_streak !== 0) fail("weatherSync did not bring the Vale back as it was left");
  // the daily roll's plumbing: begin holds the player's weather aside and queues the parked zones, next loads each one (and parks it again), and the last next puts the player's own weather back
  const rt = { ow_on: true, ow_pos: "lg", wx_zone: "vale", wx_profile: "temperate", wx_slots: JSON.stringify({ reach: { weather: "Fog", tomorrow: "Rain", missed: true, rain: 0, dry: 3 } }), weather: "Clear", weather_tomorrow: "Overcast", forecast_missed: false, rain_streak: 0, dry_streak: 1 };
  O.weatherRollBegin(rt); O.weatherRollNext(rt);
  if (!rt.wx_more || rt.wx_cur !== "reach" || rt.weather !== "Fog" || rt.weather_tomorrow !== "Rain" || rt.forecast_missed !== true || rt.dry_streak !== 3) fail("weatherRollNext did not load the parked zone into the weather globals");
  rt.weather = "Rain"; rt.weather_tomorrow = "Clear"; rt.dry_streak = 4;   // what the day step would have done to it
  O.weatherRollNext(rt);
  const parked = JSON.parse(rt.wx_slots).reach;
  if (rt.wx_more || rt.wx_hold !== "" || rt.wx_cur !== "" || rt.weather !== "Clear" || rt.weather_tomorrow !== "Overcast" || rt.dry_streak !== 1 || rt.forecast_missed !== false) fail("weatherRollNext did not put the player's own weather back after the last zone");
  if (!parked || parked.weather !== "Rain" || parked.tomorrow !== "Clear" || parked.dry !== 4) fail("weatherRollNext did not park the rolled zone's new weather");
  const none = { wx_zone: "reach", wx_slots: "", weather: "Fog", weather_tomorrow: "Fog" };
  O.weatherRollBegin(none); O.weatherRollNext(none);
  if (none.wx_more || none.weather !== "Fog") fail("weatherRollNext changed the weather when no zone is parked");
}
if (!/\*set ow_pos "[a-z0-9_]+"|\*create ow_pos "([a-z0-9_]+)"/.test(startup)) fail("startup.txt does not create ow_pos");
const start = (startup.match(/^\*create ow_pos "([a-z0-9_]+)"/m) || [])[1];
if (start && !O.nodes[start]) fail("startup.txt starts ow_pos on \"" + start + "\", which is not a tile");
["ow_dest", "ow_trip_ok", "ow_trip_locked", "locked_ow_trip_page_id", "ow_legs", "ow_leg_i", "ow_leg_minutes", "ow_leg_pace", "ow_exposure_pct", "ow_can_camp", "ow_camp_ok", "ow_camp_mode", "ow_camp_minutes", "ow_dawn_ok", "ow_dawn_hours", "ow_camp_wet", "ow_camp_locked", "locked_ow_camp_page_id", "exposure_camping", "rations_eaten_last", "ow_water", "ow_fish", "climate_shift"].forEach((v) => { if (!new RegExp("^\\*create " + v + " ", "m").test(startup)) fail("startup.txt does not create " + v); });
if (!/# Travel to the tile you picked on the map\./.test(scene)) fail("overworld.txt has lost its one Travel option (the panel presses it)");
if (!/# Make camp\./.test(scene)) fail("overworld.txt has lost its camp option (the panel presses it)");
ids.forEach((a) => ids.forEach((b) => {
  const r = O.route(a, b);
  if (!r.ok) return;
  const m = r.legs.reduce((t, l) => t + l.miles, 0), t = r.legs.reduce((x, l) => x + l.minutes, 0);
  if (r.legs.length !== r.path.length - 1 || m !== r.miles || t !== r.minutes) fail("the legs of " + a + " to " + b + " do not add up to the route");
}));
// the sidebar's quest log: every wagon line of CARAVAN_LINES, once taken (hall_escort.txt es_accept copies the line's facts to rj_escort_*), must show exactly one "Wagon Escort to <destination>" entry, before the caravan
// rolls and on the road, and none after the term is over. The log has one data-driven entry for them all (quest-data.js hall_escort), so a new line needs nothing there.
{
  global.window = global;
  require(path.join(GAME, "quest-data.js"));
  const live = (st) => global.QUESTLOG.filter((q) => /^hall_escort/.test(q.id) && q.active(st));
  const text = (v, st) => (typeof v === "function" ? v(st) : v);
  O.caravanLines.forEach((ln) => {
    const L = O.caravanLine(ln.from, ln.dow), tag = "wagon line " + ln.from + " to " + ln.to;
    if (L.to !== ln.to) { fail(tag + " is not what caravanLine returns for its own day"); return; }
    const st = { campaign_day: 5, rj_escort_stage: "active", rj_escort_from: ln.from, rj_escort_to: L.to, rj_escort_dest_name: L.destName, rj_escort_place_text: L.placeText, rj_escort_opens: L.opens, rj_escort_until: 6, rj_escort_road: false };
    let q = live(st);
    if (q.length !== 1) { fail(tag + " shows " + q.length + " sidebar quest entries before the caravan rolls (want 1)"); return; }
    if (text(q[0].title, st) !== "Wagon Escort to " + O.nodes[ln.to].name) fail(tag + " is titled \"" + text(q[0].title, st) + "\" in the sidebar");
    if (!text(q[0].place, st) || /undefined|NaN/.test(text(q[0].place, st))) fail(tag + " has a broken second line in the sidebar: " + text(q[0].place, st));
    st.rj_escort_road = true; st.campaign_day = 7;
    q = live(st); if (q.length !== 1 || /undefined|NaN/.test(text(q[0].place, st))) fail(tag + " does not show once on the road");
    st.rj_escort_road = false; st.campaign_day = 9;
    if (live(st).length) fail(tag + " is still in the sidebar after its term");
    // every yard's lot door reads the same table: the lot shows on the day of each of its lines, and on no other day
    const days = ["Ironday", "Tideday", "Marketday", "Hearthday", "Forgeday", "Greyday", "Hallowday"];
    days.forEach((d) => {
      const want = O.caravanLines.some((x) => x.from === ln.from && x.dow === d), got = O.lotShows({ rj_escort_stage: "none", day_of_week: d }, ln.from);
      if (want !== got) fail(tag + ": lotShows says " + got + " on " + d + ", the table says " + want);
    });
  });
}
if (!/# Deliver \$\{crs1_item\}/.test(scene)) fail("overworld.txt has lost its courier Deliver options (the panel offers them as buttons; radiant/hall_courier.txt)");
if (/\*set ow_dest "/.test(scene)) fail("overworld.txt sets ow_dest by hand: the panel writes it, and the scene lists no tiles");

if (bad) { console.error(bad + " problem(s)"); process.exit(1); }
console.log("overworld map: " + ids.length + " tiles, " + O.edges.length + " roads, data well formed, scene and startup.txt agree. OK.");
