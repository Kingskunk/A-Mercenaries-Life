/*
 * POINTER DRAG (2026-12-10, the user's call) -- the Pack and the Spellbook drag with the mouse through the game, not the browser.
 *
 * Both panels are written for the browser's own drag and drop (dragstart / dragover / drop on [draggable] elements). During that kind of
 * drag Windows draws the pointer itself (an arrow, or its own no-entry circle) and a page cannot change it. So for a MOUSE drag this file
 * stops the browser's drag before it starts and runs the gesture itself: it follows the pointer, and sends the panel the same events it
 * already listens to (dragstart on the item, dragover / dragenter / dragleave on whatever is under the pointer, drop, dragend), carrying a
 * stand-in dataTransfer. The panels' rules are untouched: a place takes the item when the panel's dragover handler calls preventDefault,
 * exactly as before. That answer picks the pointer: the Move cursor over a place that takes it, the Impossible cursor anywhere else.
 * A small copy of the item's icon follows the pointer. Escape cancels. Touch and pen are left to the browser.
 */
(function () {
  "use strict";

  var PANELS = "#inventory, #spellBook";
  var START_PX = 5;

  var press = null;   // { src, panel, x, y } between pointerdown and the drag starting
  var drag = null;    // { src, panel, dt, over, ok, ghost } while dragging
  var swallowClick = 0;

  function makeDataTransfer() {
    var store = {};
    return {
      effectAllowed: "all", dropEffect: "none", types: [], files: [],
      setData: function (k, v) { store[k] = String(v); if (this.types.indexOf(k) < 0) this.types.push(k); },
      getData: function (k) { return store[k] || ""; },
      clearData: function () { store = {}; this.types = []; },
      setDragImage: function () { }
    };
  }

  // A synthetic drag event: a plain Event with dataTransfer and the pointer's position attached, so the panels' handlers read it as usual.
  function fire(el, type, x, y, related) {
    if (!el) return false;
    var ev = new Event(type, { bubbles: true, cancelable: true });
    try {
      Object.defineProperty(ev, "dataTransfer", { value: drag.dt });
      Object.defineProperty(ev, "clientX", { value: x });
      Object.defineProperty(ev, "clientY", { value: y });
      Object.defineProperty(ev, "relatedTarget", { value: related || null });
    } catch (e) { }
    el.dispatchEvent(ev);
    return ev.defaultPrevented;
  }

  function zoom() { return window.UI_ZOOM || 1; }

  function makeGhost(src, panel) {
    var g = document.createElement("div");
    g.className = "pdrag-ghost";
    var icon = src.querySelector("img");
    if (icon) g.appendChild(icon.cloneNode(true));
    else g.textContent = (src.textContent || "").trim().slice(0, 24);
    panel.appendChild(g);   // inside the open dialog, so it sits in the same top layer
    return g;
  }
  function moveGhost(x, y) {
    if (!drag || !drag.ghost) return;
    var z = zoom();
    drag.ghost.style.left = (x / z + 14) + "px";
    drag.ghost.style.top = (y / z + 14) + "px";
  }

  function setCursor(ok) {
    var h = document.documentElement;
    h.classList.add("pdrag");
    h.classList.toggle("pdrag-ok", !!ok);
    h.classList.toggle("pdrag-no", !ok);
  }
  function clearCursor() { document.documentElement.classList.remove("pdrag", "pdrag-ok", "pdrag-no"); }

  function start(x, y) {
    var p = press; press = null;
    drag = { src: p.src, panel: p.panel, dt: makeDataTransfer(), over: null, ok: false, ghost: null };
    fire(drag.src, "dragstart", x, y);
    try { var sel = window.getSelection(); if (sel) sel.removeAllRanges(); } catch (e) { }
    drag.ghost = makeGhost(drag.src, drag.panel);
    moveGhost(x, y);
    over(x, y);
  }

  function over(x, y) {
    if (drag.ghost) drag.ghost.style.display = "none";   // so the pointer's own target is found, not the ghost
    var el = document.elementFromPoint(x, y);
    if (drag.ghost) drag.ghost.style.display = "";
    if (el !== drag.over) {
      if (drag.over) fire(drag.over, "dragleave", x, y, el);
      if (el) fire(el, "dragenter", x, y, drag.over);
      drag.over = el;
    }
    drag.ok = el ? fire(el, "dragover", x, y) : false;
    setCursor(drag.ok);
    moveGhost(x, y);
  }

  function finish(x, y, cancelled) {
    var d = drag; drag = null;
    if (!d) return;
    // put the state back for the events below (fire reads drag.dt)
    drag = d;
    if (!cancelled && d.ok && d.over) fire(d.over, "drop", x, y);
    else if (d.over) fire(d.over, "dragleave", x, y, null);
    fire(d.src.isConnected ? d.src : d.panel, "dragend", x, y);
    drag = null;
    if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    clearCursor();
    swallowClick = Date.now();
  }

  document.addEventListener("pointerdown", function (ev) {
    press = null;
    if (ev.pointerType !== "mouse" || ev.button !== 0 || drag) return;
    var src = ev.target && ev.target.closest ? ev.target.closest('[draggable="true"]') : null;
    var panel = src && src.closest(PANELS);
    if (!src || !panel) return;
    press = { src: src, panel: panel, x: ev.clientX, y: ev.clientY };
  }, true);

  document.addEventListener("pointermove", function (ev) {
    if (drag) { over(ev.clientX, ev.clientY); return; }
    if (!press) return;
    if (Math.abs(ev.clientX - press.x) > START_PX || Math.abs(ev.clientY - press.y) > START_PX) start(ev.clientX, ev.clientY);
  }, true);

  document.addEventListener("pointerup", function (ev) {
    press = null;
    if (drag) { ev.preventDefault(); finish(ev.clientX, ev.clientY, false); }
  }, true);
  document.addEventListener("pointercancel", function (ev) { press = null; if (drag) finish(ev.clientX, ev.clientY, true); }, true);
  window.addEventListener("blur", function () { press = null; if (drag) finish(0, 0, true); });

  document.addEventListener("keydown", function (ev) {
    if (drag && ev.key === "Escape") { ev.preventDefault(); ev.stopImmediatePropagation(); finish(0, 0, true); }
  }, true);

  // The browser's own drag would start a few pixels into the same gesture: stop it for the mouse (this file runs the drag instead).
  // A drag this file sends is not "trusted" and passes.
  document.addEventListener("dragstart", function (ev) {
    if (!ev.isTrusted) return;
    var src = ev.target && ev.target.closest ? ev.target.closest('[draggable="true"]') : null;
    if (src && src.closest(PANELS) && (press || drag)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  // The click that ends a drag would land on whatever is under the pointer (selecting, or moving the selected item there): drop it.
  document.addEventListener("click", function (ev) {
    if (swallowClick && Date.now() - swallowClick < 80) { swallowClick = 0; ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);

  window.PointerDrag = { active: function () { return !!drag; } };
})();
