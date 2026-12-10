/*
 * UI SOUND (2026-12-10, the user's call) -- a soft tick when the pointer moves onto a choice or a button, so the
 * interface feels tactile. The sound comes from ui-sounds.generated.js (tools/gen_ui_sounds.js, from /Sounds).
 *
 * It plays once per element entered (moving inside the same choice stays quiet), at most once every MIN_GAP ms,
 * and never while the game's sound is muted (S, ambience.js). Arrow keys on the title screen tick too.
 * Browsers hold audio until the first click or key press; the desktop shortcut passes
 * --autoplay-policy=no-user-gesture-required so the title screen ticks from the start.
 */
(function () {
  "use strict";

  var VOLUME = 0.35;
  var MIN_GAP = 45;
  var TARGETS = [
    "#main .choice label",
    "button",
    "[role=button]",
    "#titleScreen .ts-item"
  ].join(",");

  var ctx = null, buffer = null, gain = null, loading = false, last = null, lastAt = 0;

  function muted() {
    var a = window.Ambience;
    return !!(a && a.config && a.config.mute);
  }

  function load() {
    if (loading || !window.UI_SOUNDS || !window.UI_SOUNDS.hover) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    loading = true;
    ctx = new AC();
    gain = ctx.createGain();
    gain.gain.value = VOLUME;
    gain.connect(ctx.destination);
    fetch(window.UI_SOUNDS.hover)
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (data) { return new Promise(function (ok, fail) { ctx.decodeAudioData(data, ok, fail); }); })
      .then(function (b) { buffer = b; })
      .catch(function () { buffer = null; });
  }

  function tick() {
    if (!buffer || muted()) return;
    var now = Date.now();
    if (now - lastAt < MIN_GAP) return;
    lastAt = now;
    if (ctx.state === "suspended") ctx.resume();
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(gain);
    src.start();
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
    tick();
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

  // Browsers start audio suspended until the page is used; wake it on the first click or key.
  function wake() { if (ctx && ctx.state === "suspended") ctx.resume(); }
  document.addEventListener("pointerdown", wake, true);
  document.addEventListener("keydown", wake, true);

  load();
})();
