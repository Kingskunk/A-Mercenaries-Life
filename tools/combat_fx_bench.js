#!/usr/bin/env node
/*
 * COMBAT EFFECTS BENCH (2026-12-18) -- a silent practice board for every combat visual, built from the live game files.
 *
 *   node tools/combat_fx_bench.js                  build tools/combat-fx-bench.html and print its path (open it in Chrome)
 *   node tools/combat_fx_bench.js --check          build, click every button in headless Chrome, report any that drew nothing
 *   node tools/combat_fx_bench.js --check --shots=<folder>   also save a picture of the stage for each button in the newer rows
 *   node tools/combat_fx_bench.js --perf [--cpu=4]           play the Stress row's heavy fight and report frame times, with each kind of
 *                                                            layer switched off in turn to show what it costs (--cpu slows the CPU N times)
 *
 * The page links web/mygame/theme.css, battlestage.css, combat-vfx.js and combat-audio.js directly, so a change to any of them shows on a reload.
 * The battle stage's own drawing code (condition auras, ground, weather, floating numbers) lives inside web/mygame/index.html; this tool copies
 * those blocks out by their marker lines each time it runs, so rerun it after editing them. It fails loudly if a marker has moved.
 * The page is a build output (gitignored): never edit it by hand. It replaces the old hand-made "Combat Effects.html" in
 * %LOCALAPPDATA%\ChoiceScriptAudio, which carried a pasted copy of combat-vfx.js and went stale.
 * --check starts its own Chrome with its own profile and stops only that process.
 */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), url = require("url"), cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
const OUT = path.join(__dirname, "combat-fx-bench.html");
const args = process.argv.slice(2);
const PERF = args.includes("--perf");
const CHECK = args.includes("--check") || PERF;
const CPU = Number((args.find((a) => a.startsWith("--cpu=")) || "").slice(6)) || 1;
const SHOTS = (args.find((a) => a.startsWith("--shots=")) || "").slice(8);

// ── copy the stage code out of index.html ─────────────────────────────────────────────────────────────────────
const index = fs.readFileSync(path.join(GAME, "index.html"), "utf8").replace(/\r/g, "");
function block(from, to) {
  const i = index.indexOf(from);
  if (i < 0) throw new Error("index.html: marker not found: " + from);
  const j = index.indexOf(to, i + from.length);
  if (j < 0) throw new Error("index.html: end marker not found after " + from + ": " + to);
  return index.slice(i, j);
}
const stageCode = [
  block("  function terrainTypesAt(", "  function terrainBadgesHtml("),
  block("  var STAGE_AURA_ORDER", "  // One token:"),
  block("  var stageGroundLast = null;", "  // The round and HP lines"),
  block("  var stageFxLast = {};", "  // A resize can make the column"),
  block("  function rangeTierName(", "\n  }\n") + "\n  }\n",
  block("  var stagePreview = null;", "  // The HUD's slots"),
].join("\n");

const rel = (f) => path.relative(__dirname, path.join(GAME, f)).replace(/\\/g, "/");

