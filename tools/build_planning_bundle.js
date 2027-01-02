#!/usr/bin/env node
/*
 * build_planning_bundle.js: joins the design docs and data files an outside AI needs to plan a quest into ONE text file for upload.
 *
 *   node tools/build_planning_bundle.js                       the "default" groups in planning_bundle.json
 *   node tools/build_planning_bundle.js --with companions      the defaults plus that group
 *   node tools/build_planning_bundle.js --without items        the defaults minus that group ("core" cannot be dropped)
 *   node tools/build_planning_bundle.js --add "path/a.txt" --add "some/folder"
 *   node tools/build_planning_bundle.js --list                 show every group and its size, write nothing
 *   node tools/build_planning_bundle.js --interactive          pick groups and remember the last successful selection
 *   node tools/build_planning_bundle.js --out dist/x.txt       choose the output file (default dist/planning_bundle.txt; dist/ is gitignored)
 *
 * Review mode: a focused bundle for an outside AI to review one draft or scene, instead of planning.
 *   node tools/build_planning_bundle.js --review drafts/rennick_toll_post.md          writes dist/rennick_toll_post_review_bundle.txt
 *   node tools/build_planning_bundle.js --review drafts/rennick_toll_post.md --send   also sends it through the AI Studio bridge
 * It reads a notes file beside the draft (drafts/rennick_toll_post.review.md) with four "## " sections:
 *   ## Facts    canon the reviewer must take as given
 *   ## Files    one "- path" or "- path:from-to | why" per line: the built scenes and docs to check continuity against
 *   ## History  what earlier reviews raised and what was applied or rejected, so they are not raised again
 *   ## Task     what to report (optional: a default review task is used when it is missing)
 * NARRATIVE_GUIDELINES.md and QUEST_DESIGN_RULES.md are always included; the draft goes last, before the task.
 * --send posts to the Mempalace server (localhost:5000, mode "aistudio") and writes the reply to dist/<name>_review_reply.md.
 * It waits up to 15 minutes ("long": true; needs bridge script 1.6); a slower reply still finishes in the AI Studio tab, so copy it from there.
 *
 * For everyday use the story boards' Bundle window has the same groups and can add characters, boards and towns to the same file.
 *
 * The groups live in tools/planning_bundle.json. Token counts are estimates (bytes / 4); the real count in AI Studio will differ a little.
 * The bundle opens with a contents list, a map of every scene file and every backdrop picture key, so the AI knows what exists even for files left out.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const readline = require('node:readline');

const ROOT = path.resolve(__dirname, '..');
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'planning_bundle.json'), 'utf8'));
const SELECTION_FILE = path.join(__dirname, '.planning-bundle-selection.json');
const WARN_TOKENS = 400000;

function parseArgs(argv) {
  const a = { with: [], without: [], add: [], list: false, interactive: false, out: 'dist/planning_bundle.txt', outSet: false, review: null, send: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--with') a.with.push(...argv[++i].split(',').map(s => s.trim()).filter(Boolean));
    else if (k === '--without') a.without.push(...argv[++i].split(',').map(s => s.trim()).filter(Boolean));
    else if (k === '--add') a.add.push(argv[++i]);
    else if (k === '--out') { a.out = argv[++i]; a.outSet = true; }
    else if (k === '--review') a.review = argv[++i];
    else if (k === '--send') a.send = true;
    else if (k === '--list') a.list = true;
    else if (k === '--interactive') a.interactive = true;
    else { console.error('Unknown argument: ' + k); process.exit(1); }
  }
  return a;
}

// A path from the repo root -> every file under it (a folder is walked; files sorted for a stable order).
function expand(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) { console.warn('  missing, skipped: ' + rel); return []; }
  if (fs.statSync(abs).isFile()) return [rel];
  const out = [];
  for (const name of fs.readdirSync(abs).sort()) out.push(...expand(path.join(rel, name)));
  return out.filter(f => !/\.(png|jpe?g|webp|svg|gif|mp3|ogg|wav)$/i.test(f));
}

const tokens = n => Math.round(n / 4);
const k = n => (n / 1000).toFixed(1) + 'k';

function groupFiles(name) {
  const g = CONFIG.groups[name];
  if (!g) { console.error('No group "' + name + '". Groups: ' + Object.keys(CONFIG.groups).join(', ')); process.exit(1); }
  return g.flatMap(expand);
}

function sizeOf(files) { return files.reduce((s, f) => s + fs.statSync(path.join(ROOT, f)).size, 0); }

function sceneMap() {
  const dir = 'web/mygame/scenes';
  return expand(dir).filter(f => f.endsWith('.txt') && !f.includes('startup_parts'))
    .map(f => f.slice(dir.length + 1).split(path.sep).join('/'));
}

// Every backdrop picture key the game has (scenery-data.js is generated by gen_ui_art.js), so a plan names real ones.
function pictureKeys() {
  const src = fs.readFileSync(path.join(ROOT, 'web/mygame/scenery-data.js'), 'utf8');
  const m = src.match(/window\.SCENERY_ART\s*=\s*(\{[^;]*\})/);
  return m ? Object.keys(JSON.parse(m[1])).sort() : [];
}

function readSavedGroups() {
  try {
    const groups = JSON.parse(fs.readFileSync(SELECTION_FILE, 'utf8'));
    if (!Array.isArray(groups) || groups.some(name => typeof name !== 'string')) {
      throw new Error('expected a list of category names');
    }
    return groups.filter(name => Object.hasOwn(CONFIG.groups, name));
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn(`Could not read saved categories. Using defaults (${error.message}).`);
    return CONFIG.default;
  }
}

function saveGroups(groups) {
  const pendingFile = `${SELECTION_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(pendingFile, JSON.stringify(groups.filter(name => name !== 'core'), null, 2) + '\n', 'utf8');
  fs.renameSync(pendingFile, SELECTION_FILE);
}

async function pickGroups(initialGroups) {
  const categories = Object.keys(CONFIG.groups).filter(name => name !== 'core').map(name => ({
    name,
    size: tokens(sizeOf(groupFiles(name))),
    label: CONFIG.labels[name],
  }));
  const coreSize = tokens(sizeOf(groupFiles('core')));
  let selected = new Set(initialGroups);
  const input = readline.createInterface({ input: process.stdin });

  function showMenu() {
    const total = categories.reduce((sum, group) => sum + (selected.has(group.name) ? group.size : 0), coreSize);
    console.log(`\nPlanning bundle groups (selected files total ~${k(total)} tokens)`);
    console.log(`    [x] ${CONFIG.labels.core} (always included, ~${k(coreSize)})`);
    categories.forEach(({ name, size, label }, index) => {
      console.log(`${String(index + 1).padStart(2)}. [${selected.has(name) ? 'x' : ' '}] ${label} (~${k(size)})`);
    });
    console.log('Toggle groups with numbers like 1,3. Enable groups with a range like 1-6 or use all.');
    console.log('Type default to restore the standard selection. Press Enter to build or Q to cancel.');
  }

  showMenu();
  try {
    for await (const line of input) {
      const choice = line.trim();
      if (!choice) return [...selected];
      if (/^q$/i.test(choice)) return null;
      if (/^default$/i.test(choice)) {
        selected = new Set(['core', ...CONFIG.default]);
        showMenu();
        continue;
      }
      if (/^all$/i.test(choice)) {
        for (const { name } of categories) selected.add(name);
        showMenu();
        continue;
      }
      const entries = choice.replace(/\s*-\s*/g, '-').split(/[\s,]+/).map(entry => {
        const [, first, last] = /^(\d+)(?:-(\d+))?$/.exec(entry) ?? [];
        return { start: Number(first), end: Number(last ?? first), enable: last !== undefined };
      });
      if (entries.some(({ start, end }) => !(start >= 1 && start <= end && end <= categories.length))) {
        console.log(`Enter numbers or ascending ranges from 1 to ${categories.length}, or type all.`);
        continue;
      }
      const changes = new Map();
      for (const { start, end, enable } of entries) {
        for (let n = start; n <= end; n++) {
          if (enable || !changes.has(n)) changes.set(n, enable);
        }
      }
      for (const [n, enable] of changes) {
        const { name } = categories[n - 1];
        if (enable || !selected.delete(name)) selected.add(name);
      }
      showMenu();
    }
  } finally {
    input.close();
  }
  return null;
}

