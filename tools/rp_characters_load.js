/*
 * rp_characters_load.js -- loads the roleplay character and scene sheets (web/mygame/rp-characters/*.js) into a node tool,
 * in the same order as the page: the <script src="rp-characters/..."> tags in web/mygame/index.html.
 * Call it right after `require(path.join(GAME, "rp-data.js"))`. Returns the paths loaded and any file on disk missing from index.html.
 */
"use strict";
const fs = require("fs");
const path = require("path");

module.exports = function loadCharacters(gameDir) {
  const html = fs.readFileSync(path.join(gameDir, "index.html"), "utf8");
  const listed = [];
  const re = /<script[^>]*src=["'](rp-characters\/[^"']+)["']/g;
  let m;
  while ((m = re.exec(html))) listed.push(m[1]);
  listed.forEach((rel) => require(path.join(gameDir, rel)));
  const dir = path.join(gameDir, "rp-characters");
  const onDisk = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => "rp-characters/" + f)
    : [];
  const missing = onDisk.filter((f) => listed.indexOf(f) === -1);
  return { loaded: listed, notInIndex: missing };
};
