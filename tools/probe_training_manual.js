// probe_training_manual.js -- headless-Chrome check of the Training Manual (manual.js, 2026-12-24): level 4 gives a feat, the manual opens by itself once for it, and it is taken there
// with everything it asks for. No scene test can see this: scripted_play never loads manual.js (its "feat" step runs the same one-shot without the panel).
// Run (after `node compile.js`):  node tools/probe_training_manual.js [folder for screenshots] [fighter|wizard|bard|create]     (CHROME=... if Chrome is not in the usual place)
// The fighter run: filters, feats out of reach, choices, the next level blocked, a fight, taking one. The wizard run: the Spellbook goes first, then a feat with skills and Expertise.
// The fighter also masters a weapon at level 4 and changes one later. The create run: a new Fighter chooses the third kind of weapon.
// The bard run: level 2 gives Expertise in two skills, chosen on the third page; a Wizard's six; the next level blocked.
// The runs are independent; two or three can go side by side. It starts its own Chrome profile and stops only its own process.
const { spawn, spawnSync } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path");
const ROOT = path.resolve(__dirname, "..").split(path.sep).join("/"), SHOTS = process.argv[2] || os.tmpdir(), CLS = process.argv[3] || "fighter";
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PRESETS = { fighter: "Vanguard Line Fighter", wizard: "Cadre Force-Weaver", bard: "Cadre Combat Skald", create: "Vanguard Line Fighter" };
if (!PRESETS[CLS]) { console.error("No such class: " + CLS); process.exit(1); }
const FROM = CLS === "bard" ? 1 : 3;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((y, n) => { const s = require("net").createServer(); s.on("error", n); s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => y(p)); }); });
let fails = 0;
const check = (label, ok, detail) => { console.log((ok ? "  ok   " : "  FAIL ") + label + (detail === undefined ? "" : "  [" + detail + "]")); if (!ok) fails++; };

