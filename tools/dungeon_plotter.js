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
 *
 * STORY BOARDS (2026-12-06, the designer's request): the same server also serves tools/story_boards.html at /boards, a mind-map board for quest threads and notes.
 * Each board is one JSON file in Resources & Quest/boards/<name>.json ({ title, cards: [], threads: [], frames: [] }); the .md plans stay the written record.
 * A card can link to a scene label (opened in the designer's editor), a dungeon map place (opened in the plotter) and game flags (checked against startup.txt).
 * The plotter lists the cards that link to the selected place. run-planning-tools.bat starts this one server for every tool; a second start
 * finds the first one running and only opens the page.
 *
 * TESTS ON THE BOARDS (2026-12-06, the designer's request): /api/coverage?name=<board> matches each card's scene-label links against the play scripts'
 * last runs (tools/play_all.js writes <system temp>/cs_play_coverage.json: which labels each script reached, and whether it passed), and checks each card
 * against its scene: a "built" card whose label is not in the file, a "planned" or "idea" card whose label already exists, and the labels in the board's
 * scene files that no card links to. POST /api/run-scripts runs play_all for a list of scripts, or for every script that enters the board's scene files.
 *
 * DRAFT PREVIEW (2026-12-06, the designer's request): /draft serves tools/draft_preview.html, which plays the ```play blocks in a .md draft as pages and
 * choices in the game's colours, before any of it is written as a scene. /api/drafts lists the .md files under Resources & Quest that hold a ```play block;
 * /api/draft?file=<path> returns one file's text. Read-only: the page never writes. The format is described at the top of draft_preview.html.
 *
 * TEST FROM A PATH (2026-12-06, the designer's request): POST /api/path-script { board, cards: [card ids in order], name? } finds the buttons between each
 * card's scene label and the next (sceneGraph / findWay below), writes a play-script skeleton into tools/play_scripts (never over an existing name), runs it
 * once through play_all and returns which cards it reached.
 *
 * FLAG LEDGER (2026-12-07, the designer's request): /api/ledger?name=<board> lists every flag the board's cards name, with each *create/*temp, *set and
 * read in the scene files, and flags the gaps: read but never set, set but never read, not created, and a card's flag value that no *set gives.
 *
 * CONTEXT BUNDLE (2026-12-12, the designer's request): the boards' Bundle button gathers everything the game holds about the characters, boards, towns and dungeons picked into
 * dist/<names>_context.txt, with any of the planning files (rules, shared lore, items) in the same file. The work is in tools/build_context_bundle.js; this server passes it /api/context/people,
 * /plan (sizes, nothing written), /build (writes the file) and /show (selects the file in Explorer).
 *
 * OVERWORLD (2026-12-22, the designer's request): /overworld is the overworld map tool; tools/overworld_tool.js answers every /overworld and /api/overworld address.
 */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFile } = require("child_process");
const bundler = require("./build_context_bundle.js");
const overworld = require("./overworld_tool.js");

const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const MAPS_DIR = path.join(GAME, "dungeons");
const ART_DIR = path.join(ROOT, "dungeon-art");
const PAGE = path.join(__dirname, "dungeon_plotter.html");
const NOTES_DIR = path.join(ROOT, "Resources & Quest", "dungeon_notes");
const BOARDS_DIR = path.join(ROOT, "Resources & Quest", "boards");
const BOARDS_PAGE = path.join(__dirname, "story_boards.html");
const SCENES_DIR = path.join(GAME, "scenes");
const RQ_DIR = path.join(ROOT, "Resources & Quest");
const DRAFT_PAGE = path.join(__dirname, "draft_preview.html");
// Every .md under Resources & Quest that holds a ```play block (path relative to that folder, forward slashes).
function listDrafts() {
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".md") && /^```play\s*$/m.test(fs.readFileSync(p, "utf8"))) out.push(path.relative(RQ_DIR, p).split(path.sep).join("/"));
    }
  })(RQ_DIR);
  return out.sort();
}
// Start a draft from a board: Resources & Quest/drafts/<board>.md, one section per card that has a thread (cut cards left out), one choice per thread
// leaving it (the thread's label is the button), the card's text as placeholder prose. Never overwrites a draft that is already there.
function draftFromBoard(name) {
  const b = readBoard(name), rel = "drafts/" + name + ".md", file = path.join(RQ_DIR, "drafts", name + ".md");
  if (fs.existsSync(file)) throw new Error("Resources & Quest/" + rel + " already exists; link cards to it with Add a draft section, or delete it to start again");
  const cards = (b.cards || []).filter(c => c.status !== "cut"), byId = {}, sections = {}, used = {};
  cards.forEach(c => { byId[c.id] = c; });
  const threads = (b.threads || []).filter(t => byId[t.from] && byId[t.to]);
  const outs = {}, ins = {};
  threads.forEach(t => {
    (outs[t.from] = outs[t.from] || []).push({ to: t.to, label: t.label }); ins[t.to] = true;
    if (t.dir === "both") { (outs[t.to] = outs[t.to] || []).push({ to: t.from, label: t.label }); ins[t.from] = true; }
  });
  const keep = cards.filter(c => outs[c.id] || ins[c.id]);
  if (!keep.length) throw new Error("this board has no threads between its cards, so there is nothing to play");
  keep.sort((a, z) => ((ins[a.id] ? 1 : 0) - (ins[z.id] ? 1 : 0)) || (a.y - z.y) || (a.x - z.x));
  keep.forEach(c => {
    let s = String(c.title || "card").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "card", n = s, i = 2;
    while (used[n]) n = s + "_" + i++;
    used[n] = true; sections[c.id] = n;
  });
  // Card text lines that the play format would read as commands become plain prose.
  const prose = l => /^\s*[-•]\s+/.test(l) ? "• " + l.replace(/^\s*[-•]\s+/, "") : /^\s*(#|\?|->|===|\/\/|\*\s|(set|unset|let)\s)/.test(l) ? "(" + l.trim() + ")" : l;
  let out = "# Draft: " + (b.title || name) + "\n\nStarted from the story board `" + name + "` on " + new Date().toISOString().slice(0, 10) + ". Each section below is a card and each choice a thread; " +
    "the card's notes stand in as prose until the real text is written. Play it with the board's ▶ Play draft button. The format is at the top of tools/draft_preview.html.\n\n```play\n";
  keep.forEach(c => {
    out += "# " + sections[c.id] + "\n";
    const text = String(c.text || "").trim();
    out += (text ? text.split(/\r?\n/).map(prose).join("\n") : "(" + (c.title || "card") + ")") + "\n";
    (outs[c.id] || []).forEach(o => { out += "- " + (o.label || "Go on to " + (byId[o.to].title || "the next card")).replace(/->/g, "→") + " -> " + sections[o.to] + "\n"; });
    out += "\n";
  });
  out += "```\n";
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  return { ok: true, file: rel, sections };
}
function boardFile(name) { if (!/^[\w-]+$/.test(name)) throw new Error("bad board name " + name); return path.join(BOARDS_DIR, name + ".json"); }
function listBoards() {
  if (!fs.existsSync(BOARDS_DIR)) return [];
  return fs.readdirSync(BOARDS_DIR).filter(f => f.endsWith(".json")).sort().map(f => {
    const name = f.slice(0, -5);
    try { const b = JSON.parse(fs.readFileSync(path.join(BOARDS_DIR, f), "utf8")); return { name, title: b.title || name, cards: (b.cards || []).length }; }
    catch (e) { return { name, title: name + " (unreadable: " + e.message + ")", cards: 0, error: true }; }
  });
}
// A board's version is its file's modified time. A save names the version it was edited from; if the file has changed since (another tab, or an edit
// made outside the page), the save is refused so it cannot overwrite that change, and the page reloads the file.
function boardVersion(name) { try { return String(fs.statSync(boardFile(name)).mtimeMs); } catch (e) { return ""; } }
function readBoard(name) { const b = JSON.parse(fs.readFileSync(boardFile(name), "utf8")); b.version = boardVersion(name); return b; }
function saveBoard(name, b, base) {
  if (base !== undefined && base !== boardVersion(name)) { const e = new Error("the board file changed since this page loaded it"); e.conflict = true; throw e; }
  const out = { title: String(b.title || name), cards: b.cards || [], threads: b.threads || [], frames: b.frames || [] };
  fs.mkdirSync(BOARDS_DIR, { recursive: true });
  fs.writeFileSync(boardFile(name), JSON.stringify(out, null, 2) + "\n");
  return boardVersion(name);
}
function allBoards() { return listBoards().filter(b => !b.error).map(b => ({ name: b.name, board: readBoard(b.name) })); }
// Every scene file (path under scenes/, forward slashes) with its labels, for the card link pickers.
function sceneIndex() {
  const out = {};
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".txt")) {
        const rel = path.relative(SCENES_DIR, p).split(path.sep).join("/");
        out[rel] = (fs.readFileSync(p, "utf8").match(/^\*label\s+\S+/gm) || []).map(l => l.split(/\s+/)[1]);
      }
    }
  })(SCENES_DIR);
  return out;
}
const os = require("os");
const COVERAGE_FILE = path.join(os.tmpdir(), "cs_play_coverage.json");
function readCoverage() { try { return JSON.parse(fs.readFileSync(COVERAGE_FILE, "utf8")); } catch (e) { return null; } }
function sceneKey(file) { return String(file || "").replace(/\.txt$/, ""); }
function boardCoverage(name) {
  const b = readBoard(name), cov = readCoverage(), idx = sceneIndex(), out = { hasData: !!cov, cards: {}, files: [], unlinked: {} };
  const linked = {};
  (b.cards || []).forEach(c => {
    const r = { scripts: [], drift: [] }, seen = {};
    (c.links || []).filter(l => l.type === "scene").forEach(l => {
      if (out.files.indexOf(l.file) < 0) out.files.push(l.file);
      const labels = idx[l.file];
      if (!labels) { if (c.status === "built") r.drift.push("built, but there is no scene file " + l.file); return; }
      if (l.label) {
        (linked[l.file] = linked[l.file] || {})[l.label.toLowerCase()] = true;
        const has = labels.some(x => x.toLowerCase() === l.label.toLowerCase());
        if (!has && c.status === "built") r.drift.push("built, but " + l.file + " has no *label " + l.label);
        if (has && (c.status === "planned" || c.status === "idea")) r.drift.push(c.status + ", but *label " + l.label + " already exists");
      }
      Object.keys(cov || {}).forEach(k => {
        const reached = (cov[k].labels || {})[sceneKey(l.file)];
        if (!reached || seen[k]) return;
        if (!l.label || reached.indexOf(l.label.toLowerCase()) >= 0) { seen[k] = true; r.scripts.push({ name: k, path: cov[k].path, ok: cov[k].ok, at: cov[k].at }); }
      });
    });
    r.scripts.sort((a, b2) => (a.ok === b2.ok ? (a.name < b2.name ? -1 : 1) : (a.ok ? 1 : -1)));
    out.cards[c.id] = r;
  });
  out.files.forEach(f => { if (idx[f]) out.unlinked[f] = idx[f].filter(l => !(linked[f] || {})[l.toLowerCase()]); });
  return out;
}
// Run play_all on a list of scripts (their bare names) or on every script that entered the given scene files. One run at a time.
let runBusy = false;
function runScripts(d) {
  return new Promise((resolve, reject) => {
    if (runBusy) return reject(new Error("a test run is already going"));
    const names = (d.names || []).map(String).filter(n => /^[\w-]+$/.test(n));
    const files = (d.files || []).map(sceneKey).filter(f => /^[\w/-]+$/.test(f));
    if (!names.length && !files.length) return reject(new Error("nothing to run"));
    // A board run takes the scripts that reached a label in one of its files on their last run, plus any script whose
    // text names one of the files (a new script coverage has not seen yet). Not --touches: that index lists every scene
    // a run loaded, which for a quest file is half the suite.
    let pick = names;
    if (!pick.length) {
      const cov = readCoverage() || {}, set = {};
      Object.keys(cov).forEach(k => { if (files.some(f => ((cov[k].labels || {})[f] || []).length)) set[k] = true; });
      (function walk(dir) {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
          const p = path.join(dir, e.name);
          if (e.isDirectory()) walk(p);
          else if (e.name.endsWith(".json") && files.some(f => fs.readFileSync(p, "utf8").indexOf(f) >= 0)) set[e.name.replace(/\.json$/, "")] = true;
        }
      })(path.join(__dirname, "play_scripts"));
      pick = Object.keys(set);
      if (!pick.length) return reject(new Error("no play script reaches or names this board's scene files"));
    }
    const args = [path.join(__dirname, "play_all.js")].concat(pick.map(n => n + ".json"));
    runBusy = true;
    execFile(process.execPath, args, { cwd: ROOT, maxBuffer: 2e7 }, (err, stdout, stderr) => {
      runBusy = false;
      const text = String(stdout || "") + String(stderr || "");
      resolve({ ok: !err, summary: (text.match(/^play_all:.*$/gm) || []).pop() || "", failures: text.split(/\r?\n/).filter(l => /^FAIL|^ {4}/.test(l)).slice(0, 40) });
    });
  });
}
// ---------- a play script from a path of cards (2026-12-06) ----------
// The scene files are read as a graph: a node is "file:label" (file without .txt, label lower case); an edge is a *goto or *goto_scene, carrying the
// option texts that enclose it (the picks that take it), and a label whose last top-level line is plain prose falls through to the next label.
const sceneGraphs = {};
function sceneGraph(file) {
  const abs = path.join(SCENES_DIR, file + ".txt");
  if (!fs.existsSync(abs)) return null;
  const mtime = fs.statSync(abs).mtimeMs;
  if (sceneGraphs[file] && sceneGraphs[file].mtime === mtime) return sceneGraphs[file];
  const g = { mtime, labels: {}, order: [] };
  let cur = null, stack = [];
  const add = (to) => cur && cur.edges.push({ to, picks: stack.map(s => s.text) });
  fs.readFileSync(abs, "utf8").split(/\r?\n/).forEach(raw => {
    const t = raw.trim(); if (!t || /^\*comment\b/.test(t)) return;
    const ind = raw.match(/^[ \t]*/)[0].replace(/\t/g, "  ").length;
    let m = t.match(/^\*label\s+(\S+)/);
    if (m) { cur = { name: m[1].toLowerCase(), edges: [], fight: false, lastTop: "" }; g.labels[cur.name] = cur; g.order.push(cur.name); stack = []; return; }
    if (!cur) return;
    while (stack.length && stack[stack.length - 1].ind >= ind) stack.pop();
    if (ind === 0) cur.lastTop = t;
    m = t.match(/^(?:\*(?:if|elseif|selectable_if|hide_reuse|disable_reuse|allow_reuse)\b[^#]*?)?#(.*)$/);
    if (m && (t[0] === "#" || /^\*(selectable_if|hide_reuse|disable_reuse|allow_reuse|if)\b/.test(t))) { stack.push({ ind, text: m[1] }); return; }
    if (/^\*gosub_scene\s+combat\b/.test(t)) cur.fight = true;
    if ((m = t.match(/^\*goto\s+([\w]+)\s*$/))) add(file + ":" + m[1].toLowerCase());
    else if ((m = t.match(/^\*goto_scene\s+([\w/]+)(?:\s+([\w]+))?\s*$/))) add(m[1] + ":" + (m[2] ? m[2].toLowerCase() : ""));
  });
  g.order.forEach((n, i) => {
    const L = g.labels[n], next = g.order[i + 1];
    if (next && L.lastTop && !/^\*(goto|goto_scene|finish|ending|return|choice|fake_choice|restart|redirect_scene)\b/.test(L.lastTop)) L.edges.push({ to: file + ":" + next, picks: [] });
  });
  sceneGraphs[file] = g;
  return g;
}
function graphNode(id) { const i = id.lastIndexOf(":"), g = sceneGraph(id.slice(0, i)); return g ? g.labels[id.slice(i + 1)] || null : null; }
// The text of an option to match on: its longest stretch with no ${...}, @{...} or [...] in it.
function pickText(opt) {
  const parts = String(opt).replace(/@\{[^}]*\}|\$\{[^}]*\}|\[[^\]]*\]/g, "\u0000").split("\u0000").map(s => s.trim()).filter(Boolean);
  return (parts.sort((a, b) => b.length - a.length)[0] || String(opt).trim()).replace(/^[\s:;,.\-–]+/, "");
}
// Fewest picks from one node to another, through *goto chains (at most 40 labels deep).
function findWay(from, to) {
  const prev = {}, seen = { [from]: true }, q = [from];
  while (q.length) {
    const n = q.shift(); if (n === to) break;
    const node = graphNode(n); if (!node) continue;
    node.edges.forEach(e => { if (!seen[e.to]) { seen[e.to] = true; prev[e.to] = { from: n, picks: e.picks }; q.push(e.to); } });
  }
  if (!seen[to]) return null;
  const hops = []; for (let n = to; n !== from; n = prev[n].from) hops.unshift({ at: prev[n].from, picks: prev[n].picks });
  return hops;
}
function pathScript(d) {
  const b = readBoard(String(d.board || "")), ids = (d.cards || []).map(String);
  if (ids.length < 2) throw new Error("pick at least two cards, in the order the player meets them");
  const cards = ids.map(id => (b.cards || []).find(c => c.id === id));
  const nodes = cards.map((c, i) => {
    if (!c) throw new Error("card " + ids[i] + " is not on this board");
    const l = (c.links || []).find(x => x.type === "scene" && x.label);
    if (!l) throw new Error("\"" + (c.title || "card") + "\" has no scene label link; add one in its Links first");
    return sceneKey(l.file) + ":" + l.label.toLowerCase();
  });
  // A fight on the way: close in, then six rounds of attacks with forced high rolls, every step optional so it ends wherever the fight does.
  const ATTACK = { pick: "Attack with your", whileAvail: true, optional: true, rand: "high" }, FIGHT_STEPS = [ATTACK, { pick: "Push forward", optional: true, rand: "high" }];
  for (let r = 0; r < 6; r++) FIGHT_STEPS.push(ATTACK, { pick: "End your turn", optional: true, rand: "high" });
  const steps = [], gaps = [];
  for (let i = 0; i + 1 < nodes.length; i++) {
    const hops = findWay(nodes[i], nodes[i + 1]);
    if (!hops) { gaps.push("no way found from \"" + cards[i].title + "\" to \"" + cards[i + 1].title + "\" (through a *gosub, a *goto {variable} or a fight's result?): add those picks by hand"); break; }
    hops.forEach(h => {
      const n = graphNode(h.at); if (n && n.fight) FIGHT_STEPS.forEach(x => steps.push(Object.assign({}, x)));
      h.picks.forEach(p => steps.push({ pick: pickText(p) }));
    });
  }
  const lastNode = graphNode(nodes[nodes.length - 1]); if (!gaps.length && lastNode && lastNode.fight) FIGHT_STEPS.forEach(x => steps.push(Object.assign({}, x)));
  const first = nodes[0], scene = first.slice(0, first.lastIndexOf(":")), label = first.slice(first.lastIndexOf(":") + 1);
  // Where it goes: beside the scripts that already start in this scene, else story/<first folder of the scene>.
  const SCRIPTS = path.join(__dirname, "play_scripts"), names = {}, dirs = {}, likes = {};
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".json")) {
        names[e.name.slice(0, -5)] = true;
        try { const js = JSON.parse(fs.readFileSync(p, "utf8")); if (js.scene === scene) { dirs[dir] = (dirs[dir] || 0) + 1; ["preset", "weather", "time", "day"].forEach(k => { if (js[k]) { const m2 = likes[k] = likes[k] || {}; m2[js[k]] = (m2[js[k]] || 0) + 1; } }); } } catch (er) { /* not ours to judge */ }
      }
    }
  })(SCRIPTS);
  const dir = Object.keys(dirs).sort((a, z) => dirs[z] - dirs[a])[0] || path.join(SCRIPTS, "story", scene.split("/")[0]);
  const base = String(d.name || "").trim().replace(/\.json$/, "") || (String(d.board) + "_path_" + nodes[nodes.length - 1].slice(nodes[nodes.length - 1].lastIndexOf(":") + 1));
  if (!/^[\w-]+$/.test(base)) throw new Error("a script name takes letters, digits, _ and - only");
  if (names[base]) throw new Error("a play script called " + base + " already exists (names are unique across every folder); pick another name");
  const usual = (k, dflt) => { const m2 = likes[k] || {}; return Object.keys(m2).sort((a, z) => m2[z] - m2[a])[0] || dflt; };
  const watch = [];
  cards.forEach(c => (c.links || []).forEach(l => { if (l.type === "flag" && watch.indexOf(l.name) < 0) watch.push(l.name); }));
  const script = {
    note: "Made from the story board " + d.board + ": " + cards.map(c => c.title).join(" → ") + ". To finish it: the stats the start needs, the forced rolls on the steps that roll, and an expect block. " + (gaps.length ? "Gap: " + gaps.join("; ") + "." : ""),
    scene, label, preset: usual("preset", "Vanguard Line Fighter"), weather: usual("weather", "Clear"), time: usual("time", "Afternoon"), day: usual("day", undefined), rand: "high", refresh: true, followScenes: true,
    stats: { name: "Corin" }, steps, watch
  };
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, base + ".json");
  fs.writeFileSync(file, JSON.stringify(script, null, 2) + "\n");
  return { name: base, file: path.relative(ROOT, file).split(path.sep).join("/"), steps: steps.length, gaps, nodes };
}
// Write the script, run it once through play_all (which records its coverage), and say which cards on the path it reached.
function pathScriptRun(d) {
  const made = pathScript(d);
  return runScripts({ names: [made.name] }).then(r => {
    const cov = (readCoverage() || {})[made.name], ids = (d.cards || []).map(String);
    const reached = ids.filter((id, i) => { const n = made.nodes[i], f = n.slice(0, n.lastIndexOf(":")); return cov && ((cov.labels || {})[f] || []).indexOf(n.slice(n.lastIndexOf(":") + 1)) >= 0; });
    return Object.assign({ ok: true }, made, { run: r, reached });
  });
}

