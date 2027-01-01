#!/usr/bin/env node
/*
 * check_holdings.js -- the rules of web/mygame/holdings.js (the Pellam farm, quests/pellam_farm_phase2.md):
 *   1. a year of weeks with no events pays the player about 6 gold (5 to 8), the tax put-by about a tenth of the farm's net;
 *   2. settling twice on the same day changes nothing (a page refresh never pays twice);
 *   3. 60 days away settles 8 whole weeks at once, the same as settling week by week;
 *   4. the share and the put-by never go negative, and collect() pays what was held once;
 *   5. across many world seeds, a year with a blight at Barleycross pays less than the same year's fair harvest;
 *   Phase 5: the 8 hands Merel covers, a farmhand paying for himself past them, the full farm inside the cap, the barn, the mill rent, the orchard's wait, the yearly tax, the lease;
 *   Phase 4: each animal's yearly band, the full farm under 20 gold, the 40-bushel reserve, haymaking, pigs every year, murrain losses, room limits, produce in kind;
 *   Phase 3: two-field yearly bands, holding pays 5 to 15 percent more, roots are never held, beans feed the soil, ploughing adds a tenth, the decisions are refresh-safe.
 * Run: node tools/check_holdings.js      Exit code 1 if a rule breaks.
 */
"use strict";
const path = require("path"), fs = require("fs"), vm = require("vm");
const ROOT = path.join(__dirname, "..", "web", "mygame");
global.window = global;
for (const f of ["world-data.generated.js", "world.js", "holdings.js"]) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), "utf8"), { filename: f });
const W = global.World, H = global.Holdings;
if (W.setData && global.WORLD_DATA) W.setData(global.WORLD_DATA);

let fails = 0;
const ok = (cond, msg) => { console.log((cond ? "  ok   " : "  FAIL ") + msg); if (!cond) fails++; };

// 1. A year with events off (seed where Barleycross has nothing that year is found below; here: World events switched off by an empty world)
const saveWorld = global.World; global.World = null;
const yr = H.simulate("pellam", 1, 360, 0);
global.World = saveWorld;
const gold = yr.total / 100;
ok(gold >= 5 && gold <= 8, "a plain year pays the player " + gold.toFixed(2) + " gold (want 5 to 8); tax put by " + yr.taxPut + "c; grain stored " + yr.store.grain + " bushels");

// 2. Idempotent settle
const stats = { pf_owned: true, campaign_day: 10, world_seed: 12345 };
H.settle(stats, "pellam");
stats.campaign_day = 40; H.settle(stats, "pellam");
const once = stats.hold_pellam; H.settle(stats, "pellam");
ok(stats.hold_pellam === once, "settling twice on the same day changes nothing");

// 3. 60 days away = 8 weeks, same as week by week (spring into summer, after the sowing week: weeks that earn)
const a = { pf_owned: true, campaign_day: 170, world_seed: 777 }; H.settle(a, "pellam"); a.campaign_day = 230; const nA = H.settle(a, "pellam");
const b = { pf_owned: true, campaign_day: 170, world_seed: 777 }; H.settle(b, "pellam"); for (let d = 177; d <= 230; d += 7) { b.campaign_day = d; H.settle(b, "pellam"); } b.campaign_day = 230; H.settle(b, "pellam");
ok(nA === 8, "60 days away settles " + nA + " weeks (want 8)");
ok(H.state(a, "pellam").held === H.state(b, "pellam").held, "one long absence pays the same as week-by-week visits (" + H.state(a, "pellam").held + "c vs " + H.state(b, "pellam").held + "c)");

// 4. Never negative; collect once
let neg = false;
for (let seed = 1; seed <= 40; seed++) { const st = H.simulate("pellam", 1 + seed * 3, 720, seed * 7919); if (st.held < 0 || st.taxPut < 0 || st.weeks.some(w => w.share < 0 && w.notes.indexOf("tax") < 0)) neg = true; }   // only the tax week may take from the share (Phase 5)
ok(!neg, "no share, put-by or week goes negative over 40 seeds x 2 years");
const c1 = H.collect(a, "pellam"), c2 = H.collect(a, "pellam");
ok(c1 > 0 && c2 === 0 && a.pf_held === 0, "collect pays " + c1 + "c once, then nothing");

