/*
 * OVERWORLD TOOL (2026-12-22, the designer's request): the server half of the Overworld tab, a bespoke replacement for drawing the overworld map in Inkscape.
 * tools/dungeon_plotter.js (the one planning-tools server) hands every /overworld and /api/overworld address to handle() below. The page is tools/overworld_tool.html.
 *
 * BUILT SO FAR: the viewer (the layers of overworld-art/worldmap.svg, the tiles and roads of overworld-data.js, the stamp library), editing tiles and roads with Save,
 * stamping, drawing rivers, lakes and coasts, and writing names.
 * THE INKSCAPE ART IS RETIRED: every wood, hill, mountain, river, lake and coast of it was turned into stamps and drawn water, and the file is now _worldmap_inkscape.svg, which
 * nothing reads. If a worldmap.svg is there again, its layers are shown as a locked background, as they were before.
 *
 * SAVING (saveMap below) edits web/mygame/overworld-data.js in place. The page sends every tile's map fields and every road; only what differs is touched, value by value, so
 * the prose, the other fields and the comments stay as written. Nothing half-right can land: the edited text is run first and must give exactly the tiles and roads asked
 * for, with every other field unchanged; the old file is copied to tools/.overworld-backups/ (the last 30); then check_overworld_map.js runs, and if it finds a
 * problem that was not there before, the old file goes back and the page says why. A file changed on disk since the page read it is refused. A tile whose id is used by any
 * scene or script cannot be removed. A new tile gets placeholder text (stub below), which the page marks until it is rewritten.
 *
 * PLACED STAMPS are saved in web/mygame/overworld-art/stamps.json, one to a line: [file, x, y, height, mirrored, tilt in degrees, width against its picture's own], x and y being the middle of its foot in SVG units (130 to a
 * map unit). tools/gen_overworld_art.js, which every compile runs, bakes them into the game's map picture. tools/overworld_stamp_draw.js is the drawing both share.
 *
 * DRAWN WATER (rivers, lakes, coasts, shorelines) is saved in web/mygame/overworld-art/water.json, one shape to a line, and baked the same way; tools/overworld_water_draw.js has its format.
 * The ocean is worked out from the coasts there, and is not saved.
 *
 * NAMES written across the map are saved in web/mygame/overworld-art/names.json, one to a line; tools/overworld_name_draw.js has the format and the shape of a curved one.
 * They are not baked into the picture: the generator passes them on and the game writes them as text.
 *
 * STAMPS live in overworld-stamps/<group>/<name>.svg (trees, forest, grass, marsh, swamp, moor, downs, farmland, rocks, orchards, quarry, saltmarsh, cliffs, deadwood, snow, dunes, hills, mountains, water, or any new folder). Drop a file there, or use the page's Add button. The page's
 * button writes only into that folder, and it never replaces a file that is already there.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");
const { execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const PAGE = path.join(__dirname, "overworld_tool.html");
const MAP_SVG = path.join(GAME, "overworld-art", "worldmap.svg");
const DATA = path.join(GAME, "overworld-data.js");
const SERVER = 2;   // raise this and NEEDS in the page together when the page comes to need something new from this file: it is only read when the planning tools are started
const FAR = 12000;   // how far from Port Valen anything may be drawn, in SVG units: far past any sensible map, only to catch a slip
const PLACED = path.join(GAME, "overworld-art", "stamps.json");
const WATER = path.join(GAME, "overworld-art", "water.json");
const waterDraw = require("./overworld_water_draw.js");
const NAMES = path.join(GAME, "overworld-art", "names.json");
const nameDraw = require("./overworld_name_draw.js");
const BACKUPS = path.join(__dirname, ".overworld-backups");
const STAMPS = path.join(ROOT, "overworld-stamps");
const KINDS = ["city", "town", "village", "fort", "road", "woodroad", "hills", "forest", "marsh", "plains", "ruin", "cave"];   // check_overworld_map.js KINDS
const FIELDS = ["name", "kind", "x", "y", "territory", "danger"];   // what the page may change on a tile
const NAME = /^[A-Za-z0-9][\w' -]{0,59}$/;   // a stamp's or a group's name: no dots, no slashes, so it cannot leave the folder

function sendJson(res, code, obj) { res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); }
function sendFile(res, file, type) {
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    // a stamp comes from anywhere, and an SVG can hold a script: never let one run
    const head = { "Content-Type": type, "Cache-Control": "no-store" };
    if (type === "image/svg+xml") head["Content-Security-Policy"] = "default-src 'none'; img-src data:; style-src 'unsafe-inline'";
    res.writeHead(200, head);
    res.end(buf);
  });
}

// Run a game data file the way the game does, with a stand-in window, fresh each time so an edit shows on reload.
function runText(text) {
  const win = {};
  vm.runInNewContext(text, { window: win, console });
  return win;
}
function runData(file) { return runText(fs.readFileSync(path.join(GAME, file), "utf8")); }
const versionOf = text => crypto.createHash("sha1").update(text).digest("hex");
function mapData() {
  const text = fs.readFileSync(DATA, "utf8"), OW = runText(text).Overworld, nodes = {};
  Object.keys(OW.nodes).forEach(id => {
    const n = OW.nodes[id];
    nodes[id] = { name: n.name, kind: n.kind, also: n.also, x: n.x, y: n.y, territory: n.territory, danger: n.danger, requires: n.requires || OW.hiddenFlag(id) || undefined, draft: n.info === stub(n.kind).info || undefined };
  });
  const art = runData("overworld-art.js").OVERWORLD_ART || {}, territories = {};
  Object.keys(OW.territories).forEach(t => { territories[t] = OW.territories[t].name; });
  let unit = 130;
  Object.keys(art).forEach(k => { unit = art[k].unit || unit; });
  const placed = fileText(PLACED), water = fileText(WATER), named = fileText(NAMES);
  return { server: SERVER, water: waterDraw.read(water), sea: waterDraw.readSea(water), waterVersion: versionOf(water), stamps: placed ? JSON.parse(placed).stamps.map(t => ({ s: t[0], x: t[1], y: t[2], h: t[3], f: !!t[4], r: t[5] || 0, q: t[6] })) : [], stampsVersion: versionOf(placed), version: versionOf(text), unit, nodes, edges: OW.edges.map(e => ({ a: e[0], b: e[1], miles: e[2], terrain: e[3] || "road" })), names: nameDraw.read(named), namesVersion: versionOf(named), territories, kinds: KINDS, terrains: Object.keys(OW.terrains) };
}

// ---- reading overworld-data.js as text, so an edit can touch one value and nothing else
// The same text with every comment blanked out, position for position, so a search cannot land inside one.
function maskComments(text) {
  let out = "", i = 0;
  while (i < text.length) {
    const c = text[i], two = text.substr(i, 2);
    if (c === '"' || c === "'" || c === "`") { let j = i + 1; while (j < text.length && text[j] !== c) j += text[j] === "\\" ? 2 : 1; out += text.slice(i, j + 1); i = j + 1; }
    else if (two === "//" || two === "/*") { let j = two === "//" ? text.indexOf("\n", i) : text.indexOf("*/", i) + 2; if (j < i) j = text.length; out += text.slice(i, j).replace(/[^\r\n]/g, " "); i = j; }
    else { out += c; i++; }
  }
  return out;
}
// The members of the object or array whose bracket is at `open`: [{ key, from, valFrom, to }] with `to` just past the value, and `close`, the closing bracket's place.
function members(masked, open) {
  const list = []; let i = open + 1, depth = 0, start = -1, colon = -1;
  const end = at => { if (start >= 0) { let to = at; while (/\s/.test(masked[to - 1])) to--; let v = colon < 0 ? start : colon + 1; while (/\s/.test(masked[v])) v++; list.push({ key: colon < 0 ? null : masked.slice(start, colon).trim().replace(/^"|"$/g, ""), from: start, valFrom: v, to }); } start = colon = -1; };
  for (; i < masked.length; i++) {
    const c = masked[i];
    if (/\s/.test(c)) continue;
    if (start < 0 && c !== "," && c !== "}" && c !== "]") start = i;
    if (c === '"' || c === "'" || c === "`") { i++; while (masked[i] !== c) i += masked[i] === "\\" ? 2 : 1; continue; }
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") { if (depth === 0) { end(i); return { list, close: i }; } depth--; }
    else if (depth === 0 && c === ":" && colon < 0) colon = i;
    else if (depth === 0 && c === ",") end(i);
  }
  throw new Error("overworld-data.js: a list is never closed");
}
function table(masked, name) {
  const m = new RegExp("\\bvar " + name + " = [{\\[]").exec(masked);
  if (!m) throw new Error("overworld-data.js has no " + name + " list");
  return members(masked, m.index + m[0].length - 1);
}

