// probe_spellbook_learn.js -- headless-Chrome check of the Spellbook's learn mode (2026-12-24): a level 1 wizard takes level 2 in the real game, the book opens by itself on
// each spell pick, Learn presses the page's own option, and a pick left for later is offered again, and before the next level. No scene test can see this: scripted_play never
// loads spellbook.js.
// Run (after `node compile.js`):  node tools/probe_spellbook_learn.js [folder for screenshots]     (CHROME=... if Chrome is not in the usual place)
//      node tools/probe_spellbook_learn.js <folder> warlock|bard|ranger     that class from level 1 to 5, taking every spell pick in the book
//      node tools/probe_spellbook_learn.js <folder> create-wizard|create-warlock|create-bard     character creation: the cantrips together, then the spells together
// It starts its own Chrome profile and stops only its own process.
const { spawn, spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, "..").split(path.sep).join("/"), SHOTS = process.argv[2] || os.tmpdir();
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PRESETS = { wizard: "Cadre Force-Weaver", warlock: "Cadre Dread Warlock", bard: "Cadre Combat Skald", ranger: "Scout Company Ranger" };
// Spell picks each level gives (the menus in tools/gen_spell_book.js).
const PICKS = { warlock: { 2: 1, 3: 1, 4: 1, 5: 1 }, bard: { 2: 1, 3: 1, 4: 1, 5: 1 }, ranger: { 2: 2, 4: 1, 5: 1 } };
const CREATE = /^create-/.test(process.argv[3] || ""), CLS = (process.argv[3] || "wizard").replace(/^create-/, "");
// What character creation gives: cantrips, then 1st-level spells.
const CREATES = { wizard: [3, 4], warlock: [2, 2], bard: [2, 4] };
if (!PRESETS[CLS] || (CREATE && !CREATES[CLS])) { console.error("No such class: " + CLS); process.exit(1); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((y, n) => { const s = require("net").createServer(); s.on("error", n); s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => y(p)); }); });
let fails = 0;
const check = (label, ok, detail) => { console.log((ok ? "  ok   " : "  FAIL ") + label + (detail === undefined ? "" : "  [" + detail + "]")); if (!ok) fails++; };