// 5. Blight years pay less at harvest
let blightPaid = [], fairPaid = [];
for (let seed = 1; seed <= 300; seed++) {
  for (let y = 0; y < 2; y++) {
    const start = 1 + y * 360, st = H.simulate("pellam", start, 360, seed * 104729);
    // harvest is in the week that holds 1 Scorpio; campaign day 1 is 14 Scorpio, so it falls at the end of the year run
    const harvest = (st.weeks.find(w => w.notes.some(n => /harvest/.test(n) && n !== "bumper_harvest")) || {});
    if (!harvest.notes) continue;
    if (harvest.notes.indexOf("poor_harvest") >= 0) blightPaid.push(harvest.sold); else if (harvest.notes.indexOf("harvest") >= 0) fairPaid.push(harvest.sold);
  }
}
const avg = xs => xs.length ? Math.round(xs.reduce((p, q) => p + q, 0) / xs.length) : 0;
ok(blightPaid.length > 0 && avg(blightPaid) < avg(fairPaid), "poor harvests (" + blightPaid.length + ", avg " + avg(blightPaid) + "c sold) pay less than fair ones (" + fairPaid.length + ", avg " + avg(fairPaid) + "c)");

// ── PHASE 3 (quests/pellam_farm_phase3.md): two fields, crops, work days, holding ──
global.World = null;   // events off: compare the rules, not the luck
const perYear = (o) => H.simulate("pellam", 138, 360 * 3, 0, o).total / 300;   // three farm-years from the first of Aries, gold a year
const twoBarley = perYear({ cleared: true, crops: ["barley", "barley"] });
const twoAll = perYear({ cleared: true, crops: ["barley", "barley"], plough: true, harvest: true, hold: true });
const twoHold = perYear({ cleared: true, crops: ["barley", "barley"], hold: true });
ok(twoBarley >= 9 && twoBarley <= 11, "two fields of barley pay " + twoBarley.toFixed(2) + " gold a year (want 9 to 11)");
ok(twoAll >= 11.5 && twoAll <= 13.5, "with both work days and holding, " + twoAll.toFixed(2) + " gold a year (want 11.5 to 13.5)");
const holdGain = twoHold / twoBarley - 1;
ok(holdGain >= 0.05 && holdGain <= 0.15, "holding the harvest pays " + (holdGain * 100).toFixed(1) + " percent more than selling it (want 5 to 15)");
const roots = H.simulate("pellam", 138, 360, 0, { cleared: true, crops: ["roots", "roots"], hold: true });
ok(roots.holdPot === 0 && !roots.weeks.some(w => w.notes.indexOf("held") >= 0), "roots are never held over winter");
const beans = H.simulate("pellam", 138, 330, 0, { cleared: true, crops: ["barley", "beans"] });
ok(beans.fields[1].size === 1 && beans.fields[1].soil === 1.2, "a bean year brings the weedy half to full size and feeds its soil for next year (size " + beans.fields[1].size + ", soil " + beans.fields[1].soil + ")");
// 225 days from the first of Aries: past the harvest in early Scorpio, with that week still in the last twelve
const plain = H.simulate("pellam", 138, 225, 0, { cleared: true, crops: ["barley", "barley"] }), ploughed = H.simulate("pellam", 138, 225, 0, { cleared: true, crops: ["barley", "barley"], plough: true });
const hv = (st) => st.weeks.filter(w => w.notes.indexOf("harvest") >= 0).reduce((p, w) => p + w.sold, 0);
ok(Math.abs(hv(ploughed) / hv(plain) - 1.1) < 0.02, "the ploughing work day adds about a tenth to the harvest (" + hv(plain) + "c to " + hv(ploughed) + "c)");
// the decisions set values: a refreshed page that repeats the call changes nothing
const d = { pf_owned: true, campaign_day: 140, world_seed: 5 }; H.settle(d, "pellam");
H.clearField(d, "pellam", 0); H.setCrop(d, "pellam", 2, "oats"); H.setHold(d, "pellam", true); H.workDay(d, "pellam", "plough");
const snap = d.hold_pellam;
H.clearField(d, "pellam", 0); H.setCrop(d, "pellam", 2, "oats"); H.setHold(d, "pellam", true); H.workDay(d, "pellam", "plough");
ok(d.hold_pellam === snap, "repeating the farm's decisions on a refreshed page changes nothing");
ok(d.pf_f2_state === "cleared" && d.pf_hold === true && d.pf_plough_open === false, "the decisions reach the scene's stats (weedy half " + d.pf_f2_state + ", hold " + d.pf_hold + ", ploughing still open " + d.pf_plough_open + ")");

