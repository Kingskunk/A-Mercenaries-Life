/*
 * HIDE THE INTERFACE (2026-12-10, the user's call) -- H fades out everything on top of the painted backdrop (#scenery), so the player can
 * look at the picture. H again, Escape, or a click brings it all back. While hidden, every other key is held back, so nothing is chosen
 * or opened unseen. Not during a fight, with a panel or dialog open, on the title screen, or while typing.
 */
(function () {
  "use strict";

  var CLS = "uiHidden";

  function hidden() { return document.documentElement.classList.contains(CLS); }
  function show() { document.documentElement.classList.remove(CLS); }

  function allowed() {
    var b = document.body;
    if (!b || !document.getElementById("scenery")) return false;
    if (b.classList.contains("battleHudOn")) return false;
    if (document.querySelector("dialog[open]")) return false;
    var ts = document.getElementById("titleScreen");
    if (ts && ts.classList.contains("on")) return false;
    return true;
  }

  function typing(t) {
    var tag = t && t.tagName ? t.tagName.toLowerCase() : "";
    if (tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return true;
    return tag === "input" && /^(text|search|number|email|password|)$/.test((t.getAttribute("type") || "").toLowerCase());
  }

  document.addEventListener("keydown", function (ev) {
    if (hidden()) {
      // any key is held back; H and Escape bring the interface back
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (!ev.repeat && (ev.key === "h" || ev.key === "H" || ev.key === "Escape")) show();
      return;
    }
    if ((ev.key !== "h" && ev.key !== "H") || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
    if (typing(ev.target) || !allowed()) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    try { var sel = window.getSelection(); if (sel) sel.removeAllRanges(); } catch (e) { }
    document.documentElement.classList.add(CLS);
  }, true);

  // a click anywhere brings it back, and does nothing else
  function swallow(ev) {
    if (!hidden()) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (ev.type === "click") show();
  }
  ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "dblclick", "contextmenu", "wheel"].forEach(function (t) {
    document.addEventListener(t, swallow, { capture: true, passive: false });
  });

  // a fight starting or a dialog opening from outside (a timer, the game) brings it back too
  setInterval(function () { if (hidden() && !allowed()) show(); }, 500);

  window.HideUI = { hidden: hidden, show: show };
})();
