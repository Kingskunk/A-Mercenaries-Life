// check_mount_kinds.js -- the mount kinds in web/mygame/mount-data.js (MECHANIC_IDEAS.md, "Mount roster", 2026-12-08).
// Fails if a row lacks a number the engine reads, or if the horse's defaults in startup_parts (horse_kind, horse_pace, horse_pace_trusted,
// which calendar.txt travel_step reads because quicktest can't read the JS) disagree with the horse's row, or if the saddlebags' catalog
// capacity disagrees with the horse's bags.
// Run: node tools/check_mount_kinds.js
const fs = require("fs"), path = require("path");
const GAME = path.join(__dirname, "..", "web", "mygame");
require(path.join(GAME, "mount-data.js"));
const K = global.MountKinds.kinds;
let bad = 0;
const fail = (m) => { console.error("FAIL " + m); bad++; };
const NUMS = ["pace", "trustedPace", "rough", "bags", "alone", "whistleReach"];
const WORDS = ["noun", "breed", "kept", "tied", "bags", "feet", "male", "female"];
Object.keys(K).forEach((id) => {
  const r = K[id];
  if (r.id !== id) fail(id + ": id is " + r.id);
  NUMS.forEach((n) => { if (typeof r[n] !== "number" || !(r[n] > 0)) fail(id + ": " + n + " must be a number above 0"); });
  if (!(r.trustedPace <= r.pace)) fail(id + ": trustedPace above pace");
  if (!r.board || typeof r.board.village !== "number" || typeof r.board.town !== "number") fail(id + ": board needs village and town");
  WORDS.forEach((w) => { if (!r.words || typeof r.words[w] !== "string" || !r.words[w]) fail(id + ": words." + w + " missing"); });
});
const startup = fs.readFileSync(path.join(GAME, "scenes", "startup_parts", "23_lorebook_unlock_triggers.txt"), "utf8");
const created = (v) => { const m = startup.match(new RegExp("^[*]create " + v + " (.+)$", "m")); return m ? m[1].trim().replace(/^"|"$/g, "") : null; };
const h = K.horse;
if (!h) fail("no horse row");
else {
  if (created("horse_kind") !== "horse") fail("horse_kind default is " + created("horse_kind"));
  if (Number(created("horse_pace")) !== h.pace) fail("horse_pace default " + created("horse_pace") + ", the horse's pace " + h.pace);
  if (Number(created("horse_pace_trusted")) !== h.trustedPace) fail("horse_pace_trusted default " + created("horse_pace_trusted") + ", the horse's trustedPace " + h.trustedPace);
  if (Number(created("horse_rough")) !== h.rough) fail("horse_rough default " + created("horse_rough") + ", the horse's rough " + h.rough);
  global.MountKinds.wordStats.forEach((w) => { if (created("mount_" + w) !== h.words[w]) fail("mount_" + w + " default is " + created("mount_" + w) + ", the horse's word " + h.words[w]); });
  global.window = global; require(path.join(GAME, "inventory-data.js"));
  const L = (global.INVENTORY || {}).load || {}, bags = (L.containers || []).find((c) => c.id === "saddlebags");
  if (!bags) console.log("note: saddlebags container not found in inventory-data.js; capacity not compared");
  else if (bags.capacity !== h.bags) fail("saddlebags catalog capacity " + bags.capacity + ", the horse's bags " + h.bags);
}
console.log(bad ? bad + " problem(s)" : "mount kinds OK (" + Object.keys(K).length + " kind(s))");
process.exit(bad ? 1 : 0);