// The placeholder text of a new tile: plain land, nothing about people or roads (CONTENT_WORKFLOW.md 2.2).
function stub(kind) {
  const what = { city: "A city", town: "A town", village: "A village", fort: "A fort", road: "A stretch of open road", woodroad: "A road under close trees", hills: "A stretch of hills", forest: "A stretch of forest", marsh: "A stretch of marsh", plains: "A stretch of open grassland", ruin: "A ruin", cave: "A cave" }[kind] || "Open ground";
  return { info: what + ".", here: what + " lies here.", walk: "The way runs on over open ground." };
}
const round2 = v => Math.round(v * 100) / 100;
const pairKey = (a, b) => [a, b].sort().join("|");

// Where a tile's id is written in quotes, in the scenes and the game's scripts (and in the map file itself, outside its own entry and its roads).
function usesOf(id) {
  const hits = [], q = '"' + id + '"';
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name.endsWith(".txt") && fs.readFileSync(f, "utf8").includes(q)) hits.push(path.relative(GAME, f).split(path.sep).join("/"));
    }
  })(path.join(GAME, "scenes"));
  fs.readdirSync(GAME).filter(f => f.endsWith(".js") && f !== "overworld-data.js" && f !== "overworld-art.js").forEach(f => { if (fs.readFileSync(path.join(GAME, f), "utf8").includes(q)) hits.push(f); });
  let text = maskComments(fs.readFileSync(DATA, "utf8"));
  const E = table(text, "EDGES"), N = table(text, "NODES"), me = N.list.find(m => m.key === id);
  E.list.concat(me ? [me] : []).forEach(m => { text = text.slice(0, m.from) + " ".repeat(m.to - m.from) + text.slice(m.to); });
  if (text.includes(q) || new RegExp("[{,]\\s*" + id + "\\s*:").test(text)) hits.push("overworld-data.js (outside its own entry)");
  return hits;
}