// ── PHASE 4 (quests/pellam_farm_phase4.md): livestock, winter feed, losses ──
global.World = null;
const full3 = { cleared: true, crops: ["barley", "barley"], plough: true, harvest: true, hold: true };
const y4 = (stock, extra) => perYear(Object.assign({}, full3, { stock: stock }, extra || {}));
const b4 = y4({});
const band = (label, v, lo, hi) => ok(v - b4 >= lo && v - b4 <= hi, label + " adds " + (v - b4).toFixed(2) + " gold a year (want " + lo + " to " + hi + ")");
band("a milk cow", y4({ cow: 1 }), 1.5, 2.3);
band("an ox (the harvest bonus, less its feed)", y4({ ox: 1 }), 0.3, 0.9);   // 0.3: the guaranteed hard second winter (Phase 6c) doubles its feed one year in three
band("ten sheep", y4({ sheep: 10 }), 1.1, 1.9);
band("two pigs and a sty", y4({ pigs: 2, sty: 1 }), 0.4, 1.0);
band("a gaggle of geese", y4({ geese: 6 }), 0.3, 0.8);
band("hens to two dozen (eggs at a glut price)", y4({ hens: 24 }), 0.6, 1.3);
const all4 = y4({ cow: 1, ox: 1, sheep: 10, pigs: 2, sty: 1, geese: 6, hens: 24 }, { hay: true, lambing: true, slaughter: true });
ok(all4 <= 20, "a fully stocked farm with every work day pays " + all4.toFixed(2) + " gold a year (want at most 20: the cap is reached with Phase 5)");
const cattle = H.simulate("pellam", 138, 360 * 2, 0, Object.assign({}, full3, { stock: { cow: 1, ox: 1 } }));
ok(cattle.store.grain <= 40, "the byre's grain reserve never passes 40 bushels (" + cattle.store.grain + ")");
ok(y4({ cow: 1, ox: 1 }, { hay: true }) > y4({ cow: 1, ox: 1 }), "haymaking saves bought fodder for a cow and an ox");
const pigs3 = H.simulate("pellam", 138, 360 * 3, 0, { stock: { pigs: 2, sty: 1 } });
ok(pigs3.pigsYear === H.yearOf(138 + 360 * 2), "the pigs are bought and slaughtered every year, not only the first (pigsYear " + pigs3.pigsYear + ")");
// murrain kills poultry (events on)
global.World = W;
let lost = 0;
for (let sd = 1; sd <= 300 && !lost; sd++) { const st = H.simulate("pellam", 138, 720, sd * 7919, { stock: { sheep: 10, geese: 6, hens: 24 } }); if (st.hens < 24) lost = sd; }
ok(lost > 0, "a murrain at Barleycross kills some of the poultry (first seen with seed index " + lost + ")");
global.World = null;
// stock limits and refresh safety; produce in kind
const e = { pf_owned: true, campaign_day: 140, world_seed: 5 }; H.settle(e, "pellam");
H.setStock(e, "pellam", "sheep", 15); H.setStock(e, "pellam", "pigs", 2);
ok(e.pf_sheep === 10 && e.pf_pigs === 0, "room limits hold: 15 sheep become 10, and pigs need a sty first (sheep " + e.pf_sheep + ", pigs " + e.pf_pigs + ")");
H.setStock(e, "pellam", "sty", 1); H.setStock(e, "pellam", "pigs", 2); const snap4 = e.hold_pellam; H.setStock(e, "pellam", "pigs", 2);
ok(e.pf_pigs === 2 && e.hold_pellam === snap4, "with a sty the pigs come, and repeating the purchase on a refresh changes nothing");
const f4 = { pf_owned: true, campaign_day: 170, world_seed: 0 }; H.settle(f4, "pellam"); f4.campaign_day = 230; H.settle(f4, "pellam");
const before = f4.pf_held;
ok(H.takeProduce(f4, "pellam", before + 1) === false && f4.pf_held === before, "produce worth more than the waiting share is refused");
H.takeProduce(f4, "pellam", 6);
ok(f4.pf_held === before - 6, "produce taken in kind comes off the waiting share (" + before + "c to " + f4.pf_held + "c)");

