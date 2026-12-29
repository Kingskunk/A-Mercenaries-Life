/*
 * DEV CHEATS -- testing toggles unlocked automatically when entering Developer Hub,
 * or from Title Screen -> Settings -> Dev Cheats (defaults Off for New Game).
 *
 * Hotkeys (captured via ev.code so top-row 1-9/0 still pick choices and Numpad works
 * regardless of NumLock):
 *   Numpad 1        God Mode (infinite HP in combat + freeze hunger, sleep & hygiene)
 *   Numpad 2        Always Pass (d20 checks, combat attacks & player saves roll natural 20)
 *   Numpad 3        Always Fail (d20 checks, combat attacks & player saves roll natural 1)
 *   Numpad 4 / -    Back 1 page (rewinds through rolling autosafe1..autosafe8 history)
 *   Numpad 0        Collapse / expand the clickable floating DEV bar
 */
(function () {
  "use strict";

  var COLLAPSE_KEY = "dev_cheats_collapsed";
  var bar = null, toast = null, toastTimer = null, lastSig = "", rewinding = false;

  function truthy(v) { return v === true || v === "true"; }
  function statsNow() { return (typeof window !== "undefined" && window.stats) ? window.stats : null; }
  function isUnlocked(s) { return !!(s && truthy(s.dev_mode_unlocked)); }

  function isCollapsed() {
    try { return localStorage.getItem(COLLAPSE_KEY) === "1"; } catch (e) { return false; }
  }
  function setCollapsed(v) {
    try { localStorage.setItem(COLLAPSE_KEY, v ? "1" : "0"); } catch (e) {}
  }

  function applyGodModeNow(s) {
    if (!s) return;
    if (Number(s.hp_max) > 0 && Number(s.hp_current) < Number(s.hp_max)) {
      s.hp_current = Number(s.hp_max);
    }
    s.minutes_since_meal = 0;
    s.minutes_since_rest = 0;
    s.minutes_since_wash = 0;
    s.neglect_damage_hunger = 0;
    s.neglect_damage_fatigue = 0;
    s.hunger_stage = "Fed";
    s.fatigue_stage = "Rested";
    s.hygiene_stage = "Clean";
  }

  function showToast(msg) {
    if (typeof document === "undefined" || !document.body) return;
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "devCheatToast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      if (toast) toast.classList.remove("show");
    }, 2000);
  }

  function toggleGodMode(s) {
    s = s || statsNow();
    if (!isUnlocked(s)) return false;
    var next = !truthy(s.dev_cheat_godmode);
    s.dev_cheat_godmode = next;
    if (next) applyGodModeNow(s);
    syncBar();
    showToast("DEV: God Mode " + (next ? "ON (Infinite HP + No Needs)" : "OFF"));
    return next;
  }

  function toggleRoll(mode, s) {
    s = s || statsNow();
    if (!isUnlocked(s)) return "normal";
    var cur = String(s.dev_cheat_roll || "normal");
    var next = (cur === mode) ? "normal" : mode;
    s.dev_cheat_roll = next;
    syncBar();
    if (next === "succeed") showToast("DEV: Rolls — ALWAYS PASS");
    else if (next === "fail") showToast("DEV: Rolls — ALWAYS FAIL");
    else showToast("DEV: Rolls — NORMAL");
    return next;
  }

  function toggleCollapse() {
    var next = !isCollapsed();
    setCollapsed(next);
    syncBar();
    return next;
  }

  function rewindOnePage(s) {
    s = s || statsNow();
    if (!isUnlocked(s) || rewinding) return false;
    if (typeof window.rewindSafeAutosave !== "function" || typeof window.restoreGame !== "function" || typeof window.clearScreen !== "function") {
      showToast("DEV: Rewind unavailable in this build");
      return false;
    }
    rewinding = true;
    // Preserve active Dev Mode toggles so the tester can arm Pass/Fail/God and step back to retry.
    var keepUnlocked = truthy(s.dev_mode_unlocked);
    var keepGod = truthy(s.dev_cheat_godmode);
    var keepRoll = String(s.dev_cheat_roll || "normal");

    window.rewindSafeAutosave(function (res) {
      if (!res || !res.ok || !res.raw) {
        rewinding = false;
        showToast(res && res.reason === "busy" ? "DEV: Autosave busy, try again" : "DEV: No earlier page in history");
        return;
      }
      var state;
      try {
        state = JSON.parse(res.raw);
      } catch (e) {
        if (typeof window.clearRewindSafeAutosaveSkip === "function") window.clearRewindSafeAutosaveSkip();
        rewinding = false;
        showToast("DEV: Previous page snapshot corrupted");
        return;
      }
      if (typeof window.migrateSaveState === "function") {
        var migration = window.migrateSaveState(state);
        if (!migration.ok) {
          if (typeof window.clearRewindSafeAutosaveSkip === "function") window.clearRewindSafeAutosaveSkip();
          rewinding = false;
          showToast("DEV: Previous page snapshot incompatible");
          return;
        }
        state = migration.state;
      }
      if (state && state.stats) {
        state.stats.dev_mode_unlocked = keepUnlocked;
        state.stats.dev_cheat_godmode = keepGod;
        state.stats.dev_cheat_roll = keepRoll;
      }
      try {
        if (window.RPEngine && typeof window.RPEngine.prepareForSaveLoad === "function") {
          window.RPEngine.prepareForSaveLoad(null);
        }
      } catch (e) {}
      var left = Number(res.remaining) || 0;
      window.clearScreen(function () {
        rewinding = false;
        window.restoreGame(state, null, true);
        syncBar();
        showToast("DEV: Back 1 page (" + left + " left in history)");
      });
    });
    return true;
  }

  function buildBar() {
    if (bar || typeof document === "undefined" || !document.body) return;
    bar = document.createElement("div");
    bar.id = "devCheatBar";
    bar.setAttribute("aria-label", "Developer Cheats");
    bar.innerHTML =
      '<button type="button" class="dc-tag" data-dc="collapse" title="Collapse/expand Dev bar (Numpad 0)">DEV</button>' +
      '<div class="dc-btns">' +
        '<button type="button" class="dc-btn" data-dc="god" title="God Mode: Infinite combat HP + No sleep/hunger/clean decay (Numpad 1)"><kbd>1</kbd> God</button>' +
        '<button type="button" class="dc-btn" data-dc="succeed" title="Always Pass player d20 checks, attacks & saves (Numpad 2)"><kbd>2</kbd> Pass</button>' +
        '<button type="button" class="dc-btn" data-dc="fail" title="Always Fail player d20 checks, attacks & saves (Numpad 3)"><kbd>3</kbd> Fail</button>' +
        '<button type="button" class="dc-btn" data-dc="rewind" title="Step back 1 page through rolling autosave history (Numpad 4 or Numpad -)"><kbd>4</kbd> Back</button>' +
      '</div>';
    bar.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("[data-dc]") : null;
      if (!btn) return;
      ev.preventDefault();
      var act = btn.getAttribute("data-dc");
      if (act === "collapse") toggleCollapse();
      else if (act === "god") toggleGodMode();
      else if (act === "succeed") toggleRoll("succeed");
      else if (act === "fail") toggleRoll("fail");
      else if (act === "rewind") rewindOnePage();
      btn.blur();
    });
    document.body.appendChild(bar);
  }

  function syncBar() {
    if (typeof document === "undefined" || !document.body) return;
    var s = statsNow();
    var onTitle = document.body.classList.contains("titleScreenOn");
    var show = isUnlocked(s) && !onTitle;
    var god = show && truthy(s.dev_cheat_godmode);
    var roll = show ? String(s.dev_cheat_roll || "normal") : "normal";
    var collapsed = isCollapsed();
    var sig = (show ? "1" : "0") + (god ? "1" : "0") + roll + (collapsed ? "1" : "0");
    if (sig === lastSig) return;
    lastSig = sig;
    if (!show) {
      if (bar) bar.hidden = true;
      return;
    }
    buildBar();
    if (!bar) return;
    bar.hidden = false;
    bar.classList.toggle("collapsed", collapsed);
    var bGod = bar.querySelector('[data-dc="god"]');
    var bPass = bar.querySelector('[data-dc="succeed"]');
    var bFail = bar.querySelector('[data-dc="fail"]');
    if (bGod) {
      bGod.classList.toggle("on-god", god);
      bGod.setAttribute("aria-pressed", god ? "true" : "false");
    }
    if (bPass) {
      bPass.classList.toggle("on-pass", roll === "succeed");
      bPass.setAttribute("aria-pressed", roll === "succeed" ? "true" : "false");
    }
    if (bFail) {
      bFail.classList.toggle("on-fail", roll === "fail");
      bFail.setAttribute("aria-pressed", roll === "fail" ? "true" : "false");
    }
  }

  function isTextTarget(t) {
    if (!t || !t.tagName) return false;
    var tag = t.tagName.toLowerCase();
    return tag === "textarea" || tag === "select" || t.isContentEditable ||
      (tag === "input" && /^(text|search|number|email|password|url|tel)$/i.test(t.type || "text"));
  }

  if (typeof window !== "undefined") {
    // Capture phase on window: intercepts Numpad1/2/3/4/-/0 BEFORE web/ui.js sees ev.key
    // as a choice-picking shortcut, leaving top-row Digit1-9/0 completely untouched.
    window.addEventListener("keydown", function (ev) {
      var code = ev.code;
      if (code !== "Numpad1" && code !== "Numpad2" && code !== "Numpad3" &&
          code !== "Numpad4" && code !== "NumpadSubtract" && code !== "Numpad0") return;
      if (ev.ctrlKey || ev.altKey || ev.metaKey || ev.repeat) return;
      if (typeof document !== "undefined") {
        if (document.body && document.body.classList.contains("titleScreenOn")) return;
        if (isTextTarget(ev.target)) return;
        if (document.querySelector("dialog[open]")) return;
      }
      var s = statsNow();
      if (!isUnlocked(s)) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (code === "Numpad1") toggleGodMode(s);
      else if (code === "Numpad2") toggleRoll("succeed", s);
      else if (code === "Numpad3") toggleRoll("fail", s);
      else if (code === "Numpad4" || code === "NumpadSubtract") rewindOnePage(s);
      else if (code === "Numpad0") toggleCollapse();
    }, true);

    if (typeof document !== "undefined") {
      function start() {
        syncBar();
        window.setInterval(syncBar, 400);
      }
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
      else start();
    }

    window.DevCheats = {
      isUnlocked: function () { return isUnlocked(statsNow()); },
      toggleGodMode: toggleGodMode,
      toggleRoll: toggleRoll,
      rewindOnePage: rewindOnePage,
      toggleCollapse: toggleCollapse,
      syncBar: syncBar
    };
  }
})();
