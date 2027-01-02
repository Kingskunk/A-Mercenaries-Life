/*
 * The Vermilion Weald, the north dungeon (overworld tile vwn): a first layout for the designer to move about in the plotter (2027-01-01). Plan: Resources & Quest/VERMILION_WEALD_PLAN.md.
 * NOT IN THE GAME: scene is "" (so tools/check_dungeon_map.js only notes it), there is no picture yet, and index.html does not load this file.
 * Joined to the center (vermilion_weald_center.js): vwn_x2 is its vwc_x2.
 * A way with a third element is hidden until that flag is true; the flags are not created yet.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.vermilion_weald_north = {
    title: "The Vermilion Weald (north)",
    scene: "",
    idPrefix: "vwn_",
    labelPrefix: "vwn_n_",
    nodes: {
      vwn_x1: { x: 0.6, y: 1.6, kind: "exit", name: "West mouth" },
      vwn_x2: { x: 3.4, y: 10.9, kind: "exit", name: "South trail" },
      vwn_j1: { x: 1.8, y: 4.4, kind: "hall" },
      vwn_j2: { x: 3.3, y: 4.3, kind: "hall" },
      vwn_j3: { x: 4, y: 2.4, kind: "hall" },
      vwn_j4: { x: 6.1, y: 1.6, kind: "hall" },
      vwn_j5: { x: 6.3, y: 5.6, kind: "hall" },
      vwn_j6: { x: 2.8, y: 7.8, kind: "hall" },
      vwn_j7: { x: 6.6, y: 7.4, kind: "hall" },
      vwn_r1: { x: 2, y: 2.2, kind: "room", name: "The Foot of the Cliff" },
      vwn_r2: { x: 3.2, y: 0.9, kind: "room", name: "The Tunnel" },
      vwn_r3: { x: 1.6, y: 6.2, kind: "room", name: "The Ogre's Ridge" },
      vwn_r4: { x: 4.6, y: 5.3, kind: "room", name: "The Sleeping Stone" },
      vwn_r5: { x: 5.4, y: 3.3, kind: "room", name: "The Gap" },
      vwn_r6: { x: 4.6, y: 8.2, kind: "room", name: "The Old Legion Road" },
      vwn_r7: { x: 6.3, y: 9.4, kind: "room", name: "The Legion Tower" },
      vwn_r8: { x: 2.5, y: 9.5, kind: "room", name: "The Milestone" },
      vwn_r9: { x: 7.3, y: 4.4, kind: "room", name: "The Meeting Stone" },
      vwn_r10: { x: 8.2, y: 2, kind: "room", name: "The Cutting Ground" },
      vwn_r11: { x: 8.8, y: 7.2, kind: "room", name: "The Cook Fires" },
      vwn_r12: { x: 9.2, y: 4.6, kind: "room", name: "The Camp Gate" },
      vwn_r13: { x: 10.9, y: 5.8, kind: "room", name: "The Tent Rows" },
      vwn_r14: { x: 11.4, y: 3.9, kind: "room", name: "The Challenge Ground" },
      vwn_r15: { x: 12.8, y: 2.9, kind: "room", name: "The General's Tent" },
      vwn_r16: { x: 8.3, y: 9.8, kind: "room", name: "The Far Post" }
    },
    edges: [
      ["vwn_x1", "vwn_r1"],
      ["vwn_r1", "vwn_r2"],
      ["vwn_r1", "vwn_j1"],
      ["vwn_j1", "vwn_r3"],
      ["vwn_j1", "vwn_j2"],
      ["vwn_r1", "vwn_j3"],
      ["vwn_j3", "vwn_j2"],
      ["vwn_j3", "vwn_r5"],
      ["vwn_j3", "vwn_j4"],
      ["vwn_j4", "vwn_r10"],
      ["vwn_j4", "vwn_r5"],
      ["vwn_j2", "vwn_r4"],
      ["vwn_r4", "vwn_r5"],
      ["vwn_r4", "vwn_j5"],
      ["vwn_j5", "vwn_r9"],
      ["vwn_r5", "vwn_r9"],
      ["vwn_r9", "vwn_r12"],
      ["vwn_r10", "vwn_r12"],
      ["vwn_r3", "vwn_j6"],
      ["vwn_j6", "vwn_r4"],
      ["vwn_j6", "vwn_r8"],
      ["vwn_r8", "vwn_x2"],
      ["vwn_j6", "vwn_r6"],
      ["vwn_r8", "vwn_r6"],
      ["vwn_r6", "vwn_r7"],
      ["vwn_r6", "vwn_j7"],
      ["vwn_j7", "vwn_j5"],
      ["vwn_j7", "vwn_r11"],
      ["vwn_r7", "vwn_r16"],
      ["vwn_r16", "vwn_r11"],
      ["vwn_r11", "vwn_r12"],
      ["vwn_r12", "vwn_r13"],
      ["vwn_r11", "vwn_r13", "vwn_goblin_way"],
      ["vwn_r13", "vwn_r14"],
      ["vwn_r14", "vwn_r15"],
      ["vwn_r14", "vwn_r10"]
    ]
  };
})();