// ── PHASE 5 (quests/pellam_farm_phase5.md): labour and hands, land, buildings, the mill, the tax ──
global.World = null;
const days5 = { plough: true, harvest: true, hay: true, lambing: true, slaughter: true };
const p4 = { cleared: true, crops: ["barley", "barley"], hold: true, stock: { cow: 1, ox: 1, sheep: 10, pigs: 2, sty: 1, geese: 6, hens: 24 } };
const big = { cow: 1, ox: 1, sheep: 20, pigs: 2, sty: 1, geese: 12, hens: 24 };
const all5 = (hands) => Object.assign({}, days5, p4, { field3: true, lease: true, barn: true, orchard: true, bees: true, mill: true, stock: big, hands: hands });
const yr5 = (o) => H.simulate("pellam", 138, 360 * 3, 0, Object.assign({}, days5, o)).total / 300;
const L4 = H.labourCover(H.simulate("pellam", 138, 7, 0, p4));
ok(L4.need === 8 && L4.ratio === 1, "a fully stocked Phase 4 farm needs exactly the 8 hands Merel covers (need " + L4.need + ")");
const none5 = yr5(all5({})), one5 = yr5(all5({ farmhand: 1 }));
ok(one5 > none5, "past 8 hands the farm is short and a farmhand pays for himself (" + none5.toFixed(2) + " without, " + one5.toFixed(2) + " with)");
ok(one5 >= 20 && one5 <= 30, "a fully built farm with its farmhand pays " + one5.toFixed(2) + " gold a year (want 20 to 30, the cap)");
const holdNoBarn = yr5({ cleared: true, crops: ["barley", "barley"], hold: true }), holdBarn = yr5({ cleared: true, crops: ["barley", "barley"], hold: true, barn: true });
ok(holdBarn > holdNoBarn, "a barn stops held grain spoiling (" + holdNoBarn.toFixed(2) + " to " + holdBarn.toFixed(2) + ")");
const millGain = yr5({ mill: true }) - yr5({});
ok(Math.abs(millGain - 1.5) < 0.2, "the mill share's rent is the player's alone, about 1.5 gold a year (" + millGain.toFixed(2) + ")");
const orchY1 = H.simulate("pellam", 138, 350, 0, { orchardNew: true }).total, plainY1 = H.simulate("pellam", 138, 350, 0, {}).total;
const orchY2 = H.simulate("pellam", 138, 720, 0, { orchardNew: true }).total, plainY2 = H.simulate("pellam", 138, 720, 0, {}).total;
ok(orchY1 <= plainY1 && orchY2 - plainY2 > 100, "an orchard bears nothing in its first year and pays from its second autumn (year 1 " + (orchY1 - plainY1) + "c, by year 2 " + (orchY2 - plainY2) + "c)");
const taxed = H.simulate("pellam", 138, 360, 0, {});
ok(taxed.lastTax > 0 && taxed.taxPut < 140, "the land tax is assessed and paid once a year in Scorpio, and the put-by starts again (due " + taxed.lastTax + "c, put-by now " + taxed.taxPut + "c)");
const g = { pf_owned: true, campaign_day: 140, world_seed: 5 }; H.settle(g, "pellam");
H.build(g, "pellam", "lease"); H.setStock(g, "pellam", "sheep", 20);
ok(g.pf_sheep === 20, "the grazing lease lets the common take 20 sheep (" + g.pf_sheep + ")");
H.setHands(g, "pellam", "farmhand", 1); H.build(g, "pellam", "barn"); H.build(g, "pellam", "orchard"); H.addField(g, "pellam", false);
const snap5 = g.hold_pellam;
H.setHands(g, "pellam", "farmhand", 1); H.build(g, "pellam", "barn"); H.build(g, "pellam", "orchard"); H.addField(g, "pellam", false);
ok(g.hold_pellam === snap5 && g.pf_fields === 3 && g.pf_farmhand === 1 && g.pf_barn > 1, "hiring, building and the third field are refresh-safe and reach the scene (fields " + g.pf_fields + ", barn " + g.pf_barn + ")");

