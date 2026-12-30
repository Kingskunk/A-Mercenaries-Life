/*
 * The Silt-Gate Channels: the layout the map panel (dungeonmap.js) draws, over its battle map (dungeon-art/silt_conduits.webp, 3:2). One file per dungeon in this folder; each adds itself to window.DungeonMap.maps under the value of stats.dg_table,
 * so the engine never names a dungeon. Ids carry the dungeon's prefix (silt_), so the flags dg_seen_<id>, dg_mark_<id> and dg_done_<id> of two dungeons can never collide.
 * Positions are grid cells, east and south positive. kind: "hall" (a junction, can be chalked), "room" (named), "exit" (a way in or out).
 * tools/check_dungeon_map.js compares this file with the dungeon's scene (the label for place silt_j1 is labelPrefix + "j1", and every *set dg_dest in the scene is an edge here), so a changed exit that is
 * not changed here fails that check. Add a dungeon: a new file here plus one <script> line in index.html.
 */
(function () {
  "use strict";
  var DM = window.DungeonMap = window.DungeonMap || {};
  DM.maps = DM.maps || {};
  DM.maps.silt_conduits = {
    title: "The Silt-Gate Channels",
    scene: "port_valen/port_valen_silt_conduits.txt",
    idPrefix: "silt_",
    labelPrefix: "pvsc_n_",
    tidal: true,
    backdrop: { src: "silt_conduits.webp", x: 0, y: -0.08, w: 14.4, h: 9.6, reveal: 0.44, band: 0.84, soft: 0.08 },
    nodes: {
      silt_x1: { x: 1.4,  y: 3.8, kind: "exit", name: "Channel", area: [0.35, 3.06, 1.68, 1.32] },
      silt_j1: { x: 3.3,  y: 3.8, kind: "hall" },
      silt_j2: { x: 5.2,  y: 3.8, kind: "hall" },
      silt_j3: { x: 7.1,  y: 3.8, kind: "hall" },
      silt_j5: { x: 9.0,  y: 3.8, kind: "hall" },
      silt_r1: { x: 3.3,  y: 5.9, kind: "room", name: "Landing", area: [1.05, 4.80, 3.30, 2.85] },
      silt_j4: { x: 5.2,  y: 5.9, kind: "hall", reveal: 0.36 },
      silt_j6: { x: 7.1,  y: 5.9, kind: "hall" },
      silt_j7: { x: 9.0,  y: 5.9, kind: "hall" },
      silt_r6: { x: 10.9, y: 5.9, kind: "room", name: "Service Chamber", area: [9.90, 4.94, 1.96, 1.76] },
      silt_x4: { x: 12.8, y: 5.9, kind: "exit", name: "Patrician Court", area: [12.00, 5.04, 1.58, 1.56] },
      silt_r2: { x: 7.1,  y: 1.7, kind: "room", name: "Gate Hall", area: [6.04, 0.46, 1.98, 2.20] },
      silt_r3: { x: 9.0,  y: 1.7, kind: "room", name: "Collapsed Run", area: [8.20, 0.40, 1.74, 2.26] },
      silt_x2: { x: 5.2,  y: 8.0, kind: "exit", name: "Cellar", area: [4.44, 7.12, 1.52, 1.60] },
      silt_x3: { x: 7.1,  y: 8.0, kind: "exit", name: "Cistern", ellipse: [7.10, 7.92, 0.78, 0.78] },
      silt_j8: { x: 9.0,  y: 8.0, kind: "hall", reveal: 0.48 },
      silt_r4: { x: 10.9, y: 8.0, kind: "room", name: "Lair", area: [9.86, 6.90, 2.08, 2.06] },
      silt_r5: { x: 12.8, y: 8.0, kind: "room", name: "Vault", area: [12.04, 6.90, 2.02, 2.06] }
    },
    edges: [
      ["silt_x1", "silt_j1"],
      ["silt_j1", "silt_r1"],
      ["silt_j1", "silt_j2"],
      ["silt_j2", "silt_j3"],
      ["silt_j2", "silt_j4", { band: 0.72 }],
      ["silt_j3", "silt_r2"],
      ["silt_j3", "silt_j5"],
      ["silt_j4", "silt_x2", { band: 0.72 }],
      ["silt_j4", "silt_j6", { band: 0.76 }],
      ["silt_j5", "silt_r3"],
      ["silt_j5", "silt_j7"],
      ["silt_j6", "silt_x3"],
      ["silt_j6", "silt_j7"],
      ["silt_j7", "silt_r6", { band: 0.76 }],
      ["silt_r6", "silt_x4", { band: 0.76 }],
      ["silt_j7", "silt_j8", { band: 0.76 }],
      ["silt_j8", "silt_r4", { band: 0.76 }],
      ["silt_r4", "silt_r5", { band: 0.72 }]
    ]
  };
})();
