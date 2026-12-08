// probe_overworld_map.js -- headless-Chrome screenshot of the overworld travel map, for looking at how the drawn map READS (2026-11-04).
//
// WHY: the map panel is the one piece of the game whose whole point is how it looks -- the parchment sheet, the ink the roads and
// names are drawn in, the marks for the kinds of place. No scene test can see any of that. This stands a character on a tile,
// opens the real page in the real game, and saves a picture of the map at a few zooms.
//
// Run:  node tools/probe_overworld_map.js [tile] [--out=<dir>] [--dev] [--inject=<file.json>] [--stats=<json>] [--quick] [--inventory [--storage=<tab>]] [--holdings[=<tab>]] [--scene=.. --label=..]        (CHROME=... if Chrome is not in the usual place)
//         --dev   the loose files, no compile.js first: the loop for drawing map art
//         without it, the built play_game.html, so `node compile.js` first
// It starts its own Chrome profile and stops only its own processes.
const { spawn } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, "..").split(path.sep).join("/");
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const play = require("./scripted_play.js").play;

const tile = (process.argv[2] && process.argv[2].indexOf("--") !== 0) ? process.argv[2] : "lg";
const outArg = process.argv.find((a) => a.indexOf("--out=") === 0);
// --dev reads the loose js and css straight from web/mygame/ instead of the built play_game.html, so the loop for ART is: edit the SVG, run gen_overworld_art.js, run
// this -- with no compile.js, which is the slow step. It has to go over http: opened as a file://, web/mygame/index.html asks the person to grant the folder first and
// never reaches the game, so --dev starts tools/serve_app.js on the repo and stops it again at the end. Use the built page for anything the build itself touches.
const dev = process.argv.includes("--dev");
// --stats=<json> (2026-12-04): extra starting stats for the character, e.g. --stats={"camp_tile":"cp","camp_day":4} to see a pitched camp on the map.
const statsArg = process.argv.find((a) => a.indexOf("--stats=") === 0);
const extraStats = statsArg ? JSON.parse(statsArg.slice(8)) : {};
// --inject=<file.json> (2026-12-03): {"nodes": {id: {...tile}}, "edges": [[a, b, miles, terrain], ...]} added to window.Overworld in the page only, before the map opens,
// to see proposed tiles in the real panel. Nothing is written to overworld-data.js.
// --quick (2026-12-08): one picture of the map as it opens, with no zoom tour; with it the probe prints what the player reads: the card's lines, the page's text
// and any horse notice (index.html showHorseToast). Use --stats={"ow_goal":"ab"} to have the card show another tile (the map picks the trip's goal on opening).
// --inventory: also opens the Inventory and pictures it, printing its text (the containers' refusals, a camp stash).
// --scene=<scene> --label=<label>: start the page there instead of the map (e.g. overworld/camp camp_hub, to see the camp stash in the Inventory). The map need not open then.
const quick = process.argv.includes("--quick");
const withInv = process.argv.includes("--inventory");
// --storage=<tab>: after Storage, also open the container sub-tab whose label starts with this (e.g. "Camp Stash")
// --holdings[=<tab label>]: also open the Holdings panel (holdingspanel.js), on that tab if given, print its text and the rail badge, and save holdings_<tile>.png
const holdArg = process.argv.find((x) => x === "--holdings" || x.startsWith("--holdings="));
const holdTab = holdArg && holdArg.indexOf("=") > 0 ? holdArg.slice(holdArg.indexOf("=") + 1) : "";
const storageTab = (process.argv.find((x) => x.startsWith("--storage=")) || "").slice(10);
const sceneArg = (process.argv.find((a) => a.indexOf("--scene=") === 0) || "").slice(8) || "overworld/overworld";
const labelArg = (process.argv.find((a) => a.indexOf("--label=") === 0) || "").slice(8) || "ow_here";
const injectArg = process.argv.find((a) => a.indexOf("--inject=") === 0);
const inject = injectArg ? JSON.parse(fs.readFileSync(injectArg.slice(9), "utf8")) : null;
// Ports come from the operating system (2026-12-05): scripted_play.js replaces Math.random with a fixed value when it loads, so "8300 + random" was always 8300 and
// "9800 + random" always 9800, and a run that clashed with a leftover server or Chrome on those ports failed the same way every time ("the map panel did not open").
const net = require("net");
const freePort = () => new Promise((resolve, reject) => {
  const s = net.createServer(); s.unref(); s.on("error", reject);
  s.listen(0, "127.0.0.1", () => { const port = s.address().port; s.close(() => resolve(port)); });
});
const OUT = outArg ? outArg.slice(6) : path.join(os.tmpdir(), "ow-map");

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const res = play({
    scene: sceneArg, label: labelArg, preset: "Scout Company Rogue",
    weather: "Clear", time: "Morning", day: "Ironday",
    stats: Object.assign({ name: "Corin", campaign_day: 4, ow_pos: tile }, extraStats), steps: []
  });
  if (res.error) { console.log("FAIL scripted_play: " + res.error); process.exit(1); }
  const stats = {};
  Object.keys(res.s).forEach((k) => {
    const v = res.s[k];
    if (v === null || typeof v === "object" || typeof v === "function") return;
    if (k === "scene" || k === "sceneName" || k === "choice_user_restored" || k.indexOf("choice_page_start") === 0) return;
    stats[k] = v;
  });

  var server = null, page = "file:///" + ROOT + "/play_game.html";
  if (dev) {
    const DEV_PORT = await freePort();
    server = spawn(process.execPath, [path.join(ROOT, "tools", "serve_app.js"), ROOT, String(DEV_PORT)], { stdio: "ignore" });
    page = "http://127.0.0.1:" + DEV_PORT + "/web/mygame/index.html";
    // wait until the server answers, not a fixed time
    let ok = false;
    for (let i = 0; i < 40 && !ok; i++) { await sleep(150); try { ok = (await fetch(page)).ok; } catch (e) {} }
    if (!ok) { try { process.kill(server.pid); } catch (e) {} throw new Error("the dev server on " + DEV_PORT + " did not answer"); }
    console.log("  dev: serving the folder on " + DEV_PORT + " (no compile.js in this loop)");
  }
  const PORT = await freePort();
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--remote-debugging-port=" + PORT,
    "--no-first-run", "--window-size=1500,1100", "--user-data-dir=" + path.join(os.tmpdir(), "cs-owmap-" + Date.now()),
    page], { stdio: "ignore" });
  let ws = null;
  try {
    let list = null;
    for (let i = 0; i < 60; i++) { await sleep(250); try { list = await (await fetch("http://127.0.0.1:" + PORT + "/json/list")).json(); if (list.some((t) => t.type === "page")) break; } catch (e) {} }
    const target = list && list.find((t) => t.type === "page");
    if (!target) throw new Error("no page");
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0; const pending = new Map();
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
    const ev = (expression) => new Promise((r, j) => {
      const n = ++id;
      pending.set(n, (m) => (m.result && m.result.exceptionDetails) ? j(new Error(JSON.stringify(m.result.exceptionDetails).slice(0, 600))) : r(m.result.result.value));
      ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
    });
    const cmd = (method, params) => new Promise((r, j) => {
      const n = ++id;
      pending.set(n, (m) => (m.error ? j(new Error(JSON.stringify(m.error))) : r(m.result)));
      ws.send(JSON.stringify({ id: n, method, params: params || {} }));
    });
    for (let i = 0; i < 80; i++) { await sleep(300); try { if (await ev("!!(window.stats && window.Scene && window.nav && document.getElementById('container1'))")) break; } catch (e) {} }
    await sleep(3500);

    if (inject) console.log("injected (page only): " + await ev("(function(){var o=window.Overworld, x=" + JSON.stringify(inject) + "; Object.keys(x.nodes||{}).forEach(function(k){o.nodes[k]=x.nodes[k];}); (x.edges||[]).forEach(function(e){o.edges.push(e);}); return Object.keys(x.nodes||{}).join(', ');})()"));
    // Stats are set inside the clearScreen callback: something resets them before it (the same dance as probe_spellbook.js).
    await ev(`(function(){
      clearScreen(function(){
        var s = window.stats, set = ${JSON.stringify(stats)};
        Object.keys(set).forEach(function (k) { s[k] = set[k]; });
        var scene = new Scene(${JSON.stringify(sceneArg)}, s, nav, {});
        scene.targetLabel = { label: ${JSON.stringify(labelArg)}, origin: "url", originLine: 0 }; scene.execute(); });
      return true; })()`);
    let up = false;
    for (let i = 0; i < 40 && !up; i++) { await sleep(250); up = await ev("!!document.querySelector('#overworldMap .ow-svg')"); }
    // thrown, not process.exit: an exit here skipped the finally below and left this run's Chrome and server running
    if (!up && sceneArg === "overworld/overworld") throw new Error("the map panel did not open");
    console.log("tile " + tile + ": " + await ev("(document.querySelector('#overworldMap .ow-card-head')||{}).textContent || ''"));

    const shot = async (name) => {
      const box = await ev("(function(){var r=document.getElementById('overworldMap').getBoundingClientRect();return JSON.stringify({x:Math.round(r.left),y:Math.round(r.top),width:Math.round(r.width),height:Math.round(r.height)});})()");
      const clip = Object.assign(JSON.parse(box), { scale: 2 });
      const png = await cmd("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: true });
      const file = path.join(OUT, name + ".png");
      fs.writeFileSync(file, Buffer.from(png.data, "base64"));
      console.log("  " + file);
    };
    await ev("var m=document.getElementById('overworldMap'); if (m) m.scrollIntoView({block:'center'}); true");
    await sleep(600);
    if (up) await shot("map_" + tile + "_open");
    if (quick || withInv || holdArg) {
      await sleep(400);
      const read = await ev("(function(){var c=document.querySelector('#overworldMap .ow-card'), lines=c?[].slice.call(c.querySelectorAll('.ow-card-line,.ow-card-warn')).map(function(e){return (e.className.indexOf('warn')>=0?'[warn] ':'')+e.textContent;}):[], tx=document.getElementById('text'), toast=document.getElementById('horseToast'); return JSON.stringify({card:(document.querySelector('#overworldMap .ow-card-head')||{}).textContent||'', lines:lines, page:tx?tx.innerText:'', toast:toast?toast.textContent:''});})()");
      const r = JSON.parse(read);
      console.log("CARD: " + r.card); r.lines.forEach((l) => console.log("  | " + l));
      console.log("PAGE:\n" + r.page.split("\n").filter((l) => l.trim()).map((l) => "  " + l).join("\n"));
      if (r.toast) console.log("TOAST: " + r.toast);
      if (holdArg) {
        await sleep(1200);   // the rail syncs on a timer
        console.log("HOLDINGS BUTTON: " + await ev("(function(){var b=document.querySelector('#rail [data-open=holdings]'); if(!b) return 'missing'; var g=b.querySelector('.rbadge'); return (b.hidden?'hidden':'shown') + (g&&!g.hidden?' badge '+g.textContent:'');})()"));
        await ev("window.HoldingsPanel && window.HoldingsPanel.open(); true");
        await sleep(700);
        if (holdTab) { await ev("(function(){var d=document.getElementById('holdingsPanel'); var b=d&&[].slice.call(d.querySelectorAll('[data-tab]')).filter(function(x){return x.textContent.trim().indexOf(" + JSON.stringify(holdTab) + ")===0;})[0]; if(b) b.click(); return !!b;})()"); await sleep(500); }
        const ht = await ev("(function(){var d=document.getElementById('holdingsPanel'); return d && d.open ? d.innerText : '(holdings not open)';})()");
        console.log("HOLDINGS:\n" + ht.split("\n").filter((l) => l.trim()).map((l) => "  " + l).join("\n"));
        const hb = await ev("(function(){var d=document.getElementById('holdingsPanel'); if(!d||!d.open) return ''; var r=d.getBoundingClientRect(); return JSON.stringify({x:Math.round(r.left),y:Math.round(r.top),width:Math.round(r.width),height:Math.round(r.height)});})()");
        if (hb) { const png = await cmd("Page.captureScreenshot", { format: "png", clip: Object.assign(JSON.parse(hb), { scale: 1 }), captureBeyondViewport: true }); const file = path.join(OUT, "holdings_" + tile + ".png"); fs.writeFileSync(file, Buffer.from(png.data, "base64")); console.log("  " + file); }
        await ev("window.HoldingsPanel && window.HoldingsPanel.close(); true");
      }
      if (withInv) {
        await ev("window.InventoryPanel && window.InventoryPanel.open(); true");
        await sleep(900);
        // the containers are under the Storage tab
        await ev("(function(){var d=document.querySelector('dialog[open]'); if(!d) return false; var b=[].slice.call(d.querySelectorAll('button,[role=tab]')).filter(function(x){return x.textContent.trim()==='Storage';})[0]; if(b) b.click(); return !!b;})()");
        await sleep(700);
        if (storageTab) { await ev("(function(){var d=document.querySelector('dialog[open]'); var b=d&&[].slice.call(d.querySelectorAll('button,[role=tab]')).filter(function(x){return x.textContent.trim().indexOf(" + JSON.stringify(storageTab) + ")===0;})[0]; if(b) b.click(); return !!b;})()"); await sleep(600); }
        const inv = await ev("(function(){var d=document.querySelector('dialog[open]'); return d ? d.innerText : '(no dialog open)';})()");
        console.log("INVENTORY:\n" + inv.split("\n").filter((l) => l.trim()).slice(0, 60).map((l) => "  " + l).join("\n"));
        const ib = await ev("(function(){var d=document.querySelector('dialog[open]'); if(!d) return ''; var r=d.getBoundingClientRect(); return JSON.stringify({x:Math.round(r.left),y:Math.round(r.top),width:Math.round(r.width),height:Math.round(r.height)});})()");
        if (ib) { const png = await cmd("Page.captureScreenshot", { format: "png", clip: Object.assign(JSON.parse(ib), { scale: 1 }), captureBeyondViewport: true }); const file = path.join(OUT, "inventory_" + tile + ".png"); fs.writeFileSync(file, Buffer.from(png.data, "base64")); console.log("  " + file); }
      }
      return;
    }
    // zoomed in two steps, to see the ink and the paper at the scale the player reads names at
    await ev("(function(){var b=document.querySelector('[data-ow-act=zoomin]'); b.click(); b.click(); return true;})()");
    await sleep(900);
    await shot("map_" + tile + "_near");
    // zoomed all the way out (the All button): the view where the sheet used to run out and show the dark behind it
    await ev("document.querySelector('[data-ow-act=fit]').click(); true");
    await sleep(900);
    await shot("map_" + tile + "_all");
    // hovering a drawn feature, then clicking one: the wash must stay invisible for the first and appear only for the second
    await ev("document.querySelector('[data-ow-act=zoomin]').click(); true");
    await sleep(700);
    const feat = await ev("(function(){var all=[].slice.call(document.querySelectorAll('[data-ow-feature]')); var g=all.filter(function(e){return e.querySelector('path.wash');})[0]||all[0]; if(!g) return null; var p=g.querySelector('path:not(.wash)'); if(!p) return null; var r=p.getBoundingClientRect(); return JSON.stringify({x:Math.round(r.left+r.width/2),y:Math.round(r.top+r.height/2),id:g.getAttribute('data-ow-feature')});})()");
    if (feat) {
      const f0 = JSON.parse(feat);
      await cmd("Input.dispatchMouseEvent", { type: "mouseMoved", x: f0.x, y: f0.y });
      await sleep(600);
      await shot("map_" + tile + "_hover_" + f0.id);
      await cmd("Input.dispatchMouseEvent", { type: "mousePressed", x: f0.x, y: f0.y, button: "left", clickCount: 1 });
      await cmd("Input.dispatchMouseEvent", { type: "mouseReleased", x: f0.x, y: f0.y, button: "left", clickCount: 1 });
      await sleep(800);
      await shot("map_" + tile + "_clicked_" + f0.id);
    } else { console.log("  (no drawn feature in view to hover)"); }
  } finally {
    if (ws) try { ws.close(); } catch (e) {}
    try { process.kill(chrome.pid); } catch (e) {}
    if (server) try { process.kill(server.pid); } catch (e) {}
  }
}
main().catch((e) => { console.log("FAIL " + e.message); process.exit(1); });
