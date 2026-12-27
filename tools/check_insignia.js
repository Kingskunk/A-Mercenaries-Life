#!/usr/bin/env node
/*
 * check_insignia.js -- checks that Contractor's Insignia registrations and rank ladders are independent,
 * that every stat a registration names is created in startup.txt, and that no scene still bumps a government's job count or sets a rank by hand instead of calling Insignia.credit / register.
 */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const GAME = path.join(ROOT, "web", "mygame");
global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(GAME, "inventory-data.js")), "inventory-data.js");
const I = global.Insignia, startup = fs.readFileSync(path.join(GAME, "scenes", "startup.txt"), "utf8");
let failed = 0;
const fail = (m) => { failed++; console.log("FAIL: " + m); };
const eq = (a, b, m) => { if (a !== b) fail(m + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); };

// A sale registers the disc with the issuing authority. A finished job registers it with the employer if needed.
const d = { has_hall_insignia: false, hall_jobs_scales: 0, hall_jobs_gault: 0 };
I.issue(d); I.register(d, "gault");
eq(d.has_hall_insignia, true, "Langston Hall's sale issues the disc"); eq(d.hall_insignia_rank_gault, "listed", "a disc bought in Langston carries Gault registration"); eq(d.hall_insignia_rank_scales, "none", "a disc bought in Langston has no Scales registration");
eq(I.registrations(d).length, 1, "that disc lists one registration");
I.credit(d, "scales"); eq(d.hall_scales_registered, true, "the first Scales job registers the disc"); eq(d.hall_insignia_rank_scales, "open", "a Scales registration starts at Open"); eq(d.hall_jobs_scales, 1, "and the job is counted");
const d2 = { has_hall_insignia: true, hall_jobs_scales: 0, hall_jobs_gault: 0 };
I.refresh(d2); eq(d2.hall_insignia_rank_scales, "none", "an unregistered disc has no Scales rank"); I.register(d2, "scales"); eq(d2.hall_insignia_rank_scales, "open", "a Scales hall can register a disc you already carry");

const s = { has_hall_insignia: false, hall_jobs_scales: 0, hall_jobs_gault: 0 };
I.refresh(s); eq(s.hall_insignia_rank_scales, "none", "unregistered Scales rank"); eq(s.hall_insignia_rank_gault, "none", "unregistered Gault rank");
I.register(s, "scales"); eq(s.hall_insignia_rank_scales, "open", "registered Scales rank"); eq(s.hall_insignia_rank_gault, "none", "registering Scales must not register Gault");
I.credit(s, "scales"); I.credit(s, "scales"); I.credit(s, "scales"); I.credit(s, "scales");
eq(s.hall_jobs_scales, 4, "four Scales credits"); eq(s.hall_insignia_rank_scales, "open", "four Scales jobs are still Open");
for (let i = 4; i < 24; i++) I.credit(s, "scales");
eq(s.hall_insignia_rank_scales, "open", "24 credits remain Open");
I.credit(s, "scales"); eq(s.hall_insignia_rank_scales, "bonded", "25 Scales jobs are Bonded");
for (let i = 0; i < 55; i++) I.credit(s, "scales");
eq(s.hall_insignia_rank_scales, "bonded", "many Scales jobs without the Sealed flag stay Bonded"); eq(s.hall_jobs_gault, 0, "Scales credits must not touch the Gault count");
s.hall_scales_sealed = true; I.refresh(s); eq(s.hall_insignia_rank_scales, "sealed", "Sealed once the flag is set");
s.hall_scales_named = true; I.refresh(s); eq(s.hall_insignia_rank_scales, "named", "Named once its flag is set");
eq(s.hall_insignia_rank_gault, "none", "Scales rank must grant nothing in the Vale");
I.register(s, "gault"); eq(s.hall_insignia_rank_gault, "listed", "registered Gault rank"); eq(s.hall_jobs_gault, 0, "registering Gault credits no job");
I.credit(s, "gault"); I.credit(s, "gault"); eq(s.hall_insignia_rank_gault, "listed", "two Gault jobs are still Listed");
for (let i = 2; i < 19; i++) I.credit(s, "gault");
eq(s.hall_insignia_rank_gault, "listed", "19 credits remain Listed");
I.credit(s, "gault"); eq(s.hall_insignia_rank_gault, "proven", "20 Gault jobs are Proven");
for (let i = 0; i < 45; i++) I.credit(s, "gault");
eq(s.hall_insignia_rank_gault, "proven", "many Gault jobs without the promotion stay Proven");
s.hall_gault_commissioned = true; I.refresh(s); eq(s.hall_insignia_rank_gault, "proven", "Commissioned cannot skip Vouched");
s.hall_gault_vouched = true; I.refresh(s); eq(s.hall_insignia_rank_gault, "commissioned", "Vouched then the Countess's grant is Commissioned");
eq(s.hall_insignia_rank_scales, "named", "Gault credits must not change the Scales rank");
eq(I.registrations({ has_hall_insignia: true, hall_scales_registered: true, hall_jobs_scales: 1 }).length, 1, "an Insignia with one registration lists it");
eq(I.registrations(s).length, 2, "an Insignia with both registrations lists both");
// House Karr (Stenmark): Hired, Tested at 15, Trusted at 35 with a Steward's or Captain's signature, Ironmarked at 60 with the Baron's grant.
const k = { has_hall_insignia: true, hall_scales_registered: true, hall_gault_registered: true, hall_jobs_scales: 30, hall_jobs_gault: 25, hall_jobs_karr: 0 };
I.refresh(k); eq(k.hall_insignia_rank_karr, "none", "other registrations give no House Karr rank"); eq(I.registrations(k).some((r) => r.government === "House Karr"), false, "House Karr is not listed before registration");
eq(I.canTake(k, "karr"), false, "a disc without House Karr's registration cannot take its work");
I.register(k, "karr"); eq(k.hall_insignia_rank_karr, "hired", "registered House Karr rank"); eq(I.canTake(k, "karr"), true, "a registered bearer can take House Karr work");
for (let i = 0; i < 14; i++) I.credit(k, "karr");
eq(k.hall_insignia_rank_karr, "hired", "14 credits remain Hired"); I.credit(k, "karr"); eq(k.hall_insignia_rank_karr, "tested", "15 House Karr jobs are Tested");
k.hall_karr_trusted = true; I.refresh(k); eq(k.hall_insignia_rank_karr, "tested", "a signature before 35 jobs waits"); eq(I.next(k, "karr").jobsLeft, 20, "20 jobs left for Trusted");
k.hall_karr_trusted = false; for (let i = 15; i < 60; i++) I.credit(k, "karr");
eq(k.hall_insignia_rank_karr, "tested", "60 jobs without a signature stay Tested"); eq(I.next(k, "karr").flagNeeded, true, "Trusted still needs the signature");
k.hall_karr_ironmarked = true; I.refresh(k); eq(k.hall_insignia_rank_karr, "tested", "Ironmarked cannot skip Trusted");
k.hall_karr_ironmarked = false; k.hall_karr_trusted = true; I.refresh(k); eq(k.hall_insignia_rank_karr, "trusted", "Trusted once signed");
k.hall_karr_ironmarked = true; I.refresh(k); eq(k.hall_insignia_rank_karr, "ironmarked", "the Baron's grant is Ironmarked");
eq(k.hall_insignia_rank_scales + " " + k.hall_insignia_rank_gault, "bonded proven", "House Karr credits must not change the other ranks"); eq(k.hall_jobs_scales + k.hall_jobs_gault, 55, "nor their counts");

