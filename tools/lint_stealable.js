#!/usr/bin/env node
// lint_stealable.js (2026-12-23) -- runs in tools/lint_all.js. Whatever folder it is given, it checks the whole catalog: a gem or piece of jewelry that robbers and thieves can take
// (web/mygame/discard.js theftPlan) but that a quest, hunt or dungeon scene tests, grants or spends, with no keep tag to protect it. The work is in tools/audit_discardable.js --check-steal.
const path = require("path");
const r = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "audit_discardable.js"), "--check-steal"], { encoding: "utf8", cwd: path.resolve(__dirname, "..") });
process.stdout.write(r.stdout || "");
if (r.stderr) process.stdout.write(r.stderr);
process.exitCode = r.status || 0;
