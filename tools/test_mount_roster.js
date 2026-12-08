// test_mount_roster.js -- checks the mount roster (web/mygame/mount-data.js MountRoster; MECHANIC_IDEAS.md, "Mount roster", piece C1, 2026-12-08).
// The stats start as a new character's (every *create in startup.txt), then mounts are packed, swapped and worked on through withRecord.
// Run: node tools/test_mount_roster.js
const fs = require("fs"), path = require("path");
const GAME = path.join(__dirname, "..", "web", "mygame");
global.window = global;
require(path.join(GAME, "mount-data.js"));
require(path.join(GAME, "overworld-data.js"));
const R = global.MountRoster, O = global.Overworld;

function fresh() {
  const s = {};
  fs.readFileSync(path.join(GAME, "scenes", "startup.txt"), "utf8").split(/\r?\n/).forEach((l) => {
    const m = l.match(/^\*create (\w+) (.+)$/);
    if (!m) return;
    const v = m[2].trim();
    s[m[1]] = v === "true" ? true : v === "false" ? false : /^".*"$/.test(v) ? v.slice(1, -1) : (isNaN(Number(v)) ? v : Number(v));
  });
  return s;
}
let pass = 0, fail = 0;
function eq(what, got, want) {
  if (JSON.stringify(got) === JSON.stringify(want)) pass++;
  else { fail++; console.log("FAIL " + what + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want)); }
}

const s = fresh();
const bagIds = Object.keys(s).filter((k) => k.indexOf("stow_saddlebags_") === 0).map((k) => k.slice(16));
const A = bagIds[0], B = bagIds[1];
eq("a new character owns no mount", R.count(s), 0);
eq("stash with an empty slot", R.stash(s), false);

// Moss, with the player, bags holding 3 of A
Object.assign(s, { has_horse: true, horse_name: "Moss", horse_sex: "mare", horse_bond: 7, horse_coat: "bay" });
s["stow_saddlebags_" + A] = 3;
eq("Moss owned", R.count(s), 1);
eq("stash Moss", R.stash(s), true);
eq("slot empty after stash", [s.has_horse, s.horse_name, s.horse_bond, s.horse_at, R.slotFull(s)], [false, "", 0, "", false]);
eq("Moss's bags left the stats", s["stow_saddlebags_" + A], 0);
eq("still one mount owned", R.count(s), 1);
let list = R.list(s);
eq("Moss's record", [list[0].name, list[0].bond, list[0].coat, list[0].with, list[0].bags], ["Moss", 7, "bay", true, { [A]: 3 }]);
eq("slot words reset to the horse's", [s.horse_kind, s.mount_noun, s.horse_pace], ["horse", "horse", 50]);

// Bramble bought into the empty slot, bags holding 1 of B
Object.assign(s, { has_horse: true, horse_name: "Bramble", horse_sex: "gelding", horse_sub: "he", horse_bond: 1 });
s["stow_saddlebags_" + B] = 1;
eq("two owned", R.count(s), 2);
eq("bring Moss out", R.bringOut(s, 0), true);
eq("Moss in the slot", [s.horse_name, s.horse_bond, s.has_horse, s["stow_saddlebags_" + A], s["stow_saddlebags_" + B]], ["Moss", 7, true, 3, 0]);
list = R.list(s);
eq("Bramble in the roster with his bags", [list.length, list[0].name, list[0].sub, list[0].bags], [1, "Bramble", "he", { [B]: 1 }]);
eq("bring out a record that is not there", R.bringOut(s, 5), false);

// Bramble left at the Timbermouth stable on day 12 (found), today day 20: the fee and the hold read his record, not Moss's
Object.assign(list[0], { with: false, at: "tm", where: "tm", state: "stable", stable_why: "found", stable_day: 12, known: true });
R.save(s, list);
s.campaign_day = 20;
const fee = R.withRecord(s, R.list(s)[0], (t) => O.horseFee(t));
eq("Bramble's fee: 8 days at 2c + the finder's 50", fee, 66);
eq("Bramble's hold: 2 days left", R.withRecord(s, R.list(s)[0], (t) => O.horseHoldLeft(t)), 2);