(async () => {
  const port = await freePort();
  const res = require("./scripted_play.js").play({ scene: "dev_hub", label: "dev_scene_select", preset: PRESETS[CLS], weather: "Clear", time: "Morning", day: "Ironday", steps: [] });
  if (res.error) throw new Error(res.error);
  const seed = {};
  Object.keys(res.s).forEach((k) => { const v = res.s[k]; if (v !== null && typeof v !== "object" && typeof v !== "function" && !/^(scene|sceneName|choice_user_restored|choice_page_start.*)$/.test(k)) seed[k] = v; });
  seed.level_up_from = 1;
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--no-first-run", "--window-size=1500,1000", "--remote-debugging-port=" + port,
    "--user-data-dir=" + path.join(os.tmpdir(), "cs-learn-" + (CREATE ? "create-" : "") + CLS + "-" + Date.now()), "file:///" + ROOT + "/play_game.html"], { stdio: "ignore" });
  try {
    let page = null;
    for (let i = 0; i < 60 && !page; i++) { await sleep(250); try { page = (await (await fetch("http://127.0.0.1:" + port + "/json/list")).json()).find((t) => t.type === "page"); } catch (e) {} }
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((y, n) => { ws.onopen = y; ws.onerror = n; });
    let id = 0; const wait = {};
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (wait[m.id]) { wait[m.id](m); delete wait[m.id]; } };
    const cmd = (method, params) => new Promise((y, n) => { const i = ++id; wait[i] = (m) => (m.error || m.result.exceptionDetails) ? n(new Error(JSON.stringify(m).slice(0, 500))) : y(m.result); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
    const ev = async (expression) => (await cmd("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
    const until = async (expression) => { for (let i = 0; i < 40; i++) { if (await ev(expression)) return true; await sleep(200); } return false; };
    const shot = async (name) => { const f = path.join(SHOTS, name + ".png"); fs.writeFileSync(f, Buffer.from((await cmd("Page.captureScreenshot", { format: "png" })).data, "base64")); console.log("  shot " + f); };
    const BOOK = "document.getElementById('spellBook')", OPEN = "!!(" + BOOK + "&&" + BOOK + ".open)", HEAD = "(" + BOOK + ".querySelector('h2').textContent)";
    const press = (sel) => ev("(function(){var e=" + BOOK + ".querySelector(" + JSON.stringify(sel) + ");if(e)e.click();return !!e})()");
    const dossier = (label) => ev("(function(){var c=new Scene('choicescript_stats',window.stats,nav,{secondaryMode:'stats',saveSlot:'temp'});" + (label ? "c.targetLabel={label:'" + label + "',origin:'url',originLine:0};" : "") + "clearScreen(function(){setButtonTitles();c.execute()});return true})()");
    const option = async (text) => { await until("[].some.call(document.querySelectorAll('#main .choice label'),function(l){return l.textContent.indexOf(" + JSON.stringify(text) + ")>=0})");
      await ev("(function(){[].filter.call(document.querySelectorAll('#main .choice label'),function(l){return l.textContent.indexOf(" + JSON.stringify(text) + ")>=0})[0].click();return 1})()"); await sleep(300); await ev("(function(){var b=document.querySelector('#main button.next');if(b)b.click();return 1})()"); };
    // Enough training and quests for the next level (quests_finished is worked out from quest flags, so it is pinned).
    const earn = () => ev("(function(){stats.training_sessions=500;Object.defineProperty(stats,'quests_finished',{get:function(){return 99},set:function(){},enumerable:true,configurable:true});return 1})()");

    await until("!!(window.stats&&window.Scene&&window.nav&&window.SPELL_SLOTS&&window.SpellBook)"); await sleep(3500);
    // Several picks at once: tick the last n rows the book lists, then learn them together. Returns their ids.
    const chooseMany = async (n, shotName) => {
      check("Learn waits until all " + n + " are chosen", await ev(BOOK + ".querySelector('[data-learnall]').disabled&&" + BOOK + ".querySelectorAll('.sb-tick').length===" + BOOK + ".querySelectorAll('.sb-row').length"));
      const ids = await ev("[].slice.call(" + BOOK + ".querySelectorAll('.sb-row'),-" + (n + 1) + ").map(function(r){return r.getAttribute('data-spell')})"), extra = ids.shift();
      const choose = (x) => press("[data-choose=" + x + "]");
      await press("[data-spell=" + extra + "]"); check("opening an entry ticks nothing", (await ev("SpellBook.chosen().length")) === 0);
      await choose(extra); const one = await ev("SpellBook.chosen().join()"); await choose(extra);
      check("a second click takes the tick off", one === extra && (await ev("SpellBook.chosen().length")) === 0);
      for (const x of ids) await choose(x);
      check("ticked: " + ids.join(", "), (await ev("SpellBook.chosen().join()")) === ids.join() && (await ev(BOOK + ".querySelectorAll('.sb-pickrow.sb-chosen').length")) === n);
      check("with all " + n + " ticked, no more can be", await ev(BOOK + ".querySelector('[data-choose=" + extra + "]').disabled&&" + BOOK + ".querySelector('.sb-tabPicked')!==null"));
      check("the Learn button sits clear of the entry and the foot line", await ev("(function(){var b=" + BOOK + ",t=b.querySelector('.sb-tray').getBoundingClientRect(),e=b.querySelector('.sb-page.right .sb-sheet').getBoundingClientRect(),f=b.querySelector('.sb-page.right .sb-foot').getBoundingClientRect(),r=b.querySelector('.sb-tray .sb-learnrow');return e.bottom<=t.top+1&&t.bottom<=f.top+1&&r.scrollWidth<=r.clientWidth})()"));
      await sleep(400); await shot(shotName);
      const t0 = Date.now(); await press("[data-learnall]"); ids.t0 = t0; return ids;
    };
    if (CREATE) {
      const n = CREATES[CLS], cap = CLS + "_cantrip", held = (key, want) => until("(function(){var g=[];for(var i=1;i<9;i++){var v=stats['" + key + "'+(i>1?'_'+i:'')];if(v&&v!=='none')g.push(v)}return g.sort().join()==='" + want.slice().sort().join() + "'})()");
      await ev("(function(){clearScreen(function(){stats.race='human';var c=new Scene('prologue/class_select',stats,nav,{});c.targetLabel={label:'pick_" + CLS + "',origin:'url',originLine:0};c.execute()});return 1})()");
      check("the book opens on the cantrips", await until(OPEN) && (await ev(HEAD)) === "Learn " + n[0] + " cantrips", await ev(HEAD));
      let ids = await chooseMany(n[0], "create_" + CLS + "_cantrips");
      check("all " + n[0] + " cantrips are learned", await held(cap, ids), (Date.now() - ids.t0) + " ms");
      check("the book turns to the spells", await until(OPEN + "&&" + HEAD + "==='Learn " + n[1] + " spells'"));
      check("the page's own fade is back on", await ev("window.animateEnabled!==false"));
      ids = await chooseMany(n[1], "create_" + CLS + "_spells");
      check("all " + n[1] + " spells are learned", await held(CLS + "_spell", ids), (Date.now() - ids.t0) + " ms");
      check("the book closes and creation goes on", await until("!(" + OPEN + ")&&document.querySelectorAll('#main form').length>0"), (await ev("document.getElementById('main').innerText")).slice(0, 60).replace(/\n/g, " / "));
      check("no level-up pick was counted", (await ev("Number(stats.spell_picks_taken)")) === 0);
      return;
    }
    await ev("(function(){clearScreen(function(){var s=window.stats,q=" + JSON.stringify(seed) + ";Object.keys(q).forEach(function(k){s[k]=q[k]});var c=new Scene('dev_hub',s,nav,{});c.targetLabel={label:'dev_scene_select',origin:'url',originLine:0};c.execute()});return 1})()");
    await sleep(2000);

    if (CLS !== "wizard") {
      check("the character is a " + CLS, (await ev("stats.character_class")) === CLS);
      let total = 0;
      // The next page is up when the newest form is one not yet answered (a page fades out beside the new one).
      const turned = () => until("(function(){var f=document.querySelectorAll('#main form');return f.length&&!f[f.length-1].hasAttribute('data-done')})()");
      for (let lvl = 2; lvl <= 5; lvl++) {
        const want = PICKS[CLS][lvl] || 0; let got = 0;
        // The last page must have finished fading (ui.js #container2), or the next one is drawn into the same page beside it.
        for (let calm = 0, i = 0; calm < 5 && i < 60; i++) { calm = await ev("!document.getElementById('container2')&&document.querySelectorAll('#main form').length===1&&!SpellBook.learnPage()") ? calm + 1 : 0; await sleep(200); }
        await ev("stats.level_up_from=" + (lvl - 1) + ";[].forEach.call(document.querySelectorAll('#main form'),function(f){f.setAttribute('data-done','1')});1"); await dossier("codex_levelup_do");
        await until("Number(stats.character_level)===" + lvl); await turned(); await sleep(700);
        for (let page = 0; page < 12 && got < want; page++) {
          // The book follows the page on a timer, so wait for the two to agree: open on a pick, shut on anything else.
          await until("!!SpellBook.learnPage()===" + OPEN);
          if (await ev(OPEN) && await ev("SpellBook.learnPage().spells[0].meta.level===0")) {
            // A cantrip a level gives, with the book open on it.
            const cid = await ev(BOOK + ".querySelector('.sb-row').getAttribute('data-spell')"); await press("[data-learn=" + cid + "]");
            check("level " + lvl + " cantrip: " + cid + " is learned through the book", await until("[2,3,4].some(function(i){return stats['" + CLS + "_cantrip_'+i]==='" + cid + "'})"));
            await until("(function(){var p=SpellBook.learnPage();return p&&p.spells[0].meta.level>0&&" + BOOK + ".querySelector('[data-learn]:not([disabled]),[data-choose]')})()"); await sleep(300);
          } else if (await ev(OPEN) && await ev("SpellBook.learnPage().run>1")) {
            const n = await ev("SpellBook.learnPage().run"), ids = await chooseMany(n, "learn_" + CLS + "_" + lvl + "_many");
            got += n; total += n;
            check("level " + lvl + ": " + ids.join(" and ") + " are learned together", await until(JSON.stringify(ids) + ".every(function(x){return window.SPELL_SLOTS.some(function(k){return k.indexOf('" + CLS + "_spell')===0&&stats[k]===x})})&&Number(stats.spell_picks_taken)===" + total));
          } else if (await ev(OPEN)) {
            const rows = await ev(BOOK + ".querySelectorAll('.sb-row').length"), all = await ev("SpellBook.learnPage().spells.length"), top = await ev("Math.max.apply(null,SpellBook.learnPage().spells.map(function(p){return p.meta.level}))");
            const labels = await ev("(function(){var f=document.querySelectorAll('#main form');return f[f.length-1].querySelectorAll('.choice label').length})()"), tabNow = Number(await ev(BOOK + ".querySelector('.sb-tab[aria-pressed=true]').getAttribute('data-tab')"));
            const id2 = await ev("(function(){var r=" + BOOK + ".querySelectorAll('.sb-row');return r[r.length-1].getAttribute('data-spell')})()");
            await press("[data-spell=" + id2 + "]");
            if (!got && (lvl === 2 || lvl === 5)) await shot("learn_" + CLS + "_" + lvl);
            await press("[data-learn=" + id2 + "]");
            got++; total++;
            const landed = await until("window.SPELL_SLOTS.some(function(k){return k.indexOf('" + CLS + "_spell')===0&&stats[k]==='" + id2 + "'})&&Number(stats.spell_picks_taken)===" + total);
            check("level " + lvl + " pick " + got + ": " + id2 + " is learned through the book", landed && all === labels && tabNow === top && rows > 0, all + " offered, opened at spell level " + tabNow);
            // The book has turned when it no longer offers the spell just learned.
            if (got < want) { await until(OPEN + "&&!!" + BOOK + ".querySelector('[data-learn]:not([disabled])')&&!" + BOOK + ".querySelector('[data-spell=" + id2 + "]')"); await sleep(300); }
          } else {
            await ev("(function(){var f=document.querySelectorAll('#main form'),r=f.length&&f[f.length-1].querySelector('input[type=radio]:not([disabled])');if(r)r.checked=true;if(f.length)f[f.length-1].setAttribute('data-done','1');var b=document.querySelectorAll('#main button.next');if(b.length)b[b.length-1].click();return 1})()");
            await turned(); await sleep(700);
          }
        }
        check("level " + lvl + " gave its spell picks", got === want, got + " of " + want);
        if (got < want) console.log("       stopped on: " + await ev("JSON.stringify([stats.scene.name,stats.scene.secondaryMode,stats.character_level,document.querySelectorAll('#main form').length,document.getElementById('main').innerText.slice(0,500)])"));
        check("the book is closed after them", await until("!(" + OPEN + ")"));
      }
    } else {
    await dossier("codex_levelup_do"); await sleep(1800);
    check("the book stays shut on the Scholar skill choice", !(await ev(OPEN)));
    await option("Arcana");
    check("it opens by itself on the first spell pick", await until(OPEN) && (await ev(HEAD)) === "Learn 2 spells");
    const offered = await ev(BOOK + ".querySelectorAll('.sb-row').length"), onPage = await ev("document.querySelectorAll('#main .choice label').length");
    check("it lists every spell the page offers", offered === onPage && offered > 0, offered + " in the book, " + onPage + " on the page");
    // The filters: checked against spell-data.js for every one of them, then two rows together.
    const ROWS = "[].map.call(" + BOOK + ".querySelectorAll('.sb-row'),function(r){return r.getAttribute('data-spell')}).sort().join()";
    const wantIds = (test) => ev("SpellBook.learnPage().spells.filter(function(p){var m=p.meta;return " + test + "}).map(function(p){return p.id}).sort().join()");
    const everything = await ev(ROWS);
    for (const [key, test] of [["damage", "m.kinds.indexOf('damage')>=0"], ["control", "m.kinds.indexOf('control')>=0"], ["defence", "m.kinds.indexOf('defence')>=0"], ["utility", "m.kinds.indexOf('utility')>=0"],
      ["concentration", "SPELL_CONCENTRATION[m.id]||m.duration.indexOf('Concentration')===0"], ["reaction", "m.time.indexOf('Reaction')===0"], ["bonus", "m.time.indexOf('Bonus action')===0"]]) {
      const want = await wantIds(test); await press("[data-filter=" + key + "]"); const got = await ev(ROWS);
      check("filter " + key, got === want && got !== everything && got !== "", got); await press("[data-filter=" + key + "]");
    }
    check("no wizard spell heals, so Healing is dimmed", await ev(BOOK + ".querySelector('[data-filter=healing]').disabled"));
    await press("[data-filter=control]"); await press("[data-filter=concentration]");
    check("the two rows narrow each other", (await ev(ROWS)) === await wantIds("m.kinds.indexOf('control')>=0&&(SPELL_CONCENTRATION[m.id]||m.duration.indexOf('Concentration')===0)"), await ev(ROWS));
    await sleep(400); await shot("learn_1_filtered");
    await press("[data-filter=control]"); await press("[data-filter=concentration]"); check("taken off, the whole list is back", (await ev(ROWS)) === everything);
    await ev(BOOK + ".querySelector('[data-spell=shield]').scrollIntoView();1"); const LIST = BOOK + ".querySelector('.sb-page.left .sb-sheet').scrollTop", was = await ev(LIST);
    await press("[data-spell=shield]"); check("the list stays put when a low row is clicked", was > 0 && (await ev(LIST)) === was, was); await sleep(600); await shot("learn_1_first_pick");
    await press("[data-mode=read]"); check("the ribbon turns to the spells already held", (await ev(BOOK + ".querySelectorAll('.sb-row').length")) > 0 && (await ev(HEAD)) === "Spellbook");
    await press("[data-mode=learn]");
    // With the book closed the page's own buttons do the picking, one at a time, and the book opens on the one that is left.
    await ev("SpellBook.close();1"); await option("Shield.");
    check("a pick made on the page is learned", await until("stats.wizard_spell_5==='shield'"));
    check("the book opens on the one still due, without that spell", await until(OPEN + "&&" + HEAD + "==='Learn a spell'&&!!" + BOOK + ".querySelector('[data-learn]:not([disabled])')&&!" + BOOK + ".querySelector('[data-spell=shield]')"));
    await ev("SpellBook.close();1"); await sleep(1200);
    check("closed, it stays closed and the page's buttons are there", !(await ev(OPEN)) && (await ev("document.querySelectorAll('#main .choice label').length")) > 0);
    await ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'b',bubbles:true}));1"); check("B opens it again", await until(OPEN)); await ev("SpellBook.close();1");

    await ev("returnFromStats();1"); await sleep(2300); await earn(); await dossier("codex_levelup");
    check("asking for the next level brings the owed pick first", await until(OPEN) && (await ev("Number(stats.character_level)")) === 2 && (await ev("document.getElementById('main').innerText.indexOf('One more spell is yours')>=0")));
    await shot("learn_2_owed_pick");
    await press("[data-spell=expeditious_retreat]"); await sleep(400); await shot("learn_2_long_name");
    check("the longest Learn button fits its page", await ev("(function(){var r=" + BOOK + ".querySelector('.sb-learnrow'),b=r.querySelectorAll('button');return b.length===1&&r.scrollWidth<=r.clientWidth})()"));
    await ev("SpellBook.close();1"); await option("[Not yet]"); await sleep(1200); check("closing the book reaches the page's Not yet, which leaves the pick owed", await until("!(" + OPEN + ")&&Number(stats.spell_picks_left)===1"));
    await dossier("codex_spell_picks"); await until(OPEN + "&&!!" + BOOK + ".querySelector('[data-spell=grease]')");
    await press("[data-spell=grease]"); await press("[data-learn=grease]");
    check("the last pick lands and the book closes", await until("stats.wizard_spell_6==='grease'&&Number(stats.spell_picks_taken)===2&&!(" + OPEN + ")"));
    await ev("returnFromStats();1"); await sleep(2000);
    check("both spells are still there back in the game", await ev("stats.wizard_spell_5==='shield'&&stats.wizard_spell_6==='grease'"));
    await earn(); await dossier("codex_levelup"); await sleep(2000);
    check("the next level is open now", await ev("document.getElementById('main').innerText.indexOf('Take the level')>=0"));
    await ev("stats.level_up_from=2;1"); await dossier("codex_levelup_do"); await until(OPEN); await sleep(600);
    check("at level 3 it opens on the 2nd-level spells", (await ev(BOOK + ".querySelector('.sb-tab[aria-pressed=true]').getAttribute('data-tab')")) === "2");
    const three = await chooseMany(2, "learn_3_level_3");
    check("both level 3 picks land and the book closes", await until(JSON.stringify(three) + ".every(function(x){return stats['held_'+x]===true||stats['held_'+x]==='true'})&&Number(stats.spell_picks_taken)===4&&!(" + OPEN + ")"));
    // Two owed at once: a level 4 whose picks were never made, taken from the dossier.
    await ev("returnFromStats();1"); await sleep(2000); await ev("stats.character_level=4;1"); await dossier("codex_spell_picks");
    check("two owed picks are offered together", await until(OPEN) && (await ev(HEAD)) === "Learn 2 spells" && await ev(BOOK + ".querySelectorAll('.sb-tray button').length===1"));
    const owed = await chooseMany(2, "learn_4_two_owed");
    check("both owed picks land and the book closes", await until("Number(stats.spell_picks_taken)===6&&Number(stats.spell_picks_left)===0&&!(" + OPEN + ")"), owed.join(", "));
    }
  } finally {
    spawnSync("taskkill", ["/PID", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
    console.log(fails ? fails + " check(s) FAILED" : "finished, no check failed");
  }
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error("ERROR " + e.message); process.exit(1); });