// The new text of the file for the tiles and roads wanted, and what changed in words. Throws if anything asked for makes no sense.
function edited(text, tiles, roads, removed) {
  const OW = runText(text).Overworld, masked = maskComments(text), nl = text.includes("\r\n") ? "\r\n" : "\n", cuts = [], done = [];
  const cut = (from, to, by) => cuts.push({ from, to, by });
  const N = table(masked, "NODES"), E = table(masked, "EDGES"), ids = Object.keys(tiles), was = Object.keys(OW.nodes);
  ids.forEach(id => {
    const t = tiles[id], bad = m => { throw new Error((t.name || id) + ": " + m); };
    if (!/^[a-z][a-z0-9_]{0,15}$/.test(id) || id === "constructor") bad("the ID \"" + id + "\" must be lowercase letters and numbers, starting with a letter");
    if (typeof t.name !== "string" || !t.name.trim() || t.name.length > 60 || /[<>\\\r\n]/.test(t.name)) bad("the name is empty, too long, or has a character it cannot hold");
    if (!KINDS.includes(t.kind)) bad("\"" + t.kind + "\" is not a kind");
    if (!OW.territories[t.territory]) bad("\"" + t.territory + "\" is not a territory");
    if (!Number.isInteger(t.danger) || t.danger < 0 || t.danger > 3) bad("danger must be 0 to 3");
    if (!Number.isFinite(t.x) || !Number.isFinite(t.y) || Math.abs(t.x) > 100 || Math.abs(t.y) > 100) bad("it has no proper position");
  });
  const gone = was.filter(id => !tiles[id]);
  if (gone.slice().sort().join() !== (removed || []).filter(id => OW.nodes[id]).sort().join()) throw new Error("the page and the file disagree about which tiles exist; reload the page");
  const seen = {};
  roads.forEach(r => {
    const w = r.a + " to " + r.b;
    if (!tiles[r.a] || !tiles[r.b] || r.a === r.b) throw new Error("the road " + w + " does not join two tiles");
    if (!(Number.isFinite(r.miles) && r.miles > 0 && r.miles <= 500)) throw new Error("the road from " + tiles[r.a].name + " to " + tiles[r.b].name + " needs its miles");
    if (!OW.terrains[r.terrain]) throw new Error("\"" + r.terrain + "\" is not a terrain");
    if (seen[pairKey(r.a, r.b)]) throw new Error("the road " + w + " is there twice");
    seen[pairKey(r.a, r.b)] = r;
  });

  // a whole line goes with the entry on it, its comma and its line end
  const cutLine = m => { let a = m.from, b = m.to; while (/[ \t]/.test(text[a - 1])) a--; if (masked[b] === ",") b++; while (/[ \t]/.test(text[b])) b++; if (text[b] === "\r") b++; if (text[b] === "\n") b++; cut(a, b, ""); };
  const addAt = T => { let last = T.close; while (/\s/.test(masked[last - 1])) last--; const line = text.lastIndexOf("\n", T.close) + 1; if (masked[last - 1] !== "," && masked[last - 1] !== "{" && masked[last - 1] !== "[") cut(last, last, ","); return line; };
  const want = JSON.parse(JSON.stringify(OW.nodes));

  N.list.forEach(m => {
    if (gone.includes(m.key)) { cutLine(m); delete want[m.key]; done.push("removed " + OW.nodes[m.key].name); return; }
    const t = tiles[m.key], old = OW.nodes[m.key], own = members(masked, m.valFrom).list, changed = [];
    FIELDS.forEach(f => {
      if (t[f] === old[f]) return;
      const v = f === "x" || f === "y" ? round2(t[f]) : t[f], at = own.find(o => o.key === f);
      if (!at) throw new Error(old.name + " has no " + f + " line in overworld-data.js to change");
      cut(at.valFrom, at.to, JSON.stringify(v)); want[m.key][f] = v; changed.push(f === "x" || f === "y" ? "position" : f);
    });
    if (changed.length) done.push(t.name + ": " + [...new Set(changed)].join(", "));
  });
  const fresh = ids.filter(id => !OW.nodes[id]);
  if (fresh.length) {
    const at = addAt(N); let add = "";
    fresh.forEach(id => {
      const t = tiles[id], s = stub(t.kind), n = { name: t.name, kind: t.kind, x: round2(t.x), y: round2(t.y), territory: t.territory, danger: t.danger };
      if (!["city", "town", "village", "fort"].includes(t.kind)) n.walk = s.walk;
      n.info = s.info; n.here = s.here; want[id] = n; done.push("added " + t.name);
      const J = JSON.stringify;
      add += ["    " + id + ": {", "      // Added in the Overworld tab: walk, info and here are placeholders. Rewrite them (land and buildings only).", "      name: " + J(n.name) + ", kind: " + J(n.kind) + ", x: " + n.x + ", y: " + n.y + ",",
        "      territory: " + J(n.territory) + ",", "      danger: " + n.danger + ","].concat(n.walk ? ["      walk: " + J(n.walk) + ","] : [], ["      info: " + J(n.info) + ",", "      here: " + J(n.here), "    },"]).join(nl) + nl;
    });
    cut(at, at, add);
  }
  const entry = (a, b, r) => "[" + JSON.stringify(a) + ", " + JSON.stringify(b) + ", " + r.miles + (r.terrain !== "road" ? ", " + JSON.stringify(r.terrain) : "") + "]";
  const label = r => (tiles[r.a] || OW.nodes[r.a]).name + " to " + (tiles[r.b] || OW.nodes[r.b]).name, had = {}, wantRoads = [];
  if (E.list.length !== OW.edges.length) throw new Error("overworld-data.js: the roads could not be read one by one");
  OW.edges.forEach((e, i) => {
    const k = pairKey(e[0], e[1]), r = seen[k]; had[k] = true;
    if (!r) { cutLine(E.list[i]); done.push("removed the road " + label({ a: e[0], b: e[1] })); return; }
    if (r.miles !== e[2] || r.terrain !== (e[3] || "road")) { cut(E.list[i].from, E.list[i].to, entry(e[0], e[1], r)); done.push("road " + label(r) + ": " + r.miles + " mi, " + r.terrain); }
    wantRoads.push([k, r.miles, r.terrain]);
  });
  const more = roads.filter(r => !had[pairKey(r.a, r.b)]);
  if (more.length) { const at = addAt(E); cut(at, at, more.map(r => "    " + entry(r.a, r.b, r) + "," + nl).join("")); more.forEach(r => { wantRoads.push([pairKey(r.a, r.b), r.miles, r.terrain]); done.push("added the road " + label(r)); }); }

  let out = text;
  cuts.map((c, i) => Object.assign(c, { i })).sort((p, q) => q.from - p.from || q.i - p.i).forEach(c => { out = out.slice(0, c.from) + c.by + out.slice(c.to); });
  // the proof: run the new text and compare it with what was asked for
  const now = runText(out).Overworld, flat = o => JSON.stringify(Object.keys(o).sort().map(id => [id, Object.keys(o[id]).sort().map(f => [f, o[id][f]])]));
  if (flat(now.nodes) !== flat(want)) throw new Error("the edited file did not come out as asked (tiles), so nothing was saved");
  if (JSON.stringify(now.edges.map(e => [pairKey(e[0], e[1]), e[2], e[3] || "road"]).sort()) !== JSON.stringify(wantRoads.sort())) throw new Error("the edited file did not come out as asked (roads), so nothing was saved");
  return { text: out, done, fresh };
}