// withRecord: changes to the animal go into the record, other stats onto the real stats, and the slot is untouched
list = R.list(s);
R.withRecord(s, list[0], (t) => { t.horse_bond = 4; t["stow_saddlebags_" + B] = 0; t["stow_saddlebags_" + A] = 2; t.horse_toast = "a notice"; t.has_horse = true; });
eq("record changed", [list[0].bond, list[0].bags, list[0].with], [4, { [A]: 2 }, true]);
eq("notice reached the stats", s.horse_toast, "a notice");
eq("slot untouched", [s.horse_name, s.horse_bond, s.has_horse, s["stow_saddlebags_" + A], s["stow_saddlebags_" + B]], ["Moss", 7, true, 3, 0]);

R.save(s, list);
eq("max is 3", R.MAX, 3);

// C2: the roster's nights (overworld-data.js rosterNights)
const n = fresh();
Object.assign(n, { campaign_day: 30, has_horse: true, horse_name: "Moss" });   // Moss rides with the player all along
R.save(n, [
  // Bramble: at the Timbermouth stable since day 12, hold over (10 days): sold tonight, his bags with him
  { name: "Bramble", kind: "horse", sex: "gelding", with: false, at: "tm", where: "tm", state: "stable", stable_why: "found", stable_day: 12, known: true, bond: 3, bags: { [A]: 2 } },
  // Wren: tethered at Ashstone Barrow since day 20 at bond 1: past her graze limit (2 days), so tonight she wanders to the nearest stable
  { name: "Wren", kind: "horse", sex: "mare", with: false, at: "bx", where: "bx", lost_at: "bx", state: "", left_day: 20, bond: 1, bags: {} },
  // Sorrel: tethered at the barrow since day 29, bond 8: one night, nothing happens but the neglect count
  { name: "Sorrel", kind: "horse", sex: "mare", with: false, at: "bx", where: "bx", lost_at: "bx", state: "", left_day: 29, bond: 8, bags: { [B]: 1 } }
]);
O.rosterNights(n, 100, 100, 100, 100);
const after = R.list(n), by = (nm) => after.find((r) => r.name === nm);
eq("Bramble sold and gone from the roster", [after.length, !!by("Bramble")], [2, false]);
eq("the sale notice names Bramble", /has sold Bramble/.test(n.horse_toast), true);
eq("Wren at a stable now, found", [by("Wren").state, by("Wren").stable_why, by("Wren").at !== "bx", by("Wren").stable_day], ["stable", "found", true, 30]);
eq("Sorrel still tethered with her bags", [by("Sorrel").state, by("Sorrel").at, by("Sorrel").bags], ["", "bx", { [B]: 1 }]);
eq("Moss untouched", [n.has_horse, n.horse_name, n.horse_at], [true, "Moss", ""]);
// a second sale on the same night joins the first notice
const m = fresh();
Object.assign(m, { campaign_day: 30, horse_toast: "The stable at Langston has sold Ash." });
R.save(m, [{ name: "Bramble", kind: "horse", with: false, at: "tm", where: "tm", state: "stable", stable_why: "found", stable_day: 12, bags: {} }]);
O.rosterNights(m, 50, 50, 50, 50);
eq("two notices kept", m.horse_toast, "The stable at Langston has sold Ash. The stable at Timbermouth has sold Bramble.");
eq("roster empty, stat cleared", m.mount_roster, "");
// the rolls are drawn from the night's, the same each time
const r1 = fresh(), r2 = fresh();
[r1, r2].forEach((x) => { Object.assign(x, { campaign_day: 40 }); R.save(x, [{ name: "Wren", kind: "horse", with: false, at: "bx", where: "bx", lost_at: "bx", state: "", left_day: 39, bond: 4, bags: {} }]); O.rosterNights(x, 3, 60, 10, 90); });
eq("same rolls, same night", r1.mount_roster, r2.mount_roster);
// C5: boarding at a stable, paid ahead (overworld-data.js boardRate, boardLeft, horseFee, horseHoldLeft, boardNotice)
const b = fresh();
eq("Timbermouth's stable asks 2 a day for a horse", O.boardRate(b, "tm"), 2);
eq("no stable on a wild tile", O.boardRate(b, "bx"), 0);
Object.assign(b, { campaign_day: 10, has_horse: false, horse_name: "Moss", horse_obj: "her", horse_at: "tm", horse_where: "tm", horse_state: "stable", horse_stable_why: "boarded", horse_known: true, horse_stable_day: 10, horse_paid_to: 17, horse_board_note: 0 });
eq("a week paid: 7 days left", O.boardLeft(b), 7);
b.campaign_day = 13;
eq("taken out early: 4 days handed back", O.horseFee(b), -8);
b.campaign_day = 17;
eq("on the last paid day nothing is owed", O.horseFee(b), 0);
b.campaign_day = 20;
eq("3 days past: 3 days owed", O.horseFee(b), 6);
eq("held 30 days past the paid ones", O.horseHoldLeft(b), 27);
const nb = fresh();
Object.assign(nb, { campaign_day: 15, horse_name: "Moss", horse_obj: "her", horse_at: "tm", horse_state: "stable", horse_stable_why: "boarded", horse_known: true, horse_paid_to: 17, horse_board_note: 0 });
O.horseNight(nb, 100, 100, 100, 100);
eq("two days left: the notice", nb.horse_toast, "The board you paid for Moss at the stable at Timbermouth runs out in 2 days.");
nb.horse_toast = ""; nb.campaign_day = 16; O.horseNight(nb, 100, 100, 100, 100);
eq("the low notice goes out once", nb.horse_toast, "");
nb.campaign_day = 20; O.horseNight(nb, 100, 100, 100, 100);
eq("run out: the second notice", /has run out. The stable holds her 30 more days, then sells her./.test(nb.horse_toast), true);
nb.horse_toast = ""; nb.campaign_day = 47; O.horseNight(nb, 100, 100, 100, 100);
eq("still held on day 47", [nb.horse_state, nb.horse_toast], ["stable", ""]);
nb.campaign_day = 48; O.horseNight(nb, 100, 100, 100, 100);
eq("sold on day 48", [nb.horse_state, /has sold Moss/.test(nb.horse_toast), nb.horse_paid_to, nb.horse_board_note], ["", true, 0, 0]);
// a boarded mount in the roster keeps its paid days through the record
const rb = fresh();
Object.assign(rb, { campaign_day: 15 });
R.save(rb, [{ name: "Ash", kind: "horse", obj: "him", with: false, at: "tm", where: "tm", state: "stable", stable_why: "boarded", known: true, paid_to: 17, board_note: 0, bags: {} }]);
O.rosterNights(rb, 100, 100, 100, 100);
eq("roster mount: low notice and note kept", [/Ash at the stable at Timbermouth runs out in 2 days/.test(rb.horse_toast), R.list(rb)[0].board_note], [true, 1]);
eq("the slot is untouched", [rb.horse_name, rb.horse_paid_to], ["", 0]);
// C5b: board sent ahead from another stable (overworld-data.js postTargets, postCost, postBoard)
const pb = fresh();
Object.assign(pb, { campaign_day: 20, ow_pos: "lg", has_horse: false, horse_name: "Moss", horse_obj: "her", horse_at: "tm", horse_where: "tm", horse_state: "stable", horse_stable_why: "boarded", horse_known: true, horse_paid_to: 18, horse_board_note: 2 });
R.save(pb, [{ name: "Ash", kind: "horse", with: false, at: "lg", where: "lg", state: "stable", stable_why: "boarded", known: true, paid_to: 21, board_note: 1, bags: {} },
  { name: "Wren", kind: "horse", with: false, at: "bx", where: "bx", lost_at: "bx", state: "", left_day: 19, bond: 4, bags: {} }]);
