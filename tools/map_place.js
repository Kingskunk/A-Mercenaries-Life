#!/usr/bin/env node
/*
 * map_place.js -- a placement sheet for new overworld tiles (2026-12-03). It draws one region of the real map to a PNG and tests numbered pins against the real
 * terrain shapes before anything is written into overworld-data.js.
 *
 * WHY. A new tile is just an x,y in overworld-data.js, and a guessed x,y can land in the sea or on a mountain block. The tile is only checked after it ships, and the
 * map art alone can't be checked by eye. This tool draws a picture of the region you're working in: the baked terrain art (OVERWORLD_RASTER), every tile and road
 * now on the map, a labelled coordinate grid, and your trial pins. It also checks each pin against the stamps and drawn water of the Overworld tab, web/mygame/overworld-art/ (inside
 * water, a mountain range, a forest, hills, near a river, and so on). For each pin it lists the nearest tiles, with road miles at the local scale.
 * Look at the picture, move the pins, and run it again. It writes nothing in the game.
 *
 * Run: node tools/map_place.js [where] [--try=PINS] [--out=file.png] [--px=N]
 *   where      --region=reach   the Valen Reach (Scales tiles)        --region=vale   the Western Vale (Gault tiles)      --region=all   everything
 *              --around=sj      a box round one tile (--around=sj:3 for 3 map units each way; 2.5 if left out)
 *              --box=x0,y0,x1,y1  any box, in map units
 *              (default: --region=reach)
 *   --try      pins as x,y separated by spaces or semicolons, each optionally  name=x,y@spur:kind  -- --try="3.1,-2.4 Old_Mine=4,-1.2@rv:cave". The name (underscores
 *              for spaces) is drawn under the token at the game's size; @spur is the tile its road runs to (drawn dashed, and checked); :kind sets the token size
 *              A name ending in ! (Harrow_Keep!=...) is an agreed spot that --find never moves.
 *   --find[=r] move each pin to the nearest spot within r map units (1 if left out) that passes every check below; pins are placed in order. Seconds a pin on open ground, minutes where the ground near the pin is mostly bad
 *   --px       pixels per map unit (default: fit the long side to about 1800 px)
 *   --out      where to save the PNG (default: the system temp folder, map_place/<region>.png); the path is printed
 *
 * COORDINATES. Map units, as in overworld-data.js: Port Valen is 0,0, east is +x, SOUTH is +y, 130 SVG units to a unit. The grid has a thin line every half unit and a
 * labelled line every whole unit. Scale differs by region (about 6.5 miles a unit round Langston), so the miles the report suggests come from the roads near each pin.
 *
 * VERDICTS. BLOCKED: in water (the sea, a lake, the shoreline) or on a mountain drawing. CHECK: among the mountain drawings, on the coastline or a river line, or any spacing
 * problem. OK otherwise, with the ground it sits on (forest, hills, foot of the range, by the river).
 *
 * SPACING (2026-12-03, the user's point: a site that looks roomy on a small sheet covers its neighbour's name in the panel). Tokens, names and roads are drawn and measured
 * at the panel's own size in SVG units (overworldmap.js: radius 15-26, the name 15px under it, roads 6 wide), so a long name is wide: 20 letters is about 1.5 map units.
 * Problems (CHECK, and --find avoids them): its token or name box overlapping any tile's or pin's token or name box; a road running under its token (it would read as a stop
 * on that road); its spur road too short to see, running under another tile's token, crossing a road, or crossing a mountain drawing, a lake or the sea.
 * Notes only: a road passing under a name, which the shipped map already does (the name has a halo). The shipped map measured: nearest tiles 0.58 units apart at least,
 * 0.92 at the median, 6 name/token pairs touching. Keep names short; put a site beside or above the tile its spur runs to rather than straight below it.
 *
 * Chrome: started here headless with its own profile and stopped by its own process handle only (CHROME=... if it isn't in the usual place). Needs Node 22+ (WebSocket).
 */
const fs = require("fs"), path = require("path"), os = require("os");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const ART_DIR = path.join(GAME, "overworld-art");
const UNIT = 130;
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BLOCK = ["water", "range"];
const CROWD = 0.25;

const arg = (k) => { const a = process.argv.find((x) => x.indexOf("--" + k + "=") === 0); return a ? a.slice(k.length + 3) : null; };
global.window = global;
require(path.join(GAME, "overworld-data.js"));
require(path.join(GAME, "overworld-art.js"));
const OW = global.Overworld, RASTER = global.OVERWORLD_RASTER;
const N = OW.nodes, E = OW.edges;

// ---------------------------------------------------------------- the region
function boxOf(ids, pad) {
  let b = [Infinity, Infinity, -Infinity, -Infinity];
  ids.forEach((id) => { const n = N[id]; b = [Math.min(b[0], n.x), Math.min(b[1], n.y), Math.max(b[2], n.x), Math.max(b[3], n.y)]; });
  return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
}
let region = "reach", box;
if (arg("box")) { box = arg("box").split(",").map(Number); region = "box"; if (box.length !== 4 || box.some((v) => !Number.isFinite(v))) die("--box needs x0,y0,x1,y1"); }
else if (arg("around")) {
  const [id, r] = arg("around").split(":"); if (!N[id]) die("no tile \"" + id + "\""); const rad = Number(r) || 2.5;
  box = [N[id].x - rad, N[id].y - rad, N[id].x + rad, N[id].y + rad]; region = "around-" + id;
} else {
  region = arg("region") || "reach";
  const terr = { reach: "scales", vale: "gault" }[region];
  if (region === "all") box = boxOf(Object.keys(N), 1);
  else if (terr) box = boxOf(Object.keys(N).filter((id) => N[id].territory === terr), 1.2);
  else die("--region is reach, vale or all");
}
box = [Math.min(box[0], box[2]), Math.min(box[1], box[3]), Math.max(box[0], box[2]), Math.max(box[1], box[3])];
const bw = box[2] - box[0], bh = box[3] - box[1];
const PX = Number(arg("px")) || Math.min(260, 1800 / Math.max(bw, bh));
const W = Math.round(bw * PX), H = Math.round(bh * PX);

