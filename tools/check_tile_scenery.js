// check_tile_scenery.js -- every overworld map tile must show a backdrop picture when the player stands on it.
// A tile resolves through web/mygame/scenery.js exactly as the game does: its RULES give the tile's name (slugged), then its kind, and the first
// name that is a picture key in scenery-data.js, directly or through scenery.js's ALIAS table, wins. A tile with no picture shows a blank backdrop.
// The fix for a blank tile is a picture named for the tile (Wallpaper/<Tile_Name>_Day.png / _Night.png) or one ALIAS line in scenery.js
// pointing the tile's slug at an existing key (carrowmark -> carrowmark_bailey).
// Also checks the camp page (overworld/camp) on every tile the player can camp on.
// Run: node tools/check_tile_scenery.js        (exit 1 if any tile is blank)
const fs = require("fs"), path = require("path");
const D = path.join(__dirname, "..", "web", "mygame");

// just enough of a browser for scenery.js to load without drawing anything
const el = () => ({ style: {}, classList: { add() {}, remove() {}, contains() { return false; } }, appendChild() {}, setAttribute() {}, addEventListener() {}, querySelectorAll() { return []; } });
global.window = global;
global.document = { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, createElement: el, body: el(), head: el(), readyState: "loading", documentElement: el() };
global.localStorage = { getItem() { return null; }, setItem() {} };
global.setInterval = () => 0; global.setTimeout = () => 0; global.addEventListener = () => {};
require(path.join(D, "overworld-data.js")); require(path.join(D, "scenery-data.js")); require(path.join(D, "scenery.js"));

// scenery.js keeps ALIAS private, so read the literal from its source
const src = fs.readFileSync(path.join(D, "scenery.js"), "utf8"), at = src.indexOf("var ALIAS = {");
const ALIAS = eval("(" + src.slice(at + 12, src.indexOf("};", at) + 1) + ")");
const ART = window.SCENERY_ART;
const pick = (names) => names.map((x) => ART[x] ? x : (ALIAS[x] || x)).find((k) => ART[k]);

const N = window.Overworld.nodes, SETTLED = new Set(["city", "town", "village", "fort"]);
let bad = 0, n = 0;
for (const id in N) {
  const t = N[id]; n++;
  const label = t.name + " (" + id + ", " + t.kind + ")";
  const map = pick(window.Scenery.placeNames({ sceneName: "overworld/overworld", ow_on: true, ow_pos: id, clock_hour: 12 }));
  if (!map) { console.log("BLANK on the map:  " + label); bad++; }
  if (!SETTLED.has(t.kind)) {
    const camp = pick(window.Scenery.placeNames({ sceneName: "overworld/camp", ow_on: true, ow_pos: id, clock_hour: 22 }));
    if (!camp) { console.log("BLANK at camp:     " + label); bad++; }
  }
}
console.log(bad ? bad + " blank backdrop(s) across " + n + " tiles" : "every one of " + n + " tiles has a map picture (and a camp picture where camping is allowed)");
process.exit(bad ? 1 : 0);