function writeBundle(args, groups) {
  const seen = new Set();
  const files = [];
  for (const f of [...groups.flatMap(groupFiles), ...args.add.flatMap(expand)]) {
    const norm = f.split(path.sep).join('/');
    if (!seen.has(norm)) { seen.add(norm); files.push(norm); }
  }

  const parts = [];
  parts.push('PLANNING BUNDLE: a ChoiceScript open-world fantasy life simulator with D&D 5e-style fights.');
  parts.push('Scenes live in web/mygame/scenes/. Data files (*.js) feed the interface panels. Design rules are the .md files.');
  parts.push('For quest choices and endings, follow QUEST_DESIGN_RULES.md sections 2 and 4. Use CONTENT_WORKFLOW.md for implementation and verification.');
  parts.push('Built ' + new Date().toISOString().slice(0, 10) + ' by tools/build_planning_bundle.js. Each file below starts with a line "===== FILE: path =====".\n');
  parts.push('CONTENTS');
  for (const f of files) parts.push('  ' + f + '  (~' + k(tokens(fs.statSync(path.join(ROOT, f)).size)) + ' tokens)');
  parts.push('\nEVERY SCENE FILE IN THE GAME (names only; contents not included unless listed above)');
  parts.push(sceneMap().map(s => '  ' + s).join('\n'));
  parts.push('\nEVERY BACKDROP PICTURE KEY (web/mygame/scenery-data.js). A scenery_subplace, scenery_combat_place or SCENE_PLACES value must be one of these, or a new picture the plan asks the designer to make.');
  parts.push('  ' + pictureKeys().join(', '));
  for (const f of files) {
    const text = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
    parts.push('\n\n===== FILE: ' + f + ' =====\n' + text.trimEnd());
  }
  const bundle = parts.join('\n') + '\n';

  const outAbs = path.join(ROOT, args.out);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  fs.writeFileSync(outAbs, bundle);

  const total = tokens(Buffer.byteLength(bundle));
  console.log(`Wrote ${args.out}: groups ${groups.join(', ')}; ${files.length} files, ~${k(total)} tokens.`);
  if (total > WARN_TOKENS) console.log(`  Over the ${k(WARN_TOKENS)} target; drop a group or two.`);
}

