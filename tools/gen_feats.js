#!/usr/bin/env node
/*
 * gen_feats.js -- writes what tools/feat_book.json says about the feats into the two places that need it (2026-12-24):
 *   web/mygame/scenes/feats.txt   feat_rules: is it a feat, is it taken, are its needs met, which scores its +1 may raise, what else is chosen with it
 *   web/mygame/feat-data.js       FEAT_DATA, WEAPON_KINDS, WEAPON_MASTERIES, SKILL_DATA and FEAT_SPELL_NAMES: what the Training Manual (manual.js) shows
 * The kinds of weapon come from weapon_mastery.txt's mastery_kind_info (written there by gen_gear.js), so run this after it; compile.js does.
 * A NEW FEAT: an entry in feat_book.json, a *create feat_<id> (startup_parts/07_class_path.txt), a branch in feats.txt feat_apply and a line in feat_list_text,
 * whatever reads its flag, and a play script; tools/check_feats.js says what is missing.
 * Run: node tools/gen_feats.js [--check]      --check changes nothing and exits 1 if either is stale
 */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), CHECK = process.argv.includes("--check");
const SCENE = path.join(ROOT, "web/mygame/scenes/feats.txt"), DATA = path.join(ROOT, "web/mygame/feat-data.js");
const { feats: FEATS, masteries: MASTERIES } = JSON.parse(fs.readFileSync(path.join(__dirname, "feat_book.json"), "utf8"));
const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");

const KINDS = ["combat", "armor", "magic", "skills", "general"], SCORES = ["str", "dex", "con", "int", "wis", "cha"], EXTRAS = ["points", "skills", "expert", "element", "spell", "weapon"];
const bad = (f, why) => { throw new Error("feat_book.json " + f.id + ": " + why); };
FEATS.forEach((f, i) => {
  if (!/^[a-z_]+$/.test(f.id) || FEATS.findIndex((g) => g.id === f.id) !== i) bad(f, "id is odd or used twice");
  if (!f.name || !f.pitch || !f.text) bad(f, "needs name, pitch and text");
  if (!(f.kinds || []).length || f.kinds.some((k) => !KINDS.includes(k))) bad(f, "kinds must be some of " + KINDS.join(", "));
  if ((f.scores || []).some((s) => !SCORES.includes(s))) bad(f, "unknown score");
  if ((f.extra || []).some((x) => !EXTRAS.includes(x))) bad(f, "unknown extra");
  if ((f.extra || []).includes("spell") && !(f.spells || []).length) bad(f, "extra spell needs spells");
  if ((f.extra || []).includes("skills") && !(f.skills > 0)) bad(f, "extra skills needs skills, how many");
});

const need = (n) => n.training ? "feat_can_" + n.training : n.caster ? "(spell_slots_max_1 > 0) or (pact_slots_max > 0)" : n.score + " >= " + n.min;
// (a or (b or c)): ChoiceScript takes two operands at a time.
const anyOf = (list) => list.length === 1 ? "(" + list[0] + ")" : "((" + list[0] + ") or " + anyOf(list.slice(1)) + ")";
const L = [];
FEATS.forEach((f) => {
  L.push('*if (fr_id = "' + f.id + '")', "  *set feat_rule_known true");
  const taken = [];
  if (f.id === "elemental_adept") taken.push("feat_elemental_adept >= 5"); else if (!f.repeat) taken.push("feat_" + f.id);
  if (f.grants) taken.push("feat_can_" + f.grants);
  if (taken.length) L.push("  *if " + anyOf(taken), "    *set feat_rule_taken true");
  if (f.needs) L.push("  *if (not(" + need(f.needs) + "))", "    *set feat_rule_ready false");
  (f.scores || []).forEach((s) => L.push("  *set feat_half_" + s + " true"));
  if (f.scores) L.push("  *set feat_half_any true");
  if ((f.extra || []).includes("skills")) L.push("  *set feat_rule_skills " + f.skills);
  ["points", "expert", "element", "weapon"].forEach((x) => { if ((f.extra || []).includes(x)) L.push("  *set feat_rule_" + x + " true"); });
  if (f.spells) L.push("  *set feat_rule_spell true", "  *if " + anyOf(f.spells.map((s) => 'feat_spell_pick = "' + s + '"')), "    *set feat_rule_spell_ok true");
});

