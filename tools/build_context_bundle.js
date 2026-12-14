#!/usr/bin/env node
/*
 * build_context_bundle.js: gathers everything the game already has about one or more CHARACTERS, STORY BOARDS, TOWNS or DUNGEONS into one text file for an outside AI, together
 * with any of the planning files (rules, shared lore, items; the groups in planning_bundle.json). The story boards' Bundle button uses it through tools/dungeon_plotter.js; it also runs on its own:
 *
 *   node tools/build_context_bundle.js --people                         every character it can find (lorebook "people" entries)
 *   node tools/build_context_bundle.js rennick corisande_morvath        writes dist/rennick_corisande_morvath_context.txt
 *   node tools/build_context_bundle.js rennick --list                   shows what would go in and its size, writes nothing
 *   node tools/build_context_bundle.js "name:Grell"                     a name with no lorebook entry
 *   node tools/build_context_bundle.js board:nine_court                 a story board (Resources & Quest/boards/nine_court.json); mixes with characters
 *   node tools/build_context_bundle.js town:esthorpe                    a town or a Port Valen district; --towns lists them
 *   node tools/build_context_bundle.js dungeon:ashstone_barrow          a dungeon (web/mygame/dungeons/<name>.js); --dungeons lists them
 *
 * What it looks at: the character's lorebook entry, the roleplay sheet (rp-characters/*.js), quest log entries, scene files, .md documents and drafts, story boards
 * and the stats named after them. Each is an ITEM that can be off, "part" (only the passages that name them) or "whole" (the full file).
 *
 * NAMES: a strong name (the lorebook entry's title and link names) counts anywhere. A weak name (the first name of someone the lorebook only links by a longer
 * name) counts only in a file where a strong name also appears, so a shared first name alone does not pull in another character's village.
 * PASSAGES: a scene is cut at its *labels, a document at its headings. A passage over LONG characters is trimmed to the lines round each mention. A short
 * passage between two that match is kept too, since it often only says "he" or "she".
 * BOARDS: a board brings its cards, the scene labels its cards link to (a linked label is never trimmed), its linked drafts and dungeon places, where each of
 * its flags is set and read, the quest log entries that read those flags, the documents that name the board or its scenes, and the lorebook entries of
 * everyone and everything its cards name. The people it names are offered as characters to add in full.
 * TOWNS: a town is a scene folder with a file of its own name in it (harwick/esthorpe/esthorpe.txt); the folders inside it are its places unless they are
 * towns too. A picked town starts with its LOCATIONS on and nothing else: the scenes a player walks about in, so an outside AI can see where a quest's choice
 * could join the open world. Its quests, jobs, dungeons, events and private visits (pieceOf says which file is what), its place guide, lorebook entries, map
 * facts, quest log entries and documents are listed, off. Someone's home is the first town or district among their lorebook tags. A location file too big to
 * send whole goes as its place pages and the menus they open (placePages).
 * DUNGEONS: discovered from web/mygame/dungeons/*.js. A picked dungeon brings its map file, designer notes (Resources & Quest/dungeon_notes/<name>.json), its
 * scene file(s) (using placePages as the "part" form when large), startup state flags, overworld/scenery facts, matching lorebook entry, quest log entries,
 * and related boards and documents (boards off by default).
 * WHOLE: a file defaults to whole when it is named after them or when its matching passages are most of it.
 * Off by default: the "core" planning files and a draft whose board is already built (the scene replaces it).
 * PLANNING FILES: a row per core file and per other group, each on or off; with any on, the file also lists every scene and picture key. An item whose source
 * file is already in as a planning file is left out, so nothing goes in twice (srcOf). With nothing picked, the planning files are built alone.
 * Token counts are estimates (bytes / 4), as in build_planning_bundle.js.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const planning = require("./build_planning_bundle.js");

const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const SCENES = path.join(GAME, "scenes");
const RQ = path.join(ROOT, "Resources & Quest");
const OUT_DIR = path.join(ROOT, "dist");
const LONG = 6000, AROUND = 12, BRIDGE = 2500, WHOLE_SHARE = 0.45, WHOLE_MAX = 120000, HOME_LINKS = 3, SETS_SHOWN = 12, HEAD_NOTE = 1200;
const DISTRICTS = ["dredge_end", "middle_ward", "civic_heights", "upper_wharves"];   // Port Valen's wards with a scene file of their own
// Town files that are not a location but that pieceOf cannot tell from QUESTS.md or their folder.
const PIECES = {
  port_valen_silt_conduits: "dungeon", port_valen_random_encounters: "events", milling_fair: "event", pellam_ewe: "quest",
  janna_alcove: "private visits", talia_loft: "private visits", lina_verner: "private visits", vera_marsh: "private visits", innkeepers_daughter: "private visits"
};
const RANKS = new Set(("captain master mistress mother father sister brother deacon cleric factor baron baroness count countess lord lady dame sir steward dockmaster " +
  "commonwarden warden sergeant chief clerk the old mayor reeve marshal commander magistrate doctor viscount viscountess castellan").split(" "));

const TOP = "(top of the file)";
const cache = {};
function read(abs) {
  const m = fs.statSync(abs).mtimeMs, c = cache[abs];
  if (c && c.m === m) return c.text;
  const text = fs.readFileSync(abs, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  cache[abs] = { m, text };
  return text;
}
const rel = abs => path.relative(ROOT, abs).split(path.sep).join("/");
const tokens = s => Math.round(Buffer.byteLength(s) / 4);
const k = n => n < 950 ? String(n) : (n / 1000).toFixed(1) + "k";
function walk(dir, ext, skip) {
  return fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1).flatMap(e => {
    const p = path.join(dir, e.name);
    if (skip && skip(p, e)) return [];
    return e.isDirectory() ? walk(p, ext, skip) : e.name.endsWith(ext) ? [p] : [];
  });
}

// ---------- the characters ----------
const loreFiles = () => fs.readdirSync(GAME).filter(f => /^lorebook-.*\.js$/.test(f)).sort().map(f => path.join(GAME, f));
// Text that may be a function of the save: called with every flag reading as true.
function textOf(v) {
  if (typeof v !== "function") return v || "";
  try { return v(new Proxy({}, { get: () => "true" })) || ""; } catch (e) { return ""; }
}
let peopleCache = null;
function people() {
  const stamp = loreFiles().map(f => fs.statSync(f).mtimeMs).join();
  if (peopleCache && peopleCache.stamp === stamp) return peopleCache.list;
  const box = { console }; box.window = box;
  vm.createContext(box);
  const files = loreFiles(), own = {};
  // lorebook-data.js starts the list the regional files add to.
  files.sort((a, b) => (b.endsWith("lorebook-data.js") ? 1 : 0) - (a.endsWith("lorebook-data.js") ? 1 : 0)).forEach(f => {
    vm.runInContext(read(f), box, { filename: f });
    ((box.LOREBOOK || {}).entries || []).forEach(e => { if (!own[e.id]) own[e.id] = f; });
  });
  const every = box.LOREBOOK.entries.map(e => ({ id: e.id, title: String(textOf(e.title) || e.id), strong: [...new Set([String(textOf(e.title) || e.id), ...(e.link || [])])], file: own[e.id], category: e.category, tags: [...(e.tags || [])], aliases: [...(e.aliases || [])], see: [...(e.see || [])] }));
  const all = box.LOREBOOK.entries.filter(e => e.category === "people"), ids = new Set(all.map(e => e.id));
  const list = all.map(e => {
    const title = String(textOf(e.title) || e.id), strong = [...new Set([title, ...(e.link || [])].filter(Boolean))];
    return { id: e.id, title, sub: String(textOf(e.sub)), tags: [...(e.tags || [])], see: [...(e.see || [])].filter(i => ids.has(i)), strong, weak: weakNames(title, strong), file: own[e.id] };
  }).sort((a, b) => a.title < b.title ? -1 : 1);
  peopleCache = { stamp, list, every };
  return list;
}
function loreEntries() { people(); return peopleCache.every; }
function weakNames(title, strong) {
  const first = title.split(/\s+/).find(w => !RANKS.has(w.toLowerCase()) && /^\p{Lu}/u.test(w));
  return first && first.length > 2 && !strong.includes(first) ? [first] : [];
}
// ask: ["rennick", "name:Grell"]; names: { id: ["Rennick", "Osric"] } replaces the names looked for.
function resolve(ask, names) {
  return (ask || []).map(id => {
    if (/^board:/.test(id)) return boardSubject(id);
    if (/^town:/.test(id)) {
      const t = towns().find(x => x.id === id);
      if (!t) throw new Error('no town "' + id.slice(5) + '" (--towns lists them)');
      return Object.assign({}, t, { town: true, see: [], strong: t.title.includes(t.tag) && t.tag !== t.title ? [t.title, t.tag] : [t.title], weak: [] });
    }
    if (/^dungeon:/.test(id)) {
      const d = dungeons().find(x => x.id === id);
      if (!d) throw new Error('no dungeon "' + id.slice(8) + '" (--dungeons lists them)');
      return Object.assign({}, d, { dungeon: true, see: [], weak: [] });
    }
    const own = names && Array.isArray(names[id]) ? names[id].map(s => String(s).trim()).filter(Boolean) : null;
    if (/^name:/.test(id)) {
      const n = id.slice(5).trim();
      if (!n) throw new Error("an empty name");
      return { id, slug: slug(n), title: n, sub: "", tags: [], see: [], strong: own && own.length ? own : [n], weak: [], file: null };
    }
    const p = people().find(x => x.id === id);
    if (!p) throw new Error('no character "' + id + '" in the lorebook (for a name without an entry, use name:' + id + ")");
    if (!own || !own.length) return Object.assign({ slug: p.id }, p);
    // An edited list: names typed in are strong; a name that was weak stays weak.
    return Object.assign({ slug: p.id }, p, { strong: own.filter(n => !p.weak.includes(n)), weak: own.filter(n => p.weak.includes(n)) });
  });
}
// A board as a subject: its labels by scene file, its flags, drafts and dungeon places, and the names a document would use for it.
function boardSubject(id) {
  const name = id.slice(6), b = boards().find(x => x.name === name);
  if (!b) throw new Error('no board "' + name + '"');
  const s = { id, slug: slug(name) + "_board", title: b.b.title || name, sub: "story board", board: b, labels: {}, flags: [], drafts: [], maps: {}, tags: [], see: [], strong: [], weak: [] };
  (b.b.cards || []).forEach(c => (c.links || []).forEach(l => {
    if (l.type === "scene" && l.file) (s.labels[l.file] = s.labels[l.file] || new Set()).add(String(l.label || TOP).toLowerCase());
    else if (l.type === "flag" && /^\w+$/.test(l.name || "") && !s.flags.includes(l.name)) s.flags.push(l.name);
    else if (l.type === "draft" && l.file && !s.drafts.includes(l.file)) s.drafts.push(l.file);
    else if (l.type === "map" && /^\w+$/.test(l.map || "")) (s.maps[l.map] = s.maps[l.map] || new Set()).add(l.node || "");
  }));
  if (!s.drafts.includes("drafts/" + name + ".md")) s.drafts.push("drafts/" + name + ".md");
  // The scenes that are mostly this quest's, as against a hub it passes through.
  s.home = Object.keys(s.labels).filter(f => s.labels[f].size >= HOME_LINKS).map(f => path.basename(f, ".txt"));
  s.cardText = [s.title].concat((b.b.cards || []).filter(c => c.status !== "cut").map(c => [c.title, c.text].join("\n"))).join("\n");
  s.named = [...new Set([name, ...s.home])];
  return s;
}
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "name";
function wordRe(names) {
  if (!names.length) return null;
  return new RegExp("(?<![\\p{L}\\p{N}_])(?:" + names.slice().sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")).join("|") + ")(?![\\p{L}\\p{N}_])", "u");
}
// A test for one file's lines: each person's weak names join in only when a strong one is somewhere in that file.
function matcher(who, text) {
  const names = [], found = [];
  who.forEach(p => {
    const s = wordRe(p.strong);
    if (s ? !s.test(text) : !(p.weak.length && wordRe(p.weak).test(text))) return;
    names.push(...p.strong, ...p.weak); found.push(p.title);
  });
  const re = wordRe(names);
  return re ? { re, found } : null;
}

// ---------- cutting files into passages ----------
function cut(text, kind) {
  const lines = text.split("\n"), head = kind === "scene" ? /^\s*\*label\s+(\S+)/ : /^#{1,6}\s+(.+)/;
  const out = []; let c = { name: TOP, from: 1, lines: [] };
  lines.forEach((l, i) => {
    const m = l.match(head);
    if (m) { if (c.lines.length) out.push(c); c = { name: m[1].trim(), from: i + 1, lines: [] }; }
    c.lines.push(l);
  });
  out.push(c);
  return out;
}
// Only the lines round each mention, for a long passage. The first lines are always kept: they hold the label and the page title.
function trim(sec, hit) {
  if (sec.lines.join("\n").length <= LONG) return sec.lines.join("\n").trimEnd();
  const keep = new Array(sec.lines.length).fill(false);
  for (let i = 0; i < Math.min(4, keep.length); i++) keep[i] = true;
  sec.lines.forEach((l, i) => { if (hit(l)) for (let j = Math.max(0, i - AROUND); j <= Math.min(keep.length - 1, i + AROUND); j++) keep[j] = true; });
  const out = []; let gap = 0;
  keep.forEach((y, i) => {
    if (!y) { gap++; return; }
    if (gap) { out.push("[... " + gap + " lines left out ...]"); gap = 0; }
    out.push(sec.lines[i]);
  });
  if (gap) out.push("[... " + gap + " lines left out ...]");
  return out.join("\n").trimEnd();
}
// The passages of one file that name the characters, or null. A scene's *comment lines do not count as a mention.
// For a board: labels is the set of linked labels in this scene, docNames the names a document would use for it; boardTitles the boards that asked.
function passages(abs, kind, who, labels, docNames, boardTitles) {
  const text = read(abs), m = matcher(who.filter(p => !p.board && !p.town && !p.dungeon), text), dre = docNames && docNames.length ? wordRe(docNames) : null;
  if (!m && !labels && !(dre && dre.test(text))) return null;
  const hit = l => !(kind === "scene" && /^\s*\*comment\b/.test(l)) && ((m && m.re.test(l)) || (dre && dre.test(l)));
  const linked = s => !!labels && labels.has(s.name.toLowerCase());
  const secs = cut(text, kind), own = secs.map(s => linked(s) || s.lines.some(hit)), on = own.slice(), matched = own.filter(Boolean).length;
  if (!matched) return null;
  for (let i = 1; i < secs.length - 1; i++) if (!own[i] && own[i - 1] && own[i + 1] && secs[i].lines.join("\n").length <= BRIDGE) on[i] = true;
  const used = secs.filter((s, i) => on[i]);
  const unit = kind === "scene" ? "label" : "section";
  const part = used.map(s => "--- " + unit + ": " + s.name + " (from line " + s.from + ") ---\n" + (linked(s) ? s.lines.join("\n").trimEnd() : trim(s, hit))).join("\n\n") +
    (used.length < secs.length ? "\n\n[" + (secs.length - used.length) + " other " + unit + "s of this file are not included]" : "");
  const share = part.length / Math.max(1, text.length);
  return { text, part, matched, total: secs.length, share, found: (m ? m.found : []).concat(labels || (dre && dre.test(text)) ? boardTitles || [] : []), unit };
}

// ---------- blocks of data files ----------
// The source of the object that holds the line `id: "x"` (or, for a key, the line `x: {`): from its opening brace to the closing one at the same indent.
function blockAt(lines, i, open) {
  let s = i;
  if (open) { while (s >= 0 && !/^\s*\{\s*(\/\/.*)?$/.test(lines[s]) && !/^\s*\{\s*id:/.test(lines[s])) s--; if (s < 0) return ""; }
  const ind = lines[s].match(/^\s*/)[0];
  if (/\},?\s*$/.test(lines[s]) && lines[s].trim().startsWith("{")) return lines[s];
  let e = s + 1;
  while (e < lines.length && !(lines[e].startsWith(ind + "}") )) e++;
  return lines.slice(s, e + 1).join("\n");
}
function loreBlock(p) {
  if (!p.file) return "";
  const lines = read(p.file).split("\n"), i = lines.findIndex(l => new RegExp('\\bid:\\s*"' + p.id + '"').test(l));
  return i < 0 ? "" : blockAt(lines, i, true);
}
function questBlocks(who) {
  const lines = read(path.join(GAME, "quest-data.js")).split("\n"), out = [];
  lines.forEach((l, i) => {
    const m = l.match(/^\s*(?:\{\s*)?id:\s*"([\w-]+)"/);
    if (!m) return;
    const text = blockAt(lines, i, true), mt = text && matcher(who, text);
    if (mt) out.push({ id: m[1], title: (text.match(/title:\s*"([^"]+)"/) || [])[1] || m[1].replace(/_/g, " "), text, found: mt.found });
  });
  return out;
}
// rp-characters/*.js (and rp-data.js): the character's own sheet and the scenes written for them (top-level keys that are, or begin with, their id or first name, or that name them as the character).
function rpBlocks(p) {
  if (!p.file) return [];
  const dir = path.join(GAME, "rp-characters");
  const files = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort().map(f => path.join(dir, f))
    : [path.join(GAME, "rp-data.js")];
  const first = p.id.split("_")[0], out = [];
  files.forEach(abs => {
    const lines = read(abs).split("\n"), src = rel(abs);
    lines.forEach((l, i) => {
      const m = l.match(/^ {4}(\w+): \{\s*$/);
      if (!m || m[1] === "characters" || m[1] === "scenes") return;
      const text = blockAt(lines, i, false);
      if (m[1] === p.id || m[1].startsWith(p.id + "_") || new RegExp('\\b(?:character|char|npc|npcId|who):\\s*"' + p.id + '"').test(text) || (p.id.includes("_") && first.length > 3 && m[1].startsWith(first + "_"))) out.push({ key: m[1], text, src });
    });
  });
  return out;
}
function statLines(p) {
  const words = [...new Set([p.slug, ...p.strong.concat(p.weak).filter(n => !/\s/.test(n)).map(slug)])].filter(w => w.length > 3);
  if (!words.length) return [];
  const re = new RegExp("^\\*create\\s+(?:\\w+_)?(?:" + words.join("|") + ")(?:_\\w+)?\\s");
  return read(path.join(SCENES, "startup.txt")).split("\n").filter(l => re.test(l));
}

// ---------- boards ----------
function boardText(b, cards) {
  const title = {}; (b.cards || []).forEach(c => { title[c.id] = c.title || c.id; });
  return cards.map(c => {
    const out = (b.threads || []).filter(t => t.from === c.id || (t.dir === "both" && t.to === c.id)).map(t => "    -> " + (title[t.from === c.id ? t.to : t.from] || "?") + (t.label ? ' ("' + t.label + '")' : ""));
    const links = (c.links || []).map(l => l.type === "scene" ? "scene " + l.file + " " + (l.label || "") : l.type === "flag" ? "flag " + l.name + (l.value ? " = " + l.value : "") : l.type === "draft" ? "draft " + l.file + " # " + (l.section || "") : l.type === "map" ? "map " + l.map + " " + (l.node || "") : "").filter(Boolean);
    return "* [" + (c.status || "no status") + "] " + (c.title || "(untitled)") + (c.text ? "\n" + c.text.split("\n").map(l => "    " + l).join("\n") : "") + (links.length ? "\n    links: " + links.join("; ") : "") + (out.length ? "\n" + out.join("\n") : "");
  }).join("\n\n");
}
function boards() {
  const dir = path.join(RQ, "boards");
  return (fs.existsSync(dir) ? walk(dir, ".json") : []).map(f => { try { return { abs: f, name: path.basename(f, ".json"), b: JSON.parse(read(f)) }; } catch (e) { return null; } }).filter(Boolean);
}
// Drafts whose board is mostly built: { "drafts/x.md": true }.
function builtDrafts(bs) {
  const out = {};
  const mostly = xs => xs.length && xs.filter(s => s === "built").length >= xs.length * 0.7;
  bs.forEach(({ name, b }) => {
    // drafts/<board name>.md is that board's draft even when no card links to it.
    if (mostly((b.cards || []).map(c => c.status).filter(s => s && s !== "cut"))) out["drafts/" + name + ".md"] = true;
    const cards = (b.cards || []).filter(c => c.status && c.status !== "cut" && (c.links || []).some(l => l.type === "draft")), by = {};
    cards.forEach(c => c.links.forEach(l => { if (l.type === "draft") (by[l.file] = by[l.file] || []).push(c.status); }));
    Object.keys(by).forEach(f => { if (mostly(by[f])) out[f] = true; });
  });
  return out;
}

// Where each flag is created, set and read in the scenes (the dev hub left out). Sets are quoted; reads are counted per file, since a stage flag is read everywhere.
function flagText(flags) {
  const re = new RegExp("\\b(" + flags.join("|") + ")\\b", "g"), info = {}, inner = /[$@]?!{0,2}\{[^}]*\}/g;
  flags.forEach(f => { info[f] = { made: "", sets: [], reads: {} }; });
  read(path.join(SCENES, "startup.txt")).split("\n").forEach(l => { const m = l.match(/^\*create\s+(\w+)\s+(.*)/); if (m && info[m[1]]) info[m[1]].made = m[2].trim(); });
  gameScenes().forEach(abs => {
    const text = read(abs), file = path.relative(SCENES, abs).split(path.sep).join("/");
    if (text.search(re) < 0) return;
    text.split("\n").forEach((raw, i) => {
      const t = raw.trim();
      if (!t || /^\*comment\b/.test(t) || t.search(re) < 0) return;
      const c = t.match(/^\*(set|rand|input_text|input_number|temp)\s+(\w+)\s*(.*)$/), mine = c && info[c[2]];
      if (mine) mine.sets.push(file + ":" + (i + 1) + "  " + t);
      const scan = c ? c[3] : t.startsWith("*") ? t : (t.match(inner) || []).join(" ");
      new Set(scan.match(re) || []).forEach(n => { if (!(mine && n === c[2])) info[n].reads[file] = (info[n].reads[file] || 0) + 1; });
    });
  });
  return flags.map(f => {
    const x = info[f], r = Object.keys(x.reads);
    return f + (x.made ? " (starts as " + x.made + ")" : " (not created in the game yet)") + "\n" +
      (x.sets.length ? x.sets.slice(0, SETS_SHOWN).map(s => "    set  " + s).join("\n") + (x.sets.length > SETS_SHOWN ? "\n    ... and " + (x.sets.length - SETS_SHOWN) + " more sets" : "") : "    never set in a scene") +
      "\n    read " + (r.length ? r.map(n => n + " (" + x.reads[n] + ")").join(", ") : "in no scene");
  }).join("\n");
}
// The dungeon places a board links to, with the designer's notes on them.
function mapItem(name, nodes) {
  const f = path.join(GAME, "dungeons", name + ".js");
  if (!fs.existsSync(f)) return null;
  const lines = read(f).split("\n"), nf = path.join(RQ, "dungeon_notes", name + ".json"), want = [...nodes].filter(Boolean);
  let notes = {}; try { notes = JSON.parse(read(nf)).places || {}; } catch (e) { /* no notes for this map */ }
  const part = want.map(n => {
    const i = lines.findIndex(l => new RegExp('^\\s*"?' + n + '"?:\\s*\\{').test(l));
    const at = i < 0 ? n + ": not on the map yet" : /\}\s*,?\s*(\/\/.*)?$/.test(lines[i]) ? lines[i].trim() : blockAt(lines, i, false);
    const note = notes[n]; return at + (note ? "\n    designer's note: " + (typeof note === "string" ? note : JSON.stringify(note)) : "");
  }).join("\n");
  const modes = { whole: read(f).trimEnd() }; if (part) modes.part = part;
  return item("web/mygame/dungeons/" + name + ".js", "Dungeon places", name, want.length ? want.length + " linked places" : "the whole map is linked", modes, part ? "part" : "whole");
}
const gameScenes = () => walk(SCENES, ".txt", (p, e) => e.name === "startup_parts" || e.name === "startup.txt" || e.name === "dev_hub.txt" || /\.generated\./.test(e.name));

// ---------- towns ----------
function towns() {
  const hubs = [], title = id => (loreEntries().find(e => e.category === "places" && e.id === id) || {});
  (function look(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory() && e.name !== "startup_parts").forEach(e => {
      const d = path.join(dir, e.name), hub = path.join(d, e.name.toLowerCase() + ".txt"), key = e.name.toLowerCase();
      if (fs.existsSync(hub) && title(key).title) hubs.push({ key, dir: d, hub });
      look(d);
    });
  })(SCENES);
  const dirs = new Set(hubs.map(h => h.dir)), list = hubs.map(h => ({ key: h.key, hub: h.hub, dir: h.dir, files: walk(h.dir, ".txt", (p, e) => e.isDirectory() && dirs.has(p)), inside: hubs.filter(x => path.dirname(x.dir) === h.dir).map(x => x.key) }));
  const pv = list.find(t => t.key === "port_valen");
  if (pv) DISTRICTS.forEach(d => {
    const f = path.join(pv.dir, "port_valen_" + d + ".txt");
    if (fs.existsSync(f) && title(d).title) { list.push({ key: d, hub: f, dir: null, files: [f], inside: [], of: "port_valen" }); pv.inside.push(d); }
  });
  return list.map(t => {
    const e = title(t.key), tagged = people().some(p => p.tags.includes(e.title)) ? e.title : e.tags[0] || e.title;
    return Object.assign(t, { id: "town:" + t.key, slug: t.key + "_town", title: e.title, tag: tagged, tags: [], sub: (t.of ? "district of Port Valen, " : "town, ") + t.files.length + " scene file" + (t.files.length === 1 ? "" : "s"), lore: e });
  });
}
// Who and what belongs to a town: entries whose first town or district tag is its own. Port Valen also takes its file's entries that name no other town.
function townLore(t, category) {
  const all = towns(), tagOf = new Map(all.map(x => [x.tag, x]));
  return loreEntries().filter(e => {
    if (e.category !== category) return false;
    if (e.id === t.key) return true;
    if (category === "places" && all.some(x => x.key === e.id)) return false;
    const home = e.tags.map(g => tagOf.get(g)).find(Boolean);
    if (category === "places" && !home) return t.key === "port_valen" && /lorebook-port-valen/.test(e.file) && !e.tags.includes("Regional");
    if (home) return home.key === t.key || (t.key === "port_valen" && home.of === "port_valen");
    return t.key === "port_valen" && /lorebook-port-valen/.test(e.file);
  });
}
// The guide to a town's files: page titles and the *comment block at the head of each file, which says what the place is, who keeps it and when it is open.
function placeGuide(t) {
  return t.files.map(f => {
    const lines = read(f).split("\n"), pages = [...new Set(lines.filter(l => l.includes("◈")).map(l => l.replace(/\[\/?[a-z]\]/g, "").replace(/^.*?◈\s*/, "").trim()))], head = [];
    for (const l of lines) { if (!/^\*comment\b/.test(l)) { if (l.trim() || head.length) break; continue; } const c = l.replace(/^\*comment\s?/, "").trim(); if (c && !/^[=━─-]+$/.test(c)) head.push(c); }
    const note = head.join(" ");
    return path.relative(SCENES, f).split(path.sep).join("/") + (f === t.hub ? "  (THE HUB)" : "") + "  ~" + k(tokens(read(f))) + " tokens" +
      (pages.length ? "\n    pages: " + pages.slice(0, 14).join("; ") + (pages.length > 14 ? "; and " + (pages.length - 14) + " more" : "") : "") +
      (note ? "\n    " + (note.length > HEAD_NOTE ? note.slice(0, HEAD_NOTE).replace(/\s\S*$/, "") + " ..." : note) : "");
  }).join("\n\n");
}
function townFacts(t) {
  const out = [], ow = read(path.join(GAME, "overworld-data.js")).split("\n"), at = ow.findIndex((l, i) => /^\s*"?\w+"?:\s*\{/.test(l) && (l + (ow[i + 1] || "")).includes('name: "' + t.title + '"'));
  if (at >= 0) out.push("On the map (overworld-data.js):\n" + (/\},?\s*$/.test(ow[at]) ? ow[at] : blockAt(ow, at, false)));
  const box = {}; box.window = box; vm.createContext(box); vm.runInContext(read(path.join(GAME, "world-data.generated.js")), box);
  const W = box.WORLD_DATA, id = Object.keys(W.tiles).find(x => W.tiles[x].name === t.title);
  if (id) {
    const w = W.tiles[id], by = {}, name = g => g.replace(/_/g, " ");
    Object.keys(W.goods).forEach(g => (W.goods[g].makers || []).forEach(m => { if (m.tile === id) (by[m.tier] = by[m.tier] || []).push(name(g)); }));
    out.push("Population: " + w.pop + ". Nearest by road: " + w.near.slice(0, 8).map(n => W.tiles[n[0]].name + " " + n[1] + " miles").join(", ") + ".");
    if (Object.keys(by).length) out.push("Makes for trade: " + Object.keys(by).map(x => by[x].join(", ") + " (" + x + ")").join("; ") + ".");
  }
  const files = t.files.map(f => path.relative(SCENES, f).split(path.sep).join("/").replace(/\.txt$/, ""));
  const pics = read(path.join(GAME, "scenery.js")).split("\n").map(l => l.match(/^\s*"([^"]+)":\s*"([^"]+)",?/)).filter(m => m && files.includes(m[1])).map(m => "    " + m[1] + ": " + m[2]);
  if (pics.length) out.push("Backdrop picture of each scene:\n" + pics.join("\n"));
  return out.join("\n\n");
}
// What a town's file is when it is not a location, or "". The hub and the districts always are one. A file in a folder of its own inside the town
// (port_valen/radiant, port_valen/lyra_quests) or named in QUESTS.md is not.
function pieceOf(t, f) {
  const n = path.relative(SCENES, f).split(path.sep).join("/"), base = path.basename(f, ".txt");
  if (f === t.hub || DISTRICTS.includes(base.replace(/^port_valen_/, ""))) return "";
  if (PIECES[base]) return PIECES[base];
  if (/\/radiant\//.test(n)) return "Hiring Hall jobs and boards";
  return t.dir && path.dirname(f) !== t.dir || /_chapter_\d/.test(base) || read(path.join(RQ, "QUESTS.md")).includes("`" + n + "`") ? "quest" : "";
}
// The place pages of a file too big to send whole: every label that prints a place title or sets a place's backdrop, and the menu that page opens. The menu is often a label of its
// own, reached by a *goto above the page's first *choice or by running on into it; it is where a new option would go.
function placePages(f) {
  const secs = cut(read(f), "scene"), at = new Map(secs.map((s, i) => [s.name, i])), keep = new Set();
  const choice = s => s.lines.findIndex(l => /^\s*\*choice\b/.test(l));
  const follow = (i, depth) => {
    const c = choice(secs[i]), lines = c < 0 ? secs[i].lines : secs[i].lines.slice(0, c), next = lines.map(l => (l.match(/^\s*\*goto\s+(\S+)/) || [])[1]).filter(n => at.has(n)).map(n => at.get(n));
    if (c < 0 && secs[i + 1] && !/^\*(goto|goto_scene|return|finish|ending)\b/.test(lines.filter(l => l.trim() && !/^\s*\*comment\b/.test(l)).pop() || "")) next.push(i + 1);
    next.forEach(n => { if (keep.has(n)) return; if (choice(secs[n]) >= 0) keep.add(n); else if (depth) follow(n, depth - 1); });
  };
  const titled = secs.map((s, i) => i).filter(i => secs[i].lines.some(l => l.includes("◈") || /^\s*\*set scenery_subplace "\w/.test(l)));
  titled.forEach(i => keep.add(i));
  titled.forEach(i => follow(i, 2));
  // A page with a *choice of its own for when the place is shut: its real menu is found by name (cut_shrine_page, cut_shrine_hub).
  titled.forEach(i => ["_menu", "_hub"].forEach(x => { const n = secs[i].name.replace(/_page$/, "") + x; if (at.has(n)) keep.add(at.get(n)); }));
  const on = secs.filter((s, i) => keep.has(i));
  return on.length ? on.map(s => "--- label: " + s.name + " (from line " + s.from + ") ---\n" + s.lines.join("\n").trimEnd()).join("\n\n") + "\n\n[" + (secs.length - on.length) + " other labels of this file are not included]" : "";
}
function addTown(t, items, bs, core, built) {
  const first = items.length, has = key => items.find(i => i.key === key), short = f => path.relative(SCENES, f).split(path.sep).join("/");
  items.push(item("guide:" + t.key, "Town", t.title + ": guide to its places", t.files.length + " scene file" + (t.files.length === 1 ? "" : "s") + ": page titles and what each holds", { whole: placeGuide(t) }, "whole"));
  const facts = townFacts(t);
  if (facts) items.push(item("facts:" + t.key, "Town", t.title + ": map, trade and picture facts", "overworld, world and scenery data", { whole: facts }, "whole"));
  [["places", "places"], ["people", "people"]].forEach(([cat, word]) => {
    const es = townLore(t, cat).filter(e => !has("lore:" + e.id)), text = es.map(loreBlock).filter(Boolean).join("\n");
    if (text) items.push(item("town" + cat + ":" + t.key, "Town", t.title + ": lorebook, " + word, es.map(e => e.title).join(", "), { whole: text }, "whole", loreSrc(es)));
  });
  const qs = questBlocks([{ title: t.title, strong: t.strong, weak: [] }]).filter(q => !has("quest:" + q.id));
  if (qs.length) items.push(item("townquests:" + t.key, "Quest log", t.title + ": quests that name it", qs.map(q => q.title).join(", "), { whole: qs.map(q => q.text).join("\n") }, "whole"));
  // The hub first, then every place, then a scene elsewhere with the town's own name (Alderford's prologue).
  const extra = gameScenes().filter(f => !t.files.includes(f) && path.basename(f, ".txt").toLowerCase() === t.key);
  [t.hub].concat(t.files.filter(f => f !== t.hub), extra).forEach(f => {
    const isHub = f === t.hub, text = read(f), old = has(rel(f)), big = text.length > WHOLE_MAX / 2;
    const piece = extra.includes(f) ? "outside the town's folder" : pieceOf(t, f), pages = big && !piece ? placePages(f) : "", mode = text.length <= WHOLE_MAX || !pages ? "whole" : "part";
    // Already here for a character or a board: a location goes in as a location would, with the passages found for them kept in its "part" form.
    if (old) {
      old.note += " · " + (isHub ? t.title + "'s hub" : "in " + t.title);
      if (!piece && mode === "whole") old.mode = "whole";
      else if (!piece) { old.modes.part = pages + (old.modes.part ? "\n\n--- passages about the other subjects ---\n" + old.modes.part : ""); if (old.mode !== "whole") old.mode = "part"; }
      return;
    }
    const modes = { whole: text.trimEnd() };
    if (pages) modes.part = pages;
    items.push(item(rel(f), piece ? "Quests, jobs and other pieces" : "Locations", short(f), isHub ? "the hub" : piece || (pages ? "passages: its place pages and their menus" : "location"), modes, piece ? "off" : mode));
  });
  const own = new Set(t.files.map(short));
  bs.forEach(({ abs, name, b }) => {
    const cards = (b.cards || []).filter(c => (c.links || []).some(l => l.type === "scene" && own.has(l.file)));
    if (cards.length && !has(rel(abs))) items.push(item(rel(abs), "Story boards", b.title || name, cards.length + " of " + b.cards.length + " cards link to " + t.title, { part: boardText(b, cards), whole: boardText(b, b.cards) }, "off"));
  });
  // Documents: one with a heading about the town, or named after it, goes in; one that only mentions it often is listed.
  const re = wordRe(t.strong);
  walk(RQ, ".md", (p, e) => /\.review\.md$/.test(e.name)).forEach(f => {
    const s = path.relative(RQ, f).split(path.sep).join("/"), r = has(rel(f)) ? null : passages(f, "doc", [{ title: t.title, strong: t.strong, weak: [] }]);
    if (!r) return;
    const headed = cut(r.text, "doc").some(x => re.test(x.name)), named = new RegExp("(^|_)" + t.key + "(_|$)").test(slug(path.basename(f, ".md")));
    if (!headed && !named && r.matched < 3) return;
    const why = core.has(rel(f)) ? "one of the planning files" : built[s] ? "built: the scene replaces it" : !headed && !named ? "only mentions it" : "";
    items.push(item(rel(f), "Documents and drafts", s, r.matched + " of " + r.total + " sections" + (why ? " · " + why : ""), { part: r.part, whole: r.text.trimEnd() }, why ? "off" : named && r.text.length <= WHOLE_MAX ? "whole" : "part"));
  });
  // A picked town brings its locations; the rest is there to switch on.
  items.slice(first).forEach(i => { if (i.group !== "Locations") i.mode = "off"; });
}

// ---------- dungeons ----------
let dungeonCache = null;
function dungeons() {
  const dir = path.join(GAME, "dungeons");
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort().map(f => path.join(dir, f)) : [];
  const stamp = files.map(f => fs.statSync(f).mtimeMs).join() + "|" + loreFiles().map(f => fs.statSync(f).mtimeMs).join();
  if (dungeonCache && dungeonCache.stamp === stamp) return dungeonCache.list;
  const allTowns = towns(), townDirs = new Set(allTowns.map(t => t.dir).filter(Boolean));
  const placeLore = loreEntries().filter(e => e.category === "places");
  const list = [];
  files.forEach(f => {
    const box = {}; box.window = box; vm.createContext(box);
    vm.runInContext(read(f), box, { filename: f });
    const maps = (box.DungeonMap || {}).maps || {}, key = path.basename(f, ".js"), m = maps[key] || maps[Object.keys(maps)[0]];
    if (!m) return;
    const title = m.title || key.replace(/_/g, " "), bare = title.replace(/^the\s+/i, "");
    const main = m.scene ? path.join(SCENES, m.scene) : null, sfiles = [];
    if (main && fs.existsSync(main)) {
      sfiles.push(main);
      const sdir = path.dirname(main), folder = path.basename(sdir).toLowerCase(), base = path.basename(main, ".txt").toLowerCase();
      fs.readdirSync(sdir, { withFileTypes: true }).filter(e => !e.isDirectory() && e.name.endsWith(".txt")).sort((a, b) => a.name < b.name ? -1 : 1).forEach(e => {
        const p = path.join(sdir, e.name), eb = path.basename(e.name, ".txt").toLowerCase();
        if (p === main) return;
        if ((!townDirs.has(sdir) && (key === folder || key.startsWith(folder + "_"))) || eb.startsWith(base + "_")) sfiles.push(p);
      });
    }
    const lore = placeLore.find(e => e.id === key) ||
      placeLore.find(e => key.startsWith(e.id + "_")) ||
      placeLore.find(e => e.strong.some(n => n.toLowerCase() === title.toLowerCase() || n.toLowerCase() === bare.toLowerCase())) ||
      placeLore.find(e => e.title.replace(/^the\s+/i, "").length >= 5 && title.toLowerCase().includes(e.title.toLowerCase().replace(/s$/, ""))) || null;
    const nodes = m.nodes || {}, edges = m.edges || {}, places = Object.keys(nodes).length;
    const rooms = Object.values(nodes).filter(n => n && n.kind === "room").length;
    const inTown = main ? allTowns.find(t => t.dir && path.dirname(main) === t.dir) : null;
    const strong = [...new Set([title, bare, ...(lore ? lore.strong : [])].filter(Boolean))];
    const tags = [...new Set([key.replace(/_/g, " "), m.scene ? path.basename(m.scene, ".txt").replace(/_/g, " ") : "", ...(lore ? [lore.title, ...(lore.aliases || []).slice(0, 6)] : [])].filter(Boolean))];
    const nf = path.join(RQ, "dungeon_notes", key + ".json");
    list.push({
      id: "dungeon:" + key, key, slug: key + "_dungeon", title, bare,
      sub: "dungeon, " + rooms + " room" + (rooms === 1 ? "" : "s") + " (" + places + " places)",
      mapFile: f, notesFile: fs.existsSync(nf) ? nf : null, scene: m.scene || "", files: sfiles,
      idPrefix: m.idPrefix || "", labelPrefix: m.labelPrefix || "", nodes, edges, rooms, places,
      lore, inTown: inTown ? inTown.key : null, strong, tags
    });
  });
  list.sort((a, b) => a.title < b.title ? -1 : 1);
  dungeonCache = { stamp, list };
  return list;
}
function dungeonNotes(d) {
  if (!d.notesFile) return "";
  let j; try { j = JSON.parse(read(d.notesFile)); } catch (e) { return ""; }
  const out = [];
  if (j.map && String(j.map).trim()) out.push("OVERALL MAP NOTES\n" + String(j.map).trim());
  const pl = j.places || {};
  Object.keys(pl).forEach(id => {
    const v = pl[id], nm = d.nodes[id] && d.nodes[id].name ? " (" + d.nodes[id].name + ")" : "";
    if (v && String(v).trim()) out.push("--- " + id + nm + " ---\n" + (typeof v === "string" ? v.trim() : JSON.stringify(v, null, 2)));
  });
  return out.join("\n\n");
}
function dungeonFacts(d) {
  const out = [], ow = read(path.join(GAME, "overworld-data.js")).split("\n");
  const want = new Set(d.strong.map(s => s.toLowerCase()));
  ow.forEach((l, i) => {
    if (!/^\s*"?\w+"?:\s*\{/.test(l)) return;
    const nm = ((l + (ow[i + 1] || "")).match(/name:\s*"([^"]+)"/) || [])[1];
    if (nm && want.has(nm.toLowerCase())) out.push("On the overworld map (overworld-data.js):\n" + (/\},?\s*$/.test(l) ? l : blockAt(ow, i, false)));
  });
  const scLines = read(path.join(GAME, "scenery.js")).split("\n");
  const files = d.files.map(f => path.relative(SCENES, f).split(path.sep).join("/").replace(/\.txt$/, ""));
  const pics = scLines.map(l => l.match(/^\s*"([^"]+)":\s*"([^"]+)",?/)).filter(m => m && files.includes(m[1])).map(m => "    " + m[1] + ": " + m[2]);
  if (d.idPrefix) {
    const preRe = new RegExp('^\\s*"?(' + d.idPrefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '\\w+)"?:\\s*"([^"]+)",?');
    scLines.forEach(l => { const m = l.match(preRe); if (m) pics.push("    " + m[1] + ": " + m[2]); });
  }
  if (pics.length) out.push("Backdrop pictures (scenery.js):\n" + pics.join("\n"));
  return out.join("\n\n");
}
function dungeonState(d) {
  const spDir = path.join(SCENES, "startup_parts");
  if (fs.existsSync(spDir)) {
    const hit = fs.readdirSync(spDir).filter(f => f.endsWith(".txt") && f.toLowerCase().includes(d.key)).sort()[0];
    if (hit) {
      const abs = path.join(spDir, hit);
      return { key: rel(abs), title: "startup_parts/" + hit, note: "dungeon state flags", text: read(abs).trimEnd() };
    }
  }
  const pats = [d.key];
  if (d.idPrefix) pats.push("dg_(?:seen|mark|done)_" + d.idPrefix);
  if (d.lore && d.lore.id && d.lore.id !== d.key) pats.push(d.lore.id.replace(/s$/, ""));
  const re = new RegExp("^\\*create\\s+(?:\\w*_)?(?:" + pats.join("|") + ")");
  const lines = read(path.join(SCENES, "startup.txt")).split("\n").filter(l => re.test(l));
  return lines.length ? { key: "dstate:" + d.key, title: d.title + ": state flags", note: lines.length + " in startup.txt", text: lines.join("\n") } : null;
}
function addDungeon(d, items, bs, core, built) {
  const has = key => items.find(i => i.key === key), short = f => path.relative(SCENES, f).split(path.sep).join("/");
  const oldMap = has(rel(d.mapFile));
  if (oldMap) { oldMap.group = "Dungeon"; oldMap.mode = "whole"; oldMap.note += " · whole dungeon picked"; }
  else items.push(item(rel(d.mapFile), "Dungeon", d.title + ": map layout", d.rooms + " rooms, " + d.places + " places, " + d.edges.length + " links", { whole: read(d.mapFile).trimEnd() }, "whole"));
  const notes = dungeonNotes(d);
  if (notes && !has(rel(d.notesFile))) {
    const nCount = Object.keys((JSON.parse(read(d.notesFile)).places) || {}).length;
    items.push(item(rel(d.notesFile), "Dungeon", d.title + ": designer notes", nCount + " place notes", { whole: notes }, "whole"));
  }
  d.files.forEach((f, idx) => {
    const text = read(f), old = has(rel(f)), big = text.length > WHOLE_MAX / 2;
    const pages = big ? placePages(f) : "", mode = text.length <= WHOLE_MAX || !pages ? "whole" : "part";
    if (old) {
      old.group = "Dungeon";
      old.note += " · " + d.title;
      if (mode === "whole") old.mode = "whole";
      else { old.modes.part = pages + (old.modes.part ? "\n\n--- passages about the other subjects ---\n" + old.modes.part : ""); if (old.mode !== "whole") old.mode = "part"; }
      return;
    }
    const modes = { whole: text.trimEnd() };
    if (pages) modes.part = pages;
    items.push(item(rel(f), "Dungeon", short(f), idx === 0 ? (pages ? "main scene · passages: room pages and menus" : "main dungeon scene") : "companion dungeon scene", modes, mode));
  });
  const st = dungeonState(d);
  if (st && !has(st.key)) items.push(item(st.key, "Dungeon", st.title, st.note, { whole: st.text }, "whole"));
  const facts = dungeonFacts(d);
  if (facts && !has("dfacts:" + d.key)) items.push(item("dfacts:" + d.key, "Dungeon", d.title + ": overworld and backdrop facts", "overworld and scenery data", { whole: facts }, "whole"));
  if (d.lore && !has("lore:" + d.lore.id)) {
    const lb = loreBlock(d.lore);
    if (lb) items.push(item("lore:" + d.lore.id, "Lorebook", d.lore.title + ": lorebook entry", rel(d.lore.file), { whole: lb }, "whole", loreSrc([d.lore])));
  }
  const qs = questBlocks([{ title: d.title, strong: d.strong, weak: [] }]).filter(q => !has("quest:" + q.id));
  if (qs.length) items.push(item("dungeonquests:" + d.key, "Quest log", d.title + ": quests that name it", qs.map(q => q.title).join(", "), { whole: qs.map(q => q.text).join("\n") }, "whole"));
  const own = new Set(d.files.map(short));
  bs.forEach(({ abs, name, b }) => {
    const cards = (b.cards || []).filter(c => (c.links || []).some(l => (l.type === "map" && l.map === d.key) || (l.type === "scene" && own.has(l.file))));
    if (cards.length && !has(rel(abs))) items.push(item(rel(abs), "Story boards", b.title || name, cards.length + " of " + b.cards.length + " cards link to " + d.title, { part: boardText(b, cards), whole: boardText(b, b.cards) }, "off"));
  });
  const re = wordRe(d.strong), nameKeys = [...new Set([d.key, d.lore ? d.lore.id : ""].filter(Boolean))];
  walk(RQ, ".md", (p, e) => /\.review\.md$/.test(e.name)).forEach(f => {
    const s = path.relative(RQ, f).split(path.sep).join("/"), r = has(rel(f)) ? null : passages(f, "doc", [{ title: d.title, strong: d.strong, weak: [] }]);
    if (!r) return;
    const base = slug(path.basename(f, ".md"));
    const headed = cut(r.text, "doc").some(x => re.test(x.name)), named = nameKeys.some(k_ => new RegExp("(^|_)" + k_ + "(_|$)").test(base));
    if (!headed && !named && r.matched < 3) return;
    const why = core.has(rel(f)) ? "one of the planning files" : built[s] ? "built: the scene replaces it" : !headed && !named ? "only mentions it" : "";
    items.push(item(rel(f), "Documents and drafts", s, r.matched + " of " + r.total + " sections" + (why ? " · " + why : ""), { part: r.part, whole: r.text.trimEnd() }, why ? "off" : named && r.text.length <= WHOLE_MAX ? "whole" : "part"));
  });
}

// ---------- the plan: every item, what each mode costs, and the mode it starts in ----------
function coreFiles() {
  try { return new Set(JSON.parse(fs.readFileSync(path.join(__dirname, "planning_bundle.json"), "utf8")).groups.core); } catch (e) { return new Set(); }
}
// The planning files: one row per "core" file, one per other group. on: the rows a first visit starts with (the last choice made in run-planning-bundle.bat).
function planningRows() {
  const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, "planning_bundle.json"), "utf8")), saved = new Set(planning.readSavedGroups());
  const files = list => list.filter(f => fs.existsSync(path.join(ROOT, f))).flatMap(planning.expand).map(f => f.split(path.sep).join("/"));
  const row = (key, title, fs_, on) => ({ key, title, files: fs_.map(f => ({ file: f, tokens: tokens(read(path.join(ROOT, f))) })), on });
  return files(cfg.groups.core).map(f => row("core:" + f, path.basename(f), [f], true))
    .concat(Object.keys(cfg.groups).filter(g => g !== "core").map(g => row(g, cfg.labels[g] || g, files(cfg.groups[g]), saved.has(g))));
}
function planningIndex() {
  return "EVERY SCENE FILE IN THE GAME (names only; contents not included unless listed above)\n  " + planning.sceneMap().join("\n  ") +
    "\n\nEVERY BACKDROP PICTURE KEY (web/mygame/scenery-data.js). A scenery_subplace, scenery_combat_place or SCENE_PLACES value must be one of these, or a new picture the plan asks the designer to make.\n  " +
    planning.pictureKeys().join(", ");
}
// The page's view of the planning files.
function planningSummary() { return { rows: planningRows(), index: tokens(planningIndex()), warn: planning.WARN_TOKENS }; }
// The files an item's text is taken from. When every one of them is in as a planning file, the item would only repeat it.
function srcOf(i) {
  if (/^(web\/|Resources)/.test(i.key)) return [i.key];
  if (/^(quest|townquests|dungeonquests):/.test(i.key)) return ["web/mygame/quest-data.js"];
  if (/^rp:/.test(i.key)) return i.src || ["web/mygame/rp-data.js"];
  return i.src || [];
}
function item(key, group, title, note, modes, mode, src) { return { key, group, title, note, modes, mode, src }; }
const loreSrc = es => [...new Set(es.map(e => rel(e.file)))];
function fileItem(abs, kind, group, title, who, r, why) {
  const named = who.some(p => (p.board ? p.named : [p.slug]).some(n => new RegExp("(^|_)" + slug(n) + "(_|$)").test(slug(path.basename(abs).replace(/\.\w+$/, "")))));
  const modes = { part: r.part, whole: r.text.trimEnd() };
  const full = r.text.length <= WHOLE_MAX && (named || r.share >= WHOLE_SHARE);
  // A document that only has a board's name in its title can still be about something else: a scene or document named after it goes whole.
  const note = r.matched + " of " + r.total + " " + r.unit + (r.total === 1 ? "" : "s") + (who.length > 1 ? " · " + r.found.join(", ") : "") + (why ? " · " + why : "");
  return item(rel(abs), group, title, note, modes, why ? "off" : full ? "whole" : "part");
}
function plan(ask, names) {
  const who = resolve(ask, names), items = [], core = coreFiles(), bs = boards(), built = builtDrafts(bs);
  const subs = who.filter(p => p.board), places = who.filter(p => p.town), dgs = who.filter(p => p.dungeon), chars = who.filter(p => !p.board && !p.town && !p.dungeon);
  subs.forEach(s => {
    const here = new Set(chars.map(p => p.id)), lore = loreEntries().filter(e => !here.has(e.id) && wordRe(e.strong).test(s.cardText));
    const text = lore.map(loreBlock).filter(Boolean).join("\n");
    if (text) items.push(item("boardlore:" + s.board.name, "Lorebook", s.title + ": entries its cards name", lore.map(e => e.title).join(", "), { whole: text }, "whole", loreSrc(lore)));
    if (s.flags.length) items.push(item("flags:" + s.board.name, "Flags", s.title + ": what its flags do", s.flags.length + " flags, where each is set and read", { whole: flagText(s.flags) }, "whole"));
  });
  chars.forEach(p => {
    const lore = loreBlock(p);
    if (lore) items.push(item("lore:" + p.id, "Character", p.title + ": lorebook entry", rel(p.file), { whole: lore }, "whole", loreSrc([p])));
    rpBlocks(p).forEach(r => items.push(item("rp:" + r.key, "Character", p.title + ": roleplay sheet " + r.key, r.src || "web/mygame/rp-data.js", { whole: r.text }, "whole", [r.src || "web/mygame/rp-data.js"])));
    const st = statLines(p);
    if (st.length) items.push(item("stats:" + p.id, "Character", p.title + ": stats named after them", st.length + " in startup.txt", { whole: st.join("\n") }, "whole"));
  });
  const quests = questBlocks(chars), flags = [...new Set(subs.flatMap(s => s.flags))];
  if (flags.length) questBlocks([{ title: "", strong: flags, weak: [] }]).forEach(q => { if (!quests.some(x => x.id === q.id)) quests.push(q); });
  quests.forEach(q => items.push(item("quest:" + q.id, "Quest log", q.title, "web/mygame/quest-data.js · " + q.id, { whole: q.text }, "whole")));
  const asked = f => {
    const n = path.relative(SCENES, f).split(path.sep).join("/"), by = subs.filter(s => s.labels[n]);
    return by.length ? { labels: new Set(by.flatMap(s => [...s.labels[n]])), titles: by.map(s => s.title) } : {};
  };
  gameScenes().map(f => { const a = asked(f); return { f, r: passages(f, "scene", who, a.labels, null, a.titles) }; }).filter(x => x.r)
    .sort((a, b) => (b.f.includes(path.sep + "prologue" + path.sep) - a.f.includes(path.sep + "prologue" + path.sep)) || b.r.matched - a.r.matched || (a.f < b.f ? -1 : 1))
    .forEach(({ f, r }) => items.push(fileItem(f, "scene", "Scenes", path.relative(SCENES, f).split(path.sep).join("/"), who, r)));
  subs.forEach(s => items.push(item(rel(s.board.abs), "Story boards", s.title, "all " + (s.board.b.cards || []).length + " cards", { whole: boardText(s.board.b, s.board.b.cards || []) }, "whole")));
  subs.forEach(s => Object.keys(s.maps).forEach(m => { const it = mapItem(m, s.maps[m]); if (it && !items.some(i => i.key === it.key)) items.push(it); }));
  bs.filter(x => !subs.some(s => s.board.name === x.name)).forEach(({ abs, name, b }) => {
    const raw = [b.title].concat((b.cards || []).map(c => [c.title, c.text].join("\n"))).join("\n"), m = matcher(chars, raw);
    if (!m) return;
    const cards = (b.cards || []).filter(c => m.re.test([c.title, c.text].join("\n")));
    if (!cards.length && !m.re.test(b.title || "")) return;
    const all = (b.cards || []).length;
    items.push(item(rel(abs), "Story boards", b.title || name, cards.length + " of " + all + " cards", { part: boardText(b, cards), whole: boardText(b, b.cards || []) }, cards.length >= all * WHOLE_SHARE ? "whole" : "part"));
  });
  const docNames = [...new Set(subs.flatMap(s => s.named.filter(n => n.includes("_")).concat(s.title.split(/[·→]/).map(x => x.trim()).filter(x => /\s/.test(x)))))];
  const isDraft = f => subs.filter(s => s.drafts.includes(path.relative(RQ, f).split(path.sep).join("/")));
  const linkedDraft = f => { const by = isDraft(f), text = by.length ? read(f) : ""; return by.length ? { text, part: text.trimEnd(), matched: 1, total: 1, share: 1, found: by.map(s => s.title), unit: "section" } : null; };
  walk(RQ, ".md", (p, e) => /\.review\.md$/.test(e.name)).map(f => ({ f, r: passages(f, "doc", who, null, docNames, subs.map(s => s.title)) || linkedDraft(f) })).filter(x => x.r).sort((a, b) => b.r.matched - a.r.matched).forEach(({ f, r }) => {
    const short = path.relative(RQ, f).split(path.sep).join("/");
    if (isDraft(f).length) { const t = r.text.trimEnd(); items.push(item(rel(f), "Documents and drafts", short, "the board's own draft" + (built[short] ? " · built: the scene replaces it" : ""), { whole: t }, built[short] ? "off" : "whole")); return; }
    items.push(fileItem(f, "doc", "Documents and drafts", short, who, r, core.has(rel(f)) ? "one of the planning files" : built[short] ? "built: the scene replaces it" : ""));
  });
  places.forEach(t => addTown(t, items, bs, core, built));
  dgs.forEach(d => addDungeon(d, items, bs, core, built));
  // Data files that name them but hold no text worth cutting: listed in the bundle by name.
  const also = fs.readdirSync(GAME).filter(f => f.endsWith(".js") && !/^(lorebook-|quest-data|rp-data|mygame\.js|names-data)/.test(f)).filter(f => matcher(chars, read(path.join(GAME, f)))).map(f => "web/mygame/" + f);
  const here = new Set(who.map(p => p.id));
  const cast = subs.flatMap(s => people().filter(p => matcher([p], s.cardText)).map(p => p.id));
  const near = [...new Set(cast.concat(chars.flatMap(p => p.see)))].filter(i => !here.has(i)).map(i => people().find(p => p.id === i)).filter(Boolean).map(p => ({ id: p.id, title: p.title, sub: p.sub }));
  const addNear = x => { if (x && !here.has(x.id) && !near.some(n => n.id === x.id)) near.push({ id: x.id, title: x.title, sub: x.sub }); };
  // A board that links to dungeon maps offers those dungeons.
  subs.forEach(s => Object.keys(s.maps).forEach(m => addNear(dungeons().find(x => x.key === m))));
  // A town offers the towns or districts inside it, any dungeon in its folder, and the people who live there; a whole city's people would be too many to offer.
  places.forEach(t => {
    const folk = townLore(t, "people").map(e => people().find(p => p.id === e.id));
    towns().filter(x => t.inside.includes(x.key)).forEach(addNear);
    dungeons().filter(x => x.inTown === t.key).forEach(addNear);
    if (folk.length <= 20) folk.forEach(addNear);
  });
  // A dungeon offers its town (if inside one) and connected people (from its lorebook see list or its own non-town tag).
  const townTags = new Set(towns().map(t => t.tag));
  dgs.forEach(d => {
    if (d.inTown) addNear(towns().find(t => t.key === d.inTown));
    if (d.lore) {
      (d.lore.see || []).map(i => people().find(p => p.id === i)).forEach(addNear);
      const tag = (d.lore.tags || []).find(g => !townTags.has(g) && (slug(g) === slug(d.lore.id) || d.key.startsWith(slug(g))));
      if (tag) people().filter(p => p.tags[0] === tag).forEach(addNear);
    }
  });
  const order = ["Story boards", "Locations", "Dungeon", "Character", "Lorebook", "Quest log", "Flags", "Scenes", "Dungeon places", "Documents and drafts", "Town", "Quests, jobs and other pieces"], at = i => subs.length || i.group !== "Story boards" ? order.indexOf(i.group) : 5.5;
  items.sort((a, b) => at(a) - at(b));   // a picked board comes first; boards that only name a character come after their scenes
  return { who, items, also, near };
}
// The page's view of a plan: sizes instead of text.
function summary(ask, names) {
  const p = plan(ask, names);
  return {
    who: p.who.map(w => ({ id: w.id, title: w.title, sub: w.sub, names: w.board || w.town || w.dungeon ? undefined : w.strong.concat(w.weak) })), near: p.near, also: p.also, file: outName(p.who),
    items: p.items.map(i => ({ key: i.key, group: i.group, title: i.title, note: i.note, mode: i.mode, src: srcOf(i), sizes: Object.keys(i.modes).reduce((o, m) => { o[m] = tokens(i.modes[m]); return o; }, {}) }))
  };
}
function outName(who) {
  if (!who.length) return "dist/planning_bundle.txt";
  const all = who.map(p => p.slug).join("_");
  return "dist/" + (all.length > 70 ? who[0].slug + "_and_" + (who.length - 1) + "_more" : all) + "_context.txt";
}

// ---------- writing ----------
// rows: the keys of the planning rows that are on.
function build(ask, names, modes, rows) {
  const on = new Set(rows || []), files = [...new Set(planningRows().filter(r => on.has(r.key)).flatMap(r => r.files.map(f => f.file)))], inFiles = new Set(files);
  const p = ask.length ? plan(ask, names) : { who: [], items: [], also: [], near: [] }, chosen = [], left = [];
  if (!p.who.length && !files.length) throw new Error("nothing picked");
  p.items.forEach(i => {
    const src = srcOf(i);
    if (src.length && src.every(f => inFiles.has(f))) return;
    const m = modes && modes[i.key] !== undefined ? modes[i.key] : i.mode;
    if (m === "off") left.push(i);
    else if (i.modes[m] === undefined) throw new Error('"' + i.title + '" has no "' + m + '" form');
    else chosen.push({ i, m, text: i.modes[m] });
  });
  if (!chosen.length && !files.length) throw new Error("nothing is ticked");
  const how = c => c.m === "part" ? "only the parts that matter here" : "in full", out = [];
  out.push(p.who.length ? "CONTEXT BUNDLE: " + p.who.map(w => w.title).join(", ") : "PLANNING BUNDLE");
  out.push("This game is a ChoiceScript open-world fantasy life simulator with D&D 5e-style fights." + (p.who.length ? " This file holds what it already has about the " + (p.who.length > 1 ? "subjects" : "subject") + " below" + (files.length ? ", after the planning files: the rules and shared data to plan with." : ".") : " These are the rules and shared data to plan with."));
  if (files.length) out.push("Scenes live in web/mygame/scenes/. Data files (*.js) feed the interface panels. Design rules are the .md files.");
  out.push("Scene text is taken from the built game and is canon. Where a document or board disagrees with a scene, the scene is right.");
  out.push("Built " + new Date().toISOString().slice(0, 10) + " by tools/build_context_bundle.js.\n");
  if (p.who.length) out.push(p.who.length > 1 ? "SUBJECTS" : "SUBJECT");
  p.who.forEach(w => out.push("  " + w.title + (w.sub ? " (" + w.sub + ")" : "") + (w.board ? "; cards are marked built, planned, idea, question or cut. A card's mark can be out of date: if a scene shows it, it is built." : w.town ? "; its locations are the scenes a player walks about in, so a new quest's choice can be placed in one of their menus." : w.dungeon ? "; its map, designer notes, scene(s) and state flags show the built layout and rooms." : "; looked for: " + w.strong.concat(w.weak).join(", "))));
  out.push("\nCONTENTS");
  if (files.length) { out.push("  Planning files"); files.forEach(f => out.push("    " + f + " (~" + k(tokens(read(path.join(ROOT, f)))) + " tokens)")); }
  let g = "";
  chosen.forEach(c => { if (c.i.group !== g) { g = c.i.group; out.push("  " + g); } out.push("    " + c.i.title + " (" + how(c) + ", ~" + k(tokens(c.text)) + " tokens)"); });
  if (left.length || p.also.length) {
    out.push("\nALSO RELATED, NOT INCLUDED (ask for one if you need it)");
    left.forEach(i => out.push("    " + i.title + (i.note ? " (" + i.note + ")" : "")));
    p.also.forEach(f => out.push("    " + f));
  }
  if (p.near.length) out.push("\nCONNECTED (some may have a lorebook entry below, but their scenes were not gathered)\n    " + p.near.map(n => n.title + (n.sub ? " (" + n.sub + ")" : "")).join("\n    "));
  if (files.length) out.push("\n" + planningIndex());
  files.forEach(f => out.push("\n\n===== PLANNING FILE: " + f + " =====\n" + read(path.join(ROOT, f)).trimEnd()));
  chosen.forEach(c => out.push("\n\n===== " + c.i.group.toUpperCase() + ": " + c.i.title + " =====\n" + (/^web\/|^Resources/.test(c.i.key) ? "(" + c.i.key + ", " + how(c) + ")\n" : "") + c.text));
  const text = out.join("\n") + "\n", file = outName(p.who), abs = path.join(ROOT, file);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(abs, text);
  return { file, abs, tokens: tokens(text), items: chosen.length + files.length, left: left.length };
}

// What the page's picker lists: the towns, every dungeon, every character, then every board.
function choices() {
  return towns().map(t => ({ id: t.id, title: t.title, sub: t.sub, tags: [] }))
    .concat(dungeons().map(d => ({ id: d.id, title: d.title, sub: d.sub, tags: d.tags })))
    .concat(people().map(c => ({ id: c.id, title: c.title, sub: c.sub, tags: c.tags })))
    .concat(boards().map(b => ({ id: "board:" + b.name, title: b.b.title || b.name, sub: "story board, " + (b.b.cards || []).length + " cards", tags: [b.name.replace(/_/g, " ")] })));
}

module.exports = { people, towns, dungeons, choices, plan, summary, build, planningSummary };

if (require.main === module) {
  const args = process.argv.slice(2), ask = args.filter(a => !a.startsWith("--"));
  try {
    const odd = args.find(a => a.startsWith("--") && a !== "--people" && a !== "--towns" && a !== "--dungeons" && a !== "--list");
    if (odd) throw new Error("unknown argument " + odd);
    if (args.includes("--people")) people().forEach(p => console.log(p.id.padEnd(26) + p.title + (p.sub ? "  (" + p.sub + ")" : "")));
    else if (args.includes("--towns")) towns().forEach(t => console.log(t.id.padEnd(26) + t.title + "  (" + t.sub + ")"));
    else if (args.includes("--dungeons")) dungeons().forEach(d => console.log(d.id.padEnd(26) + d.title + "  (" + d.sub + ")"));
    else if (!ask.length) throw new Error("name a character, board, town or dungeon: node tools/build_context_bundle.js rennick   or   board:nine_court   or   town:esthorpe   or   dungeon:ashstone_barrow   (--people, --towns and --dungeons list them)");
    else if (args.includes("--list")) {
      const s = summary(ask); let g = "", total = 0;
      s.items.forEach(i => {
        if (i.group !== g) console.log("\n" + (g = i.group));
        if (i.mode !== "off") total += i.sizes[i.mode];
        console.log("  [" + i.mode.padEnd(5) + "] " + i.title + "  " + Object.keys(i.sizes).map(m => m + " " + k(i.sizes[m])).join(", ") + "  (" + i.note + ")");
      });
      console.log("\n~" + k(total) + " tokens as it stands. Connected: " + (s.near.map(n => n.id).join(", ") || "none") + (s.also.length ? ". Also named in: " + s.also.join(", ") : ""));
    } else { const r = build(ask); console.log("Wrote " + r.file + ": " + r.items + " items, ~" + k(r.tokens) + " tokens (" + r.left + " left out)."); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