// ---------------------------------------------------------------- the pins
// name=x,y@spur:kind -- the name (underscores read as spaces) is drawn under the token at the game's size, @spur is the tile its road runs to, :kind sets the token size
const FIND = arg("find") !== null ? (Number(arg("find")) || 1) : (process.argv.includes("--find") ? 1 : 0);
const pins = [];
(arg("try") || "").split(/[\s;]+/).filter(Boolean).forEach((tok, i) => {
  const m = /^(?:([^=]+)=)?(-?[\d.]+),(-?[\d.]+)(?:@(\w+))?(?::(\w+))?$/.exec(tok);
  if (!m) die("a pin must be x,y or name=x,y, optionally followed by @tile and :kind, not \"" + tok + "\"");
  if (m[4] && !N[m[4]]) die("pin \"" + tok + "\": no tile \"" + m[4] + "\" to run a road to");
  const fixed = /!$/.test(m[1] || "");
  pins.push({ n: i + 1, fixed, name: (m[1] || "").replace(/!$/, "").replace(/_/g, " "), x: Number(m[2]), y: Number(m[3]), spur: m[4] || "", kind: m[5] || "site" });
});

// ---------------------------------------------------------------- the game's own sizes (overworldmap.js), in SVG units, so the sheet shows what the panel will
// A token's radius by kind; a fort is a square of the same half-width. The name sits at y + big + 20 (15px text); overworldmap.js keeps its mile labels off
// [x +- (big + 9)] round the token and [x +- (len * 4.6 + 6), y + big + 4 .. y + big + 28] for the name, and the same two boxes are what must not overlap here.
const BIG = (kind) => kind === "city" ? 26 : kind === "town" ? 22 : (kind === "village" || kind === "fort") ? 18 : 15;
const ROAD_W = 6, GAP = 8;   // road line width; the clear space wanted between two boxes
function boxesOf(name, kind, x, y) {
  const big = BIG(kind), half = String(name).length * 4.6 + 6;
  return [{ what: "token", r: [x - big - 9, y - big - 9, x + big + 9, y + big + 9] }, { what: "name", r: [x - half, y + big + 4, x + half, y + big + 28] }];
}
const overlap = (a, b, pad) => a[0] - pad < b[2] && a[2] + pad > b[0] && a[1] - pad < b[3] && a[3] + pad > b[1];
// does the segment p-q pass through rectangle r (grown by pad)?
function segHitsRect(p, q, r, pad) {
  const R = [r[0] - pad, r[1] - pad, r[2] + pad, r[3] + pad];
  let t0 = 0, t1 = 1; const dx = q[0] - p[0], dy = q[1] - p[1];
  for (const [pp, qq] of [[-dx, p[0] - R[0]], [dx, R[2] - p[0]], [-dy, p[1] - R[1]], [dy, R[3] - p[1]]]) {
    if (pp === 0) { if (qq < 0) return false; continue; }
    const t = qq / pp; if (pp < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
  }
  return true;
}
function segsCross(a, b, c, d) {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
}

function die(msg) { console.error("map_place: " + msg); process.exit(1); }

// ---------------------------------------------------------------- the terrain shapes, straight from the SVGs (baked features ship no paths in overworld-art.js)
function attrs(tag) { const o = {}; const re = /([\w:-]+)\s*=\s*"([^"]*)"/g; let t; while ((t = re.exec(tag))) o[t[1]] = t[2]; return o; }
function slug(label) { return String(label).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
function topGroups(src) {
  const out = []; const re = /<g\b([^>]*?)(\/?)>/g; let t;
  while ((t = re.exec(src))) {
    if (t[2] === "/") continue;
    const a = attrs(t[1]), innerStart = re.lastIndex;
    const re2 = /<(\/?)g\b[^>]*?(\/?)>/g; re2.lastIndex = re.lastIndex; let t2, d = 1;
    while ((t2 = re2.exec(src))) { if (t2[2] === "/") continue; d += t2[1] ? -1 : 1; if (d === 0) break; }
    if (!t2) break;
    out.push({ a, inner: src.slice(innerStart, t2.index) });
    re.lastIndex = re2.lastIndex;
  }
  return out;
}
// the group's own Title (its kind), skipping the titles Inkscape writes inside its child shapes
function ownTitle(inner) {
  const re = /<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g; let t, depth = 0;
  while ((t = re.exec(inner))) {
    if (t[2] === "title" && !t[1] && depth === 0) { const end = inner.indexOf("</title>", re.lastIndex); return end < 0 ? "" : inner.slice(re.lastIndex, end).trim().toLowerCase().replace(/[^a-z0-9]+/g, ""); }
    if (t[4] === "/") continue;
    depth += t[1] ? -1 : 1;
  }
  return "";
}
const shapes = [], stamps = [];   // { key, name, kind, d, t }; the placed stamps
fs.readdirSync(ART_DIR).filter((f) => f.endsWith(".svg") && f.charAt(0) !== "_").forEach((f) => {
  topGroups(fs.readFileSync(path.join(ART_DIR, f), "utf8")).forEach((g) => {
    if (g.a.id === "guide" || g.a.id === "places") return;
    const label = g.a["inkscape:label"] || g.a.label || "";
    const key = slug(label);
    const art = key && global.OVERWORLD_ART[key];
    const kind = (art && art.kind) || ownTitle(g.inner) || "area";
    const gt = g.a.transform || "";
    const re = /<path\b([^>]*?)\/?>/g; let p;
    while ((p = re.exec(g.inner))) {
      const a = attrs(p[1]); if (!a.d) continue;
      shapes.push({ key: key || "(scenery)", name: (art && art.name) || label, kind, d: a.d, t: (gt + " " + (a.transform || "")).trim(), ridge: /ridge/.test(a.class || "") });
    }
  });
});

// the rivers, lakes and coasts drawn in the Overworld tab, and its stamps
{
  const at = (f) => path.join(ART_DIR, f), WD = require("./overworld_water_draw.js");
  if (fs.existsSync(at("water.json"))) WD.read(fs.readFileSync(at("water.json"), "utf8")).forEach((s) => WD.parts(s).forEach((q) => shapes.push({ key: "drawn-" + s.k, name: "drawn " + s.k, kind: q.kind, d: WD.path(s), t: "", ridge: false, isle: s.k === "coast" && s.c, bottom: WD.bounds(s)[3] })));
  if (fs.existsSync(at("stamps.json"))) JSON.parse(fs.readFileSync(at("stamps.json"), "utf8")).stamps.forEach((t) => stamps.push({ s: t[0], x: t[1], y: t[2], h: t[3], f: !!t[4], r: t[5] || 0, q: t[6] }));
  // one shape for each kind of stamp, with no path: HIT_JS measures the ink itself
  if (stamps.length) [["range", "mountains"], ["hills", "hills"], ["forest", "trees"], ["marsh", "marsh"], ["swamp", "swamp"], ["moor", "moor"], ["downs", "downs"], ["farmland", "farmland"], ["rocks", "rocks"], ["saltmarsh", "saltmarsh"], ["dunes", "dunes"], ["orchards", "orchards"], ["cliffs", "cliffs"], ["quarry", "quarry"], ["deadwood", "deadwood"], ["snow", "snow"]].forEach(([kind, name]) => shapes.push({ key: "stamped", name: "stamped " + name, kind, d: "", t: "", ridge: false, stamped: true }));
}

// ---------------------------------------------------------------- the sheet
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const f2 = (v) => Math.round(v * 100) / 100;
const KCOL = { city: "#8c4a12", town: "#a9662a", village: "#8d7a3f", fort: "#7d3b32", road: "#7a6850", hills: "#6b4c7a", woodroad: "#5f6b35", forest: "#456b45", marsh: "#5a6e66", plains: "#a89c5c", ruin: "#9a8c74", cave: "#4a423b", site: "#4a423b" };
function sheetSvg() {
  const vb = [box[0] * UNIT, box[1] * UNIT, bw * UNIT, bh * UNIT];
  const u = UNIT / PX;   // SVG units per screen pixel, so strokes and text stay the same size at any zoom
  let s = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" + W + "\" height=\"" + H + "\" viewBox=\"" + vb.join(" ") + "\">";
  s += "<rect x=\"" + vb[0] + "\" y=\"" + vb[1] + "\" width=\"" + vb[2] + "\" height=\"" + vb[3] + "\" fill=\"#ddcdab\"/>";
  if (RASTER) {
    const cols = Math.ceil(RASTER.pw / RASTER.tile), n = RASTER.w / RASTER.pw, pic = (u, x, y, w, h) => { if (u) s += "<image href=\"" + u + "\" x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" preserveAspectRatio=\"none\"/>"; };
    pic(RASTER.wash, RASTER.x, RASTER.y, RASTER.w, RASTER.h);
    RASTER.tiles.forEach((u, i) => { const x = (i % cols) * RASTER.tile, y = Math.floor(i / cols) * RASTER.tile; pic(u, RASTER.x + x * n, RASTER.y + y * n, Math.min(RASTER.tile, RASTER.pw - x) * n, Math.min(RASTER.tile, RASTER.ph - y) * n); });
  }
  // grid
  for (let gx = Math.ceil(box[0] * 2) / 2; gx <= box[2]; gx += 0.5) {
    const whole = Math.abs(gx - Math.round(gx)) < 1e-9;
    s += "<line x1=\"" + gx * UNIT + "\" y1=\"" + vb[1] + "\" x2=\"" + gx * UNIT + "\" y2=\"" + (vb[1] + vb[3]) + "\" stroke=\"#2a4a7a\" stroke-opacity=\"" + (whole ? 0.45 : 0.18) + "\" stroke-width=\"" + u * (whole ? 1.2 : 0.8) + "\"/>";
    if (whole) s += "<text x=\"" + (gx * UNIT + 3 * u) + "\" y=\"" + (vb[1] + 13 * u) + "\" font-size=\"" + 12 * u + "\" fill=\"#1d3a66\" font-family=\"sans-serif\" font-weight=\"bold\">x " + gx + "</text>";
  }
  for (let gy = Math.ceil(box[1] * 2) / 2; gy <= box[3]; gy += 0.5) {
    const whole = Math.abs(gy - Math.round(gy)) < 1e-9;
    s += "<line x1=\"" + vb[0] + "\" y1=\"" + gy * UNIT + "\" x2=\"" + (vb[0] + vb[2]) + "\" y2=\"" + gy * UNIT + "\" stroke=\"#2a4a7a\" stroke-opacity=\"" + (whole ? 0.45 : 0.18) + "\" stroke-width=\"" + u * (whole ? 1.2 : 0.8) + "\"/>";
    if (whole) s += "<text x=\"" + (vb[0] + 3 * u) + "\" y=\"" + (gy * UNIT - 3 * u) + "\" font-size=\"" + 12 * u + "\" fill=\"#1d3a66\" font-family=\"sans-serif\" font-weight=\"bold\">y " + gy + "</text>";
  }
  (global.OVERWORLD_NAMES || []).forEach((n, i) => { s += "<g transform=\"translate(" + n.x + " " + n.y + ") rotate(" + n.r + ")\" font-family=\"Georgia, serif\" font-weight=\"bold\" font-size=\"" + n.s + "\" letter-spacing=\"" + n.g + "\"><path id=\"mapname" + i + "\" fill=\"none\" d=\"" + n.d + "\"/><text text-anchor=\"middle\" fill=\"" + (n.k === "water" ? "#44606b" : "#6d5942") + "\" fill-opacity=\"" + n.i + "\"><textPath href=\"#mapname" + i + "\" startOffset=\"" + n.o + "\">" + esc(n.t) + "</textPath></text></g>"; });
  // Roads, tokens and names are drawn at the game's own size in SVG units (overworldmap.js / overworldmap.css), so crowding looks the way it will in the panel.
  const road = (ax, ay, bx, by, col, dash) => "<line x1=\"" + ax + "\" y1=\"" + ay + "\" x2=\"" + bx + "\" y2=\"" + by + "\" stroke=\"" + col + "\" stroke-width=\"" + ROAD_W + "\" stroke-linecap=\"round\"" + (dash ? " stroke-dasharray=\"" + dash + "\"" : "") + "/>";
  E.forEach((e) => {
    const a = N[e[0]], b = N[e[1]]; if (!a || !b) return;
    const terr = e[3] || "road";
    s += road(a.x * UNIT, a.y * UNIT, b.x * UNIT, b.y * UNIT, "#4a3a2a", terr === "road" ? "" : terr === "track" ? "4 8" : "2 11");
    s += "<text x=\"" + (a.x + b.x) / 2 * UNIT + "\" y=\"" + ((a.y + b.y) / 2 * UNIT - 8) + "\" font-size=\"13\" font-weight=\"600\" fill=\"#5a4632\" font-family=\"sans-serif\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#ddcdab\" stroke-width=\"3\">" + e[2] + " mi</text>";
  });
  pins.forEach((p) => { if (p.spur) s += road(p.x * UNIT, p.y * UNIT, N[p.spur].x * UNIT, N[p.spur].y * UNIT, "#9a3a1a", "10 6"); });
  const token = (x, y, kind, col, label, ink) => {
    const big = BIG(kind);
    // the ruin and cave marks, the same shapes as overworldmap.js wildShape
    const P = (pts) => "M" + pts.map((q) => (x + q[0] * big).toFixed(1) + "," + (y + q[1] * big).toFixed(1)).join(" L") + " Z";
    let t = kind === "fort" ? "<rect x=\"" + (x - big) + "\" y=\"" + (y - big) + "\" width=\"" + big * 2 + "\" height=\"" + big * 2 + "\" rx=\"4\""
      : kind === "ruin" ? "<path d=\"" + P([[-1, 1], [-1, -1], [-0.45, -1], [-0.45, -0.6], [0.05, -0.6], [0.05, -0.85], [0.4, -0.85], [0.55, -0.35], [1, -0.15], [1, 1]]) + "\""
      : kind === "cave" ? "<path d=\"M" + (x - big) + "," + (y + big * 0.8) + " L" + (x - big) + "," + y + " A" + big + "," + big + " 0 0 1 " + (x + big) + "," + y + " L" + (x + big) + "," + (y + big * 0.8) + " Z\""
      : "<circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + big + "\"";
    t += " fill=\"" + col + "\" stroke=\"#f0e4c8\" stroke-width=\"3\"/>";
    return t + "<text x=\"" + x + "\" y=\"" + (y + big + 20) + "\" font-size=\"15\" font-weight=\"600\" fill=\"" + ink + "\" font-family=\"sans-serif\" text-anchor=\"middle\" paint-order=\"stroke\" stroke=\"#ead9b6\" stroke-width=\"4\">" + esc(label) + "</text>";
  };
  Object.keys(N).forEach((id) => { const n = N[id]; s += token(n.x * UNIT, n.y * UNIT, n.kind, KCOL[n.kind] || "#555", n.name, "#2b2016"); });
  // the id of each tile, small and above the token, to type into --around and @spur
  Object.keys(N).forEach((id) => { const n = N[id]; s += "<text x=\"" + n.x * UNIT + "\" y=\"" + (n.y * UNIT - BIG(n.kind) - 5) + "\" font-size=\"" + Math.max(9, 10 * u) + "\" fill=\"#1d3a66\" font-family=\"sans-serif\" text-anchor=\"middle\">" + id + "</text>"; });
  pins.forEach((p) => {
    const x = p.x * UNIT, y = p.y * UNIT, col = p.verdict === "BLOCKED" ? "#c01818" : p.verdict === "CHECK" ? "#d88a00" : "#1a7a2a";
    s += token(x, y, p.kind, col, p.name || (f2(p.x) + "," + f2(p.y)), col);
    s += "<text x=\"" + x + "\" y=\"" + (y + 5) + "\" font-size=\"14\" fill=\"#fff\" font-family=\"sans-serif\" font-weight=\"bold\" text-anchor=\"middle\">" + p.n + "</text>";
    (p.clash || []).forEach((r) => { s += "<rect x=\"" + r[0] + "\" y=\"" + r[1] + "\" width=\"" + (r[2] - r[0]) + "\" height=\"" + (r[3] - r[1]) + "\" fill=\"none\" stroke=\"#c01818\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>"; });
  });
  return s + "</svg>";
}

// ---------------------------------------------------------------- the report (distances, local scale)
function localScale(p) {
  const r = [];
  E.forEach((e) => {
    const a = N[e[0]], b = N[e[1]]; if (!a || !b || !(e[2] > 0)) return;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > 0.05 && Math.hypot(mx - p.x, my - p.y) <= 3) r.push(e[2] / d);
  });
  if (r.length < 3) E.forEach((e) => { const a = N[e[0]], b = N[e[1]]; if (a && b && e[2] > 0) { const d = Math.hypot(a.x - b.x, a.y - b.y); if (d > 0.05) r.push(e[2] / d); } });
  r.sort((x, y) => x - y);
  return { perUnit: r[Math.floor(r.length / 2)], from: r.length };
}

