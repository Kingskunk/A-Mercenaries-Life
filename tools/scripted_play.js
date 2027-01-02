#!/usr/bin/env node
/*
 * scripted_play.js - plays a path through the REAL game engine from a script and prints what the
 * player would read: the prose of every page, the choices offered, the option picked, page breaks and
 * dice checks. Use it to read how a label or a route plays without opening the .txt scenes, and as
 * the driver for scenario tests.
 *
 * How it works
 *   - It loads the same engine and scene files the game uses (like render_hub.js and randomtest.js).
 *     Only the input handling is replaced: every *choice is answered from the script.
 *   - The character is built by picking one of the game's own dev-menu presets (dev_hub.txt,
 *     dev_jump_menu), so class, stats and cantrips come from real character creation.
 *   - Then the world is overridden (weather, time, day, any variable), and the run starts at a label.
 *   - Math.random is forced, so dice and *rand pools are deterministic: "low" is the minimum roll (a
 *     d20 check fails unless the bonus carries it), "high" is the maximum, "mid" sits in the middle.
 *     A natural 20 always passes and a natural 1 always fails, as in the game.
 *   - The same script always gives the same output, so a viewer can keep a list of picks and re-run it
 *     from the start on every click. That makes it a stateless "play from this label" backend.
 *
 * It shows prose and lays it out the way the screen does: a paragraph break is a blank line, a *line_break is a new line, and a plain source newline joins into one
 * paragraph. A place heading ("◈ ...") or status banner that runs on from the sentence before it is flagged with "!! LAYOUT" (a label reached by *goto needs a blank
 * line under it). A *line_break that prints an empty line (nothing before it on the paragraph, or a second one in a row) is flagged with "!! DEAD SPACE" and the scene and line that made it.
 * It does not judge the writing or change any file. Read the output as a player would: look at where lines break, not only at the words.
 *
 * Usage, from any folder (it finds the repo from its own location and never changes your working folder):
 *   node tools/scripted_play.js <script.json | ->  [key=value ...] [flags]
 *   node tools/scripted_play.js scene=port_valen/port_valen_dredge_end label=cut_shrine weather=Clear time=Morning \
 *        day=Hallowday stats='{"cut_shrine_gave":true,"de_savvy":false}' \
 *        picks="Kneel by the friar;Follow what he left behind@high;Step inside the knife@high"
 *   node tools/scripted_play.js <script.json> --trace  also print the AI decision trace: why each enemy and ally picked its target, step and spell
 *   node tools/scripted_play.js --presets              list the character presets
 *   node tools/scripted_play.js --labels=<scene>       list a scene's labels and line numbers
 *   Examples: tools/play_scripts/<area>/*.json (area folders: combat, character, systems, story/<region>)
 *
 * Script fields (JSON file, "-" for stdin, or key=value on the command line, which override the file):
 *   extends   path (or array of paths) under tools/play_scripts/ to a shared fixture JSON (e.g. "_fixtures/morvath_base.json"); base fields are inherited
 *             and stats shallow-merged with the child winning. Use fixtures instead of routing play scripts through dev_hub quest entries.
 *   scene     scene file without .txt (default port_valen). Never use dev_hub quest labels (dev_start_*, dev_*_setup); start in the real scene.
 *   label     label to start at (required to start mid-scene; omit to start at the top)
 *   preset    text found in a dev-menu option, e.g. "Cadre Battle-Abjurer" (default "Vanguard Line Fighter"). "none" (2026-12-30) picks no preset: the
 *             run starts as a new player's does, with every variable at its *create value. Start it at dev_hub : mode_select to go through real creation.
 *   level     character level (1..5): runs update_dnd_stats, refills HP, and refreshes class features & level-up progress before stats overrides apply
 *   weather   Clear, Overcast, Rain, Fog, Snow, Sleet, Storm or Blizzard (pins the whole day in the zone: sets weather_day and an all-day window too)
 *   time      Pre-Dawn, Morning, Midday, Afternoon, Dusk or Night (sets the hour and the clock text)
 *   day       Ironday, Tideday, Marketday, Hearthday, Forgeday, Greyday or Hallowday (sets campaign_day)
 *   stats     object of variables set last, so they win over weather/time/day and the preset
 *   rand      the forced roll before the first step that sets its own (default "mid")
 *   seed      a number: real-looking random dice instead of forced rolls, the same sequence every run for the same seed (the "rand" settings are then
 *             ignored). This is what play is like, so the game's own replay guards are exercised (combat.txt combat_chain_begin seeds a chain's dice).
 *   steps     [{ "pick": "text in the option" | number (1 = first option), "rand": "low"|"mid"|"high"|0..1,
 *               "whileAvail": true, "optional": true }]  whileAvail repeats the step until its option is gone (attack rounds); optional skips the step
 *               when its option is not on offer, instead of stopping with "pick not found" (one move list can then run through many different fights)
 *             A step may carry "set": {"var": value} to write stats just before its pick, as a sidebar click does (e.g. {"set": {"combat_mm_darts_1": 1, "combat_mm_darts_2": 1}} before "Cast Cause Fear").
 *             A step may instead be { "input": 25 | "min" | "max" }: it answers an *input_number page with that number (2026-12-23).
             A step may instead be { "absent": "text" | ["text", ...] }: it picks nothing, and fails the run if the menu on screen offers an option
 *             containing any of those texts (a spell that must be unavailable). The next step then acts on the same menu.
 *             A step may instead be { "learn": "shield" | ["shield", "grease"], "result": "learned" }: it spends a spell or cantrip pick as the spellbook does, on whatever menu is
 *             showing, and fails the run unless learn_now answers with result (default "learned"; also "known", "full", "no_pick", "too_high", "not_on_list", or "fight").
 *             Or { "feat": "crusher", "with": { "half_pick": "str" }, "result": "taken" }: it takes a feat as the Training Manual does. "with" sets feat_<key>: half_pick, asi_first,
 *             asi_pick, skill_1 to skill_3, expert_pick, ea_pick, spell_pick, weapon_pick. Other results: "none_due", "unknown", "known", "needs", "choose", "fight".
 *             Or { "master": "warhammer", "place": 2, "result": "changed" }: it masters a kind of weapon the same way. Without "place" it fills an empty one (result "mastered", the
 *             default). Other results: "unknown", "known", "barred", "rest", "choose", "fight".
 *             Or { "sharpen": "arcana" }: Expertise in a skill. Other results: "known", "none_due", "barred", "unknown", "fight".
 *             The menu on screen is not redrawn, so an option the new spell opens shows from the next page.
 *   picks     the same steps as one string: "text@high;other text*"  (@word sets rand, a trailing * = whileAvail)
 *   gosub     true: start the label as if a *gosub_scene had called it, so a subroutine label that ends in *return finishes cleanly (see "simend" below)
 *   followScenes  true: follow *goto_scene transitions so one route can cross multiple files
 *   chapters  true (with followScenes): a scene that ends in *finish goes on to the next one in startup's *scene_list, as the game's Next Chapter button
 *             does, so one script can play the whole prologue (2026-12-30). Without it a *finish ends the run.
 *   watch     variable names (globals, or *temps on the active scene) whose final values are reported
 *   expect    checks that make the run fail by themselves (2026-11-23), so a script proves its rule instead of only not crashing:
 *               "vars": {"name": value}   a variable's final value (read like watch; compared as text, so 5 matches "5", and null matches a missing variable)
 *               "trace": ["text"], "noTrace": ["text"]   text the AI decision trace must (not) hold; set "combat_ai_trace": true in the stats
 *               "text": ["words", ...]     each must appear somewhere in what the run printed (markup stripped)
 *               "noText": ["words", ...]   none may appear
 *               "status": "menu"           how the run ended: menu, exit, finished or error
 *             A "text", "noText" or "vars" value, and a step's "pick", may hold ${variable} (2026-12-29): the variable's own value goes in its place, read like watch
 *             (at the end of the run for expect, at that menu for a pick). Use it for a generated name, so a change to the name lists cannot break the script:
 *             "led by ${eth_tourney_rival_name}". A variable that is missing or empty fails the check.
 *             A failed check prints "!! EXPECT: ..." and the run exits 1; when all pass it prints "Expect: N check(s) passed".
 *   allowDeadSpace  true: do NOT fail this scenario for a *line_break that prints an empty line. A run fails for one by default (2026-11-16); this
 *             flag is a debt marker for a script that crosses a page with one not yet fixed, so grep for it. requireNoDeadSpace is now the default and is ignored.
 *   refresh   true: after every page, replay it on a copy (what opening Stats and returning does) and
 *             report any variable that changes; a reward or a time advance that is not guarded shows up here
 *             (a script starting at combat:fight_library skips its opening page: see OPENING PAGE in refreshCheck)
 *   refreshText  true (with refresh): also report a replay whose printed text differs from the first pass's
 *   sabotage  variables forced false on the replay copy, to prove the refresh check can see a double apply
 *   replaySet object of variables forced to a value on the replay copy, standing for what the dossier wrote before it closed (a spell cast from the sidebar); the
 *             refresh check reports any of them the replayed page then changed again, e.g. {"guidance_active":true} when a roll on the page wipes a fresh Guidance
 *   game      game folder under web/ (default mygame)
 *
 * Flags: --json (machine-readable events), --raw (keep [b]/[n/] markup), --no-menus (only the picks).
 *
 * Gotchas
 *   - Starting at a label skips everything above it. A *temp declared earlier in the scene (a hub's
 *     de_savvy, cut_day...) does not exist, and the run fails with "Non-existent variable". Give it in stats.
 *   - The run stops when the steps run out, at the menu it reached, and lists that menu's options.
 *   - Forced dice show one branch per run. To see the other branch, change "rand" on that step.
 *
 * As a module: require("./scripted_play.js").play(script) returns { status, text, events, log, exits,
 * errors, stopped, purseDelta, repDelta, hpBefore, hp, s, watch, refreshDiffs, refreshChecks, refreshSkipped }.
 */