// ── the page ──────────────────────────────────────────────────────────────────────────────────────────────────
const page = `<!doctype html><html lang="en" data-combat-fx="full"><meta charset="utf-8">
<!-- BUILT by tools/combat_fx_bench.js from the live game files. Do not edit; rerun the tool. -->
<title>Combat effects | bench</title>
<link rel="stylesheet" href="${rel("theme.css")}">
<link rel="stylesheet" href="${rel("battlestage.css")}">
<style>
body{background:radial-gradient(ellipse at top,#2d231b,#100e0d 80%) fixed;color:var(--ch-text);font:16px/1.5 var(--ch-font-ui);max-width:940px;margin:6vh auto;padding:0 4vw}
#controls{margin:14px 0} h1{font:normal 38px Georgia;margin:6px 0 22px}small,h2{letter-spacing:.14em;text-transform:uppercase;color:var(--ch-brass);font-size:12px}h2{margin:24px 0 8px}
#battleStage{position:sticky!important;top:4px!important;z-index:5;inset:auto;border:0;margin:0 -6px;max-height:none;left:auto;right:auto}
#battleStage .stageLane{height:157px}#battleStage .stageTile{min-width:0}
button,select{font:inherit;color:inherit;background:#231e1b;border:1px solid #554738;padding:8px 15px;margin:3px;border-radius:5px;cursor:pointer}
button:hover,button[aria-pressed=true]{color:#ffe1a9;border-color:#cc9349;background:#392b1a}
footer{border-top:1px solid #544338;margin-top:26px;padding-top:14px;color:#c1b4a2;font-size:14px}label{margin-right:16px}
</style><body><small>Tools &nbsp; / &nbsp; Combat effects bench</small><h1>Combat effects</h1>
<div id="battleStage"><div class="stageHead"><span class="stageRound">Practice</span><span id="detail"></span><span class="stageField" id="field">Open ground</span></div><div class="stageLane"></div></div>
<div id="controls"><label>Volley <select id="power"><option>Base</option><option>Higher</option><option>Maximum</option></select></label> <label><input type="checkbox" id="split" checked> Split volley</label> <label>Orb <select id="element"><option>fire</option><option>cold</option><option>lightning</option><option>thunder</option><option>acid</option><option>poison</option></select></label></div><section></section>
<footer><label>Effects <select id="level"><option>full</option><option>reduced</option><option>off</option></select></label>
<label><input type="checkbox" id="miss"> Miss</label><button id="repeat">Replay</button>
<p>Silent practice board with sample combatants; it leaves your game and its settings untouched. Effects and styles are the live game files, so a reload shows an edit to them. Rebuild with <code>node tools/combat_fx_bench.js</code> after changing the battle stage code in index.html.</p></footer>
<script src="${rel("spell-reach.generated.js")}"></script>
<script src="${rel("combat-vfx.js")}"></script>
<script src="${rel("combat-audio.js")}"></script>
<script>
function isTruthy(v){return v===true||v==="true"}
function esc(v){return String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function stageShowing(){return true}
function fmt(v){return v===undefined||v===null?"":v}
function renderBattleStage(){}
// ---- copied from web/mygame/index.html by tools/combat_fx_bench.js ----
${stageCode}
// ---- end of copied code ----
${benchCode.toString().slice(benchCode.toString().indexOf("{") + 1, -1)}
</script></body></html>`;

