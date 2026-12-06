#!/usr/bin/env node
/*
 * DUNGEON PLOTTER (2026-12-05, the designer's request): a small local web app for laying out a dungeon map's places and ways by hand, on top of its picture.
 *
 *   node tools/dungeon_plotter.js            then open the address it prints (add --open to open it in the default browser)
 *
 * It lists every map in web/mygame/dungeons/*.js. Pick one, then place, drag and connect the places on the battle map picture (dungeon-art/), draw each room's
 * reveal rectangle, and press Save. Save rewrites only the nodes and edges blocks of that map file (the header comment, title, backdrop and the rest stay as
 * written), then runs tools/check_dungeon_map.js and shows what it says. A new place still needs its page in the scene (label <labelPrefix><id without prefix>)
 * and its dg_seen/dg_mark/dg_done flags in startup_parts; the check lists what is missing.
 *
 * NOTES: the panel also holds the designer's notes, one per place plus one for the whole map. Save writes them to Resources & Quest/dungeon_notes/<map>.json
 * ({ map: "...", places: { id: "..." } }), which is what to read for what each room should hold. They never go into the game.
 *
 * The page itself is tools/dungeon_plotter.html. This server only reads the game files, serves the picture, and writes the one map file (and its notes file) on Save.
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFile } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const MAPS_DIR = path.join(GAME, "dungeons");
const ART_DIR = path.join(ROOT, "dungeon-art");
const PAGE = path.join(__dirname, "dungeon_plotter.html");
const NOTES_DIR = path.join(ROOT, "Resources & Quest", "dungeon_notes");
function notesFile(name) { if (!/^[\w-]+$/.test(name)) throw new Error("bad map name " + name); return path.join(NOTES_DIR, name + ".json"); }
function readNotes(name) { try { return JSON.parse(fs.readFileSync(notesFile(name), "utf8")); } catch (e) { return { map: "", places: {} }; } }
// Write the notes, but make no file for a map that has none.
function saveNotes(name, notes) {
  if (!notes) return;
  const f = notesFile(name), out = { map: String(notes.map || ""), places: {} };
  Object.keys(notes.places || {}).forEach(id => { if (String(notes.places[id]).trim()) out.places[id] = String(notes.places[id]); });
  if (!out.map.trim() && !Object.keys(out.places).length && !fs.existsSync(f)) return;
  fs.mkdirSync(NOTES_DIR, { recursive: true });
  fs.writeFileSync(f, JSON.stringify(out, null, 2) + "\n");
}

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml" };

// Read one map file the way the game does: run it with a stand-in window and take what it put on DungeonMap.maps.
function loadMaps() {
  const out = {};
  for (const f of fs.readdirSync(MAPS_DIR).filter(f => f.endsWith(".js")).sort()) {
    const win = {};
    try {
      vm.runInNewContext(fs.readFileSync(path.join(MAPS_DIR, f), "utf8"), { window: win });
      const maps = (win.DungeonMap && win.DungeonMap.maps) || {};
      for (const name of Object.keys(maps)) out[name] = { file: f, map: maps[name] };
    } catch (e) { out["!" + f] = { file: f, error: e.message }; }
  }
  return out;
}

// The text of a { } or [ ] block that starts at index i (which must be the opening bracket), counting nested brackets and skipping strings.
function blockEnd(text, i) {
  const open = text[i], close = open === "{" ? "}" : "]";
  let depth = 0, q = null;
  for (let k = i; k < text.length; k++) {
    const c = text[k];
    if (q) { if (c === "\\") { k++; continue; } if (c === q) q = null; continue; }
    if (c === '"' || c === "'") { q = c; continue; }
    if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) return k; }
  }
  return -1;
}

function num(v) { return Math.round(Number(v) * 100) / 100; }
function lit(v) {
  if (typeof v === "number") return String(num(v));
  if (Array.isArray(v)) return "[" + v.map(lit).join(", ") + "]";
  if (v && typeof v === "object") return "{ " + Object.keys(v).map(k => k + ": " + lit(v[k])).join(", ") + " }";
  return JSON.stringify(v);
}
const FIRST = ["x", "y", "kind", "name"];
function nodeLine(id, n) {
  const keys = FIRST.filter(k => n[k] !== undefined && n[k] !== "").concat(Object.keys(n).filter(k => FIRST.indexOf(k) < 0 && n[k] !== undefined && n[k] !== null && n[k] !== ""));
  return "      " + id + ": { " + keys.map(k => k + ": " + lit(n[k])).join(", ") + " }";
}

// The comments written in a nodes or edges block, so a save keeps them: a comment at the end of an entry's line stays on that entry, and a comment on its own line
// stays above the entry that followed it. Keys: a node id, or "a|b" for a way (either order). Comments with nothing after them go at the end of the block.
function blockComments(block, isEdges) {
  const tail = {}, before = {}, end = [];
  let pending = [];
  const keyRe = isEdges ? /\[\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']/g : /(?:^|[{,\s])([A-Za-z_$][\w$]*)\s*:\s*\{/g;
  block.split(/\r?\n/).forEach(line => {
    const t = line.trim();
    if (/^\/\//.test(t)) { pending.push(t); return; }
    const ci = line.indexOf("//");
    const comment = ci >= 0 && !/["']/.test(line.slice(ci)) ? line.slice(ci).trim() : "";
    const code = ci >= 0 && comment ? line.slice(0, ci) : line;
    const keys = [];
    let mm; keyRe.lastIndex = 0;
    while ((mm = keyRe.exec(code))) keys.push(isEdges ? [mm[1], mm[2]].sort().join("|") : mm[1]);
    if (!keys.length) return;
    if (pending.length) { before[keys[0]] = pending; pending = []; }
    if (comment) tail[keys[keys.length - 1]] = comment;
  });
  return { tail, before, end: end.concat(pending) };
}
function withComments(key, line, c, last) {
  const pre = (c.before[key] || []).map(t => "      " + t + "\n").join("");
  return pre + line + (last ? "" : ",") + (c.tail[key] ? "   " + c.tail[key] : "");
}

// Replace the nodes and edges blocks of the map called name in its file. Everything else in the file is left as it is.
function saveMap(name, nodes, edges) {
  const all = loadMaps();
  if (!all[name]) throw new Error("no map called " + name);
  const file = path.join(MAPS_DIR, all[name].file);
  let text = fs.readFileSync(file, "utf8");
  const at = text.indexOf("DM.maps." + name + " =");
  if (at < 0) throw new Error("cannot find DM.maps." + name + " in " + all[name].file);
  const nStart = text.indexOf("{", text.indexOf("nodes:", at));
  const nEnd = blockEnd(text, nStart);
  if (nStart < 0 || nEnd < 0) throw new Error("cannot find the nodes block");
  const nc = blockComments(text.slice(nStart + 1, nEnd), false), ids = Object.keys(nodes);
  const nodesText = "{\n" + ids.map((id, i) => withComments(id, nodeLine(id, nodes[id]), nc, i === ids.length - 1)).join("\n") +
    nc.end.map(t => "\n      " + t).join("") + "\n    }";
  text = text.slice(0, nStart) + nodesText + text.slice(nEnd + 1);
  const eStart = text.indexOf("[", text.indexOf("edges:", at));
  const eEnd = blockEnd(text, eStart);
  if (eStart < 0 || eEnd < 0) throw new Error("cannot find the edges block");
  const ec = blockComments(text.slice(eStart + 1, eEnd), true);
  const edgesText = "[\n" + edges.map((e, i) => withComments([e[0], e[1]].sort().join("|"), "      " + lit(e), ec, i === edges.length - 1)).join("\n") +
    ec.end.map(t => "\n      " + t).join("") + "\n    ]";
  text = text.slice(0, eStart) + edgesText + text.slice(eEnd + 1);
  fs.writeFileSync(file, text);
  return all[name].file;
}

function runCheck() {
  return new Promise(resolve => {
    execFile(process.execPath, [path.join(__dirname, "check_dungeon_map.js")], { cwd: ROOT }, (err, stdout, stderr) => resolve(String(stdout || "") + String(stderr || "")));
  });
}

function sendFile(res, file) {
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(buf);
  });
}
// A path under base, or null if the request tries to climb out of it.
function under(base, rel) {
  const p = path.resolve(base, "." + path.sep + decodeURIComponent(rel));
  return p.startsWith(base + path.sep) ? p : null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const p = url.pathname;
  if (req.method === "GET" && (p === "/" || p === "/index.html")) return sendFile(res, PAGE);
  if (req.method === "GET" && p === "/api/maps") {
    res.writeHead(200, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" });
    return res.end(JSON.stringify(loadMaps()));
  }
  if (req.method === "GET" && p === "/api/notes") {
    res.writeHead(200, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" });
    return res.end(JSON.stringify(readNotes(url.searchParams.get("map") || "")));
  }
  if (req.method === "GET" && p.startsWith("/dungeon-art/")) { const f = under(ART_DIR, p.slice(13)); return f ? sendFile(res, f) : (res.writeHead(403), res.end()); }
  if (req.method === "GET" && p.startsWith("/game/")) { const f = under(GAME, p.slice(6)); return f ? sendFile(res, f) : (res.writeHead(403), res.end()); }
  if (req.method === "POST" && p === "/api/save") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 5e6) req.destroy(); });
    req.on("end", async () => {
      try {
        const d = JSON.parse(body);
        const file = saveMap(d.name, d.nodes, d.edges);
        saveNotes(d.name, d.notes);
        const check = await runCheck();
        res.writeHead(200, { "Content-Type": TYPES[".json"] });
        res.end(JSON.stringify({ ok: true, file, check, notesSaved: true }));
      } catch (e) {
        res.writeHead(400, { "Content-Type": TYPES[".json"] });
        res.end(JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }
  res.writeHead(404); res.end("not found");
});

const wanted = Number((process.argv.find(a => /^--port=\d+$/.test(a)) || "--port=8790").split("=")[1]);
function start(port) {
  server.once("error", e => { if (e.code === "EADDRINUSE" && port !== 0) start(0); else throw e; });
  server.listen(port, "127.0.0.1", () => {
    const url = "http://localhost:" + server.address().port + "/";
    console.log("Dungeon plotter: " + url + "  (Ctrl+C to stop)");
    if (process.argv.includes("--open")) execFile(process.platform === "win32" ? "cmd" : "xdg-open", process.platform === "win32" ? ["/c", "start", "", url] : [url]);
  });
}
start(wanted);