var path = require("path"), fs = require("fs"), vm = require("vm");
var ROOT = path.resolve(__dirname, "..");
global.require = require;
global.fs = fs; global.vm = vm; global.path = path;
// SPEED (2026-11-22): every run is its own process, so each one compiled the engine's scripts from scratch (about 10% of a short run). V8's code cache
// for each file is kept in the system temp folder, keyed by the file's own text, so an edited file simply compiles afresh. Set VM_CACHE_OFF=1 to skip it.
var VM_CACHE_DIR = path.join(require("os").tmpdir(), "cs_scripted_play_vm_cache");
function load(f) {
  var src = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (process.env.VM_CACHE_OFF) { vm.runInThisContext(src, f); return; }
  var key = path.join(VM_CACHE_DIR, f.replace(/[\\\/]/g, "_") + "." + require("crypto").createHash("sha1").update(src).digest("hex") + ".bin");
  var cached; try { cached = fs.readFileSync(key); } catch (e) { cached = undefined; }
  var script = new vm.Script(src, { filename: f, cachedData: cached });
  if (!cached || script.cachedDataRejected) {
    try { fs.mkdirSync(VM_CACHE_DIR, { recursive: true }); var tmp = key + "." + process.pid; fs.writeFileSync(tmp, script.createCachedData()); fs.renameSync(tmp, key); } catch (e) { /* a cache that cannot be written only costs speed */ }
  }
  script.runInThisContext();
}
load("web/scene.js"); load("web/navigator.js"); load("web/util.js"); load("headless.js");
// SPEED (2026-11-22, profiled): the engine's crc32 (web/util.js) walks a scene's text a character at a time through string lookups and hex parsing, about
// a quarter of a short run spent on each scene's first load. This is the same CRC-32 (polynomial 0xEDB88320, same signed result) from a number table.
// tools/check_fast_crc.js proves the two agree on every scene file. Set FAST_CRC_OFF=1 to use the engine's own.
if (!process.env.FAST_CRC_OFF) (function () {
  var T = new Int32Array(256);
  for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); T[n] = c; }
  global.crc32 = function crc32(str, crc) {
    if (!crc) crc = 0;
    crc = crc ^ (-1);
    for (var i = 0, iTop = str.length; i < iTop; i++) crc = (crc >>> 8) ^ T[(crc ^ str.charCodeAt(i)) & 0xFF];
    return crc ^ (-1);
  };
})();
// The name generator lives in a browser data file; *script in names.txt reads it from the global scope.
load("web/mygame/names-data.js");
// the arena tournament engine (arena-data.js): harwick_arena.txt reads window.ArenaTourney through *script
load("web/mygame/arena-data.js");
// the kinds of mount and the roster (MECHANIC_IDEAS.md, Mount roster), read by overworld-data.js, the dealer and calendar.txt horse_rejoin
load("web/mygame/mount-data.js");
load("web/mygame/overworld-data.js");
load("web/mygame/contracts-data.js");
load("web/mygame/caravan-data.js");
load("web/mygame/travel-events-data.js");
load("web/mygame/bounty-data.js");
load("web/mygame/inventory-data.js");
load("web/mygame/inventory.js");
// web/scene.js pokes window.Scenery and window.Ambience at every page boundary (2026-10-17); a script run has no browser, so the global object stands in for window. It is made AFTER util.js loads, which takes a defined window to mean a browser.
if (typeof global.window === "undefined") global.window = global;
// the arena's casters and starting places (arena-data.js piece E) read the spell list and the enemy bodies from these, as the page does
load("web/mygame/spell-data.js"); load("web/mygame/enemy-catalog.generated.js");
load("web/mygame/city-data.generated.js");   // Port Valen district names (death.txt names the district a player dies in)
// the economy (trade book, rumors): market_rumor_check reads them through window
["web/mygame/market-data.generated.js", "web/mygame/world-data.generated.js", "web/mygame/trade-data.generated.js", "web/mygame/market.js", "web/mygame/world.js", "web/mygame/tradebook.js", "web/mygame/holdings.js", "web/mygame/discard-data.generated.js", "web/mygame/discard.js"].forEach(load);
if (global.World && global.World.setData && global.WORLD_DATA) global.World.setData(global.WORLD_DATA);   // the global object itself, so window.Overworld and the other data files the scenes read through window are found

nav = new SceneNavigator(["startup"]);
stats = {};
timeout = null;

var GAME = "mygame";
var DEFAULT_PRESET = "Vanguard Line Fighter";

// TOUCHED (2026-11-22): every scene file this run entered (the virtual sim* scenes aside). play_all.js sets PLAY_TOUCHES_FILE and gathers them into
// the play-script index, so a check can pick the scripts that run a scene (all those that walk into a fight, say) whatever folder they start from.
var TOUCHED = {};
// LABELS REACHED (2026-12-06, for the story boards' test badges): every *label this run passed, per scene file: the start label, every *goto / *gosub
// target (and a *goto_scene's label), and a label line the run fell through onto. play_all.js sets PLAY_LABELS_FILE and keeps them in its coverage file.
var LABELS_REACHED = {};
function noteLabel(sceneName, label) {
  if (!label || /^sim(flags|features|level|fight|end)$/.test(sceneName)) return;
  (LABELS_REACHED[sceneName] = LABELS_REACHED[sceneName] || {})[String(label).toLowerCase()] = true;
}
var origLabelCmd = Scene.prototype.label;
Scene.prototype.label = function (data) { noteLabel(this.name, /\S+/.exec(String(data || "")) ? /\S+/.exec(String(data))[0] : ""); return origLabelCmd.apply(this, arguments); };
var origGotoCmd = Scene.prototype["goto"];
Scene.prototype["goto"] = function (line) { noteLabel(this.name, /\S+/.exec(String(line || "")) ? /\S+/.exec(String(line))[0] : ""); return origGotoCmd.apply(this, arguments); };
var origExecute = Scene.prototype.execute;
Scene.prototype.execute = function () { if (this.targetLabel && this.targetLabel.label) noteLabel(this.name, this.targetLabel.label); return origExecute.apply(this, arguments); };
var SCENE_CACHE = {};   // "game/scene" -> { crc, lines, labels }, filled on a scene's first load (see loadScene)

// Trampoline scene crossings (matching safeHandOff in web/util.js) so a 6-enemy + 4-ally round + refresh check never overflows Node's call stack.
var sceneQueue = [], sceneRunning = false;
function runScene(sc) {
  sceneQueue.push(sc);
  if (sceneRunning) return;
  sceneRunning = true;
  try {
    while (sceneQueue.length) { sceneQueue.shift().execute(); }
  } finally {
    sceneQueue.length = 0;
    sceneRunning = false;
  }
}

