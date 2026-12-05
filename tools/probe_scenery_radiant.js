// probe_scenery_radiant.js -- headless-Chrome check of what backdrop key scenery.js actually paints for the
// radiant posting hub (rh_hub) and the Music for an Evening job (hall_perform), reusing probe_spellbook.js's
// CDP harness. Reads the DOM's live data-scene attribute (the key scenery.js just painted, scenery.js:495),
// which is ground truth -- unlike scripted_play.js, which never loads scenery.js at all.
// Run (after `node compile.js`): node tools/probe_scenery_radiant.js   (CHROME=... if Chrome is not in the usual place)
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, "..").split(path.sep).join("/");
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Ports come from the operating system (2026-12-05): a random port can still clash with a leftover Chrome, and the other probes
// load scripted_play.js, which fixes Math.random, so they all ask the system for a free port the same way (tools/probe_overworld_map.js).
const freePort = () => new Promise((resolve, reject) => {
  const s = require("net").createServer(); s.unref(); s.on("error", reject);
  s.listen(0, "127.0.0.1", () => { const port = s.address().port; s.close(() => resolve(port)); });
});

const BASE_STATS = {
  name: "Corin", campaign_day: 5, clock_hour: 18, clock_minute: 0, day_of_week: "Ironday",
  weather: "Clear", weather_severity: 0, weather_wet: false, weather_visibility: "clear",
  current_district: "middle_ward", mw_inn_seen: true, mw_inn_talk_house: true, mw_inn_talk_road: true,
  rj_perf_stage: "active", rj_perf_venue: 1, rj_perf_where: "middle_ward", rj_perf_until: 10,
  rh_from: "road"
};

