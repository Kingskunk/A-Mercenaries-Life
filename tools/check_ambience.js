// Exercise the game's own mixer with each registered backdrop as its only location.
// District defaults, weather, travel and random one-shots must not conceal a silent yard.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function checkAmbience(gameDir = path.resolve(__dirname, "../web/mygame"),
                       audioDir = path.resolve(__dirname, "../ambience")) {
  const w = { document: { readyState: "loading", addEventListener() {} }, addEventListener() {} };
  w.window = w;
  const context = vm.createContext(w);
  for (const file of ["scenery-data", "scenery", "ambience-data", "ambience"]) {
    const filename = path.join(gameDir, file + ".js");
    vm.runInContext(fs.readFileSync(filename, "utf8"), context, {filename});
  }
  if (!w.SCENERY_ART || !Object.keys(w.SCENERY_ART).length || !w.Ambience)
    throw new Error("Missing or empty scenery or ambience manifest");

  const names = new Set(w.Scenery.backdropNames());
  const errors = new Set(), checked = new Set();
  w.Scenery.placeNames = s => [s.scenery_subplace];
  for (const name of names) {
    for (const [hour, period] of [[12, "Midday"], [23, "Night"]]) {
      w.stats = { sceneName: "", scenery_subplace: name, clock_hour: hour, time_period: period };
      const mix = w.Ambience.targets();
      const loops = Object.keys(mix).filter(key => Number.isFinite(mix[key]) && mix[key] > 0);
      if (!w.Ambience.place() || !loops.length)
        errors.add(name + " (" + period + ") has no playable background");
      for (const key of loops) {
        if (checked.has(key)) continue;
        checked.add(key);
        const file = path.join(audioDir, key + ".ogg");
        try {
          const fd = fs.openSync(file, "r");
          try {
            const header = Buffer.alloc(4);
            fs.readSync(fd, header, 0, 4, 0);
            if (header.toString() !== "OggS" || fs.fstatSync(fd).size <= 27)
              throw new Error("empty or invalid Ogg header");
          } finally { fs.closeSync(fd); }
        } catch (e) {
          errors.add(name + " (" + period + ") needs " + key + ".ogg (" + (e.code || e.message) + ")");
        }
      }
    }
  }
  if (errors.size) throw new Error("Ambience coverage failed\n  " + [...errors].join("\n  ") +
    "\nCheck SOUND and ALIAS in web/mygame/ambience.js and the files in ambience/. Run node tools/make_ambience.js --manifest-only after changing Ogg files.");
  return "Ambience OK for " + names.size + " scenery names at midday and night (" + checked.size + " background files checked)";
}

module.exports = checkAmbience;
if (require.main === module) {
  try { console.log(checkAmbience()); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
