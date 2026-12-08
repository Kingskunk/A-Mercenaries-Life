// check_mount_words.js -- lists horse words still written plainly where the player's own mount is meant (MECHANIC_IDEAS.md, "Mount roster", piece B, 2026-12-08).
//
// WHY: the ridden mount can be a kind other than a horse (web/mygame/mount-data.js), so prose about the player's mount says ${mount_noun}, ${mount_kept} and the
// rest, not "horse" and "stable". There are hundreds of these, so the scenes are converted an area at a time; this finds what is left.
//
// WHAT COUNTS: a prose line (not a *command or *comment) that holds a horse word AND is about the player's mount, which means any of:
//   - it is inside an *if / *elseif / *else whose condition reads has_horse or a horse_ stat (the *else of such a test counts too);
//   - it prints the mount's name or pronouns (${horse_name}, ${horse_sub} ...), or says "your horse/mare/gelding/mount";
//   - it is under a *label whose name has horse, mount, saddle or stable in it.
// A horse belonging to someone else (a carter's, a patrol's) is not counted unless one of those holds. Lines can still be false hits; a scene written for horses
// on purpose (the dealer, a horse fair) is in HORSE_SCENES below and skipped.
//
// Run: node tools/check_mount_words.js              counts by file, most first
//      node tools/check_mount_words.js <part>       only files whose path contains <part>, with every line listed
//      node tools/check_mount_words.js --all        every line in every file
//      --flavour    also list behaviour words (nicker, grazing, mane, hoof), which suit a donkey or mule too
//      --loose      every prose line with a horse word, whatever it is about: for sweeping one area by eye (with <part>)
const fs = require("fs"), path = require("path");
const SCENES = path.join(__dirname, "..", "web", "mygame", "scenes");
// Scenes about horses as such, where the words stay: the dealers sell horses (piece D adds other kinds there). Paths relative to scenes/, forward slashes.
const HORSE_SCENES = ["startup.txt", "horse_dealer.txt", "timbermouth/barleycross/pasture.txt"];
// Lines that stay as written, by file: a horse dealer's door, or a stable as a building, not where the player's mount is kept.
const KEEP = {
  "alderford/drowned_oar.txt": ["STABLE COURT", "stable range", "stable eaves", "stable lantern", "stable hands finish"],
  "timbermouth/ashrun_holt/ashrun_house.txt": ["STABLES", "from the stables"],
  "port_valen/port_valen_holdings.txt": ["stable-wright"],
  "Langston/broadmead/longfold_fair.txt": ["horse line"],
  "Langston/broadmead/remount_yard.txt": ["Ask about a horse"],
  "port_valen/port_valen_middle_ward.txt": ["Ask about a horse"]
};
// Words for the animal itself, its keeping and its bags: these become ${mount_noun}, ${mount_kept}, ${mount_bags}, ${mount_feet}.
const NOUNS = /\b(horses?|mares?|geldings?|stallions?|foals?|ponies|pony|hooves|stables?|stablehands?|stableboys?|stable[- ]yards?|saddlebags?)\b/i;
// How a horse behaves (a nicker, grazing, a mane, a hoof in the hand): true of a donkey or mule too, so they stay until a kind needs other lines (a dog).
// Listed only with --flavour.
const FLAVOUR = /\b(hoof|hoofbeats?|manes?|whinn\w*|neigh\w*|nicker\w*|graz\w*)\b/i;
const flavour = process.argv.includes("--flavour");
const WORDS = flavour ? new RegExp(NOUNS.source.replace(/\)\\b$/, "|") + FLAVOUR.source.slice(3), "i") : NOUNS;
const MOUNT_LINE = /\$!?!?\{horse_(name|sub|sub_cap|obj|pos)\}|\byour (horse|mare|gelding|mount)\b/i;
// tests that pass only with the mount along: ow_toll is the Fellgate toll, charged for the horse
const MOUNT_TEST = /\bhas_horse\b|\bhorse_\w+|\bow_toll\b/;
const MOUNT_LABEL = /horse|mount|saddle|stable/i;