async function main() {
  const PORT = await freePort();
  const profileDirName = "cs-scenery-" + Date.now();
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--remote-debugging-port=" + PORT, "--no-first-run", "--window-size=1500,1000",
    "--user-data-dir=" + path.join(os.tmpdir(), profileDirName), "file:///" + ROOT + "/play_game.html"], { stdio: "ignore" });
  let ws = null;
  try {
    let list = null;
    for (let i = 0; i < 60; i++) { await sleep(250); try { list = await (await fetch("http://127.0.0.1:" + PORT + "/json/list")).json(); if (list.some((t) => t.type === "page")) break; } catch (e) {} }
    const target = list && list.find((t) => t.type === "page");
    if (!target) throw new Error("no page");
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res2, rej) => { ws.onopen = res2; ws.onerror = rej; });
    let id = 0; const pending = new Map();
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
    const ev = (expression) => new Promise((res2, rej) => {
      const n = ++id;
      pending.set(n, (m) => (m.result && m.result.exceptionDetails) ? rej(new Error(JSON.stringify(m.result.exceptionDetails).slice(0, 800))) : res2(m.result.result.value));
      ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
    });
    for (let i = 0; i < 80; i++) { await sleep(300); try { if (await ev("!!(window.stats && window.Scene && window.nav)")) break; } catch (e) {} }
    await sleep(2000);

    async function land(sceneName, label, extra) {
      const stats = Object.assign({}, BASE_STATS, extra || {});
      await ev(`(function(){
        clearScreen(function(){
          var s = window.stats, set = ${JSON.stringify(stats)};
          Object.keys(set).forEach(function (k) { s[k] = set[k]; });
          var scene = new Scene(${JSON.stringify(sceneName)}, s, nav, {}); scene.targetLabel = { label: ${JSON.stringify(label)}, origin: "url", originLine: 0 }; scene.execute(); });
        return true; })()`);
      await sleep(2200);
      return ev(`(function(){
        var st = document.querySelectorAll('#scenery .sc-stage');
        for (var i=0;i<st.length;i++) if (st[i].classList.contains('on') && st[i].classList.contains('top')) return st[i].getAttribute('data-scene');
        return null;
      })()`);
    }
    function ambienceTargets() { return ev(`JSON.stringify(window.Ambience ? window.Ambience.targets() : null)`); }

    console.log("mw_inn_hall (Wagoner's Rest hall, baseline) ->", await land("port_valen/port_valen_middle_ward", "mw_inn_hall", {}));
    console.log("hall_perform rj_perf_arrive, walked_in=false (posting-hub path) ->", await land("port_valen/radiant/hall_perform", "rj_perf_arrive", { rj_perf_walked_in: false }));
    console.log("hall_perform rj_perf_arrive, walked_in=true (new in-venue shortcut) ->", await land("port_valen/radiant/hall_perform", "rj_perf_arrive", { rj_perf_walked_in: true }));
    console.log("radiant_hub rh_hub, from the Trunk Road ->", await land("port_valen/radiant/radiant_hub", "rh_hub", { rh_from: "road" }));
    console.log("radiant_hub rh_hub, from Patrician Avenue ->", await land("port_valen/radiant/radiant_hub", "rh_hub", { rh_from: "avenue", current_district: "upper_wharves" }));
    console.log("radiant_hub rh_hub, from the Harbor Quayside ->", await land("port_valen/radiant/radiant_hub", "rh_hub", { rh_from: "harbor", current_district: "harbor" }));
    console.log("ashrun_house ah_inn_stables ->", await land("timbermouth/ashrun_holt/ashrun_house", "ah_inn_stables", { current_district: "ashrun_holt", has_horse: false }));
    console.log("hall_perform rj_perf_arrive, rj_perf_venue AS A STRING '1' ->", await land("port_valen/radiant/hall_perform", "rj_perf_arrive", { rj_perf_walked_in: false, rj_perf_venue: "1" }));
    console.log("ashrun_holt baseline (caller, no settlement event) ->", await land("timbermouth/ashrun_holt/ashrun_holt", "ashrun_holt", { current_district: "ashrun_holt" }));
    console.log("caught_in_wedding wedding_run, nested under ashrun_holt ->", await land("settlement_events/caught_in_wedding", "wedding_run", {
      current_district: "ashrun_holt", se_settlement_id: 6, se_settlement_kind: "forest_village", se_wedding_style: "woodland",
      choice_subscene_stack: [{ name: "timbermouth/ashrun_holt/ashrun_holt" }, { name: "settlement_events" }]
    }));
    console.log("helping_your_elders elders_run, nested under ashrun_holt ->", await land("settlement_events/helping_your_elders", "elders_run", {
      current_district: "ashrun_holt", se_settlement_id: 6, se_settlement_kind: "forest_village",
      choice_subscene_stack: [{ name: "timbermouth/ashrun_holt/ashrun_holt" }, { name: "settlement_events" }]
    }));
    console.log("mw_inn_yard (Wagoner's Rest stable yard) ->", await land("port_valen/port_valen_middle_ward", "mw_inn_yard", { choice_subscene_stack: [] }));
    console.log("mw_smiths_forge, browsing (shop_open unset) ->", await land("port_valen/port_valen_middle_ward", "mw_smiths_forge", { choice_subscene_stack: [], mw_forge_seen: true }));
    console.log("mw_smiths_forge, trade panel open (shop_open=halda) ->", await land("port_valen/port_valen_middle_ward", "mw_smiths_forge", { choice_subscene_stack: [], mw_forge_seen: true, shop_open: "halda" }));
    console.log("slasher_rumor_baths (hot-room rumor, should keep the baths) ->", await land("port_valen/varren_quests/varren_errand", "slasher_rumor_baths", { choice_subscene_stack: [], shop_open: false, slasher_quest_stage: "active" }));
    console.log("slasher_rumor_keel (Cleaved Keel rumor, should keep the tavern) ->", await land("port_valen/varren_quests/varren_errand", "slasher_rumor_keel", { choice_subscene_stack: [], shop_open: false, slasher_quest_stage: "active" }));
    console.log("slasher_gate_warrant (Patrician inner gate) ->", await land("port_valen/varren_quests/varren_errand", "slasher_gate_warrant", { choice_subscene_stack: [], shop_open: false }));
    console.log("slasher_manor (Avenue of Estates approach) ->", await land("port_valen/varren_quests/varren_errand", "slasher_manor", { choice_subscene_stack: [], shop_open: false }));
    console.log("slasher_kenny (chapel cot, open) ->", await land("port_valen/varren_quests/varren_errand", "slasher_kenny", { choice_subscene_stack: [], shop_open: false }));
    console.log("slasher_kenny_closed (chapel cot, curtained at night) ->", await land("port_valen/varren_quests/varren_errand", "slasher_kenny_closed", { choice_subscene_stack: [], shop_open: false }));
    console.log("slasher_courier, mid-walk to upper_wharves ->", await land("port_valen/varren_quests/varren_errand", "slasher_courier", { choice_subscene_stack: [], shop_open: false, pv_re_origin: "middle_ward", pv_re_dest: "upper_wharves", slasher_quest_stage: "resolved", slasher_resolution: "arrested", slasher_manor_done: true }));
    console.log("slasher_courier, mid-walk to harbor ->", await land("port_valen/varren_quests/varren_errand", "slasher_courier", { choice_subscene_stack: [], shop_open: false, pv_re_origin: "middle_ward", pv_re_dest: "harbor", slasher_quest_stage: "resolved", slasher_resolution: "arrested", slasher_manor_done: true }));
    console.log("slasher_courier, mid-walk middle_ward<->dredge_end ->", await land("port_valen/varren_quests/varren_errand", "slasher_courier", { choice_subscene_stack: [], shop_open: false, pv_re_origin: "middle_ward", pv_re_dest: "dredge_end", slasher_quest_stage: "resolved", slasher_resolution: "arrested", slasher_manor_done: true }));
    console.log("slasher_post (militia post office) ->", await land("port_valen/varren_quests/varren_errand", "slasher_post", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_post_closed (barred door at night) ->", await land("port_valen/varren_quests/varren_errand", "slasher_post_closed", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_manor_wall (manor grounds) ->", await land("port_valen/varren_quests/varren_errand", "slasher_manor_wall", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_manor_study (manor study) ->", await land("port_valen/varren_quests/varren_errand", "slasher_manor_study", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_ulrich (fireside parlor) ->", await land("port_valen/varren_quests/varren_errand", "slasher_ulrich", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_chase_1 (post ablaze) ->", await land("port_valen/varren_quests/varren_errand", "slasher_chase_1", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_chase_2 (market lane chaos) ->", await land("port_valen/varren_quests/varren_errand", "slasher_chase_2", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
    console.log("slasher_chase_3 (drainage cut) ->", await land("port_valen/varren_quests/varren_errand", "slasher_chase_3", { choice_subscene_stack: [], shop_open: false }), await ambienceTargets());
  } finally {
    if (ws) try { ws.close(); } catch (e) {}
    try { chrome.kill(); } catch (e) {}
    try { require("child_process").spawnSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like '*" + profileDirName + "*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }"], { stdio: "ignore" }); } catch (e) {}
  }
}
main().catch((e) => { console.error("FAILED: " + e.message); process.exit(1); });
