/*
 * The Ashstone Barrow: the layout the map panel (dungeonmap.js) draws, over the designer's battle map (dungeon-art/ashstone_barrow.webp, 2000 x 1838; source
 * Resources & Quest/quests/ashstone_barrow_map.jpg). One grid cell is 200 pixels of that picture, so a place's x and y are its pixel position divided by 200.
 * The way in is the door in the east wall of the bottom-right chamber; that chamber is the first room. Rooms 2 to 4 and the passages between them follow the designer's
 * route (2026-12-05); their names are placeholders until each room is designed. The other rooms are added one at a time.
 * tools/check_dungeon_map.js compares this file with ruins/ashstone_barrow.txt (the label for place asb_r1 is ab_n_r1).
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.ashstone_barrow = {
    title: "The Ashstone Barrow",
    scene: "ruins/ashstone_barrow.txt",
    idPrefix: "asb_",
    labelPrefix: "ab_n_",
    backdrop: { src: "ashstone_barrow.webp", x: 0, y: 0, w: 10, h: 9.19, reveal: 0.3, band: 0.4, soft: 0.08 },
    nodes: {
      asb_x1: { x: 9.82, y: 8.1, kind: "exit", name: "Door", reveal: 0.4 },
      asb_r1: { x: 8.62, y: 8.09, kind: "room", name: "Coffin Hall", area: [7.29, 7.41, 2.69, 1.41] },
      asb_j1: { x: 4.69, y: 8.93, kind: "hall", reveal: 0.5 },
      asb_j5: { x: 1.62, y: 8.01, kind: "hall", reveal: 0.7 },
      asb_r2: { x: 1.34, y: 6.33, kind: "room", name: "Hall of Guardians", area: [0.1, 5, 2.07, 2.12] },
      asb_j6: { x: 2.39, y: 4.74, kind: "hall" },
      asb_r3: { x: 3.26, y: 4.74, kind: "room", name: "Factor’s Office", area: [2.81, 4.21, 0.86, 1.08], reveal: 0.1 },
      asb_j7: { x: 4.87, y: 4.74, kind: "hall", reveal: 0.1 },
      asb_j9: { x: 3.92, y: 5.4, kind: "hall" },
      asb_r4: { x: 4.2, y: 6.79, kind: "room", name: "Webbed Hall", area: [3, 5.7, 2.4, 1.7] },
      asb_r5: { x: 1.35, y: 4.74, kind: "room", name: "Forgotten Shrine", area: [0.52, 4.27, 1.5, 0.75] },
      asb_j12: { x: 6.29, y: 7.34, kind: "hall" },
      asb_r6: { x: 7.48, y: 6.21, kind: "room", name: "Gilded Reliquary", area: [6.74, 5.54, 1.53, 1.47], reveal: 0.7 },
      asb_j16: { x: 9.46, y: 4.38, kind: "hall", reveal: 1 },
      asb_j18: { x: 7.02, y: 3.14, kind: "hall", reveal: 0.6 },
      asb_j20: { x: 6.11, y: 4.9, kind: "hall", reveal: 0.6 },
      asb_r7: { x: 1.22, y: 3.05, kind: "room", name: "Weeping Cavern", area: [-0.08, 2.21, 2.6, 1.97] },
      asb_j23: { x: 4.89, y: 3.68, kind: "hall", reveal: 0.6 },
      asb_j25: { x: 2.21, y: 2.27, kind: "hall" },
      asb_r8: { x: 4.13, y: 2.32, kind: "room", name: "The Emerald Artery", area: [2.76, 1.57, 3.14, 1.41] },
      asb_j27: { x: 7.44, y: 1.58, kind: "hall" },
      asb_r9: { x: 5.97, y: 0.71, kind: "room", name: "Glacier’s Spine", area: [5.08, 0.04, 1.73, 1.35] },
      asb_j34: { x: 3.91, y: 1.34, kind: "hall" },
      asb_r10: { x: 1.33, y: 1.12, kind: "room", name: "The Twin Crypt", area: [0.11, 0.39, 2.79, 1.38] },
      asb_j2: { x: 6.02, y: 1.63, kind: "hall" },
      asb_x2: { x: 6.42, y: 0.23, kind: "exit" },
      asb_x3: { x: 0.16, y: 1.08, kind: "exit" }
    },
    edges: [
      ["asb_x1", "asb_r1"],
      ["asb_r1", "asb_j1", { bends: [[5.41, 8.11], [5.42, 8.93]], band: 0.7 }],
      ["asb_j5", "asb_r2", { bends: [[1.37, 7.69]] }],
      ["asb_j6", "asb_r3"],
      ["asb_r3", "asb_j7"],
      ["asb_j9", "asb_r4", { bends: [[3.93, 5.82], [4.22, 5.82]] }],
      ["asb_j6", "asb_r5"],
      ["asb_r7", "asb_j25", { bends: [[1.67, 2.5]], smooth: true }],
      ["asb_j25", "asb_r8"],
      ["asb_r8", "asb_j27", { bends: [[5.38, 2.49], [6.6, 2.3], [7.41, 2.28]] }],
      ["asb_r5", "asb_r2", "ab_shrine_open", { bends: [[0.66, 4.72], [0.68, 5.69]] }],
      ["asb_j7", "asb_j9", { bends: [[4.88, 5.39]] }],
      ["asb_r4", "asb_j12", "ab_r4_east_open", { bends: [[5.95, 6.78], [5.95, 7.33]] }],
      ["asb_r6", "asb_j12", { bends: [[6.97, 6.64], [6.64, 6.78], [6.64, 7.33]], band: 0.7 }],
      ["asb_j16", "asb_r6", { bends: [[9.47, 6.21]], band: 0.8 }],
      ["asb_j16", "asb_j18", { bends: [[8.72, 4.5], [7.71, 4.5], [7.72, 3.13]], band: 0.8 }],
      ["asb_j18", "asb_j20", { bends: [[6.36, 3.15], [6.38, 4.9]], band: 0.6 }],
      ["asb_j5", "asb_j1", { bends: [[4.03, 8], [4, 8.93]], band: 0.7 }],
      ["asb_j23", "asb_j20", { bends: [[5.81, 3.68], [5.82, 4.9]], band: 0.9 }],
      ["asb_j27", "asb_r9", { bends: [[7.38, 0.81]] }],
      ["asb_j23", "asb_r7", { bends: [[3.55, 3.66], [2.19, 3.65]], band: 0.8 }],
      ["asb_j2", "asb_r8", { bends: [[5.43, 1.75], [4.54, 1.99]] }],
      ["asb_j34", "asb_r9", { bends: [[4.41, 1.38], [4.56, 0.82]] }],
      ["asb_r10", "asb_j34", { bends: [[3.24, 1.05], [3.22, 0.43], [3.88, 0.48]] }],
      ["asb_r9", "asb_x2", { bends: [[5.89, 0.24]] }],
      ["asb_r10", "asb_x3"]
    ]
  };
})();
