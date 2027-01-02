knownScenes = [];
var scene_object = "";
var success = true;
var skip = false;
var loadFailed = false;

var rootDir;

if (typeof process != "undefined") {
  var outputFile = process.argv[2] || "output.html";
  rootDir = process.argv[3];
  if (rootDir) {
    rootDir += "/";
  } else {
    rootDir = "web/";
  }
  global.rootDir = rootDir;
  // Windows' virus scanner briefly locks files it has just seen written, which fails an `open` with "UNKNOWN ... errno -4094"; tools/fs_retry.js retries just those, here and in the
  // child processes below (through NODE_OPTIONS), so a compile no longer dies on a lock that is gone a moment later.
  require('./tools/fs_retry.js');
  process.env.NODE_OPTIONS = ((process.env.NODE_OPTIONS || '') + ' --require "' + require('path').join(__dirname, 'tools', 'fs_retry.js').replace(/\\/g, '/') + '"').trim();
  fs = require('fs');
  path = require('path');
  vm = require('vm');
  // Regenerate web/mygame/equipment-data.generated.js from equipment.txt before
  // bundling, so play_game.html never ships a stale equipment catalog -- see that
  // script's header comment for why this exists instead of a hand-maintained copy.
  // tools/gen_gear.js first: it writes the item blocks (loadout branches, dossier and inventory lines,
  // shop menus) from tools/gear_catalog.json into the scenes that gen_equipment_data.js then parses.
  require(path.join(__dirname, 'tools', 'gen_gear.js'));
  require(path.join(__dirname, 'tools', 'gen_equipment_data.js'));
  // The feats' rules and the Training Manual's data (tools/feat_book.json). After gen_gear.js, whose weapon kinds it reads.
  require(path.join(__dirname, 'tools', 'gen_feats.js'));
  // The district table the sidebar's Travel button reads (minutes come from the scene's own distances).
  require(path.join(__dirname, 'tools', 'gen_city_data.js'));
  // startup.txt is built from web/mygame/scenes/startup_parts/ (the source); join them before anything reads it. gen_gear.js above already did after writing its part.
  require(path.join(__dirname, 'tools', 'build_startup.js')).write();
  // Reject blank choice destinations before converting assets or publishing HTML.
  var landings = require('child_process').spawnSync(process.execPath, [
    path.join(__dirname, 'tools', 'lint_blank_landing.js'), '--check', path.resolve(rootDir, 'mygame', 'scenes')
  ], { stdio: 'inherit' });
  if (landings.error) throw landings.error;
  if (landings.status !== 0) process.exit(1);
  // The backdrops (Wallpaper/ -> scenery/) and the sounds (Sounds/ -> ambience/) are converted copies the game loads. Rebuild any whose source is newer, so replacing a picture or a recording
  // and compiling is all it takes. Each tool's --check says whether anything is stale (and is quick); the rebuild needs Chrome (headless) and takes about a minute per few files. A failure only warns.
  // gen_overworld_art.js is in the same list: the overworld's drawn features (overworld-art/*.svg) are art like the backdrops are, and nobody should have to remember a
  // step after drawing one. Its --check is instant and it needs no Chrome, so it costs nothing on a compile where the map has not changed.
  // gen_quick_start.js plays the prologue and rewrites the Quick Start's state (prologue/quick_start.txt) when the prologue or its route has changed since. It needs no Chrome either.
  [['gen_ui_art.js', ['--scenery']], ['make_ambience.js', []], ['gen_overworld_art.js', []], ['gen_quick_start.js', []]].forEach(function(job) {
    var cp = require('child_process'), script = path.join(__dirname, 'tools', job[0]);
    if (cp.spawnSync(process.execPath, [script].concat(job[1], ['--check']), {stdio: 'ignore'}).status !== 0) {
      console.log('Rebuilding with tools/' + job[0] + ' (a source is newer than its converted copy)...');
      var r = cp.spawnSync(process.execPath, [script].concat(job[1]), {stdio: 'inherit'});
      if (r.status !== 0) console.log('WARNING: tools/' + job[0] + ' failed; the game keeps the old copies.');
    }
  });
  // Fail before writing HTML or packaging dist if a scene/tile lacks a backdrop, a backdrop is silent, a choice button wraps (>109 chars), or wearable gear lacks a clean RP visual look.
  try {
    console.log(require('./tools/check_scenery.js')(path.resolve(rootDir, 'mygame')));
    console.log(require('./tools/check_ambience.js')(path.resolve(rootDir, 'mygame')));
    console.log(require('./tools/lint_choice_length.js')(path.resolve(rootDir, 'mygame', 'scenes')));
    console.log(require('./tools/check_rp_gear_looks.js')(path.resolve(rootDir, 'mygame')));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  load = function(file) {
    vm.runInThisContext(fs.readFileSync(file), file);
  };
  load(rootDir+ "scene.js");
  load(rootDir+"navigator.js");
  load(rootDir+"util.js");
  load("headless.js");
  load(rootDir+"mygame/mygame.js");
  load("mygamegenerator.js");
  var {content} = compile();
  var outputFiles = process.argv[2] ? [process.argv[2]] : ["play_game.html", "output.html"];
  for (var file of outputFiles) {
    fs.writeFileSync(file, content, "utf8");
    console.log('Generated', path.resolve(file));
  }
  // The default compile (no output file named) also packs the installable tablet app into dist/ (tools/build_app.js; see Resources & Quest/APP_PACKAGING.md), so one run publishes both.
  // A compile to a named file (the tests and scratch builds do that) leaves dist/ alone. A failed pack is reported, never fatal: the game itself has compiled.
  if (!process.argv[2]) {
    var packed = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'tools', 'build_app.js'), '--no-compile'], {cwd: __dirname, stdio: 'inherit'});
    if (packed.status !== 0) console.log('WARNING: tools/build_app.js failed; dist/ was not updated.');
  }
}