const args = process.argv.slice(2), all = args.includes("--all"), loose = args.includes("--loose"), part = args.find((a) => !a.startsWith("--")) || "";
function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "startup_parts") walk(p, out); }
    else if (e.name.endsWith(".txt")) out.push(p);
  });
  return out;
}
const files = walk(SCENES, []).concat(walk(path.join(SCENES, "startup_parts"), []));
const results = [];
files.forEach((file) => {
  const rel = path.relative(SCENES, file).split(path.sep).join("/");
  if (HORSE_SCENES.includes(rel)) return;
  if (part && rel.indexOf(part) < 0) return;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  let label = "", stack = [], chain = {};   // stack: { indent, mount } per open *if/*elseif/*else; chain[indent]: the open *if chain there tested the mount
  const hits = [];
  lines.forEach((raw, i) => {
    const t = raw.trim();
    if (!t) return;
    const indent = raw.length - raw.replace(/^\s+/, "").length;
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    Object.keys(chain).forEach((k) => { if (Number(k) > indent) delete chain[k]; });
    if (!/^\*(else|elseif)\b/.test(t)) delete chain[indent];
    if (/^\*label\s/.test(t)) { label = t.split(/\s+/)[1] || ""; stack = []; chain = {}; return; }
    let m = t.match(/^\*(if|elseif|else)\b(.*)$/);
    if (!m) m = t.match(/^\*(selectable_if)\b(.*)$/);
    if (m) {
      // an *else / *elseif answers the *if above it at the same indent: it counts when that chain tested the mount
      const mount = MOUNT_TEST.test(m[2]) || ((m[1] === "else" || m[1] === "elseif") && !!chain[indent]);
      stack.push({ indent, mount });
      if (m[1] !== "selectable_if") chain[indent] = mount;
      // a *selectable_if or one-line *if can carry the option text on the same line
      if (m[1] === "selectable_if" && WORDS.test(m[2]) && (mount || MOUNT_LINE.test(m[2]))) hits.push({ n: i + 1, text: t });
      return;
    }
    // a notice built in a *set (e.g. horse_toast) is prose the player reads too
    const setStr = t.match(/^\*set \w+ "(.*)"$/);
    if (setStr && /\s/.test(setStr[1]) && WORDS.test(setStr[1]) && !(KEEP[rel] || []).some((k) => t.indexOf(k) >= 0)) {
      if (loose || stack.some((x) => x.mount) || MOUNT_LINE.test(t) || MOUNT_LABEL.test(label) || /\*set (horse|mount)_\w+ /.test(t)) hits.push({ n: i + 1, text: t });
      return;
    }
    if (t.startsWith("*") && !t.startsWith("*selectable_if")) return;
    if (!WORDS.test(t)) return;
    if ((KEEP[rel] || []).some((k) => t.indexOf(k) >= 0)) return;
    const inMount = loose || stack.some((x) => x.mount) || MOUNT_LINE.test(t) || MOUNT_LABEL.test(label);
    if (inMount) hits.push({ n: i + 1, text: t });
  });
  if (hits.length) results.push({ rel, hits });
});
results.sort((a, b) => b.hits.length - a.hits.length || a.rel.localeCompare(b.rel));
const total = results.reduce((a, r) => a + r.hits.length, 0);
results.forEach((r) => {
  console.log(String(r.hits.length).padStart(4) + "  " + r.rel);
  if (part || all) r.hits.forEach((h) => console.log("        " + h.n + ": " + h.text.slice(0, 160)));
});
console.log(total + " line(s) in " + results.length + " file(s)" + (part ? " matching \"" + part + "\"" : ""));

// The JS the player reads too: map card lines, notices, the Inventory's mount card, the Holdings panel. A line counts if a quoted string in it holds a horse word
// (not a stat name such as horse_name). These read the words from MountKinds.of(stats).words instead of the stats.
// JS lines that stay: tile descriptions (a village of horse-keepers), the generated container config (the Saddlebags tab is named in tools/gear_catalog.json), a save slot.
const JS_KEEP = ['info: "', 'walk: "', '"capacityBase"', "autosafe_checkpoint"];
const JS = ["overworld-data.js", "overworldmap.js", "inventory-data.js", "inventory.js", "holdingspanel.js", "index.html"];
const STR = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g;
let jsTotal = 0;
JS.forEach((name) => {
  if (part && (part + "").indexOf(".js") < 0 && name.indexOf(part) < 0 && part !== "js") return;
  const lines = fs.readFileSync(path.join(SCENES, "..", name), "utf8").split(/\r?\n/), hits = [];
  lines.forEach((raw, i) => {
    if (/^\s*(\/\/|\*)/.test(raw)) return;
    if (JS_KEEP.some((k) => raw.indexOf(k) >= 0)) return;
    let m, hit = false;
    STR.lastIndex = 0;
    while ((m = STR.exec(raw))) { const txt = m[1] != null ? m[1] : m[2]; if (/\s/.test(txt) && WORDS.test(txt.replace(/\bhorse_\w+/g, ""))) { hit = true; break; } }
    if (hit) hits.push({ n: i + 1, text: raw.trim() });
  });
  if (!hits.length) return;
  jsTotal += hits.length;
  console.log(String(hits.length).padStart(4) + "  " + name);
  if (part || all) hits.forEach((h) => console.log("        " + h.n + ": " + h.text.slice(0, 160)));
});
if (jsTotal) console.log(jsTotal + " JS line(s)");
