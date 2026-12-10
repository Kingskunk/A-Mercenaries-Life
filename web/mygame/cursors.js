/*
 * CURSORS (2026-12-10, the user's call) -- the game's own mouse pointers from the ICONS/Cursor pack, embedded by tools/gen_ui_art.js
 * (--art-cur_default, --art-cur_pointer, --art-cur_denied in uiart.css).
 *
 * shell.css sets the plain pointer on the page, which every element inherits. The stylesheets ask for the browser's own cursors in about
 * ninety places (cursor: pointer on a button, not-allowed on a locked choice, default on a label); rather than edit each rule, this swaps
 * them once the sheets have loaded: pointer -> the clickable gem, not-allowed -> the no-entry gem, default -> the plain gem. Each keeps the
 * browser's own cursor as its fallback. Cursors a rule asks for by name for a reason (help, grab, grabbing, progress, text) are left alone.
 */
(function () {
  "use strict";

  var SWAP = {
    "pointer": "var(--art-cur_pointer) 1 1, pointer",
    "not-allowed": "var(--art-cur_denied) 1 1, not-allowed",
    "default": "var(--art-cur_default) 1 1, default"
  };

  function walk(rules) {
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.cssRules && !r.style) { walk(r.cssRules); continue; }   // @media and the like
      if (!r.style) continue;
      var c = r.style.cursor;
      if (c && SWAP[c]) r.style.setProperty("cursor", SWAP[c], r.style.getPropertyPriority("cursor"));
    }
  }

  var done = typeof WeakSet === "function" ? new WeakSet() : null;
  function swapAll() {
    var sheets = document.styleSheets;
    for (var i = 0; i < sheets.length; i++) {
      var s = sheets[i];
      if (done && done.has(s)) continue;
      try { walk(s.cssRules); if (done) done.add(s); } catch (e) { /* a sheet from another origin cannot be read */ }
    }
  }

  swapAll();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", swapAll);
  window.addEventListener("load", swapAll);
})();