if (!rootDir) rootDir = "web/";

function compile(){
  if (typeof window !== 'undefined' && "file:" === window.location.protocol && !window.slurpedFiles) {
    window.loading.innerHTML = "<p>Please \"upload\" the choicescript folder (including compile.html).</p>";
    var input = document.createElement("input");
    input.type = "file";
    input.webkitdirectory = true;
    loading.appendChild(input);
    input.addEventListener('change', function() {
      var candidates = [];
      var numFiles = input.files.length;
      for (var i = 0; i < numFiles; i++) {
        var file = input.files[i];
        if (input.files[i].name == "scene.js") {
          candidates.push(file);
        }
      }
      if (!candidates.length) {
        alert("We couldn't find scene.js in the folder you chose. Please try again. (Note that compile.html requires access to the entire choicescript directory, not just the mygame folder");
      } else if (candidates.length > 1) {
        if (candidates.length > 1) {
          alert("There were multiple files called scene.js in the folder you chose. Please try again.\n" +
            candidates.map(function(file) {return "\u2022 " + file.webkitRelativePath}).join("\n"));
        }
      }
      rootDir = candidates[0].webkitRelativePath.replace(/\/scene.js$/, "/");
      var rootDirTest = new RegExp("^" + rootDir + ".*\.(js|css|html|txt)");
      loading.innerHTML = "";
      var webFiles = [].filter.call(input.files, function(file) {
        return rootDirTest.test(file.webkitRelativePath);
      });
      Promise.all(webFiles.map(function(file) {return new Response(file).text()})).then(function(results) {
        window.slurpedFiles = {};
        for (var i = 0; i < webFiles.length; i++) {
          slurpedFiles[webFiles[i].webkitRelativePath] = results[i];
        }
        slurpFile = function(url, throwOnError) {
          var parts = url.split('/');
          var newParts = [];
          for (var i = 0; i < parts.length; i++) {
            if (".." === parts[i]) {
              newParts.pop();
            } else {
              newParts.push(parts[i]);
            }
          }
          url = newParts.join('/');
          if (throwOnError && ! slurpedFiles[url]) {
            throw new Error("Error: Could not open " + url);
          }
          return slurpedFiles[url];
        }
        var compiledResult = compile();
        if (compiledResult) finish(compiledResult);
      })
    });
    return;
  }

  function safeSlurpFile(file) {
    try {
      return slurpFile(file, false);
    } catch (e) {
      return null;
    }
  }

  //1. Grab the game's html file
  var url = rootDir+"mygame/index.html";
  var game_html = slurpFile(url, true);
    
  //2. Find and extract all .js file data
  var next_file = "";
  var patt = /<script.*?src=["'](.*?)["'][^>]*><\/script>/gim;
  var doesMatch;
  var jsStore = "";
  console.log("\nExtracting js data from:");
  while (doesMatch = patt.exec(game_html)) {
    console.log(doesMatch[1]);
    if (doesMatch[1] === 'mygame.js') {
      next_file = generateMygame();
    } else {
      next_file = safeSlurpFile(rootDir + 'mygame/' + doesMatch[1]);
    }
    if (next_file != "undefined" && next_file !== null) {
      jsStore = jsStore + "\n;\n" + next_file;
    }
  }
  
  console.log("");
  
  //3. Find and extract all .css file data
  patt = /^<link[\s][\w'"\=\s\.\/]*[\s]?href\=["']([\w\.\/]*.css)["']/gim;
  var cssStore = "";
  console.log("\nExtracting css data from:");
  while (doesMatch = patt.exec(game_html)) {
    // console.log(doesMatch[0]);
    console.log(doesMatch[1]);
    next_file = slurpFile(rootDir+'mygame/' + doesMatch[1], true);
    if (next_file != "undefined" && next_file !== null) {
      cssStore = cssStore + next_file;
    }
  }

  //4. Remove css links
  patt = /^<link[\s][\w'"\=\s\.\/]*>/gim;
  game_html=game_html.replace(patt,"");

  //5. Remove js links
  patt = /^<script src\=[^>]*><\/script>/gim;
  game_html=game_html.replace(patt,"");

  //6. Slice the document and check for a *title
  var top = game_html.slice(0, (game_html.indexOf("</head>") - 1));
  var bottom = game_html.slice((game_html.indexOf("</head>")),game_html.length);

  //7.1 Find scene files (as we can't read the dir)
  console.log("");
  console.log("Searching for scene files...");
  for (var i = 0; i < nav._sceneList.length; i++) {
    addFile(nav._sceneList[i] + ".txt");
  }
  verifyFileName("choicescript_stats.txt");
  verifyFileName("choicescript_upgrade.txt");
  verifyFileName("calendar.txt");
  // "combat" is a *gosub_scene-only subroutine library (see combat.txt's own
  // header comment) and is deliberately NOT in *scene_list -- adding it there
  // would hijack *finish's implicit "continue to the next scene" chain (see
  // nav.nextSceneName). It is named here for the record; since 2026-11-26 the
  // compile also takes every scene file under scenes/ itself (addEveryScene,
  // after this list), so a file left off this list is still built.
  verifyFileName("combat.txt");
  // Combat's supporting modules are *gosub_scene-only libraries, just like combat.txt itself. Keep them out of
  // *scene_list so they cannot affect the chapter-to-chapter *finish chain, but include them in compiled builds
  // or the runtime loader cannot find the extracted type, movement, and AI labels.
  verifyFileName("combat_types.txt");
  verifyFileName("combat_movement.txt");
  verifyFileName("combat_ai.txt");
  // "combat_prose" holds combat.txt's static narration text pools, split out 2026-09-28 to keep combat.txt
  // mechanics-focused (see combat_prose.txt's own header comment). Reached only via *gosub_scene combat_prose
  // <label>, never *goto_scene/*finish, same shape as combat.txt/death.txt/equipment.txt -- deliberately NOT in
  // *scene_list, so it needs its own line here or a compiled build fails with "scene doesn't exist" the moment
  // any fight tries to print a weapon hit, an enemy type's line, or a spell's flavor text.
  verifyFileName("combat_prose.txt");
  // "combat_spells" holds the resolution logic for every named spell cast in combat, split out of startup.txt
  // 2026-09-28 (see combat_spells.txt's own header comment) -- the first of startup.txt's subroutine categories
  // to move, since it's the one actively growing. Same shape as combat_prose.txt just above: NOT in *scene_list,
  // needs its own line here or a compiled build fails with "scene doesn't exist" the moment a player casts one.
  verifyFileName("combat_spells.txt");
  // "character_stats" holds the D&D 5e stat/modifier/skill-grant derivation (update_dnd_stats and its helpers),
  // split out of startup.txt 2026-09-28 (see character_stats.txt's own header comment). Same shape as the two
  // combat_* files above: NOT in *scene_list, needs its own line here or a compiled build fails with "scene
  // doesn't exist" the moment chargen (or a dev preset, or a level-up) tries to derive stats.
  verifyFileName("character_stats.txt");
  // "combat_dice" holds the combat-only attack-roll/damage resolution primitives (resolve_enemy_attack,
  // resolve_ally_attack, resolve_player_hit, resist/vuln math, etc.), split out of startup.txt 2026-09-28 (see
  // combat_dice.txt's own header comment). roll_d20_check/roll_skill_check stayed in startup.txt since they're
  // used well beyond combat. Same shape as the other combat_* files: NOT in *scene_list, needs its own line here
  // or a compiled build fails with "scene doesn't exist" the moment any attack resolves.
  verifyFileName("combat_dice.txt");
  // "combat_abilities" holds the enemy ability system (COMBAT_ENGINE_PLAN.md 3.4a: the Net, feints, venom riders, Undead Fortitude), with its
  // generated ability_facts_load block from tools/ability_book.json. Same shape as the other combat_* files: NOT in *scene_list, needs its own
  // line here or a compiled build fails with "scene doesn't exist" the first time any enemy fight sets up.
  verifyFileName("combat_abilities.txt");
  // "combat_arrows" holds what every special arrow does, whoever shoots it (2027-01-02). Same shape as the other combat_* files: NOT in *scene_list, so it needs its own line here.
  verifyFileName("combat_arrows.txt");
  // "combat_coatings" holds the oils and poisons spread on weapons, whoever uses them (2027-01-02). Same shape: NOT in *scene_list, so it needs its own line here.
  verifyFileName("combat_coatings.txt");
  // "character_progression" holds class resource pools (Second Wind, Rage), rest recovery, and leveling (Second
  // Wind, do_level_up, training, etc.), split out of startup.txt 2026-09-28 (see character_progression.txt's own
  // header comment) -- the widest caller spread of any split so far (8 files). Same shape as the other split
  // files: NOT in *scene_list, needs its own line here or a compiled build fails with "scene doesn't exist" the
  // moment a rest, a level-up, or a class-resource spend actually happens.
  verifyFileName("character_progression.txt");
  // "economy" holds currency_add, describe_silver_amount, resolve_wager, buy_tavern_item and the unique/grooming
  // buff system, split out of startup.txt 2026-09-28 (see economy.txt's own header comment) -- the widest split
  // by raw call-site count (~146 sites across 11 quest files, though every one was already *gosub_scene startup
  // <label>, so it was a pure rename). Same shape as the other split files: NOT in *scene_list, needs its own
  // line here or a compiled build fails with "scene doesn't exist" the moment any purchase or reward happens.
  verifyFileName("economy.txt");
  // "dice_engine" holds the shared d20 roller (roll_d20_check) and the general skill-check system built on it
  // (skill_lookup, roll_skill_check), split out of startup.txt 2026-09-28 (see dice_engine.txt's own header
  // comment) -- the widest split by raw call-site count of all six (~195 sites across 10 quest files, since
  // skill checks happen everywhere, not just combat). Same shape as the other split files: NOT in *scene_list,
  // needs its own line here or a compiled build fails with "scene doesn't exist" the moment ANY d20 check
  // happens anywhere in the game.
  verifyFileName("dice_engine.txt");
  // "character_buffs" holds timed ability-score boons (refresh_boon_flags/recalculate_buff_stats/bs_add) and
  // worn-gear score bonuses (recalculate_equipment_bonuses/eb_take/recalculate_attuned_bonuses), split out of
  // startup.txt 2026-09-28 (see character_buffs.txt's own header comment) -- the seventh and (for now) last
  // split. Same shape as the other split files: NOT in *scene_list, needs its own line here or a compiled
  // build fails with "scene doesn't exist" the moment a buff or equipment change recalculates.
  verifyFileName("character_buffs.txt");
  // "aging" holds the aging rules (lifespans, age stages, ailments, natural death; aging.txt's own header), reached only by *gosub_scene aging <label>
  // from calendar.txt, character_buffs.txt and the dossier. NOT in *scene_list, so it needs its own line here.
  verifyFileName("aging.txt");
  // "death" is a *goto_scene-only shared death screen (see death.txt's own
  // header comment) and, same as combat.txt above, is deliberately NOT in
  // *scene_list -- it isn't "the next chapter" for anyone's *finish chain,
  // it's a jump target reached on death from any location's own scene.
  verifyFileName("death.txt");
  // "dev_hub" is the developer menu (mode_select, dev_jump_menu, the combat dev-test hub), split out of
  // startup.txt 2026-09-28 (see dev_hub.txt's own header comment) -- the eighth split, and a *goto_scene-only
  // entry point (one-way, no return), same shape as death.txt just above rather than the *gosub_scene
  // subroutine files: startup.txt's own GAME SETTINGS choice is the one caller, via *goto_scene dev_hub
  // mode_select. NOT in *scene_list, needs its own line here or a compiled build fails with "scene doesn't
  // exist" the moment either GAME SETTINGS option is picked -- which is every single playthrough.
  verifyFileName("dev_hub.txt");
  // The start menu's Quick Start: character creation, then straight to Port Valen. Reached only by *goto_scene from prologue/company_intake.txt.
  verifyFileName("prologue/quick_start.txt");
  // "dungeon" is the dungeon engine's random-encounter picker (see dungeon.txt's own header comment), reached only via
  // *gosub_scene dungeon <label> (dev_hub.txt's dungeon test now, a dungeon's rooms later). Same shape as the other
  // *gosub_scene libraries: NOT in *scene_list, needs its own line here or a compiled build fails with "scene doesn't
  // exist" the moment a dungeon rolls an encounter.
  verifyFileName("dungeon.txt");
  // "equipment" is the paper-doll loadout library (equipment.txt's own header
  // comment), reached only via *gosub_scene equipment <label> -- from
  // startup.txt's update_dnd_stats at character creation and every dev-menu
  // preset, plus quest reward sites. Same shape as combat.txt/death.txt above,
  // so it is deliberately NOT in *scene_list and has to be listed here or the
  // compiled build fails with "scene doesn't exist" the moment chargen runs.
  verifyFileName("equipment.txt");
  // Shared forge-work routines, called from individual smithies with
  // *gosub_scene rather than through the chapter scene list.
  verifyFileName("work/smithing.txt");
  // Port Valen's three smaller districts (Dredge-End, Civic Heights, Upper
  // Wharves) were split out of port_valen.txt into their own files once each
  // had enough content to be worth isolating (see each file's own header
  // comment). Same shape as combat.txt/death.txt above -- reached only via
  // *goto_scene from port_valen.txt's port_valen_travel_to, never part of
  // anyone's *finish chain, so deliberately NOT in *scene_list either.
  verifyFileName("port_valen/port_valen_dredge_end.txt");
  verifyFileName("port_valen/port_valen_civic_heights.txt");
  verifyFileName("port_valen/port_valen_upper_wharves.txt");
  verifyFileName("port_valen/port_valen_middle_ward.txt");
  // Owned-property interiors (the Deeds pilot): one file for every holding across every ward, reached
  // only via *goto_scene, same shape as the lines above.
  verifyFileName("port_valen/port_valen_holdings.txt");
  // Low-frequency, one-shot city-travel encounters. This is reached from port_valen.txt's shared
  // travel primitive and dispatches directly to the selected district, so it is not in *scene_list.
  verifyFileName("port_valen/port_valen_random_encounters.txt");
  // Vane's debrief: reached from pv_re_roll's escort hook (*goto_scene) and from the three turn-ins' shared check (*gosub_scene), never through *scene_list.
  verifyFileName("port_valen/vane_debrief.txt");
  verifyFileName("port_valen/stolen_raven.txt");
  // Shared town and village incidents. Local movement helpers gosub this picker after real travel;
  // it returns to the caller after resolving an event, so it does not belong in *scene_list.
  verifyFileName("settlement_events.txt");
  verifyFileName("settlement_events/caught_in_wedding.txt");
  verifyFileName("settlement_events/helping_your_elders.txt");
  verifyFileName("Langston/wolves_of_langston_chapter_1.txt");
  // The Wolves of Langston's first lead is its own scene, reached from the
  // Langston hub after the Chapter 1 contract rather than through *scene_list.
  verifyFileName("Langston/wolves_of_langston_chapter_2.txt");
  // Langston's town hub and standalone location files. Reached by *goto_scene from the overworld's Langston tile and the Dev Hub, never through *scene_list, so each needs its own line here or a compiled build fails
  // with "scene doesn't exist" the moment the player walks into the town. Langston Hall is registered as a location shell but remains unlinked until it receives playable business.
  verifyFileName("Langston/langston.txt");
  // Barolo: the vineyard village north of Langston (hub only so far). Reached by *goto_scene, never through *scene_list.
  verifyFileName("Langston/barolo/barolo.txt");
  verifyFileName("Langston/barolo/red_stave.txt");
  verifyFileName("Langston/barolo/vineyard_roads.txt");
  verifyFileName("Langston/barolo/sour_casks.txt");
  verifyFileName("Langston/barolo/false_mark.txt");
  verifyFileName("Langston/barolo/last_wagon_home.txt");
  verifyFileName("Langston/barolo/a_wedding_in_barolo.txt");
  verifyFileName("Langston/barolo/a_yard_of_our_own.txt");
  verifyFileName("Langston/barolo/durnell_yard.txt");
  verifyFileName("Langston/barolo/market.txt");
  verifyFileName("Langston/barolo/village_heads_hall.txt");
  verifyFileName("Langston/broadmead/broadmead.txt");
  verifyFileName("Langston/broadmead/crooked_halter.txt");
  verifyFileName("Langston/broadmead/remount_yard.txt");
  verifyFileName("Langston/broadmead/longfold_fair.txt");
  verifyFileName("Langston/broadmead/village_heads_hall.txt");
  verifyFileName("Langston/broadmead/bolted_mare.txt");
  verifyFileName("Langston/fallowmere/fallowmere.txt");
  verifyFileName("Langston/fallowmere/grey_gander.txt");
  verifyFileName("Langston/fallowmere/village_heads_hall.txt");
  verifyFileName("Langston/fallowmere/market.txt");
  verifyFileName("Langston/fallowmere/bell_in_the_beans.txt");
  verifyFileName("hartwell/oxworth/oxworth.txt");
  verifyFileName("hartwell/oxworth/oxworth_market.txt");
  verifyFileName("hartwell/oxworth/yoke_and_horn.txt");
  verifyFileName("hartwell/oxworth/village_heads_hall.txt");
  verifyFileName("hartwell/oxworth/salting_yard.txt");
  verifyFileName("hartwell/oxworth/horn_and_hide.txt");
  verifyFileName("hartwell/oxworth/vera_marsh.txt");
  verifyFileName("hartwell/palmcote/palmcote.txt");
  verifyFileName("hartwell/palmcote/green_branch.txt");
  verifyFileName("hartwell/palmcote/palmcote_market.txt");
  verifyFileName("hartwell/palmcote/palmcote_gathering_hall.txt");
  verifyFileName("hartwell/palmcote/short_weight.txt");
  verifyFileName("hartwell/palmcote/lina_verner.txt");
  verifyFileName("hartwell/millstow/millstow.txt");
  verifyFileName("hartwell/millstow/millstow_market.txt");
  verifyFileName("hartwell/millstow/turning_sail.txt");
  verifyFileName("hartwell/millstow/millstow_gathering_hall.txt");
  verifyFileName("hartwell/millstow/lake_landing.txt");
  verifyFileName("hartwell/millstow/tar_and_teeth.txt");
  verifyFileName("hartwell/hartwell/hartwell.txt");
  verifyFileName("hartwell/hartwell/hartwell_market.txt");
  verifyFileName("hartwell/hartwell/golden_press.txt");
  verifyFileName("hartwell/hartwell/hartwell_hall.txt");
  verifyFileName("harwick/harwick/harwick_hall.txt");
  verifyFileName("harwick/harwick/harwick_market.txt");
  verifyFileName("harwick/harwick/general_store.txt");
  verifyFileName("harwick/harwick/forge.txt");
  verifyFileName("harwick/harwick/harwick_castle.txt");
  verifyFileName("harwick/harwick/harwick_arena.txt");
  verifyFileName("hartwell/hartwell/hartwell_trades_row.txt");
  verifyFileName("hartwell/hartwell/hartwell_terrace.txt");
  verifyFileName("hartwell/hartwell/hartwell_keep.txt");
  verifyFileName("hartwell/hartwell/one_door_too_many.txt");
  verifyFileName("hartwell/hartwell/room_fours_baggage.txt");
  verifyFileName("harwick/addercombe/uncut_coat.txt");
  verifyFileName("harwick/addercombe/double_watch.txt");
  verifyFileName("harwick/addercombe/thorne_hall.txt");
  verifyFileName("Langston/market.txt");
  verifyFileName("Langston/cord_and_kettle.txt");
  verifyFileName("Langston/pickled_hen.txt");
  verifyFileName("Langston/langston_hall.txt");
  verifyFileName("Langston/tomlin_cottage.txt");
  // Tomlin's workroom shop: reached by *goto_scene from lg_tomlin once Chapter 2 is complete, never through *scene_list.
  verifyFileName("Langston/tomlin_shop.txt");
  // Roi's Grove: the forest tile south-west of Langston, reached by *goto_scene from the overworld's "Go into the grove" button and the Dev Hub, never through *scene_list.
  verifyFileName("Langston/roi_grove.txt");
  // Chapter 3 (Speaking to Roi): reached by *goto_scene from the grove tile, never through *scene_list.
  verifyFileName("Langston/wolves_of_langston_chapter_3.txt");
  // Westwood: the forest tile west of Langston, reached by *goto_scene from the overworld's "Follow the forest paths" button and the Dev Hub, never through *scene_list.
  verifyFileName("Langston/westwood.txt");
  // Chapter 6 (The Accusation): reached by *goto_scene from the Pickled Hen, the Langston hub and Langston Hall, never through *scene_list.
  verifyFileName("Langston/wolves_of_langston_chapter_6.txt");
  // The Epilogue (a Hall clerk's offer, then a one-time conversation at Langston Hall): reached by *goto_scene from the Langston hub and the Hall menu, never through *scene_list.
  verifyFileName("Langston/wolves_of_langston_epilogue.txt");
  // The True Sun temple (the "chapel" at Langston's eastern edge) and Chapter 5 (Speaking with Solaine): reached by *goto_scene from Langston's hub once the mayor's letter is read, never through *scene_list.
  verifyFileName("Langston/true_sun_temple.txt");
  verifyFileName("Langston/wolves_of_langston_chapter_5.txt");
  // Chapter 4 (Helping Mayor Anathram): reached by *goto_scene from Langston Hall's menu once the mayor's note is read, never through *scene_list.
  verifyFileName("Langston/wolves_of_langston_chapter_4.txt");
  // Middle Ward quests live in their own *goto_scene-only files. The district scene owns
  // their physical triggers and aftermath; each quest file owns its choices and resolutions.
  verifyFileName("port_valen/MiddlewardQuest/dry_lion.txt");
  verifyFileName("port_valen/MiddlewardQuest/when_the_water_runs.txt");
  verifyFileName("port_valen/MiddlewardQuest/a_key_for_every_door.txt");
  verifyFileName("port_valen/MiddlewardQuest/the_dry_vault.txt");
  verifyFileName("port_valen/varren_quests/varren_errand.txt");
  verifyFileName("port_valen/lyra_quests/lyra_nine_court.txt");
  verifyFileName("port_valen/lyra_quests/three_crowns.txt");
  verifyFileName("port_valen/simeon_penn.txt");
  verifyFileName("port_valen/lyra_quests/lyra_evenings.txt");
  // The Black Oath's Night List: the Dredge-End rope-and-oil house hands the player to it by *goto_scene after dark, once Hask has put their name up, so it is never in *scene_list.
  verifyFileName("port_valen/black_oath/black_oath_night_list.txt");
  // The Black Oath's Second Named Work: The Short Purse (investigating the boat-shed slip fund deficit).
  verifyFileName("port_valen/black_oath/black_oath_short_purse.txt");
  // The Black Oath's Radiant Work: Enforcer Work (Korrigan's muscle jobs on the Upper Gangways).
  verifyFileName("port_valen/black_oath/black_oath_enforcer.txt");
  // The Black Oath Act II: The Third Vote & The Blind Arch.
  verifyFileName("port_valen/black_oath/black_oath_third_vote.txt");
  // Radiant Hiring Hall jobs: *goto_scene/*gosub_scene-only files, reached from the wall in port_valen_civic_heights.txt.
  verifyFileName("port_valen/radiant/hall_pests.txt");
  verifyFileName("port_valen/radiant/hall_haul.txt");
  verifyFileName("port_valen/radiant/hall_watch.txt");
  verifyFileName("port_valen/radiant/hall_perform.txt");
  verifyFileName("port_valen/radiant/hall_escort.txt");
  verifyFileName("port_valen/radiant/caravan_lot.txt");   // the shared wagon lot (Langston's, so far): a yard whose words are data (caravan-data.js CARAVAN_YARDS)
  verifyFileName("port_valen/radiant/hall_courier.txt");
  verifyFileName("port_valen/radiant/notice_board.txt");
  verifyFileName("overworld/camp.txt");
  // Timbermouth, the placeholder town (see its hub's header comment): a hub plus one file per place, all reached only by *goto_scene (from the developer menu for now), so none
  // of them is in *scene_list and each needs its own line here or a compiled build fails with "scene doesn't exist" the moment the player walks in.
  verifyFileName("timbermouth/timbermouth.txt");
  verifyFileName("timbermouth/market.txt");
  verifyFileName("timbermouth/general_store.txt");
  verifyFileName("timbermouth/wagon_lot.txt");
  verifyFileName("timbermouth/workshops.txt");
  verifyFileName("timbermouth/factors_hall.txt");
  verifyFileName("timbermouth/split_pine_inn.txt");
  verifyFileName("timbermouth/lovely_letter.txt");
  verifyFileName("timbermouth/marlows_amulet.txt");
  verifyFileName("timbermouth/sound_ash.txt");
  verifyFileName("timbermouth/barleycross/barleycross.txt");
  verifyFileName("timbermouth/barleycross/green.txt");
  verifyFileName("timbermouth/barleycross/lane.txt");
  verifyFileName("timbermouth/barleycross/pasture.txt");
  verifyFileName("timbermouth/barleycross/overdue_peddler.txt");
  verifyFileName("timbermouth/barleycross/pellam_farm.txt");
  verifyFileName("timbermouth/barleycross/pellam_farm_deal.txt");
  verifyFileName("timbermouth/barleycross/pellam_boundary_stone.txt");
  verifyFileName("timbermouth/barleycross/show_of_hands.txt");
  verifyFileName("timbermouth/barleycross/any_questions.txt");
  verifyFileName("dunmow/fire_on_kilnshore.txt");
  verifyFileName("dunmow/a_man_of_his_word.txt");
  verifyFileName("dunmow/oatcroft/the_empty_chair.txt");
  verifyFileName("stenmark/black_pike/black_pike.txt");
  verifyFileName("stenmark/black_pike/bread_cart.txt");
  verifyFileName("stenmark/black_pike/muster_hall.txt");
  verifyFileName("stenmark/black_pike/black_pike_market.txt");
  verifyFileName("stenmark/black_pike/general_store.txt");
  verifyFileName("stenmark/black_pike/healers_house.txt");
  verifyFileName("stenmark/wetherfell/wetherfell.txt");
  verifyFileName("stenmark/wetherfell/spare_bed_inn.txt");
  verifyFileName("stenmark/wetherfell/wetherfell_market.txt");
  verifyFileName("stenmark/wetherfell/overseers_hall.txt");
  verifyFileName("stenmark/wetherfell/anders_house.txt");
  verifyFileName("stenmark/hawkrigg/hawkrigg.txt");
  verifyFileName("stenmark/hawkrigg/false_alarm_inn.txt");
  verifyFileName("stenmark/hawkrigg/hawkrigg_market.txt");
  verifyFileName("stenmark/hawkrigg/overseers_hall.txt");
  verifyFileName("stenmark/thursby/thursby.txt");
  verifyFileName("stenmark/thursby/latecomer_inn.txt");
  verifyFileName("stenmark/thursby/thursby_market.txt");
  verifyFileName("stenmark/thursby/overseers_hall.txt");
  verifyFileName("stenmark/keldrow/keldrow.txt");
  verifyFileName("stenmark/keldrow/white_bear.txt");
  verifyFileName("stenmark/keldrow/salt_house.txt");
  verifyFileName("stenmark/keldrow/keldrow_market.txt");
  verifyFileName("stenmark/keldrow/overseers_hall.txt");
  verifyFileName("stenmark/stainbeck/stainbeck.txt");
  verifyFileName("stenmark/stainbeck/red_boot.txt");
  verifyFileName("stenmark/stainbeck/stainbeck_market.txt");
  verifyFileName("stenmark/stainbeck/overseers_hall.txt");
  verifyFileName("timbermouth/ashrun_holt/ashrun_holt.txt");
  verifyFileName("timbermouth/ashrun_holt/longhouse.txt");
  verifyFileName("timbermouth/ashrun_holt/hide_yard.txt");
  verifyFileName("timbermouth/ashrun_holt/work_yards.txt");
  verifyFileName("timbermouth/ashrun_holt/ashrun_house.txt");
  // Marlcross is Port Valen's eastern grain and carting village. Its three public places live beside the city content rather than under Timbermouth.
  verifyFileName("port_valen/marlcross/marlcross.txt");
  verifyFileName("port_valen/marlcross/cross_hall.txt");
  verifyFileName("port_valen/marlcross/grain_green.txt");
  verifyFileName("port_valen/marlcross/wayfarers_rest.txt");
  // The Milling Fair owns its scheduling and future event flow; public notice boards call its schedule label.
  verifyFileName("port_valen/marlcross/milling_fair.txt");
  verifyFileName("port_valen/marlcross/no_early_bird.txt");
  // Brinewick is Port Valen's western salt-working village. Its three public places live beside the city content.
  verifyFileName("port_valen/brinewick/brinewick.txt");
  verifyFileName("port_valen/brinewick/tide_house.txt");
  verifyFileName("port_valen/brinewick/saltworks.txt");
  verifyFileName("port_valen/brinewick/reedhouse.txt");
  verifyFileName("port_valen/brinewick/innkeepers_daughter.txt");
  // Redvein is Alderford's eastern mining village. Its public places live under the Alderford folder because its ore road and market run through the town.
  verifyFileName("alderford/redvein/redvein.txt");
  verifyFileName("alderford/redvein/eastcut.txt");
  verifyFileName("alderford/redvein/gather_house.txt");
  verifyFileName("alderford/redvein/red_lantern.txt");
  verifyFileName("alderford/redvein/singing_tunnel.txt");
  verifyFileName("alderford/redvein/old_debt.txt");
  // Whitefold is Alderford's Coldspine limestone-and-wool village. Its three public places follow the same hub pattern as Redvein.
  verifyFileName("alderford/whitefold/whitefold.txt");
  verifyFileName("alderford/whitefold/stone_yard.txt");
  verifyFileName("alderford/whitefold/fleecefold.txt");
  verifyFileName("alderford/whitefold/white_ram.txt");
  verifyFileName("alderford/whitefold/the_weight_of_the_road.txt");
  // Alderford follows the same one-hub, one-file-per-place shape as Timbermouth. Every place needs a verifyFileName line here because it is reached by *goto_scene rather than *scene_list.
  verifyFileName("alderford/alderford.txt");
  verifyFileName("alderford/drowned_oar.txt");
  verifyFileName("alderford/factors_hall.txt");
  verifyFileName("alderford/lower_wharf_market.txt");
  verifyFileName("alderford/wagon_lot.txt");
  verifyFileName("alderford/rennick.txt");
  verifyFileName("alderford/timber_smithy.txt");
verifyFileName("alderford/shuttle_and_bolt.txt");
  verifyFileName("alderford/chapel.txt");
  verifyFileName("alderford/janna_alcove.txt");
  verifyFileName("alderford/talia_loft.txt");
  // The overworld (the road between towns, see its header comment): reached only by *goto_scene, from Timbermouth's exit and Port Valen's River Gate, so it is not in
  // *scene_list and needs its own line here or a compiled build fails with "scene doesn't exist" the moment the player leaves a town.
  verifyFileName("overworld/overworld.txt");
  verifyFileName("overworld/travel_events.txt");
  verifyFileName("overworld/river_transport.txt");
  // The Innocent Smile (Alyndra's Valen Reach tavern pitch, scene 1): a *goto_scene-only side quest
  // reached from the Dev Hub for now. NOT in *scene_list, needs its own line here or a compiled build
  // fails with "scene doesn't exist" the moment the player (or the dev menu) walks into it. Its
  // *goto_scene at aly_night_retire targets quests/valen_reach_alyndra_scene2, which does not exist yet.
  verifyFileName("overworld/valen_reach_alyndra.txt");
  verifyFileName("overworld/greybank_frying_pan.txt");
  verifyFileName("timbermouth/ashrun_holt/burnt_smithy.txt");
  verifyFileName("horse_dealer.txt");
  // The hub that lists signed jobs and routes to them (reached from the Trunk Road and the Patrician Avenue).
  verifyFileName("port_valen/radiant/radiant_hub.txt");
  // "names" is the name generator's scene (name_make calls NameGen from web/mygame/names-data.js). Not in *scene_list;
  // any quest that needs a person's name gosubs it.
  verifyFileName("names.txt");
  // The Silt-Gate channels dungeon (see its own header comment): a *goto_scene-only scene entered from the Developer menu for now,
  // so it needs its own line here or a compiled build fails with "scene doesn't exist" the moment the walk starts.
  verifyFileName("port_valen/port_valen_silt_conduits.txt");
  // The Longshade Forest dungeon (2026-10-14): a *goto_scene-only scene entered from the overworld tiles lf and ua.
  verifyFileName("longshade/longshade_forest.txt");
  verifyFileName("forts/fellgate.txt");
  verifyFileName("forts/stonewatch.txt");
  verifyFileName("forts/black_sinks.txt");
  verifyFileName("forts/carrowmark.txt");
  verifyFileName("forts/carrowmark_watch.txt");
  verifyFileName("forts/drossgate.txt");
  verifyFileName("forts/wolfscar.txt");
  verifyFileName("forts/harrock.txt");
  verifyFileName("forts/fenward.txt");
  verifyFileName("forts/bounty_board.txt");
  verifyFileName("forts/bounty_hunt.txt");
  verifyFileName("forts/bounty_hold.txt");
  verifyFileName("longshade/longshade_dryad.txt");
  verifyFileName("longshade/longshade_beasts.txt");
  // The crafting scene (2026-10-23): craft_brew, run from the Inventory's Craft view through choicescript_stats codex_craft_now.
  verifyFileName("crafting.txt");
  verifyFileName("prologue/class_select.txt");
  // Every other scene file (2026-11-26). A file reached only by *goto_scene or *gosub_scene and missing from the list above used to be left out of the build without a word,
  // and failed with "scene doesn't exist" when a player reached it (palmcote_gathering_hall.txt did). So the compile now also takes every .txt under scenes/ itself:
  // from the disk when run with node, from the uploaded folder in compile.html. startup_parts/ is skipped (the source of startup.txt, not scenes).
  // The list above stays for the order and the notes. A file named twice is added once (addFile).
  (function addEveryScene() {
    var base = rootDir + 'mygame/scenes/';
    var found = [];
    if (typeof window !== 'undefined' && window.slurpedFiles) {
      Object.keys(window.slurpedFiles).forEach(function(k) {
        if (k.indexOf(base) === 0 && /\.txt$/i.test(k)) found.push(k.slice(base.length));
      });
    } else if (typeof fs !== 'undefined' && fs.readdirSync) {
      (function walk(rel) {
        fs.readdirSync(base + rel, {withFileTypes: true}).forEach(function(d) {
          var p = rel + d.name;
          if (d.isDirectory()) { if (p !== 'startup_parts') walk(p + '/'); }
          else if (/\.txt$/i.test(d.name)) found.push(p);
        });
      })('');
    }
    found.filter(function(p) { return p.indexOf('startup_parts/') !== 0; }).sort().forEach(addFile);
  })();

  //Check startup.txt for a *scene_list
  var sceneList = false;
  scene = new Scene("startup");
  var scene_data = slurpFile(rootDir+'mygame/scenes/startup.txt', true);
  scene.loadLines(scene_data);
  patt = /^\*scene_list\b/i;
  for (i = 0; i < scene["lines"].length; i++) {
    if (patt.exec(scene["lines"][i])) {
      sceneList = true;
      scene.lineNum = i;
      break;
    }
  }
  //if we have a scene_list, add its contents to knownScenes
  if (sceneList) {
    var scenes = scene.parseSceneList();
    for (i = 0; i < scenes.length; i++) {
      verifyFileName(scenes[i]+".txt");
    }
  }
  
  for (i in knownScenes) {
    console.log(knownScenes[i]);
  }
    
    //whilst we're looking at startup.txt, check for a *title
    var csTitle = "";
    patt = /^\*title/i;
    for (i = 0; i < scene["lines"].length; i++) {
      if (patt.exec(scene["lines"][i])) {
        csTitle = scene["lines"][i];
      }
    }

    var csAuthor = "";
    patt = /^\*author/i;
    for (i = 0; i < scene["lines"].length; i++) {
      if (patt.exec(scene["lines"][i])) {
        csAuthor = scene["lines"][i];
      }
    }

    //if we have a title, set the <h1> and <title> tags to it
    if (csTitle != "") {
      patt = /^\*title[\s]+/i
      csTitle = csTitle.replace(patt, "");
      patt = /<title>.*<\/title>/i;
      if (patt.exec(top)) top = top.replace(patt, "<title>" + csTitle + "</title>");
      patt = /<h1.*>.*<\/h1>/i;
      if (patt.exec(bottom)) bottom = bottom.replace(patt, "<h1 id='title' class='gameTitle'>" + csTitle + "</h1>");
      console.log("");
      console.log("Game title set to: " + csTitle);
    }
    if (csAuthor != "") {
      patt = /^\*author[\s]*/i
      csAuthor = csAuthor.replace(patt, "").trim();
      if (csAuthor != "") {
        patt = /<h2.*>.*<\/h2>/i;
        if (patt.exec(bottom)) bottom = bottom.replace(patt, '<h2 id="author" class="gameTitle">by ' + csAuthor + "</h2>");
        console.log("");
        console.log("Author set to: " + csAuthor);
      }
    }
  
  var ifidLine = scene.lines.find(line => /^\*ifid/i.test(line));
  if (ifidLine) {
    var ifid = ifidLine.replace(/^\*ifid\s+/i, "").toUpperCase();
    top = top.replace('window.storeName = null;', `window.storeName = "CS-${ifid}";`)
    top += `<meta property="ifiction:ifid" content="${ifid}" prefix="ifiction: http://babel.ifarchive.org/protocol/iFiction/">`;
  } else {
    console.log("WARNING: No *ifid. Refreshing the browser tab will erase all progress.");
    try {
      var example = crypto.randomUUID();
      console.log("  You can use this randomized IFID: *ifid " + example);
    } catch (e) {}
  }

  //7.2 Create the allScenes object
  console.log("");
  console.log("Combining scene files...");
  var scene_data = "";
  for (var i = 0; i < knownScenes.length; i++) {
      scene_data = safeSlurpFile(rootDir+'mygame/scenes/' + knownScenes[i]);
      if (scene_data === null || typeof scene_data === 'undefined') {
        if ("choicescript_upgrade.txt" === knownScenes[i]) continue;
        throw new Error("Couldn't find file " + 'mygame/scenes/' + knownScenes[i]);
      }
      var scene = new Scene();
      scene.loadLines(scene_data);
      var sceneName = knownScenes[i].replace(/\.txt/gi,"");
      sceneName = sceneName.replace(/ /g, "_");
      if (typeof slurpImage !== "undefined") {
        scene.lines = scene.lines.map(line => {
          let result = /^(\s*\*)(\w+)(.*)/.exec(line);
          if (!result) return line;
          let command = result[2].toLowerCase();
          if (!/(text_)image/.test(command)) return line;
          let data = trim(result[3]);
          let match = /(\S+) (\S+)(.*)/.exec(data);
          if (match) {
            let image = slurpImage(rootDir + 'mygame/' + match[1]);
            return `${result[1]}${command} ${image} ${match[2]}${match[3]}`;
          } else {
            let image = slurpImage(rootDir + 'mygame/' + data);
            return `${result[1]}${command} ${image}`;
          }
        });
      }
      scene_object = scene_object + "\"" + sceneName + "\": {\"crc\":" + scene.crc + ", \"lines\":" + toJson(scene.lines)+ ", \"labels\":" + toJson(scene.labels) + "}";
      if ((i + 1) != knownScenes.length) {
        scene_object += ",\n";
      }
  }
  scene_object = "allScenes = {" + scene_object + "}";

  //8. Reassemble the document (selfnote: allScenes object seems to cause issues if not in its own pair of script tags)
  console.log("Assembling new html file...");
  var new_game = top + "<script>" + scene_object + "<\/script><script>" + jsStore + "<\/script><style>" + cssStore + "</style>" + bottom;
  return {content: new_game, title: csTitle};
}

function addFile(name) {
  for (var i = 0; i < knownScenes.length; i++) {
    if (knownScenes[i] == name) return;
  }
  knownScenes.push(name);
}

function verifyFileName(name) {
  addFile(name);
}
