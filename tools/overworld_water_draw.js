/*
 * overworld_water_draw.js (2026-12-22) -- the shape of a river, lake or coast drawn in the Overworld tab. One copy, used by the page (tools/overworld_tool.html), by
 * tools/gen_overworld_art.js, which bakes the same shapes into the game's map picture, and by tools/map_place.js, which tests tile spots against them.
 *
 * A shape is { k: "river" | "lake" | "coast", w: line width, c: true if it closes on itself (every lake, or a coast that is an island), p: [[x, y], ...] } in SVG units, 130 to a
 * map unit. The line runs smoothly through every point. Colours come from overworldmap.css: a lake is a "water" fill with a "coast" line round it.
 * A shoreline (k: "shore") is the rows of waves off a coast: the dashes of a long stamp (s, such as "water/Shoreline 1"), w deep from the first row to the last, laid along the line and
 * bent with it (waves below). z stretches them along the line, 100 being the stamp's own shape; t does the same for how thick they are; m, 0 to 100, smooths both the line they follow and each dash, up to a plain leaf shape.
 * A coast may carry its own shoreline: a, { s, w, z, m, t as above, g: the gap from the coast to its first row, d: which side the sea is on, 1 or -1 (an island needs none) }. Its line
 * is worked out from the coast each time (autoShores), so it follows whatever is done to the coast. The Inkscape coast has one too: "sea" in water.json, or SEA below if that is absent.
 * The top edge of the stamp faces the coast. Coasts that touch end to end share one shoreline (linked): the Inkscape coast's if it is among them, else that of the first in the list.
 *
 * THE OCEAN (ocean below) is worked out from the coasts as well: swells that follow the shore and thin away from it, over a faint wash of the water's colour. It is not saved anywhere.
 *
 * NOTHING BLENDS (compose below). Every line and fill on the map is see-through, so two that cross would show a darker patch. Instead each covers what is under it: mountains
 * over water, a shoreline over a lake or a river, a lake over a river, rivers joined as one, and all water over woods and hills. The Inkscape rivers, lakes, coasts and
 * mountains go through the same step. A river's end is also dressed: at the sea or another river it stops there, however far past it was drawn (up to PAST), and at a mountain it
 * starts narrow, behind the nearest ridge line, and widens.
 */