Scene.prototype.loadScene = function () {
  // "simflags" is a virtual scene: it refreshes the derived weather flags the way entering a hub does.
  // "simfeatures" is a virtual scene: it refreshes feature_* flags after stats overrides change class, level or subclass.
  // "simfight" is a virtual scene a play script can START in ("scene": "simfight", no label): it calls combat fight_library the way a story scene does, so a fight that
  // ENDS (death, rescue, flight, victory) has a caller to return to. Starting at combat:fight_library directly leaves that last *return with nowhere to go.
  // SPEED (2026-11-15, profiled): every *gosub_scene builds a new Scene and loads its file again, and loadLines checksums the whole text with the engine's
  // crc32 (web/util.js), which walks it a character at a time through string arithmetic. A fight crosses into combat_dice, combat_prose and combat_spells
  // constantly, so about 60% of a run went on re-checksumming half-megabyte files and another 20% on re-reading and re-splitting them. The compiled game
  // never pays this: it hands each scene its lines, labels and checksum ready-made (loadLinesFast). This does the same after a scene's first load.
  // Nothing writes to a loaded scene's lines or labels, so one copy is shared. Set SCENE_CACHE_OFF=1 to load the old way.
  if (!/^sim(flags|features|level|fight|end)$/.test(this.name)) TOUCHED[this.name] = true;
  var cached = SCENE_CACHE[GAME + "/" + this.name];
  if (cached) {
    this.crc = cached.crc; this.lines = cached.lines; this.labels = cached.labels;
  } else {
    var file = this.name === "simflags" ? "*gosub_scene calendar update_hub_condition\n*finish"
      : this.name === "simfeatures" ? "*gosub_scene character_progression refresh_features\n*finish"
      : this.name === "simlevel" ? "*gosub_scene character_stats update_dnd_stats\n*set hp_current hp_max\n*gosub_scene character_progression refresh_features\n*gosub_scene character_progression refresh_level_up_progress\n*finish"
      : this.name === "simfight" ? "*gosub_scene combat fight_library\nFight over: ${combat_outcome}.\n*ending"
      : this.name === "simend" ? "*finish"
      : slurpFile(ROOT + "/web/" + GAME + "/scenes/" + this.name + ".txt");
    this.loadLines(file);
    if (!process.env.SCENE_CACHE_OFF) SCENE_CACHE[GAME + "/" + this.name] = { crc: this.crc, lines: this.lines, labels: this.labels };
  }
  this.loaded = true;
  if (this.executing) runScene(this);
};
Scene.prototype.warning = function () {};
Scene.prototype.save = function () {};
Scene.prototype.subscribe = function () {};
Scene.prototype.stat_chart = function () {};
Scene.prototype.ending = function () { this.paragraph(); this.finished = true; };
Scene.prototype.finish = Scene.prototype.autofinish = function () {
  this.paragraph(); this.finished = true;
  if (!D.chapters || D.mode !== "drive" || this.secondaryMode) return;
  var next = nextChapter(this.name);
  if (!next) return;
  if (this.screenEmpty) { this.goto_scene(next); return; }   // as the engine does: no button on a page that printed nothing
  if (D.refreshAll) refreshCheck(this, "finish");
  flush();
  D.events.push({ type: "page_break", button: "Next Chapter" });
  timeout = function () { new Scene(next, stats, nav, { debugMode: false }).resetPage(); };
};
// The scene after this one in startup's *scene_list, or "" (see "chapters" at the top).
function nextChapter(name) {
  var m = /^\*scene_list\s*\n((?:[ \t]+\S+[ \t]*\n)+)/m.exec(slurpFile(ROOT + "/web/" + GAME + "/scenes/startup.txt").replace(/\r/g, ""));
  var list = m ? m[1].trim().split(/\s+/) : [], at = list.indexOf(name);
  return at < 0 ? "" : (list[at + 1] || "");
}

var D = { mode: "boot", steps: [], stepIdx: 0, rand: 0, events: [], log: [], exits: [], errors: [], stopped: null,
  refreshAll: false, sabotage: [], replaySet: {}, refreshDiffs: [], refreshChecks: 0, refreshSkipped: 0, deadSpace: [] };

// Dead space: *line_break adds a [n/] to the paragraph being built, but with no paragraph being built (a blank line or a called label just ended it, or the
// last thing was another *line_break) the engine prints a bare empty line instead (web/scene.js line_break). Record every one that happens in a real page
// run, not in the replay copy, so the report can name the scene and line. tools/lint_dead_space.js finds the patterns the source shows on its own.
(function () {
  var real = Scene.prototype.line_break;
  Scene.prototype.line_break = function () {
    var acc = this.accumulatedParagraph;
    if (D.mode === "drive" && (!acc.length || acc[acc.length - 1] === "[n/]")) D.deadSpace.push(this.name + " line " + this.lineNum + (acc.length ? " (a second line break in a row)" : " (nothing before it on the paragraph)"));
    // Also an empty line made of blank text only: a ${variable} that printed "" (or spaces) on its own line, then this break (2026-11-19, seen in play).
    else if (D.mode === "drive" && acc.length) {
      var lastBr = acc.lastIndexOf("[n/]"), tail = acc.slice(lastBr + 1);
      if (tail.length && tail.join("").trim() === "") D.deadSpace.push(this.name + " line " + this.lineNum + " (only blank text before it, an empty ${} on its own line)");
    }
    return real.apply(this, arguments);
  };
  // A paragraph that ENDS on a *line_break no longer prints an empty line: web/scene.js paragraph drops the trailing break (2026-11-19).
})();

