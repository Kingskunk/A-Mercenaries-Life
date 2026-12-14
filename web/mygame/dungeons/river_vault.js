/*
 * River Vault (a working name): the layout the map panel (dungeonmap.js) draws, over the designer's battle map (dungeon-art/river_vault.webp, 2000 x 2784; source
 * Resources & Quest/quests/river_vault_map.jpg). One grid cell is 200 pixels of that picture, so a place's x and y are its pixel position divided by 200.
 * NOT BUILT YET: it is here so the designer can plot its places and ways in the dungeon plotter. It has no scene, no startup flags and no line in index.html, so the game does not load it.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.river_vault = {
    title: "River Vault",
    scene: "",
    idPrefix: "rvt_",
    labelPrefix: "rv_n_",
    backdrop: { src: "river_vault.webp", x: 0, y: 0, w: 10, h: 13.92, reveal: 0.3, band: 0.4, soft: 0.08 },
    nodes: {
      rvt_x1: { x: 8.62, y: 11.13, kind: "exit" },
      rvt_x2: { x: 1.95, y: 0.07, kind: "exit" },
      rvt_r1: { x: 8.6, y: 10.06, kind: "room", area: [7.39, 8.93, 2.49, 2.43] },
      rvt_r2: { x: 4.93, y: 10.34, kind: "room", area: [3.22, 9.28, 3.12, 1.8] },
      rvt_r3: { x: 1.39, y: 10.61, kind: "room", area: [0.33, 8.71, 2, 3.34] },
      rvt_r4: { x: 1.72, y: 5.79, kind: "room", area: [0.03, 4.41, 4.33, 2.69] },
      rvt_r5: { x: 7.36, y: 4.77, kind: "room", area: [4.45, 2.35, 5.36, 5.14] },
      rvt_r6: { x: 5.16, y: 1.1, kind: "room", area: [4.25, -0.11, 1.95, 2.33] },
      rvt_r7: { x: 5.22, y: 11.61, kind: "room", area: [3.65, 10.87, 3.56, 2.25] },
      rvt_j1: { x: 6.96, y: 8.04, kind: "hall" },
      rvt_j2: { x: 2.44, y: 12.77, kind: "hall" },
      rvt_j3: { x: 1.36, y: 7.72, kind: "hall" },
      rvt_j4: { x: 4.79, y: 5.39, kind: "hall", area: [4, 4, 4.5, 3] },
      rvt_j5: { x: 8.31, y: 3.51, kind: "hall" },
      rvt_j6: { x: 9.07, y: 1.33, kind: "hall" },
      rvt_j7: { x: 6.39, y: 0.82, kind: "hall" },
      rvt_j8: { x: 6.69, y: 11.57, kind: "hall" }
    },
    edges: [
      ["rvt_r1", "rvt_j1", { bends: [[8.62, 8.05]] }],
      ["rvt_r2", "rvt_j1", { bends: [[5.27, 9.25], [5.29, 8.04]] }],
      ["rvt_r2", "rvt_r7"],
      ["rvt_j8", "rvt_r7", { bends: [[6.84, 12.69], [6.24, 12.78], [5.88, 12.4], [4.66, 12.39], [4.57, 12.14]] }],
      ["rvt_j2", "rvt_j8", { bends: [[3.11, 12.78], [3.16, 11.64], [3.85, 11.55], [5.59, 11.58]] }],
      ["rvt_r3", "rvt_j2", { bends: [[1.39, 11.84], [1.39, 12.77]] }],
      ["rvt_j3", "rvt_r3"],
      ["rvt_r4", "rvt_j3", { bends: [[1.39, 6.65]] }],
      ["rvt_j4", "rvt_r4"],
      ["rvt_j4", "rvt_r5", { bends: [[5.16, 5.42], [5.9, 5.42], [6.44, 5.46], [7.13, 5.36]] }],
      ["rvt_r5", "rvt_j5", { bends: [[7.13, 3.58], [7.83, 3.54]], band: 5 }],
      ["rvt_j5", "rvt_j6", { bends: [[9.01, 3.5], [9.39, 2.83], [9.33, 1.74]], band: 3 }],
      ["rvt_j6", "rvt_j7", { bends: [[8.78, 1.12], [8.11, 1.07], [7.84, 0.81], [7.21, 0.62]], band: 5 }],
      ["rvt_j7", "rvt_r6"],
      ["rvt_r6", "rvt_x2", { bends: [[3.65, 1.23], [2.35, 0.76]], band: 2 }],
      ["rvt_r1", "rvt_x1"]
    ]
  };
})();
