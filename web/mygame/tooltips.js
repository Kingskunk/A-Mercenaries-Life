/*
 * TOOLTIPS -- replaces raw browser title="" tooltips everywhere in the game with a single themed card,
 * so hovering any element with a title attribute (in the story, sidebar, or inside any modal <dialog>)
 * matches the game's dark/crimson palette without needing per-panel tooltip wiring.
 *
 * On pointerover / focusin, any native title attribute along the ancestor chain is moved to data-gtip
 * before the browser can show its default tooltip. The single <gtip-box> is mounted inside the active
 * open <dialog> (so it sits in the top layer) or document.body, and positioned with the same UI_ZOOM
 * correction as scrollbars.js.
 */
(function () {
  "use strict";

  var DELAY_MS = 160;
  var box = null;
  var cur = null;
  var timer = 0;

  function zoom() { return window.UI_ZOOM || 1; }

  function ensureBox() {
    if (box) return box;
    box = document.createElement("gtip-box");
    box.className = "gtip";
    box.setAttribute("role", "tooltip");
    box.setAttribute("aria-hidden", "true");
    return box;
  }

  function claimTitle(el) {
    if (!el || el.nodeType !== 1) return "";
    var t = el.getAttribute("title");
    if (t !== null) {
      el.removeAttribute("title");
      if (t.trim()) el.setAttribute("data-gtip", t);
      else el.removeAttribute("data-gtip");
    }
    return el.getAttribute("data-gtip") || "";
  }

  function findTarget(node) {
    var el = node && node.nodeType === 1 ? node : (node && node.parentElement);
    var found = null;
    while (el && el !== document.documentElement) {
      var txt = claimTitle(el);
      if (!found && txt) found = el;
      el = el.parentElement;
    }
    return found;
  }

  function clearTimer() {
    if (timer) { clearTimeout(timer); timer = 0; }
  }

  function hide() {
    clearTimer();
    cur = null;
    if (!box) return;
    box.classList.remove("on");
    box.setAttribute("aria-hidden", "true");
  }

  function place(el) {
    var b = ensureBox();
    var host = (el.closest && el.closest("dialog[open]")) || document.body;
    if (!host) return;
    if (b.parentNode !== host) host.appendChild(b);

    var z = zoom();
    b.style.left = "0px";
    b.style.top = "0px";

    var r = el.getBoundingClientRect();
    var t = b.getBoundingClientRect();
    var gap = 6 * z;
    var padL = 0, padR = window.innerWidth, padT = 0, padB = window.innerHeight;

    if (host !== document.body) {
      var d = host.getBoundingClientRect();
      var cs = window.getComputedStyle(host);
      var bl = parseFloat(cs.borderLeftWidth) || 0;
      var br = parseFloat(cs.borderRightWidth) || 0;
      var bt = parseFloat(cs.borderTopWidth) || 0;
      var bb = parseFloat(cs.borderBottomWidth) || 0;
      padL = d.left + bl * z;
      padR = d.right - br * z;
      padT = d.top + bt * z;
      padB = d.bottom - bb * z;
    }

    var left = r.left + r.width / 2 - t.width / 2;
    var top = r.top - t.height - 8 * z;
    if (top < padT + gap) top = r.bottom + 8 * z;

    left = Math.min(Math.max(padL + gap, left), Math.max(padL + gap, padR - t.width - gap));
    top = Math.min(Math.max(padT + gap, top), Math.max(padT + gap, padB - t.height - gap));

    b.style.left = (left / z) + "px";
    b.style.top = (top / z) + "px";

    var actual = b.getBoundingClientRect();
    if (Math.abs(actual.left - left) > 0.5 || Math.abs(actual.top - top) > 0.5) {
      b.style.left = ((left - (actual.left - left)) / z) + "px";
      b.style.top = ((top - (actual.top - top)) / z) + "px";
    }
  }

  function show(el) {
    clearTimer();
    if (!el || !el.isConnected) { hide(); return; }
    var txt = claimTitle(el);
    if (!txt) { hide(); return; }
    var b = ensureBox();
    b.textContent = txt;
    place(el);
    b.classList.add("on");
    b.setAttribute("aria-hidden", "false");
  }

  document.addEventListener("pointerover", function (ev) {
    if (ev.pointerType === "touch") return;
    var t = findTarget(ev.target);
    if (!t) { hide(); return; }
    if (t === cur && box && box.classList.contains("on")) return;
    var alreadyOn = box && box.classList.contains("on");
    cur = t;
    clearTimer();
    if (alreadyOn) show(t);
    else timer = setTimeout(function () { show(t); }, DELAY_MS);
  }, true);

  document.addEventListener("pointerout", function (ev) {
    if (!cur) return;
    var next = ev.relatedTarget;
    if (next && cur.contains && cur.contains(next)) return;
    if (!findTarget(next)) hide();
  }, true);

  document.addEventListener("focusin", function (ev) {
    var t = findTarget(ev.target);
    if (!t) return;
    try { if (!ev.target.matches(":focus-visible")) return; } catch (e) { return; }
    cur = t;
    show(t);
  }, true);

  document.addEventListener("focusout", function () { hide(); }, true);
  document.addEventListener("pointerdown", function () { hide(); }, true);
  document.addEventListener("scroll", function () { if (cur) hide(); }, true);
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") hide(); }, true);
  window.addEventListener("blur", hide);
  window.addEventListener("resize", hide);
})();
