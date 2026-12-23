/*
 * SCROLLBARS (2026-12-10, the user's call) -- the game draws its own bronze scrollbars, so the gem cursors stay on them (the browser
 * always puts the Windows arrow over its own scrollbars, and a page cannot change that).
 *
 * shell.css hides the browser's scrollbars everywhere. This file finds the boxes that scroll -- the story and the sidebar at once, any
 * other box the moment the pointer goes over it or it scrolls -- and lays a track and thumb over its inside edge, kept in step on every
 * scroll, resize and pointer move, and every quarter second while the page redraws. Drag the thumb to scroll; click the track to move a
 * page. The wheel and keys scroll the box itself, as before. A box that scrolls sideways gets a bar along its bottom.
 *
 * Each bar is a fixed-position element placed beside its box (in the box's parent, so it shares the box's dialog and stacking), and
 * measured in screen pixels: the page may be zoomed to fit the window (index.html, window.UI_ZOOM), and an ancestor may shift fixed
 * elements, so after placing a bar it is measured again and nudged to where it belongs.
 */
(function () {
  "use strict";

  var W = 9;          // bar thickness, CSS pixels
  var MIN_THUMB = 26; // CSS pixels
  var START = ["#main", "#statSidebar"];
  var NO_BAR = "#overworldMap .ow-card";   // boxes that scroll by the wheel and show no bar (the map's side card, the user, 2026-12-23)

  var list = [];      // { el, axis: "y"|"x", bar, thumb }
  var queued = false;
  var drag = null;    // { e, start, from, span }

  function zoom() { return window.UI_ZOOM || 1; }

  function scrolls(el, axis) {
    if (!el || el === document.body || el === document.documentElement || el.nodeType !== 1) return false;
    var cs = getComputedStyle(el), o = axis === "y" ? cs.overflowY : cs.overflowX;
    if (o !== "auto" && o !== "scroll") return false;
    return axis === "y" ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth + 1;
  }

  function find(el, axis) {
    for (var i = 0; i < list.length; i++) if (list[i].el === el && list[i].axis === axis) return list[i];
    return null;
  }

  function add(el, axis) {
    if (find(el, axis)) return;
    var bar = document.createElement("gsb-bar");   // its own tag, so no page rule for div children lands on it
    bar.className = "gsb gsb-" + axis;
    bar.setAttribute("aria-hidden", "true");
    var thumb = document.createElement("gsb-thumb");
    thumb.className = "gsb-thumb";
    bar.appendChild(thumb);
    var e = { el: el, axis: axis, bar: bar, thumb: thumb };
    bar.addEventListener("pointerdown", function (ev) { down(e, ev); });
    // the bar sits beside its box, not in it: pass the wheel on
    bar.addEventListener("wheel", function (ev) { ev.preventDefault(); if (axis === "y") el.scrollBy(0, ev.deltaY); else el.scrollBy(ev.deltaX || ev.deltaY, 0); }, { passive: false });
    ["click", "mousedown", "dblclick"].forEach(function (t) { bar.addEventListener(t, function (ev) { ev.stopPropagation(); ev.preventDefault(); }); });
    list.push(e);
  }

  function consider(el) {
    if (el.matches && el.matches(NO_BAR)) return;
    if (scrolls(el, "y")) add(el, "y");
    if (scrolls(el, "x")) add(el, "x");
  }

  // the boxes under the pointer (a few ancestors up), so a bar is there before the first scroll
  var lastProbe = 0;
  function probe(target) {
    var now = Date.now();
    if (now - lastProbe < 120) return;
    lastProbe = now;
    for (var el = target, n = 0; el && el !== document.body && n < 14; el = el.parentElement, n++) {
      if (el.classList && el.classList.contains("gsb")) return;
      consider(el);
    }
  }

  function place(node, x, y, w, h) {
    // x, y, w, h in screen pixels; fixed positions are CSS pixels, scaled by the zoom
    var z = zoom();
    node.style.width = (w / z) + "px";
    node.style.height = (h / z) + "px";
    node.style.left = (x / z) + "px";
    node.style.top = (y / z) + "px";
    var r = node.getBoundingClientRect();
    if (Math.abs(r.left - x) > 0.5 || Math.abs(r.top - y) > 0.5) {
      node.style.left = ((x - (r.left - x)) / z) + "px";
      node.style.top = ((y - (r.top - y)) / z) + "px";
    }
  }

  function update() {
    queued = false;
    var z = zoom();
    for (var i = list.length - 1; i >= 0; i--) {
      var e = list[i], el = e.el;
      if (!el.isConnected) { if (e.bar.parentNode) e.bar.parentNode.removeChild(e.bar); list.splice(i, 1); continue; }
      var host = el.parentElement;
      if (!host) continue;
      var y = e.axis === "y";
      var size = y ? el.clientHeight : el.clientWidth, full = y ? el.scrollHeight : el.scrollWidth;
      var r = el.getBoundingClientRect();
      var visible = r.width > 0 && r.height > 0 && full > size + 1 && getComputedStyle(el).visibility !== "hidden";
      if (!visible) { e.bar.style.display = "none"; continue; }
      if (e.bar.parentNode !== host) host.appendChild(e.bar);
      e.bar.style.display = "";
      // the padding box's inside edge, in screen pixels
      var left = r.left + el.clientLeft * z, top = r.top + el.clientTop * z;
      var inW = el.clientWidth * z, inH = el.clientHeight * z, t = W * z, pad = 2 * z;
      var bx, by, bw, bh;
      if (y) { bx = left + inW - t - pad; by = top + pad; bw = t; bh = inH - 2 * pad; }
      else { bx = left + pad; by = top + inH - t - pad; bw = inW - 2 * pad; bh = t; }
      place(e.bar, bx, by, bw, bh);
      var track = y ? bh : bw;
      var len = Math.max(MIN_THUMB * z, track * size / full);
      var max = full - size, pos = y ? el.scrollTop : el.scrollLeft;
      var at = max > 0 ? (track - len) * Math.min(1, Math.max(0, pos / max)) : 0;
      e.span = track - len;
      if (y) { e.thumb.style.top = (at / z) + "px"; e.thumb.style.height = (len / z) + "px"; e.thumb.style.left = ""; e.thumb.style.width = ""; }
      else { e.thumb.style.left = (at / z) + "px"; e.thumb.style.width = (len / z) + "px"; e.thumb.style.top = ""; e.thumb.style.height = ""; }
    }
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }

  function setScroll(e, v) {
    if (e.axis === "y") e.el.scrollTo({ top: v, behavior: "instant" });
    else e.el.scrollTo({ left: v, behavior: "instant" });
  }

  function down(e, ev) {
    if (ev.button !== 0) return;
    ev.preventDefault(); ev.stopPropagation();
    var y = e.axis === "y", el = e.el;
    var max = (y ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth);
    if (ev.target === e.thumb) {
      drag = { e: e, start: y ? ev.clientY : ev.clientX, from: y ? el.scrollTop : el.scrollLeft, max: max };
      try { e.bar.setPointerCapture(ev.pointerId); } catch (x) { }
      e.bar.classList.add("gsb-drag");
      document.documentElement.classList.add("gsbDragging");
      return;
    }
    // a click on the track moves a page toward it
    var tr = e.thumb.getBoundingClientRect(), p = y ? ev.clientY : ev.clientX, before = p < (y ? tr.top : tr.left);
    var page = (y ? el.clientHeight : el.clientWidth) * 0.9, cur = y ? el.scrollTop : el.scrollLeft;
    setScroll(e, Math.max(0, Math.min(max, cur + (before ? -page : page))));
  }

  document.addEventListener("pointermove", function (ev) {
    if (drag) {
      var e = drag.e, p = e.axis === "y" ? ev.clientY : ev.clientX;
      var v = drag.from + (e.span > 0 ? (p - drag.start) / e.span * drag.max : 0);
      setScroll(e, Math.max(0, Math.min(drag.max, v)));
      return;
    }
    probe(ev.target);
    schedule();
  }, true);
  function up() {
    if (!drag) return;
    drag.e.bar.classList.remove("gsb-drag");
    document.documentElement.classList.remove("gsbDragging");
    drag = null;
  }
  document.addEventListener("pointerup", up, true);
  document.addEventListener("pointercancel", up, true);

  document.addEventListener("scroll", function (ev) {
    var t = ev.target;
    if (t && t.nodeType === 1) consider(t);
    schedule();
  }, true);
  window.addEventListener("resize", schedule);

  function start() {
    START.forEach(function (s) { var el = document.querySelector(s); if (el) { add(el, "y"); } });
    schedule();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  // the page redraws (a new scene, the sidebar's rebuild, a panel opening): keep the bars in step
  setInterval(function () { START.forEach(function (s) { var el = document.querySelector(s); if (el) add(el, "y"); }); schedule(); }, 250);

  window.GameScrollbars = { refresh: schedule, count: function () { return list.length; } };
})();