// ---------------------------------------------------------------- Chrome
async function withChrome(fn) {
  if (typeof WebSocket === "undefined") die("this Node has no global WebSocket (needs Node 22 or newer)");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cs-mapplace-"));
  const PORT = 9300 + Math.floor(Math.random() * 600);
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files", "--hide-scrollbars", "--remote-debugging-port=" + PORT, "--no-first-run", "--user-data-dir=" + path.join(dir, "profile"), "about:blank"], { stdio: "ignore" });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let ws = null;
  try {
    let list = null;
    for (let i = 0; i < 80; i++) { await sleep(250); try { list = await (await fetch("http://127.0.0.1:" + PORT + "/json/list")).json(); if (list.some((t) => t.type === "page")) break; } catch (e) {} }
    const target = list && list.find((t) => t.type === "page");
    if (!target) throw new Error("Chrome did not start (set CHROME to its path)");
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error("could not reach Chrome")); });
    let id = 0; const pending = new Map();
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
    const send = (method, params) => new Promise((r, j) => { const n = ++id; const t = setTimeout(() => j(new Error(method + " timed out")), 120000); pending.set(n, (m) => { clearTimeout(t); m.error ? j(new Error(JSON.stringify(m.error))) : r(m.result); }); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
    const evaluate = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; };
    return await fn({ send, evaluate, dir, sleep });
  } finally {
    try { if (ws) ws.close(); } catch (e) {}
    try { chrome.kill(); } catch (e) {}   // only the process started here, never Chrome by name
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  }
}