// ── PHASE 6a (quests/pellam_farm_phase6.md §4-5): the hedge's trampled field and the Garrows' ox; the land tax paid in person ──
const farm6 = () => { const f = { pf_owned: true, campaign_day: 138, world_seed: 0 }; H.settle(f, "pellam"); return f; };
const tr = farm6(), plain6 = farm6(), oxen = farm6();
tr.campaign_day = plain6.campaign_day = oxen.campaign_day = 170;
H.settle(tr, "pellam"); H.settle(plain6, "pellam"); H.settle(oxen, "pellam");
H.trample(tr, "pellam"); const snapT = tr.hold_pellam; H.trample(tr, "pellam");
ok(tr.hold_pellam === snapT, "trample is refresh-safe: a repeat changes nothing");
H.setNeighbourOx(oxen, "pellam", true);
[tr, plain6, oxen].forEach(f => { f.campaign_day = 362; H.settle(f, "pellam"); });
const gT = H.state(tr, "pellam").total, gP = H.state(plain6, "pellam").total, gO = H.state(oxen, "pellam").total;
ok(gT < gP && gO > gP, "a trampled year's harvest comes in smaller and the Garrows' ox makes it bigger (trampled " + gT + "c, plain " + gP + "c, with the ox " + gO + "c)");
const tx = farm6(); tx.campaign_day = 340; H.settle(tx, "pellam");
const shutEarly = tx.pf_tax_open;
tx.campaign_day = 355; H.settle(tx, "pellam");
const openNow = tx.pf_tax_open, full = tx.pf_tax_due;
H.payTax(tx, "pellam", 0.2); const snapTx = tx.hold_pellam; H.payTax(tx, "pellam", 0);
ok(!shutEarly && openNow && full > 0, "the assessor's window opens mid-Scorpio with a bill to pay (due " + full + "c)");
ok(tx.hold_pellam === snapTx && !tx.pf_tax_open && H.state(tx, "pellam").lastTax === Math.round(full * 0.8), "paid in person at a fifth off, once: a repeat changes nothing (paid " + H.state(tx, "pellam").lastTax + "c)");
tx.campaign_day = 400; H.settle(tx, "pellam");
const later = H.state(tx, "pellam").weeks.some(w => w.notes.indexOf("tax") >= 0 && w.d > 355);
ok(!later && H.state(tx, "pellam").lastTax === Math.round(full * 0.8), "the weekly tick skips a year already paid in person");
const away = farm6(); away.campaign_day = 400; H.settle(away, "pellam");
ok(H.state(away, "pellam").lastTax === full, "a year the player is away is paid in full by the weekly tick (" + H.state(away, "pellam").lastTax + "c)");

// ── PHASE 6c (quests/pellam_farm_phase6.md §8): the guaranteed hard winter, and what the farm does with its store ──
const w6 = () => { const f = { pf_owned: true, campaign_day: 138, world_seed: 0 }; H.settle(f, "pellam"); return f; };
const hw1 = w6(); hw1.campaign_day = 420; H.settle(hw1, "pellam");
const firstWinter = hw1.pf_hw_now;
hw1.campaign_day = 780; H.settle(hw1, "pellam");
ok(!firstWinter && hw1.pf_hw_now && !hw1.pf_hw_done, "the farm's first winter is ordinary and its second is a hard one (first " + firstWinter + ", second " + hw1.pf_hw_now + ")");
ok(H.state(hw1, "pellam").weeks.some(w => w.notes.indexOf("hard_winter") >= 0 && w.d >= 768), "the second winter's weeks are marked hard (feed doubled)");
const sellAt = kind => { const f = w6(); f.campaign_day = 780; H.settle(f, "pellam"); const g0 = H.state(f, "pellam").store.grain, h0 = f.pf_held, spare = f.pf_hw_spare;
  H.winterDeal(f, "pellam", kind); const snapW = f.hold_pellam; H.winterDeal(f, "pellam", "dear");
  return { f, g0, spare, gained: f.pf_held - h0, same: f.hold_pellam === snapW, st: H.state(f, "pellam") }; };
const dear = sellAt("dear"), fair = sellAt("fair"), lend = sellAt("lend"), keep = sellAt("keep");
ok(dear.spare > 0 && dear.gained === Math.floor(dear.spare * 20 / 2) && fair.gained === Math.floor(fair.spare * 10 / 2), "half the store sells dear at 20c a bushel or fair at 10c, the player's half to the waiting share (dear " + dear.gained + "c, fair " + fair.gained + "c of " + dear.spare + " bushels)");
ok(dear.same && fair.same && lend.same && keep.same && dear.st.winterKind === "dear" && dear.f.pf_hw_done, "the winter choice is made once a year: a repeat, or a second kind, changes nothing");
ok(keep.st.store.grain === keep.g0 && keep.gained === 0, "keeping it all moves nothing");
ok(lend.st.seedLoan && lend.st.seedLoan.back === Math.round(lend.spare * 1.25), "lending the seed grain books a quarter more to come back (" + (lend.st.seedLoan && lend.st.seedLoan.back) + " bushels for " + lend.spare + ")");
const gBefore = lend.st.store.grain; lend.f.campaign_day = 1110; H.settle(lend.f, "pellam");
ok(!H.state(lend.f, "pellam").seedLoan && H.state(lend.f, "pellam").weeks.concat([]).length > 0 && lend.f.pf_rep_loan_back, "the seed comes back at the next harvest and Merel's report says so");