const insigniaItem = global.INVENTORY.items.find((item) => item.id === "hall_insignia");
const insigniaDesc = typeof insigniaItem.description === "function" ? insigniaItem.description(d) : insigniaItem.description;
eq(insigniaDesc.includes("The signature in it is yours alone."), true, "inventory keeps the base insignia description");
eq(insigniaDesc.includes("finished."), false, "inventory description omits per-authority job counts");

// Board eligibility and wording use the authority's registration rules.
const q = { has_hall_insignia: true, hall_scales_registered: false, hall_gault_registered: false, hall_jobs_scales: 0, hall_jobs_gault: 0 };
eq(I.canTake(q, "scales"), true, "any disc may take a Gilded Scales board's work"); eq(I.canTake(q, "gault"), false, "a disc without Gault registration cannot take House Gault work");
q.hall_gault_registered = true; eq(I.canTake(q, "gault"), true, "a registered bearer can take House Gault work");
eq(I.canTake({ has_hall_insignia: false }, "scales"), false, "no disc, no Scales work");
eq(typeof I.needText("gault"), "string", "House Gault has a need text"); eq(I.needText("nowhere"), I.needText("scales"), "an unknown government reads as the Gilded Scales");
eq(I.line({ hall_jobs_gault: 1 }, "gault"), "Insignia · House Gault · 1 job finished", "the credit line of one job"); eq(I.line({ hall_jobs_scales: 5 }, "scales"), "Insignia · The Gilded Scales · 5 jobs finished", "the credit line of five jobs");
const c = { has_hall_insignia: true, hall_gault_registered: true, hall_jobs_gault: 0, cr_credit_gault: 0 };
I.courierDelivered(c, "gault"); eq(c.cr_credit_gault, 1, "one delivery counts one"); eq(c.hall_jobs_gault, 0, "one delivery finishes no job"); eq(I.courierLine(c, "gault"), "Insignia · House Gault · Courier work: 1 of 5 deliveries toward the next job", "the count line");
for (let i = 1; i < 5; i++) I.courierDelivered(c, "gault");
eq(c.cr_credit_gault, 0, "the fifth delivery resets the count"); eq(c.hall_jobs_gault, 1, "the fifth delivery finishes one job"); eq(I.courierLine(c, "gault"), "Insignia · House Gault · 1 job finished", "the line after a set");

