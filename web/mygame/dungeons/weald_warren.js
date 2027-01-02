/*
 * The trolls' warren under the Vermilion Weald: a first layout for the designer to move about in the plotter (2027-01-01). Plan: Resources & Quest/VERMILION_WEALD_PLAN.md.
 * NOT IN THE GAME: scene is "" (so tools/check_dungeon_map.js only notes it), there is no picture yet, and index.html does not load this file.
 * Joined to the forest (vermilion_weald_center.js): vww_x1 is its vwc_x4 and vww_x2 is its vwc_x5. Dark at all hours.
 * A way with a third element is hidden until that flag is true; the flags are not created yet.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.weald_warren = {
    title: "The Trolls' Warren",
    scene: "",
    idPrefix: "vww_",
    labelPrefix: "vww_n_",
    nodes: {
      vww_x1: { x: 0.4, y: 3, kind: "exit", name: "Up to the Great Root" },
      vww_x2: { x: 1, y: 6.7, kind: "exit", name: "The crack in the bank" },
      vww_j1: { x: 3.3, y: 3.1, kind: "hall" },
      vww_j2: { x: 4.9, y: 3, kind: "hall" },
      vww_j3: { x: 3.2, y: 4.6, kind: "hall" },
      vww_j4: { x: 2.2, y: 5.9, kind: "hall" },
      vww_j5: { x: 6.2, y: 4.5, kind: "hall" },
      vww_j6: { x: 5.6, y: 0.9, kind: "hall" },
      vww_j7: { x: 7.9, y: 0.7, kind: "hall" },
      vww_r1: { x: 1.9, y: 3, kind: "room", name: "The Guard Hollow" },
      vww_r2: { x: 3.5, y: 1.5, kind: "room", name: "The Sleeping Den" },
      vww_r3: { x: 4.7, y: 5.2, kind: "room", name: "The Larder" },
      vww_r4: { x: 6.5, y: 2.9, kind: "room", name: "The Fighting Pit" },
      vww_r5: { x: 8.5, y: 2.6, kind: "room", name: "The King's Hall" },
      vww_r6: { x: 10, y: 1.6, kind: "room", name: "The Pot" }
    },
    edges: [
      ["vww_x1", "vww_r1"],
      ["vww_r1", "vww_j1"],
      ["vww_j1", "vww_r2"],
      ["vww_j1", "vww_j2"],
      ["vww_j1", "vww_j3"],
      ["vww_j3", "vww_r3"],
      ["vww_j3", "vww_j4"],
      ["vww_j4", "vww_x2"],
      ["vww_j2", "vww_r4"],
      ["vww_r3", "vww_j5"],
      ["vww_j5", "vww_r4"],
      ["vww_r4", "vww_r5"],
      ["vww_r5", "vww_r6"],
      ["vww_r2", "vww_j6", "vww_chimney_found"],
      ["vww_j6", "vww_j7", "vww_chimney_found"],
      ["vww_j7", "vww_r6", "vww_chimney_found"]
    ]
  };
})();
