/*
 * The Deep Ashstone Barrow (plotted as "River Vault"; the designer's name for it, 2026-12-14): the layout the map panel (dungeonmap.js) draws, over the designer's battle map
 * (dungeon-art/deep_ashstone_barrow.webp, 2000 x 2784; source Resources & Quest/quests/deep_ashstone_barrow_map.jpg). One grid cell is 200 pixels of that picture, so a place's
 * x and y are its pixel position divided by 200. It is reached from the Ashstone Barrow's X3 (the doors at the end of the Twin Crypt), which leads to X1 here.
 * Places in the unbuilt list are plotted for the designer but have no page yet: the game's map and tools/check_dungeon_map.js leave them and their ways out.
 * tools/check_dungeon_map.js compares the rest with ruins/deep_ashstone_barrow.txt (the label for place dab_r1 is dab_n_r1).
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.deep_ashstone_barrow = {
    title: "The Deep Ashstone Barrow",
    scene: "ruins/deep_ashstone_barrow.txt",
    idPrefix: "dab_",
    labelPrefix: "dab_n_",
    backdrop: { src: "deep_ashstone_barrow.webp", x: 0, y: 0, w: 10, h: 13.92, reveal: 0.3, band: 0.4, soft: 0.08 },
    unbuilt: ["dab_x2", "dab_r2", "dab_r3", "dab_r4", "dab_r5", "dab_r6", "dab_r7", "dab_j2", "dab_j3", "dab_j4", "dab_j5", "dab_j6", "dab_j7", "dab_j8"],   // plotted, with no page yet: take a place off this list when its page is written
    nodes: {
      dab_x1: { x: 8.62, y: 11.13, kind: "exit" },
      dab_x2: { x: 1.95, y: 0.07, kind: "exit" },
      dab_r1: { x: 8.6, y: 10.06, kind: "room", name: "Round Chamber", area: [7.39, 8.93, 2.49, 2.43] },
      dab_r2: { x: 4.93, y: 10.34, kind: "room", area: [3.22, 9.28, 3.12, 1.8] },
      dab_r3: { x: 1.39, y: 10.61, kind: "room", area: [0.33, 8.71, 2, 3.34] },
      dab_r4: { x: 1.72, y: 5.79, kind: "room", area: [0.03, 4.41, 4.33, 2.69] },
      dab_r5: { x: 7.36, y: 4.77, kind: "room", area: [4.45, 2.35, 5.36, 5.14] },
      dab_r6: { x: 5.16, y: 1.1, kind: "room", area: [4.25, -0.11, 1.95, 2.33] },
      dab_r7: { x: 5.22, y: 11.61, kind: "room", area: [3.65, 10.87, 3.56, 2.25] },
      dab_j1: { x: 6.96, y: 8.04, kind: "hall" },
      dab_j2: { x: 2.44, y: 12.77, kind: "hall" },
      dab_j3: { x: 1.36, y: 7.72, kind: "hall" },
      dab_j4: { x: 4.79, y: 5.39, kind: "hall", area: [4, 4, 4.5, 3] },
      dab_j5: { x: 8.31, y: 3.51, kind: "hall" },
      dab_j6: { x: 9.07, y: 1.33, kind: "hall" },
      dab_j7: { x: 6.39, y: 0.82, kind: "hall" },
      dab_j8: { x: 6.69, y: 11.57, kind: "hall" }
    },
    edges: [
      ["dab_r1", "dab_j1", { bends: [[8.62, 8.05]] }],
      ["dab_r2", "dab_j1", { bends: [[5.27, 9.25], [5.29, 8.04]] }],
      ["dab_r2", "dab_r7"],
      ["dab_j8", "dab_r7", { bends: [[6.84, 12.69], [6.24, 12.78], [5.88, 12.4], [4.66, 12.39], [4.57, 12.14]] }],
      ["dab_j2", "dab_j8", { bends: [[3.11, 12.78], [3.16, 11.64], [3.85, 11.55], [5.59, 11.58]] }],
      ["dab_r3", "dab_j2", { bends: [[1.39, 11.84], [1.39, 12.77]] }],
      ["dab_j3", "dab_r3"],
      ["dab_r4", "dab_j3", { bends: [[1.39, 6.65]] }],
      ["dab_j4", "dab_r4"],
      ["dab_j4", "dab_r5", { bends: [[5.16, 5.42], [5.9, 5.42], [6.44, 5.46], [7.13, 5.36]] }],
      ["dab_r5", "dab_j5", { bends: [[7.13, 3.58], [7.83, 3.54]], band: 5 }],
      ["dab_j5", "dab_j6", { bends: [[9.01, 3.5], [9.39, 2.83], [9.33, 1.74]], band: 3 }],
      ["dab_j6", "dab_j7", { bends: [[8.78, 1.12], [8.11, 1.07], [7.84, 0.81], [7.21, 0.62]], band: 5 }],
      ["dab_j7", "dab_r6"],
      ["dab_r6", "dab_x2", { bends: [[3.65, 1.23], [2.35, 0.76]], band: 2 }],
      ["dab_r1", "dab_x1"]
    ]
  };
})();
