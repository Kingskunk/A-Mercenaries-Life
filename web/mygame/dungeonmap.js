/*
 * DUNGEON MAP (2026-10-02) -- the map of a dungeon the player has explored, drawn as SVG from the game's own state. It decides nothing: ChoiceScript writes
 * dg_seen_<node> (the player stood there WITH LIGHT, so a character in the dark does not update it) and dg_mark_<node> (they chalked it), both kept between runs,
 * and this file draws them. What it shows (option C, agreed with the user):
 *   - a place the player has seen is drawn faint (remembered), a place they chalked is drawn solid with a chalk cross;
 *   - a way between two seen places is a line; a way out of a seen place into one not seen yet is a short dashed stub ending in "?";
 *   - the player's own position is ringed while a run is on (stats.dg_in_run).
 * Nothing about an unexplored place is drawn, not even its name, and the picture only grows as the player explores.
 *
 * The LAYOUT of each dungeon (positions in grid cells, east and south positive, and the list of ways between places) is the one thing the map owns that ChoiceScript also knows: the scene files' exits.
 * It lives in web/mygame/dungeons/<id>.js, and tools/check_dungeon_map.js compares it with the scene, so a changed exit that is not changed there fails that check.
 *
 * THE MAP IN THE PAGE (2026-10-14; UX Pass 1, 2026-12-30): while a run is on and the page offers moves, the same drawing is shown above the page's options and stays open on room pages above non-move
 * actions so the player never loses spatial bearings. Clicking a place steps or auto-walks there; hovering previews the BFS route, step count, time, and unchalked halls; the M modal is also clickable.
 * Hotkeys: C toggles Map / Classic list, X marks with chalk, Arrow keys step N/S/E/W, + / - zoom, 0 fit all, Home centre on player, M open/close expanded map, Escape stops walking.
 */