// ── PHASE 6e (quests/pellam_farm_phase6.md §10): the rick fire ──
let fires = 0; for (let s = 0; s < 400; s++) if (H.fireYd(s, 1) >= 0) fires++;
ok(fires > 70 && fires < 130, "about one farm year in four has a rick fire (" + fires + " of 400 seeds)");
let fs6 = 0; while (H.fireYd(fs6, 1) < 0) fs6++;
const fireDay = 138 + H.fireYd(fs6, 1);
const rf = () => { const f = { pf_owned: true, campaign_day: 138, world_seed: fs6 }; H.settle(f, "pellam"); H.setStock(f, "pellam", "cow", 1); return f; };
const rfAway = rf(); rfAway.campaign_day = fireDay; H.settle(rfAway, "pellam");
const hay0 = H.state(rfAway, "pellam").hay;
rfAway.campaign_day = fireDay + 14; H.settle(rfAway, "pellam");
ok(hay0 > 0 && H.state(rfAway, "pellam").hay === Math.round(hay0 * 0.25 * 10) / 10 && rfAway.pf_rep_rick_fire && !rfAway.pf_fire_now, "a fire with no one there burns three quarters of the hay and Merel's report says so (" + hay0 + " to " + H.state(rfAway, "pellam").hay + ")");
const rfHere = rf(); rfHere.campaign_day = fireDay - 7; H.settle(rfHere, "pellam");
H.meetFire(rfHere, "pellam"); const early = rfHere.pf_fire_now; rfHere.campaign_day = fireDay; H.settle(rfHere, "pellam");
const hayH = H.state(rfHere, "pellam").hay;
// the night crosses into the next week: the fire is met before the farm settles, and the weekly tick leaves it to the scene
rfHere.campaign_day = fireDay + 7; H.meetFire(rfHere, "pellam"); H.settle(rfHere, "pellam");
const now = rfHere.pf_fire_now && !rfHere.pf_rep_rick_fire && H.state(rfHere, "pellam").hay === hayH;
H.rickFire(rfHere, "pellam", 0.25); const snapF = rfHere.hold_pellam; H.rickFire(rfHere, "pellam", 0.75);
ok(!early && now && rfHere.hold_pellam === snapF && H.state(rfHere, "pellam").hay === Math.round(hayH * 0.75 * 10) / 10 && !rfHere.pf_fire_now, "met on waking (even a week on, before the farm settles), the fire burns the share the scene passes, once (" + hayH + " to " + H.state(rfHere, "pellam").hay + ")");
rfHere.campaign_day = fireDay + 14; H.settle(rfHere, "pellam");
ok(!rfHere.pf_rep_rick_fire && H.state(rfHere, "pellam").hay === Math.round(hayH * 0.75 * 10) / 10, "the weekly tick skips a fire already met in person");
const bare = { pf_owned: true, campaign_day: 138, world_seed: fs6 }; H.settle(bare, "pellam"); bare.campaign_day = fireDay; H.settle(bare, "pellam"); H.meetFire(bare, "pellam");
ok(!bare.pf_fire_now && (bare.campaign_day = fireDay + 14, H.settle(bare, "pellam"), !bare.pf_rep_rick_fire), "a farm with no hay has no rick to burn");

// ── PHASE 6e: the lost ewe ──
let ewes = 0; for (let s = 0; s < 400; s++) if (H.eweYd(s, 1) >= 0) ewes++;
ok(ewes > 70 && ewes < 130, "about one farm year in four loses a ewe at lambing (" + ewes + " of 400 seeds)");
let es = 1; while (H.eweYd(es, 1) < 0) es++;
const eweDay = 138 + H.eweYd(es, 1);
const flock = () => { const f = { pf_owned: true, campaign_day: 138, world_seed: es }; H.settle(f, "pellam"); H.setStock(f, "pellam", "sheep", 10); return f; };
const ewAway = flock(); ewAway.campaign_day = eweDay; H.settle(ewAway, "pellam");
const ewNow = ewAway.pf_ewe_now; ewAway.campaign_day = eweDay + 14; H.settle(ewAway, "pellam");
ok(ewNow && ewAway.pf_sheep === 9 && ewAway.pf_rep_ewe_lost && !ewAway.pf_ewe_now, "unmet, the lost ewe dies and Merel's report says so (10 to " + ewAway.pf_sheep + ")");
const lambsAt = kind => { const f = flock(); f.campaign_day = eweDay; H.settle(f, "pellam"); H.lostEwe(f, "pellam", kind); const snap = f.hold_pellam; H.lostEwe(f, "pellam", "ewe");
  const same = f.hold_pellam === snap; f.campaign_day = 138 + 250; H.settle(f, "pellam"); return { f, same, inc: H.state(f, "pellam").weeks.filter(w => w.notes.indexOf("lambs") >= 0).map(w => w.sold)[0] }; };