// ---------- review mode ----------
const REVIEW_RULES = ['Resources & Quest/NARRATIVE_GUIDELINES.md', 'Resources & Quest/QUEST_DESIGN_RULES.md'];
const REVIEW_TASK = `You are a sharp, honest developmental editor for interactive fiction. Review the draft against the house rules, the facts and the built scenes above (use them to check continuity: what the player already knows, how each existing NPC talks, what the built places contain). Look for what is still wrong.

Report under these headings, quoting section names and lines and giving rewrites:
1. Continuity with the built scenes: contradictions, voice drift for existing NPCs, facts the player could not know.
2. Dialogue: stiff, expository or cardboard lines; player lines without voice.
3. Structure and flag logic. Apply QUEST_DESIGN_RULES.md sections 2 and 4. Check whether the same future scene works after every completed route. Flag avoidable permanent splits, misleading choices, missing consequences, dead ends, contradictory paths and unused or unset flags. Respect established outcomes.
4. Prose: breaches of NARRATIVE_GUIDELINES.md (quote the rule), repetition along one path.
5. The three best improvements left, in order of impact.
Skip praise. Do not repeat points the history says were applied or rejected. Keep it under 1,800 words.`;

function resolveRepoPath(p) {
  for (const cand of [p, path.join('Resources & Quest', p)]) if (fs.existsSync(path.join(ROOT, cand))) return cand.split(path.sep).join('/');
  return null;
}

function readReviewNotes(file) {
  const out = {};
  let key = null;
  for (const line of fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n').split('\n')) {
    const h = /^## +(\w+)/.exec(line);
    if (h) { key = h[1].toLowerCase(); out[key] = []; continue; }
    if (key) out[key].push(line);
  }
  for (const k of Object.keys(out)) out[k] = out[k].join('\n').trim();
  return out;
}

function reviewFiles(text) {
  const list = [];
  for (const line of (text || '').split('\n')) {
    const m = /^- +([^|]+?)(?::(\d+)-(\d+))?\s*(?:\|\s*(.*))?$/.exec(line.trim());
    if (!m) continue;
    const rel = resolveRepoPath(m[1].trim());
    if (!rel) { console.warn('  missing, skipped: ' + m[1].trim()); continue; }
    list.push({ rel, from: m[2] ? Number(m[2]) : null, to: m[3] ? Number(m[3]) : null, why: m[4] || '' });
  }
  return list;
}

// Plain http instead of fetch: Node's fetch gives up on its own after 300 s without a reply.
function postJson(url, data) {
  return new Promise((resolve, reject) => {
    const payload = Buffer.from(JSON.stringify(data));
    const req = http.request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': payload.length } }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('error', reject);
      res.on('end', () => {
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
        catch (e) { reject(new Error('HTTP ' + res.statusCode + ', not a JSON reply')); }
      });
    });
    req.on('error', reject);
    req.end(payload);
  });
}

