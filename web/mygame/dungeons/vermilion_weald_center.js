/*
 * The Vermilion Weald, the center dungeon (overworld tile vw): a first layout for the designer to move about in the plotter (2027-01-01). Plan: Resources & Quest/VERMILION_WEALD_PLAN.md.
 * NOT IN THE GAME: scene is "" (so tools/check_dungeon_map.js only notes it), there is no picture yet, and index.html does not load this file.
 * The forest above ground. The trolls' warren is its own map (weald_warren.js), joined at vwc_x4 and vwc_x5, because it is dark at all hours and the forest is lit by the day.
 * The north and south trails (vwc_x2, vwc_x3) lead to the two Weald dungeons that come later.
 * A way with a third element is hidden until that flag is true; the flags are not created yet.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.vermilion_weald_center = {
    title: "The Vermilion Weald (center)",
    scene: "",
    idPrefix: "vwc_",
    labelPrefix: "vwc_n_",
    nodes: {
      vwc_x1: { x: 0.3, y: 6.2, kind: "exit", name: "West mouth" },
      vwc_x2: { x: 5, y: 1, kind: "exit", name: "North trail" },
      vwc_x3: { x: 6.9, y: 10.8, kind: "exit", name: "South trail" },
      vwc_x4: { x: 12.9, y: 4, kind: "exit", name: "Down into the warren" },
      vwc_x5: { x: 12.8, y: 6.2, kind: "exit", name: "The crack in the bank" },
      vwc_j1: { x: 2.9, y: 6, kind: "hall" },
      vwc_j2: { x: 4.4, y: 6.2, kind: "hall" },
      vwc_j3: { x: 3.7, y: 8.9, kind: "hall" },
      vwc_j4: { x: 5.8, y: 7.4, kind: "hall" },
      vwc_j5: { x: 6.8, y: 9.4, kind: "hall" },
      vwc_j6: { x: 5.3, y: 2.5, kind: "hall" },
      vwc_j7: { x: 7.2, y: 5, kind: "hall" },
      vwc_j8: { x: 8.5, y: 1.9, kind: "hall" },
      vwc_j9: { x: 9.9, y: 4.2, kind: "hall" },
      vwc_j10: { x: 9.7, y: 8.3, kind: "hall" },
      vwc_j11: { x: 10.4, y: 5.5, kind: "hall" },
      vwc_r1: { x: 1.6, y: 6.1, kind: "room", name: "The Stump Line" },
      vwc_r2: { x: 2.6, y: 7.7, kind: "room", name: "The Straw Row" },
      vwc_r3: { x: 4.1, y: 3.6, kind: "room", name: "The Armored Trees" },
      vwc_r4: { x: 2.5, y: 4.5, kind: "room", name: "Two Men's Fire" },
      vwc_r5: { x: 5.9, y: 5.9, kind: "room", name: "The Hollow Trunk" },
      vwc_r6: { x: 5.3, y: 8.8, kind: "room", name: "The Footprint" },
      vwc_r7: { x: 8.4, y: 9.7, kind: "room", name: "The White Rock" },
      vwc_r8: { x: 6.9, y: 2.2, kind: "room", name: "The Lean-To" },
      vwc_r9: { x: 8.6, y: 6.1, kind: "room", name: "The Witch's Tree" },
      vwc_r10: { x: 10.3, y: 6.8, kind: "room", name: "The Webbed Gully" },
      vwc_r11: { x: 12, y: 7.4, kind: "room", name: "The Hanging House" },
      vwc_r12: { x: 8.2, y: 3.7, kind: "room", name: "The Truce Cave" },
      vwc_r13: { x: 10.3, y: 2.7, kind: "room", name: "The Bone Heap" },
      vwc_r14: { x: 4.2, y: 10.3, kind: "room", name: "The Bear's Den" },
      vwc_r15: { x: 8.9, y: 0.6, kind: "room", name: "The Fallen Giant" },
      vwc_r16: { x: 11.8, y: 4.3, kind: "room", name: "The Great Root" },
      vwc_r17: { x: 7.3, y: 7.6, kind: "room", name: "The Runaways' Camp" }
    },
    edges: [
      ["vwc_x1", "vwc_r1"],
      ["vwc_r1", "vwc_j1"],
      ["vwc_j1", "vwc_r4"],
      ["vwc_j1", "vwc_r2"],
      ["vwc_j1", "vwc_j2"],
      ["vwc_r4", "vwc_r3"],
      ["vwc_j2", "vwc_r3"],
      ["vwc_j2", "vwc_r5"],
      ["vwc_r2", "vwc_j3"],
      ["vwc_j3", "vwc_r14"],
      ["vwc_j3", "vwc_r6"],
      ["vwc_r6", "vwc_j4"],
      ["vwc_j4", "vwc_r5"],
      ["vwc_j4", "vwc_r17"],
      ["vwc_r6", "vwc_j5"],
      ["vwc_j5", "vwc_r7"],
      ["vwc_j5", "vwc_x3"],
      ["vwc_r3", "vwc_j6"],
      ["vwc_j6", "vwc_x2"],
      ["vwc_j6", "vwc_r8"],
      ["vwc_r8", "vwc_j8"],
      ["vwc_j8", "vwc_r15"],
      ["vwc_j8", "vwc_r13"],
      ["vwc_r5", "vwc_j7"],
      ["vwc_j7", "vwc_r12"],
      ["vwc_j7", "vwc_r9"],
      ["vwc_r12", "vwc_j9"],
      ["vwc_j9", "vwc_r13"],
      ["vwc_j9", "vwc_r16"],
      ["vwc_r16", "vwc_x4"],
      ["vwc_r9", "vwc_r10"],
      ["vwc_r10", "vwc_j10"],
      ["vwc_j10", "vwc_r7"],
      ["vwc_r10", "vwc_j11"],
      ["vwc_j11", "vwc_j9"],
      ["vwc_r10", "vwc_r11", "vwc_gully_crossed"],
      ["vwc_r11", "vwc_x5"],
      ["vwc_r8", "vwc_r12", "vwc_night_trail"]
    ]
  };
})();