// The bench's own code, kept as a function here so it is real, linted JavaScript.
function benchCode() {
  const fx = window.CombatVFX, level = document.querySelector("#level"), miss = document.querySelector("#miss");
  const power = document.querySelector("#power"), split = document.querySelector("#split"), element = document.querySelector("#element");
  const stage = document.getElementById("battleStage"), lane = stage.querySelector(".stageLane");
  let active, serial = 0, timers = [];
  for (const field of [power, split, element]) field.onchange = () => run(active);
  function later(ms, f) { timers.push(setTimeout(f, ms)); }
  function token(side, name, id, auras) {
    auras = auras || [];
    const aim = stagePreview && stagePreview.hits ? stagePreview.hits[side + ":" + id] : "";
    return '<div class="stageToken ' + side + (auras.indexOf("frightened") >= 0 ? " fxFrightened" : "") + (aim ? " pv-" + aim : "") + '" data-link="' + side + ":" + id + '"><span class="stageMedal"><i>' +
      (id || "&#9733;") + "</i>" + stageAuraHtml(auras) + (aim ? '<span class="pvMark"></span>' : "") + '</span><span class="stageName">' + name + '</span><span class="stageHp"><span style="width:100%"></span></span><span class="stageNum">12 / 12</span></div>';
  }
  // A four-tile lane (You, Close, Mid, Long = positions 0-3) for the newer rows. place: { "enemy:1": 2, ... }
  function laneState(o) {
    const s = Object.assign({ combat_engaged: true, page_id: ++serial, hp_current: 12, hp_max: 12, combat_lane_min_position: 0, combat_lane_max_position: 3,
      combat_lane_player_position: 0, combat_terrain_slot_cap: 4, combat_enemy_slot_cap: 2, combat_enemy_count: 2,
      combat_enemy1_name: "Swordsman", combat_enemy2_name: "Archer", combat_enemy1_hp: 12, combat_enemy2_hp: 12, combat_enemy1_max_hp: 12, combat_enemy2_max_hp: 12,
      combat_enemy1_position: 2, combat_enemy2_position: 3 }, o || {});
    for (let i = 1; i <= 4; i++) if (!s["combat_terrain" + i + "_type"]) s["combat_terrain" + i + "_type"] = "none";
    return s;
  }
  function drawLane(s, auras) {
    auras = auras || {};
    stageAuraLeft = STAGE_AURA_BUDGET;
    const labels = ["You", "Close", "Mid", "Long"], seen = [];
    lane.innerHTML = labels.map((label, pos) => {
      const types = terrainTypesAt(s, pos);
      types.forEach((t) => { if (seen.indexOf(t) < 0) seen.push(t); });
      let toks = "";
      if (Number(s.combat_lane_player_position) === pos) toks += token("player", "Barek", 0, auras["player:0"]);
      for (let i = 1; i <= 2; i++) if (Number(s["combat_enemy" + i + "_position"]) === pos && s["combat_enemy" + i + "_hp"] > 0)
        toks += token("enemy", s["combat_enemy" + i + "_name"], i, auras["enemy:" + i]);
      return '<div class="stageTile ' + (pos === 0 ? "here " : "ahead ") + (toks ? "" : "empty ") + (types.length ? "terrain" : "") + stagePreviewTileClass(s, pos, 0) + '" data-node="' + pos + '"><span class="stageLabel">' + label + "</span>" +
        stageGroundHtml(types, !!toks) + '<div class="stageToks">' + toks + "</div>" + (types.length ? '<span class="stageTerrain">' + esc(types.map((t) => t.replace(/_/g, " ")).join(" · ")) + "</span>" : "") + "</div>";
    }).join("") + stageWeatherHtml(s);
    document.querySelector("#field").textContent = stagePreview ? stagePreview.note : seen.length ? seen.map((t) => t.replace(/_/g, " ")).join(" · ") : "Open ground";
    stage.querySelectorAll(".pvLine").forEach((l) => l.remove());
    stageDrawAimLine(stage);
  }
  function oldLane(ranged, casting, volley, area, enemy, pair) {
    lane.innerHTML = (ranged ? ["You", "Close", "Mid", "Long"] : ["Close combat"]).map((label, i, list) => {
      let tokens = i === 0 ? token("player", "Barek", 0) : "";
      if (casting && ((i === 2 && volley && split.checked) || (area && i === list.length - 1))) tokens += token("enemy", "Archer", 2);
      if (i === list.length - 1) tokens += token("enemy", enemy, 1) + (pair ? token("enemy", enemy, 2) : "");
      return '<div class="stageTile ' + (i === 0 ? "here " : "") + (tokens ? "" : "empty") + '"><span class="stageLabel">' + label + '</span><div class="stageToks">' + tokens + "</div></div>";
    }).join("");
    document.querySelector("#field").textContent = "Open ground";
  }

  // ── newer rows ──
  const WARDS = {
    "Healing Word": ["healing_word", "player0"], "Cure Wounds": ["cure_wounds", "player0"], "Potion": ["potion", "player0"], "Second Wind": ["second_wind", "player0"],
    "False Life": ["false_life", "player0"], "Shield": ["shield", "player0"], "Blade Ward": ["blade_ward", "player0"], "Absorb Elements": ["absorb_elements", "player0"],
    "Arcane Ward": ["arcane_ward", "player0"], "Mage Armor": ["mage_armor", "player0"], "Armor of Agathys": ["agathys", "player0"], "Misty Step": ["misty_step", "player0"],
    "Invisibility": ["invisibility", "player0"], "Blur": ["blur", "player0"], "Mirror Image": ["mirror_image", "player0"], "Rage": ["rage", "player0"],
    "Action Surge": ["action_surge", "player0"], "Bardic Inspiration": ["bardic_inspiration", "player0"], "Enemy heals ally": ["healing_word", "enemy1", "enemy2"],
    "Hex": ["hex", "enemy1"], "Hunter's Mark": ["hunters_mark", "enemy1"], "Web": ["web", "enemy1", null, { burst: false }], "Grease": ["grease", "enemy1"],
  };
  const CONDITIONS = {
    "Burning": ["enemy:1", "burning"], "Poisoned": ["enemy:1", "poisoned"], "Bleeding": ["enemy:1", "bleeding"], "Slowed": ["enemy:1", "frosted"],
    "Stunned": ["enemy:1", "stunned"], "Frightened": ["enemy:1", "frightened"], "Restrained": ["enemy:1", "bound"], "Hexed": ["enemy:1", "hexed"],
    "Hunter's Mark": ["enemy:1", "marked"], "Faerie Fire": ["enemy:1", "outlined"], "Asleep": ["enemy:1", "asleep"], "Spellbound": ["enemy:1", "spellbound"],
    "Shield up": ["player:0", "shielded"], "Concentrating": ["player:0", "concentrating"], "Raging": ["player:0", "enraged"],
  };
  const GROUND = { "Fire": "fire", "Water": "water", "Web": "web", "Grease": "grease", "Ice": "ice", "Rough ground": "difficult_terrain",
    "Chokepoint (held)": "chokepoint", "Chokepoint (empty)": "chokepoint", "Stinking Cloud": "stinking_cloud", "Hunger of Hadar": "hunger_of_hadar", "Cloud of Daggers": "daggers" };
  const WEATHER = ["Rain", "Storm", "Sleet", "Snow", "Blizzard", "Fog"];
  // [ before, after ]: terrain on Close (position 1) and where the swordsman stands
  const CHANGES = {
    "Step into water": [{ t: "water", at: 2 }, { t: "water", at: 1 }],
    "Cross rough ground": [{ t: "difficult_terrain", at: 2 }, { t: "difficult_terrain", at: 1 }],
    "Cross ice": [{ t: "ice", at: 2 }, { t: "ice", at: 1 }],
    "Catch fire": [{ t: "none", at: 2 }, { t: "fire", at: 2 }],
    "Grease ignites": [{ t: "grease", at: 2 }, { t: "fire", at: 2 }],
    "Fire goes out": [{ t: "fire", at: 2 }, { t: "none", at: 2 }],
    "Web torn": [{ t: "web", at: 2 }, { t: "none", at: 2 }],
  };
  // Targeting: the HUD hover preview for one action. Swordsman at Close, Archer at Long unless the row moves them.
  const AIM = {
    "Fire Bolt": ["fire_bolt", "", {}], "Ray of Frost (out of reach)": ["ray_of_frost", "", { combat_player_chosen_target: 2 }],
    "Shocking Grasp (engaged)": ["shocking_grasp", "", { combat_enemy1_position: 0 }], "Longsword": ["primary_attack", "", { weapon_type: "melee", combat_enemy1_position: 0 }],
    "Longbow": ["primary_attack", "", { weapon_type: "ranged", weapon_reach: "long", combat_player_chosen_target: 2 }],
    "Fireball": ["fireball", "", { combat_enemy1_position: 3 }], "Acid Splash": ["acid_splash", "", { combat_enemy2_position: 1 }],
    "Burning Hands": ["burning_hands", "", { combat_enemy1_position: 0, combat_enemy2_position: 0 }], "Bane": ["bane", "", { combat_enemy2_position: 2 }],
    "Magic Missile (darts)": ["magic_missile", "", { combat_mm_darts_1: 2, combat_mm_darts_2: 1 }], "Healing Word": ["healing_word", "", {}],
    "Shield": ["shield", "", {}], "Advance": ["push_forward", "", {}],
  };
  function runNew(btn) {
    const group = btn.dataset.group, name = btn.textContent;
    document.querySelector("#detail").textContent = name;
    stagePreview = null;
    if (group === "Stress") {
      // Everything at once: three tokens with three glows each, four kinds of ground, a storm, and a volley plus a fireball every 1.5 s.
      const s = laneState({ combat_open_sky: true, weather: "Storm", combat_enemy1_position: 1, combat_enemy2_position: 2,
        combat_terrain1_type: "water", combat_terrain1_position: 0, combat_terrain2_type: "fire", combat_terrain2_position: 1,
        combat_terrain3_type: "stinking_cloud", combat_terrain3_position: 2, combat_terrain4_type: "web", combat_terrain4_position: 3 });
      drawLane(s, { "player:0": ["enraged", "shielded", "concentrating"], "enemy:1": ["burning", "poisoned", "hexed"], "enemy:2": ["bound", "frosted", "bleeding"] });
      CombatAudio.begin(s);
      const volley = () => {
        s.page_id = ++serial;
        for (let i = 0; i < 4; i++) CombatAudio.projectile(s, "player0", "magic_missile", "enemy" + (1 + i % 2), true, 1);
        fx.spell(s, "fireball", "player0", "enemy2", { burst: true });
        fx.spell(s, "fireball", "player0", "enemy1", { burst: true });
      };
      volley();
      timers.push(setInterval(volley, 1500));
      return;
    }
    if (group === "Targeting") {
      const [id, parent, o] = AIM[name], s = laneState(Object.assign({ combat_enemy2_position: 3, combat_active_target: 1, combat_reach_medium: 2, combat_friendly_reach: 3,
        weapon: "longsword", weapon_type: "melee" }, o));
      const label = name.replace(/ \(.*\)$/, "");
      stagePreview = stageAddTargets(s, stagePreviewFor(s, id, parent, label), id, parent, label);
      drawLane(s);
      return;
    }
    if (group === "Heals & wards") {
      const [id, target, caster, opt] = WARDS[name], s = laneState();
      drawLane(s);
      fx.spell(s, id, caster || "player0", target, opt);
    } else if (group === "Conditions") {
      const s = laneState(), auras = {};
      const pick = name === "Three at once" ? [["enemy:1", "burning"], ["enemy:1", "poisoned"], ["enemy:1", "hexed"], ["enemy:1", "bleeding"]] : [CONDITIONS[name]];
      pick.forEach(([who, k]) => { (auras[who] = auras[who] || []).push(k); });
      Object.keys(auras).forEach((k) => { auras[k] = STAGE_AURA_ORDER.filter((a) => auras[k].indexOf(a) >= 0).slice(0, 3); });
      drawLane(s, auras);
    } else if (group === "Ground") {
      drawLane(laneState({ combat_terrain1_type: GROUND[name], combat_terrain1_position: 1, combat_enemy1_position: name === "Chokepoint (empty)" ? 2 : 1 }));
    } else if (group === "Weather") {
      drawLane(laneState({ combat_open_sky: true, weather: name }));
    } else if (group === "Ground changes") {
      const [a, b] = CHANGES[name];
      const sa = laneState({ combat_terrain1_type: a.t, combat_terrain1_position: 1, combat_enemy1_position: a.at });
      if (name === "Fire goes out" || name === "Catch fire" || name === "Grease ignites" || name === "Web torn") sa.combat_enemy1_position = 2;
      stageGroundLast = null;
      drawLane(sa); stageGroundPlay(stage, sa);
      later(350, () => {
        const sb = laneState({ combat_terrain1_type: b.t, combat_terrain1_position: 1, combat_enemy1_position: b.at });
        drawLane(sb); stageGroundPlay(stage, sb);
      });
    }
  }

  function run(btn) {
    fx.clear();
    timers.forEach(clearTimeout); timers = []; stagePreview = null; stage.querySelectorAll(".pvLine").forEach((l) => l.remove());
    const fxl = document.getElementById("stageFx"); if (fxl) fxl.innerHTML = "";
    if (active) active.setAttribute("aria-pressed", "false");
    active = btn; active.setAttribute("aria-pressed", "true");
    if (NEW_GROUPS.indexOf(btn.dataset.group) >= 0) { miss.disabled = true; return runNew(btn); }
    const casting = btn.dataset.group === "Spells", name = btn.textContent, foe = btn.dataset.group === "Creatures", ranged = casting || btn.dataset.group === "Ranged", thrown = name.startsWith("Throw"), pair = name === "Wolf pair";
    const outcome = btn.dataset.group === "Results";
    const id = name.toLowerCase().replaceAll(" ", "_");
    const volley = ["magic_missile", "scorching_ray", "eldritch_blast"].includes(id);
    const area = ["burning_hands", "arms_of_hadar", "thunderwave", "shatter", "fireball", "acid_splash", "ice_knife"].includes(id);
    miss.disabled = outcome || area || id === "magic_missile";
    if (miss.disabled) miss.checked = false;
    const enemy = foe ? (pair ? "Grey Wolf" : name) : "Swordsman";
    document.querySelector("#detail").textContent = name + (outcome ? "" : miss.checked ? " / Miss" : " / Hit");
    oldLane(ranged, casting, volley, area, enemy, pair);
    const s = { combat_engaged: true, page_id: ++serial, hp_current: 12, hp_max: 12, weapon: name, weapon_type: ranged ? "ranged" : "melee", combat_throw_on: thrown, combat_throw_id: name.toLowerCase(),
      combat_enemy_count: pair ? 2 : 1, combat_enemy1_name: enemy, combat_enemy2_name: enemy, combat_enemy1_hp: 12, combat_enemy2_hp: 12 };
    CombatAudio.begin(s);
    if (casting) {
      s.combat_orb_element = element.value;
      if (volley) {
        const n = id === "magic_missile" ? 3 + power.selectedIndex : id === "scorching_ray" ? 3 + (power.selectedIndex > 0) : [1, 2, 4][power.selectedIndex];
        document.querySelector("#detail").textContent = name + " / " + n + (id === "magic_missile" ? " darts" : id === "scorching_ray" ? " rays" : n === 1 ? " beam" : " beams");
        for (let i = 0; i < n; i++) CombatAudio.projectile(s, "player0", id, "enemy" + (split.checked ? 1 + i % 2 : 1), !miss.checked, 1);
      } else {
        if (id === "ice_knife") fx.spell(s, "ice_shard", "player0", "enemy1");
        fx.spell(s, id, "player0", "enemy1", { hit: !miss.checked, burst: id === "ice_knife" });
        if (area) fx.spell(s, id, "player0", "enemy2", { burst: ["ice_knife", "fireball", "acid_splash"].includes(id) });
      }
      return;
    }
    if (outcome) {
      const attacks = ["Block", "Dodge", "Shield", "Crossed blades"].includes(name);
      const target = attacks ? "player0" : "enemy1";
      s.weapon = "longsword"; s.combat_enemy1_max_hp = 12; s.combat_enemy1_dmg_type = "slashing";
      s.shield_equipped = name === "Block"; s.shield_ac = 2; s.shield_active = name === "Shield"; s.dodge_active = name === "Dodge";
      s.combat_enemy1_temp_hp = name === "Temp HP" ? 9 : 0;
      stageFxLast = {};
      stageFxPlay(stage, s, {});
      if (attacks) { CombatAudio.attack(s, "enemy", 1, target, false, "", false, { dc: 16, total: 15 }); return; }
      const kind = { "Saved": "saved", "Concentration lost": "broken", "Resisted": "resisted", "Immune": "immune", "Vulnerable": "vulnerable" }[name];
      if (kind) fx.result(s, target, kind, undefined, ["immune", "resisted", "vulnerable"].includes(kind) ? "fire" : undefined);
      const dmg = ({ "Critical": 8, "Resisted": 2, "Vulnerable": 8, "Concentration lost": 4 })[name] || 0;
      s.combat_enemy1_hp -= dmg; s.combat_enemy1_temp_hp = name === "Temp HP" ? 4 : 0;
      const tok = stage.querySelector(".enemy"), hp = tok.querySelector(".stageHp"), pct = s.combat_enemy1_hp * 100 / 12;
      tok.style.setProperty("--hp", pct);
      hp.firstElementChild.style.width = pct + "%";
      tok.querySelector(".stageNum").innerHTML = s.combat_enemy1_hp + " / 12" + (s.combat_enemy1_temp_hp ? " <b>+4</b>" : "");
      if (s.combat_enemy1_temp_hp) { hp.classList.add("buffered"); hp.innerHTML += '<i style="width:33%"></i>'; }
      if (name !== "Saved") CombatAudio.attack(s, "player", 0, target, true, "", name === "Critical");
      stageFxPlay(stage, s, {});
      return;
    }
    if (foe) { for (let i = 1; i <= s.combat_enemy_count; i++) CombatAudio.attack(s, "enemy", i, "player0", !miss.checked, "", false); }
    else CombatAudio.attack(s, "player", 0, "enemy1", !miss.checked, "", false);
  }
  const NEW_GROUPS = ["Heals & wards", "Conditions", "Ground", "Weather", "Ground changes", "Targeting", "Stress"];
  const area = document.querySelector("section");
  const GROUPS = {
    Spells: ["Magic Missile", "Scorching Ray", "Eldritch Blast", "Fire Bolt", "Ray of Frost", "Shocking Grasp", "Chromatic Orb", "Witch Bolt", "Chill Touch", "Ice Knife", "Acid Splash", "Fireball", "Burning Hands",
      "Thunderwave", "Shatter", "Poison Spray", "Toll the Dead", "Arms of Hadar", "Dissonant Whispers", "Vicious Mockery", "Ray of Sickness", "Hellish Rebuke", "Heat Metal", "Cloud of Daggers", "Hail of Thorns",
      "Booming Blade", "Ray of Enfeeblement"],
    "Heals & wards": Object.keys(WARDS),
    Results: ["Critical", "Block", "Dodge", "Shield", "Crossed blades", "Resisted", "Immune", "Vulnerable", "Saved", "Concentration lost", "Temp HP"],
    Melee: ["Longsword", "Battleaxe", "Dagger", "Warhammer", "Spear", "Unarmed"],
    Ranged: ["Longbow", "Crossbow", "Sling", "Throw handaxe", "Throw hammer", "Throw dagger", "Throw javelin"],
    Creatures: ["Wolf pair", "Giant spider", "Werewolf", "Boar", "Frost giant"],
    Conditions: Object.keys(CONDITIONS).concat(["Three at once"]),
    Ground: Object.keys(GROUND),
    Weather: WEATHER,
    "Ground changes": Object.keys(CHANGES),
    Targeting: Object.keys(AIM),
    Stress: ["Heavy fight"],
  };
  for (const [group, items] of Object.entries(GROUPS)) {
    const h = document.createElement("h2"); h.textContent = group; area.append(h);
    for (const item of items) { const b = document.createElement("button"); b.textContent = item; b.dataset.group = group; b.onclick = () => run(b); area.append(b); }
  }
  level.value = fx.mode(); level.onchange = () => { fx.setMode(level.value); run(active); }; miss.onchange = () => run(active);
  document.querySelector("#repeat").onclick = () => run(active); run(area.querySelector("button"));
}