eq(I.serviceCount(c, "gault", "courier"), 5, "all deliveries recorded independently");
const old = { has_hall_insignia: true, hall_gault_registered: true, hall_jobs_gault: 17, campaign_day: 38 };
eq(I.serviceCount(old, "gault", "bounties"), 0, "older credits cannot unlock a bounty gate");
eq(old.hall_service, undefined, "inspection does not write old saves");
I.credit(old, "gault", "hazard");
I.credit(old, "gault", "sour_casks");
I.bountyPaid(old, "scales", 1);
old.bty2_alive = "true";
I.bountyPaid(old, "gault", 2);
eq(old.quests_finished, 1, "rank 2 grants one quest");
old.bty3_beast = true;
I.bountyPaid(old, "gault", 3);
eq(I.serviceCount(old, "gault", "bounties"), 2, "other authorities and road work excluded");
I.bountyPaid(old, "gault", 1);
const saved = JSON.parse(JSON.stringify(old));
for (const kind of ["live", "dead", "beast", "jobs", "commissions"]) eq(I.serviceCount(saved, "gault", kind), 1, kind);
eq(I.serviceCount(saved, "gault", "bounties"), 3, "three paid bounties after save");
eq(I.serviceCount(saved, "unknown", "bounties"), 0, "no fallback for unknown authorities");
eq(I.serviceRecords(saved).find(r => r.id === "gault").earlier, 17, "unclassified credit preserved");
eq(saved.quests_finished, 1, "no duplicate progression");
const before = JSON.stringify(I.serviceRecords(saved));
I.incident(saved, "gault", "bounty_bribe");
eq(I.incidentCount(saved, "gault", "bounty_bribe"), 1, "bribe recorded privately");
eq(JSON.stringify(I.serviceRecords(saved)), before, "no private outcomes on the disc");
saved.has_hall_insignia = false;
eq(I.serviceCount(saved, "gault", "bounties"), 0, "cannot present a missing disc");

// Every stat a registration names must be created in startup.txt.
const created = (v) => new RegExp("^\\*create " + v + " ", "m").test(startup);
I.ids().forEach((id) => {
  ["hall_jobs_" + id, "hall_insignia_rank_" + id, "cr_credit_" + id, "hall_" + id + "_registered"].forEach((v) => { if (!created(v)) fail("startup.txt does not create " + v); });
});
["hall_incidents", "hall_service", "cr_need_text", "cr_dgov", "cr_credit_line", "es_credit_line", "cr_gov", "cr_can"].forEach((v) => { if (!created(v)) fail("startup.txt does not create " + v); });
["has_hall_insignia", "hall_scales_registered", "hall_gault_registered", "hall_gault_vouched", "hall_gault_commissioned", "hall_scales_sealed", "hall_scales_named", "hall_karr_trusted", "hall_karr_ironmarked"].forEach((v) => { if (!created(v)) fail("startup.txt does not create " + v); });

// no scene bumps a count or sets a rank by hand
function walk(dir, out) { fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p, out); else if (/\.txt$/.test(e.name)) out.push(p); }); return out; }
// These posting renderers vary the patron's countersign in prose.
const postingProse = new Set(["hall_pests.txt:ps_post_line", "hall_stray.txt:st_post_line", "hall_perform.txt:pf_post_line"]);
walk(path.join(GAME, "scenes"), []).forEach((f) => {
  if (/startup\.txt$/.test(f) || /startup_parts/.test(f.split(path.sep).join("/"))) return;
  let label = "";
  fs.readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => {
    const labelMatch = /^\*label (\S+)/.exec(line);
    if (labelMatch) label = labelMatch[1];
    if (line.includes("Insignia.credit(stats,")) {
      const categories = I.serviceRecords(d)[0].sections;
      const known = I.serviceRecords(d)[0].totals;
      const kinds = Array.from(line.slice(line.indexOf("Insignia.credit(stats,")).split(");")[0].split(",").slice(2).join(",").matchAll(/"([a-z0-9_]+)"/g), m => m[1]);
      if (!kinds.length || kinds.some(k => !(k in known) || k in categories)) fail(path.relative(ROOT, f) + ":" + (i + 1) + " needs a registered service category");
    }
    if (/^\s*\*set\s+hall_jobs_[a-z]+\s*[+-]/.test(line)) fail(path.relative(ROOT, f) + ":" + (i + 1) + " bumps a job count by hand; call Insignia.credit: " + line.trim());
    if (/^\s*\*set\s+hall_insignia_rank/.test(line)) fail(path.relative(ROOT, f) + ":" + (i + 1) + " sets a rank by hand; ranks are derived (Insignia.refresh): " + line.trim());
    if (/(cr_gov|cd_gov|cr_dgov|rj_escort_gov)\s*=\s*"/.test(line) && !/^\s*\*(comment|set|script)/.test(line) && !postingProse.has(path.basename(f) + ":" + label)) fail(path.relative(ROOT, f) + ":" + (i + 1) + " branches on a government by name; use the shared rules (Insignia.canTake / needText / line / courierLine): " + line.trim());
    if (/hall_insignia_rank\b(?!_)/.test(line)) fail(path.relative(ROOT, f) + ":" + (i + 1) + " still reads the old single hall_insignia_rank: " + line.trim());
  });
});
console.log(failed ? "check_insignia: " + failed + " problem(s)" : "check_insignia: OK (" + I.ids().join(", ") + ")");
process.exit(failed ? 1 : 0);
