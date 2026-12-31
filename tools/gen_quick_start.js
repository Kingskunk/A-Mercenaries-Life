#!/usr/bin/env node
/*
 * gen_quick_start.js -- the state the start menu's Quick Start hands a new character: everything the best run through the prologue leaves behind.
 *
 * THE IDEA (2026-12-30, the user's call). A quick start asks only for the character (name, origin, race, class, age, looks) and begins in the open city as if the whole prologue had been played
 * well. That is over a hundred flags, and a hand-kept list of them would go stale with the next prologue change. So nothing is listed: this tool PLAYS the prologue in the real engine
 * (tools/scripted_play.js, every d20 at its best) for every class, along the route in tools/quick_start_route.json, and writes down what the pages changed.
 *
 * WHAT IT WRITES: the block between GEN:BEGIN quick_start and GEN:END quick_start in web/mygame/scenes/prologue/quick_start.txt (label quick_start_state).
 *   - every variable a story page *sets, whose value at the end differs from the one creation left; one *if per class where the classes differ
 *   - the equipment routines the pages called (equip_..., attune_item), so gear is worn through the game's own code
 *   - the coin earned, added to the purse creation left, and the hours that passed, through calendar.txt advance_time (date, weekday and weather follow)
 * Scores, armor class, hit points and the quest count are never written: quick_start.txt has the game work them out.
 *
 * THEN IT CHECKS ITSELF: it plays the quick start for every class and compares every variable with the played run. A new flag set some way this tool does not see is reported, not lost.
 *
 * WHEN IT RUNS. compile.js calls it. It plays only when the prologue, Port Valen's own file, the route or this tool has changed since the block was written (about half a minute), otherwise it is
 * instant. If a choice on the route was reworded or removed it says which, and the game keeps the last good block: put the new wording in quick_start_route.json.
 *
 * Run:  node tools/gen_quick_start.js            write the block if anything it depends on changed
 *       node tools/gen_quick_start.js --force    write it anyway
 *       node tools/gen_quick_start.js --check    write nothing; exit 1 when it is out of date
 */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, ".."), SCENES = path.join(ROOT, "web", "mygame", "scenes");
const OUT = path.join(SCENES, "prologue", "quick_start.txt"), ROUTE = path.join(__dirname, "quick_start_route.json");
const CLASSES = ["fighter", "barbarian", "rogue", "ranger", "bard", "wizard", "warlock"];
const read = function (f) { return fs.readFileSync(f, "utf8").replace(/\r/g, ""); };

// The pages whose *sets count: the prologue after creation, and the file with the barge, the barracks and Vane's summons.
const CREATION = ["company_intake.txt", "class_select.txt", "quick_start.txt"];
const PAGES = fs.readdirSync(path.join(SCENES, "prologue")).filter(function (f) { return /\.txt$/.test(f) && CREATION.indexOf(f) < 0; }).sort()
  .map(function (f) { return path.join(SCENES, "prologue", f); }).concat(path.join(SCENES, "port_valen", "port_valen.txt"));
const STORY = /^(prologue\/(?!company_intake|class_select|quick_start)|port_valen\/port_valen$)/;

// Never story state: the clock (advance_time moves it), the dice, the replay locks and routine parameters, a fight's own fields. Told by the startup part that creates the variable.
const ENGINE_PART = /_(calendar_timeline|dice_skill_check_engine|replay_locks_engine_state|combat_engine_state|replay_locks_subroutine_parameters)\.txt$/;
// The same, one by one: worked out by the game, or only about the page on screen.
const ENGINE_VAR = /^(quests_finished|hp_current|temp_hp|scenery_subplace|current_district|sleep_\w+|(camp|bivouac|alder)_actions_left|camp_activity)$/;
// Story state a shared routine writes for the pages: a Heroic Inspiration award, where the player has been sleeping, and gear handed over through equipment.txt grant_gear (has_ and spare_).
const ROUTINE_VAR = /^(heroic_(inspiration|awarded)|last_sleep_\w+|nights_same_location|(has|spare)_\w+)$/;

function sourceHash() {
  const h = crypto.createHash("sha1");
  PAGES.concat(ROUTE, __filename).forEach(function (f) { h.update(read(f)); });
  return h.digest("hex").slice(0, 12);
}
const MARK = /(\*comment GEN:BEGIN quick_start )(\S+)([^\n]*\n)([\s\S]*?)(\*comment GEN:END quick_start)/;