(async () => {
  const port = await freePort();
  const res = require("./scripted_play.js").play({ scene: "dev_hub", label: "dev_scene_select", preset: PRESETS[CLS], weather: "Clear", time: "Morning", day: "Ironday", stats: { character_level: FROM, level_up_from: FROM }, steps: [] });
  if (res.error) throw new Error(res.error);
  const seed = {};
  Object.keys(res.s).forEach((k) => { const v = res.s[k]; if (v !== null && typeof v !== "object" && typeof v !== "function" && !/^(scene|sceneName|choice_user_restored|choice_page_start.*)$/.test(k)) seed[k] = v; });
  seed.level_up_from = FROM; seed.character_level = FROM; if (CLS === "wizard") { seed.skill_arcana = true; seed.expertise_1 = "Arcana"; } seed.fighter_lore_pick = "history";   // no other choice left over
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--no-first-run", "--window-size=1500,1000", "--remote-debugging-port=" + port,
    "--user-data-dir=" + path.join(os.tmpdir(), "cs-manual-" + CLS + "-" + Date.now()), "file:///" + ROOT + "/play_game.html"], { stdio: "ignore" });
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
    const BOOK = "document.getElementById('trainingManual')", OPEN = "!!(" + BOOK + "&&" + BOOK + ".open)", ANY = "!!document.querySelector('dialog[open]')", HEAD = "(" + BOOK + ".querySelector('h2').textContent)";
    const press = (sel) => ev("(function(){var e=" + BOOK + ".querySelector(" + JSON.stringify(sel) + ");if(e&&!e.disabled)e.click();return !!e&&!e.disabled})()");
    const dossier = (label) => ev("(function(){var c=new Scene('choicescript_stats',window.stats,nav,{secondaryMode:'stats',saveSlot:'temp'});" + (label ? "c.targetLabel={label:'" + label + "',origin:'url',originLine:0};" : "") + "clearScreen(function(){c.execute()});return 1})()");
    const key = (k) => ev("document.dispatchEvent(new KeyboardEvent('keydown',{key:'" + k + "',bubbles:true}));1");
    const TAKE = BOOK + ".querySelector('[data-take]')", ready = () => ev("!!" + TAKE + "&&!" + TAKE + ".disabled");
    const ROWS = "[].map.call(" + BOOK + ".querySelectorAll('.sb-row'),function(r){return r.getAttribute('data-feat')})";
    const BADGE = "(function(){var b=document.querySelector('[data-open=manual] .rbadge');return b&&!b.hidden?b.textContent:''})()";
    const rail = () => ev("(function(){var b=document.querySelector('[data-open=manual]');return !!b&&!b.hidden})()");
    const backToGame = async () => { await ev("if(" + OPEN + ")TrainingManual.close();returnFromStats();1"); await sleep(1800); };
    const levelTo = async (lvl) => {
      // The page being left counts as pressed: one with only a page break would otherwise look ready while the old options are still there.
      await ev("[].forEach.call(document.querySelectorAll('#main form,#main button'),function(e){e.setAttribute('data-done','1')});1");
      await ev("stats.level_up_from=" + (lvl - 1) + ";1"); await dossier("codex_levelup_do"); await until("Number(stats.character_level)===" + lvl); await sleep(900);
      const HOME = "document.getElementById('main').innerText.indexOf('MERCENARY RECORD')>=0";
      // A page is ready when the old one has faded out and nothing on it has been pressed yet. A page break has a button and no form.
      const READY = "(function(){var f=document.querySelectorAll('#main form'),e=f[0]||document.querySelector('#main button');return !document.getElementById('container2')&&f.length<2&&!!e&&!e.hasAttribute('data-done')})()";
      for (let i = 0; i < 14; i++) {
        await until(ANY + "||" + HOME + "||" + READY);
        if (await ev(ANY + "||" + HOME)) break;
        await ev("(function(){var l=document.querySelector('#main form'),b=(l||document.getElementById('main')).querySelector('button'),r=l&&l.querySelector('input[type=radio]:not([disabled])');(l||b).setAttribute('data-done','1');if(r)r.checked=true;if(l&&l.onsubmit)l.onsubmit();else b.click();return 1})()");
        await sleep(300);
      }
    };
    await until("!!(window.stats&&window.Scene&&window.nav&&window.FEAT_DATA&&window.TrainingManual)"); await sleep(3000);
    await ev("window.probeAlerts=[];window.alert=function(m){window.probeAlerts.push(String(m))};1");
    const KIND_ROWS = "[].map.call(" + BOOK + ".querySelectorAll('.sb-row'),function(r){return r.getAttribute('data-kind')})", TOAST = "(" + BOOK + ".querySelector('.sb-toast')||{}).textContent";
    const note = (k) => ev("(" + BOOK + ".querySelector('[data-kind=\"" + k + "\"] .sb-school')||{}).textContent");
    if (CLS === "create") {
      await ev("(function(){clearScreen(function(){stats.race='human';var c=new Scene('prologue/class_select',stats,nav,{});c.targetLabel={label:'pick_fighter',origin:'url',originLine:0};c.execute()});return 1})()");
      await until("document.querySelectorAll('#main input[type=radio]').length===5"); await sleep(900);
      await ev("(function(){var f=document.querySelector('#main form');f.querySelector('input[type=radio]').checked=true;f.onsubmit();return 1})()");
      check("a new Fighter: the manual opens by itself on a third weapon", await until(OPEN) && (await ev(HEAD)) === "Master a weapon"); await sleep(500); await shot("manual_create_fighter");
      check("one tab's worth: no tabs, no feats", !(await ev("!!" + BOOK + ".querySelector('.sb-tab')")));
      const behind = await ev("document.getElementById('main').innerText.slice(0,60)");
      check("the kit's two kinds are listed as mastered", (await ev(KIND_ROWS)).slice(0, 2).join() === "longsword,spear" && (await ev(BOOK + ".querySelector('.tm-count').textContent")) === "2 of 3");
      check("every kind is open to a Fighter", (await ev(BOOK + ".querySelectorAll('.tm-barred').length")) === 0 && (await ev(KIND_ROWS)).length === (await ev("WEAPON_KINDS.length")));
      let ok = true; for (const m of await ev("Object.keys(WEAPON_MASTERIES)")) {
        await press("[data-filter=" + m + "]"); const got = (await ev(KIND_ROWS)).slice().sort().join(), want = (await ev("WEAPON_KINDS.filter(function(w){return w.mastery==='" + m + "'}).map(function(w){return w.id})")).sort().join();
        if (got !== want || !got) { ok = false; console.log("       " + m + ": " + got); } await press("[data-filter=" + m + "]");
      }
      check("each of the eight filters shows its own weapons", ok);
      check("nothing is cut off at the side", await ev("[].every.call(" + BOOK + ".querySelectorAll('.sb-sheet,.sb-row,.sb-filters'),function(e){return e.scrollWidth<=e.clientWidth+1})"));
      await ev("stats.character_class='rogue';1"); await press("[data-kind=club]"); check("to a Rogue the greatsword is barred, the rapier is not", (await note("greatsword")) === "needs Weapon Master" && (await note("rapier")) === "Vex");
      await press("[data-kind=greatsword]"); check("and has no button", !(await ev("!!" + BOOK + ".querySelector('[data-master]')"))); await sleep(300); await shot("manual_rogue_barred"); await ev("stats.character_class='fighter';1");
      await press("[data-kind=warhammer]"); await press("[data-master]"); check("the warhammer is mastered and the manual closes", await until("stats.mastery_kind_3==='warhammer'") && await until("!(" + OPEN + ")")); await sleep(1800);
      check("the page behind is the same one, nothing owed, the button stays", (await ev("document.getElementById('main').innerText.slice(0,60)")) === behind && (await ev(BADGE)) === "" && await rail(), behind.replace(/\n/g, " / "));
      check("no alert was raised", (await ev("window.probeAlerts.length")) === 0);
      return;
    }
    await ev("(function(){clearScreen(function(){var s=window.stats,q=" + JSON.stringify(seed) + ";Object.keys(q).forEach(function(k){s[k]=q[k]});delete s.choice_page_start_scene;delete s.choice_page_start_line;delete s.choice_page_start_indent;var c=new Scene('dev_hub',s,nav,{});c.targetLabel={label:'dev_scene_select',origin:'url',originLine:0};c.execute()});return 1})()");
    await sleep(2000); await ev("stats.scene.refreshSavedProgress();1");
    if (CLS === "bard") {
      const SKILL_ROWS = "[].map.call(" + BOOK + ".querySelectorAll('.sb-row'),function(r){return r.getAttribute('data-skill')})", COUNT = BOOK + ".querySelector('.tm-count').textContent", num = (t) => Number(String(t).replace("−", "-"));
      const sk = (k) => ev("(" + BOOK + ".querySelector('[data-skill=\"" + k + "\"] .sb-school')||{}).textContent");
      check("level 1 has nothing in it: no button, and G does nothing", !(await rail()) && !(await ev(OPEN)) && (await key("g")) === 1 && !(await ev(OPEN)));
      await levelTo(2);
      check("the Spellbook opens first", await until("!!(document.getElementById('spellBook')&&document.getElementById('spellBook').open)") && !(await ev(OPEN))); await ev("SpellBook.close();1");
      check("then the manual, on Expertise, with no tabs", await until(OPEN) && (await ev(HEAD)) === "Sharpen a skill" && !(await ev("!!" + BOOK + ".querySelector('.sb-tab')"))); await sleep(500); await shot("manual_bard_open");
      const list = await ev(SKILL_ROWS), had = await ev("SKILL_DATA.filter(function(k){return String(stats['skill_'+k.id])==='true'}).map(function(k){return k.id})");
      check("it lists every trained skill and no other", list.length > 2 && list.join() === had.join() && (await ev(COUNT)) === "0 of 2", list.join());
      check("nothing is cut off at the side", await ev("[].every.call(" + BOOK + ".querySelectorAll('.sb-sheet,.sb-row'),function(e){return e.scrollWidth<=e.clientWidth+1})"));
      await ev("stats.character_class='wizard';1"); await press("[data-skill=" + list[0] + "]"); const six = "arcana history investigation medicine nature religion".split(" "), notes = {}; for (const k of list) notes[k] = await sk(k);
      check("a Wizard is offered only Scholar's six", list.every((k) => (notes[k] === "outside Scholar") !== six.includes(k)), JSON.stringify(notes));
      const out = list.find((k) => !six.includes(k)); await press("[data-skill=" + out + "]"); if (list.some((k) => six.includes(k))) check("and has no button for the rest", !(await ev("!!" + BOOK + ".querySelector('[data-sharpen]')"))); await sleep(300); await shot("manual_scholar_barred"); await ev("stats.character_class='bard';1");
      await press("[data-skill=" + list[0] + "]"); const was = num(await sk(list[0])), prof = await ev("Number(stats.prof_bonus)"); await press("[data-sharpen]");
      check("the first is sharpened, and the manual stays for the second", await until(COUNT + "==='1 of 2'") && await ev(OPEN) && num(await sk(list[0])) === was + prof, await ev(TOAST)); await sleep(300); await shot("manual_bard_second");
      await ev("TrainingManual.close();1"); await backToGame(); check("the badge says one", (await ev(BADGE)) === "1");
      for (let i = 0; i < 4 && await ev("SpellBook.waiting()"); i++) {
        await ev("SpellBook.close();SpellBook.open();1"); await sleep(400);
        await ev("(function(){var b=document.getElementById('spellBook'),r=[].slice.call(b.querySelectorAll('.sb-row')),l;for(var n=0;n<r.length;n++){b.querySelectorAll('.sb-row')[n].click();l=b.querySelector('[data-learn]:not([disabled]),[data-learnall]:not([disabled])');if(l){l.click();return 1}}return 0})()"); await sleep(1800);
      }
      await ev("(function(){stats.training_sessions=500;Object.defineProperty(stats,'quests_finished',{get:function(){return 99},set:function(){},enumerable:true,configurable:true});return 1})()");
      console.log("       spells left to choose: " + await ev("SpellBook.waiting()")); await ev("SpellBook.close();1"); await dossier("codex_levelup"); await sleep(1500);
      check("level 3 waits for the skill, and the manual opens", await ev("document.getElementById('main').innerText.indexOf('You still have a skill to sharpen')>=0") && await until(OPEN), (await ev("document.getElementById('main').innerText.slice(0,200)")).replace(/\n+/g, " / "));
      await ev("if(document.querySelector('dialog[open]'))document.querySelector('dialog[open]').close();1"); await backToGame(); await ev("if(document.querySelector('dialog[open]'))document.querySelector('dialog[open]').close();1");
      await ev("stats.combat_engaged=true;1"); await key("g"); await sleep(300); check("in a fight it opens to read, and offers nothing", await ev(OPEN) && (await ev(HEAD)) === "Training Manual" && !(await ev("!!" + BOOK + ".querySelector('.sb-cast')"))); await ev("TrainingManual.close();stats.combat_engaged=false;1");
      await key("g"); await press("[data-skill=" + list[1] + "]"); await press("[data-sharpen]");
      check("the second closes it, with nothing owed", await until("[stats.expertise_1,stats.expertise_2].indexOf('none')<0") && await until("!(" + OPEN + ")") && (await sleep(1800), await ev(BADGE)) === "" && await rail());
      await key("g"); check("it now lists two of two, with no button", await until(OPEN) && (await ev(COUNT)) === "2 of 2" && !(await ev("!!" + BOOK + ".querySelector('.sb-cast')"))); await sleep(300); await shot("manual_bard_own");
      check("no alert was raised", (await ev("window.probeAlerts.length")) === 0);
      return;
    }
    if (CLS === "wizard") check("a wizard has the button at level 3 for Expertise, with nothing owed", await rail() && !(await ev(OPEN)) && (await ev(BADGE)) === "");
    else check("a fighter has the button at level 3, with nothing owed", await rail() && !(await ev(OPEN)) && (await ev(BADGE)) === "");
    await levelTo(4);
    if (CLS === "wizard") {
      check("the Spellbook opens first", await until("!!(document.getElementById('spellBook')&&document.getElementById('spellBook').open)") && !(await ev(OPEN)));
      await ev("SpellBook.close();1");
    }
    check("level 4: the manual opens by itself", await until(OPEN) && (await ev(HEAD)) === "Take a feat"); await sleep(500); await shot("manual_" + CLS + "_open");
    check("the entry ends above the button", await ev("(function(){var b=" + BOOK + ";return b.querySelector('.sb-page.right .sb-sheet').getBoundingClientRect().bottom<=b.querySelector('.sb-tray').getBoundingClientRect().top+1})()"));
    const everything = await ev(ROWS); let filtersOk = true;
    for (const k of ["combat", "armor", "magic", "skills", "general"]) {
      await press("[data-filter=" + k + "]"); const got = await ev(ROWS), want = await ev("TrainingManual.offers().filter(function(f){return f.kinds.indexOf('" + k + "')>=0}).map(function(f){return f.id})");
      if (!got.length || got.join() !== want.join() || got.length >= everything.length) { filtersOk = false; console.log("       " + k + ": " + got.join()); } await press("[data-filter=" + k + "]");
    }
    check("each filter shows its own feats, and off it the whole list is back", filtersOk && (await ev(ROWS)).join() === everything.join(), everything.length + " feats");
    check("nothing is cut off at the side", await ev("[].every.call(" + BOOK + ".querySelectorAll('.sb-sheet,.sb-row,.sb-filters'),function(e){return e.scrollWidth<=e.clientWidth+1})"));

    if (CLS === "fighter") {
      check("two tabs, each with one owed", (await ev("[].map.call(" + BOOK + ".querySelectorAll('.sb-tab'),function(b){return b.textContent}).join()")) === "Feats1,Arms1");
      await press("[data-tab=arms]"); check("the Arms tab asks for a fourth weapon", (await ev(HEAD)) === "Master a weapon"); await press("[data-kind=warhammer]"); await sleep(300); await shot("manual_arms_owed"); await press("[data-master]");
      check("it is mastered, and the manual goes back to the feat", await until("stats.mastery_kind_4==='warhammer'") && await until(HEAD + "==='Take a feat'") && await ev(OPEN), await ev(TOAST));
      check("training a fighter has is not offered", !everything.some((x) => /armored$|martial_weapon/.test(x)));
      await press("[data-feat=war_caster]"); await sleep(200); check("War Caster is greyed and says why, with nothing to choose", (await ev(BOOK + ".querySelector('[data-feat=war_caster] .sb-school').textContent")) === "needs spellcasting" && !(await ready()) && !(await ev("!!" + BOOK + ".querySelector('.tm-chip')")));
      await shot("manual_barred");
      await press("[data-feat=tough]"); check("Tough asks for nothing", await ready());
      await press("[data-feat=weapon_master]"); check("Weapon Master waits for its choices", !(await ready()));
      await press("[data-chip='score:str']"); check("still for the weapon", !(await ready()));
      await press("[data-chip='weapon:longbow']"); check("then it is ready", await ready()); await sleep(300); await shot("manual_weapon_master");
      await press("[data-feat=asi]"); await press("[data-chip='points:str']"); await press("[data-chip='points:str']"); check("both points can go on one score", await ready()); await sleep(300); await shot("manual_asi");
      await press("[data-chip='points:str']"); check("a third press takes them back", !(await ready()));
      await press("[data-feat=weapon_master]"); check("choices made before are still there", await ready());
      await ev("TrainingManual.close();1"); await sleep(900); check("closed, it stays closed", !(await ev(OPEN)));
      await backToGame(); check("back in the game: shut, the button shown with 1", !(await ev(OPEN)) && await rail() && (await ev(BADGE)) === "1"); await shot("manual_rail");
      await ev("(function(){stats.training_sessions=500;Object.defineProperty(stats,'quests_finished',{get:function(){return 99},set:function(){},enumerable:true,configurable:true});return 1})()");
      await dossier("codex_levelup"); check("asking for level 5 opens the manual instead", await until(OPEN) && (await ev("Number(stats.character_level)")) === 4 && !(await ev("document.getElementById('main').innerText.indexOf('Take the level')>=0"))); await sleep(400); await backToGame();
      await ev("stats.combat_engaged=true;1"); await key("g"); await sleep(300); check("in a fight it opens to read, and offers nothing", await ev(OPEN) && (await ev(HEAD)) === "Training Manual" && !(await ev("!!" + BOOK + ".querySelector('.sb-cast')"))); await press("[data-kind=club]"); check("not even a change of weapon", !(await ev("!!" + BOOK + ".querySelector('.sb-cast,.tm-chip')"))); await ev("TrainingManual.close();1"); await ev("stats.combat_engaged=false;1");
      const was = await ev("document.getElementById('main').innerText.slice(0,60)"), str = await ev("Number(stats.base_strength)");
      await key("g"); check("G opens it", await until(OPEN));
      await press("[data-feat=weapon_master]"); await press("[data-chip='score:str']"); await press("[data-chip='weapon:longbow']"); await press("[data-take]");
      check("the feat is taken and the manual closes", await until("String(stats.feat_weapon_master)==='true'") && await until("!(" + OPEN + ")")); await sleep(400); await shot("manual_taken"); await sleep(1500);
      check("Strength rose by 1 and the longbow is mastered", (await ev("Number(stats.base_strength)")) === str + 1 && await ev("[1,2,3,4,5].some(function(i){return stats['mastery_kind_'+i]==='longbow'})"));
      check("the page behind is the same one, and the badge is gone", (await ev("document.getElementById('main').innerText.slice(0,60)")) === was && (await ev(BADGE)) === "" && await rail());
      await key("g"); check("it now lists the feat", await until(OPEN) && (await ev(HEAD)) === "Training Manual" && (await ev(ROWS)).join() === "weapon_master"); await sleep(300); await shot("manual_own");
      await press("[data-tab=arms]"); check("five of five mastered", (await ev(BOOK + ".querySelector('.tm-count').textContent")) === "5 of 5" && (await ev(HEAD)) === "Training Manual");
      await press("[data-kind=club]"); check("a change waits for what it replaces", await ev(BOOK + ".querySelector('[data-master]').disabled")); await press("[data-swap='2']"); await sleep(300); await shot("manual_arms_swap"); await press("[data-master]");
      check("the club takes the spear's place, and the manual stays open", await until("stats.mastery_kind_2==='club'") && await until("!!" + BOOK + ".querySelector('.sb-toast')") && await ev(OPEN), await ev(TOAST));
      await press("[data-kind=spear]"); check("no second change before a long rest", !(await ev("!!" + BOOK + ".querySelector('.sb-cast')")) && (await ev(BOOK + ".querySelector('.sb-origin').textContent")) === "You can change one after your next long rest."); await sleep(300); await shot("manual_arms_rest");
    } else {
      check("heavier armor is out of reach", (await ev(BOOK + ".querySelector('[data-feat=heavily_armored] .sb-school').textContent")) === "needs medium armor training");
      await press("[data-feat=skilled]"); const three = await ev("[].slice.call(" + BOOK + ".querySelectorAll('.tm-chip'),0,3).map(function(c){return c.getAttribute('data-chip')})");
      for (const c of three) await press("[data-chip='" + c + "']"); check("three skills, and no fourth", await ready() && await ev("[].filter.call(" + BOOK + ".querySelectorAll('.tm-chip'),function(c){return !c.disabled}).length") === 3); await sleep(300); await shot("manual_skilled");
      await press("[data-feat=fey_touched]"); await sleep(300); await shot("manual_fey");
      await press("[data-feat=skill_expert]"); await press("[data-chip='score:int']"); await press("[data-chip='skills:stealth']"); await sleep(200); check("a filled group brings the next into view", await ev("(function(){var b="+BOOK+",g=b.querySelector('[data-group=expert]').getBoundingClientRect(),s=b.querySelector('.sb-page.right .sb-sheet').getBoundingClientRect();return g.top>=s.top-1&&g.top<s.bottom-30})()")); await press("[data-chip='expert:stealth']"); check("Expertise can go in the skill just chosen", await ready());
      await press("[data-chip='skills:stealth']"); check("and is let go with it", (await ev(BOOK + ".querySelectorAll('[data-chip=\"expert:stealth\"]').length")) === 0 && !(await ready()));
      await press("[data-chip='skills:stealth']"); await press("[data-chip='expert:stealth']"); await sleep(300); await shot("manual_skill_expert"); await press("[data-take]");
      check("taken: Stealth learned, with Expertise", await until("String(stats.feat_skill_expert)==='true'") && await ev("String(stats.skill_stealth)==='true'&&[1,2,3,4].some(function(i){return stats['expertise_'+i]==='Stealth'})")); await sleep(600);
      check("it closes on the dossier", !(await ev(OPEN)) && await ev("document.getElementById('main').innerText.indexOf('MERCENARY RECORD')>=0")); await backToGame();
    }
    check("no alert was raised", (await ev("window.probeAlerts.length")) === 0);
  } finally {
    spawnSync("taskkill", ["/PID", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
    console.log(fails ? fails + " check(s) FAILED" : "finished, no check failed");
  }
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error("ERROR " + e.message); process.exit(1); });
