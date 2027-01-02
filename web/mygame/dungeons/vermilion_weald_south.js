/*
 * The Vermilion Weald, the south dungeon (overworld tile vws): a first layout for the designer to move about in the plotter (2027-01-01). Plan: Resources & Quest/VERMILION_WEALD_PLAN.md.
 * NOT IN THE GAME: scene is "" (so tools/check_dungeon_map.js only notes it), there is no picture yet, and index.html does not load this file.
 * Joined to the center (vermilion_weald_center.js): vws_x2 is its vwc_x3.
 * A way with a third element is hidden until that flag is true; the flags are not created yet.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.vermilion_weald_south = {
    title: "The Vermilion Weald (south)",
    scene: "",
    idPrefix: "vws_",
    labelPrefix: "vws_n_",
    nodes: {
      vws_x1: { x: 0.4, y: 5, kind: "exit", name: "West mouth" },
      vws_x2: { x: 2.4, y: 1.1, kind: "exit", name: "North trail" },
      vws_x3: { x: 9.1, y: 11, kind: "exit", name: "On to the Great Sedge" },
      vws_j1: { x: 2.9, y: 4.9, kind: "hall" },
      vws_j2: { x: 2.7, y: 3, kind: "hall" },
      vws_j3: { x: 3.5, y: 6.9, kind: "hall" },
      vws_j4: { x: 5.6, y: 6.5, kind: "hall" },
      vws_j5: { x: 6.4, y: 4.7, kind: "hall" },
      vws_j6: { x: 7.3, y: 8.2, kind: "hall" },
      vws_j7: { x: 6.8, y: 10.2, kind: "hall" },
      vws_r1: { x: 1.6, y: 5, kind: "room", name: "The Old Planks" },
      vws_r2: { x: 1.7, y: 7, kind: "room", name: "The Eel Traps" },
      vws_r3: { x: 4.1, y: 2.9, kind: "room", name: "The Quiet Bank" },
      vws_r4: { x: 5.4, y: 1.9, kind: "room", name: "The Deep Water" },
      vws_r5: { x: 4.5, y: 5.1, kind: "room", name: "The Iron Ring" },
      vws_r6: { x: 7.8, y: 5.6, kind: "room", name: "The Ferryman's Landing" },
      vws_r7: { x: 6.9, y: 3, kind: "room", name: "The Bog Lights" },
      vws_r8: { x: 8.6, y: 2.2, kind: "room", name: "The Little Island" },
      vws_r9: { x: 5.3, y: 9.2, kind: "room", name: "The Pay Wagon" },
      vws_r10: { x: 8.9, y: 9.9, kind: "room", name: "The White Flowers" },
      vws_r11: { x: 9, y: 8.4, kind: "room", name: "The Split Tree" },
      vws_r12: { x: 3.3, y: 8.8, kind: "room", name: "The Tree of Coats" },
      vws_r13: { x: 10.2, y: 6.1, kind: "room", name: "The Lantern Gate" },
      vws_r14: { x: 11.6, y: 5.2, kind: "room", name: "The Long Table" },
      vws_r15: { x: 11.9, y: 7, kind: "room", name: "The Dance Floor" },
      vws_r16: { x: 12.8, y: 3.8, kind: "room", name: "Merewen's Chair" },
      vws_r17: { x: 10.6, y: 3.9, kind: "room", name: "The Servants' Side" }
    },
    edges: [
      ["vws_x1", "vws_r1"],
      ["vws_r1", "vws_r2"],
      ["vws_r1", "vws_j1"],
      ["vws_j1", "vws_j2"],
      ["vws_j2", "vws_x2"],
      ["vws_j2", "vws_r3"],
      ["vws_r3", "vws_r4"],
      ["vws_j1", "vws_r5"],
      ["vws_j1", "vws_j3"],
      ["vws_r2", "vws_j3"],
      ["vws_j3", "vws_j4"],
      ["vws_j3", "vws_r12"],
      ["vws_r12", "vws_r9"],
      ["vws_r9", "vws_j4"],
      ["vws_r5", "vws_j4"],
      ["vws_r5", "vws_j5"],
      ["vws_j5", "vws_r7"],
      ["vws_r7", "vws_r4"],
      ["vws_j5", "vws_r6"],
      ["vws_j4", "vws_r6"],
      ["vws_j4", "vws_j6"],
      ["vws_j6", "vws_r9"],
      ["vws_j6", "vws_r11"],
      ["vws_r11", "vws_r10"],
      ["vws_r10", "vws_x3"],
      ["vws_r9", "vws_j7"],
      ["vws_j7", "vws_r10"],
      ["vws_r7", "vws_r8", "vws_light_followed"],
      ["vws_r6", "vws_r8", "vws_raft"],
      ["vws_r6", "vws_r13", "vws_court_found"],
      ["vws_r11", "vws_r13", "vws_court_found"],
      ["vws_r13", "vws_r14"],
      ["vws_r13", "vws_r15"],
      ["vws_r14", "vws_r15"],
      ["vws_r14", "vws_r17"],
      ["vws_r17", "vws_r16"],
      ["vws_r14", "vws_r16"]
    ]
  };
})();
