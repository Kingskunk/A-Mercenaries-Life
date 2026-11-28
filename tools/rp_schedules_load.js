/*
 * rp_schedules_load.js -- loads the roleplay weekly schedules (web/mygame/rp-schedules/*.js) into a node tool,
 * in the same order as web/mygame/index.html. Call after `global.window = global`.
 */
"use strict";
const fs = require("fs");
const path = require("path");

module.exports = function loadSchedules(gameDir) {
  const html = fs.readFileSync(path.join(gameDir, "index.html"), "utf8");
  const listed = [];
  const re = /<script[^>]*src=["'](rp-schedules\/[^"']+)["']/g;
  let m;
  while ((m = re.exec(html))) listed.push(m[1]);
  listed.forEach((rel) => require(path.join(gameDir, rel)));
  const dir = path.join(gameDir, "rp-schedules");
  const onDisk = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => "rp-schedules/" + f)
    : [];
  const missing = onDisk.filter((f) => listed.indexOf(f) === -1);
  return { loaded: listed, notInIndex: missing };
};