const pts = O.postTargets(pb, "lg");
eq("two boarded mounts listed, Wren left out", pts.map((p) => [p.name, p.place, p.left, p.fee]), [["Moss", "Timbermouth", -2, 10], ["Ash", "Langston", 1, 0]]);
eq("no post from a wild tile", O.postTargets(pb, "bx").length, 0);
eq("a week for Moss: 14c board and 10c post", O.postCost(pb, "lg", 1, 7), 24);
eq("a week for Ash here: no post fee", O.postCost(pb, "lg", 2, 7), 14);
O.postBoard(pb, "lg", 1, 7);
eq("Moss paid through day 25, notices start again", [pb.horse_paid_to, pb.horse_board_note, O.boardLeft(pb)], [25, 0, 5]);
O.postBoard(pb, "lg", 2, 30);
const ash = R.list(pb)[0];
eq("Ash paid through day 51 in the roster", [ash.name, ash.paid_to, ash.board_note], ["Ash", 51, 0]);
eq("Wren untouched", R.list(pb)[1].state, "");
// C6: the player's homes (overworld-data.js HOMES, homeAt, homeFree)
const h = fresh();
Object.assign(h, { campaign_day: 30 });
eq("no home before the deed and the mews", [O.homeAt(h, "pv"), O.homeAt(h, "fv")], [null, null]);
h.mw_holding_owned = true; eq("the deed alone has no mews", O.homeAt(h, "pv"), null);
h.mw_holding_stable_upgrade = true; h.pf_owned = true;
eq("mews and byre", [O.homeAt(h, "pv").name, O.homeAt(h, "fv").name, O.homeFree(h, "pv"), O.homeFree(h, "fv"), O.homeFree(h, "tm")], ["your mews on Lantern Lane", "the byre at the Pellam farm", 2, 2, 0]);
Object.assign(h, { horse_name: "Moss", horse_at: "pv", horse_where: "pv", horse_state: "stable", horse_stable_why: "home", horse_known: true, horse_stable_day: 20, horse_bond: 7 });
R.save(h, [{ name: "Ash", kind: "horse", with: false, at: "pv", where: "pv", state: "stable", stable_why: "home", known: true, stable_day: 25, bags: {} }]);
eq("both mews stalls taken", O.homeFree(h, "pv"), 0);
eq("the lane boy's 10 days for Moss", O.horseFee(h), 10);
eq("never sold", O.horseHoldLeft(h), Infinity);
h.campaign_day = 400; O.horseNight(h, 100, 100, 100, 100); O.rosterNights(h, 100, 100, 100, 100);
eq("a year on, both still there, bond kept", [h.horse_state, h.horse_bond, R.list(h).length, h.horse_toast], ["stable", 7, 1, ""]);
Object.assign(h, { horse_at: "fv", horse_where: "fv", horse_stable_day: 390 });
eq("the farm's byre is free", O.horseFee(h), 0);
// C7: sending for a mount (overworld-data.js sendTargets, sendMount, sentNight)
const sd = fresh();
Object.assign(sd, { campaign_day: 20, mw_holding_owned: true, mw_holding_stable_upgrade: true, pf_owned: true,
  has_horse: false, horse_name: "Moss", horse_obj: "her", horse_at: "tm", horse_where: "tm", horse_lost_at: "tm", horse_state: "stable", horse_stable_why: "boarded", horse_known: true, horse_paid_to: 25 });