const weapons = [];
const block = read(path.join(ROOT, "web/mygame/scenes/weapon_mastery.txt")).split("GEN:BEGIN mastery_kind_info")[1].split("GEN:END")[0];
block.replace(/\*if \(wmi_kind = "([^"]+)"\)\n\s*\*set wm_kind_title "([^"]+)"\n\s*\*set wm_mastery "([^"]+)"((?:\n\s+\*set wm_\w+ true)*)/g, (m, id, name, mastery, facts) => {
  if (!MASTERIES[mastery]) throw new Error("feat_book.json masteries has no " + mastery);
  weapons.push({ id, name, mastery, ranged: /wm_ranged/.test(facts), martial: /wm_martial/.test(facts), fineLight: /wm_fine_light/.test(facts) }); return m;
});
if (weapons.length !== (block.match(/\*if \(wmi_kind/g) || []).length || !weapons.length) throw new Error("gen_feats: could not read every weapon kind in weapon_mastery.txt");
const names = {};
read(SCENE).replace(/\*if \(fsp_id = "([a-z_]+)"\)\n\s*\*set feat_spell_name "([^"]+)"/g, (m, id, n) => { names[id] = n; return m; });
FEATS.forEach((f) => (f.spells || []).forEach((s) => { if (!names[s]) bad(f, "feats.txt feat_spell_name_of has no name for " + s); }));

// Every skill, named and given its ability by skill_lookup (dice_engine.txt), and the one tool a Rogue has Expertise in.
const skills = [], SKILL_TEXT = require("./feat_book.json").skills;
read(path.join(ROOT, "web/mygame/scenes/dice_engine.txt")).split("*label skill_lookup")[1].split("*return")[0].replace(/skl_id = "(\w+)"\)\s*\n\s*\*set skill_lookup_ability "(\w+)"\s*\n\s*\*set skill_lookup_display "([^"]+)"/g, (m, id, ability, name) => { skills.push({ id, name, ability }); return m; });
if (skills.length < 18) throw new Error("gen_feats: could not read the skills in dice_engine.txt skill_lookup");
skills.sort((a, b) => a.name < b.name ? -1 : 1).push({ id: "thieves_tools", name: "Thieves' Tools", ability: "dex", tool: true });
skills.forEach((k) => { if (!SKILL_TEXT[k.id]) throw new Error("feat_book.json skills has no " + k.id); Object.assign(k, SKILL_TEXT[k.id]); });

const rows = (list) => "[\n" + list.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n];\n";
const data = "/* GENERATED by tools/gen_feats.js from tools/feat_book.json. Do not edit: change the source and run the tool. */\n" +
  "window.FEAT_DATA = " + rows(FEATS) + "// Every kind of weapon a character can master, and what each mastery does.\nwindow.WEAPON_KINDS = " + rows(weapons) + "window.WEAPON_MASTERIES = " + JSON.stringify(MASTERIES, null, 2) + ";\n" +
  "// What Expertise can go into.\nwindow.SKILL_DATA = " + rows(skills) +
  "window.FEAT_SPELL_NAMES = " + JSON.stringify(names) + ";\n";

const B = "*comment GEN:BEGIN feat_rules -- generated by tools/gen_feats.js from tools/feat_book.json; edit the source, not this block\n", E = "*comment GEN:END feat_rules\n";
const scene = read(SCENE), a = scene.indexOf(B), z = scene.indexOf(E);
if (a < 0 || z < a) throw new Error("gen_feats: feats.txt has lost its feat_rules markers");
const stale = [];
[[SCENE, scene.slice(0, a) + B + L.join("\n") + "\n" + scene.slice(z)], [DATA, data]].forEach(([file, want]) => {
  const raw = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (raw.replace(/\r\n/g, "\n") === want) return;
  stale.push(path.relative(ROOT, file));
  if (!CHECK) fs.writeFileSync(file, raw.includes("\r\n") ? want.replace(/\n/g, "\r\n") : want);
});
if (CHECK && stale.length) { console.error("gen_feats: stale: " + stale.join(", ") + ". Run: node tools/gen_feats.js"); process.exit(1); }
console.log("gen_feats: " + FEATS.length + " feats, " + weapons.length + " kinds of weapon; " + (stale.length ? "rewrote " + stale.join(", ") : "up to date"));