async function buildReview(args) {
  const draft = resolveRepoPath(args.review);
  if (!draft) throw new Error('No such draft: ' + args.review);
  const notesFile = draft.replace(/\.(md|txt)$/, '') + '.review.md';
  if (!fs.existsSync(path.join(ROOT, notesFile))) throw new Error('No notes file: ' + notesFile + ' (sections: ## Facts, ## Files, ## History, ## Task)');
  const notes = readReviewNotes(notesFile);
  const name = path.basename(draft).replace(/\.(md|txt)$/, '');
  const out = args.outSet ? args.out : 'dist/' + name + '_review_bundle.txt';

  const read = f => fs.readFileSync(path.join(ROOT, f.rel), 'utf8').replace(/\r\n/g, '\n');
  const files = [...REVIEW_RULES.map(rel => ({ rel, why: 'house rules' })), ...reviewFiles(notes.files)];
  const parts = ['REVIEW BUNDLE: a ChoiceScript open-world fantasy life simulator with D&D 5e-style fights. Built ' + new Date().toISOString().slice(0, 10) + ' by tools/build_planning_bundle.js --review.'];
  parts.push('Review quest structure against QUEST_DESIGN_RULES.md sections 2 and 4. Use the approved outcome as the reference for every path.');
  if (notes.facts) parts.push('\nESTABLISHED FACTS (treat as canon)\n' + notes.facts);
  if (notes.history) parts.push('\nEARLIER REVIEWS AND WHAT HAPPENED TO THEM\n' + notes.history);
  for (const f of files) {
    let text = read(f);
    let label = f.rel;
    if (f.from) { text = text.split('\n').slice(f.from - 1, f.to).join('\n'); label += ', lines ' + f.from + '-' + f.to; }
    if (f.why) label += ' (' + f.why + ')';
    parts.push('\n\n===== FILE: ' + label + ' =====\n' + text.trimEnd());
  }
  parts.push('\n\n===== FILE: ' + draft + ' (THE DRAFT TO REVIEW) =====\n' + read({ rel: draft }).trimEnd());
  parts.push('\n\n===== TASK =====\n' + (notes.task || REVIEW_TASK));
  const bundle = parts.join('\n') + '\n';

  const outAbs = path.join(ROOT, out);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  fs.writeFileSync(outAbs, bundle);
  console.log(`Wrote ${out}: ${files.length + 1} files, ~${k(tokens(Buffer.byteLength(bundle)))} tokens.`);
  if (!args.send) return;

  console.log('Sending through the AI Studio bridge (it waits up to 15 minutes; leave the bridge tab open)...');
  const t0 = Date.now();
  let body;
  try {
    body = await postJson('http://127.0.0.1:5000/rp_generate', { mode: 'aistudio', system: '', prompt: bundle, timeout: 900, long: true });
  } catch (e) {
    throw new Error('The request to the Mempalace server on port 5000 failed (' + e.message + ').');
  }
  const secs = Math.round((Date.now() - t0) / 1000);
  if (body.status !== 'SUCCESS' || !body.text) {
    const why = body.reason || body.error || 'unknown error';
    console.log(secs < 15
      ? `The bridge refused the job straight away: ${why}. Check the bridge chat in AI Studio: if nothing is running there, clear it and run again.`
      : `No reply after ${secs} s: ${why}. If AI Studio is still writing, copy the reply from the tab when it finishes.`);
    process.exitCode = 1;
    return;
  }
  const replyFile = 'dist/' + name + '_review_reply.md';
  fs.writeFileSync(path.join(ROOT, replyFile), body.text + '\n');
  console.log(`Reply in ${secs} s, written to ${replyFile}.`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.review) return buildReview(args);
  if (args.list) {
    for (const name of Object.keys(CONFIG.groups)) {
      const files = groupFiles(name);
      console.log(`${name.padEnd(14)} ~${k(tokens(sizeOf(files)))} tokens, ${files.length} files`);
    }
    return;
  }

  const startingGroups = args.interactive ? readSavedGroups() : CONFIG.default;
  const selected = new Set(['core', ...startingGroups, ...args.with]);
  for (const name of args.without) if (name !== 'core') selected.delete(name);
  const groups = args.interactive ? await pickGroups(selected) : [...selected];
  if (!groups) {
    console.log('Planning bundle cancelled.');
    process.exitCode = 2;
    return;
  }
  writeBundle(args, groups);
  if (args.interactive) saveGroups(groups);
}

// The story boards' Bundle window (build_context_bundle.js) offers the same groups and writes the same two lists.
module.exports = { expand, sceneMap, pictureKeys, readSavedGroups, WARN_TOKENS };

if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