R.save(sd, [{ name: "Ash", kind: "horse", obj: "him", with: false, at: "fv", where: "fv", state: "stable", stable_why: "home", known: true, stable_day: 10, bags: {} },
  { name: "Wren", kind: "horse", with: false, at: "tm", where: "tm", state: "stable", stable_why: "found", known: true, stable_day: 19, bags: {} }]);
const st = O.sendTargets(sd, "lg");
eq("Moss and Ash can be sent for, Wren (found) cannot", st.map((p) => [p.name, p.place]), [["Moss", "the stable at Timbermouth"], ["Ash", "the byre at the Pellam farm"]]);
eq("Moss: here, the mews, the farm (fees less 10c unused board)", st[0].dests.map((d) => [d.tile, d.home, d.days, d.cost]), [["lg", false, 2, 20], ["pv", true, 2, 20], ["fv", true, 1, 10]]);
eq("Ash: here or the mews, never back to the farm", st[1].dests.map((d) => [d.tile, d.days, d.cost]), [["lg", 2, 30], ["pv", 2, 30]]);
eq("nothing from a wild tile", O.sendTargets(sd, "bx").length, 0);
O.sendMount(sd, "lg", 1, 2);
eq("Moss on the road to the mews", [sd.horse_state, sd.horse_at, sd.horse_where, sd.horse_arrive_day, sd.horse_send_home], ["sent", "pv", "pv", 22, true]);
eq("a mews stall is spoken for", O.homeFree(sd, "pv"), 1);
O.sendMount(sd, "lg", 1, 1);
eq("Ash on the road to Langston (now first in the list)", [R.list(sd)[0].state, R.list(sd)[0].at, R.list(sd)[0].arrive_day, R.list(sd)[0].send_home], ["sent", "lg", 22, false]);
sd.campaign_day = 21; O.horseNight(sd, 100, 100, 100, 100); O.rosterNights(sd, 100, 100, 100, 100);
eq("still on the road on day 21, no neglect", [sd.horse_state, R.list(sd)[0].state, sd.horse_toast || ""], ["sent", "sent", ""]);
sd.campaign_day = 22; O.horseNight(sd, 100, 100, 100, 100); O.rosterNights(sd, 100, 100, 100, 100);
eq("Moss in the mews", [sd.horse_state, sd.horse_stable_why, sd.horse_at], ["stable", "home", "pv"]);
const ashR = R.list(sd)[0];
eq("Ash boarded at Langston from day 22", [ashR.state, ashR.stable_why, ashR.paid_to, ashR.board_note], ["stable", "boarded", 22, 2]);
eq("both arrival notices", sd.horse_toast, "Moss has reached your mews on Lantern Lane. Ash has reached the stable at Langston.");
// C8: leading a second mount (mount-data.js syncLed, takeLead, leaveLed, releadHere; overworld-data.js travelPlan)
const ld = fresh();
Object.assign(ld, { campaign_day: 30, has_horse: true, horse_name: "Bramble", horse_bond: 7 });
R.save(ld, [{ name: "Ash", kind: "horse", with: false, at: "lg", where: "lg", lost_at: "lg", state: "", left_day: 29, bond: 4, bags: {} }]);
eq("lead the tethered one", [R.takeLead(ld, 0), ld.mount_led_name, ld.mount_led_trust, R.list(ld)[0].with, R.list(ld)[0].at], [true, "Ash", false, true, ""]);
eq("only one led", R.takeLead(ld, 0), false);
global.stats = ld;
const solo = fresh(); Object.assign(solo, { has_horse: true, horse_bond: 7 });
global.stats = solo; const pSolo = O.travelPlan("lg", "tm", 600, true, false, true, true, 0);
global.stats = ld; const pLed = O.travelPlan("lg", "tm", 600, true, false, true, true, 0);
eq("leading: untrusted pace and the road drag", [pSolo.walkMinutes, pLed.walkMinutes], [32 * 10, 32 * Math.round(12 * 1.1)]);
R.list(ld)[0].bond = 6; const L2 = R.list(ld); L2[0].bond = 6; R.save(ld, L2); R.syncLed(ld);
eq("both trusted: the trusted pace, still the drag", O.travelPlan("lg", "tm", 600, true, false, true, true, 0).walkMinutes, 32 * 11);
global.stats = undefined;
// an entrance: both left, the led one marked to come back on the lead
Object.assign(ld, { ow_pos: "tm" });
R.leaveLed(ld, "tm", true);
eq("left at the entrance", [ld.mount_led_name, R.list(ld)[0].with, R.list(ld)[0].at, R.list(ld)[0].relead], ["", false, "tm", true]);
eq("back on the lead with the ridden one", [R.releadHere(ld, "tm"), ld.mount_led_name, R.list(ld)[0].relead], ["Ash", "Ash", undefined]);
R.leaveLed(ld, "tm", false);
eq("let go: no relead", [R.releadHere(ld, "tm"), ld.mount_led_name], ["", ""]);
// the ridden one kept by a stable: the led one is ridden
R.takeLead(ld, 0); Object.assign(ld, { has_horse: false, horse_at: "tm", horse_state: "stable", horse_stable_why: "kept" });
R.syncLed(ld);
eq("led one ridden, kept one in the roster", [ld.has_horse, ld.horse_name, ld.mount_led_name, R.list(ld)[0].name, R.list(ld)[0].state], [true, "Ash", "", "Bramble", "stable"]);
// leading one out of a stable that kept it halves the bond
R.save(ld, R.list(ld).map((r) => Object.assign(r, { at: "tm", bond: 7 })));
R.takeLead(ld, 0);
eq("kept one led out at half bond", [ld.mount_led_name, R.list(ld)[0].bond, R.list(ld)[0].state], ["Bramble", 3, ""]);
// C8b: the led mount's bags (stow_lead_bags_*), switching, bolting
const lb = fresh();
Object.assign(lb, { campaign_day: 30, has_horse: true, horse_name: "Bramble", horse_bond: 7 });
lb["stow_saddlebags_" + A] = 2;
R.save(lb, [{ name: "Ash", kind: "horse", with: false, at: "lg", where: "lg", lost_at: "lg", state: "", bond: 5, bags: { [B]: 3 } }]);
R.takeLead(lb, 0);
eq("Ash's bags in reach", [lb["stow_lead_bags_" + B], R.list(lb)[0].bags, lb.mount_led_on, lb.mount_led_kind], [3, {}, true, "horse"]);
R.switchLed(lb);
eq("switched: ride Ash, lead Bramble, bags follow", [lb.horse_name, lb.has_horse, lb.horse_bond, lb["stow_saddlebags_" + B], lb["stow_saddlebags_" + A], lb.mount_led_name, lb["stow_lead_bags_" + A], lb["stow_lead_bags_" + B]], ["Ash", true, 5, 3, 0, "Bramble", 2, 0]);
R.switchLed(lb);
eq("and back", [lb.horse_name, lb["stow_saddlebags_" + A], lb.mount_led_name, lb["stow_lead_bags_" + B]], ["Bramble", 2, "Ash", 3]);
eq("Ash bolts near Langston", R.boltLed(lb, "lg"), "Ash");
const ab = R.list(lb)[0];
eq("loose, known, bags with her", [ab.with, ab.state, ab.lost_at, ab.known, ab.bags, lb["stow_lead_bags_" + B], lb.mount_led_on], [false, "bolted", "lg", true, { [B]: 3 }, 0, false]);
eq("on that tile she is named for the swap, so the search can find her", R.hereName(lb, "lg"), "Ash");