// In the page: each pin is tested against every shape with the browser's own geometry, in the path's local space, so curves and transforms are exact. A filled
// kind (water, forest) is tested for being inside; a line kind (coast, river, a ridge) for being on the line. Much of the art is LINE DRAWING rather than solid shape:
// a mountain of the Coldspine is a dark outline with paper inside it, and the whole range is one path. So "inside" isn't the question for it; the test is how far the pin
// is from the nearest ink, by testing rings of points round it (RINGS, map units). That gives "on the drawing", "among it" and "at its foot".
// THE SEA is not a shape either: the coast is a drawn line ("The Greymarshes", kind coast) with paper on both sides. The side is found by walking due south from the
// pin and counting how many times the walk crosses that line: an odd number is the land side, none or two is the sea. That holds for both coasts drawn today (the long
// southern one, and the north-eastern one that a walk south from the sea above it crosses before the southern one). A coast drawn in the Overworld tab counts the same way;
// one that closes on itself is an island, and inside it is land.
const RINGS = [0, 0.06, 0.12, 0.2, 0.35];
const HIT_JS = function (shapes, pins, UNIT, RINGS, seaBottom) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg"); svg.setAttribute("width", "10"); svg.setAttribute("height", "10"); svg.style.position = "absolute"; svg.style.left = "-50px";
  document.body.appendChild(svg);
  const els = shapes.map((s) => {
    const p = document.createElementNS(NS, "path"); p.setAttribute("d", s.d); if (s.t) p.setAttribute("transform", s.t);
    p.setAttribute("stroke-width", String(0.03 * UNIT)); svg.appendChild(p);
    const m = p.transform.baseVal.consolidate();
    return { el: p, inv: m ? m.matrix.inverse() : null, line: s.kind === "coast" || s.kind === "river" || s.ridge };
  });
  const test = (e, x, y) => { const pt = svg.createSVGPoint(); pt.x = x; pt.y = y; const q = e.inv ? pt.matrixTransform(e.inv) : pt; try { return e.line ? e.el.isPointInStroke(q) : e.el.isPointInFill(q); } catch (err) { return false; } };
  return pins.map((pin) => {
    const cx = pin.x * UNIT, cy = pin.y * UNIT, dist = [];
    els.forEach((e, i) => {
      let d = -1;
      for (let r = 0; r < RINGS.length && d < 0; r++) {
        const rad = RINGS[r] * UNIT, n = r === 0 ? 1 : 16;
        for (let k = 0; k < n; k++) { const t = 2 * Math.PI * k / n; if (test(e, cx + rad * Math.cos(t), cy + rad * Math.sin(t))) { d = RINGS[r]; break; } }
      }
      if (d >= 0) dist.push([i, d]);
    });
    if (window.STAMPS) {
      const ink = window.StampDraw.ink(window.STAMPS, window.SPRITES, cx, cy, RINGS[RINGS.length - 1] * UNIT);
      // stamped trees stand apart, so a spot between them is in the wood, and one a little further off at its edge
      shapes.forEach((s, i) => { const d = s.stamped && ink[s.kind]; if (d !== undefined && s.stamped) dist.push([i, s.kind !== "range" && s.kind !== "hills" ? (d <= 0.2 * UNIT ? 0 : 0.12) : RINGS.find((r) => d <= r * UNIT + 0.5)]); });
    }
    let crossings = 0, was = false;
    const coast = els.filter((e, i) => shapes[i].key === "the-greymarshes" || shapes[i].key === "drawn-coast" && !shapes[i].isle);
    const spot = svg.createSVGPoint(); spot.x = cx; spot.y = cy; const isle = els.some((e, i) => shapes[i].isle && e.el.isPointInFill(spot));
    if (coast.length) {
      was = coast.some((e) => test(e, cx, cy));
      for (let y = cy + 1; y <= seaBottom; y += 1) { const now = coast.some((e) => test(e, cx, y)); if (now && !was) crossings++; was = now; }
    }
    return { dist, sea: !isle && coast.length > 0 && crossings % 2 === 0 };
  });
};