function problems() {
  return new Promise(resolve => execFile(process.execPath, [path.join(__dirname, "check_overworld_map.js")], { cwd: ROOT }, (err, stdout, stderr) => {
    const list = (String(stderr) + String(stdout)).split(/\r?\n/).filter(l => /^\s*FAIL:/.test(l)).map(l => l.replace(/^\s*FAIL:\s*/, ""));
    if (err && !list.length) list.push("check_overworld_map.js stopped: " + String(stderr || err.message).trim().split(/\r?\n/).slice(0, 6).join(" "));
    resolve(list);
  }));
}
function backup(text, name, ext) {
  fs.mkdirSync(BACKUPS, { recursive: true });
  fs.writeFileSync(path.join(BACKUPS, name + "." + new Date().toISOString().replace(/[:.]/g, "-") + ext), text);
  const all = fs.readdirSync(BACKUPS).filter(f => f.startsWith(name + ".")).sort();
  all.slice(0, Math.max(0, all.length - 30)).forEach(f => fs.unlinkSync(path.join(BACKUPS, f)));
}
let saving = false;
async function saveMap(d) {
  if (saving) throw new Error("a save is already running");
  saving = true;
  try {
    const text = fs.readFileSync(DATA, "utf8");
    if (d.version !== versionOf(text)) throw new Error("overworld-data.js was changed outside this page since it was loaded. Reload the page to get the new version (your unsaved changes here will be lost).");
    (d.removed || []).forEach(id => { const u = usesOf(id); if (u.length) throw new Error("the tile \"" + id + "\" cannot be removed: it is used in " + u.slice(0, 4).join(", ") + (u.length > 4 ? " and " + (u.length - 4) + " more" : "")); });
    const r = edited(text, d.tiles || {}, d.edges || [], d.removed);
    if (r.text === text) return { done: [], fresh: [] };
    const before = await problems();
    if (fs.readFileSync(DATA, "utf8") !== text) throw new Error("overworld-data.js changed while saving, so nothing was saved. Reload the page.");
    backup(text, "overworld-data", ".js");
    fs.writeFileSync(DATA, r.text);
    const after = (await problems()).filter(p => !before.includes(p));
    if (after.length) {
      if (fs.readFileSync(DATA, "utf8") === r.text) fs.writeFileSync(DATA, text);
      const lost = [...new Set(after.map(p => (/^no way from (\w+) to/.exec(p) || [])[1]).filter(Boolean))], cutOff = {};
      after.forEach(p => { const m = /^no way from (\w+) to (\w+)/.exec(p); if (m) cutOff[m[1]] = (cutOff[m[1]] || 0) + 1; });
      const most = Math.max(0, ...Object.values(cutOff)), alone = lost.filter(id => cutOff[id] === most && most > 1 || lost.length <= 2);
      const said = after.filter(p => !/^no way from/.test(p)).slice(0, 6);
      if (lost.length) said.unshift("No road reaches: " + alone.map(id => (d.tiles[id] || {}).name || id).slice(0, 8).join(", "));
      throw new Error("Not saved. " + said.join("; "));
    }
    return { done: r.done, fresh: r.fresh.map(id => d.tiles[id].name) };
  } finally { saving = false; }
}

