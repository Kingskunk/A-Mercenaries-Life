// probe_spellbook_learn.js -- headless-Chrome check of learning in the Spellbook (2026-12-24): a class or a level gives picks, the book opens by itself once for them, and they are spent
// there at any time outside a fight. No scene test can see this: scripted_play never loads spellbook.js (its "learn" step runs the same one-shot without the panel).
// Run (after `node compile.js`):  node tools/probe_spellbook_learn.js [folder for screenshots]     a wizard: level-up in the dossier, picks held back, filters, the next level blocked, a fight
//      node tools/probe_spellbook_learn.js <folder> warlock|bard|ranger     that class from level 1 to 5, spending every pick in the book      (CHROME=... if Chrome is not in the usual place)
//      node tools/probe_spellbook_learn.js <folder> create-wizard|create-warlock|create-bard     character creation: cantrips and spells learned together
// The seven runs are independent and can go side by side.
// It starts its own Chrome profile and stops only its own process.
const { spawn, spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, "..").split(path.sep).join("/"), SHOTS = process.argv[2] || os.tmpdir();
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PRESETS = { wizard: "Cadre Force-Weaver", warlock: "Cadre Dread Warlock", bard: "Cadre Combat Skald", ranger: "Scout Company Ranger" };
// The picks each level gives: [cantrips, spells, invocations] ("picks" in tools/spell_book.json).
const PICKS = { warlock: { 2: [0, 1, 2], 3: [0, 1], 4: [1, 1], 5: [0, 1, 2] }, bard: { 2: [0, 1], 3: [0, 1], 4: [1, 1], 5: [0, 1] }, ranger: { 2: [0, 2], 3: [0, 0], 4: [0, 1], 5: [0, 1] } };
const CREATE = /^create-/.test(process.argv[3] || ""), CLS = (process.argv[3] || "wizard").replace(/^create-/, "");
// What character creation gives: cantrips, then 1st-level spells, then invocations.
const CREATES = { wizard: [3, 4], warlock: [2, 2, 1], bard: [2, 4] };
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
  if (CLS === "wizard") { seed.skill_arcana = true; seed.expertise_1 = "Arcana"; }   // Scholar is settled: the Training Manual (probe_training_manual.js) stays out of this run
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--no-first-run", "--window-size=1500,1000", "--remote-debugging-port=" + port,
    "--user-data-dir=" + path.join(os.tmpdir(), "cs-learn-" + (CREATE ? "create-" : "") + CLS + "-" + Date.now()), "file:///" + ROOT + "/play_game.html"], { stdio: "ignore" });
  try {
    let page = null;
    for (let i = 0; i < 60 && !page; i++) { await sleep(250); try { page = (await (await fetch("http://127.0.0.1:" + port + "/json/list")).json()).find((t) => t.type === "page"); } catch (e) {} }
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((y, n) => { ws.onopen = y; ws.onerror = n; });
    let id = 0; const wait = {};
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (wait[m.id]) { wait[m.id](m); delete wait[m.id]; } };
    const cmd = (method, params) => new Promise((y, n) => { const i = ++id, late = setTimeout(() => { delete wait[i]; n(new Error("no answer from the page in 20 s: " + JSON.stringify(params).slice(0, 200))); }, 20000);
      wait[i] = (m) => { clearTimeout(late); (m.error || m.result.exceptionDetails) ? n(new Error(JSON.stringify(m).slice(0, 500))) : y(m.result); }; ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (expression) => (await cmd("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
    const until = async (expression) => { for (let i = 0; i < 40; i++) { if (await ev(expression)) return true; await sleep(200); } return false; };
    const shot = async (name) => { const f = path.join(SHOTS, name + ".png"); fs.writeFileSync(f, Buffer.from((await cmd("Page.captureScreenshot", { format: "png" })).data, "base64")); console.log("  shot " + f); };
    const BOOK = "document.getElementById('spellBook')", OPEN = "!!(" + BOOK + "&&" + BOOK + ".open)", HEAD = "(" + BOOK + ".querySelector('h2').textContent)";
    const press = (sel) => ev("(function(){var e=" + BOOK + ".querySelector(" + JSON.stringify(sel) + ");if(e)e.click();return !!e})()");
    const dossier = (label) => ev("(function(){var c=new Scene('choicescript_stats',window.stats,nav,{secondaryMode:'stats',saveSlot:'temp'});" + (label ? "c.targetLabel={label:'" + label + "',origin:'url',originLine:0};" : "") + "clearScreen(function(){setButtonTitles();c.execute()});return true})()");
    // Enough training and quests for the next level (quests_finished is worked out from quest flags, so it is pinned).
    const earn = () => ev("(function(){stats.training_sessions=500;Object.defineProperty(stats,'quests_finished',{get:function(){return 99},set:function(){},enumerable:true,configurable:true});return 1})()");

    await until("!!(window.stats&&window.Scene&&window.nav&&window.SPELL_SLOTS&&window.SpellBook)"); await sleep(3500);
    // An alert would block the page and hang the probe: record it instead.
    await ev("window.probeAlerts=[];window.alert=function(m){window.probeAlerts.push(String(m))};1");
    const words = (c, s, v) => [[c, "cantrip"], [s, "spell"], [v, "invocation"]].filter((p) => p[0]).map((p) => p[0] + " " + p[1] + (p[0] === 1 ? "" : "s")).join(", ").replace(/, ([^,]*)$/, " and $1");
    const BADGE = "(function(){var b=document.querySelector('[data-open=spellbook] .rbadge');return b&&!b.hidden?b.textContent:''})()";
    const owed = () => ev("Number(stats.cantrip_picks_left)+Number(stats.spell_picks_left)+Number(stats.invocation_picks_left)");
    const heldAll = (ids) => until(JSON.stringify(ids) + ".every(function(x){return SpellBook.known().some(function(k){return k.id===x})})");
    // Tick the last n rows on a tab that can be ticked, or the ones named; returns their ids.
    const tick = async (tab, n, named) => {
      await press("[data-tab='" + tab + "']");
      const ids = named || await ev("[].slice.call(" + BOOK + ".querySelectorAll('.sb-tick:not(:disabled)'),-" + n + ").map(function(r){return r.getAttribute('data-choose')})");
      for (const x of ids) await press("[data-choose=" + x + "]");
      return ids;
    };
    // Spend c cantrips, s spells and v invocations in the open book, on its strongest page for the spells. named gives the cantrips and invocations to take, if it matters.
    const spend = async (c, s, v, shotName, named) => {
      const total = c + s + v, want = total > 1 ? "Learn " + words(c, s, v) : "Learn a " + (c ? "cantrip" : "spell");
      check("the heading says what is owed", (await ev(HEAD)) === want, await ev(HEAD));
      let ids = [];
      if (total === 1) {
        const id2 = await ev("(function(){var r=" + BOOK + ".querySelectorAll('.sb-row');return r[r.length-1].getAttribute('data-spell')})()");
        await press("[data-spell=" + id2 + "]"); if (shotName) { await sleep(300); await shot(shotName); } await press("[data-learn=" + id2 + "]"); ids = [id2];
      } else {
        check("Learn waits for a tick", await ev(BOOK + ".querySelector('[data-learnall]').disabled"));
        const top = await ev("Math.max.apply(null,SpellBook.offers().spells.map(function(p){return Number(p.meta.level)||0}))");
        if (c) ids = ids.concat(await tick(0, c, named && named.cantrips));
        if (s) ids = ids.concat(await tick(top, s));
        if (v) ids = ids.concat(await tick("pact", v, named && named.invocations));
        check("with all " + total + " ticked, no more of the kind can be", await ev("[].every.call(" + BOOK + ".querySelectorAll('.sb-tick'),function(b){return b.disabled||b.getAttribute('aria-checked')==='true'})"));
        check("the button counts them", (await ev(BOOK + ".querySelector('[data-learnall]').textContent")) === "Learn " + words(c, s, v));
        check("the Learn button sits clear of the entry and the foot line", await ev("(function(){var b=" + BOOK + ",t=b.querySelector('.sb-tray').getBoundingClientRect(),e=b.querySelector('.sb-page.right .sb-sheet').getBoundingClientRect(),f=b.querySelector('.sb-page.right .sb-foot').getBoundingClientRect();return e.bottom<=t.top+1&&t.bottom<=f.top+1})()"));
        await sleep(300); if (shotName) await shot(shotName);
        await press("[data-learnall]");
      }
      const t0 = Date.now(); check("learned: " + ids.join(", "), await heldAll(ids), (Date.now() - t0) + " ms");
      return ids;
    };
    if (CREATE) {
      const n = CREATES[CLS];
      await ev("(function(){clearScreen(function(){stats.race='human';var c=new Scene('prologue/class_select',stats,nav,{});c.targetLabel={label:'pick_" + CLS + "',origin:'url',originLine:0};c.execute()});return 1})()");
      check("the book opens on the cantrips", await until(OPEN) && (await ev(BOOK + ".querySelector('.sb-tab[aria-pressed=true]').getAttribute('data-tab')")) === "0");
      const behind = await ev("document.getElementById('main').innerText.slice(0,60)");
      let named = null;
      if (CLS === "warlock") {
        // Agonizing Blast builds on Eldritch Blast: barred until that is ticked, and let go again with it.
        const AB = BOOK + ".querySelector('[data-choose=agonizing_blast]')", EB = "[data-choose=eldritch_blast]";
        await press("[data-tab=pact]"); await press("[data-spell=agonizing_blast]");
        check("Agonizing Blast is barred and says why", (await ev(AB + ".disabled")) && (await ev(BOOK + ".querySelector('.sb-origin').textContent")) === "Needs Eldritch Blast.");
        check("Otherworldly Leap and Maddening Hex are not offered at level 1", !(await ev("SpellBook.offers().spells.some(function(p){return p.id==='otherworldly_leap'||p.id==='maddening_hex'})")));
        check("the Pact page has no filters", !(await ev("!!" + BOOK + ".querySelector('.sb-filters')")));
        await press("[data-tab='0']"); await press(EB); await press("[data-tab=pact]");
        check("with Eldritch Blast ticked it can be taken", !(await ev(AB + ".disabled"))); await press("[data-choose=agonizing_blast]"); await sleep(300); await shot("create_warlock_pact");
        await press("[data-tab='0']"); await press(EB); check("with Eldritch Blast let go, so is Agonizing Blast", (await ev("SpellBook.chosen().length")) === 0);
        named = { cantrips: ["eldritch_blast", "minor_illusion"], invocations: ["agonizing_blast"] };
      }
      const ids = await spend(n[0], n[1], n[2] || 0, "create_" + CLS, named);
      check("the book closes and nothing is owed", await until("!(" + OPEN + ")") && (await owed()) === 0);
      await sleep(1500);
      check("the page behind is the same one", (await ev("document.getElementById('main').innerText.slice(0,60)")) === behind, behind.replace(/\n/g, " / "));
      check("the badge is gone, and the book stays shut", (await ev(BADGE)) === "" && !(await ev(OPEN)));
      check("a new wizard carries what was learned", CLS !== "wizard" || await ev(JSON.stringify(ids.slice(n[0])) + ".every(function(x){return String(stats['prepared_'+x])==='true'})"));
      return;
    }
    await ev("(function(){clearScreen(function(){var s=window.stats,q=" + JSON.stringify(seed) + ";Object.keys(q).forEach(function(k){s[k]=q[k]});delete s.choice_page_start_scene;delete s.choice_page_start_line;delete s.choice_page_start_indent;var c=new Scene('dev_hub',s,nav,{});c.targetLabel={label:'dev_scene_select',origin:'url',originLine:0};c.execute()});return 1})()");
    await sleep(2000);
    // Leaving the dossier resumes the last save, so the seeded page has to be in it (a page the probe starts by hand is not).
    await ev("stats.scene.refreshSavedProgress();1");
    check("a preset owes nothing", !(await ev(OPEN)) && (await ev(BADGE)) === "");
    // A ranger has no spells yet, so no sidebar rows.
    if (CLS !== "ranger") check("the sidebar marks the spell being read", await ev("(function(){var q='#statSidebar .spellRow',r=document.querySelectorAll(q),id;if(!r.length)return false;r=r[r.length-1];id=r.getAttribute('data-spell');r.click();return [].some.call(document.querySelectorAll(q),function(x){return x.getAttribute('data-spell')===id&&x.getAttribute('aria-pressed')==='true'})})()"));
    // Take the next level in the dossier, answering any other choice with its first option, until the dossier's own page is back.
    const levelTo = async (lvl) => {
      // The page being left counts as pressed: one with only a page break would otherwise look ready while the old options are still there.
      await ev("[].forEach.call(document.querySelectorAll('#main form,#main button'),function(e){e.setAttribute('data-done','1')});1");
      await ev("stats.level_up_from=" + (lvl - 1) + ";1"); await dossier("codex_levelup_do"); await until("Number(stats.character_level)===" + lvl); await sleep(900);
      const HOME = "document.getElementById('main').innerText.indexOf('MERCENARY RECORD')>=0";
      // A page is ready when the old one has faded out and nothing on it has been pressed yet. A page break has a button and no form.
      const READY = "(function(){var f=document.querySelectorAll('#main form'),e=f[0]||document.querySelector('#main button');return !document.getElementById('container2')&&f.length<2&&!!e&&!e.hasAttribute('data-done')})()";
      for (let i = 0; i < 14; i++) {
        await until(OPEN + "||" + HOME + "||" + READY);
        if (await ev(OPEN + "||" + HOME)) break;
        await ev("(function(){var l=document.querySelector('#main form'),b=(l||document.getElementById('main')).querySelector('button'),r=l&&l.querySelector('input[type=radio]:not([disabled])');(l||b).setAttribute('data-done','1');if(r)r.checked=true;if(l&&l.onsubmit)l.onsubmit();else b.click();return 1})()");
        await sleep(300);
      }
    };
    const MANUAL = "!!(document.getElementById('trainingManual')&&document.getElementById('trainingManual').open)";
    const backToGame = async () => { await ev("SpellBook.close();1");
      // Level 4 also opens the Training Manual, after the book (probe_training_manual.js checks it). Let it, and shut it.
      if (await ev("String(stats.manual_open)==='true'||" + MANUAL)) { await until(MANUAL); await ev("TrainingManual.close();1"); }
      await ev("returnFromStats();1"); await sleep(1800); };

    if (CLS !== "wizard") {
      check("the character is a " + CLS, (await ev("stats.character_class")) === CLS);
      for (let lvl = 2; lvl <= 5; lvl++) {
        const [c, s, v = 0] = PICKS[CLS][lvl];
        await levelTo(lvl);
        if (c + s + v === 0) { await sleep(700); check("level " + lvl + " gives no pick, and the book stays shut", !(await ev(OPEN)) && (await owed()) === 0); }
        else {
          check("level " + lvl + ": the book opens by itself", await until(OPEN), await ev("document.getElementById('main').innerText.slice(0,50).replace(/\\s+/g,' ')")); await sleep(300);
          await spend(c, s, v, "learn_" + CLS + "_" + lvl);
          check("the book closes, nothing owed", await until("!(" + OPEN + ")") && (await owed()) === 0);
        }
        await backToGame();
        check("back in the game it is shut, with no badge", !(await ev(OPEN)) && (await ev(BADGE)) === "" && (await owed()) === 0);
      }
      return;
    }
    await levelTo(2);
    check("level 2: the book opens by itself", await until(OPEN) && (await ev(HEAD)) === "Learn 2 spells");
    check("opened, the entry already ends above the Learn button", await ev("(function(){var b=" + BOOK + ";return b.querySelector('.sb-page.right .sb-sheet').getBoundingClientRect().bottom<=b.querySelector('.sb-tray').getBoundingClientRect().top+1})()"));
    // The filters: checked against spell-data.js for every one of them, then two rows together.
    const ROWS = "[].map.call(" + BOOK + ".querySelectorAll('.sb-row'),function(r){return r.getAttribute('data-spell')}).sort().join()";
    const wantIds = (test) => ev("SpellBook.offers().spells.filter(function(p){var m=p.meta;return " + test + "}).map(function(p){return p.id}).sort().join()");
    const everything = await ev(ROWS);
    for (const [key, test] of [["damage", "m.kinds.indexOf('damage')>=0"], ["control", "m.kinds.indexOf('control')>=0"], ["defence", "m.kinds.indexOf('defence')>=0"], ["utility", "m.kinds.indexOf('utility')>=0"],
      ["concentration", "SPELL_CONCENTRATION[m.id]||m.duration.indexOf('Concentration')===0"], ["reaction", "m.time.indexOf('Reaction')===0"], ["bonus", "m.time.indexOf('Bonus action')===0"]]) {
      const want = await wantIds(test); await press("[data-filter=" + key + "]"); const got = await ev(ROWS);
      check("filter " + key, got === want && got !== everything && got !== "", got); await press("[data-filter=" + key + "]");
    }
    await press("[data-filter=control]"); await press("[data-filter=concentration]");
    check("the two rows narrow each other", (await ev(ROWS)) === await wantIds("m.kinds.indexOf('control')>=0&&(SPELL_CONCENTRATION[m.id]||m.duration.indexOf('Concentration')===0)"));
    await press("[data-filter=control]"); await press("[data-filter=concentration]"); check("taken off, the whole list is back", (await ev(ROWS)) === everything);
    await ev(BOOK + ".querySelector('[data-spell=shield]').scrollIntoView();1"); const LIST = BOOK + ".querySelector('.sb-page.left .sb-sheet').scrollTop", was = await ev(LIST);
    check("the heading and filters stay in place above the scrolled list", await ev("(function(){var b=" + BOOK + ",h=b.querySelector('.sb-pagehead').getBoundingClientRect(),p=b.querySelector('.sb-page.left').getBoundingClientRect(),s=b.querySelector('.sb-page.left .sb-sheet').getBoundingClientRect();return h.top===p.top&&h.height>60&&s.top>=h.bottom-1&&!!b.querySelector('.sb-pagehead .sb-filters')})()"));
    await sleep(300); await shot("learn_1_scrolled");
    await press("[data-spell=shield]"); check("the list stays put when a low row is clicked, and nothing is ticked", was > 0 && (await ev(LIST)) === was && (await ev("SpellBook.chosen().length")) === 0, was);
    check("three ribbons for a wizard: Learn, In your book, Carried", (await ev(BOOK + ".querySelectorAll('.sb-rib').length")) === 3 && await ev("(function(){var r=" + BOOK + ".querySelector('.sb-ribbon');return r.scrollWidth<=r.clientWidth&&[].every.call(r.children,function(b){return b.offsetHeight===r.children[0].offsetHeight})})()"));
    await press("[data-mode=carry]"); check("Carried opens while picks are owed", (await ev(BOOK + ".querySelectorAll('.sb-box').length")) > 0 && (await ev(HEAD)) === "Spellbook"); await sleep(300); await shot("learn_1_carried");
    await press("[data-mode=read]"); check("so does the book itself", (await ev(BOOK + ".querySelectorAll('.sb-row').length")) > 0);
    await press("[data-mode=learn]");
    // One of the two: the other is held back.
    await press("[data-choose=shield]"); check("one tick is enough, and the button names it", (await ev(BOOK + ".querySelector('[data-learnall]').textContent")) === "Learn Shield" && !(await ev(BOOK + ".querySelector('[data-learnall]').disabled")));
    await sleep(300); await shot("learn_1_one_of_two"); await press("[data-learnall]");
    check("Shield is learned and the book stays for the other", await heldAll(["shield"]) && await until(HEAD + "==='Learn a spell'") && !(await ev(BOOK + ".querySelector('[data-spell=shield]')!==null")));
    await press("[data-spell=expeditious_retreat]"); await sleep(300); await shot("learn_1_long_name");
    check("the longest Learn button fits its page", await ev("(function(){var r=" + BOOK + ".querySelector('.sb-learnrow');return r.scrollWidth<=r.clientWidth})()"));
    await ev("SpellBook.close();1"); await sleep(900); check("closed, it stays closed", !(await ev(OPEN)));
    await ev("returnFromStats();1"); await sleep(2300);
    check("back in the game: still shut, one waiting on the rail, Shield kept", !(await ev(OPEN)) && (await ev(BADGE)) === "1" && (await ev("String(stats.held_shield)")) === "true"); await shot("learn_2_badge");
    // The next level waits for it.
    await earn(); await dossier("codex_levelup");
    check("asking for the next level opens the book instead", await until(OPEN) && (await ev("Number(stats.character_level)")) === 2 && !(await ev("document.getElementById('main').innerText.indexOf('Take the level')>=0")));
    await sleep(500); await ev("SpellBook.close();1"); await sleep(400); await shot("learn_2_level_waits"); await backToGame();
    // Not in a fight.
    await ev("stats.combat_engaged=true;1"); await ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'b',bubbles:true}));1"); await sleep(400);
    check("in a fight the book opens to read, and offers nothing", await ev(OPEN) && (await ev(HEAD)) === "Spellbook" && !(await ev(BOOK + ".querySelector('[data-mode=learn]')!==null"))); await ev("SpellBook.close();stats.combat_engaged=false;1"); await sleep(300);   // its close event comes a moment later, and would reset a book opened before it
    // Any time after, from the page itself.
    const pageWas = await ev("document.getElementById('main').innerText.slice(0,60)");
    await ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'b',bubbles:true}));1"); check("B opens it on what is owed", await until(OPEN + "&&" + HEAD + "==='Learn a spell'"));
    await press("[data-spell=grease]"); await press("[data-learn=grease]");
    check("the last pick lands and the book closes", await heldAll(["grease"]) && await until("!(" + OPEN + ")") && (await ev("Number(stats.spell_picks_taken)")) === 2); await sleep(1800);
    check("the page behind is the same one, and both spells are held", (await ev("document.getElementById('main').innerText.slice(0,60)")) === pageWas && await heldAll(["shield", "grease"]) && (await ev(BADGE)) === "");
    await earn(); await dossier("codex_levelup"); check("the next level is open now", await until("document.getElementById('main').innerText.indexOf('Take the level')>=0")); await sleep(900);
    for (const [lvl, c, s] of [[3, 0, 2], [4, 1, 2], [5, 0, 2]]) {
      await levelTo(lvl); check("level " + lvl + ": the book opens by itself", await until(OPEN)); await sleep(300);
      check("on the cantrips if one is owed, else the strongest spells", (await ev(BOOK + ".querySelector('.sb-tab[aria-pressed=true]').getAttribute('data-tab')")) === String(c ? 0 : { 3: 2, 5: 3 }[lvl]));
      await spend(c, s, 0, "learn_wizard_" + lvl); check("the book closes, nothing owed", await until("!(" + OPEN + ")") && (await owed()) === 0); await backToGame();
    }
  } finally {
    spawnSync("taskkill", ["/PID", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
    console.log(fails ? fails + " check(s) FAILED" : "finished, no check failed");
  }
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error("ERROR " + e.message); process.exit(1); });
