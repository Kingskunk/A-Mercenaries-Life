/*
 * TITLE SCREEN (2026-12-10, the user's call) -- a full-window menu over the game's first page.
 *
 * The first page is dev_hub.txt mode_select, a plain *choice. While that page is the newest page, this layer covers
 * the window and offers New Game, Quick Start, Load Game, Developer Hub, Settings and Shortcuts. New Game, Quick Start
 * and Developer Hub click the page's own radio and submit it, so the scene stays the only thing that moves the story.
 * The player never sees the page underneath, so every option on it needs an entry in START_PAGE and a button in
 * build().
 * Load Game, Shortcuts and the Read Aloud settings open the windows that already exist. The layer goes away by
 * itself once the newest page no longer carries those options (a new game started, or a save loaded).
 *
 * Background art: set --title-art in titlescreen.css (url("scenery/<name>.webp")). Until then it is a dark wash.
 */
(function () {
  "use strict";

  // The start page's options, each found by a part of its label (dev_hub.txt mode_select).
  var START_PAGE = {
    newGame: "[Begin Campaign from Prologue]",
    quickStart: "[Quick Start:",
    devHub: "[Developer: Quick Scene Jump"
  };
  var HINTS_KEY = "title_stat_hints";
  var DEV_CHEATS_KEY = "title_dev_cheats";

  var layer = null, menu = null, settings = null, shown = false, queued = false;

  function labelText(l) { return (l.textContent || "").replace(/\s+/g, " ").trim(); }

  // The start page's option labels, if the newest page is the start page.
  function startOptions() {
    var forms = (document.getElementById("main") || document).querySelectorAll("form");
    if (!forms.length) return null;
    var labels = forms[forms.length - 1].querySelectorAll(".choice label"), found = {};
    for (var i = 0; i < labels.length; i++) {
      var t = labelText(labels[i]);
      for (var key in START_PAGE) if (t.indexOf(START_PAGE[key]) >= 0) found[key] = labels[i];
    }
    return found.newGame ? found : null;
  }

  function pick(label) {
    if (!label) return;
    var radio = label.querySelector("input[type=radio]");
    if (!radio) return;
    radio.checked = true;
    radio.click();
    var form = label.closest("form");
    hide();
    if (form.requestSubmit) form.requestSubmit(); else form.submit();
  }

  /* ---------------------------------------------------------------- stat hints */

  function hintsOn() {
    try { var v = localStorage.getItem(HINTS_KEY); if (v === "off") return false; } catch (e) {}
    return true;
  }
  function applyHints() {
    if (window.stats) window.stats.show_stat_hints = hintsOn();
  }
  function setHints(on) {
    try { localStorage.setItem(HINTS_KEY, on ? "on" : "off"); } catch (e) {}
    applyHints();
    paintSettings();
  }

  function devCheatsOn() {
    try { return localStorage.getItem(DEV_CHEATS_KEY) === "on"; } catch (e) {}
    return false;
  }
  function applyDevCheats(forceOn) {
    if (window.stats) window.stats.dev_mode_unlocked = forceOn ? true : devCheatsOn();
  }
  function setDevCheats(on) {
    try { localStorage.setItem(DEV_CHEATS_KEY, on ? "on" : "off"); } catch (e) {}
    applyDevCheats(false);
    paintSettings();
  }

  /* ---------------------------------------------------------------- build */

  function button(label, action, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "ts-item" + (cls ? " " + cls : "");
    b.textContent = label;
    b.addEventListener("click", action);
    b.addEventListener("mouseenter", function () { b.focus(); });
    return b;
  }

  function openDialog(id) {
    var d = document.getElementById(id);
    if (d && d.showModal && !d.open) d.showModal();
  }

  function build() {
    layer = document.createElement("div");
    layer.id = "titleScreen";
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-label", "Title screen");

    var art = document.createElement("div");
    art.className = "ts-art";
    layer.appendChild(art);

    var panel = document.createElement("div");
    panel.className = "ts-panel";

    var h = document.createElement("h1");
    h.className = "ts-title";
    h.textContent = "A Mercenary's Path";
    panel.appendChild(h);

    var rule = document.createElement("div");
    rule.className = "ts-rule";
    rule.innerHTML = "<span></span><i></i><span></span>";
    panel.appendChild(rule);

    menu = document.createElement("nav");
    menu.className = "ts-menu";
    menu.appendChild(button("New Game", function () { applyDevCheats(false); var o = startOptions(); if (o) pick(o.newGame); }));
    menu.appendChild(button("Quick Start", function () { applyDevCheats(false); var o = startOptions(); if (o) pick(o.quickStart); }));
    menu.appendChild(button("Load Game", function () { if (window.ampSaveLoad) window.ampSaveLoad.open(); }));
    menu.appendChild(button("Developer Hub", function () { applyDevCheats(true); var o = startOptions(); if (o) pick(o.devHub); }, "ts-dev"));
    menu.appendChild(button("Settings", function () { showSettings(true); }));
    menu.appendChild(button("Shortcuts", function () { openDialog("keyboardShortcuts"); }));
    panel.appendChild(menu);

    settings = document.createElement("div");
    settings.className = "ts-menu ts-settings";
    settings.hidden = true;
    panel.appendChild(settings);

    layer.appendChild(panel);
    document.body.appendChild(layer);
  }

  function paintSettings() {
    if (!settings) return;
    settings.innerHTML = "";
    var head = document.createElement("div");
    head.className = "ts-sub";
    head.textContent = "Settings";
    settings.appendChild(head);
    var on = hintsOn();
    var hints = button("Stat hints on choices", function () { setHints(!hintsOn()); });
    var state = document.createElement("span");
    state.className = "ts-state" + (on ? " on" : "");
    state.textContent = on ? "On" : "Off";
    hints.appendChild(state);
    settings.appendChild(hints);
    var dcOn = devCheatsOn();
    var dcBtn = button("Dev Cheats (New Game)", function () { setDevCheats(!devCheatsOn()); });
    var dcState = document.createElement("span");
    dcState.className = "ts-state" + (dcOn ? " on" : "");
    dcState.textContent = dcOn ? "On" : "Off";
    dcBtn.appendChild(dcState);
    settings.appendChild(dcBtn);
    settings.appendChild(button("Read aloud", function () {
      var gear = document.getElementById("ttsGear");
      if (gear) gear.click();
    }));
    settings.appendChild(button("Back", function () { showSettings(false); }, "ts-back"));
  }

  function showSettings(on) {
    if (on) paintSettings();
    settings.hidden = !on;
    menu.hidden = on;
    focusFirst();
  }

  function items() {
    var box = settings && !settings.hidden ? settings : menu;
    return box ? Array.prototype.slice.call(box.querySelectorAll(".ts-item")) : [];
  }
  function focusFirst() { var it = items(); if (it[0]) it[0].focus(); }

  /* ---------------------------------------------------------------- show / hide */

  function show() {
    if (!layer) build();
    applyHints();
    showSettings(false);
    layer.classList.add("on");
    document.body.classList.add("titleScreenOn");
    shown = true;
    focusFirst();
  }
  function hide() {
    if (!layer) return;
    layer.classList.remove("on");
    document.body.classList.remove("titleScreenOn");
    shown = false;
  }

  function check() {
    queued = false;
    var on = !!startOptions();
    if (on && !shown) show();
    else if (!on && shown) hide();
  }
  function queue() { if (!queued) { queued = true; window.requestAnimationFrame(check); } }

  // While the title is up it owns the keyboard: arrows move, Enter/Space press, Esc backs out of Settings. The game's
  // own keys (L, I, W, 1-9...) would act on the page underneath, so they are held back. A window opened from here
  // (Load, Shortcuts, Read Aloud) gets its keys as usual.
  window.addEventListener("keydown", function (ev) {
    if (!shown) return;
    if (document.querySelector("dialog[open]")) return;
    var it = items(), i = it.indexOf(document.activeElement);
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      var n = it.length;
      if (n) it[(i < 0 ? 0 : i + (ev.key === "ArrowDown" ? 1 : -1) + n) % n].focus();
    } else if (ev.key === "Enter" || ev.key === " ") {
      if (i >= 0) it[i].click(); else focusFirst();
    } else if (ev.key === "Escape") {
      if (settings && !settings.hidden) showSettings(false);
    } else if (ev.ctrlKey || ev.altKey || ev.metaKey || /^F\d+$/.test(ev.key)) {
      return;
    }
    ev.preventDefault();
    ev.stopImmediatePropagation();
  }, true);

  function start() {
    var main = document.getElementById("main");
    if (main && window.MutationObserver) new MutationObserver(queue).observe(main, { childList: true, subtree: true });
    window.setInterval(check, 500);
    check();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  window.TitleScreen = { show: show, hide: hide };
})();
