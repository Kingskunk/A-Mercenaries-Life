#!/usr/bin/env node
/*
 * check_feats.js -- every feat the Training Manual offers (tools/feat_book.json) is wired all the way through:
 *   1. it has a *create feat_<id> in startup.txt (startup_parts/07_class_path.txt);
 *   2. feat_apply (feats.txt) sets it (an *if (feat_pick_id = "<id>") branch that gives it a title), and gen_feats.js is up to date;
 *   3. something outside feats.txt and startup.txt reads feat_<id>, so taking it does something (a feat whose whole effect is
 *      a score, a proficiency or a skill set inside feat_apply is listed in COMMIT_ONLY);
 *   4. some play script in tools/play_scripts/ names it, so it has been played at least once.
 * Run: node tools/check_feats.js       (exit 1 on any failure)
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SCENES = path.join(ROOT, "web", "mygame", "scenes");
const FEATS = fs.readFileSync(path.join(SCENES, "feats.txt"), "utf8");
const STARTUP = fs.readFileSync(path.join(SCENES, "startup.txt"), "utf8");

// Feats whose effect is applied wholly inside feat_apply (a score, a skill, an Expertise, a mastery kind): nothing else needs to read the flag.
const COMMIT_ONLY = ["asi", "skilled", "skill_expert", "weapon_master"];

function walk(dir, out) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const ids = JSON.parse(fs.readFileSync(path.join(__dirname, "feat_book.json"), "utf8")).feats.map((f) => f.id);

const others = walk(SCENES, []).filter((p) => p.endsWith(".txt") && !/[\\/](feats|startup)\.txt$/.test(p) && !/startup_parts/.test(p))
  .concat(walk(path.join(ROOT, "web", "mygame"), []).filter((p) => p.endsWith(".js") && !/generated|mygame\.js$|feat-data\.js$|manual\.js$/.test(p) && !p.includes(path.sep + "scenes" + path.sep)))
  .map((p) => fs.readFileSync(p, "utf8")).join("\n");
const scripts = walk(path.join(ROOT, "tools", "play_scripts"), []).filter((p) => p.endsWith(".json")).map((p) => fs.readFileSync(p, "utf8")).join("\n");

let fails = 0, checks = 0;
function check(ok, msg) { checks++; if (!ok) { fails++; console.log("FAIL: " + msg); } }

check(ids.length > 0, "no feats in feat_book.json");
check(require("child_process").spawnSync(process.execPath, [path.join(__dirname, "gen_feats.js"), "--check"]).status === 0, "generated feat data is stale: run node tools/gen_feats.js");
(FEATS.match(/\*if \(feat_pick_id = "([a-z_]+)"\)/g) || []).forEach((t) => { const id = t.split('"')[1]; check(ids.includes(id), "feats.txt has a branch for " + id + ", which is not in feat_book.json"); });
for (const id of ids) {
  const flag = id === "asi" ? null : "feat_" + id;
  if (flag) check(new RegExp("^\\*create " + flag + " ", "m").test(STARTUP), flag + " has no *create in startup.txt");
  const at = FEATS.indexOf('*if (feat_pick_id = "' + id + '")', FEATS.indexOf("*label feat_apply"));
  const branch = at > 0 ? FEATS.slice(at + 10).split("*if (feat_pick_id")[0] : "";
  check(id === "asi" || branch.includes("*set feat_last_title"), "feat_apply has no branch with a title for " + id);
  if (flag && !COMMIT_ONLY.includes(id)) check(new RegExp("\\b" + flag + "\\b").test(others), flag + " is read nowhere outside feats.txt and startup.txt");
  check(new RegExp('"feat": ?"' + id + '"').test(scripts), id + " is taken in no play script");
}
console.log("check_feats: " + ids.length + " feats, " + checks + " checks, " + fails + " failed");
process.exit(fails ? 1 : 0);
