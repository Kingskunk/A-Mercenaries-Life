#!/usr/bin/env node
/*
 * rp_redistill.js -- rewrites saved companion memories with the memory writer as it is now (2026-12-23), from each visit's
 * saved transcript, and rebuilds the companion's lasting-facts list. Use it after the writer's rules change, so old
 * memories lose wording the new rules fix (lasting facts in the past tense, sex blurred into "deep intimacy").
 *
 * Without --write it only shows each old memory beside the new one and saves nothing. With --write it saves the new ones,
 * oldest first (each is written with the visit before it already rewritten, as the game does), then rebuilds the lasting
 * facts once. A memory with no saved transcript (saved before transcripts were kept, or typed by hand) is left as it is.
 * Calls are made one at a time.
 *
 * Usage:
 *   node tools/rp_redistill.js --list                                  worlds, companions and how many memories each has
 *   node tools/rp_redistill.js <room> --model <id>                     show every memory of that companion, old and new
 *   node tools/rp_redistill.js <room> --model <id> --ids msg_900_day20_clara_talk,msg_960_day24_clara_talk
 *   node tools/rp_redistill.js <room> --model <id> --write             rewrite them all and rebuild the lasting facts
 *   node tools/rp_redistill.js --world <world id> --model <id> --write every companion in one playthrough
 *   node tools/rp_redistill.js <room> --model <id> --lasting-only      only rebuild the lasting facts
 *   Options: --server URL (default http://localhost:5000), --mode openrouter|aistudio (default openrouter)
 *
 * <room> is a room name from --list (thread_cs_clara_marlow_w...) or its thread id (the same without "thread_").
 * --model is the OpenRouter model that writes the memories, as picked in the game's console. Never hardcode one.
 */
"use strict";

const args = process.argv.slice(2);
let server = "http://localhost:5000", model = "", mode = "openrouter", write = false, list = false, lastingOnly = false;
let room = "", world = "", ids = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--server") server = String(args[++i] || "").replace(/\/+$/, "");
  else if (a === "--model") model = args[++i] || "";
  else if (a === "--mode") mode = args[++i] || "openrouter";
  else if (a === "--write") write = true;
  else if (a === "--list") list = true;
  else if (a === "--lasting-only") lastingOnly = true;
  else if (a === "--world") world = args[++i] || "";
  else if (a === "--ids") ids = String(args[++i] || "").split(",").map((x) => x.trim()).filter(Boolean);
  else if (!room && !a.startsWith("--")) room = a;
  else { console.error("Unknown argument: " + a); process.exit(2); }
}

async function call(route, body, timeoutMs) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs || 200000);
  try {
    const r = await fetch(server + route, body === undefined
      ? { signal: ctl.signal }
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl.signal });
    let j = null;
    try { j = await r.json(); } catch (e) { j = null; }
    return { ok: r.ok, status: r.status, body: j };
  } catch (e) {
    return { ok: false, status: 0, body: { error: e.name === "AbortError" ? "no answer in time" : String(e.message || e) } };
  } finally { clearTimeout(timer); }
}
const threadOf = (r) => String(r).replace(/^thread_/, "");
const hr = (t) => console.log("\n" + "=".repeat(8) + " " + t + " " + "=".repeat(Math.max(4, 60 - t.length)));
const indent = (t) => String(t || "").split("\n").map((l) => "    " + l).join("\n");

async function worlds() {
  const r = await call("/list_cs_worlds");
  if (!r.ok || !r.body) { console.error("Could not list worlds: HTTP " + r.status + " " + JSON.stringify(r.body)); process.exit(1); }
  return Array.isArray(r.body) ? r.body : (r.body.worlds || []);
}

async function doRoom(roomName) {
  const thread = threadOf(roomName);
  hr(thread);
  if (!lastingOnly) {
    const got = await call("/get_npc_memories", { thread_id: thread, current_day: 99999999, max_visit: 999999999 });
    const all = ((got.body || {}).all || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    if (!all.length) { console.log("  no memories"); return 0; }
    const picked = ids ? all.filter((m) => ids.indexOf(m.source) !== -1) : all;
    if (ids && picked.length !== ids.length) console.log("  not found: " + ids.filter((x) => !all.some((m) => m.source === x)).join(", "));
    let failed = 0;
    for (const m of picked) {
      console.log("\n" + m.source + (m.has_transcript ? "" : "   (no saved transcript: left as it is)"));
      console.log("  before:\n" + indent(m.content));
      if (!m.has_transcript) continue;
      const r = await call("/redistill_memory", { thread_id: thread, id: m.source, model, mode, preview: !write, skip_lasting: true, timeout: 150 }, 320000);
      if (r.body && r.body.status === "success") {
        console.log("  after" + (write ? " (saved)" : " (not saved: add --write to keep it)") + ":\n" + indent(r.body.memory));
      } else {
        failed++;
        console.log("  FAILED: HTTP " + r.status + " " + JSON.stringify(r.body));
      }
    }
    if (!write) return failed;
    if (failed) console.log("\n  " + failed + " memory(ies) failed and kept their old text.");
  }
  console.log("\n  rebuilding the lasting facts...");
  const lf = await call("/rebuild_lasting_facts", { thread_id: thread, from_order: 0, model, wait: true }, 1800000);
  if (lf.body && lf.body.status === "success") {
    console.log("  what is true now:\n" + (lf.body.facts.length ? lf.body.facts.map((f) => "    - " + f).join("\n") : "    (nothing lasting yet)"));
    return 0;
  }
  console.log("  lasting facts FAILED: HTTP " + lf.status + " " + JSON.stringify(lf.body));
  return 1;
}

(async function main() {
  if (list) {
    for (const w of await worlds()) {
      console.log((w.world_id || "?") + "  " + (w.character || "") + (w.label ? " (" + w.label + ")" : "") + "  " + (w.memory_count || 0) + " memories");
      for (const r of (w.rooms || [])) console.log("    " + r);
    }
    return;
  }
  if (!model) { console.error("Give --model <OpenRouter model id>: the model that writes the memories."); process.exit(2); }
  let rooms = [];
  if (world) {
    const w = (await worlds()).find((x) => x.world_id === world);
    if (!w) { console.error("No world " + world + " (see --list)."); process.exit(2); }
    rooms = w.rooms || [];
  } else if (room) rooms = [room];
  else { console.error("Give a room (see --list) or --world <id>."); process.exit(2); }
  if (ids && rooms.length > 1) { console.error("--ids works with one room only."); process.exit(2); }
  console.log("Server " + server + " · model " + model + " · " + (lastingOnly ? "lasting facts only" : write ? "WRITING new memories" : "preview only, nothing saved"));
  let failures = 0;
  for (const r of rooms) failures += await doRoom(r);
  hr("done");
  console.log(failures ? failures + " problem(s)." : (write || lastingOnly ? "Saved." : "Nothing was saved. Run again with --write to keep the new memories."));
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