const eBoth = lambsAt("both"), eLamb = lambsAt("lamb"), eEwe = lambsAt("ewe");
ok(eBoth.same && eLamb.same && eEwe.same && !eBoth.f.pf_rep_ewe_lost, "met in person, what came of it is set once: a repeat changes nothing, and the weekly tick leaves it alone");
ok(eBoth.f.pf_sheep === 10 && eLamb.f.pf_sheep === 10 && eEwe.f.pf_sheep === 9 && eLamb.inc < eBoth.inc, "saved costs nothing, a lost lamb sells one fewer in autumn, a lost ewe leaves nine (autumn week " + eBoth.inc + "c, " + eLamb.inc + "c)");
const noFlock = { pf_owned: true, campaign_day: 138, world_seed: es }; H.settle(noFlock, "pellam"); noFlock.campaign_day = eweDay; H.settle(noFlock, "pellam");
ok(!noFlock.pf_ewe_now, "a farm with no sheep has no ewe to lose");

// ── FARM DESK (previewDesk / applyDeskOrder) ──
const dk = { pf_owned: true, campaign_day: 148, world_seed: 7, gold: 10, silver: 0, copper: 0, pf_loft_decent: false, pf_loft_ready_day: 0, pf_cottage: false, pf_cottage_ready_day: 0, met_hob: false, met_wat: false, met_davy: false, pf_hold_talked: false };
H.settle(dk, "pellam");
const dkSt = H.state(dk, "pellam"); dkSt.held = 50; dk.hold_pellam = JSON.stringify(dkSt); H.settle(dk, "pellam");
const dkOrder = {
  collect: true,
  crops: { 1: "oats" },
  hold: true,
  clearPay: true,
  stock: { hens: 18, sty: 1, pigs: 2, cow: 1, sheep: 5 },
  hands: { farmhand: 1, shepherd: 1 },
  build: { barn: true, loft: true },
  produce: { farm_eggs: 3, cheese: 2 }
};
const pr = H.previewDesk(dk, "pellam", dkOrder);
// Cash out: clearPay 40 + hens 9 + sty 5 + pigs 10 + cow 200 + sheep 125 + barn 300 + loft 150 = 839c
// Produce: 3*2 + 2*2 = 10c out of 50c held -> collect 40c -> net = 40 - 839 = -799c
ok(pr.ok && pr.cashOut === 839 && pr.produceCost === 10 && pr.collectAmt === 40 && pr.netCoin === -799, "Farm Desk preview totals coin, produce and collection accurately (net " + pr.netCoin + "c)");
ok(pr.stories.hob && pr.stories.davy && pr.stories.hold && pr.stories.barn && pr.stories.loft, "Farm Desk preview flags first-time intros and builds");
dk.pf_desk_order = JSON.stringify(dkOrder);
const appliedOk = H.applyDeskOrder(dk, "pellam");
ok(appliedOk && dk.pf_desk_net === -799 && dk.pf_desk_p_eggs === 3 && dk.pf_desk_p_cheese === 2 && dk.pf_held === 0 && dk.pf_cow === 1 && dk.pf_sheep === 5 && dk.pf_pigs === 2 && dk.pf_farmhand === 1 && dk.pf_shepherd === 1 && dk.pf_barn === 169 && dk.pf_loft_ready_day === 151 && dk.met_hob && dk.met_davy && dk.pf_hold_talked, "Farm Desk applyDeskOrder commits all staged changes cleanly");
const poor = H.previewDesk({ pf_owned: true, campaign_day: 148, world_seed: 7, gold: 0, silver: 1, copper: 0, hold_pellam: dk.hold_pellam }, "pellam", { build: { cottage: true } });
ok(!poor.ok && /Short/.test(poor.error), "Farm Desk refuses unaffordable orders");