// Breeds (mount-data.js pony, cob, courser): the road pace from the row, and off the road the row's rough percent in place of the ground's 200
// (wf -> sj is 4 miles of pathless forest; lg -> tm is 32 road miles). Leading: the larger rough of the two.
function rider(kind) { const k = fresh(); Object.assign(k, { has_horse: true, horse_bond: 0, horse_kind: kind }); global.MountKinds.apply(k); return k; }
const offRoad = (k) => { global.stats = k; return O.travelPlan("wf", "sj", 600, true, false, true, false, 0).walkMinutes; };
const onRoad = (k) => { global.stats = k; return O.travelPlan("lg", "tm", 600, true, false, true, false, 0).walkMinutes; };
eq("off the road: horse 24, pony 18, cob 26, courser 26 a mile", ["horse", "pony", "cob", "courser"].map((k) => offRoad(rider(k))), [4 * 24, 4 * 18, 4 * 26, 4 * 26]);
eq("on the road: horse 12, pony 14, cob 13, courser 10 a mile", ["horse", "pony", "cob", "courser"].map((k) => onRoad(rider(k))), [32 * 12, 32 * 14, 32 * 13, 32 * 10]);
const cp = rider("pony"); eq("apply copies the rough and the breed", [cp.horse_rough, cp.mount_breed, cp.mount_noun], [130, "hill pony", "pony"]);
const pl = rider("pony"); pl.horse_name = "Burr";
R.save(pl, [{ name: "Swift", kind: "courser", with: false, at: "lg", where: "lg", lost_at: "lg", state: "", bond: 0, bags: {} }]);
R.takeLead(pl, 0);
eq("a pony leading a courser: the courser's rough, the pony's road pace", [pl.horse_rough, pl.horse_pace, pl.mount_led_kind], [260, 58, "courser"]);
global.stats = pl; eq("and travelPlan agrees: 4 forest miles at 14 x 260% x 125%", O.travelPlan("wf", "sj", 600, true, false, true, false, 0).walkMinutes, 4 * Math.round(Math.round(14 * 2.6) * 1.25));
console.log("mount roster: " + pass + " passed" + (fail ? ", " + fail + " FAILED" : ""));
process.exit(fail ? 1 : 0);