// The map as the page needs it. Comments go, because one in the file holds "--", which a browser's XML reader refuses; Inkscape's own copy of each path from before its
// path effects goes too (6 of the file's 8 MB), since nothing draws it. The file itself is not changed.
function mapSvg() { return !fs.existsSync(MAP_SVG) ? '<svg xmlns="http://www.w3.org/2000/svg"></svg>' : fs.readFileSync(MAP_SVG, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/\sinkscape:original-d="[^"]*"/g, ""); }

function listStamps() {
  if (!fs.existsSync(STAMPS)) return [];
  return fs.readdirSync(STAMPS, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => ({
    group: d.name,
    stamps: fs.readdirSync(path.join(STAMPS, d.name)).filter(f => /\.svg$/i.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map(f => f.replace(/\.svg$/i, ""))
  }));
}
function addStamp(d) {
  const group = String(d.group || ""), name = String(d.name || ""), svg = String(d.svg || "");
  if (!NAME.test(group)) throw new Error("bad group name \"" + group + "\"");
  if (!NAME.test(name)) throw new Error("\"" + name + "\" cannot be a stamp name: use letters, numbers, spaces and dashes");
  if (!/<svg[\s>]/i.test(svg)) throw new Error(name + " is not an SVG file");
  const dir = path.join(STAMPS, group);
  fs.mkdirSync(dir, { recursive: true });
  try { fs.writeFileSync(path.join(dir, name + ".svg"), svg, { flag: "wx" }); }
  catch (e) { if (e.code === "EEXIST") throw new Error("there is already a stamp called \"" + name + "\" in " + group); throw e; }
}

// ---- placed stamps
function fileText(f) { return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : ""; }
function placedFrom(list) {
  if (!Array.isArray(list) || list.length > 100000) throw new Error("there are too many stamps to save");
  const known = {}, r1 = v => Math.round(v * 10) / 10;
  listStamps().forEach(g => g.stamps.forEach(s => { known[g.group + "/" + s] = true; }));
  const lines = list.map(t => {
    if (!Object.prototype.hasOwnProperty.call(known, t.s)) throw new Error("the stamp \"" + t.s + "\" is no longer in overworld-stamps; put the file back or erase the places that use it");
    if (![t.x, t.y, t.h].every(Number.isFinite) || Math.abs(t.x) > FAR || Math.abs(t.y) > FAR || t.h < 2 || t.h > 1000) throw new Error("a " + t.s + " stamp is too far off the map, or too big or small");
    const r = t.r === undefined ? 0 : t.r;
    if (!Number.isFinite(r) || Math.abs(r) > 180) throw new Error("a " + t.s + " stamp has an angle that is not between -180 and 180");
    const q = t.q === undefined || t.q === null ? 1 : Math.round(t.q * 1000) / 1000;
    if (!(q >= 0.1 && q <= 10)) throw new Error("a " + t.s + " stamp is stretched too far");
    return "    " + JSON.stringify([t.s, r1(t.x), r1(t.y), r1(t.h)].concat(q !== 1 ? [t.f ? 1 : 0, r1(r), q] : r ? [t.f ? 1 : 0, r1(r)] : t.f ? [1] : []));
  });
  return "{\n  \"stamps\": [\n" + lines.join(",\n") + "\n  ]\n}\n";
}
// ---- drawn water
const STAMP_NAME = /^[^\\/:*?"<>|.][^\\/:*?"<>|]*\/[^\\/:*?"<>|.][^\\/:*?"<>|]*$/;
// the shoreline a coast carries
function carried(a) {
  if (typeof a !== "object" || typeof a.s !== "string" || !STAMP_NAME.test(a.s) || !fs.existsSync(path.join(STAMPS, a.s + ".svg"))) throw new Error("a coast's shoreline uses a stamp that is not in overworld-stamps");
  if (!(a.w >= 5 && a.w <= 200 && a.g >= 0 && a.g <= 200 && a.z >= 25 && a.z <= 1000 && a.m >= 0 && a.m <= 100 && a.t >= 25 && a.t <= 1000) || ![undefined, 1, -1].includes(a.d)) throw new Error("a coast's shoreline has a setting that is out of range");
  return waterDraw.pack(a);
}
function waterFrom(list, sea) {
  if (!Array.isArray(list) || list.length > 2000) throw new Error("there are too many rivers, lakes and coasts to save");
  const r1 = v => Math.round(v * 10) / 10, lines = list.map(t => {
    if (!waterDraw.ORDER.includes(t.k)) throw new Error("\"" + t.k + "\" is not a river, lake, coast or shoreline");
    const shore = t.k === "shore", c = t.k === "lake" || (t.k === "coast" || shore) && !!t.c, what = "a " + (shore ? "shoreline" : t.k);
    if (!Array.isArray(t.p) || t.p.length < (c ? 3 : 2) || t.p.length > 20000) throw new Error(what + " has too few points, or too many");
    if (!t.p.every(q => Array.isArray(q) && q.length === 2 && q.every(v => Number.isFinite(v) && Math.abs(v) <= FAR))) throw new Error(what + " runs too far off the map");
    if (!Number.isFinite(t.w) || t.w < 1 || t.w > (shore ? 200 : 60)) throw new Error(what + " has a width that is not between 1 and " + (shore ? 200 : 60));
    if (shore && (typeof t.s !== "string" || !STAMP_NAME.test(t.s) || !fs.existsSync(path.join(STAMPS, t.s + ".svg")))) throw new Error("a shoreline uses a stamp that is not in overworld-stamps");
    if (shore && !(t.z >= 25 && t.z <= 1000 && t.m >= 0 && t.m <= 100 && t.t >= 25 && t.t <= 1000)) throw new Error("a shoreline has a stretch, smoothing or thickness that is out of range");
    return "    " + JSON.stringify([t.k, r1(t.w), c ? 1 : 0, t.p.map(q => q.map(r1))].concat(shore ? [t.s, Math.round(t.z), Math.round(t.m), Math.round(t.t)] : t.k === "coast" && t.a ? [carried(t.a)] : []));
  });
  const own = sea ? JSON.stringify(carried(sea)) : "0";
  return "{\n  \"water\": [\n" + lines.join(",\n") + "\n  ]" + (own === JSON.stringify(waterDraw.pack(waterDraw.SEA)) ? "" : ",\n  \"sea\": " + own) + "\n}\n";
}
// ---- names written on the map
function namesFrom(list) {
  if (!Array.isArray(list) || list.length > 2000) throw new Error("there are too many names to save");
  const r1 = v => Math.round(v * 10) / 10, within = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
  const lines = list.map(n => {
    if (typeof n.t !== "string" || !n.t.trim() || n.t.length > 60 || /[<>\\\r\n]/.test(n.t)) throw new Error("a name on the map is empty, too long, or has a character it cannot hold");
    const bad = m => { throw new Error("the name \"" + n.t + "\" " + m); };
    if (!within(n.x, -FAR, FAR) || !within(n.y, -FAR, FAR)) bad("is too far off the map");
    if (!within(n.s, 6, 400) || !within(n.g, 0, 400) || !within(n.b, -180, 180) || !within(n.r, -180, 180) || !within(n.i, 10, 100) || !within(n.len, 0, 60000) || !["land", "water"].includes(n.k)) bad("has a setting that is out of range");
    return "    " + JSON.stringify(nameDraw.pack(Object.assign({}, n, { t: n.t.trim(), x: r1(n.x), y: r1(n.y), s: r1(n.s), g: Math.round(n.g), b: Math.round(n.b), r: r1(n.r), i: Math.round(n.i) })));
  });
  return "{\n  \"names\": [\n" + lines.join(",\n") + "\n  ]\n}\n";
}
// Save: the stamps, the water and the names are checked first, then the tiles and roads are saved, then those three files are written, so a refusal of any leaves all of them as they were.
async function saveAll(d) {
  const jobs = [["water", WATER, d.water, d.waterVersion, waterFrom, "drawn water"], ["stamps", PLACED, d.stamps, d.stampsVersion, placedFrom, "stamps"], ["names", NAMES, d.names, d.namesVersion, namesFrom, "names"]].filter(j => Array.isArray(j[2])).map(([name, file, list, version, make, words]) => {
    const old = fileText(file), text = make(list, d.sea === undefined ? waterDraw.readSea(name === "water" ? old : "") : d.sea), stale = () => new Error(name + ".json was changed outside this page since it was loaded. Reload the page to get the new version (your unsaved changes here will be lost).");
    if (version !== versionOf(old)) throw stale();
    return { name, file, old, text, words, stale, same: old ? text === old : !list.length && !/^  "sea"/m.test(text) };
  }).filter(j => !j.same);
  const r = await saveMap(d);
  jobs.forEach(j => { if (fileText(j.file) !== j.old) throw j.stale(); });
  jobs.forEach(j => {
    if (j.old) backup(j.old, j.name, ".json");
    fs.writeFileSync(j.file, j.text);
    const n = t => t.split("\n").filter(l => /^    \[/.test(l)).map(l => l.replace(/,$/, "")), a = n(j.old), b = n(j.text), sa = new Set(a), sb = new Set(b);
    const add = b.filter(l => !sa.has(l)).length, gone = a.filter(l => !sb.has(l)).length;
    const own = t => (/^  "sea".*$/m.exec(t) || [""])[0]; if (own(j.old) !== own(j.text)) r.done.push("the old coast's shoreline changed");
    if (add || gone) r.done.push(j.words + ": " + [add ? add + " new or changed" : "", gone ? gone + " removed or changed" : ""].filter(Boolean).join(", ") + " (" + b.length + " in all)");
  });
  return r;
}

// Answers the request and returns true, or returns false if the address is not one of this tool's.
function handle(req, res, url, readBody) {
  const p = url.pathname, get = req.method === "GET", post = req.method === "POST";
  if (p !== "/overworld" && !p.startsWith("/overworld/") && !p.startsWith("/api/overworld")) return false;
  try {
    if (get && p === "/overworld") sendFile(res, PAGE, "text/html; charset=utf-8");
    else if (get && p === "/overworld/worldmap") { res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }); res.end(mapSvg()); }
    else if (get && p === "/overworld/stamp") {
      const g = url.searchParams.get("group") || "", n = url.searchParams.get("name") || "";
      const f = path.join(STAMPS, g, n + ".svg");
      if (!f.startsWith(STAMPS + path.sep)) { res.writeHead(403); res.end(); }
      else sendFile(res, f, "image/svg+xml");
    }
    else if (get && p === "/api/overworld") sendJson(res, 200, mapData());
    else if (get && p === "/overworld/stamp_draw.js") sendFile(res, path.join(__dirname, "overworld_stamp_draw.js"), "text/javascript; charset=utf-8");
    else if (get && p === "/overworld/water_draw.js") sendFile(res, path.join(__dirname, "overworld_water_draw.js"), "text/javascript; charset=utf-8");
    else if (get && p === "/overworld/name_draw.js") sendFile(res, path.join(__dirname, "overworld_name_draw.js"), "text/javascript; charset=utf-8");
    else if (get && p === "/api/overworld/stamps") sendJson(res, 200, listStamps());
    else if (post && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) sendJson(res, 403, { error: "only the planning tools' own pages may change anything here" });
    else if (get && p === "/api/overworld/uses") { const id = url.searchParams.get("id") || ""; sendJson(res, 200, /^[a-z][a-z0-9_]*$/.test(id) ? usesOf(id) : []); }
    else if (post && p === "/api/overworld/save") readBody(req).then(saveAll).then(r => sendJson(res, 200, Object.assign({ ok: true }, r))).catch(e => sendJson(res, 400, { error: e.message }));
    else if (post && p === "/api/overworld/stamp") readBody(req).then(d => { addStamp(d); sendJson(res, 200, { ok: true }); }).catch(e => sendJson(res, 400, { error: e.message }));
    else if (post && p === "/api/overworld/open-stamps") {
      fs.mkdirSync(STAMPS, { recursive: true });
      if (process.platform === "win32") execFile("explorer", [STAMPS], () => {});
      sendJson(res, 200, { ok: true });
    }
    else { res.writeHead(404); res.end("not found"); }
  } catch (e) { sendJson(res, 500, { error: e.message }); }
  return true;
}
module.exports = { handle, edited, mapData, saveMap, saveAll, usesOf };