const GROUND = { marsh: "in the marsh", swamp: "in the swamp", moor: "on the moor", downs: "on the downs", farmland: "in farmland", rocks: "on rocky ground", saltmarsh: "in the salt marsh", dunes: "among the dunes", orchards: "among the orchards", cliffs: "by the cliffs", quarry: "at the quarry", deadwood: "in the dead wood", snow: "in the snow" };
// What a shape at a given distance means for a pin: [verdict, words], or null to say nothing.
function reading(kind, d, cave) {
  if (kind === "water") return d === 0 ? ["BLOCKED", "in the water"] : d <= 0.12 ? ["CHECK", "at the water's edge"] : null;
  if (kind === "range") return d <= 0.06 ? ["BLOCKED", "on the mountain drawing"] : d <= 0.2 ? [cave ? "OK" : "CHECK", "among the mountain drawings (" + d + " units off the ink)"] : ["OK", "at the foot of the range (" + d + " units off)"];
  if (kind === "coast") return d <= 0.06 ? ["CHECK", "on the coastline"] : d <= 0.2 ? ["OK", "by the coast"] : null;
  if (kind === "river") return d <= 0.06 ? ["CHECK", "on the river"] : d <= 0.2 ? ["OK", "by the river"] : null;
  if (kind === "forest") return d === 0 ? ["OK", "in the forest"] : d <= 0.12 ? ["OK", "at the forest edge"] : null;
  if (GROUND[kind]) return d === 0 ? ["OK", GROUND[kind]] : d <= 0.12 ? ["OK", "at the edge of the " + kind] : null;
  if (kind === "hills") return d <= 0.12 ? ["OK", "among the hills"] : null;
  return d === 0 ? ["OK", "inside " + kind] : null;
}

