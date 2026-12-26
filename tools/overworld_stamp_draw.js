/*
 * overworld_stamp_draw.js (2026-12-22) -- draws the stamped trees, hills and mountains of the overworld map onto a canvas. One copy of the drawing, used in two places so they
 * cannot disagree: the Overworld tab (tools/overworld_tool.html) while the designer works, and tools/gen_overworld_art.js, which bakes the same stamps into the game's map picture.
 *
 * A stamp is { s: "trees/Tree 1", x, y, h, f }: which file of overworld-stamps/, the middle of its FOOT in SVG units (130 to a map unit), its height, f true if mirrored, r its tilt in degrees clockwise about that foot,
 * and q how much wider it is drawn than its picture (1.5 is half as wide again; absent is 1).
 * The stamp file gives the shape only: dark is ink, white and clear are paper. The colour and strength come from overworldmap.css by the kind its folder stands for (KIND).
 * Within a kind, stamps are drawn from the back (north) to the front, and each first wipes the ink it stands in front of, so the ridges of a far mountain do not show through a near one.
 */
(function (root) {
  "use strict";
  var KIND = { trees: "forest", forest: "forest", grass: "grass", marsh: "marsh", swamp: "swamp", moor: "moor", downs: "downs", farmland: "farmland", rocks: "rocks", saltmarsh: "saltmarsh", dunes: "dunes", orchards: "orchards", cliffs: "cliffs", quarry: "quarry", deadwood: "deadwood", snow: "snow", hills: "hills", mountains: "range", water: "water" };   // a folder of any other name is drawn as "area"
  var ORDER = ["water", "area", "grass", "marsh", "saltmarsh", "dunes", "downs", "farmland", "orchards", "moor", "hills", "range", "cliffs", "quarry", "rocks", "swamp", "deadwood", "snow", "forest"];
  var FLAT = { grass: 1, marsh: 1, moor: 1, saltmarsh: 1, dunes: 1 };   // lies on the ground, so a river runs on through it
  var kinds = new Map();   // asked for every stamp many times over, so each answer is kept
  function kindOf(s) { var k = kinds.get(s); if (!k) kinds.set(s, k = KIND[String(s).split("/")[0].toLowerCase()] || "area"); return k; }
  function canvas(w, h) { var c = document.createElement("canvas"); c.width = w; c.height = h; return c; }

  // the upright box [left, top, right, bottom] that holds a stamp, tilt and all; ratio is the width of its picture over the height
  function bounds(t, ratio) {
    var w = t.h * ratio * (t.q || 1) / 2, a = (t.r || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), xs = [], ys = [];
    [[-w, -t.h], [w, -t.h], [-w, 0], [w, 0]].forEach(function (p) { xs.push(t.x + p[0] * c - p[1] * s); ys.push(t.y + p[0] * s + p[1] * c); });
    return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
  }

  // One loaded stamp picture, ready to be drawn at any size. at(px) gives its ink in the kind's colour and its solid outline, at the power of two next above px.
  function sprite(img, s, color) {
    var ratio = img.naturalWidth / img.naturalHeight || 1, sizes = {}, solid = kindOf(s) !== "water";
    var dot = canvas(1, 1).getContext("2d"); dot.fillStyle = color; dot.fillRect(0, 0, 1, 1); var rgb = dot.getImageData(0, 0, 1, 1).data;
    function make(h) {
      var w = Math.max(1, Math.round(h * ratio)), ink = canvas(w, h), g = ink.getContext("2d", { willReadFrequently: true });
      g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, w, h);
      var d = g.getImageData(0, 0, w, h), p = d.data, body = canvas(w, h), bg = body.getContext("2d"), b = bg.createImageData(w, h);
      for (var i = 0; i < p.length; i += 4) { p[i + 3] = p[i + 3] * (1 - (0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2]) / 255); p[i] = rgb[0]; p[i + 1] = rgb[1]; p[i + 2] = rgb[2]; }
      if (solid) for (var x = 0; x < w; x++) {   // the outline: in each column, everything from the highest ink to the lowest
        var top = -1, low = -1, y;
        for (y = 0; y < h; y++) if (p[(y * w + x) * 4 + 3] > 110) { if (top < 0) top = y; low = y; }
        for (y = top; top >= 0 && y <= low; y++) b.data[(y * w + x) * 4 + 3] = 255;
      }
      g.putImageData(d, 0, 0); bg.putImageData(b, 0, 0);
      return { ink: ink, body: solid ? body : null };
    }
    return { ratio: ratio, at: function (px) { var h = 32; while (h < px && h < 1024) h *= 2; return sizes[h] || (sizes[h] = make(h)); } };
  }

  // Draws every stamp. view: { k: pixels per SVG unit, x, y: where SVG 0,0 falls on the canvas }. sprites: s -> sprite. alpha: kind -> strength. scratch: a spare canvas, kept between calls.
  function draw(ctx, view, stamps, sprites, alpha, scratch) {
    var W = ctx.canvas.width, H = ctx.canvas.height, k = view.k, by = {};
    stamps.forEach(function (t) { var q = sprites[t.s]; if (!q) return; var b = bounds(t, q.ratio); if (b[2] * k + view.x < 0 || b[0] * k + view.x > W || b[3] * k + view.y < 0 || b[1] * k + view.y > H) return; var kd = kindOf(t.s); (by[kd] = by[kd] || []).push(t); });
    ORDER.forEach(function (kind) {
      if (!by[kind]) return;
      if (scratch.width !== W || scratch.height !== H) { scratch.width = W; scratch.height = H; }
      var g = scratch.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.imageSmoothingQuality = "high";
      by[kind].sort(function (a, b) { return a.y - b.y || a.x - b.x; }).forEach(function (t) {
        var q = sprites[t.s], h = t.h * k, w = h * q.ratio * (t.q || 1), pic = q.at(h * Math.max(1, t.q || 1));
        var a = (t.r || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), m = t.f ? -1 : 1;
        g.setTransform(c * m, s * m, -s, c, t.x * k + view.x, t.y * k + view.y);
        if (pic.body) { g.globalCompositeOperation = "destination-out"; g.drawImage(pic.body, -w / 2, -h, w, h); g.globalCompositeOperation = "source-over"; }
        g.drawImage(pic.ink, -w / 2, -h, w, h);
      });
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha[kind]; ctx.drawImage(scratch, 0, 0); ctx.restore();
    });
  }
  // only the solid outlines of the stamps, to wipe what they stand in front of; g keeps its own way of drawing
  function bodies(g, view, stamps, sprites) {
    var W = g.canvas.width, H = g.canvas.height, k = view.k; g.save();
    stamps.forEach(function (t) {
      var q = sprites[t.s]; if (!q || FLAT[kindOf(t.s)]) return; var b = bounds(t, q.ratio); if (b[2] * k + view.x < 0 || b[0] * k + view.x > W || b[3] * k + view.y < 0 || b[1] * k + view.y > H) return;
      var h = t.h * k, w = h * q.ratio * (t.q || 1), pic = q.at(h * Math.max(1, t.q || 1)).body; if (!pic) return;
      var a = (t.r || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), m = t.f ? -1 : 1; g.setTransform(c * m, s * m, -s, c, t.x * k + view.x, t.y * k + view.y); g.drawImage(pic, -w / 2, -h, w, h);
    });
    g.restore();
  }
  // is (x, y) within r of the upright box of a stamped mountain?
  function onHill(stamps, ratioOf, x, y, r) { return stamps.some(function (t) { if (kindOf(t.s) !== "range") return false; var b = bounds(t, ratioOf(t)); return x > b[0] - r && x < b[2] + r && y > b[1] - r && y < b[3] + r; }); }
  // how far (x, y) is from the nearest ink of the stamps, for each kind that has any within r: { forest: 3.2, range: 0 }, in SVG units
  function ink(stamps, sprites, x, y, r) {
    var S = 2 * Math.ceil(r) + 1, m = (S - 1) / 2, c = canvas(S, S), g = c.getContext("2d", { willReadFrequently: true }), spare = canvas(S, S), by = {}, out = {};
    stamps.forEach(function (t) { var q = sprites[t.s]; if (!q) return; var b = bounds(t, q.ratio); if (x + r < b[0] || x - r > b[2] || y + r < b[1] || y - r > b[3]) return; var k = kindOf(t.s); (by[k] = by[k] || []).push(t); });
    Object.keys(by).forEach(function (k) {
      var full = {}; full[k] = 1; g.clearRect(0, 0, S, S); draw(g, { k: 1, x: m - x, y: m - y }, by[k], sprites, full, spare);
      var px = g.getImageData(0, 0, S, S).data, d = Infinity;
      for (var j = 0; j < S; j++) for (var i = 0; i < S; i++) if (px[(j * S + i) * 4 + 3] > 100) d = Math.min(d, Math.hypot(i - m, j - m));
      if (d <= r) out[k] = d;
    });
    return out;
  }
  var api = { ink: ink, bodies: bodies, onHill: onHill, KIND: KIND, ORDER: ORDER, kindOf: kindOf, bounds: bounds, sprite: sprite, draw: draw };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.StampDraw = api;
})(typeof window !== "undefined" ? window : this);
