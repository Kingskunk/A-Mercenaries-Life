/*
 * overworld_name_draw.js (2026-12-22) -- the names written across the overworld map (The Coldspine, Azure Lake): their shape, their format, and drawing them on a canvas.
 * Used by the Overworld tab (tools/overworld_tool.html), by its server half, and by tools/gen_overworld_art.js, which hands the game each name with its curve worked out.
 *
 * A name is { t, x, y, s, g, b, r, k, c, i }: the text; the middle of its letters in SVG units (130 to a map unit); the size of the letters; the gap added between them, in
 * hundredths of the size; the bend in degrees, being how far the line turns from its first letter to its last (above 0 the middle is raised, below 0 it hangs); the tilt in
 * degrees clockwise; the ink, "land" or "water"; all in capitals; and the strength of the ink in hundredths.
 * They are saved in web/mygame/overworld-art/names.json, one to a line, in that order, with the drawn length of the line last. The length depends on the font, so the page
 * measures it; the game and the generator only read it.
 *
 * The bend is part of a circle through the middle of the letters. "Local" below is the name's own upright frame: 0,0 is the middle of the letters, before the tilt.
 */
(function (root) {
  "use strict";
  var CAP = 0.35;   // from the middle of a capital down to the foot of the letters, against their size
  var KEYS = ["t", "x", "y", "s", "g", "b", "r", "k", "c", "i"];
  function shown(n) { return n.c ? n.t.toUpperCase() : n.t; }
  // R: the radius through the middle of the letters. up: 1 if the middle is raised, -1 if it hangs, 0 for a straight line
  function shape(n, len, b) {
    if (b === undefined) b = n.b || 0; var cap = n.s * CAP; if (Math.abs(b) < 0.5) return { up: 0, R: 0, foot: 0, cap: cap };
    var up = b > 0 ? 1 : -1, R = Math.max(len / (Math.abs(b) * Math.PI / 180), len / (1.5 * Math.PI) + cap); return { up: up, R: R, foot: R - up * cap, cap: cap };
  }
  // the spot `along` the line from its middle and `off` above it, with the way the line runs there
  function point(n, len, along, off) {
    var q = shape(n, len); if (!q.up) return { x: along, y: -off, a: 0 };
    var f = along / q.R, r = q.R + q.up * off; return { x: r * Math.sin(f), y: q.up * (q.R - r * Math.cos(f)), a: q.up * f };
  }
  // the other way about: how far along the line a local spot is, and how far above it
  function along(n, len, x, y) {
    var q = shape(n, len); if (!q.up) return { d: x, off: -y };
    var h = q.R - q.up * y; return { d: Math.atan2(x, h) * q.R, off: q.up * (Math.hypot(x, h) - q.R) };
  }
  // The line the feet of the letters stand on, as an SVG path longer than the text, and the spot on it that the text is centred on. An SVG adds the gap after the last letter too, hence the half gap.
  function track(n, len, b) {
    var q = shape(n, len, b), half = len * 0.7 + n.s * 2, r1 = function (v) { return Math.round(v * 10) / 10; }, gap = n.s * n.g / 200;
    if (!q.up) return { d: "M" + r1(-half) + " " + r1(q.cap) + "H" + r1(half), o: r1(half + gap) };
    var f = Math.min(half / q.foot, Math.PI * 0.98), x = q.foot * Math.sin(f), y = q.up * (q.R - q.foot * Math.cos(f));
    return { d: "M" + r1(-x) + " " + r1(y) + "A" + r1(q.foot) + " " + r1(q.foot) + " 0 " + (f > Math.PI / 2 ? 1 : 0) + " " + (q.up > 0 ? 1 : 0) + " " + r1(x) + " " + r1(y), o: r1(q.foot * f + gap) };
  }
  // The bend that lifts the middle of a line `len` long by h above the line between its ends (below 0: drops it).
  function bendFor(len, h) {
    var want = Math.min(Math.abs(h) / len, 0.3183), lo = 0, hi = Math.PI / 2;
    for (var i = 0; i < 30; i++) { var m = (lo + hi) / 2; if ((1 - Math.cos(m)) / (2 * m) < want) lo = m; else hi = m; }
    return (h < 0 ? -1 : 1) * lo * 360 / Math.PI;
  }
  function rise(n, len) { var f = (n.b || 0) * Math.PI / 360; return f ? len * (1 - Math.cos(f)) / (2 * f) : 0; }

  // ---- on a canvas
  var known = {}, ruler = null;
  function face(n, size, font) { return (n.k === "water" ? "italic " : "") + "700 " + size + "px " + font; }
  function measured(n, font) {   // each letter's middle and the whole width, at size 100
    var text = shown(n), key = n.k + "|" + font + "|" + text; if (known[key]) return known[key];
    ruler = ruler || document.createElement("canvas").getContext("2d"); ruler.font = face(n, 100, font);
    var all = Array.from(text), so = ""; return known[key] = { letters: all.map(function (c) { so += c; return [c, ruler.measureText(so).width - ruler.measureText(c).width / 2]; }), width: ruler.measureText(text).width };
  }
  function length(n, font) { var m = measured(n, font); return Math.max(1, (m.width + n.g * (m.letters.length - 1)) * n.s / 100); }
  // look: { font, ink: { land, water }, halo }
  function draw(g, n, look, color) {
    var m = measured(n, look.font), len = length(n, look.font), feet = -n.s * CAP, all;
    g.save(); g.translate(n.x, n.y); g.rotate((n.r || 0) * Math.PI / 180); g.font = face(n, n.s, look.font); g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round"; g.globalAlpha = n.i / 100;
    g.lineWidth = Math.min(6, n.s * 0.18); g.strokeStyle = look.halo; g.fillStyle = color || look.ink[n.k];
    all = m.letters.map(function (l, i) { return [l[0], point(n, len, (l[1] + n.g * i) * n.s / 100 - len / 2, feet)]; });
    ["strokeText", "fillText"].forEach(function (how) { all.forEach(function (l) { g.save(); g.translate(l[1].x, l[1].y); g.rotate(l[1].a); g[how](l[0], 0, 0); g.restore(); }); });
    g.restore();
  }

  // ---- names.json
  function read(text) { return text ? JSON.parse(text).names.map(function (a) { var n = {}; KEYS.forEach(function (k, i) { n[k] = a[i]; }); n.c = !!n.c; n.len = a[10]; return n; }) : []; }
  function pack(n) { return KEYS.map(function (k) { return k === "c" ? n.c ? 1 : 0 : n[k]; }).concat(Math.round(n.len * 10) / 10); }

  var api = { KEYS: KEYS, shown: shown, point: point, along: along, track: track, bendFor: bendFor, rise: rise, length: length, draw: draw, read: read, pack: pack };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.NameDraw = api;
})(typeof window !== "undefined" ? window : this);