const RANK = { OK: 0, CHECK: 1, BLOCKED: 2 };
// the page's hit list for one spot -> what ground it is on, and the worst verdict that ground gives
// cave: a mine or cave belongs among the mountain drawings, so for that kind "among them" is OK rather than CHECK (on the drawing itself is still BLOCKED)
function judgeTerrain(r, cave) {
  const best = {};
  r.dist.forEach(([k, d]) => { const sh = shapes[k]; const nm = String(sh.name || sh.key).replace(/^_+/, ""); const key = sh.kind + ":" + nm; if (!best[key] || d < best[key].d) best[key] = { kind: sh.kind, name: nm, d }; });
  const on = []; let v = "OK";
  Object.values(best).forEach((o) => { const rd = reading(o.kind, o.d, cave); if (!rd) return; on.push(rd[1] + " (" + o.name + ")"); if (RANK[rd[0]] > RANK[v]) v = rd[0]; });
  if (r.sea) { on.unshift("AT SEA, past the coastline"); v = "BLOCKED"; }
  return { on, v };
}

// SPACING, at the size the panel draws things: the pin's token and name against every tile's and every other pin's, the roads against them, and its spur road.
// Returns the problems in words (space: these make it CHECK and --find avoids them), notes (a road passing under a name: the map already allows that, the
// name has a halo, so it is said but not counted), the boxes to outline on the sheet, and the spur's miles. Measured 2026-12-03: the shipped map has its nearest
// tiles 0.58 units apart at the least and 0.92 at the median, and only 6 pairs of name/token boxes touch, so these rules hold the map to what it already is.
function spacingOf(p) {
  const space = [], notes = [], clash = []; let spurMiles = 0;
  const X = p.x * UNIT, Y = p.y * UNIT, mine = boxesOf(p.name || "xxxxxxxx", p.kind, X, Y);
  const others = Object.keys(N).map((id) => ({ label: N[id].name, id, boxes: boxesOf(N[id].name, N[id].kind, N[id].x * UNIT, N[id].y * UNIT) }))
    .concat(pins.filter((q) => q.n !== p.n).map((q) => ({ label: "pin #" + q.n, id: "", boxes: boxesOf(q.name || "xxxxxxxx", q.kind, q.x * UNIT, q.y * UNIT) })));
  others.forEach((o) => mine.forEach((mb) => o.boxes.forEach((ob) => { if (overlap(mb.r, ob.r, GAP)) { space.push("its " + mb.what + " crowds " + o.label + "'s " + ob.what); clash.push(mb.r, ob.r); } })));
  E.forEach((e) => { const a = N[e[0]], b = N[e[1]]; if (!a || !b) return; mine.forEach((mb) => { if (segHitsRect([a.x * UNIT, a.y * UNIT], [b.x * UNIT, b.y * UNIT], mb.r, ROAD_W / 2)) { if (mb.what === "token") { space.push("road " + e[0] + "-" + e[1] + " runs under its token, so it reads as a stop on that road"); clash.push(mb.r); } else notes.push("road " + e[0] + "-" + e[1] + " passes under its name"); } }); });
  // other pins' spur roads count as roads too
  pins.forEach((q) => { if (q.n === p.n || !q.spur) return; const T = N[q.spur]; mine.forEach((mb) => { if (segHitsRect([q.x * UNIT, q.y * UNIT], [T.x * UNIT, T.y * UNIT], mb.r, ROAD_W / 2)) { if (mb.what === "token") { space.push("pin #" + q.n + "'s spur road runs under its token"); clash.push(mb.r); } else notes.push("pin #" + q.n + "'s spur road passes under its name"); } }); });
  if (p.spur) {
    const T = N[p.spur], A = [X, Y], B = [T.x * UNIT, T.y * UNIT], len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    spurMiles = Math.max(1, Math.round(len / UNIT * localScale(p).perUnit));
    if (len - BIG(p.kind) - BIG(T.kind) < 40) space.push("the spur road to " + p.spur + " is too short to see between the two tokens");
    if (segHitsRect(A, B, mine[1].r, 0)) notes.push("the spur road passes under its own name");
    others.forEach((o) => { if (o.id === p.spur) return; o.boxes.forEach((ob) => { if (!segHitsRect(A, B, ob.r, ROAD_W / 2)) return; if (ob.what === "token") { space.push("the spur road runs under " + o.label + "'s token, so it reads as going there"); clash.push(ob.r); } else notes.push("the spur road passes under " + o.label + "'s name"); }); });
    if (segHitsRect(A, B, boxesOf(T.name, T.kind, B[0], B[1])[1].r, 0)) notes.push("the spur road passes under " + T.name + "'s name");
    E.forEach((e) => { const a = N[e[0]], b = N[e[1]]; if (!a || !b || e[0] === p.spur || e[1] === p.spur) return; if (segsCross(A, B, [a.x * UNIT, a.y * UNIT], [b.x * UNIT, b.y * UNIT])) space.push("the spur road crosses road " + e[0] + "-" + e[1]); });
  }
  return { space: [...new Set(space)], notes: [...new Set(notes)], clash, spurMiles };
}