function flagNames() { return (fs.readFileSync(path.join(SCENES_DIR, "startup.txt"), "utf8").match(/^\*create\s+\S+/gm) || []).map(l => l.split(/\s+/)[1]); }
// FLAG LEDGER: for every flag a board's cards name, where the scenes create, set and read it. Scene files only (startup.txt is skipped: its parts in
// startup_parts/ are read instead, so each line is counted once). A read is the name on a command line, or inside ${} / @{} / {} in prose and option text.
const sceneText = {};
function sceneLines(abs) {
  const m = fs.statSync(abs).mtimeMs, c = sceneText[abs];
  if (c && c.m === m) return c.lines;
  const lines = fs.readFileSync(abs, "utf8").split(/\r?\n/);
  sceneText[abs] = { m, lines };
  return lines;
}
function sceneFiles() {
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".txt") && !(dir === SCENES_DIR && e.name === "startup.txt")) out.push(p);
    }
  })(SCENES_DIR);
  return out;
}
function jsMentions(names) {
  const out = {}, re = new RegExp("\\b(" + names.join("|") + ")\\b", "gi");
  const nameSet = new Set(names), sets = {};
  const loreReads = new Map();
  const addSet = (key, f) => {
    const k = key.toLowerCase();
    if (!nameSet.has(k)) return;
    const arr = sets[k] = sets[k] || [];
    if (!arr.includes(f)) arr.push(f);
  };
  for (const f of fs.readdirSync(GAME)) {
    if (!f.endsWith(".js")) continue;
    // A line that only lists a default ("name": "false",) is the save-defaults table in mygame.js, not a use.
    const text = fs.readFileSync(path.join(GAME, f), "utf8").split(/\r?\n/).filter(l => !/^\s*"\w+":\s*("[^"]*"|-?[\d.]+|true|false),?\s*$/.test(l)).join("\n");
    const found = new Set((text.match(re) || []).map(s => s.toLowerCase()));
    found.forEach(n => (out[n] = out[n] || []).push(f));
    // Direct stat assignments in game JS (e.g. s.has_hall_insignia = true, stats.foo = ...).
    for (const m of text.matchAll(/\b(?:s|stats)\.(\w+)\s*(?:[+\-*/]?=(?!=)|\+\+|--)/g)) addSet(m[1], f);
    // Insignia registration table in inventory-data.js writes these stat keys indirectly via s[p.jobs] / s[p.rank] / s[p.creditVar].
    if (f === "inventory-data.js") {
      for (const m of text.matchAll(/\b(?:jobs|rank|creditVar|registeredVar):\s*["'](\w+)["']/g)) addSet(m[1], f);
    }
    // Entries use string or function unlocks and test player stats when building conditional prose.
    if (/^lorebook-.*\.js$/.test(f)) {
      for (const line of text.split("\n")) {
        const keys = new Set();
        const unlock = line.match(/^\s*unlock:\s*["'](\w+)["']\s*,?\s*$/);
        if (unlock) keys.add(unlock[1].toLowerCase());
        for (const match of line.matchAll(/\btruthy\(s\.(\w+)\)|\bNumber\(s\.(\w+)\)|\bs\.(\w+)\s*(?=[!=]==?|[<>]=?)/g)) {
          keys.add((match[1] || match[2] || match[3]).toLowerCase());
        }
        for (const key of keys) loreReads.set(key, (loreReads.get(key) || 0) + 1);
      }
    }
  }
  return { files: out, sets, loreReads };
}
function flagLedger(name) {
  const b = readBoard(name), flags = {};
  (b.cards || []).forEach(c => (c.links || []).forEach(l => {
    if (l.type !== "flag" || !/^\w+$/.test(l.name || "")) return;
    const k = l.name.toLowerCase(), f = flags[k] = flags[k] || { name: l.name, cards: [], created: [], sets: [], reads: [], js: [], problems: [], notes: [] };
    f.cards.push({ id: c.id, title: c.title || "", status: c.status || "", value: l.value || "" });
  }));
  const names = Object.keys(flags);
  if (!names.length) return { flags: [] };
  const any = new RegExp("\\b(" + names.join("|") + ")\\b", "gi"), inner = /[$@]?!{0,2}\{[^}]*\}/g;
  for (const abs of sceneFiles()) {
    const file = path.relative(SCENES_DIR, abs).split(path.sep).join("/"), lines = sceneLines(abs);
    lines.forEach((raw, i) => {
      const t = raw.trim();
      if (!t || /^\*comment\b/i.test(t) || !any.test(t)) { any.lastIndex = 0; return; }
      any.lastIndex = 0;
      const at = { file, line: i + 1, text: t.length > 140 ? t.slice(0, 140) + "…" : t, dev: file === "dev_hub.txt" };
      const cmd = t.match(/^\*(create|temp|set|rand|input_text|input_number)\s+(\w+)\s*(.*)$/i);
      let readPart = t;
      if (cmd && flags[cmd[2].toLowerCase()]) {
        const f = flags[cmd[2].toLowerCase()], kind = cmd[1].toLowerCase();
        if (kind === "create" || kind === "temp") f.created.push(Object.assign({ kind, value: cmd[3] }, at));
        else f.sets.push(Object.assign({ value: kind === "set" ? cmd[3] : "" }, at));
        readPart = cmd[3];
        if (kind === "set") readPart = readPart.replace(new RegExp("\\b" + cmd[2] + "\\b", "gi"), ""); // *set x x+1 is not a read of x by anyone else
      }
      if (!readPart) return;
      const scan = /^\*/.test(t) ? readPart : (readPart.match(inner) || []).join(" ");
      const seen = new Set((scan.match(any) || []).map(s => s.toLowerCase()));
      seen.forEach(n => flags[n].reads.push(at));
    });
  }
  const js = jsMentions(names), made = new Set(flagNames().map(s => s.toLowerCase()));
  const lit = v => String(v).trim().replace(/^"(.*)"$/, "$1").toLowerCase();
  const plain = v => /^("[^"]*"|-?\d+(\.\d+)?|true|false)$/i.test(String(v).trim()); // a bare word is another variable, so the value is unknown
  names.forEach(k => {
    // The dev hub sets and reads everything for testing, so it never counts toward the checks.
    const f = flags[k], sets = f.sets.filter(x => !x.dev), reads = f.reads.filter(x => !x.dev);
    const planned = f.cards.every(c => c.status === "planned" || c.status === "idea" || c.status === "cut");
    f.js = js.files[k] || [];
    f.jsSets = js.sets[k] || [];
    f.loreReads = js.loreReads.get(k) || 0;
    const jsNote = f.js.length ? " (named in " + f.js.join(", ") + ", which may set or read it)" : "";
    if (!made.has(k) && !f.created.length) (sets.length || reads.length ? f.problems : f.notes).push("not created in startup.txt and no *temp");
    else if (!made.has(k) && f.created.every(c => c.kind === "temp")) f.notes.push("only a *temp, so it lasts one scene");
    if (!sets.length && !reads.length && !f.jsSets.length) (planned ? f.notes : f.problems).push("in no scene yet" + (f.sets.length + f.reads.length ? " outside the dev hub" : "") + jsNote);
    else if (!sets.length && f.jsSets.length) {
      f.notes.push("Set in JS (" + f.jsSets.join(", ") + ").");
      if (!reads.length && f.loreReads) f.notes.push("The Lorebook reads this flag.");
      else if (!reads.length) f.problems.push("set in JS but never read" + (f.reads.length ? " outside the dev hub" : "") + jsNote);
    }
    else if (!sets.length) f.problems.push("read but never set" + (f.sets.length ? " outside the dev hub" : "") + jsNote);
    else if (!reads.length && f.loreReads) f.notes.push("The Lorebook reads this flag.");
    else if (!reads.length) f.problems.push("set but never read" + (f.reads.length ? " outside the dev hub" : "") + jsNote);
    const vals = sets.map(s => s.value);
    const createdVals = f.created.filter(c => c.kind === "create" && !c.dev && plain(c.value)).map(c => c.value);
    const allVals = vals.concat(createdVals);
    f.cards.forEach(c => {
      const want = String(c.value || "").trim().split(/[\s(]/)[0]; // card values carry notes: "true (fail)"
      if (!want || !sets.length || !vals.every(plain)) return;
      if (!allVals.some(v => lit(v) === lit(want))) f.problems.push("card \"" + (c.title || "Untitled") + "\" wants " + want + ", but no *set outside the dev hub gives it that");
    });
  });
  return { flags: names.map(k => flags[k]).sort((a, b2) => (b2.problems.length > 0) - (a.problems.length > 0) || (a.name < b2.name ? -1 : 1)) };
}
// Open a scene file at a label in the designer's editor (Antigravity IDE, else VS Code, else the system's default program).
function openInEditor(file, label, atLine) {
  const abs = under(SCENES_DIR, file);
  if (!abs || !fs.existsSync(abs)) throw new Error("no scene file " + file);
  let line = Math.max(1, parseInt(atLine, 10) || 1);
  if (label) { const i = fs.readFileSync(abs, "utf8").split(/\r?\n/).findIndex(l => l.trim() === "*label " + label); if (i < 0) throw new Error("no label " + label + " in " + file); line = i + 1; }
  const la = process.env.LOCALAPPDATA || "";
  const eds = [path.join(la, "Programs", "Antigravity IDE", "bin", "antigravity-ide.cmd"), path.join(la, "Programs", "Microsoft VS Code", "bin", "code.cmd")].filter(p => fs.existsSync(p));
  const { spawn } = require("child_process");
  if (eds.length) spawn('"' + eds[0] + '" -g "' + abs + ":" + line + '"', { shell: true, detached: true, stdio: "ignore" }).unref();
  else execFile("cmd", ["/c", "start", "", abs]);
  return { file, line, editor: eds[0] ? path.basename(eds[0]) : "default" };
}
function sendJson(res, code, obj) { res.writeHead(code, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); }
function readBody(req) { return new Promise((resolve, reject) => { let body = ""; req.on("data", c => { body += c; if (body.length > 2e7) req.destroy(); }); req.on("end", () => { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } }); }); }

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
  if (overworld.handle(req, res, url, readBody)) return;
  if (req.method === "GET" && (p === "/" || p === "/index.html")) return sendFile(res, PAGE);
  if (req.method === "GET" && p === "/boards") return sendFile(res, BOARDS_PAGE);
  if (req.method === "GET" && p === "/draft") return sendFile(res, DRAFT_PAGE);
  if (req.method === "GET" && p === "/api/drafts") return sendJson(res, 200, listDrafts());
  if (req.method === "GET" && p === "/api/draft") {
    const f = under(RQ_DIR, url.searchParams.get("file") || "");
    if (!f || !f.endsWith(".md") || !fs.existsSync(f)) return sendJson(res, 404, { error: "no draft " + url.searchParams.get("file") });
    return sendJson(res, 200, { file: url.searchParams.get("file"), text: fs.readFileSync(f, "utf8"), version: String(fs.statSync(f).mtimeMs) });
  }
  if (req.method === "POST" && p === "/api/draft-save") {
    readBody(req).then(d => {
      const rel = String(d.file || ""), f = under(RQ_DIR, rel);
      if (!f || !f.endsWith(".md") || !fs.existsSync(f)) throw new Error("no draft " + rel);
      if (typeof d.text !== "string") throw new Error("missing text");
      const curVer = String(fs.statSync(f).mtimeMs);
      if (d.version !== undefined && d.version !== curVer) {
        const e = new Error("the draft file changed on disk since you loaded it; click Reload file first");
        e.conflict = true;
        throw e;
      }
      fs.writeFileSync(f, d.text, "utf8");
      sendJson(res, 200, { ok: true, file: rel, version: String(fs.statSync(f).mtimeMs) });
    }).catch(e => sendJson(res, e.conflict ? 409 : 400, { ok: false, conflict: !!e.conflict, error: e.message }));
    return;
  }
  if (req.method === "POST" && p === "/api/path-script") { readBody(req).then(pathScriptRun).then(r => sendJson(res, 200, r)).catch(e => sendJson(res, 400, { error: e.message })); return; }
  if (req.method === "POST" && p === "/api/draft-from-board") { readBody(req).then(d => sendJson(res, 200, draftFromBoard(String(d.name || "")))).catch(e => sendJson(res, 400, { error: e.message })); return; }
  if (req.method === "GET" && p === "/api/ping") return sendJson(res, 200, { app: "dungeon_plotter", lan, started: STARTED });
  if (req.method === "GET" && p === "/api/boards") return sendJson(res, 200, listBoards());
  if (req.method === "GET" && p === "/api/board") { try { return sendJson(res, 200, readBoard(url.searchParams.get("name") || "")); } catch (e) { return sendJson(res, 404, { error: e.message }); } }
  if (req.method === "GET" && p === "/api/scenes") return sendJson(res, 200, sceneIndex());
  if (req.method === "GET" && p === "/api/ledger") { try { return sendJson(res, 200, flagLedger(url.searchParams.get("name") || "")); } catch (e) { return sendJson(res, 404, { error: e.message }); } }
  if (req.method === "GET" && p === "/api/flags") return sendJson(res, 200, flagNames());
  if (req.method === "GET" && p === "/api/coverage") { try { return sendJson(res, 200, boardCoverage(url.searchParams.get("name") || "")); } catch (e) { return sendJson(res, 404, { error: e.message }); } }
  if (req.method === "GET" && p === "/api/context/people") { try { return sendJson(res, 200, bundler.choices()); } catch (e) { return sendJson(res, 500, { error: e.message }); } }
  if (req.method === "GET" && p === "/api/context/planning") { try { return sendJson(res, 200, bundler.planningSummary()); } catch (e) { return sendJson(res, 500, { error: e.message }); } }
  if (req.method === "POST" && /^\/api\/context\/(plan|build|show)$/.test(p)) {
    readBody(req).then(d => {
      if (p.endsWith("plan")) return sendJson(res, 200, bundler.summary(d.people, d.names));
      if (p.endsWith("show")) {
        const f = under(path.join(ROOT, "dist"), path.basename(String(d.file || "")));
        if (!f || !/(_context|planning_bundle)\.txt$/.test(f) || !fs.existsSync(f)) throw new Error("no file " + d.file);
        if (process.platform === "win32") execFile("explorer", ["/select,", f], () => {});
        return sendJson(res, 200, { ok: true });
      }
      const r = bundler.build(d.people, d.names, d.modes, d.planning);
      sendJson(res, 200, { ok: true, file: r.file, tokens: r.tokens, items: r.items, left: r.left });
    }).catch(e => sendJson(res, 400, { error: e.message }));
    return;
  }
  if (req.method === "POST" && p === "/api/run-scripts") { readBody(req).then(runScripts).then(r => sendJson(res, 200, r)).catch(e => sendJson(res, 400, { ok: false, error: e.message })); return; }
  // Text search over every board: a card matches when every word of q is in its title, text or links.
  if (req.method === "GET" && p === "/api/search") {
    const words = (url.searchParams.get("q") || "").toLowerCase().split(/\s+/).filter(Boolean), hits = [];
    if (words.length) allBoards().forEach(({ name, board }) => (board.cards || []).forEach(c => {
      const hay = [c.title, c.text, JSON.stringify(c.links || [])].join(" ").toLowerCase();
      if (words.every(w => hay.includes(w))) hits.push({ board: name, boardTitle: board.title || name, card: c.id, title: c.title || "", text: String(c.text || "").slice(0, 140) });
    }));
    return sendJson(res, 200, hits);
  }
  // Cards on any board that link to one dungeon map place: the plotter lists them beside the place.
  if (req.method === "GET" && p === "/api/backlinks") {
    const map = url.searchParams.get("map"), node = url.searchParams.get("node"), hits = [];
    allBoards().forEach(({ name, board }) => (board.cards || []).forEach(c => {
      if ((c.links || []).some(l => l.type === "map" && l.map === map && (!node || l.node === node))) hits.push({ board: name, boardTitle: board.title || name, card: c.id, title: c.title || "" });
    }));
    return sendJson(res, 200, hits);
  }
  if (req.method === "POST" && (p === "/api/board" || p === "/api/open")) {
    readBody(req).then(d => {
      if (p === "/api/open") return sendJson(res, 200, Object.assign({ ok: true }, openInEditor(String(d.file || ""), String(d.label || ""), d.line)));
      const version = saveBoard(String(d.name || ""), d.board || {}, d.base);
      sendJson(res, 200, { ok: true, version, file: "Resources & Quest/boards/" + d.name + ".json" });
    }).catch(e => sendJson(res, e.conflict ? 409 : 400, { ok: false, conflict: !!e.conflict, error: e.message }));
    return;
  }
  if (req.method === "GET" && p === "/api/maps") {
    res.writeHead(200, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" });
    return res.end(JSON.stringify(loadMaps()));
  }
  if (req.method === "GET" && p === "/api/notes") {
    res.writeHead(200, { "Content-Type": TYPES[".json"], "Cache-Control": "no-store" });
    return res.end(JSON.stringify(readNotes(url.searchParams.get("map") || "")));
  }
  if (req.method === "GET" && p.startsWith("/dungeon-art/")) { const f = under(ART_DIR, p.slice(13)); return f ? sendFile(res, f) : (res.writeHead(403), res.end()); }
  // The backdrops are in /scenery beside web/, not inside web/mygame, so the draft page's /game/scenery/... links need a route of their own (it must come before /game/).
  if (req.method === "GET" && p.startsWith("/game/scenery/")) { const f = under(path.join(ROOT, "scenery"), p.slice(14)); return f ? sendFile(res, f) : (res.writeHead(403), res.end()); }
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
const lan = process.argv.includes("--lan");
const STARTED = Date.now();
// --open opens the plotter; --open=/boards opens the story boards.
const openArg = process.argv.find(a => /^--open(=|$)/.test(a)), openPath = openArg && openArg.includes("=") ? openArg.split("=")[1] : "/";
function openPage(url) { if (openArg) execFile(process.platform === "win32" ? "cmd" : "xdg-open", process.platform === "win32" ? ["/c", "start", "", url] : [url]); }
function lanAddresses() {
  const ifaces = os.networkInterfaces(), list = [];
  for (const [name, addrs] of Object.entries(ifaces)) {
    for (const a of addrs || []) {
      const fam = typeof a.family === "string" ? a.family : (a.family === 4 ? "IPv4" : "");
      if (fam !== "IPv4" || a.internal || a.address.startsWith("169.254.")) continue;
      list.push({ name, address: a.address });
    }
  }
  const rank = x => (/wi-?fi|wlan|ethernet/i.test(x.name) && !/vethernet|wsl|virtual|vbox|vmware|hyper-v/i.test(x.name) ? 0 : 1) * 10 + (/^192\.168\./.test(x.address) ? 0 : /^10\./.test(x.address) ? 1 : 2);
  return list.sort((a, b) => rank(a) - rank(b));
}
function printLanUrls(port) {
  const addrs = lanAddresses();
  if (!addrs.length) { console.log("LAN mode is on, but no local network IPv4 address was found."); return; }
  console.log("Tablet / LAN (same Wi-Fi):");
  addrs.forEach(a => console.log("  http://" + a.address + ":" + port + "/boards   (" + a.name + ")"));
}
// Is a planning-tools server already answering on this port? Asked before listening, not only when the port is refused: Windows lets a server for this PC and one for the
// whole network share a port without an error, and then each address reaches a different one.
function running(port) {
  return new Promise(resolve => {
    const rq = http.get("http://127.0.0.1:" + port + "/api/ping", { timeout: 2000 }, r => {
      let b = ""; r.on("data", c => { b += c; }); r.on("end", () => { try { const d = JSON.parse(b); resolve(d.app === "dungeon_plotter" ? d : null); } catch (_) { resolve(null); } });
    });
    rq.on("timeout", () => rq.destroy()); rq.on("error", () => resolve(null));
  });
}
async function start(port) {
  const info = port ? await running(port) : null;
  if (info) {
    const url = "http://localhost:" + port + openPath;
    const newest = Math.max(...["dungeon_plotter.js", "overworld_tool.js", "build_context_bundle.js"].map(f => fs.statSync(path.join(__dirname, f)).mtimeMs));
    if (!info.started || info.started < newest || (lan && !info.lan)) {
      console.log("The planning tools are already running in another window, " + (lan && !info.lan ? "for this PC only." : "started before their files last changed."));
      console.log("Close that window, then run this again.");
      process.exitCode = 1;
      return;
    }
    console.log("Already running: " + url + " (this window can be closed)");
    if (info.lan) printLanUrls(port);
    openPage(url);
    return;
  }
  server.once("error", e => { if (e.code !== "EADDRINUSE" || port === 0) throw e; start(0); });   // something else has the port: take a free one
  server.listen(port, lan ? "0.0.0.0" : "127.0.0.1", () => {
    const p = server.address().port;
    const base = "http://localhost:" + p;
    console.log("Dungeon plotter: " + base + "/   Story boards: " + base + "/boards   Overworld: " + base + "/overworld   (Ctrl+C to stop)");
    if (lan) printLanUrls(p);
    openPage(base + openPath);
  });
}
start(wanted);