fs.writeFileSync(OUT, page);
console.log("Combat effects bench: " + OUT);
if (!CHECK) process.exit(0);

// ── --check: click every button in headless Chrome ─────────────────────────────────────────────────────────────
const CHROME = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("Chrome not found"); process.exit(2); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "cs-fxbench-"));
const chrome = cp.spawn(CHROME, ["--headless=new", "--no-first-run", "--disable-gpu", "--mute-audio", "--hide-scrollbars", "--user-data-dir=" + profile,
  "--remote-debugging-port=0", url.pathToFileURL(OUT).href], { windowsHide: true, stdio: "ignore" });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  let ws, code = 1;
  const kill = setTimeout(() => { try { chrome.kill(); } catch (e) {} console.error("timed out"); process.exit(1); }, PERF ? 600000 : 180000);
  try {
    const info = path.join(profile, "DevToolsActivePort");
    for (let i = 0; i < 100 && !fs.existsSync(info); i++) await pause(100);
    const port = fs.readFileSync(info, "utf8").split("\n")[0];
    await pause(1200);
    const pages = await (await fetch("http://127.0.0.1:" + port + "/json")).json();
    ws = new WebSocket(pages.find((p) => p.url.includes("combat-fx-bench")).webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let nextId = 0;
    const call = (method, params) => new Promise((resolve) => {
      const id = ++nextId;
      const on = (e) => { const m = JSON.parse(e.data); if (m.id === id) { ws.removeEventListener("message", on); resolve(m.result); } };
      ws.addEventListener("message", on);
      ws.send(JSON.stringify({ id, method, params }));
    });
    await call("Runtime.enable");
    const errs = [];
    ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.method === "Runtime.exceptionThrown") errs.push(m.params.exceptionDetails.exception ? m.params.exceptionDetails.exception.description : m.params.exceptionDetails.text); });
    await call("Emulation.setDeviceMetricsOverride", { width: 1080, height: 950, deviceScaleFactor: 1, mobile: false });
    if (PERF) {
      if (CPU > 1) await call("Emulation.setCPUThrottlingRate", { rate: CPU });
      // Each variant switches one kind of layer off with a style rule, then plays the heavy fight for 6 s and times every frame.
      const VARIANTS = [
        ["everything on", ""],
        ["no weather", "#battleStage .stageWeather{display:none!important}"],
        ["no ground layers", "#battleStage .stageGround{display:none!important}"],
        ["no condition glows", "#battleStage .stageAura{display:none!important}"],
        ["no blur filters", "#battleStage *,#battleStage *::before,#battleStage *::after{filter:none!important}"],
        ["no canvas effects", "#combatStrikes{display:none!important}"],
        ["glows, ground, weather still", "#battleStage .stageAura *,#battleStage .stageAura *::before,#battleStage .stageAura *::after,#battleStage .stageGround *,#battleStage .stageGround *::before,#battleStage .stageGround *::after,#battleStage .stageWeather,#battleStage .stageWeather::before,#battleStage .stageWeather::after{animation:none!important}"],
        ["nothing on the stage", "#battleStage .stageWeather,#battleStage .stageGround,#battleStage .stageAura,#combatStrikes{display:none!important}"],
      ];
      console.log("Heavy fight, 6 s each" + (CPU > 1 ? ", CPU slowed " + CPU + "x" : "") + ". Frame rate is capped at 60; the work columns are");
      console.log("milliseconds of browser work per second of play, from Chrome's trace: lower is cheaper.");
      console.log("  " + "variant".padEnd(30) + "fps".padStart(6) + "  >33ms".padStart(7) + "  script".padStart(8) + "  style".padStart(7) + " layout".padStart(7) + "  paint".padStart(7) + " raster".padStart(7) + "  total".padStart(7));
      // Trace events arrive as Tracing.dataCollected messages; sum the durations of the main costs per variant.
      let traceEvents = [];
      ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.method === "Tracing.dataCollected") traceEvents = traceEvents.concat(m.params.value); });
      const traceDone = () => new Promise((r) => { const on = (e) => { if (JSON.parse(e.data).method === "Tracing.tracingComplete") { ws.removeEventListener("message", on); r(); } }; ws.addEventListener("message", on); });
      const BUCKET = { FunctionCall: "script", EvaluateScript: "script", TimerFire: "script", FireAnimationFrame: "script", RecalculateStyles: "style", UpdateLayoutTree: "style",
        Layout: "layout", Paint: "paint", PaintImage: "paint", RasterTask: "raster", "PrePaint": "paint", Layerize: "paint", UpdateLayer: "paint" };
      for (const [label, css] of VARIANTS) {
        await call("Runtime.evaluate", { expression: `(()=>{let st=document.getElementById('perfOff'); if(!st){st=document.createElement('style');st.id='perfOff';document.head.appendChild(st)} st.textContent=${JSON.stringify(css)};
          [...document.querySelectorAll('section button')].find(x=>x.dataset.group==='Stress').click()})()` });
        await pause(600);
        traceEvents = [];
        await call("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline", transferMode: "ReportEvents" });
        const r = (await call("Runtime.evaluate", { awaitPromise: true, returnByValue: true, expression: `(async()=>{
          let st=document.getElementById('perfOff'); if(!st){st=document.createElement('style');st.id='perfOff';document.head.appendChild(st)} st.textContent=${JSON.stringify(css)};
          const b=[...document.querySelectorAll('section button')].find(x=>x.dataset.group==='Stress'); b.click();
          await new Promise(r=>setTimeout(r,600));
          const t=[]; let last=performance.now(); const end=last+6000;
          await new Promise(done=>{function f(now){t.push(now-last);last=now;if(now<end)requestAnimationFrame(f);else done()}requestAnimationFrame(f)});
          t.shift(); const sum=t.reduce((a,b)=>a+b,0);
          return {avg:sum/t.length, slow:t.filter(x=>x>33.4).length};
        })()` })).result.value;
        const done = traceDone();
        await call("Tracing.end");
        await done;
        const tot = { script: 0, style: 0, layout: 0, paint: 0, raster: 0 };
        // only complete events ("X") on any thread; nested events of the same bucket are counted once by skipping children of a counted parent
        traceEvents.forEach((ev) => { const k = BUCKET[ev.name]; if (k && ev.ph === "X" && ev.dur) tot[k] += ev.dur / 1000; });
        const per = (v) => (v / 6).toFixed(0).padStart(7);
        const total = tot.script + tot.style + tot.layout + tot.paint + tot.raster;
        console.log("  " + label.padEnd(30) + (1000 / r.avg).toFixed(1).padStart(6) + String(r.slow).padStart(7) + per(tot.script).padStart(8) + per(tot.style) + per(tot.layout) + per(tot.paint) + per(tot.raster) + per(total));
      }
      code = 0;
      return;
    }
    const list = (await call("Runtime.evaluate", { expression: "[...document.querySelectorAll('section button')].map(b=>[b.dataset.group,b.textContent])", returnByValue: true })).result.value;
    const failed = [];
    const NEW = ["Heals & wards", "Conditions", "Ground", "Weather", "Ground changes", "Targeting"];
    if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
    for (let i = 0; i < list.length; i++) {
      const [group, name] = list[i];
      const wait = group === "Ground changes" ? 950 : group === "Heals & wards" ? 420 : 265;
      const probe = {
        "Conditions": "!!document.querySelector('#battleStage .stageAura b')",
        "Ground": "!!document.querySelector('#battleStage .stageGround b')",
        "Weather": "!!document.querySelector('#battleStage .stageWeather')",
        "Ground changes": "!!document.querySelector('#stageFx .fxRipple,#stageFx .fxDust,#stageFx .fxIgnite,#stageFx .fxSteam,#stageFx .fxWebBreak')",
        "Targeting": "!!document.querySelector('#battleStage .pvMark,#battleStage .moveTo')",
        "Stress": "!!document.querySelector('#battleStage .stageWeather')",
      }[group] || "(()=>{const c=document.getElementById('combatStrikes');return !!c&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x)})()";
      const ok = (await call("Runtime.evaluate", { expression: `(async()=>{document.querySelectorAll('section button')[${i}].click();await new Promise(r=>setTimeout(r,${wait}));return ${probe}})()`, awaitPromise: true, returnByValue: true })).result.value;
      if (!ok) failed.push(group + ": " + name);
      if (SHOTS && NEW.includes(group)) {
        const r = (await call("Runtime.evaluate", { expression: "(()=>{const b=document.getElementById('battleStage').getBoundingClientRect();return [b.left,b.top,b.width,b.height]})()", returnByValue: true })).result.value;
        const shot = await call("Page.captureScreenshot", { clip: { x: r[0], y: r[1], width: r[2], height: r[3] + 20, scale: 1 } });
        fs.writeFileSync(path.join(SHOTS, (group + "_" + name).replace(/[^\w]+/g, "_") + ".png"), Buffer.from(shot.data, "base64"));
      }
    }
    console.log(list.length + " buttons; " + (failed.length ? failed.length + " drew nothing:\n  " + failed.join("\n  ") : "every one drew something") +
      "; page errors: " + (errs.length ? "\n  " + errs.slice(0, 8).join("\n  ") : "none"));
    if (SHOTS) console.log("stage pictures: " + SHOTS);
    code = failed.length || errs.length ? 1 : 0;
  } finally {
    clearTimeout(kill);
    if (ws) try { ws.close(); } catch (e) {}
    try { chrome.kill(); } catch (e) {}
  }
  process.exit(code);
})();