(function () {
  "use strict";

  var DM = window.DungeonMap = window.DungeonMap || {};

  // The layouts live one per dungeon in web/mygame/dungeons/<id>.js, which add themselves to DM.maps under the value of stats.dg_table. This file never names a dungeon.
  var MAPS = DM.maps = DM.maps || {};

  var CELL = 120;   // SVG units per grid cell
  var lastBounds = null;   // the extent of what svgFor last drew, in SVG units (the in-page map's "All" button fits it)

  function truthy(v) { return v === true || v === "true"; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function statsNow() { return window.stats || {}; }

  // A map may list places with no page yet (unbuilt: [ids]): plotted for the designer, and left out here with every way that touches them.
  DM.built = function (m) {
    if (!m || !m.unbuilt || !m.unbuilt.length) return m;
    var out = {}, nodes = {}, k;
    for (k in m) out[k] = m[k];
    for (k in m.nodes) if (m.unbuilt.indexOf(k) < 0) nodes[k] = m.nodes[k];
    out.nodes = nodes;
    out.edges = m.edges.filter(function (e) { return nodes[e[0]] && nodes[e[1]]; });
    out.unbuilt = [];
    return out;
  };
  var builtMaps = {};
  function mapFor(s) { var k = s.dg_table; if (!MAPS[k]) return null; return builtMaps[k] || (builtMaps[k] = DM.built(MAPS[k])); }
  // An edge may carry a third element, a stat that must be true for the way to exist (a hidden trail revealed by an event): the map neither draws it, nor offers a stub for it, nor walks through it until then.
  // BENDS (2026-12-05, the designer's request): an edge may also end in an object, { bends: [[x, y], ...], smooth: true }, after the flag or in its place. The way is drawn and
  // revealed along the bends (straight legs, or one smooth curve through them when smooth is set), and it is called by the direction of its first leg from each end. So a
  // passage that turns a corner needs no hallway place at the corner. The object may also hold band: N, the width in cells of the strip that way uncovers (backdrop.band otherwise),
  // so a wide hall and a crawlway can differ; bends may then be left out. tools/check_dungeon_map.js and tools/dungeon_plotter.html read the same shape.
  function edgeFlag(e) { return typeof e[2] === "string" ? e[2] : ""; }
  function edgeShape(e) { var last = e[e.length - 1]; return e.length > 2 && last && typeof last === "object" && !Array.isArray(last) ? last : null; }
  function liveEdge(s, e) { var f = edgeFlag(e); return !f || truthy(s[f]); }
  // The points a way passes through, in cells, from e[0] to e[1].
  function wayPoints(m, e) {
    var a = m.nodes[e[0]], b = m.nodes[e[1]], sh = edgeShape(e), pts = [[num(a.x), num(a.y)]];
    ((sh && sh.bends) || []).forEach(function (p) { pts.push([num(p[0]), num(p[1])]); });
    pts.push([num(b.x), num(b.y)]);
    return pts;
  }
  // An SVG path through the points: straight legs, or one smooth curve through every point (Catmull-Rom, drawn as cubic Beziers).
  function wayPath(pts, smooth) {
    var d = "M" + pts[0][0] + " " + pts[0][1], i;
    if (!smooth || pts.length < 3) { for (i = 1; i < pts.length; i++) d += " L" + pts[i][0] + " " + pts[i][1]; return d; }
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + " " + (p1[1] + (p2[1] - p0[1]) / 6) + " " + (p2[0] - (p3[0] - p1[0]) / 6) + " " + (p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + " " + p2[1];
    }
    return d;
  }
  function wayD(m, e) { var sh = edgeShape(e); return wayPath(wayPoints(m, e).map(function (p) { return [p[0] * CELL, p[1] * CELL]; }), !!(sh && sh.smooth)); }
  // Where a way first heads as it leaves the place "from": its nearest bend, or the far place. Its direction word and its stub follow that.
  function wayLead(m, e, from) { var pts = wayPoints(m, e); if (e[1] === from && e[0] !== from) pts.reverse(); return { x: pts[1][0], y: pts[1][1] }; }
  function edgeKey(a, b) { return a < b ? a + "|" + b : b + "|" + a; }
  DM.wayPoints = wayPoints; DM.wayPath = wayPath; DM.wayLead = wayLead; DM.edgeFlag = edgeFlag; DM.edgeShape = edgeShape;
  function marked(s, id) { return truthy(s["dg_mark_" + id]); }
  function seen(s, id) { return truthy(s["dg_seen_" + id]) || marked(s, id); }

  // Has the player mapped anything at all in this dungeon?
  DM.hasAny = function () {
    var s = statsNow(), m = mapFor(s);
    if (!m) return false;
    for (var id in m.nodes) if (seen(s, id)) return true;
    return false;
  };
  // Is the map there to open? Only inside a dungeon run, and once something has been mapped: this is what the rail button and the M key follow. dg_in_run is cleared by every
  // way out of a dungeon (dungeon.txt dg_run_end), so the button goes when the player climbs out, while the map itself stays for the next run.
  DM.available = function () { return truthy(statsNow().dg_in_run) && DM.hasAny(); };

  /* ---------------------------------------------------------------- drawing */

  // A room is a box with its name inside (on plain schematic maps) or a compact pin + translucent pill tucked underneath (on battlemap art, so room art stays visible).
  var measureCtx = null;
  function textWidth(t, font) {
    try {
      if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
      measureCtx.font = font || "600 14px Helvetica, Arial, sans-serif";
      return measureCtx.measureText(t).width;
    } catch (e) { return String(t).length * 8; }
  }
  function roomFit(name, maxW) {
    var words = String(name == null ? "" : name).split(/\s+/).filter(Boolean), lines = [], cur = "", MAXW = maxW || 104, widest = 0;
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (cur && textWidth(t) > MAXW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    lines.forEach(function (l) { widest = Math.max(widest, textWidth(l)); });
    return { lines: lines, w: Math.max(92, Math.ceil(widest) + 24), h: Math.max(40, lines.length * 17 + 14) };
  }
  function pillFit(name) {
    var words = String(name == null ? "" : name).split(/\s+/).filter(Boolean), lines = [], cur = "", MAXW = 132, widest = 0;
    var font = "600 12.5px Helvetica, Arial, sans-serif";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (cur && textWidth(t, font) > MAXW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    lines.forEach(function (l) { widest = Math.max(widest, textWidth(l, font)); });
    return { lines: lines, w: Math.max(54, Math.ceil(widest) + 16), h: lines.length * 15 + 8 };
  }
  // A PICTURE UNDER THE MAP (2026-12-05, the user: the Ashstone Barrow's battle map). A layout may carry
  //   backdrop: { src: "<file in dungeon-art/>", x: <left>, y: <top>, w: <width>, h: <height> }   (grid cells, like node positions)
  // and the picture is drawn under the ways and places. It keeps the map's rule that nothing unexplored is shown: only a soft patch around each place the player has
  // mapped is uncovered (a node's area: [x, y, w, h] or ellipse: [cx, cy, rx, ry] in cells; otherwise a circle of the node's reveal or backdrop.reveal cells),
  // plus a band along each way between two mapped places (backdrop.band cells wide). A place stood on in the dark (blind) uncovers nothing.
  var ART_BASES = ["dungeon-art/", "../../dungeon-art/", "../dungeon-art/"], artBase = null, artProbing = false, artSeq = 0;
  function probeArt(file) {
    if (artBase || artProbing) return;
    artProbing = true;
    var i = 0;
    (function next() {
      if (i >= ART_BASES.length) { artProbing = false; return; }
      var b = ART_BASES[i++], img = new Image();
      img.onload = function () {
        artBase = b; artProbing = false;
        var els = document.querySelectorAll("image.dm-art");
        for (var k = 0; k < els.length; k++) els[k].setAttribute("href", artBase + els[k].getAttribute("data-art"));
      };
      img.onerror = next;
      img.src = b + file;
    })();
  }
  function dayMix(s) {
    var hr = (Number(s.clock_hour) || 0) + (Number(s.clock_minute) || 0) / 60;
    return window.Scenery && window.Scenery.daylight ? window.Scenery.daylight(hr) : (hr >= 6 && hr < 19 ? 1 : 0);
  }
  function backdropSvg(m, s, show, blind, pts) {
    var b = m.backdrop;
    if (!b || !b.src) return "";
    var holes = "", any = false, reveal = (b.reveal || 1.2) * CELL, band = (b.band || 0.7) * CELL;
    Object.keys(show).forEach(function (id) {
      if (id === blind) return;
      var n = m.nodes[id], r = (n.reveal || b.reveal || 1.2) * CELL, x = n.x * CELL, y = n.y * CELL;
      if (n.ellipse) {
        var ex = n.ellipse[0] * CELL, ey = n.ellipse[1] * CELL, rx = n.ellipse[2] * CELL, ry = n.ellipse[3] * CELL;
        holes += '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + rx + '" ry="' + ry + '"/>';
        pts.push([ex - rx, ey - ry], [ex + rx, ey + ry]);
      } else if (n.area) {
        var ax = n.area[0] * CELL, ay = n.area[1] * CELL, aw = n.area[2] * CELL, ah = n.area[3] * CELL;
        holes += '<rect x="' + ax + '" y="' + ay + '" width="' + aw + '" height="' + ah + '"/>';
        pts.push([ax, ay], [ax + aw, ay + ah]);
      } else {
        holes += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
        pts.push([x - r * 0.8, y - r * 0.8], [x + r * 0.8, y + r * 0.8]);
      }
      any = true;
    });
    if (!any) return "";
    m.edges.forEach(function (e) {
      if (!liveEdge(s, e) || !show[e[0]] || !show[e[1]] || e[0] === blind || e[1] === blind) return;
      var sh = edgeShape(e), wb = sh && sh.band ? sh.band * CELL : band;
      holes += '<path d="' + wayD(m, e) + '" fill="none" stroke-linejoin="round" stroke-width="' + wb + '"/>';
    });
    if (typeof document !== "undefined") probeArt(b.src);
    var uid = "dmart" + (++artSeq), x0 = b.x * CELL, y0 = b.y * CELL, w = b.w * CELL, h = b.h * CELL, soft = Math.round((b.soft || 0.15) * CELL);
    var box = ' x="' + (x0 - reveal) + '" y="' + (y0 - reveal) + '" width="' + (w + reveal * 2) + '" height="' + (h + reveal * 2) + '"';
    var base = artBase || ART_BASES[0], artLayer = "";
    if (b.srcNight) {
      var day = dayMix(s);
      artLayer = '<g mask="url(#' + uid + 'm)">' +
        '<image class="dm-art" href="' + base + esc(b.srcNight) + '" data-art="' + esc(b.srcNight) + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none"/>' +
        '<image class="dm-art" href="' + base + esc(b.src) + '" data-art="' + esc(b.src) + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none" opacity="' + day.toFixed(3) + '"/>' +
      '</g>';
    } else {
      artLayer = '<image class="dm-art" href="' + base + esc(b.src) + '" data-art="' + esc(b.src) + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none" mask="url(#' + uid + 'm)"/>';
    }
    return '<defs><filter id="' + uid + 'f" filterUnits="userSpaceOnUse"' + box + '><feGaussianBlur stdDeviation="' + soft + '"/></filter>' +
      '<mask id="' + uid + 'm" maskUnits="userSpaceOnUse"' + box + '><g fill="#fff" stroke="#fff" stroke-linecap="round" filter="url(#' + uid + 'f)">' + holes + "</g></mask></defs>" +
      artLayer;
  }

  function svgFor(s) {
    var m = mapFor(s);
    if (!m) return "";
    var here = truthy(s.dg_in_run) ? s.dg_pos : "";
    var show = {};
    Object.keys(m.nodes).forEach(function (id) { if (seen(s, id)) show[id] = true; });
    // The place the player stands in is always on the map, so there is always something to click. If it was never mapped (the player has no light to see it by), it is drawn as a plain
    // dot with no name and is not recorded: the map still does not learn a place in the dark.
    var blind = "";
    if (here && m.nodes[here] && !show[here]) { show[here] = true; blind = here; }
    var edgesHtml = "", stubsHtml = "", nodesHtml = "", pts = [];
    var hasArt = !!(m.backdrop && m.backdrop.src);

    // Adjacent edges from player's current position get a subtle neighbor accent so 1-step exits read immediately.
    var adj = {};
    if (here) {
      m.edges.forEach(function (e) {
        if (!liveEdge(s, e)) return;
        if (e[0] === here) adj[e[1]] = true;
        else if (e[1] === here) adj[e[0]] = true;
      });
    }

    m.edges.forEach(function (e) {
      if (!liveEdge(s, e)) return;
      var a = m.nodes[e[0]], b = m.nodes[e[1]], sa = !!show[e[0]], sb = !!show[e[1]];
      if (sa && sb) {
        var near = (e[0] === here || e[1] === here) ? " dm-edge-adj" : "";
        var hot = marked(s, e[0]) && marked(s, e[1]) ? " dm-edge-hot" : "";
        edgesHtml += '<path class="dm-edge' + hot + near + '" data-edge="' + esc(edgeKey(e[0], e[1])) + '" d="' + wayD(m, e) + '" fill="none" stroke-linejoin="round"/>';
        wayPoints(m, e).slice(1, -1).forEach(function (p) { pts.push([p[0] * CELL, p[1] * CELL]); });
      } else if (sa || sb) {
        // a way out of a seen place into one the player has not seen: a short dashed stub toward it, ending in a question mark
        var fromId = sa ? e[0] : e[1], toId = sa ? e[1] : e[0];
        var from = sa ? a : b, to = wayLead(m, e, fromId);
        var dx = to.x - from.x, dy = to.y - from.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
        var x1 = from.x * CELL, y1 = from.y * CELL, x2 = x1 + (dx / len) * CELL * 0.46, y2 = y1 + (dy / len) * CELL * 0.46;
        var qx = x1 + (dx / len) * CELL * 0.62, qy = y1 + (dy / len) * CELL * 0.62;
        var nearStub = fromId === here ? " dm-stub-adj" : "";
        stubsHtml += '<g class="dm-stubg' + nearStub + '" data-node="' + esc(toId) + '" data-from="' + esc(fromId) + '" data-edge="' + esc(edgeKey(fromId, toId)) + '">' +
          '<line class="dm-stub" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>' +
          '<circle class="dm-hit" cx="' + qx + '" cy="' + qy + '" r="26"/>' +
          (hasArt ? '<circle class="dm-q-bg" cx="' + qx + '" cy="' + qy + '" r="14"/>' : "") +
          '<text class="dm-q" x="' + qx + '" y="' + (qy + 6) + '" text-anchor="middle">?</text></g>';
        pts.push([qx, qy]);
      }
    });

    Object.keys(show).forEach(function (id) {
      var n = m.nodes[id], kind = id === blind ? "hall" : n.kind, x = n.x * CELL, y = n.y * CELL, hot = marked(s, id);
      var cls = "dm-node dm-" + kind + (hot ? " dm-marked" : " dm-faint") + (here === id ? " dm-here" : "") + (adj[id] ? " dm-adj" : "");
      pts.push([x, y]);
      nodesHtml += '<g class="' + cls + '" data-node="' + esc(id) + '">';
      if (hasArt && kind === "room") {
        // Sleek pin at room center + readable translucent label pill tucked below so room battlemap artwork stays unobstructed
        if (here === id) nodesHtml += '<circle class="dm-ring" cx="' + x + '" cy="' + y + '" r="20"/>';
        nodesHtml += '<circle class="dm-hit" cx="' + x + '" cy="' + y + '" r="26"/>';
        nodesHtml += '<circle class="dm-pin" cx="' + x + '" cy="' + y + '" r="11"/>';
        if (here === id) nodesHtml += '<circle class="dm-pin-core" cx="' + x + '" cy="' + y + '" r="4.5"/>';
        if (n.name) {
          var pf = pillFit(n.name), py = y + 17;
          var tsp = pf.lines.map(function (ln, i) { return '<tspan x="' + x + '" y="' + (py + 14 + i * 15) + '">' + esc(ln) + "</tspan>"; }).join("");
          nodesHtml += '<rect class="dm-pill" x="' + (x - pf.w / 2) + '" y="' + py + '" width="' + pf.w + '" height="' + pf.h + '" rx="5"/>' +
            '<text class="dm-pill-txt" text-anchor="middle">' + tsp + "</text>";
        }
      } else if (kind === "room") {
        var fit = roomFit(n.name);
        if (here === id) nodesHtml += '<circle class="dm-ring" cx="' + x + '" cy="' + y + '" r="' + Math.round(Math.sqrt(fit.w * fit.w + fit.h * fit.h) / 2 + 6) + '"/>';
        var tspans = fit.lines.map(function (ln, i) { return '<tspan x="' + x + '" y="' + (y - (fit.lines.length - 1) * 8.5 + 5 + i * 17) + '">' + esc(ln) + "</tspan>"; }).join("");
        nodesHtml += '<rect x="' + (x - fit.w / 2) + '" y="' + (y - fit.h / 2) + '" width="' + fit.w + '" height="' + fit.h + '" rx="6"/><text text-anchor="middle">' + tspans + "</text>";
      } else if (kind === "exit") {
        if (here === id) nodesHtml += '<circle class="dm-ring" cx="' + x + '" cy="' + y + '" r="24"/>';
        nodesHtml += '<circle class="dm-hit" cx="' + x + '" cy="' + y + '" r="24"/>';
        nodesHtml += '<rect x="' + (x - 13) + '" y="' + (y - 13) + '" width="26" height="26" rx="4"/><path class="dm-ladder" d="M' + (x - 5) + " " + (y - 8) + "V" + (y + 8) + "M" + (x + 5) + " " + (y - 8) + "V" + (y + 8) +
          "M" + (x - 5) + " " + (y - 3.5) + "H" + (x + 5) + "M" + (x - 5) + " " + (y + 3.5) + "H" + (x + 5) + '"/>';
        if (n.name) {
          if (hasArt) {
            var ep = pillFit(n.name), epy = y + 18;
            var etsp = ep.lines.map(function (ln, i) { return '<tspan x="' + x + '" y="' + (epy + 14 + i * 15) + '">' + esc(ln) + "</tspan>"; }).join("");
            nodesHtml += '<rect class="dm-pill dm-pill-exit" x="' + (x - ep.w / 2) + '" y="' + epy + '" width="' + ep.w + '" height="' + ep.h + '" rx="5"/>' +
              '<text class="dm-pill-txt" text-anchor="middle">' + etsp + "</text>";
          } else {
            nodesHtml += '<text class="dm-label" x="' + x + '" y="' + (y + 30) + '" text-anchor="middle">' + esc(n.name) + "</text>";
          }
        }
      } else {
        if (here === id) nodesHtml += '<circle class="dm-ring" cx="' + x + '" cy="' + y + '" r="21"/>';
        nodesHtml += '<circle class="dm-hit" cx="' + x + '" cy="' + y + '" r="22"/>';
        nodesHtml += '<circle cx="' + x + '" cy="' + y + '" r="' + (hasArt ? 10 : 12) + '"/>';
        if (hot) nodesHtml += '<path class="dm-chalk" d="M' + (x - 5.5) + " " + (y - 5.5) + "L" + (x + 5.5) + " " + (y + 5.5) + "M" + (x + 5.5) + " " + (y - 5.5) + "L" + (x - 5.5) + " " + (y + 5.5) + '"/>';
      }
      nodesHtml += "</g>";
    });

    if (!pts.length) return "";
    var art = backdropSvg(m, s, show, blind, pts);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); });
    lastBounds = { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
    var pad = 80, w = Math.max(maxX - minX + pad * 2, CELL * 4), h = Math.max(maxY - minY + pad * 2, CELL * 2.5);
    var vx = (minX + maxX) / 2 - w / 2, vy = (minY + maxY) / 2 - h / 2;
    return '<svg class="dm-svg' + (art ? " dm-on-art" : "") + '" viewBox="' + vx + " " + vy + " " + w + " " + h + '" role="img" aria-label="Map of ' + esc(m.title) + '">' + art + edgesHtml + stubsHtml + nodesHtml + "</svg>";
  }

  function chalkLine(s) {
    var bundles = truthy(s.has_chalk_sticks) ? 1 + num(s.spare_chalk_sticks) : 0;
    var marks = num(s.dg_chalk_left) + 6 * bundles;
    return "Chalk: " + marks + (marks === 1 ? " mark" : " marks");
  }
  function lightInfo(s) {
    if (truthy(s.sees_in_dark)) return { text: "Darkvision", cls: "dp-ok" };
    if (truthy(s.known_light)) return { text: "Light cantrip", cls: "dp-ok" };
    var left = num(s.dg_light_left);
    if (left > 0) {
      var kind = String(s.dg_light_kind || "light");
      kind = kind.charAt(0).toUpperCase() + kind.slice(1);
      return { text: kind + ": " + left + (left === 1 ? " step" : " steps"), cls: left <= 2 ? "dp-warn" : "" };
    }
    var ds = num(s.darksight_minutes_left);
    if (ds > 0) return { text: "Darksight: " + ds + "m", cls: ds <= 30 ? "dp-warn" : "dp-ok" };
    if (truthy(s.dg_lit_here)) return { text: "Lit here", cls: "dp-ok" };
    if (truthy(s.dg_daylit) && !truthy(s.dg_dark)) return { text: "Daylight", cls: "dp-ok" };
    return { text: "Dark", cls: "dp-danger" };
  }
  function tideInfo(m, s) {
    if (!m || !m.tidal || !s.dg_tide) return null;
    var hi = String(s.dg_tide).toLowerCase() === "high";
    return { text: hi ? "High tide" : "Low tide", cls: hi ? "dp-warn" : "" };
  }
  function statusChipsHtml(m, s) {
    var li = lightInfo(s), ti = tideInfo(m, s);
    var out = '<span class="dp-chip ' + li.cls + '" title="Current light source">' + esc(li.text) + "</span>";
    if (ti) out += '<span class="dp-chip ' + ti.cls + '" title="Current channel tide">' + esc(ti.text) + "</span>";
    out += '<span class="dp-chip dp-chalk-left" title="Chalk marks remaining">' + esc(chalkLine(s)) + "</span>";
    return out;
  }

  /* ---------------------------------------------------------------- the window */

  if (typeof document === "undefined") return;
  var dlg;

  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.id = "dungeonMap";
    dlg.setAttribute("aria-label", "Dungeon map");
    dlg.innerHTML =
      '<div class="dm-head"><h2>Map</h2><span class="dm-title"></span><span class="dm-spacer"></span><span class="dm-status"></span>' +
        '<button type="button" class="dm-close" data-act="close" aria-label="Close map">×</button></div>' +
      '<div class="dm-body"></div>' +
      '<div class="dm-foot"><span class="dm-legend">' +
        '<span><i class="dm-k dm-k-faint"></i> Explored</span><span><i class="dm-k dm-k-hot"></i> Chalked</span><span><b class="dm-k-q">?</b> Unexplored</span><span><i class="dm-k dm-k-here"></i> You are here</span>' +
      '</span><span class="dm-spacer"></span><span class="dm-foot-tip">Click any place to travel there</span></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-act]") : null;
      if (t && t.getAttribute("data-act") === "close") { close(); return; }
      var node = ev.target && ev.target.closest ? ev.target.closest("[data-node]") : null;
      if (node && dlg.classList.contains("dm-interactive")) {
        var id = node.getAttribute("data-node"), info = scanPage();
        if (info && id && id !== info.here) { close(); if (walk) stopWalk(); go(id); }
      }
    });
    dlg.addEventListener("pointerover", function (ev) {
      if (!dlg.classList.contains("dm-interactive")) return;
      var node = ev.target && ev.target.closest ? ev.target.closest("[data-node]") : null;
      if (node) previewRouteIn(dlg, node.getAttribute("data-node"));
    });
    dlg.addEventListener("pointerout", function (ev) {
      var node = ev.target && ev.target.closest ? ev.target.closest("[data-node]") : null;
      if (!node) return;
      var rel = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest("[data-node]") : null;
      if (rel !== node) clearPreviewIn(dlg);
    });
    dlg.addEventListener("keydown", function (ev) {
      ev.stopPropagation();
      if (ev.key === "m" || ev.key === "M") { ev.preventDefault(); close(); }
    });
    dlg.addEventListener("mousedown", function (ev) { if (ev.target === dlg) close(); });
  }

  function render() {
    var s = statsNow(), m = mapFor(s), svg = svgFor(s), info = scanPage();
    var canMove = !!info;
    dlg.classList.toggle("dm-interactive", canMove);
    dlg.querySelector(".dm-title").textContent = m ? m.title : "";
    dlg.querySelector(".dm-status").innerHTML = m ? statusChipsHtml(m, s) : "";
    dlg.querySelector(".dm-body").innerHTML = svg || '<div class="dm-empty">You have not mapped anything here yet. A place goes on the map when you reach it with a light to see by.</div>';
    var tip = dlg.querySelector(".dm-foot-tip");
    if (tip) tip.textContent = canMove ? "Click any place to travel there · M or Esc to close" : "M or Esc to close";
    clearPreviewIn(dlg);
  }

  function open() {
    build();
    if (dlg.open) return;
    render();
    if (!dlg.showModal) { window.alert("This browser is too old to show the map."); return; }
    dlg.showModal();
  }
  function close() { if (dlg && dlg.open) dlg.close(); }
  function toggle() { if (dlg && dlg.open) close(); else open(); }
  // Is the page a quiet node: only directions, chalk and ways out on it? dungeonwait.js allows Wait and Rest only there (the user, 2026-10-22), by the same test that folds the map to its "only" mode.
  DM.quiet = function () { var i = scanPage(); return !!(i && !i.interesting); };
  DM.open = open; DM.close = close; DM.toggle = toggle; DM.svgFor = svgFor;   // svgFor is exposed for the tests (tools and browser probes)

  /* ---------------------------------------------------------------- the map in the page (2026-10-14)
   * While a run is on and the page offers moves, the map is drawn above the page's options and is the way to move: a click on a neighbouring place presses that way's own option ("Go north." and
   * so on), and a click on a farther place WALKS there, pressing one step after another along the quickest route through places already mapped. Nothing is written to the game's state: every
   * press is the real option, so the scene runs the step, the light, the roll and the replay lock exactly as it does from the list. The walk stops at once on anything that is not a plain place
   * page (an encounter, a light prompt, a page break, being sent back), on a place whose options include something other than moving, chalking or leaving, and at the destination. The move
   * options are hidden while the map is up (body.dgMapOn); "Classic list" (or C) puts them back, and "Show map" (or C) returns, like the battle HUD. */
  var PANEL_ID = "dungeonPanel";
  var classic = false, actionsTuckedAt = "", panelSig = "", walk = null, walkTimer = 0, queuedScan = false;
  // The word a way is called by, from where it leaves a place (2026-10-15: the places may sit anywhere, not only on a grid). Eight points of the compass by angle: a cardinal word covers 60 degrees centred
  // on its direction (a trail that bends a little still reads as "east"), a diagonal word the 30 degrees between. tools/check_dungeon_map.js uses the same rule and fails a place whose ways share a word.
  function compassWord(dx, dy) {
    var a = Math.atan2(dx, -dy) * 180 / Math.PI;
    if (a < 0) a += 360;
    if (a < 30 || a >= 330) return "north";
    if (a < 60) return "northeast";
    if (a < 120) return "east";
    if (a < 150) return "southeast";
    if (a < 210) return "south";
    if (a < 240) return "southwest";
    if (a < 300) return "west";
    return "northwest";
  }
  function dirWord(a, b) { return compassWord(b.x - a.x, b.y - a.y); }
  DM.compass = compassWord;
  function neighbours(m, id) {
    var out = [];
    var st = statsNow();
    m.edges.forEach(function (e) {
      if (!liveEdge(st, e)) return;
      var o = e[0] === id ? e[1] : (e[1] === id ? e[0] : null);
      if (o && m.nodes[o]) out.push({ to: o, dir: dirWord(m.nodes[id], wayLead(m, e, id)) });
    });
    return out;
  }
  // The quickest way from one place to another through places the player has mapped (the destination itself may be unmapped, one step out of a mapped place). Returns the ids after the start, or null.
  function route(s, m, from, to) {
    if (from === to) return null;
    var prev = {}, queue = [from]; prev[from] = null;
    while (queue.length) {
      var c = queue.shift();
      if (c === to) break;
      neighbours(m, c).forEach(function (n) {
        if (n.to in prev) return;
        if (n.to !== to && !seen(s, n.to)) return;
        prev[n.to] = c; queue.push(n.to);
      });
    }
    if (!(to in prev)) return null;
    var path = [];
    for (var c2 = to; c2 !== from; c2 = prev[c2]) path.unshift(c2);
    return path;
  }

  // During a page change the engine keeps a faded copy of the old page beside the new one (clearScreen in ui.js: duplicate ids, and it stays up for as long as the transition takes), so every
  // lookup here is scoped to #container1, which holds the live page.
  function liveForm() {
    var f = document.querySelector("#container1 form");
    if (f) return f;
    var forms = (document.getElementById("main") || document).querySelectorAll("form");
    return forms.length ? forms[forms.length - 1] : null;
  }
  function panelEl() { return document.querySelector("#container1 #" + PANEL_ID) || document.getElementById(PANEL_ID); }

  // The page's options sorted into moves (a "Go <direction>" to a neighbouring place on the map) and the rest. null unless this is a dungeon place page with at least one move.
  function scanPage() {
    var s = statsNow(), m = mapFor(s);
    if (!truthy(s.dg_in_run) || !m || !m.nodes[s.dg_pos]) return null;
    var form = liveForm();
    if (!form) return null;
    var labels = form.querySelectorAll(".choice label");
    var here = s.dg_pos, nb = {}, moves = {}, dirs = {}, count = 0, chalk = null, scrub = null, patrol = null, leaves = [], actions = [];
    neighbours(m, here).forEach(function (n) { if (n.dir) nb[n.dir] = n.to; });
    for (var i = 0; i < labels.length; i++) {
      var radio = labels[i].querySelector("input[type=radio]");
      if (!radio || radio.disabled) continue;
      var text = (labels[i].textContent || "").replace(/\s+/g, " ").trim();
      var w = /^Go\b/.test(text) ? /\b(north(?:east|west)?|south(?:east|west)?|east|west)\b/i.exec(text) : null;
      var box = labels[i].closest ? (labels[i].closest(".choice > div") || labels[i]) : labels[i];
      if (w && nb[w[1].toLowerCase()]) {
        var dir = w[1].toLowerCase(), toId = nb[dir];
        moves[toId] = { radio: radio, box: box, dir: dir };
        dirs[dir] = toId;
        count++;
      }
      else if (/^Mark this/.test(text)) chalk = { radio: radio, text: text };
      else if (/^Scrub the chalk/.test(text)) scrub = { radio: radio, text: text };
      else if (/^Patrol\b/.test(text)) patrol = { radio: radio, text: text };
      else if (text.charAt(0) === "\u23F3") { /* the hidden wait option (dungeonwait.js): not something to do */ }
      else if (/^Go (up|down|back out)\b/.test(text) || text.charCodeAt(0) === 0x26FA) leaves.push({ radio: radio, text: text });   // a way out, or making camp (u+26FA, a dungeon safe room: 2026-12-08): a panel button, and the page stays quiet
      else actions.push({ radio: radio, text: text, muted: /^\(.*\)$/.test(text) });
    }
    return count ? { s: s, m: m, here: here, moves: moves, dirs: dirs, interesting: actions.length > 0, chalk: chalk, scrub: scrub, patrol: patrol, leaves: leaves, actions: actions } : null;
  }

  function press(radio) {
    if (!radio || !radio.form || !document.documentElement.contains(radio)) return false;
    radio.checked = true;
    if (typeof radio.form.onsubmit === "function") radio.form.onsubmit();
    return true;
  }

  // Three ways to show a page. "only": nothing to do here but move, chalk or leave, so the map is the whole page and the option list (and its Next button) is put away.
  // "list": the place also has room actions (search, climb, forage, fight); the map stays open above those actions so the player keeps their bearings without re-opening it on every room.
  // "classic": the player toggled Classic list (button or C key), collapsing the map to a slim bar until toggled back.
  function modeOf(info) {
    if (classic) return "classic";
    return info.interesting ? "list" : "only";
  }

  function defaultHint(info) {
    if (walk) return "Walking… press Esc or click Stop to halt.";
    var base = "Click a place or ? to travel. Arrows step · C list · M expand";
    if (info && info.actions && info.actions.length) base += " · E actions · 1-" + Math.min(9, info.actions.length) + " pick";
    if (info && info.chalk) base += " · X chalk";
    else if (info && info.scrub) base += " · X scrub chalk";
    if (info && info.patrol) base += " · P patrol";
    return base + ".";
  }

  function clearPreviewIn(root) {
    if (!root) return;
    var els = root.querySelectorAll(".dm-route-hi, .dm-node-hi, .dm-stub-hi");
    for (var i = 0; i < els.length; i++) els[i].classList.remove("dm-route-hi", "dm-node-hi", "dm-stub-hi");
  }

  function previewRouteIn(root, targetId) {
    if (!root || !targetId || walk) return;
    clearPreviewIn(root);
    var info = scanPage();
    if (!info || targetId === info.here) return;
    var path = route(info.s, info.m, info.here, targetId);
    if (!path || !path.length) return;
    var full = [info.here].concat(path);
    for (var i = 0; i < full.length - 1; i++) {
      var k = edgeKey(full[i], full[i + 1]);
      var edge = root.querySelector('.dm-edge[data-edge="' + k + '"]');
      if (edge) edge.classList.add("dm-route-hi");
      var stub = root.querySelector('.dm-stubg[data-edge="' + k + '"]');
      if (stub) stub.classList.add("dm-stub-hi");
    }
    var nd = root.querySelector('[data-node="' + targetId + '"]');
    if (nd) nd.classList.add("dm-node-hi");
  }

  function actionsOverlayHtml(info) {
    if (!info || !info.actions || !info.actions.length || walk) return "";
    var tucked = actionsTuckedAt === info.here;
    var n = info.actions.length;
    if (tucked) {
      return '<div class="dp-actions dp-actions-tucked">' +
        '<button type="button" class="dp-act-tab" data-act="toggle-actions" title="Show room actions (E)">' +
          'Actions (' + n + ') <kbd>E</kbd> <span aria-hidden="true">&#x25B4;</span>' +
        '</button></div>';
    }
    var rows = info.actions.map(function (a, i) {
      var keyBadge = i < 9 ? '<kbd class="dp-act-k">' + (i + 1) + '</kbd>' : '';
      return '<button type="button" class="dp-act-item' + (a.muted ? ' dp-act-muted' : '') + '" data-act="action" data-i="' + i + '">' +
        keyBadge + '<span class="dp-act-txt">' + esc(a.text) + '</span></button>';
    }).join("");
    return '<div class="dp-actions">' +
      '<div class="dp-act-head">' +
        '<span class="dp-act-title">Here (' + n + ')</span>' +
        '<button type="button" class="dp-act-hide" data-act="toggle-actions" title="Tuck actions away (E)">Tuck <kbd>E</kbd> <span aria-hidden="true">&#x25BE;</span></button>' +
      '</div>' +
      '<div class="dp-act-list">' + rows + '</div>' +
    '</div>';
  }

  function panelHtml(info) {
    var s = info.s, mode = modeOf(info);
    if (mode === "classic") {
      return '<div class="dp-head"><span class="dp-title">' + esc(info.m.title) + '</span>' +
        '<span class="dp-spacer"></span>' + statusChipsHtml(info.m, s) +
        '<button type="button" class="dp-btn" data-act="map" title="Show interactive map (C)">Show map <kbd>C</kbd></button></div>';
    }
    var head = '<div class="dp-head"><span class="dp-title">' + esc(info.m.title) + '</span>' +
      '<span class="dp-spacer"></span>' + statusChipsHtml(info.m, s) +
      (info.chalk && !walk ? '<button type="button" class="dp-btn" data-act="chalk" title="Mark this junction with chalk (X)">Mark chalk <kbd>X</kbd></button>' : "") +
      (info.scrub && !walk ? '<button type="button" class="dp-btn" data-act="scrub" title="Scrub the chalk mark off (X)">Scrub chalk <kbd>X</kbd></button>' : "") +
      (info.patrol && !walk ? '<button type="button" class="dp-btn" data-act="patrol" title="Patrol for wandering encounters (P)">Patrol <kbd>P</kbd></button>' : "") +
      (!walk ? info.leaves.map(function (l, i) { return '<button type="button" class="dp-btn dp-leave" data-act="leave" data-i="' + i + '">' + esc(l.text) + "</button>"; }).join("") : "") +
      (walk ? '<button type="button" class="dp-btn dp-stop" data-act="stop" title="Stop walking (Esc)">Stop walking</button>' : "") +
      '<button type="button" class="dp-btn" data-act="classic" title="Switch to classic choice list (C)">Classic list <kbd>C</kbd></button></div>';
    var ctl = '<div class="dp-ctl">' +
      '<button type="button" data-act="zoomin" title="Zoom in (+)" aria-label="Zoom in">+</button>' +
      '<button type="button" data-act="zoomout" title="Zoom out (-)" aria-label="Zoom out">&minus;</button>' +
      '<button type="button" data-act="me" title="Centre on you (Home)" aria-label="Centre on you">Me</button>' +
      '<button type="button" data-act="all" title="Show everything mapped (0)" aria-label="Show everything mapped">All</button>' +
      '<button type="button" data-act="expand" title="Open larger interactive map (M)" aria-label="Open larger map">&#x2922;</button>' +
    '</div>';
    return head + '<div class="dp-mapbox">' + svgFor(s) + ctl + actionsOverlayHtml(info) + '</div><div class="dp-hint">' + esc(defaultHint(info)) + "</div>";
  }

  function panelSignature(info) {
    var s = info.s, bits = [];
    Object.keys(info.m.nodes).forEach(function (id) { bits.push(marked(s, id) ? 2 : (seen(s, id) ? 1 : 0)); });
    var daySig = (info.m.backdrop && info.m.backdrop.srcNight) ? dayMix(s).toFixed(2) : "";
    var li = lightInfo(s), ti = tideInfo(info.m, s);
    var actSig = info.actions.map(function (a) { return a.text; }).join("|");
    var tucked = actionsTuckedAt === info.here ? 1 : 0;
    return [info.here, bits.join(""), modeOf(info), walk ? walk.path.join(">") : "", info.chalk ? 1 : 0, info.scrub ? 1 : 0, info.patrol ? 1 : 0, info.leaves.length, actSig, tucked, chalkLine(s), li.text, ti ? ti.text : "", daySig].join("#");
  }

  function removePanel() {
    var el = panelEl();
    if (el && el.parentNode) el.parentNode.removeChild(el);
    document.body.classList.remove("dgMapOn");
    document.body.classList.remove("dgMapOnly");
    panelSig = "";
  }

  function scroller(el) {
    for (var e = el.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var oy = window.getComputedStyle(e).overflowY;
      if ((oy === "auto" || oy === "scroll") && e.scrollHeight > e.clientHeight + 2) return e;
    }
    return null;
  }
  // Once per new quiet corridor page, so the whole map is in view; on action rooms ("list"), leave scroll at the top so prose + map + choices read naturally.
  function bringIntoView(el) {
    setTimeout(function () {
      if (!document.documentElement.contains(el)) return;
      var sc = scroller(el), r = el.getBoundingClientRect();
      var top = sc ? sc.getBoundingClientRect().top : 0, bottom = sc ? sc.getBoundingClientRect().bottom : (window.innerHeight || document.documentElement.clientHeight);
      if (r.top >= top && r.bottom <= bottom) return;
      if (sc) sc.scrollTop = Math.max(0, sc.scrollTop + (r.top - top) - 12);
      else window.scrollTo(0, Math.max(0, (window.pageYOffset || document.documentElement.scrollTop || 0) + r.top - 12));
    }, 250);
  }

  function scan() {
    var info = scanPage();
    var el = panelEl();
    if (!info) {
      // not a place page (or the page is still being built): put the panel away, but a walk in progress is judged by walkTick, not here
      if (el || document.body.classList.contains("dgMapOn")) removePanel();
      if (!truthy(statsNow().dg_in_run)) view = null;
      return;
    }
    var sig = panelSignature(info);
    if (el && sig === panelSig) return;
    var fresh = !el;
    if (!el) {
      var f = liveForm();
      if (!f || !f.parentNode) return;
      el = document.createElement("div");
      el.id = PANEL_ID;
      f.parentNode.insertBefore(el, f);
    }
    el.innerHTML = panelHtml(info);
    panelSig = sig;
    var mode = modeOf(info);
    if (mode !== "classic") { followPlayer(info); applyView(); }
    Object.keys(info.moves).forEach(function (id) { if (info.moves[id].box.classList) info.moves[id].box.classList.add("dgMove"); });
    document.body.classList.toggle("dgMapOn", mode !== "classic");
    // All room actions are now mirrored in the floating overlay inside .dp-mapbox, so hide the native form & Next button whenever the map is active.
    document.body.classList.toggle("dgMapOnly", mode !== "classic");
    if (fresh && mode === "only") bringIntoView(el);
  }
  function queueScan() {
    if (queuedScan) return;
    queuedScan = true;
    var run = function () { queuedScan = false; scan(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run); else setTimeout(run, 16);
  }


  /* ------------------------------ the view: pan and zoom (the same feel as the overworld map)
   * The panel is a fixed-size window onto the drawing, not a fit of all of it, so the map keeps its size as more is explored. It opens on the player at a comfortable zoom and follows them
   * when they walk toward its edge; drag pans, the wheel and + / - zoom, "Me" centres on the player and "All" shows everything mapped. */
  var MIN_W = 260;
  var view = null, viewTable = "";

  // How wide a stretch of the map the window opens on: about 0.9 screen pixels to an SVG unit, so a wide window shows more of the map at the same size of place and name, between 7 and 14 cells.
  function defaultW() {
    var bx = boxSize(), w = bx ? bx.w / 0.9 : 800;
    return Math.max(CELL * 6, Math.min(CELL * 12, w));
  }
  function nodeXY(m, id) { var n = m.nodes[id]; return n ? { x: n.x * CELL, y: n.y * CELL } : null; }
  function boxSize() {
    var el = panelEl(), sv = el && el.querySelector(".dp-mapbox svg");
    return sv ? { el: sv, w: sv.clientWidth || 600, h: sv.clientHeight || 360 } : null;
  }
  function applyView() {
    var bx = boxSize();
    if (!bx || !view) return;
    var h = view.w * (bx.h / bx.w);
    bx.el.setAttribute("viewBox", (view.cx - view.w / 2) + " " + (view.cy - h / 2) + " " + view.w + " " + h);
  }
  function fitView() {
    var b = lastBounds, bx = boxSize();
    if (!b) return;
    var aspect = bx ? bx.h / bx.w : 0.6;
    view = { cx: (b.minX + b.maxX) / 2, cy: (b.minY + b.maxY) / 2, w: Math.max(b.maxX - b.minX + 200, (b.maxY - b.minY + 200) / aspect, CELL * 3) };
  }
  function zoomAt(factor, px, py) {
    var bx = boxSize();
    if (!bx || !view) return;
    var b = lastBounds, maxW = b ? Math.max((b.maxX - b.minX) * 1.6 + 300, 1000) : 1600;
    var nw = Math.min(maxW, Math.max(MIN_W, view.w * factor)), h = view.w * (bx.h / bx.w);
    var wx = view.cx - view.w / 2 + px * view.w, wy = view.cy - h / 2 + py * h, nh = nw * (bx.h / bx.w);
    view = { cx: wx - px * nw + nw / 2, cy: wy - py * nh + nh / 2, w: nw };
    applyView();
  }
  // Open on the player, and re-centre only when they get near the edge of what is shown (so a pan the player made is not undone by every step).
  function followPlayer(info) {
    var xy = nodeXY(info.m, info.here);
    if (!xy) return;
    if (!view || viewTable !== info.s.dg_table) { view = { cx: xy.x, cy: xy.y, w: defaultW() }; viewTable = info.s.dg_table; return; }
    var bx = boxSize(), h = view.w * ((bx ? bx.h : 360) / (bx ? bx.w : 600)), margin = 70;
    if (xy.x < view.cx - view.w / 2 + margin || xy.x > view.cx + view.w / 2 - margin || xy.y < view.cy - h / 2 + margin || xy.y > view.cy + h / 2 - margin) { view.cx = xy.x; view.cy = xy.y; }
  }

  // Drag to pan. Pointer capture starts only once the pointer has moved a few pixels, so a plain click still reaches the place it landed on.
  var drag = null, dragMoved = false;
  document.addEventListener("pointerdown", function (ev) {
    var bx = boxSize();
    if (!bx || !view || !bx.el.contains(ev.target) || (ev.pointerType === "mouse" && ev.button !== 0)) return;
    drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, cx: view.cx, cy: view.cy, moved: false };
    dragMoved = false;
  });
  document.addEventListener("pointermove", function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var bx = boxSize();
    if (!bx || !view) return;
    var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    if (!drag.moved) { drag.moved = true; dragMoved = true; try { bx.el.setPointerCapture(ev.pointerId); } catch (e) { /* not capturable: the drag still works */ } bx.el.classList.add("dragging"); }
    var k = view.w / bx.w;
    view.cx = drag.cx - dx * k; view.cy = drag.cy - dy * k;
    applyView();
  });
  function endDrag(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var bx = boxSize();
    drag = null;
    if (bx) { bx.el.classList.remove("dragging"); try { bx.el.releasePointerCapture(ev.pointerId); } catch (e) { /* already released */ } }
  }
  document.addEventListener("pointerup", endDrag);
  document.addEventListener("pointercancel", endDrag);
  document.addEventListener("wheel", function (ev) {
    var bx = boxSize();
    if (!bx || !view || !bx.el.contains(ev.target)) return;
    ev.preventDefault();
    var r = bx.el.getBoundingClientRect();
    zoomAt(ev.deltaY > 0 ? 1.18 : 1 / 1.18, (ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
  }, { passive: false });

  // Hover route preview inside the in-page panel
  document.addEventListener("pointerover", function (ev) {
    var panel = panelEl();
    if (!panel || !panel.contains(ev.target)) return;
    var node = ev.target && ev.target.closest ? ev.target.closest("[data-node]") : null;
    if (node) previewRouteIn(panel, node.getAttribute("data-node"));
  });
  document.addEventListener("pointerout", function (ev) {
    var panel = panelEl();
    if (!panel || !panel.contains(ev.target)) return;
    var node = ev.target && ev.target.closest ? ev.target.closest("[data-node]") : null;
    if (!node) return;
    var rel = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest("[data-node]") : null;
    if (rel !== node) clearPreviewIn(panel);
  });

  /* ------------------------------ walking */
  var lastStop = "";   // why the last walk ended (kept for testing)
  function stopWalk(why) {
    lastStop = why || "stopped";
    walk = null;
    if (walkTimer) { clearInterval(walkTimer); walkTimer = 0; }
    panelSig = "";   // redraw without the walking banner
    queueScan();
  }
  function pressStep() {
    var info = scanPage();
    if (!info || !walk) return stopWalk("no place page to press from");
    var mv = info.moves[walk.path[0]];
    if (!mv) return stopWalk("no option for the next step");
    walk.form = mv.radio.form;
    walk.pressedAt = Date.now();
    walk.hold = 0;
    press(mv.radio);
  }
  function walkTick() {
    if (!walk) return;
    var now = Date.now();
    if (walk.hold) { if (now >= walk.hold) { walk.hold = 0; pressStep(); } return; }
    if (now - walk.pressedAt > 4000) return stopWalk("nothing came back");                         // nothing came back
    if (walk.form && document.documentElement.contains(walk.form)) return;       // the old page is still up
    var info = scanPage();
    if (!info) {
      // a page with a break or a choice that is not a place (an encounter, a light prompt): the walk ends here. Otherwise the new page is still being built.
      if (document.querySelector("#container1 button.next") || document.querySelector("#container1 form .choice label")) stopWalk("a page that is not a place");
      return;
    }
    if (info.here !== walk.path[0]) return stopWalk("not where the route said (" + info.here + ")");                           // sent back, or somewhere else
    walk.path.shift();
    // the light failed or the day ended on this step (dungeon.txt dg_step sets these): stop, so the page that says so is read
    if (truthy(info.s.dg_fell_dark) || truthy(info.s.dg_light_out_now)) return stopWalk("the light failed");
    if (!walk.path.length) return stopWalk("arrived");
    // Intermediate nodes along a BFS route are already visited/seen by the player, so keep walking right through rooms like the Watchtower unless an encounter, dark prompt, or blocked exit stops us.
    walk.hold = now + 220;
    panelSig = ""; queueScan();
  }
  function startWalk(path) {
    if (walkTimer) clearInterval(walkTimer);
    walk = { path: path.slice(), form: null, pressedAt: Date.now(), hold: 0 };
    walkTimer = setInterval(walkTick, 90);
    pressStep();
  }

  function go(id) {
    var info = scanPage();
    if (!info || id === info.here) return;
    var path = route(info.s, info.m, info.here, id);
    if (!path) return;
    if (path.length === 1) { if (walk) stopWalk(); var mv = info.moves[path[0]]; if (mv) press(mv.radio); return; }
    startWalk(path);
  }

  function stepCardinal(info, key) {
    var pref = key === "ArrowUp" ? ["north", "northeast", "northwest"] :
               key === "ArrowDown" ? ["south", "southeast", "southwest"] :
               key === "ArrowRight" ? ["east", "northeast", "southeast"] :
               ["west", "northwest", "southwest"];
    if (info.dirs[pref[0]]) return info.dirs[pref[0]];
    var diag = [];
    if (info.dirs[pref[1]]) diag.push(info.dirs[pref[1]]);
    if (info.dirs[pref[2]]) diag.push(info.dirs[pref[2]]);
    return diag.length === 1 ? diag[0] : null;
  }

  function toggleClassic() {
    classic = !classic;
    if (classic && walk) stopWalk();
    else { panelSig = ""; queueScan(); }
  }

  document.addEventListener("click", function (ev) {
    var panel = panelEl();
    if (!panel || !panel.contains(ev.target)) return;
    var act = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (act) {
      var a = act.getAttribute("data-act");
      if (a === "classic") { classic = true; if (walk) stopWalk(); else { panelSig = ""; queueScan(); } }
      else if (a === "map") { classic = false; panelSig = ""; queueScan(); }
      else if (a === "expand") open();
      else if (a === "toggle-actions") {
        var ti = scanPage();
        if (ti) { actionsTuckedAt = (actionsTuckedAt === ti.here) ? "" : ti.here; panelSig = ""; queueScan(); }
      }
      else if (a === "action") {
        var ai = scanPage(), ao = ai && ai.actions[Number(act.getAttribute("data-i"))];
        if (ao) press(ao.radio);
      }
      else if (a === "leave") { var li = scanPage(), lo = li && li.leaves[Number(act.getAttribute("data-i"))]; if (lo) press(lo.radio); }
      else if (a === "stop") stopWalk();
      else if (a === "zoomin") zoomAt(1 / 1.4, 0.5, 0.5);
      else if (a === "zoomout") zoomAt(1.4, 0.5, 0.5);
      else if (a === "me") { var mi = scanPage(), mxy = mi && nodeXY(mi.m, mi.here); if (mxy && view) { view = { cx: mxy.x, cy: mxy.y, w: defaultW() }; applyView(); } }
      else if (a === "all") { fitView(); applyView(); }
      else if (a === "chalk") { var info = scanPage(); if (info && info.chalk) press(info.chalk.radio); }
      else if (a === "scrub") { var si = scanPage(); if (si && si.scrub) press(si.scrub.radio); }
      else if (a === "patrol") { var pi = scanPage(); if (pi && pi.patrol) press(pi.patrol.radio); }
      return;
    }
    var node = ev.target.closest ? ev.target.closest("[data-node]") : null;
    if (dragMoved) { dragMoved = false; return; }
    if (node) { if (walk) stopWalk(); go(node.getAttribute("data-node")); }
  });
  document.addEventListener("keydown", function (ev) { if (walk && ev.key === "Escape") stopWalk(); });
  if (window.MutationObserver) new MutationObserver(queueScan).observe(document.documentElement, { childList: true, subtree: true });
  DM.panel = { lastStop: function () { return lastStop; }, walking: function () { return walk ? { path: walk.path.slice(), age: Date.now() - walk.pressedAt, hold: walk.hold } : null; }, scan: scan, route: function (from, to) { var s = statsNow(), m = mapFor(s); return m ? route(s, m, from, to) : null; } };

  function isTextTarget(t) {
    if (!t || !t.tagName) return false;
    var tag = t.tagName.toLowerCase();
    return tag === "textarea" || tag === "select" || t.isContentEditable || (tag === "input" && /^(text|search|number|email|password|url|tel)$/i.test(t.type || "text"));
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (dlg && dlg.open) return;
    if (isTextTarget(ev.target)) return;
    if (document.querySelector("dialog[open]")) return;
    var s = statsNow();
    if ((ev.key === "m" || ev.key === "M") && DM.available()) { ev.preventDefault(); open(); return; }
    if (truthy(s.combat_engaged)) return;
    var info = scanPage();
    if (!info) return;
    var mode = modeOf(info);
    if ((ev.key === "c" || ev.key === "C") && !ev.repeat) { ev.preventDefault(); toggleClassic(); return; }
    if (mode === "classic") return;
    if ((ev.key === "e" || ev.key === "E") && !ev.repeat && !walk && info.actions.length) {
      ev.preventDefault();
      actionsTuckedAt = (actionsTuckedAt === info.here) ? "" : info.here;
      panelSig = "";
      queueScan();
      return;
    }
    if (/^[1-9]$/.test(ev.key) && !ev.repeat && !walk && info.actions.length && actionsTuckedAt !== info.here) {
      var actObj = info.actions[Number(ev.key) - 1];
      if (actObj) { ev.preventDefault(); press(actObj.radio); return; }
    }
    if ((ev.key === "x" || ev.key === "X") && !ev.repeat && !walk) {
      if (info.chalk) { ev.preventDefault(); press(info.chalk.radio); return; }
      if (info.scrub) { ev.preventDefault(); press(info.scrub.radio); return; }
    }
    if ((ev.key === "p" || ev.key === "P") && !ev.repeat && !walk && info.patrol) { ev.preventDefault(); press(info.patrol.radio); return; }
    if ((ev.key === "+" || ev.key === "=") && !ev.repeat) { ev.preventDefault(); zoomAt(1 / 1.4, 0.5, 0.5); return; }
    if ((ev.key === "-" || ev.key === "_") && !ev.repeat) { ev.preventDefault(); zoomAt(1.4, 0.5, 0.5); return; }
    if (ev.key === "0" && !ev.repeat) { ev.preventDefault(); fitView(); applyView(); return; }
    if (ev.key === "Home" && !ev.repeat) {
      var mxy = nodeXY(info.m, info.here);
      if (mxy && view) { ev.preventDefault(); view = { cx: mxy.x, cy: mxy.y, w: defaultW() }; applyView(); }
      return;
    }
    if (!ev.repeat && !walk && (ev.key === "ArrowUp" || ev.key === "ArrowDown" || ev.key === "ArrowLeft" || ev.key === "ArrowRight")) {
      var target = stepCardinal(info, ev.key);
      if (target) { ev.preventDefault(); go(target); }
    }
  });
})();