(async () => {
  const report = [];
  await withChrome(async ({ send, evaluate, dir, sleep }) => {
    const page = path.join(dir, "sheet.html");
    fs.writeFileSync(page, "<!doctype html><meta charset=utf-8><style>html,body{margin:0;padding:0;background:#ddcdab}</style><body></body>");
    await send("Page.enable");
    await send("Page.navigate", { url: "file:///" + page.replace(/\\/g, "/") });
    await sleep(500);
    if (pins.length) {
      const coastArt = global.OVERWORLD_ART["the-greymarshes"], seaBottom = Math.max(coastArt ? coastArt.bbox[3] + 10 : 0, ...shapes.filter((sh) => sh.key === "drawn-coast").map((sh) => sh.bottom + 10));
      const shapeArg = JSON.stringify(shapes.map((sh) => ({ d: sh.d, t: sh.t, kind: sh.kind, ridge: sh.ridge, key: sh.key, isle: sh.isle, stamped: sh.stamped })));
      if (stamps.length) {
        const files = {}; stamps.forEach((t) => { files[t.s] = files[t.s] || fs.readFileSync(path.join(__dirname, "..", "overworld-stamps", t.s + ".svg"), "utf8"); });
        await evaluate(fs.readFileSync(path.join(__dirname, "overworld_stamp_draw.js"), "utf8") + "; window.STAMPS = " + JSON.stringify(stamps) + "; window.SPRITES = {}; Promise.all(Object.entries(" + JSON.stringify(files) + ").map(([s, svg]) => new Promise((ok, no) => { const im = new Image(); im.onload = () => { window.SPRITES[s] = window.StampDraw.sprite(im, s, '#000'); ok(); }; im.onerror = () => no(new Error('the stamp ' + s + ' did not load')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }))).then(() => 1)");
      }
      const terrain = (list) => evaluate("(" + HIT_JS.toString() + ")(" + shapeArg + "," + JSON.stringify(list.map((q) => ({ x: q.x, y: q.y }))) + "," + UNIT + "," + JSON.stringify(RINGS) + "," + seaBottom + ")");
      // The ground a spur road crosses, sampled every 0.06 units: a road over a mountain drawing, across a lake or out to sea is a hard problem (rivers are fords: fine).
      const spurGround = async (q) => {
        if (!q.spur) return [];
        const T = N[q.spur], L = Math.hypot(T.x - q.x, T.y - q.y), n = Math.max(2, Math.ceil(L / 0.06)), pts = [];
        for (let k = 1; k < n; k++) pts.push({ x: q.x + (T.x - q.x) * k / n, y: q.y + (T.y - q.y) * k / n });
        const bad = new Set();
        (await terrain(pts)).forEach((h) => {
          h.dist.forEach(([k, d]) => { const sh = shapes[k], nm = String(sh.name || sh.key).replace(/^_+/, ""); if (sh.kind === "range" && d <= 0.06) bad.add("the spur road crosses the mountain drawing (" + nm + ")"); if (sh.kind === "water" && d === 0) bad.add("the spur road crosses water (" + nm + ")"); });
          if (h.sea) bad.add("the spur road runs out to sea");
        });
        return [...bad];
      };
      // --find: move each pin to the nearest spot within the radius that is clear on spacing (checked here, cheaply) and OK on terrain (checked in the page, in one batch).
      // Pins are placed in order, so a later pin keeps clear of where an earlier one landed.
      if (FIND) for (const p of pins) {
        if (p.fixed) continue;   // a name ending in ! is an agreed spot: --find leaves it where it is
        const cands = [];
        for (let dx = -FIND; dx <= FIND + 1e-9; dx += 0.05) for (let dy = -FIND; dy <= FIND + 1e-9; dy += 0.05) {
          const d = Math.hypot(dx, dy); if (d <= FIND + 1e-9) cands.push({ x: Math.round((p.x + dx) * 100) / 100, y: Math.round((p.y + dy) * 100) / 100, d });
        }
        cands.sort((m, n) => m.d - n.d);
        // clear of every hard rule; then a road passing under a name costs as much as moving 0.4 units further, so a tidier spot a little further off wins
        const clear = cands.map((c) => { const sp = spacingOf(Object.assign({}, p, c)); return sp.space.length ? null : Object.assign(c, { score: c.d + 0.4 * sp.notes.length }); })
          .filter(Boolean).sort((m, n) => m.score - n.score).slice(0, 300);
        p.asked = [p.x, p.y];
        if (!clear.length) { p.findFail = "no spot within " + FIND + " units is clear of the other tokens, names and roads"; continue; }
        // nearest first, in small batches, stopping at the first spot on good ground (the terrain test is the slow part)
        let pick = null;
        for (let k = 0; k < clear.length && !pick; k += 20) {
          const batch = clear.slice(k, k + 20), res = await terrain(batch);
          for (let i = 0; i < batch.length && !pick; i++) if (judgeTerrain(res[i], p.kind === "cave").v === "OK" && !(await spurGround(Object.assign({}, p, batch[i]))).length) pick = batch[i];
        }
        if (!pick) { p.findFail = "the clear spots within " + FIND + " units are all on bad ground"; continue; }
        p.x = pick.x; p.y = pick.y;
      }
      const res = await terrain(pins);
      const spurBad = []; for (const q of pins) spurBad.push(await spurGround(q));
      pins.forEach((p, i) => {
        const t = judgeTerrain(res[i], p.kind === "cave"); p.on = t.on; let v = t.v;
        const near = Object.keys(N).map((id) => ({ id, d: Math.hypot(N[id].x - p.x, N[id].y - p.y) })).sort((m, n) => m.d - n.d);
        p.near = near.slice(0, 4);
        if (near[0].d < CROWD && v === "OK") v = "CHECK";
        const sp = spacingOf(p); p.space = sp.space.concat(spurBad[i]); p.notes = sp.notes; p.clash = sp.clash; p.spurMiles = sp.spurMiles;
        if (p.space.length && v === "OK") v = "CHECK";
        p.verdict = v;
        p.scale = localScale(p);
        report.push(p);
      });
    }
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await evaluate("document.body.innerHTML = " + JSON.stringify(sheetSvg()) + "; new Promise(function (r) { var im = document.querySelector('image'); if (!im) return r(); im.addEventListener('load', r); setTimeout(r, 4000); })");
    await sleep(300);
    const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
    const out = arg("out") || path.join(os.tmpdir(), "map_place", region + ".png");
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
    console.log("sheet: " + out + "  (" + W + " x " + H + ", " + Math.round(PX) + " px per map unit, box " + box.map(f2).join(",") + ")");
  });
  report.forEach((p) => {
    console.log("\n#" + p.n + (p.name ? " " + p.name : "") + "  at " + f2(p.x) + "," + f2(p.y) + "   " + p.verdict + (p.asked ? (p.findFail ? "   (--find: " + p.findFail + ")" : ((p.asked[0] === p.x && p.asked[1] === p.y) ? "   (--find: already clear)" : "   (--find moved it from " + p.asked.map(f2).join(",") + ")")) : ""));
    console.log("   ground: " + (p.on.length ? p.on.join("; ") : "open ground"));
    console.log("   spacing: " + (p.space.length ? p.space.join("; ") : "clear") + (p.spur ? "   (spur to " + p.spur + ": ~" + p.spurMiles + " miles)" : ""));
    if (p.notes.length) console.log("   notes: " + p.notes.join("; "));
    console.log("   local scale: " + f2(p.scale.perUnit) + " miles per unit (from " + p.scale.from + " roads)");
    p.near.forEach((nb) => { const n = N[nb.id]; console.log("   " + (nb.d < CROWD ? "!! " : "   ") + nb.id.padEnd(4) + (n.name + " [" + n.kind + ", " + n.territory + "]").padEnd(46) + f2(nb.d) + " units, ~" + Math.max(1, Math.round(nb.d * p.scale.perUnit)) + " miles"); });
  });
  if (report.some((p) => p.verdict === "BLOCKED")) process.exitCode = 2;
})().catch((e) => { console.error("map_place: " + e.message); process.exit(1); });