function main() {
  const flags = process.argv.slice(2), hash = sourceHash(), raw = fs.readFileSync(OUT, "utf8"), m = MARK.exec(raw.replace(/\r/g, ""));
  if (!m) throw new Error("no GEN:BEGIN quick_start block in prologue/quick_start.txt");
  const fresh = m[2] === hash;
  if (flags.indexOf("--check") >= 0) { console.log("quick start: " + (fresh ? "up to date" : "out of date")); return fresh ? 0 : 1; }
  if (fresh && flags.indexOf("--force") < 0) { console.log("quick start: up to date"); return 0; }

  const player = require("./scripted_play.js"), route = JSON.parse(read(ROUTE));
  const settable = {}, order = {}, partOf = {};
  PAGES.forEach(function (f) { read(f).split("\n").forEach(function (l) { const s = /^\s*\*set (\w+)/.exec(l); if (s) settable[s[1].toLowerCase()] = true; }); });
  fs.readdirSync(path.join(SCENES, "startup_parts")).sort().forEach(function (f) {
    read(path.join(SCENES, "startup_parts", f)).split("\n").forEach(function (l) { const c = /^\*create (\w+)/.exec(l); if (c) { order[c[1].toLowerCase()] = Object.keys(order).length; partOf[c[1].toLowerCase()] = f; } });
  });

  // The equipment routines the story pages call, in order.
  let calls = null;
  const realGosub = Scene.prototype.gosub_scene;
  Scene.prototype.gosub_scene = function (data) {
    if (calls && STORY.test(this.name) && /^equipment (equip_\w+|attune_item)\b/.test(data)) calls.push(data);
    return realGosub.apply(this, arguments);
  };
  function steps(cls, keys) {
    const out = [];
    keys.forEach(function (key) {
      route[key].forEach(function (e) {
        const step = typeof e === "object" ? e : { pick: e };
        if (step.only && step.only.indexOf(cls) < 0) return;
        [].concat(step.pick).forEach(function (p, i) {
          const s = { pick: p === "{class}" ? "[b]" + cls[0].toUpperCase() + cls.slice(1) + "[/b]" : p };
          if (step.optional) s.optional = true;
          if (step.set && i === 0) s.set = step.set;
          out.push(s);
        });
      });
    });
    return out;
  }
  function run(cls, what, list, chapters) {
    calls = [];
    const r = player.play({ preset: "none", scene: "dev_hub", label: "mode_select", followScenes: true, chapters: chapters, rand: "high", steps: list });
    if (r.errors.length) throw new Error(cls + ", " + what + ": " + r.errors[0]);
    const vars = {};
    Object.keys(r.s).forEach(function (k) { if (r.s[k] === null || typeof r.s[k] !== "object") vars[k] = r.s[k]; });
    return { vars: vars, calls: calls.slice() };
  }
  const num = function (v) { return /^-?\d+$/.test(String(v)); };
  const purse = function (v) { return Number(v.gold) * 100 + Number(v.silver) * 10 + Number(v.copper); };
  const minutes = function (v) { return ((Number(v.campaign_day) * 24) + Number(v.clock_hour)) * 60 + Number(v.clock_minute); };
  const story = Object.keys(route).filter(function (k) { return k[0] !== "_" && k !== "creation"; });
  const played = {}, per = {};
  CLASSES.forEach(function (cls) {
    const made = steps(cls, ["creation"]), before = run(cls, "creation", [{ pick: "[Begin Campaign" }].concat(made), false).vars;
    const end = run(cls, "the prologue", [{ pick: "[Begin Campaign" }].concat(made, steps(cls, story)), true), after = end.vars;
    if (String(after.vane_independent_operative) !== "true") throw new Error(cls + ": the route ends before Vane makes the player an independent operative");
    const lines = [];
    Object.keys(after).filter(function (k) {
      if (String(before[k]) === String(after[k]) || partOf[k] === undefined) return false;
      return ROUTINE_VAR.test(k) || (settable[k] && !ENGINE_PART.test(partOf[k]) && !ENGINE_VAR.test(k));
    }).sort(function (a, b) { return order[a] - order[b]; }).forEach(function (k) {
      const v = after[k], word = String(v);
      lines.push("*set " + k + " " + (word === "true" || word === "false" ? word : num(v) ? (Number(v) < 0 ? "(0 - " + (-v) + ")" : word) : JSON.stringify(word)));
    });
    played[cls] = after;
    per[cls] = { sets: lines, calls: end.calls.map(function (c) { return "*gosub_scene " + c; }), coin: purse(after) - purse(before), minutes: minutes(after) - minutes(before) };
  });

  // What every class shares is written once, the rest under its class.
  function shared(list) { return per[CLASSES[0]][list].filter(function (l) { return CLASSES.every(function (c) { return per[c][list].indexOf(l) >= 0; }); }); }
  const out = [], sets = shared("sets"), wear = shared("calls");
  const mins = per[CLASSES[0]].minutes;
  if (CLASSES.some(function (c) { return per[c].minutes !== mins; })) throw new Error("the classes end the prologue at different times");
  out.push("*label quick_start_state");
  out.push("*comment The days the prologue takes, passed first: hunger and fatigue start counting only with vane_independent_operative below.");
  out.push("*set hours_to_pass " + ((mins - mins % 60) / 60), "*set minutes_to_pass " + (mins % 60), '*set time_advance_call_id "quick_start"', "*gosub_scene calendar advance_time");
  let part = "";
  sets.forEach(function (l) { const p = partOf[l.split(" ")[1]]; if (p !== part) { part = p; out.push("*comment " + p.replace(/^\d+_|\.txt$/g, "").replace(/_/g, " ")); } out.push(l); });
  const coins = {};
  CLASSES.forEach(function (c) { coins[per[c].coin] = (coins[per[c].coin] || 0) + 1; });
  const common = Number(Object.keys(coins).sort(function (a, b) { return coins[b] - coins[a]; })[0]);
  out.push("*comment coin earned, in copper", "*temp qs_coin " + common);
  CLASSES.forEach(function (c) {
    const own = per[c].sets.filter(function (l) { return sets.indexOf(l) < 0; }).concat(per[c].calls.filter(function (l) { return wear.indexOf(l) < 0; }));
    if (per[c].coin !== common) own.push("*set qs_coin " + per[c].coin);
    if (own.length) { out.push('*if (character_class = "' + c + '")'); own.forEach(function (l) { out.push("  " + l); }); }
  });
  out.push("*if (not(currency_txn_locked)) or (not(locked_currency_txn_page_id = page_id))", "  *set currency_add_amount qs_coin", "  *gosub_scene economy currency_add", "  *set currency_txn_locked true", "  *set locked_currency_txn_page_id page_id");
  Array.prototype.push.apply(out, wear);
  out.push("*return", "");

  const eol = raw.indexOf("\r\n") >= 0 ? "\r\n" : "\n";
  const write = function (stamp) { fs.writeFileSync(OUT, raw.replace(/\r/g, "").replace(MARK, function (all, a, b, c, d, e) { return a + stamp + c + out.join("\n") + e; }).replace(/\n/g, eol)); };
  write("unchecked");

  // The check: a quick start and a played prologue, both standing in the compound, must agree. Only what is about the page, the dice or today's weather may differ.
  const differs = {};
  CLASSES.forEach(function (cls) {
    const made = steps(cls, ["creation"]);
    const quick = run(cls, "the quick start", [{ pick: "[Quick Start" }].concat(made), false).vars, long = played[cls];
    Object.keys(long).forEach(function (k) {
      if (partOf[k] === undefined || ENGINE_VAR.test(k) || (ENGINE_PART.test(partOf[k]) && !CLOCK.test(k)) || NOT_COMPARED.test(k)) return;
      if (String(long[k]) !== String(quick[k])) (differs[k] = differs[k] || []).push(cls + " " + JSON.stringify(quick[k]) + ", played " + JSON.stringify(long[k]));
    });
  });
  const bad = Object.keys(differs);
  if (bad.length) {
    console.log("QUICK START: " + bad.length + " variable(s) differ from a played prologue. If a page now pays something out in a new way, teach tools/gen_quick_start.js about it:");
    bad.forEach(function (k) { console.log("  " + k + " (" + partOf[k] + "): " + differs[k][0] + (differs[k].length > 1 ? " and " + (differs[k].length - 1) + " more classes" : "")); });
    return 1;
  }
  write(hash);
  console.log("quick start: written, " + sets.length + " shared values, and it matches a played prologue for all " + CLASSES.length + " classes");
  return 0;
}
const CLOCK = /^(campaign_day|calendar_(day|date|month|year)|day_of_week|clock_\w+|time_period)$/;
// gear_ is what equipment.txt gear_info last looked up, not anything the player holds.
const NOT_COMPARED = /^(page_|locked_|gear_|quick_start$|world_seed$)|_locked$/;

let code = 1;
try { code = main(); } catch (e) { console.log("QUICK START: not rewritten, the game keeps the last one. " + e.message); }
process.exit(code);