function parseRand(v) {
  if (v === "low") return 0;
  if (v === "high") return 0.9999;
  if (v === "mid") return 0.5;
  return v;
}
var forcedRandom = function () { return D.rand; };
Math.random = forcedRandom;
// The dice are fixed here, so combat.txt combat_chain_begin must not seed its own over them (see REPLAY-SAFE TURN CHAINS). A "seed" run clears it.
globalThis.__combatFixedRandom = true;
// A "seed" run's dice: mulberry32, its state kept on SEEDED so a refresh check can put it back (a replay must not use up the run's own rolls).
var SEEDED = { a: 0 };
function seededRandom() { SEEDED.a = (SEEDED.a + 0x6D2B79F5) | 0; var t = Math.imul(SEEDED.a ^ (SEEDED.a >>> 15), 1 | SEEDED.a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
// The words a page printed, markup and spacing aside, for refreshText.
function pageText(chunks) { return chunks.join("").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }

// Moves whatever the engine has printed since the last flush into one "prose" event.
function flush() {
  var text = printed.join("")
    .replace(/<\/p>/g, "\n").replace(/<p>/g, "").replace(/<br>/g, "\n")
    .replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\n{3,}/g, "\n\n");
  // The screen's layout: a paragraph break is a blank line (the page puts a gap there), a *line_break is only a new line, and a plain newline in the
  // source joins into one paragraph. `text` above flattens both to one newline for the scenario tests; `shown` keeps the difference for people.
  var shown = printed.join("")
    .replace(/<\/p>/g, "\n\n").replace(/<p>/g, "").replace(/<br>/g, "\n")
    .replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\n{3,}/g, "\n\n");
  printed.length = 0;
  if (text.trim()) {
    // A banner or place heading that starts partway along a line is glued to the sentence before it: the label was reached by a *goto, which never runs
    // the blank line above it, so the engine kept one paragraph going.
    var glued = /[.!?,;:"”’')] +(◈ |\[(?:You see|Light:|No light|A chalk))/.exec(stripMarkup(shown));
    D.events.push({ type: "prose", text: text.trim(), shown: shown.trim(), glued: glued ? glued[1].trim() : "" });
  }
}

// ${variable} in a script's own text becomes that variable's value (a global, or a *temp of the scene): see "expect" at the top. A missing or empty one is left
// as written, so a pick finds no option and a check can report it.
function fillVars(text, temps) {
  return String(text).replace(/\$\{(\w+)\}/g, function (whole, k) {
    var v = Object.prototype.hasOwnProperty.call(stats, k) ? stats[k] : (temps && Object.prototype.hasOwnProperty.call(temps, k)) ? temps[k] : "";
    return (v === undefined || v === null || v === "") ? whole : String(v);
  });
}

Scene.prototype.choice = function (data, isFakeChoice) {
  var groups = ["choice"];
  if (data) groups = data.split(/ /);
  var allowFallthrough = (isFakeChoice === true) || this.getVar("implicit_control_flow");
  var options = this.parseOptions(this.indent, groups, allowFallthrough);
  var self = this;
  var sel = options.filter(function (o) { return !o.unselectable; });
  var names = sel.map(function (o) { return self.replaceVariables(o.name); });
  this.paragraph();
  if (D.mode === "replay") { this.finished = true; return; }
  flush();
  this.finished = true;
  if (D.mode === "boot") return;
  if (D.refreshAll) refreshCheck(this, "choice");
  // For a caller in Node (test_combat_audio.js): every menu and page break as the player would sit in front of it.
  if (D.onMenu) D.onMenu(this.stats);

  // Pick a scripted step. A step with whileAvail stays current for as long as its text is on offer.
  var idx = -1, step = null;
  while (D.stepIdx < D.steps.length) {
    step = D.steps[D.stepIdx];
    // An "absent" step picks nothing: it fails the run if the menu now on screen offers any option containing that text, then moves on.
    if (step.absent !== undefined) {
      [].concat(step.absent).forEach(function (t) {
        var hit = names.filter(function (n) { return n.indexOf(t) !== -1; })[0];
        if (hit) D.errors.push("step " + (D.stepIdx + 1) + ": '" + t + "' should not be on offer, but it is: " + hit);
      });
      D.stepIdx++; idx = -1; continue;
    }
    // A "learn" step spends a spell pick the way the spellbook does (2026-12-24), then goes on to the next step on the same menu.
    if (step.learn !== undefined) { [].concat(step.learn).forEach(function (id) { learnFromBook(id, step.result || "learned"); }); D.stepIdx++; idx = -1; continue; }
    if (step.feat !== undefined) { takeFeat(step.feat, step.with || {}, step.result || "taken"); D.stepIdx++; idx = -1; continue; }
    if (step.sharpen !== undefined) { sharpenSkill(step.sharpen, step.result || "sharpened"); D.stepIdx++; idx = -1; continue; }
    if (step.master !== undefined) { masterKind(step.master, step.place || 0, step.result || "mastered"); D.stepIdx++; idx = -1; continue; }
    var wantPick = typeof step.pick === "string" ? fillVars(step.pick, this.temps) : step.pick;
    idx = typeof wantPick === "number" ? wantPick - 1 : names.findIndex(function (n) { return n.indexOf(wantPick) !== -1; });
    if (idx >= names.length) idx = -1;
    if (idx >= 0) break;
    if (step.whileAvail || step.optional) { D.stepIdx++; continue; }
    break;
  }
  if (D.stepIdx >= D.steps.length) {
    D.stopped = names;
    D.events.push({ type: "menu", options: names, picked: null });
    D.events.push({ type: "stop", reason: "no more steps" });
    return;
  }
  if (idx < 0) {
    D.errors.push("step " + (D.stepIdx + 1) + ": no option matches '" + step.pick + "'. Offered: " + JSON.stringify(names));
    D.stopped = names;
    D.events.push({ type: "menu", options: names, picked: null });
    D.events.push({ type: "stop", reason: "pick not found" });
    return;
  }
  if (step.rand !== undefined) D.rand = parseRand(step.rand);
  // "set": stats written just before this pick, as the sidebar writes them before a click (Magic Missile darts, Cause Fear targets).
  if (step.set) Object.keys(step.set).forEach(function (k) { self.stats[k] = step.set[k]; });
  if (!step.whileAvail) D.stepIdx++;
  D.log.push(names[idx]);
  D.events.push({ type: "menu", options: names, picked: idx });

  if (!this.temps._choiceEnds) this.temps._choiceEnds = {};
  for (var i = 0; i < options.length; i++) this.temps._choiceEnds[options[i].line - 1] = allowFallthrough ? this.lineNum : 0;
  var chosen = sel[idx];
  timeout = function () { self.standardResolution(chosen); };
};

// *input_number (2026-12-23, the bank's any-amount counters): a step { "input": 25 } types that number and presses Next; "min" and "max" type the
// bounds the page allows. A number outside the bounds fails the run, as the game itself refuses it. With no input step left, the run stops here.
Scene.prototype.input_number = function (data) {
  var stack = this.tokenizeExpr(data);
  var variable = this.evaluateReference(stack);
  var minimum = Number(this.evaluateValueToken(stack.shift(), stack));
  var maximum = Number(this.evaluateValueToken(stack.shift(), stack));
  this.paragraph();
  if (D.mode === "replay") { this.finished = true; return; }
  flush();
  this.finished = true;
  if (D.mode === "boot") return;
  if (D.refreshAll) refreshCheck(this, "input");
  var step = D.steps[D.stepIdx];
  if (!step || step.input === undefined) {
    if (step) D.errors.push("step " + (D.stepIdx + 1) + ": the page asks for a number (" + minimum + " to " + maximum + "), but the step is not an input");
    D.events.push({ type: "input", min: minimum, max: maximum, value: null });
    D.events.push({ type: "stop", reason: step ? "input expected" : "no more steps" });
    return;
  }
  var v = step.input === "max" ? maximum : (step.input === "min" ? minimum : Number(step.input));
  if (isNaN(v) || v < minimum || v > maximum) {
    D.errors.push("step " + (D.stepIdx + 1) + ": input " + step.input + " is outside " + minimum + " to " + maximum);
    D.events.push({ type: "input", min: minimum, max: maximum, value: null });
    D.events.push({ type: "stop", reason: "input refused" });
    return;
  }
  D.stepIdx++;
  D.log.push("input " + v);
  D.events.push({ type: "input", min: minimum, max: maximum, value: v });
  var self = this;
  timeout = function () { self.finished = false; self.setVar(variable, v); self.resetPage(); };
};

Scene.prototype.page_break = function (buttonName) {
  if (this.screenEmpty) return;
  if (!buttonName) buttonName = "Next";
  buttonName = this.replaceVariables(buttonName);
  this.paragraph();
  this.finished = true;
  if (D.mode === "boot" || D.mode === "replay") return;
  if (D.refreshAll) refreshCheck(this, "page_break");
  if (D.onMenu) D.onMenu(this.stats);
  flush();
  D.events.push({ type: "page_break", button: buttonName });
  var self = this;
  timeout = function () { self.finished = false; self.resetPage(); };
};

// The page a script opens on is a first pass too, though no resetPage began it: note its first-visit flags (web/scene.js pageFirstBegin) like any other page's.
var realPageGuard = Scene.prototype.pageReplayGuard;
Scene.prototype.pageReplayGuard = function () {
  if (D.openingPage) { D.openingPage = false; if (!this._pageFirstPass) pageFirstBegin(this.stats); }
  return realPageGuard.apply(this, arguments);
};

// Focused runs stop at scene exits; full routes keep following the game's normal handoff.
var origGoto = Scene.prototype.goto_scene;
Scene.prototype.goto_scene = function (data, isGosubScene) {
  if (!isGosubScene && !D.followScenes && D.mode === "replay") { this.finished = true; return; }
  if (!isGosubScene && !D.followScenes && D.mode === "drive") {
    D.exits.push(data);
    flush();
    D.events.push({ type: "exit", target: data });
    this.finished = true;
    return;
  }
  return origGoto.apply(this, arguments);
};

var IGNORE = { choice_crc: 1, resumeLabel: 1 };
function deep(o) { return JSON.parse(JSON.stringify(o, function (k, v) { return k === "scene" ? undefined : v; })); }
function refreshCheck(sc, where) {
  // What "open the Stats screen, then Return to Game" does: the resume save is rewritten with the CURRENT
  // stats/temps and the page-START line, then the page runs again on top of its own results.
  // A page that began in another scene (it crossed a *gosub_scene into combat and back) cannot be resumed from its
  // start: the engine itself falls back to a mid-command line number there. Same for every fight in the game.
  if (stats.choice_page_start_scene && stats.choice_page_start_scene !== sc.name) { D.refreshSkipped++; return; }
  // OPENING PAGE (2026-11-22): a script that starts at combat:fight_library stands in for a story scene that sets the fight's inputs
  // (combat_enemy_hp_override, combat_enemy_advantage...) and calls *gosub_scene combat on the same page. That page starts in the caller, so the
  // game never resumes it inside combat, and the check above skips it there. Here the inputs are starting stats the fight has already spent, so a
  // replay would build a different fight. Skip that one page the same way; every page after it is checked.
  if (D.skipOpening) { D.skipOpening = false; D.refreshSkipped++; return; }
  var snapStats = deep(stats), snapTemps = deep(sc.temps);
  var startScene = stats.choice_page_start_scene || sc.name;
  var line = (typeof stats.choice_page_start_line === "number" && (!stats.choice_page_start_scene || stats.choice_page_start_scene === sc.name)) ? stats.choice_page_start_line : sc.lineNum;
  var indent = (typeof stats.choice_page_start_indent === "number" && (!stats.choice_page_start_scene || stats.choice_page_start_scene === sc.name)) ? stats.choice_page_start_indent : sc.indent;
  var replayStats = deep(snapStats);
  if (typeof pageReplayTrim === "function") pageReplayTrim(replayStats, sc);
  D.sabotage.forEach(function (k) { replayStats[k] = false; });
  Object.keys(D.replaySet).forEach(function (k) { replayStats[k] = D.replaySet[k]; });
  var savedPrinted = printed.slice(), savedTimeout = timeout, savedMode = D.mode, savedStats = stats, savedSeed = SEEDED.a, savedRandom = Math.random;
  // KNOWN (2026-11-22, kept on purpose): the game's page guard (web/scene.js pageReplaySeed) keeps its seeded dice in two globals, and the replay
  // re-seeds them without this putting them back. So in a "seed" fight, turning refresh on or off changes the later rolls (both streams are fair).
  // Restoring them was tried: 42 seeded refresh scripts were tuned on this stream and lost the moment they test. Leave it unless those are re-tuned.
  // A choice page has already flushed its text into the last prose event; a page_break page still has it in printed.
  var lastEv = D.events[D.events.length - 1];
  var firstText = savedPrinted.length ? pageText(savedPrinted) : (lastEv && lastEv.type === "prose" ? lastEv.text.replace(/\s+/g, " ").trim() : "");
  D.mode = "replay"; printed.length = 0; timeout = null; D.refreshChecks++;
  var rs = new Scene(replayStats.sceneName || startScene, replayStats, nav, { debugMode: false });
  rs.temps = deep(snapTemps); rs.lineNum = line; rs.indent = indent;
  // What the engine's restoreGame marks on the scene it resumes from the save (web/util.js), so the page knows it is a replay.
  rs._pageResumed = true;
  var prevQ = sceneQueue, prevR = sceneRunning;
  sceneQueue = []; sceneRunning = false;
  try { runScene(rs); if (typeof pageReplayTrim === "function") pageReplayTrim(replayStats, rs); } catch (e) { D.refreshDiffs.push(where + " @ " + startScene + ":" + line + ": EXCEPTION " + e.message); }
  finally { sceneQueue = prevQ; sceneRunning = prevR; }
  var replayText = pageText(printed);
  D.mode = savedMode; timeout = savedTimeout; stats = savedStats; SEEDED.a = savedSeed; Math.random = savedRandom;
  printed.length = 0; Array.prototype.push.apply(printed, savedPrinted);
  if (D.refreshText && replayText !== firstText) {
    var at = 0;
    while (at < firstText.length && firstText[at] === replayText[at]) at++;
    D.refreshDiffs.push(where + " @ " + startScene + ":" + line + ": TEXT differs from the first pass at \"" + firstText.slice(Math.max(0, at - 40), at + 60) + "\" -> \"" + replayText.slice(Math.max(0, at - 40), at + 60) + "\"");
  }
  Object.keys(D.replaySet).forEach(function (k) {
    if (JSON.stringify(replayStats[k]) !== JSON.stringify(D.replaySet[k])) D.refreshDiffs.push(where + " @ " + startScene + ":" + line + ": replaySet " + k + " was forced to " + JSON.stringify(D.replaySet[k]) + " and the replay left it " + JSON.stringify(replayStats[k]));
  });
  Object.keys(snapStats).forEach(function (k) {
    // page_replay_*: the engine's own note of how a fight page started (web/scene.js pageReplayGuard), bookkeeping like choice_crc.
    if (IGNORE[k] || /^page_replay_/.test(k) || D.replaySet.hasOwnProperty(k)) return;
    if (JSON.stringify(snapStats[k]) !== JSON.stringify(replayStats[k])) D.refreshDiffs.push(where + " @ " + startScene + ":" + line + ": " + k + " " + JSON.stringify(snapStats[k]) + " -> " + JSON.stringify(replayStats[k]));
  });
}

// What the spellbook panel's Learn button does (spellbook.js learnChosen, inventory.js quietRun): run the dossier's one-shot codex_learn_now for one spell without
// touching the page on screen. want is the answer it must give (spell_learn_result); any other fails the run.
function learnFromBook(id, want) {
  stats.learn_target_id = id;
  quietOneShot("codex_learn_now", "learn " + id);
  var got = stats.combat_engaged === true || stats.combat_engaged === "true" ? "fight" : String(stats.spell_learn_result);
  if (got !== want) D.errors.push("step " + (D.stepIdx + 1) + ": learning " + id + " gave '" + got + "', not '" + want + "'");
  D.log.push("learn " + id + ": " + got);
}

// What the Training Manual's button does (manual.js take): one feat and what is chosen with it. want is feat_take_result.
function takeFeat(id, choices, want) {
  ["half_pick", "asi_first", "asi_pick", "skill_1", "skill_2", "skill_3", "expert_pick", "ea_pick", "spell_pick", "weapon_pick"].forEach(function (k) { stats["feat_" + k] = choices[k] || ""; });
  Object.keys(choices).forEach(function (k) { if (stats["feat_" + k] !== choices[k]) D.errors.push("feat " + id + ": there is no choice called '" + k + "'"); });
  stats.feat_pick_id = id;
  quietOneShot("codex_feat_now", "feat " + id);
  var got = String(stats.feat_take_result);
  if (got !== want) D.errors.push("step " + (D.stepIdx + 1) + ": taking " + id + " gave '" + got + "', not '" + want + "'");
  D.log.push("feat " + id + ": " + got);
}

// The manual's Expertise page (manual.js sharpen): one skill, by its id.
function sharpenSkill(id, want) {
  stats.expertise_target = id;
  quietOneShot("codex_expertise_now", "sharpen " + id);
  var got = String(stats.expertise_learn_result);
  if (got !== want) D.errors.push("step " + (D.stepIdx + 1) + ": Expertise in " + id + " gave '" + got + "', not '" + want + "'");
  D.log.push("sharpen " + id + ": " + got);
}
// The manual's other page (manual.js master): one kind of weapon, into an empty place or in place of another. want is mastery_learn_result.
function masterKind(kind, place, want) {
  stats.mastery_target_kind = kind; stats.mastery_target_place = place;
  quietOneShot("codex_mastery_now", "master " + kind);
  var got = String(stats.mastery_learn_result);
  if (got !== want) D.errors.push("step " + (D.stepIdx + 1) + ": mastering " + kind + " gave '" + got + "', not '" + want + "'");
  D.log.push("master " + kind + ": " + got);
}

// Runs one of the dossier's one-shot labels the way inventory.js quietRun does: the page on screen, and the record of where it began, are left as they were.
function quietOneShot(label, what) {
  var savedPrinted = printed.slice(), savedTimeout = timeout, savedMode = D.mode, keep = {};
  ["scene", "sceneName", "page_id", "choice_page_start_scene", "choice_page_start_line", "choice_page_start_indent"].forEach(function (k) { keep[k] = stats[k]; });
  printed.length = 0; timeout = null; D.mode = "replay";
  var sc = new Scene("choicescript_stats", stats, nav, { debugMode: false }), prevQ = sceneQueue, prevR = sceneRunning;
  sc.targetLabel = { label: label, origin: "learn", originLine: 0 };
  sceneQueue = []; sceneRunning = false;
  try { runScene(sc); } catch (e) { D.errors.push(what + ": EXCEPTION " + e.message); }
  finally { sceneQueue = prevQ; sceneRunning = prevR; }
  D.mode = savedMode; timeout = savedTimeout;
  printed.length = 0; Array.prototype.push.apply(printed, savedPrinted);
  Object.keys(keep).forEach(function (k) { stats[k] = keep[k]; });
}

function runLoop(sc) {
  timeout = null;
  try {
    sc.execute();
    var guard = 0;
    while (timeout && guard++ < 20000) { var fn = timeout; timeout = null; fn(); }
    if (guard >= 20000) D.errors.push("loop guard tripped");
  } catch (e) {
    D.errors.push("EXCEPTION: " + (e && e.message ? e.message : e));
  }
  flush();
}

function resetRun() {
  D.steps = []; D.stepIdx = 0; D.rand = 0; D.events = []; D.log = []; D.exits = []; D.errors = []; D.stopped = null;
  D.followScenes = false; D.chapters = false;
  D.refreshAll = false; D.sabotage = []; D.replaySet = {}; D.refreshDiffs = []; D.refreshChecks = 0; D.refreshSkipped = 0; D.deadSpace = []; D.skipOpening = false;
}

// Builds a character by picking a dev-menu preset. With no preset, returns the menu's option texts instead.
function newGame(preset) {
  resetRun();
  stats = {};
  printed.length = 0;
  D.mode = "boot";
  var boot = new Scene("startup", stats, nav, { debugMode: false });
  timeout = null;
  boot.execute();
  printed.length = 0;
  if (preset === "none") return null;
  D.mode = "drive"; D.steps = preset ? [{ pick: preset }] : [];
  var dev = new Scene("dev_hub", stats, nav, { debugMode: false });
  dev.targetLabel = { label: "dev_jump_menu", origin: "dev_hub", originLine: 0 };
  runLoop(dev);
  if (!preset) return D.stopped || [];
  if (D.errors.length) throw new Error("preset '" + preset + "' failed: " + D.errors.join("; ") + " (list them with --presets)");
  return null;
}

var DAYS = ["Ironday", "Tideday", "Marketday", "Hearthday", "Forgeday", "Greyday", "Hallowday"];
var HOURS = { "Pre-Dawn": 5, "Morning": 9, "Midday": 12, "Afternoon": 15, "Dusk": 19, "Night": 23 };
var WEATHERS = ["Clear", "Overcast", "Rain", "Fog", "Snow", "Sleet", "Storm", "Blizzard"];

// weather / time / day shorthands become the variables the calendar reads.
function worldFromShorthands(scn) {
  var w = {};
  if (scn.weather !== undefined) {
    if (WEATHERS.indexOf(scn.weather) < 0) throw new Error("weather must be one of " + WEATHERS.join(", "));
    w.weather = scn.weather;
    // The calendar re-derives `weather` from the zone's weather_day and its window (calendar.txt weather_now) every time a hub runs
    // update_hub_condition, so setting `weather` alone is undone on the first page. Pin the zone's whole day to the same weather, so the
    // shortcut means what it says. A script that needs a changing day sets weather_day / wx_window_* itself in `stats`, which win.
    w.weather_day = scn.weather;
    w.weather_day_wet = (scn.weather === "Rain" || scn.weather === "Sleet" || scn.weather === "Storm");
    w.wx_window_start = 0; w.wx_window_len = 24;
  }
  if (scn.time !== undefined) {
    if (!(scn.time in HOURS)) throw new Error("time must be one of " + Object.keys(HOURS).join(", "));
    w.time_period = scn.time; w.clock_hour = HOURS[scn.time]; w.clock_minute = 0;
    w.clock_time = (HOURS[scn.time] < 10 ? "0" : "") + HOURS[scn.time] + ":00";
  }
  if (scn.day !== undefined) {
    if (DAYS.indexOf(scn.day) < 0) throw new Error("day must be one of " + DAYS.join(", "));
    w.day_of_week = scn.day; w.campaign_day = 1 + DAYS.indexOf(scn.day);
  }
  return w;
}

function purse() { return (+stats.gold * 100) + (+stats.silver * 10) + (+stats.copper); }

var PLAY_SCRIPTS_DIR = path.join(ROOT, "tools", "play_scripts");

// Shared fixture inheritance ("extends": "_fixtures/foo.json" or array): base fields are inherited and `stats` are shallow-merged so child scripts override only what differs.
function resolveExtends(scn, seen) {
  if (!scn || !scn.extends) return scn;
  seen = seen || {};
  var list = Array.isArray(scn.extends) ? scn.extends : [scn.extends];
  var merged = {}, mergedStats = {};
  list.forEach(function (ref) {
    var full = path.isAbsolute(ref) ? ref : path.resolve(PLAY_SCRIPTS_DIR, ref);
    if (seen[full]) throw new Error("circular extends: " + ref);
    var nextSeen = Object.assign({}, seen);
    nextSeen[full] = true;
    var base = resolveExtends(JSON.parse(fs.readFileSync(full, "utf8")), nextSeen);
    Object.keys(base).forEach(function (k) {
      if (k === "stats") Object.assign(mergedStats, base.stats || {});
      else if (k !== "extends" && k !== "_why") merged[k] = base[k];
    });
  });
  Object.keys(scn).forEach(function (k) {
    if (k === "stats") Object.assign(mergedStats, scn.stats || {});
    else if (k !== "extends") merged[k] = scn[k];
  });
  if (Object.keys(mergedStats).length) merged.stats = mergedStats;
  return merged;
}

// Core dev_hub harness entry points that play scripts legitimately test; anything else in dev_hub is a quest jump that gets rotated out.
var DEV_HUB_HARNESS_LABELS = {
  mode_select: true, dev_jump_menu: true, dev_scene_select: true,
  dev_combat_test_hub: true, dev_combat_test_run: true,
  dev_dungeon_test_hub: true, dev_store: true
};
function devHubQuestWarning(scn) {
  if (scn.scene !== "dev_hub") return null;
  var lbl = scn.label || "";
  if (!DEV_HUB_HARNESS_LABELS[lbl]) {
    return "starts at dev_hub : " + (lbl || "(top)") + " (a quest jump). Quest entries in dev_hub are rotated out; start in the real scene with stats (or \"extends\": \"_fixtures/...\") instead.";
  }
  if (lbl === "dev_scene_select" && (scn.steps || []).some(function (st) { return st && typeof st.pick === "string" && /\bQuests\b/i.test(st.pick); })) {
    return "navigates through dev_hub's Quests menu. Quest entries in dev_hub are rotated out; start in the real scene with stats (or \"extends\": \"_fixtures/...\") instead.";
  }
  return null;
}

// The character and world a script starts with: the preset, the weather/time/day shorthands, optional level, then its stats (2026-11-23, split out of play so
// tools/probe_fight.js can start the real page from the same state).
function prepareStats(scn) {
  scn = resolveExtends(scn);
  GAME = scn.game || "mygame";
  newGame(scn.preset || DEFAULT_PRESET);
  var world = worldFromShorthands(scn);
  Object.keys(world).forEach(function (k) { stats[k] = world[k]; });
  if (Object.keys(world).length) {
    // Recompute the derived weather flags (street_life, visibility...) from the new weather and time.
    D.mode = "boot"; printed.length = 0;
    new Scene("simflags", stats, nav, { debugMode: false }).execute();
    printed.length = 0;
  }
  if (scn.level !== undefined) {
    var lvl = parseInt(scn.level, 10);
    if (!lvl || lvl < 1) throw new Error("level must be a positive integer");
    stats.character_level = lvl;
    D.mode = "boot"; printed.length = 0;
    new Scene("simlevel", stats, nav, { debugMode: false }).execute();
    printed.length = 0;
  }
  Object.keys(scn.stats || {}).forEach(function (k) { stats[k] = scn.stats[k]; });
  var sOverride = scn.stats || {};
  if (("character_class" in sOverride) || ("character_level" in sOverride) || ("wizard_subclass" in sOverride)) {
    // Recompute derived feature_* flags when a script overrides class, level or subclass in stats.
    D.mode = "boot"; printed.length = 0;
    new Scene("simfeatures", stats, nav, { debugMode: false }).execute();
    printed.length = 0;
    Object.keys(sOverride).forEach(function (k) {
      if (/^feature_/.test(k)) stats[k] = sOverride[k];
    });
  }
}
function setupStats(scn) { prepareStats(scn); return stats; }

function play(scn) {
  scn = resolveExtends(scn);
  prepareStats(scn);
  var purseBefore = purse(), hpBefore = stats.hp_current;
  resetRun();
  TOUCHED = {};   // only what the script itself runs: the boot, the preset and the setup scenes above are not its doing
  D.mode = "drive"; D.steps = scn.steps || []; D.rand = parseRand(scn.rand0 !== undefined ? scn.rand0 : (scn.rand !== undefined ? scn.rand : "mid"));
  D.followScenes = !!scn.followScenes; D.chapters = !!scn.chapters;
  D.onMenu = scn.onMenu; D.refreshAll = !!scn.refresh; D.refreshText = !!scn.refreshText; D.sabotage = scn.sabotage || []; D.replaySet = scn.replaySet || {};
  D.skipOpening = scn.scene === "combat" && scn.label === "fight_library";
  if (scn.seed !== undefined) { SEEDED.a = Number(scn.seed) >>> 0; Math.random = seededRandom; globalThis.__combatFixedRandom = false; }
  else { Math.random = forcedRandom; globalThis.__combatFixedRandom = true; }
  // "gosub": true starts the label as a story scene's *gosub_scene would call it: one return address already on the stack, pointing at the virtual scene
  // "simend" (a lone *finish). A label that ends in *return (a subroutine such as calendar check_calendar_month) then has somewhere to go instead of
  // throwing "invalid return". The script's own scene stays the page's start scene, so the refresh check still replays its pages.
  if (scn.gosub) stats.choice_subscene_stack = [{ name: "simend", lineNum: 0, indent: 0, temps: {} }];
  // The preset was chosen by clicking through dev_hub, which leaves choice_page_start_* pointing at that preset menu line. A script that starts
  // at another label of the SAME scene (dev_hub, say) would inherit it, and the refresh check would replay the preset instead of the page. A
  // player always arrives by a choice or page break, which sets these anew; clearing them lets the engine record this page's real start.
  delete stats.choice_page_start_scene; delete stats.choice_page_start_line; delete stats.choice_page_start_indent;
  D.openingPage = true;
  var sc = new Scene(scn.scene || "port_valen/port_valen", stats, nav, { debugMode: false });
  if (scn.label) sc.targetLabel = { label: scn.label, origin: "startup", originLine: 0 };
  runLoop(sc);

  var last = D.events[D.events.length - 1];
  var status = D.errors.length ? "error" : !last ? "finished" : last.type === "stop" ? "menu" : last.type === "exit" ? "exit" : "finished";
  var watch = {};
  var sceneTemps = (stats.scene && stats.scene.temps) ? stats.scene.temps : null;
  (scn.watch || []).forEach(function (k) {
    if (Object.prototype.hasOwnProperty.call(stats, k)) watch[k] = stats[k];
    else if (sceneTemps && Object.prototype.hasOwnProperty.call(sceneTemps, k)) watch[k] = sceneTemps[k];
    else watch[k] = undefined;
  });
  var expectFails = [], expectCount = 0;
  if (scn.expect) {
    var ex = scn.expect, expPrinted = D.events.filter(function (e) { return e.type === "prose"; }).map(function (e) { return stripMarkup(e.shown || e.text); }).join(" ");
    var fill = function (t) {
      var filled = typeof t === "string" ? fillVars(t, sceneTemps) : t;
      if (typeof t === "string" && /\$\{\w+\}/.test(filled)) expectFails.push("no value for a variable in \"" + t + "\"");
      return filled;
    };
    Object.keys(ex.vars || {}).forEach(function (k) {
      expectCount++;
      var have;
      if (Object.prototype.hasOwnProperty.call(stats, k)) have = stats[k];
      else if (sceneTemps && Object.prototype.hasOwnProperty.call(sceneTemps, k)) have = sceneTemps[k];
      var want = fill(ex.vars[k]);
      var ok = (want === null) ? (have === undefined || have === null) : (have !== undefined && String(have) === String(want));
      if (!ok) expectFails.push(k + " is " + JSON.stringify(have) + ", expected " + JSON.stringify(want));
    });
    [].concat(ex.text || []).map(fill).forEach(function (t) { expectCount++; if (expPrinted.indexOf(t) === -1) expectFails.push("text not printed: \"" + t + "\""); });
    [].concat(ex.noText || []).map(fill).forEach(function (t) { expectCount++; if (expPrinted.indexOf(t) !== -1) expectFails.push("text printed but should not be: \"" + t + "\""); });
    if (ex.status) { expectCount++; if (ex.status !== status) expectFails.push("run ended as " + status + ", expected " + ex.status); }
    // "trace": text the AI decision trace must hold (combat_ai_trace on; each string is looked for anywhere in the log), "noTrace": text it must not.
    var traceLog = String(stats.combat_ai_trace_log || "");
    [].concat(ex.trace || []).forEach(function (t) { expectCount++; if (traceLog.indexOf(t) === -1) expectFails.push("not in the AI trace: \"" + t + "\""); });
    [].concat(ex.noTrace || []).forEach(function (t) { expectCount++; if (traceLog.indexOf(t) !== -1) expectFails.push("in the AI trace but should not be: \"" + t + "\""); });
  }
  return {
    expectFails: expectFails, expectCount: expectCount,
    devHubWarning: devHubQuestWarning(scn),
    status: status, text: plainTranscript(D.events), events: D.events.slice(), log: D.log.slice(), exits: D.exits.slice(),
    errors: D.errors.slice(), stopped: D.stopped, purseDelta: purse() - purseBefore,
    hpBefore: hpBefore, hp: stats.hp_current, s: stats, watch: watch,
    refreshDiffs: D.refreshDiffs.slice(), refreshChecks: D.refreshChecks, refreshSkipped: D.refreshSkipped, deadSpace: D.deadSpace.slice()
  };
}

function presets() { return newGame(null); }

// ------------------------------------------------------------------ output

// The compact transcript scenario tests search: prose, the option picked, page breaks and exits. Markup kept.
function plainTranscript(events) {
  var out = [];
  events.forEach(function (e) {
    if (e.type === "prose") out.push(e.text);
    else if (e.type === "menu" && e.picked !== null) out.push("> " + e.options[e.picked].replace(/\s+/g, " ").slice(0, 110));
    else if (e.type === "page_break") out.push("[PAGE BREAK: " + e.button + "]");
    else if (e.type === "input" && e.value !== null) out.push("[INPUT: " + e.value + "]");
    else if (e.type === "exit") out.push("[GOTO_SCENE: " + e.target + "]");
    else if (e.type === "stop" && e.reason === "no more steps") out.push("[STOP: no more steps; options offered]");
  });
  return out.join("\n");
}

function stripMarkup(t) {
  return t.replace(/\[n\/\]/g, "\n").replace(/\[\/?(b|i|u|c)\]/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
function rollsIn(text) {
  var rolls = [], re = /\[b\]\[🎲 ([^\]]+)\]\[\/b\]/g, m;
  while ((m = re.exec(text))) rolls.push(m[1]);
  return rolls;
}
// spell_learn_result is learn_spell's output. A replayed pick page calls it again, finds the spell already in the book and reports "known"
// where the first pass said "learned"; character_progression.txt documents that repeating a call changes nothing, so this is expected.
var KNOWN_ENGINE_DIFF = /^page_break @ combat:\d+: check_dc "11" -> "10"$|^(choice|page_break) @ \S+: spell_learn_result "learned" -> "known"$/;

function errorHints(errors) {
  var hints = [];
  errors.forEach(function (e) {
    var m = /Non-existent variable '(\w+)'/.exec(e);
    if (m) hints.push("'" + m[1] + "' does not exist. Starting at a label skips the *temp lines above it; give it in stats, e.g. \"stats\": { \"" + m[1] + "\": false }.");
  });
  return hints;
}

function formatText(scn, r, opts) {
  var clean = opts.raw ? function (t) { return t; } : stripMarkup;
  var out = [], layoutWarnings = 0;
  out.push("=== " + (scn.scene || "port_valen/port_valen") + (scn.label ? " : " + scn.label : "") + " | " + (scn.preset || DEFAULT_PRESET) +
    [scn.weather, scn.time, scn.day].filter(Boolean).map(function (x) { return " | " + x; }).join(""));
  out.push("");
  r.events.forEach(function (e) {
    if (e.type === "prose") {
      out.push(clean(e.shown || e.text), "");
      if (e.glued) { layoutWarnings++; out.push("  !! LAYOUT: \"" + e.glued + "\" runs on from the sentence before it. The label was reached by *goto, so put a blank line under it.", ""); }
    }
    else if (e.type === "menu") {
      if (opts.menus || e.picked === null) {
        out.push("  Choices:");
        e.options.forEach(function (o, i) { out.push("  " + (e.picked === i ? "> " : "  ") + (i + 1) + ". " + o.replace(/\s+/g, " ")); });
      } else out.push("> " + e.options[e.picked].replace(/\s+/g, " "));
      out.push("");
    }
    else if (e.type === "input") out.push("  Number box (" + e.min + " to " + e.max + ")" + (e.value === null ? "" : ": typed " + e.value), "");
    else if (e.type === "page_break") out.push("--- page break: " + e.button + " ---", "");
    else if (e.type === "exit") out.push("--- leaves the scene: " + e.target + " ---", "");
    else if (e.type === "stop") out.push("--- stopped: " + e.reason + " ---", "");
  });
  var known = r.refreshDiffs.filter(function (d) { return KNOWN_ENGINE_DIFF.test(d); });
  var diffs = r.refreshDiffs.filter(function (d) { return !KNOWN_ENGINE_DIFF.test(d); });
  out.push("Result: " + r.status + " | coin " + (r.purseDelta >= 0 ? "+" : "") + r.purseDelta + " copper | HP " + r.hpBefore + " -> " + r.hp +
    (r.exits.length ? " | exits to " + r.exits.join(", ") : ""));
  Object.keys(r.watch).forEach(function (k) { out.push("  " + k + " = " + JSON.stringify(r.watch[k])); });
  // AI DECISION TRACE (2026-11-25): with "combat_ai_trace": true in a script's stats, every AI decision of the run (combat_ai.txt ai_trace), one a line.
  // A refresh can append an entry twice, so a repeat of the line just before is dropped.
  var trace = String((r.s && r.s.combat_ai_trace_log) || "").split(" ‖ ").filter(Boolean);
  if (trace.length) {
    out.push("AI trace:");
    trace.forEach(function (t, i) { if (t !== trace[i - 1]) out.push("  " + t); });
  }
  if (scn.refresh) {
    out.push("Refresh check: " + r.refreshChecks + " pages replayed, " + r.refreshSkipped + " skipped (started in another scene), " + diffs.length + " differences" + (known.length ? " (+" + known.length + " known engine difference)" : ""));
    diffs.slice(0, 12).forEach(function (d) { out.push("  - " + d); });
  }
  if (r.deadSpace && r.deadSpace.length) {
    out.push("!! DEAD SPACE: " + r.deadSpace.length + " *line_break(s) printed an empty line on this run:");
    r.deadSpace.slice(0, 8).forEach(function (d) { out.push("  - " + d); });
  }
  if (r.expectCount) {
    if (r.expectFails.length) r.expectFails.forEach(function (f) { out.push("!! EXPECT: " + f); });
    else out.push("Expect: " + r.expectCount + " check(s) passed");
  }
  if (layoutWarnings) out.push("LAYOUT: " + layoutWarnings + " page(s) show a heading glued to the sentence before it (see !! above)");
  if (r.devHubWarning) out.push("!! WARNING (dev_hub quest jump): " + r.devHubWarning);
  r.errors.forEach(function (e) { out.push("ERROR: " + e); });
  errorHints(r.errors).forEach(function (h) { out.push("  hint: " + h); });
  return out.join("\n");
}

function formatJson(scn, r) {
  var events = r.events.map(function (e) {
    if (e.type !== "prose") return e;
    return { type: "prose", text: e.text, shown: e.shown, glued: e.glued || undefined, rolls: rollsIn(e.text) };
  });
  return JSON.stringify({
    status: r.status, events: events, stopped: r.stopped, exits: r.exits, errors: r.errors, hints: errorHints(r.errors),
    devHubWarning: r.devHubWarning || undefined,
    purseDelta: r.purseDelta, hp: { before: r.hpBefore, after: r.hp }, watch: r.watch,
    expect: r.expectCount ? { checks: r.expectCount, failures: r.expectFails } : undefined,
    refresh: scn.refresh ? { checks: r.refreshChecks, skipped: r.refreshSkipped,
      differences: r.refreshDiffs.filter(function (d) { return !KNOWN_ENGINE_DIFF.test(d); }),
      knownEngineDifferences: r.refreshDiffs.filter(function (d) { return KNOWN_ENGINE_DIFF.test(d); }) } : undefined
  }, null, 2);
}

// ------------------------------------------------------------------ command line

// "Kneel by the friar;Follow the trail@high;Attack with your@high*" -> steps
function parsePicks(s) {
  return s.split(";").map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) {
    var m = /^(.*?)(?:@([\w.]+))?(\*)?$/.exec(p);
    var step = { pick: /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : m[1] };
    if (m[2]) step.rand = /^[\d.]+$/.test(m[2]) ? parseFloat(m[2]) : m[2];
    if (m[3]) step.whileAvail = true;
    return step;
  });
}