// ── AUTONOMOUS MANAGEMENT (Merel's judgement while the player is away) ──
global.World = null;
const autoFarm = { pf_owned: true, campaign_day: 130, world_seed: 5 };
H.settle(autoFarm, "pellam");
H.clearField(autoFarm, "pellam", 0);   // cleared with no crop order left behind
autoFarm.campaign_day = 150;           // past Year 1 sowing (1 Aries = day 138)
H.settle(autoFarm, "pellam");
const y1Crop = autoFarm.pf_f2_crop, y1Broke = autoFarm.pf_rep_broke_beans;
H.markSeen(autoFarm, "pellam");
autoFarm.campaign_day = 510;           // past Year 2 sowing (1 Aries = day 498)
H.settle(autoFarm, "pellam");
ok(y1Crop === "beans" && y1Broke && autoFarm.pf_f2_crop === "barley" && autoFarm.pf_rep_rotated && H.state(autoFarm, "pellam").fields[1].size === 1, "away past sowing, Merel puts newly cleared thin ground into beans then rotates it to barley (yr1 " + y1Crop + ", yr2 " + autoFarm.pf_f2_crop + ")");
const explicitBeans = { pf_owned: true, campaign_day: 130, world_seed: 5 };
H.settle(explicitBeans, "pellam");
H.setCrop(explicitBeans, "pellam", 1, "beans");
explicitBeans.campaign_day = 250; H.settle(explicitBeans, "pellam");
H.setCrop(explicitBeans, "pellam", 1, "beans");   // after spring, player explicitly plans beans again for next year
explicitBeans.campaign_day = 510; H.settle(explicitBeans, "pellam");
ok(explicitBeans.pf_f1_crop === "beans", "an explicit player crop order overrides Merel's auto-rotation");
const coop = { pf_owned: true, campaign_day: 130, world_seed: 5 };
H.settle(coop, "pellam");
const cSt = H.state(coop, "pellam"); cSt.hens = 9; coop.hold_pellam = JSON.stringify(cSt);
coop.campaign_day = 150; H.settle(coop, "pellam");
ok(coop.pf_hens === 12 && coop.pf_rep_restocked, "Merel restocks a thinned yard coop back up to a dozen at spring sowing (hens " + coop.pf_hens + ")");

// Freight runs start on opening day, regardless of the first visit or when the panel opens.
{
  const id = "merriden_yard", jars = { Spring: 24, Summer: 26, Autumn: 28, Winter: 18 };
  const verify = require("assert").strict;
  for (let start = 8; start < 368; start++) {
    for (let outcomes = 0; outcomes < 8; outcomes++) {
      const s = { ba_yo_owned: true, ba_yo_open_day: start, campaign_day: start - 7,
        ba_yo_spare: !!(outcomes & 1), ba_yo_shared: !!(outcomes & 2), ba_yo_dividers: !!(outcomes & 4) };
      const away = { ...s };
      verify.equal(H.settle(s, id), 0);
      verify.equal(s.ba_yo_next, start + 7);
      s.campaign_day = start + 6;
      verify.equal(H.collect(s, id), 0);
      let net = 0, received = 0;
      for (let i = 0; i < 51; i++) {
        const d = start + 7 * i, qty = jars[H.seasonOf(d)];
        const adjustment = i ? 0 : (s.ba_yo_spare ? 8 : 0) - (s.ba_yo_shared ? 0 : 6) - (s.ba_yo_dividers ? 0 : 8);
        net += qty * 2 - 8 + adjustment;
        if (i < 3) {
          s.campaign_day = d + 7;
          verify.equal(H.settle(s, id), 1);
          const run = H.state(s, id).weeks[i];
          verify.equal(run.net, run.margot + run.share);
          verify.equal(run.jars, qty);
          received += H.collect(s, id);
          verify.equal(received, Math.floor(net * 7 / 10));
          verify.equal(H.collect(s, id), 0);
        }
      }
      away.campaign_day = s.campaign_day = start + 360;
      verify.equal(H.settle(away, id), 51);
      verify.equal(H.settle(away, id), 0);
      verify.equal(away.ba_yo_rep_weeks, 51);
      verify.equal(away.ba_yo_held, Math.floor(net * 7 / 10));
      verify.equal(H.collect(s, id) + received, away.ba_yo_held);
      verify.equal(H.state(s, id).reserve, 500);
      verify.equal(H.state(s, id).carry, (net * 7) % 10);
      H.markSeen(away, id);
      verify.equal(away.ba_yo_rep_weeks, 0);
      verify.equal(H.collect(away, id), Math.floor(net * 7 / 10));
    }
  }
  const both = { campaign_day: 1, ba_yo_owned: true, ba_yo_open_day: 8, pf_owned: true, world_seed: 7 };
  H.settle(both, "pellam");
  both.campaign_day = 29;
  H.settle(both, "pellam");
  const farm = both.hold_pellam;
  verify.ok(H.collect(both, id) > 0);
  verify.equal(both.hold_pellam, farm);
  ok(true, "Freight: 360 start days, eight outcomes, delayed settlement, collections and independent farm.");
}
console.log(fails ? "\ncheck_holdings: " + fails + " rule(s) broken" : "\ncheck_holdings: all rules hold");
process.exit(fails ? 1 : 0);