(function (root) {
  "use strict";
  var ORDER = ["shore", "river", "lake", "coast"];   // drawn in this order, so a lake lies over the river that feeds it
  var SEA = { s: "water/Shoreline 2", w: 45, g: 22, z: 200, m: 70, t: 170 };
  function r1(v) { return Math.round(v * 10) / 10; }
  // The curves between the points, each [from, handle, handle, to]. A handle is no longer than a third of its own stretch, so points set close together make no loops.
  function curves(s) {
    var p = s.p, n = p.length, out = [], last = s.c ? n : n - 1;
    function at(i) { return s.c ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; }
    function gap(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
    function lean(i, len) { var a = at(i - 1), b = at(i + 1), m = at(i), d = gap(a, m) + gap(m, b) || 1; return [(b[0] - a[0]) / d * len / 3, (b[1] - a[1]) / d * len / 3]; }
    for (var i = 0; i < last; i++) { var a = at(i), b = at(i + 1), len = gap(a, b), u = lean(i, len), v = lean(i + 1, len); out.push([a, [a[0] + u[0], a[1] + u[1]], [b[0] - v[0], b[1] - v[1]], b]); }
    return out;
  }
  function path(s) {
    return "M" + r1(s.p[0][0]) + "," + r1(s.p[0][1]) + curves(s).map(function (c) { return "C" + c.slice(1).map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" "); }).join("") + (s.c ? "Z" : "");
  }
  // what is drawn for it, bottom first: the kind of overworldmap.css, and a line width where the kind has a line
  function parts(s) { return s.k === "shore" ? [] : s.k === "lake" ? [{ kind: "water" }, { kind: "coast", width: s.w }] : [{ kind: s.k, width: s.w }]; }
  // the box that holds it, line and all: a curve never leaves the box of its ends and handles
  function bounds(s) {
    var b = [Infinity, Infinity, -Infinity, -Infinity], h = s.w / 2;
    curves(s).forEach(function (c) { c.forEach(function (q) { b = [Math.min(b[0], q[0] - h), Math.min(b[1], q[1] - h), Math.max(b[2], q[0] + h), Math.max(b[3], q[1] + h)]; }); });
    return b;
  }
  var PAST = 60;
  // the river as a run of points close enough together to draw as a line
  function trail(s) {
    var out = [s.p[0]];
    (s.curve ? [s.curve] : curves(s)).forEach(function (c) {
      var n = Math.max(6, Math.min(120, Math.ceil(Math.hypot(c[3][0] - c[0][0], c[3][1] - c[0][1]) / 3)));
      for (var j = 1; j <= n; j++) { var t = j / n, u = 1 - t; out.push([0, 1].map(function (a) { return u * u * u * c[0][a] + 3 * u * u * t * c[1][a] + 3 * u * t * t * c[2][a] + t * t * t * c[3][a]; })); }
    });
    return out;
  }
  function gapOf(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  // Where the front of a run of points meets a line (hit: is a spot on it?): the place in the run at the middle of the line, or -1. The last crossing within most of the end counts.
  function landfall(run, hit, most) {
    var gone = 0, from = -1, to = -1, was = false;
    for (var i = 0; i < run.length && gone <= most; i++) { if (i) gone += gapOf(run[i - 1], run[i]); var now = hit(run[i][0], run[i][1]); if (now) { if (!was) from = i; to = i; } was = now; }
    return from < 0 ? -1 : Math.round((from + to) / 2);
  }
  function drawRiver(g, s, env) {
    var run = trail(s), w = s.w, cut = [false, false], thin = [false, false], wedges = [];
    [0, 1].forEach(function (e) {
      if (e) run.reverse();
      var i = landfall(run, env.onCoast, PAST), j;
      if (i >= 0 && run.length - i > 2) {
        // the coast runs off to either side of the mouth: whatever of the river's square end lies beyond it is wiped
        var c = run[i], b = run[Math.min(run.length - 1, i + 3)], out = Math.atan2(c[1] - b[1], c[0] - b[0]), R = w + 8, a1 = 0, a2 = 0, a;
        for (a = 0.05; a < 2.8 && !a1; a += 0.05) if (env.onCoast(c[0] + R * Math.cos(out + a), c[1] + R * Math.sin(out + a))) a1 = a;
        for (a = 0.05; a < 2.8 && !a2; a += 0.05) if (env.onCoast(c[0] + R * Math.cos(out - a), c[1] + R * Math.sin(out - a))) a2 = a;
        if (a1 && a2) wedges.push([c, R, out - a2, out + a1]);
        cut[e] = true; run = run.slice(i);
      } else if (env.onHill(run[0][0], run[0][1], w)) {
        thin[e] = true; j = landfall(run, env.onInk, w * 2.5); if (j > 0 && run.length - j > 2) run = run.slice(j);
      } else { j = landfall(run, function (x, y) { return env.onRiver(s, x, y); }, PAST); if (j > 0 && run.length - j > 2) run = run.slice(j); }
      if (e) run.reverse();
    });
    var far = [0], n = run.length, i; for (i = 1; i < n; i++) far.push(far[i - 1] + gapOf(run[i - 1], run[i]));
    var all = far[n - 1], reach = Math.min(w * 10, all * (thin[0] && thin[1] ? 0.5 : 0.8)) || 1;
    function wide(d) { return w * Math.min(thin[0] ? 0.25 + 0.75 * Math.min(1, d / reach) : 1, thin[1] ? 0.25 + 0.75 * Math.min(1, (all - d) / reach) : 1); }
    g.lineJoin = "round";
    if (thin[0] || thin[1]) {   // its two banks, as one shape
      var left = [], right = [];
      run.forEach(function (q, i) { var a = run[Math.max(0, i - 1)], b = run[Math.min(n - 1, i + 1)], l = gapOf(a, b) || 1, h = wide(far[i]) / 2, x = -(b[1] - a[1]) / l * h, y = (b[0] - a[0]) / l * h; left.push([q[0] + x, q[1] + y]); right.push([q[0] - x, q[1] - y]); });
      g.beginPath(); left.concat(right.reverse()).forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill();
      run.forEach(function (q, i) { if ((i || !cut[0]) && (i < n - 1 || !cut[1]) && far[i] >= (cut[0] ? w / 2 : 0) && all - far[i] >= (cut[1] ? w / 2 : 0)) { g.beginPath(); g.arc(q[0], q[1], wide(far[i]) / 2, 0, 7); g.fill(); } });   // rounds the outside of tight bends
    } else {
      g.lineWidth = w; g.lineCap = "butt"; g.beginPath(); run.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
      [0, 1].forEach(function (e) { if (!cut[e]) { var q = run[e ? n - 1 : 0]; g.beginPath(); g.arc(q[0], q[1], w / 2, 0, 7); g.fill(); } });
    }
    if (wedges.length) { g.save(); g.globalCompositeOperation = "destination-out"; wedges.forEach(function (d) { g.beginPath(); g.moveTo(d[0][0], d[0][1]); g.arc(d[0][0], d[0][1], d[1], d[2], d[3]); g.closePath(); g.fill(); }); g.restore(); }
  }
  // ---- joining two open lines, or the two ends of one, into a single smooth line (the page does it for coasts of the same width)
  // a freehand line has hundreds of points; keep those that hold its shape to within "slack", so it can be reshaped by hand afterwards
  function thin(p, slack) {
    if (p.length < 3) return p;
    var a = p[0], b = p[p.length - 1], vx = b[0] - a[0], vy = b[1] - a[1], far = 0, at = 0;
    for (var i = 1; i < p.length - 1; i++) { var t = Math.max(0, Math.min(1, ((p[i][0] - a[0]) * vx + (p[i][1] - a[1]) * vy) / (vx * vx + vy * vy || 1))), d = Math.hypot(a[0] + vx * t - p[i][0], a[1] + vy * t - p[i][1]); if (d > far) { far = d; at = i; } }
    return far <= slack ? [a, b] : thin(p.slice(0, at + 1), slack).slice(0, -1).concat(thin(p.slice(at), slack));
  }
  // The line laid out to be measured: its points close together (run), how far along each is (far), and how far along each of its own points is (own). back: from its far end.
  function lay(s, back) {
    var p = back ? s.p.slice().reverse() : s.p, run = [p[0]], far = [0], own = [0];
    curves({ p: p, c: false }).forEach(function (c) {
      trail({ p: [c[0], c[3]], c: false, curve: c }).slice(1).forEach(function (q) { far.push(far[far.length - 1] + gapOf(run[run.length - 1], q)); run.push(q); });
      own.push(far[far.length - 1]);
    });
    return { p: p, run: run, far: far, own: own, len: far[far.length - 1], s: s, back: !!back };
  }
  function nearest(l, q, from, to) { var best = -1, bd = Infinity; l.run.forEach(function (o, i) { if (l.far[i] < from || l.far[i] > to) return; var d = gapOf(o, q); if (d < bd) { bd = d; best = i; } }); return { i: best, d: bd }; }
  // Do the tail of a and the head of b (both from lay) meet, end to end or lying over each other for a stretch? How far apart they are, or -1.
  function meets(a, b, R) {
    var T = a.run[a.run.length - 1], H = b.run[0], d = gapOf(T, H), most = a === b ? a.len / 3 : Infinity;
    if (a === b && a.len < R * 4) return -1;
    if (d <= R) return d;
    var u = nearest(b, T, 0, Math.min(R * 6, most, b.len * 0.9)), v = nearest(a, H, a.len - Math.min(R * 6, most, a.len * 0.9), a.len);
    return Math.max(u.d, v.d) <= R * 0.7 ? Math.max(u.d, v.d) : -1;
  }
  // the same kind of shape as s, along other points
  function like(s, shut, p) { var o = {}; Object.keys(s).forEach(function (k) { o[k] = s[k]; }); o.c = shut; o.p = p; if (s.a) o.a = Object.assign({}, s.a); return o; }
  // o runs the way l was laid out, so its sea is on the other side if that was backwards
  function facing(o, l) { if (l.s.a) { o.a = Object.assign({}, l.s.a); if (l.back) o.a.d = -(o.a.d || 1); } return o; }
  // One shape from the tail of a and the head of b. Where they overlap, the line passes gradually from one to the other; the stretch round the join is then smoothed.
  function join(s, a, b, R) {
    var same = a === b, T = a.run[a.run.length - 1], H = b.run[0], most = same ? a.len / 3 : Infinity;
    var i = nearest(a, H, a.len - Math.min(R * 6, most, a.len * 0.9), a.len).i, j = nearest(b, T, 0, Math.min(R * 6, most, b.len * 0.9)).i, la = a.len - a.far[i], lb = b.far[j];
    function on(l, d) { var n = 1; while (n < l.far.length - 1 && l.far[n] < d) n++; var t = Math.max(0, Math.min(1, (d - l.far[n - 1]) / (l.far[n] - l.far[n - 1] || 1))); return [0, 1].map(function (x) { return l.run[n - 1][x] + (l.run[n][x] - l.run[n - 1][x]) * t; }); }
    var size = Math.max(s.w, gapOf(T, H) <= R ? gapOf(T, H) / 2 : 0, 3), step = size / 4, n = Math.ceil(Math.max(la, lb) / step), mid = [], k;
    for (k = 0; k <= n; k++) { var t = n ? k / n : 0, f = t * t * (3 - 2 * t), p = on(a, a.far[i] + la * t), q = on(b, lb * t); if (!n) mid.push(p, q); else mid.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]); }
    var from = Math.max(a.far[i] - size * 2.5, same ? a.len * 0.6 : 0), to = Math.min(lb + size * 2.5, same ? a.len * 0.4 : b.len);
    var way = a.run.filter(function (q, x) { return a.far[x] >= from && a.far[x] < a.far[i]; }).concat(mid, b.run.filter(function (q, x) { return b.far[x] > lb && b.far[x] <= to; }));
    way = way.filter(function (q, x) { return !x || gapOf(q, way[x - 1]) > 0.01; });
    var l = { run: way, far: [0] }; way.forEach(function (q, x) { if (x) l.far.push(l.far[x - 1] + gapOf(way[x - 1], q)); });
    var all = l.far[way.length - 1], count = Math.max(2, Math.ceil(all / step)), even = [], soft;
    for (k = 0; k <= count; k++) even.push(on(l, all * k / count));
    soft = even;
    for (k = 0; k < 20; k++) soft = soft.map(function (q, x) { if (!x || x === count) return q; return [0, 1].map(function (y) { return (soft[x - 1][y] + 2 * q[y] + soft[x + 1][y]) / 4; }); });
    even = thin(even.map(function (q, x) { var f = Math.min(1, Math.min(x, count - x) * all / count / size); return [q[0] + (soft[x][0] - q[0]) * f, q[1] + (soft[x][1] - q[1]) * f]; }), Math.max(0.2, s.w * 0.02));
    var start = a.p.filter(function (q, x) { return a.own[x] < from - 2 && (!same || a.own[x] > to + 2); });
    return facing(like(s, same, (same ? start.concat(even) : start.concat(even, b.p.filter(function (q, x) { return b.own[x] > to + 2; }))).map(function (q) { return [r1(q[0]), r1(q[1])]; })), a.s.a ? a : b);
  }
  // The head of b carried on to the end of a line that cannot be changed (an Inkscape coast): end is [the last spot of that line, a spot a little way back along it].
  function joinTo(s, b, end, R) {
    var j = nearest(b, end[0], 0, Math.min(R * 6, b.len * 0.5)).i, clear = b.far[j] + s.w * 2;
    var rest = b.p.filter(function (q, x) { return b.own[x] > clear; });
    return facing(like(s, false, [end[1], end[0]].concat(rest.length ? rest : [b.p[b.p.length - 1]]).map(function (q) { return [r1(q[0]), r1(q[1])]; })), b);
  }
  // What is left of a line when an eraser of radius r passes from a to b: a list of open shapes, or null if it misses. A stretch cut partway keeps its curve.
  function cut(s, a, b, r) {
    var vx = b[0] - a[0], vy = b[1] - a[1], list = [];
    function under(q) { var t = Math.max(0, Math.min(1, ((q[0] - a[0]) * vx + (q[1] - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(a[0] + vx * t - q[0], a[1] + vy * t - q[1]) <= r; }
    curves(s).forEach(function (c) { trail({ p: [c[0], c[3]], c: false, curve: c }).slice(0, -1).forEach(function (q, i) { list.push({ q: q, own: !i }); }); });
    if (!s.c) list.push({ q: s.p[s.p.length - 1], own: true });
    var first = -1; list.forEach(function (o, i) { o.gone = under(o.q); if (o.gone && first < 0) first = i; });
    if (first < 0) return null;
    if (s.c) list = list.slice(first).concat(list.slice(0, first), [list[first]]);   // round again to where it was first cut
    function edge(on, off) { for (var i = 0; i < 12; i++) { var m = [(on[0] + off[0]) / 2, (on[1] + off[1]) / 2]; if (under(m)) off = m; else on = m; } return on; }
    var left = [], run = null;
    list.forEach(function (o, i) {
      if (o.gone) { if (run) { run.push({ q: edge(list[i - 1].q, o.q) }); left.push(run); run = null; } return; }
      if (!run) run = i ? [{ q: edge(o.q, list[i - 1].q) }] : [];
      run.push(o);
    });
    if (run) left.push(run);
    return left.map(function (run) {
      var one = -1, two = -1, at = function (o) { return o.q; }; run.forEach(function (o, i) { if (o.own) { if (one < 0) one = i; two = i; } });
      var p = one < 0 ? thin(run.map(at), 0.2) : thin(run.slice(0, one + 1).map(at), 0.2).slice(0, -1).concat(run.slice(one, two + 1).filter(function (o) { return o.own; }).map(at), thin(run.slice(two).map(at), 0.2).slice(1));
      var o = like(s, false, p.map(function (q) { return [r1(q[0]), r1(q[1])]; }).filter(function (q, i, all) { return !i || q[0] !== all[i - 1][0] || q[1] !== all[i - 1][1]; }));
      if (s.c && o.a) o.a.d = outward(s.p); return o;
    }).filter(function (o) { var len = 0; o.p.forEach(function (q, i) { if (i) len += gapOf(o.p[i - 1], q); }); return len > o.w; });   // no crumbs
  }
  // ---- shorelines
  /*
   * Reads a stamp file (in a browser only) as rows of dashes: { w, h: its size, dashes: [{ a, b: where it starts and ends along the stamp, mid, half: its middle line and half its
   * thickness at even steps between, from the middle of the stamp }] }. A dash may run past the end of the stamp: it then crosses into the next repeat. Each closed outline is one dash; anything white or unfilled is left out.
   */
  function pattern(text) {
    var svg = document.importNode(new DOMParser().parseFromString(text, "image/svg+xml").documentElement, true), host = document.createElement("div"), v = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number), dashes = [];
    svg.querySelectorAll("script, foreignObject").forEach(function (e) { e.remove(); });
    if (v.length === 4 && v[2] > 0 && v[3] > 0) { svg.setAttribute("width", v[2]); svg.setAttribute("height", v[3]); }
    host.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden"; host.appendChild(svg); document.body.appendChild(host);
    var size = [svg.width.baseVal.value, svg.height.baseVal.value], one = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.appendChild(one);
    svg.querySelectorAll("path, polygon, rect, ellipse, circle").forEach(function (el) {
      if (el === one || el.closest("defs, clipPath, mask")) return;
      var ink = getComputedStyle(el).fill, c = (/rgba?\(([^)]*)/.exec(ink) || ["", "255,255,255"])[1].split(/[\s,/]+/).map(Number), m = el.getCTM();
      if (ink === "none" || c[3] === 0 || 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 200) return;
      if (el.localName !== "path") { outline(el, m); return; }
      // a path of many outlines is taken apart, each made to start at its own spot
      var at = [0, 0];
      (el.getAttribute("d").match(/[mM][^mM]*/g) || []).forEach(function (d) {
        var two = /^[mM]\s*([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)[\s,]*([-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?)[\s,]*/.exec(d); if (!two) return;
        var small = d.charAt(0) === "m", rest = d.slice(two[0].length), start = [Number(two[1]) + (small ? at[0] : 0), Number(two[2]) + (small ? at[1] : 0)];
        one.setAttribute("d", "M" + start.join(",") + (/^[-+.\d]/.test(rest) ? small ? "l" : "L" : "") + rest);
        if (/[zZ]\s*$/.test(d)) at = start; else { var e = one.getPointAtLength(one.getTotalLength()); at = [e.x, e.y]; }
        outline(one, m);
      });
    });
    function outline(el, m) {
      var len = el.getTotalLength(), n = Math.min(600, Math.max(12, Math.ceil(len * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c))))), p = [], i, j; if (!len) return;
      for (i = 0; i < n; i++) { var q = el.getPointAtLength(len * i / n); p.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]); }
      var xs = p.map(function (q) { return q[0]; }), a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), steps = Math.max(8, Math.min(60, Math.ceil((b - a) / 3))), mid = [], half = []; if (b - a < 0.5) return;
      for (i = 0; i <= steps; i++) {   // how high and how low the outline is at each step
        var x = Math.max(a + 0.01, Math.min(b - 0.01, a + (b - a) * i / steps)), top = Infinity, low = -Infinity;
        for (j = 0; j < n; j++) { var u = p[j], w = p[(j + 1) % n]; if ((u[0] <= x) !== (w[0] <= x)) { var y = u[1] + (w[1] - u[1]) * (x - u[0]) / (w[0] - u[0]); top = Math.min(top, y); low = Math.max(low, y); } }
        if (top > low) top = low = mid.length ? mid[i - 1] + size[1] / 2 : p[0][1];
        mid.push((top + low) / 2 - size[1] / 2); half.push((low - top) / 2);
      }
      dashes.push({ a: a, b: b, mid: mid, half: half });
    }
    host.remove(); return { w: size[0], h: size[1], dashes: dashes };
  }
  // the line a shoreline follows, smoothed, at even steps: { p: points, step, len }
  function eased(s, far) {
    var run = trail(s), along = [0], i, k; for (i = 1; i < run.length; i++) along.push(along[i - 1] + gapOf(run[i - 1], run[i]));
    var len = along[run.length - 1], n = Math.max(s.c ? 8 : 2, Math.ceil(len / Math.max(1, s.w / 8))), step = len / n, p = [], j = 1;
    for (i = 0; i <= n; i++) { while (j < run.length - 1 && along[j] < step * i) j++; var t = Math.max(0, Math.min(1, (step * i - along[j - 1]) / (along[j] - along[j - 1] || 1))); p.push([0, 1].map(function (y) { return run[j - 1][y] + (run[j][y] - run[j - 1][y]) * t; })); }
    if (s.c) p.pop();
    for (k = Math.min(400, Math.round(2 * far * far / (step * step || 1))); k > 0; k--) p = p.map(function (q, x) { if (!s.c && (!x || x === n)) return q; var a = p[(x + n - 1) % n], b = p[s.c ? (x + 1) % n : x + 1]; if (!s.c) a = p[x - 1]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; });
    if (s.c) p.push(p[0]);
    var all = 0; for (i = 1; i < p.length; i++) all += gapOf(p[i - 1], p[i]);
    return { p: p, n: n, len: all };
  }
  // The dashes of a shoreline laid along its line, each a closed run of points. The stamp repeats a whole number of times, so the two ends of a ring meet.
  function waves(s, pat) {
    if (!pat || !pat.dashes.length || s.p.length < 2) return [];
    var soft = (s.m || 0) / 100, l = eased(s, soft * s.w * 0.8), up = s.w / pat.h, tile = pat.w * up * (s.z || 100) / 100, times = l.len / tile, whole = times >= 0.75 || s.c ? Math.max(1, Math.round(times)) : 0, wide = whole ? l.len / whole / pat.w : tile / pat.w, out = [];
    var reach = Math.max(1, Math.round(s.w / 2 / (l.len / l.n || 1)));
    function on(f) {   // f: how far along, 0 to 1
      if (s.c) f = (f % 1 + 1) % 1;
      var i = Math.max(0, Math.min(l.n - 1e-6, f * l.n)), a = Math.floor(i), t = i - a, p = l.p[a], q = l.p[a + 1]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    }
    function side(f) {   // square to the line, taken over a stretch as long as the rows are deep so that they do not bunch up in a bend
      var d = reach / l.n, a = f - d, b = f + d; if (s.c) { a = (a + 1) % 1; b = b % 1; } else { a = Math.max(0, a); b = Math.min(1, b); }
      var p = on(a), q = on(b), len = gapOf(p, q) || 1; return [-(q[1] - p[1]) / len, (q[0] - p[0]) / len];
    }
    for (var r = 0; r < (whole || 1); r++) pat.dashes.forEach(function (d) {
      var from = (r * pat.w + d.a) * wide, to = (r * pat.w + d.b) * wide; if (to > l.len + 0.5 && !s.c) return;
      var n = d.mid.length - 1, thick = Math.max.apply(null, d.half), level = d.mid.reduce(function (a, b) { return a + b; }, 0) / (n + 1), one = [], two = [];
      for (var i = 0; i <= n; i++) {
        var u = i / n, f = (from + (to - from) * u) / l.len, leaf = thick * Math.pow(Math.max(0, 4 * u * (1 - u)), 0.75), half = (d.half[i] + (leaf - d.half[i]) * soft) * up * (s.t || 100) / 100, mid = (d.mid[i] + (level - d.mid[i]) * soft) * up, p = on(f), v = side(f);
        one.push([p[0] + v[0] * (mid - half), p[1] + v[1] * (mid - half)]); two.push([p[0] + v[0] * (mid + half), p[1] + v[1] * (mid + half)]);
      }
      out.push(one.concat(two.reverse()));
    });
    return out;
  }
  // the same as one Path2D, its corners rounded off
  function wavePath(s, pat) {
    var path = new Path2D();
    waves(s, pat).forEach(function (p) {
      var n = p.length / 2; path.moveTo(p[0][0], p[0][1]);
      [[1, n - 1], [n + 1, 2 * n - 1]].forEach(function (z, side) { if (side) path.lineTo(p[n][0], p[n][1]); for (var i = z[0]; i < z[1]; i++) path.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); path.lineTo(p[z[1]][0], p[z[1]][1]); });
      path.closePath();
    });
    return path;
  }
  // ---- the shoreline a coast carries
  // the side away from the middle of a ring: 1 is the right hand of the way its points run, as seen on the map
  function outward(p) { var n = p.length, a = 0; p.forEach(function (q, i) { var o = p[(i + 1) % n]; a += q[0] * o[1] - o[0] * q[1]; }); return a > 0 ? -1 : 1; }
  // A coast is a line with paper on both sides: walk due south and count the times one of these lines is crossed. An odd number is land.
  function onLand(lines, x, y) {
    var n = 0; lines.forEach(function (p) { for (var i = 1; i < p.length; i++) { var a = p[i - 1], b = p[i]; if ((a[0] <= x) !== (b[0] <= x) && a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]) > y) n++; } }); return n % 2 === 1;
  }
  // which side of the open line p the sea is on, by asking on both sides all along it
  function seaSide(p, lines) {
    var vote = 0; for (var i = 1; i < 40; i++) {
      var j = Math.max(1, Math.min(p.length - 1, Math.round(p.length * i / 40))), a = p[j - 1], b = p[j], l = gapOf(a, b) || 1, x = -(b[1] - a[1]) / l * 30, y = (b[0] - a[0]) / l * 30;
      vote += (onLand(lines, a[0] - x, a[1] - y) ? 1 : 0) - (onLand(lines, a[0] + x, a[1] + y) ? 1 : 0);
    }
    return vote < 0 ? -1 : 1;
  }
  // an SVG path as lines of points close together, one to each piece (in a browser only); el is the path, m its matrix
  function trace(el, m) {
    var len = el.getTotalLength(), n = Math.max(2, Math.ceil(len / 4)), out = [], run = [], was = null;
    for (var i = 0; i <= n; i++) { var q = el.getPointAtLength(len * i / n); if (was && Math.hypot(q.x - was.x, q.y - was.y) > len / n * 1.5) { out.push(run); run = []; } run.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f]); was = q; }
    return out.concat([run]).filter(function (r) { return r.length > 5; });
  }
  // lines whose ends touch, run together
  function chain(list, most) {
    list = list.slice(); most = most || 12;
    for (var i = 0; i < list.length; i++) for (var j = 0; j < list.length; j++) {
      if (i === j) continue; var a = list[i], b = list[j], z = a[a.length - 1];
      if (gapOf(z, b[b.length - 1]) < most) b = b.slice().reverse(); else if (gapOf(a[0], b[0]) < most) a = a.slice().reverse(); else if (gapOf(z, b[0]) >= most) continue;
      list[i] = a.concat(b); list.splice(j, 1); i = -1; break;
    }
    return list;
  }
  // The line of the shoreline a, off the coast p on the side d. near(q, r): is there any coast within r of here? The line is left out where there is, and carried across the gap where both sides of it come together again (the head of a bay).
  function offshore(a, p, shut, d, near) {
    var dist = a.g + a.w / 2, l = eased({ p: p, c: shut, w: 40 }, dist * 0.15), n = l.n, reach = Math.max(1, Math.round(dist * 0.35 / (l.len / n || 1))), runs = [], run = null, many = shut ? n : n + 1, out = [], T = Math.max(dist * 0.6, 20), i;
    for (i = 0; i < many; i++) {
      var u = l.p[shut ? (i - reach + n * 9) % n : Math.max(0, i - reach)], v = l.p[shut ? (i + reach) % n : Math.min(n, i + reach)], len = gapOf(u, v) || 1, q = [l.p[i][0] - (v[1] - u[1]) / len * dist * d, l.p[i][1] + (v[0] - u[0]) / len * dist * d];
      if (near(q, dist * 0.86)) { run = null; continue; }
      if (!run) { runs.push(run = []); run.first = i; } run.push(q); run.last = i;
    }
    if (shut && runs.length > 1 && !runs[0].first && runs[runs.length - 1].last === n - 1) runs[0] = runs.pop().concat(runs[0]);
    function long(r) { var s = 0; for (var i = 1; i < r.length; i++) s += gapOf(r[i - 1], r[i]); return s; }
    while (runs.length) {
      var r = runs.shift(), ring = false;
      for (;;) {
        var z = r[r.length - 1], best = -1, bd = T; runs.forEach(function (o, i) { var g = gapOf(z, o[0]); if (g < bd) { bd = g; best = i; } });
        if (gapOf(z, r[0]) <= bd && long(r) > dist * 4) { ring = true; break; }
        if (best < 0) break; r = r.concat(runs.splice(best, 1)[0]);
      }
      if (long(r) < a.w * 1.5) continue;
      if (d < 0) r.reverse();   // so that the coast lies along the top of the stamp
      out.push({ k: "shore", w: a.w, c: ring, p: thin(ring && gapOf(r[0], r[r.length - 1]) < 1 ? r.slice(0, -1) : r, 0.5), s: a.s, z: a.z, m: a.m, t: a.t });
    }
    return out;
  }
  // The open coasts that carry a shoreline, in groups that touch end to end: each a list of { p: its line, a: its shoreline, s: its shape, or null for the Inkscape coast }, the one the others follow first.
  function linked(shapes, old, sea) {
    var left = (sea ? old : []).map(function (p) { return { p: p, a: sea, s: null, w: 0 }; }).concat(shapes.filter(function (s) { return s.k === "coast" && s.a && !s.c; }).map(function (s) { return { p: trail(s), a: s.a, s: s, w: s.w }; })), out = [];
    function touch(x, y) { var r = Math.max(12, x.w, y.w); return [x.p[0], x.p[x.p.length - 1]].some(function (q) { return gapOf(q, y.p[0]) < r || gapOf(q, y.p[y.p.length - 1]) < r; }); }
    while (left.length) { var g = [left.shift()]; for (var i = 0; i < g.length; i++) left = left.filter(function (o) { if (!touch(g[i], o)) return true; g.push(o); return false; }); out.push(g); }
    return out;
  }
  // The lines of a group, each with the sea on its right hand, run together where one ends and the next begins: [{ p, c }]
  function together(g, old) {
    var runs = g.map(function (o) { var d = o.s ? o.s.a.d || 1 : seaSide(o.p, old), r = d < 0 ? o.p.slice().reverse() : o.p.slice(); r.w = o.w; return r; }), out = [];
    function meet(a, b) { return gapOf(a[a.length - 1], b[0]) < Math.max(12, a.w, b.w); }
    function add(a, b) {   // a drawn coast starts a little way back along the one it was snapped to: that bit is left out
      var z = a[a.length - 1], at = 0, bd = Infinity, gone = 0; for (var i = 0; i < b.length && gone < 30; i++) { if (i) gone += gapOf(b[i - 1], b[i]); var d = gapOf(z, b[i]); if (d <= bd) { bd = d; at = i; } }
      var r = a.concat(b.slice(Math.min(at + 1, b.length - 1))); r.w = Math.max(a.w, b.w); return r;
    }
    while (runs.length) {
      var r = runs.shift(), i;
      for (i = 0; i < runs.length; i++) if (meet(r, runs[i])) { r = add(r, runs.splice(i, 1)[0]); i = -1; } else if (meet(runs[i], r)) { r = add(runs.splice(i, 1)[0], r); i = -1; }
      out.push({ p: r, c: r.length > 30 && meet(r, r) });
    }
    return out;
  }
  // Every shoreline that the coasts carry, as shapes to draw. old: the lines of the Inkscape coast, chained; sea: its shoreline, or null.
  function autoShores(shapes, old, sea) {
    var coasts = shapes.filter(function (s) { return s.k === "coast"; }), mine = coasts.filter(function (s) { return s.a; }), cells = {}, SIZE = 40, out = [];
    if (!mine.length && !(sea && old.length)) return out;
    old.concat(coasts.map(trail)).forEach(function (p) { p.forEach(function (q) { var k = Math.floor(q[0] / SIZE) + "," + Math.floor(q[1] / SIZE); (cells[k] = cells[k] || []).push(q); }); });
    function near(q, r) {
      for (var x = Math.floor((q[0] - r) / SIZE); x <= Math.floor((q[0] + r) / SIZE); x++) for (var y = Math.floor((q[1] - r) / SIZE); y <= Math.floor((q[1] + r) / SIZE); y++) { var c = cells[x + "," + y]; if (c) for (var i = 0; i < c.length; i++) if (Math.hypot(c[i][0] - q[0], c[i][1] - q[1]) < r) return true; }
      return false;
    }
    linked(shapes, old, sea).forEach(function (g) { together(g, old).forEach(function (l) { out = out.concat(offshore(g[0].a, l.p, l.c, 1, near)); }); });
    mine.forEach(function (s) { if (s.c) out = out.concat(offshore(s.a, s.p, true, outward(s.p), near)); });
    return out;
  }
  // ---- the ocean: worked out from the coasts, like a shoreline, so it follows them (nothing of it is saved)
  var REACH = 450;   // how far out from the coast it goes, in SVG units
  // the distance from every cell of a grid to the nearest cell that is set, in cells (Felzenszwalb and Huttenlocher's transform: down the columns, then along the rows)
  function distances(set, w, h) {
    var FAR = 1e12, f = new Float64Array(w * h), n = Math.max(w, h), a = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), i, x, y;
    for (i = 0; i < f.length; i++) f[i] = set[i] ? 0 : FAR;
    function pass(at, step, len) {
      var k = 0, q, s; for (q = 0; q < len; q++) a[q] = f[at + q * step];
      v[0] = 0; z[0] = -Infinity; z[1] = Infinity;
      for (q = 1; q < len; q++) { do { s = (a[q] + q * q - a[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]); } while (s <= z[k] && --k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = Infinity; }
      for (k = 0, q = 0; q < len; q++) { while (z[k + 1] < q) k++; f[at + q * step] = (q - v[k]) * (q - v[k]) + a[v[k]]; }
    }
    for (x = 0; x < w; x++) pass(x, w, h);
    for (y = 0; y < h; y++) pass(y * w, 1, w);
    for (i = 0; i < f.length; i++) f[i] = Math.sqrt(f[i]);
    return f;
  }
  // evens a grid out over about r cells either way
  function soften(f, w, h, r) {
    var g = new Float64Array(f.length), n, x, y;
    function run(from, to, at, step, len) { var sum = 0, i, c = function (i) { return from[at + Math.max(0, Math.min(len - 1, i)) * step]; }; for (i = -r; i <= r; i++) sum += c(i); for (i = 0; i < len; i++) { to[at + i * step] = sum / (2 * r + 1); sum += c(i + r + 1) - c(i - r); } }
    for (n = 0; n < 3; n++) { for (y = 0; y < h; y++) run(f, g, y * w, 1, w); for (x = 0; x < w; x++) run(g, f, x, w, h); }
    return f;
  }
  // a number from 0 to 1 that is always the same for the same place, so that a change to one coast leaves the sea off the others alone
  function chance(x, y, n) { var h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(n, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
  /*
   * The sea off the coasts (in a browser only), or null if there are none: { swells: a Path2D of short strokes in ones, twos and threes, which run along the coast near it and level out and thin
   * away further off; tint: a small canvas whose opacity is the wash of colour, deepest at the shore; box: where that lies; land: a Path2D for each piece of land }. old, sea: as for autoShores.
   * The land is what the coasts close off; while one is still open, a straight line from end to end stands in for the rest of it, and there is no sea off that line.
   */
  function ocean(shapes, old, sea) {
    var coasts = shapes.filter(function (s) { return s.k === "coast"; }), lines = chain(old.concat(coasts.map(trail)), 30); if (!lines.length) return null;
    var b = [Infinity, Infinity, -Infinity, -Infinity], i, x, y;
    lines.forEach(function (p) { p.forEach(function (q) { b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[0]), Math.max(b[3], q[1])]; }); });
    b = [b[0] - REACH, b[1] - REACH, b[2] + REACH, b[3] + REACH];
    var G = Math.max(10, Math.sqrt((b[2] - b[0]) * (b[3] - b[1]) / 1e6)), w = Math.ceil((b[2] - b[0]) / G), h = Math.ceil((b[3] - b[1]) / G), shore = new Uint8Array(w * h), gap = new Uint8Array(w * h), open = false;
    function mark(to, a, c) { var n = Math.max(1, Math.ceil(gapOf(a, c) / G * 2)); for (var j = 0; j <= n; j++) to[Math.min(h - 1, Math.floor((a[1] + (c[1] - a[1]) * j / n - b[1]) / G)) * w + Math.min(w - 1, Math.floor((a[0] + (c[0] - a[0]) * j / n - b[0]) / G))] = 1; }
    lines.forEach(function (p) { for (i = 1; i < p.length; i++) mark(shore, p[i - 1], p[i]); if (gapOf(p[0], p[p.length - 1]) > 30) { open = true; mark(gap, p[0], p[p.length - 1]); } });
    var land = lines.map(function (p) { var d = new Path2D(); p.forEach(function (q, i) { if (i) d.lineTo(q[0], q[1]); else d.moveTo(q[0], q[1]); }); d.closePath(); return d; });
    var c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true }); c.width = w; c.height = h;
    g.setTransform(1 / G, 0, 0, 1 / G, -b[0] / G, -b[1] / G); land.forEach(function (d) { g.fill(d); });
    var im = g.getImageData(0, 0, w, h), px = im.data, D = distances(shore, w, h), O = open ? distances(gap, w, h) : null, away = new Float64Array(w * h);
    for (i = 0; i < D.length; i++) {
      var dry = px[i * 4 + 3] > 127, d = D[i] * G, wash = 0.2 * Math.pow(Math.max(0, 1 - d / REACH), 2.2) * (O ? Math.min(1, O[i] * G / 150) : 1);
      away[i] = dry ? -d : d; px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = 0; px[i * 4 + 3] = !dry || d < 3 * G ? Math.round(wash * 255) : 0;   // it runs a little way under the coast line, and is trimmed to it when drawn
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(im, 0, 0);
    var even = soften(Float64Array.from(away), w, h, Math.max(1, Math.round(50 / G)));
    // the strokes start clear of the deepest shoreline
    var near = coasts.map(function (s) { return s.a; }).concat(sea || []).reduce(function (m, a) { return a ? Math.max(m, a.g + a.w) : m; }, 30) + 38, last = Math.max(near + 60, REACH - 30), spots = [], cells = {}, C = 100, swells = new Path2D();
    for (y = Math.floor(b[1] / 60); y * 60 < b[3]; y++) for (x = Math.floor(b[0] / 60); x * 60 < b[2]; x++) for (i = 0; i < 3; i++) spots.push([chance(x, y, i * 9 + 1), (x + chance(x, y, i * 9 + 2)) * 60, (y + chance(x, y, i * 9 + 3)) * 60, x, y, i * 9 + 4]);
    spots.sort(function (m, n) { return m[0] - n[0]; });
    spots.forEach(function (s) {
      var u = Math.floor((s[1] - b[0]) / G), v = Math.floor((s[2] - b[1]) / G), at = v * w + u; if (u < 1 || v < 1 || u > w - 2 || v > h - 2) return;
      var off = away[at], X = s[1], Y = s[2], far = (off - near) / (last - near), room = 88 + 75 * far, q = Math.ceil(room / C), i, j; if (far < 0 || far > 1 || O && O[at] <= D[at]) return;
      var ci = Math.floor(X / C), cj = Math.floor(Y / C);
      for (i = ci - q; i <= ci + q; i++) for (j = cj - q; j <= cj + q; j++) if ((cells[i + "," + j] || []).some(function (o) { return Math.hypot(o[0] - X, (o[1] - Y) * 1.35) < room; })) return;
      (cells[ci + "," + cj] = cells[ci + "," + cj] || []).push([X, Y]);
      var dice = function (n) { return chance(s[3], s[4], s[5] + n); }; if (dice(0) < (far - 0.4) * 1.1) return;
      var run = Math.atan2(even[at + 1] - even[at - 1], -(even[at + w] - even[at - w])), keep = Math.exp(-(off - near) / 210), turn = Math.atan2(keep * Math.sin(2 * run), keep * Math.cos(2 * run) + 1 - keep) / 2 + (dice(1) - 0.5) * 0.1;
      var long = (50 - 20 * far) * (0.85 + dice(2) * 0.35), thick = 4.2 - 1.9 * far, many = far < 0.6 ? [1, 2, 2, 3][Math.floor(dice(3) * 4)] : [1, 1, 2][Math.floor(dice(3) * 3)], way = dice(4) < 0.5 ? -1 : 1, cos = Math.cos(turn), sin = Math.sin(turn);
      for (i = 0; i < many; i++) {
        var o = i - (many - 1) / 2, L = long * [1, 0.72, 0.5][i], t = thick * [1, 0.85, 0.7][i], sx = way * o * long * 0.42, sy = o * (11 - 3 * far), bow = long * 0.055, side = function (dir) {
          for (var n = 0; n <= 12; n++) { var f = dir > 0 ? n / 12 : 1 - n / 12, lx = sx + (f - 0.5) * L, ly = sy + bow * (0.5 - 4 * f * (1 - f)) + dir * t / 2 * Math.pow(Math.max(0, Math.sin(Math.PI * f)), 0.75), p = [X + lx * cos - ly * sin, Y + lx * sin + ly * cos]; if (dir > 0 && !n) swells.moveTo(p[0], p[1]); else swells.lineTo(p[0], p[1]); }
        };
        side(1); side(-1); swells.closePath();
      }
    });
    return { swells: swells, tint: c, box: [b[0], b[1], w * G, h * G], land: land };
  }
  function pack(a) { return [a.s, r1(a.w), r1(a.g), Math.round(a.z), Math.round(a.m), Math.round(a.t)].concat(a.d ? [a.d] : []); }
  function unpack(t) { var a = { s: t[0], w: t[1], g: t[2], z: t[3], m: t[4], t: t[5] }; if (t[6]) a.d = t[6]; return a; }
  function readSea(text) { var t = text ? JSON.parse(text).sea : undefined; return t === undefined ? Object.assign({}, SEA) : t ? unpack(t) : null; }
  // Is an Inkscape layer one of the waters that compose() draws (it draws the mountains, kind "range", too)? A "water" layer is only if it is a lake; the others are waves.
  function takes(kind, name) { return kind === "river" || kind === "coast" || kind === "water" && /lake/i.test(name); }
  /*
   * Draws all the water over the art already on ctx. view: { k: pixels per SVG unit, x, y: where SVG 0,0 falls }. scratch: a spare canvas.
   * env.old: the Inkscape water, { kind, name, width, path: a Path2D in SVG units }. env.look: river, water and coast, each { color, alpha }, and range, { alpha }. env.ridges(g):
   * paints the Inkscape mountains, in their colour but solid; env.stamps(g): the solid outlines of the stamps. Both with g in pixels. env.onHill(x, y, r): is there a mountain within r
   * of here? env.waves(s): the wavePath of a shoreline. env.ocean: from ocean(), or null; with env.apart its wash is left out, for wash() to draw as a picture of its own. env.onInk(x, y): is this spot on an Inkscape mountain's ink?
   * Each layer wipes its own shape from everything below it, once. Wiping a lower layer beforehand as well would leave a pale hairline along the edge.
   */
  // Asking the browser whether a spot is on a long line is slow, and the ends of the rivers ask it thousands of times for every picture. This rules out the spots nowhere near the
  // line first, by the squares it passes through and those beside them, and keeps the answers for the rest. Both last from one picture to the next (by its path and width).
  var sieves = new Map();
  function touches(s, d, w) {
    var key = w + d, f = sieves.get(key); if (f) return f;
    var line = new Path2D(d), known = new Map(), test = document.createElement("canvas").getContext("2d"); test.lineWidth = w;
    var run = trail(s), far = w + 4, i; for (i = 1; i < run.length; i++) far = Math.max(far, w + 4 + gapOf(run[i - 1], run[i]));
    var size = Math.max(16, far), set = new Set(); function at(x, y) { return x * 1048576 + y; }
    run.forEach(function (q) { var x = Math.floor(q[0] / size), y = Math.floor(q[1] / size); for (var a = -1; a < 2; a++) for (var b = -1; b < 2; b++) set.add(at(x + a, y + b)); });
    f = function (x, y) {
      if (!set.has(at(Math.floor(x / size), Math.floor(y / size)))) return false;
      var k = x + "," + y, hit = known.get(k); if (hit === undefined) { if (known.size > 5000) known.clear(); known.set(k, hit = test.isPointInStroke(line, x, y)); } return hit;
    };
    if (sieves.size > 300) sieves.clear(); sieves.set(key, f); return f;
  }
  function compose(ctx, view, env, shapes, scratch) {
    var shore = shapes.filter(function (s) { return s.k === "shore"; }); shapes = shapes.filter(function (s) { return s.k !== "shore"; });
    var W = ctx.canvas.width, H = ctx.canvas.height, test = document.createElement("canvas").getContext("2d");
    var of = function (kind) { return env.old.filter(function (o) { return o.kind === kind; }); }, mine = shapes.map(function (s) { var d = path(s); return { s: s, path: new Path2D(d), on: touches(s, d, s.k === "river" ? s.w : Math.max(s.w, 4)) }; });
    var coasts = of("coast").concat(mine.filter(function (m) { return m.s.k !== "river"; }).map(function (m) { return { width: m.s.w, path: m.path, name: m.s.k, on: m.on }; }));
    var lakes = of("water").concat(mine.filter(function (m) { return m.s.k === "lake"; }));
    var sea = coasts.filter(function (c) { return !/lake/i.test(c.name); });
    var rivers = of("river").concat(mine.filter(function (m) { return m.s.k === "river"; }).map(function (m) { return { s: m.s, width: m.s.w, path: m.path, on: m.on }; }));
    var ends = { onHill: env.onHill, onInk: env.onInk, onRiver: function (s, x, y) { return rivers.some(function (r) { if (r.s === s) return false; if (r.on) return r.on(x, y); test.lineWidth = r.width; return test.isPointInStroke(r.path, x, y); }); }, onCoast: function (x, y) { return sea.some(function (c) { if (c.on) return c.on(x, y); test.lineWidth = Math.max(c.width, 4); return test.isPointInStroke(c.path, x, y); }); } };
    if (scratch.width !== W || scratch.height !== H) { scratch.width = W; scratch.height = H; }
    var g = scratch.getContext("2d");
    function line(list) { g.lineJoin = "round"; list.forEach(function (o) { g.lineWidth = o.width; g.stroke(o.path); }); }
    function layer(look, paint, front) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H);
      g.setTransform(view.k, 0, 0, view.k, view.x, view.y); if (look.color) g.fillStyle = g.strokeStyle = look.color; paint();
      g.setTransform(1, 0, 0, 1, 0, 0); if (front) { g.globalCompositeOperation = "destination-out"; front(g); g.globalCompositeOperation = "source-over"; }
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "destination-out"; ctx.drawImage(scratch, 0, 0);
      ctx.globalAlpha = look.alpha; ctx.globalCompositeOperation = "source-over"; ctx.drawImage(scratch, 0, 0); ctx.restore();
    }
    if (env.ocean) layer(env.look.water, function () { g.fill(env.ocean.swells); }, env.stamps);
    if (shore.length) layer(env.look.water, function () { shore.forEach(function (s) { g.fill(env.waves(s)); }); }, env.stamps);
    layer(env.look.river, function () { g.lineCap = "round"; line(of("river")); mine.forEach(function (m) { if (m.s.k === "river") drawRiver(g, m.s, ends); }); }, env.stamps);
    layer(env.look.water, function () { lakes.forEach(function (o) { g.fill(o.path); }); }, env.stamps);
    layer(env.look.coast, function () { g.lineCap = "butt"; line(coasts); }, env.stamps);
    layer(env.look.range, function () { g.setTransform(1, 0, 0, 1, 0, 0); env.ridges(g); });
    if (env.ocean && !env.apart) {   // the wash goes underneath it all, so the lines on it lose nothing
      wash(g, view, env.ocean, env.look.water.color);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "destination-over"; ctx.drawImage(scratch, 0, 0); ctx.restore();
    }
  }
  // the ocean's wash of colour by itself, on a canvas of its own
  function wash(g, view, o, color) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, g.canvas.width, g.canvas.height);
    g.setTransform(view.k, 0, 0, view.k, view.x, view.y); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(o.tint, o.box[0], o.box[1], o.box[2], o.box[3]);
    g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(o.box[0], o.box[1], o.box[2], o.box[3]);
    g.globalCompositeOperation = "destination-out"; o.land.forEach(function (d) { g.fill(d); }); g.globalCompositeOperation = "source-over";
  }
  function sorted(list) { return ORDER.reduce(function (o, k) { return o.concat(list.filter(function (s) { return s.k === k; })); }, []); }
  // water.json, one shape to a line: [kind, width, closed, [[x, y], ...]], and for a shoreline its stamp, stretch, smoothing and thickness after that, for a coast the shoreline it carries (pack). "sea" is the Inkscape coast's: absent for SEA, 0 for none
  function read(text) { return text ? JSON.parse(text).water.map(function (t) { var o = { k: t[0], w: t[1], c: !!t[2], p: t[3] }; if (t[0] === "shore") { o.s = t[4]; o.z = t[5]; o.m = t[6]; o.t = t[7]; } if (t[0] === "coast" && t[4]) o.a = unpack(t[4]); return o; }) : []; }
  var api = { ORDER: ORDER, curves: curves, path: path, parts: parts, bounds: bounds, sorted: sorted, read: read, takes: takes, compose: compose, thin: thin, lay: lay, nearest: nearest, meets: meets, join: join, joinTo: joinTo, cut: cut, pattern: pattern, waves: waves, wavePath: wavePath, trail: trail, trace: trace, chain: chain, seaSide: seaSide, autoShores: autoShores, ocean: ocean, wash: wash, REACH: REACH, linked: linked, SEA: SEA, pack: pack, readSea: readSea };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.WaterDraw = api;
})(typeof window !== "undefined" ? window : this);