function main(argv) {
  var flags = {}, kv = {}, file = null;
  argv.forEach(function (a) {
    var f = /^--([\w-]+)(?:=(.*))?$/.exec(a);
    if (f) { flags[f[1]] = f[2] === undefined ? true : f[2]; return; }
    var m = /^(\w+)=([\s\S]*)$/.exec(a);
    if (m) { kv[m[1]] = m[2]; return; }
    file = a;
  });
  if (flags.help || (!file && !Object.keys(kv).length && !flags.presets && !flags.labels)) {
    console.log("Usage: node tools/scripted_play.js <script.json | -> [key=value ...] [--json] [--raw] [--no-menus]\n" +
      "       node tools/scripted_play.js --presets | --labels=<scene>\nSee the header of this file for every field.");
    return 0;
  }
  if (flags.presets) {
    var names = presets();
    if (flags.json) console.log(JSON.stringify(names, null, 2)); else names.forEach(function (n) { console.log(n.replace(/\s+/g, " ")); });
    return 0;
  }
  if (flags.labels) {
    var text = fs.readFileSync(path.join(ROOT, "web", flags.game || "mygame", "scenes", flags.labels + ".txt"), "utf8").split(/\r?\n/);
    var labels = [];
    text.forEach(function (l, i) { var m = /^\*label\s+(\S+)/.exec(l); if (m) labels.push({ label: m[1], line: i + 1 }); });
    if (flags.json) console.log(JSON.stringify(labels, null, 2)); else labels.forEach(function (l) { console.log(l.label + "  (line " + l.line + ")"); });
    return 0;
  }

  var scn = {};
  if (file) {
    var src = file === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(path.resolve(file), "utf8");
    scn = resolveExtends(JSON.parse(src));
  }
  Object.keys(kv).forEach(function (k) {
    var v = kv[k];
    if (k === "stats" || k === "steps" || k === "replaySet" || k === "expect") scn[k] = JSON.parse(v);
    else if (k === "picks") scn.steps = parsePicks(v);
    else if (k === "watch" || k === "sabotage") scn[k] = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    else if (k === "refresh") scn.refresh = v === "true";
    else if (k === "level") scn.level = parseInt(v, 10);
    else scn[k] = v;
  });
  // --trace: turn on the AI decision trace for this run (the same as "combat_ai_trace": true in the stats); the log prints after the result.
  if (flags.trace) { scn.stats = scn.stats || {}; scn.stats.combat_ai_trace = true; }
  var r = play(scn);
  console.log(flags.json ? formatJson(scn, r) : formatText(scn, r, { raw: !!flags.raw, menus: !flags["no-menus"] }));
  var bad = r.errors.length || r.refreshDiffs.some(function (d) { return !KNOWN_ENGINE_DIFF.test(d); }) ||
    (!scn.allowDeadSpace && r.deadSpace.length) || r.expectFails.length ||
    (flags["no-dev-quest"] && !!r.devHubWarning);
  return bad ? 1 : 0;
}

module.exports = { play: play, setupStats: setupStats, presets: presets, parsePicks: parsePicks, formatText: formatText, formatJson: formatJson };

if (require.main === module) {
  var code;
  try { code = main(process.argv.slice(2)); } catch (e) { console.error("scripted_play: " + e.message); code = 2; }
  if (process.env.PLAY_TOUCHES_FILE) { try { fs.writeFileSync(process.env.PLAY_TOUCHES_FILE, JSON.stringify(Object.keys(TOUCHED).sort())); } catch (e) { /* the index only loses this script's entry */ } }
  if (process.env.PLAY_LABELS_FILE) { try { var lr = {}; Object.keys(LABELS_REACHED).sort().forEach(function (k) { lr[k] = Object.keys(LABELS_REACHED[k]).sort(); }); fs.writeFileSync(process.env.PLAY_LABELS_FILE, JSON.stringify(lr)); } catch (e) { /* coverage only loses this script's entry */ } }
  process.exit(code);
}
