/*
 * UI SOUND (2026-12-10, the user's call) -- a soft tick when the pointer moves onto a choice or a button, and a
 * click sound when one is pressed, so the interface feels tactile. The sounds come from ui-sounds.generated.js
 * (tools/gen_ui_sounds.js, from /Sounds): "hover" and "click".
 *
 * The hover sound plays once per element entered (moving inside the same choice stays quiet), at most once every
 * HOVER_GAP ms. Neither plays while the game's sound is muted (S, ambience.js). Arrow keys on the title screen tick.
 * Browsers hold audio until the first click or key press; the desktop shortcut passes
 * --autoplay-policy=no-user-gesture-required so the title screen ticks from the start.
 */
(function () {
  "use strict";

  var VOLUME = { hover: 0.18, click: 0.25 };
  var HOVER_GAP = 45;
  var TARGETS = [
    "#main .choice label",
    "button",
    "[role=button]",
    "#titleScreen .ts-item"
  ].join(",");

  var ctx = null, out = null, buffers = {}, last = null, lastAt = 0, clickAt = 0;

  function muted() {
    var a = window.Ambience;
    return !!(a && a.config && a.config.mute);
  }

  function load() {
    var src = window.UI_SOUNDS;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!src || !AC) return;
    ctx = new AC();
    out = ctx.destination;
    Object.keys(src).forEach(function (key) {
      fetch(src[key])
        .then(function (r) { return r.arrayBuffer(); })
        .then(function (data) { return new Promise(function (ok, fail) { ctx.decodeAudioData(data, ok, fail); }); })
        .then(function (b) { buffers[key] = b; })
        .catch(function () { });
    });
  }

  function play(key) {
    var b = buffers[key];
    if (!b || muted()) return;
    if (ctx.state === "suspended") ctx.resume();
    var g = ctx.createGain();
    g.gain.value = VOLUME[key] || 0.4;
    g.connect(out);
    var s = ctx.createBufferSource();
    s.buffer = b;
    s.connect(g);
    s.start();
  }

  function targetOf(node) {
    var el = node && node.closest ? node.closest(TARGETS) : null;
    if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return null;
    var radio = el.querySelector && el.querySelector("input[type=radio]");
    if (radio && radio.disabled) return null;
    return el;
  }

  function enter(el) {
    if (!el || el === last) return;
    last = el;
    var now = Date.now();
    if (now - lastAt < HOVER_GAP || now - clickAt < 250) return;   // a press can move focus (title Settings/Back): no tick on top of the click
    lastAt = now;
    play("hover");
  }

  document.addEventListener("mouseover", function (ev) {
    var el = targetOf(ev.target);
    if (el) enter(el);
    else last = null;
  }, true);

  // Title screen arrow keys move focus between its items.
  document.addEventListener("focusin", function (ev) {
    var el = ev.target;
    if (el && el.classList && el.classList.contains("ts-item")) enter(el);
  }, true);

  // A press on a choice or button; also wakes the audio, which browsers start suspended.
  document.addEventListener("pointerdown", function (ev) {
    if (ctx && ctx.state === "suspended") ctx.resume();
    if (ev.button === 0 && targetOf(ev.target)) { clickAt = Date.now(); play("click"); }
  }, true);
  document.addEventListener("keydown", function () { if (ctx && ctx.state === "suspended") ctx.resume(); }, true);

  load();
})();
