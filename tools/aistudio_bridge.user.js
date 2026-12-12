// ==UserScript==
// @name         AI Studio RP bridge
// @namespace    choicescript-rp
// @version      1.6
// @description  Runs roleplay replies for the game in an open Google AI Studio prompt, through the local Mempalace server.
// @match        https://aistudio.google.com/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @sandbox      JavaScript
// @connect      127.0.0.1
// @connect      localhost
// @run-at       document-start
// ==/UserScript==

/*
 * How it works (see Resources & Quest/ROLEPLAY_SYSTEM.md, the server section):
 *   1. Long-polls SERVER/aistudio_bridge/poll for a job ({ id, system, prompt }, plus timeout_ms on a long job such as a draft review).
 *   2. Deletes every turn in the open prompt, pastes system + prompt as one message and clicks Run.
 *   3. Waits for the reply to finish, reads the last Model turn (not the Thought turn) and posts it to
 *      SERVER/aistudio_bridge/result, or posts { error } if anything fails.
 * Runs in ONE saved chat only (1.4, 2026-12-04): click the badge in a saved chat to make it the bridge chat; click it there
 * again to turn the bridge off. Every other AI Studio tab is left alone, so your own chats are never touched, and a new
 * chat never takes a job (that is what piled up history). The chosen chat's id is kept in this browser's localStorage.
 *
 * Background tabs: Chrome slows timers in a hidden tab, to once a minute after five minutes ("intensive throttling"); the
 * Chrome policy IntensiveWakeUpThrottlingEnabled = 0 turns that off (see ROLEPLAY_SYSTEM.md). A hidden page also never
 * gets requestAnimationFrame callbacks and reports document.hidden, and AI Studio waits on those, so it stalled until the
 * tab was looked at. keepVisible() below (1.5) runs at document-start in the page itself: the page always reads as visible,
 * visibilitychange never reaches it, and while the tab is really hidden requestAnimationFrame runs on a 16 ms timer.
 * What made it work in practice (2026-12-04) was Chrome started with --disable-backgrounding-occluded-windows and the
 * bridge in its own, unminimized window; see ROLEPLAY_SYSTEM.md.
 *
 * The page selectors were read from AI Studio on 2026-12-04. If Google changes the page, fix SEL below.
 */
(function () {
  "use strict";

  var SERVER = "http://127.0.0.1:5000";
  var POLL_TIMEOUT_S = 8;          // server holds a poll this long when idle
  var REPLY_TIMEOUT_MS = 230000;   // the server gives up at 240 s; a long job brings its own limit (job.timeout_ms)
  var SETTLE_MS = 1500;            // reply text must stay unchanged this long after Run is back
  var STORE_KEY = "rpBridgePromptId";   // id of the one saved chat the bridge runs in; empty = off

  var SEL = {
    input: 'textarea[aria-label="Enter a prompt"]',
    runButton: "ms-run-button button",
    turn: "ms-chat-turn",
    turnRole: "[data-turn-role]",
    thoughtTurn: "thought-activity-host",     // class on the ms-chat-turn that holds only the Thought block
    turnText: "ms-text-chunk",
    turnOptions: 'button[aria-label="Open options"]',
    menuItem: ".mat-mdc-menu-panel button, .mat-mdc-menu-panel [role=menuitem]",
    errorToast: ".mat-mdc-snack-bar-label, ms-callout.error, .model-error",
    dialog: "mat-dialog-container, .mat-mdc-dialog-container"   // e.g. "Unlock Gemini 4 Neon" on an account without a plan
  };

  // ---------- keep the page working while it is hidden (1.5) ----------
  (function keepVisible() {
    try {
      var W = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
      var D = W.document;
      var proto = W.Document.prototype;
      var realHidden = Object.getOwnPropertyDescriptor(proto, "hidden").get;
      var reallyHidden = function () { return realHidden.call(D); };
      Object.defineProperty(proto, "hidden", { configurable: true, get: function () { return false; } });
      Object.defineProperty(proto, "visibilityState", { configurable: true, get: function () { return "visible"; } });
      var swallow = function (e) { e.stopImmediatePropagation(); };
      W.addEventListener("visibilitychange", swallow, true);
      D.addEventListener("visibilitychange", swallow, true);
      var origRaf = W.requestAnimationFrame.bind(W);
      var origCaf = W.cancelAnimationFrame.bind(W);
      var fake = {}, nextFake = -1;   // negative ids are ours, positive ids are the browser's
      W.requestAnimationFrame = function (cb) {
        if (!reallyHidden()) return origRaf(cb);
        var id = nextFake--;
        fake[id] = W.setTimeout(function () { delete fake[id]; cb(W.performance.now()); }, 16);
        return id;
      };
      W.cancelAnimationFrame = function (id) {
        if (id < 0) { W.clearTimeout(fake[id]); delete fake[id]; } else origCaf(id);
      };
    } catch (e) {
      console.warn("[RP bridge] could not keep the page visible:", e && e.message);
    }
  })();

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  // ---------- server calls ----------
  function request(method, path, body, timeoutMs) {
    return new Promise(function (resolve, reject) {
      GM_xmlhttpRequest({
        method: method,
        url: SERVER + path,
        headers: { "Content-Type": "application/json" },
        data: body ? JSON.stringify(body) : undefined,
        timeout: timeoutMs || 20000,
        onload: function (r) {
          try { resolve(JSON.parse(r.responseText)); } catch (e) { resolve({ status: "HTTP_" + r.status }); }
        },
        onerror: function () { reject(new Error("Server unreachable")); },
        ontimeout: function () { reject(new Error("Server timeout")); }
      });
    });
  }

  // ---------- badge ----------
  var badge = document.createElement("div");
  badge.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99999;padding:4px 9px;border-radius:10px;" +
    "font:12px system-ui,sans-serif;color:#fff;cursor:pointer;user-select:none;opacity:.9";
  badge.title = "RP bridge: click to turn on or off";
  function setBadge(state) {
    var look = {
      off: ["#555", "RP bridge: off (click to use this chat)"],
      other: ["#555", "RP bridge: runs in another chat (click to move it here)"],
      nochat: ["#555", "RP bridge: not here (save this chat first)"],
      nopage: ["#555", "RP bridge: no prompt box on this page"],
      idle: ["#2e7d32", "RP bridge: ready"],
      working: ["#1565c0", "RP bridge: working"],
      noserver: ["#b26a00", "RP bridge: no server"],
      error: ["#c62828", "RP bridge: last job failed"]
    }[state];
    badge.style.background = look[0];
    badge.textContent = look[1];
  }
  function promptId() {
    var m = location.pathname.match(/\/prompts\/([^/?#]+)/);
    return m && m[1] !== "new_chat" ? m[1] : "";
  }
  function bridgeId() { return localStorage.getItem(STORE_KEY) || ""; }
  function isBridgeTab() { return !!promptId() && promptId() === bridgeId(); }
  function idleState() {
    if (!promptId()) return "nochat";
    if (isBridgeTab()) return "idle";
    return bridgeId() ? "other" : "off";
  }
  badge.addEventListener("click", function () {
    if (isBridgeTab()) localStorage.removeItem(STORE_KEY);
    else if (promptId()) localStorage.setItem(STORE_KEY, promptId());
    setBadge(idleState());
  });

  // ---------- page helpers ----------
  function onPromptPage() { return !!document.querySelector(SEL.input); }
  function turns() { return Array.prototype.slice.call(document.querySelectorAll(SEL.turn)); }
  function roleOf(t) { var r = t.querySelector(SEL.turnRole); return r ? r.getAttribute("data-turn-role") : ""; }
  function isThought(t) { return t.classList.contains(SEL.thoughtTurn); }
  function runButton() { return document.querySelector(SEL.runButton); }
  function isRunning() { var b = runButton(); return !!b && /stop/i.test(b.innerText); }

  function replyText() {
    var ts = turns();
    for (var i = ts.length - 1; i >= 0; i--) {
      if (roleOf(ts[i]) === "Model" && !isThought(ts[i])) {
        var chunks = ts[i].querySelectorAll(SEL.turnText);
        var parts = [];
        for (var j = 0; j < chunks.length; j++) parts.push(chunks[j].innerText);
        return parts.join("\n\n").trim();
      }
    }
    return "";
  }

  async function waitFor(test, ms, what) {
    var end = Date.now() + ms;
    while (Date.now() < end) {
      if (test()) return;
      await sleep(150);
    }
    throw new Error("Timed out waiting for " + what);
  }

  async function deleteAllTurns() {
    for (var guard = 0; guard < 60; guard++) {
      var ts = turns();
      if (!ts.length) return;
      var before = ts.length;
      var opt = ts[0].querySelector(SEL.turnOptions);
      if (!opt) throw new Error("A turn has no options menu");
      opt.click();
      var del = null;
      await waitFor(function () {
        var items = document.querySelectorAll(SEL.menuItem);
        for (var k = 0; k < items.length; k++) if (/\bDelete\b/.test(items[k].innerText)) { del = items[k]; return true; }
        return false;
      }, 3000, "the Delete menu item");
      del.click();
      await waitFor(function () { return turns().length < before; }, 5000, "a turn to be deleted");
    }
    throw new Error("Could not clear the old turns");
  }

  function setInput(text) {
    var ta = document.querySelector(SEL.input);
    if (!ta) throw new Error("No prompt box on the page");
    ta.focus();
    var setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
    setter.call(ta, text);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    ta.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function pageError() {
    var dlg = document.querySelector(SEL.dialog);
    if (dlg && dlg.innerText.trim()) {
      var title = dlg.querySelector("h1, h2, [mat-dialog-title], .mat-mdc-dialog-title");
      var t = (title ? title.innerText : dlg.innerText).trim().split("\n")[0];
      return "a dialog is blocking the page: " + t + " (check the Google account and model)";
    }
    var es = document.querySelectorAll(SEL.errorToast);
    for (var i = 0; i < es.length; i++) {
      var msg = es[i].innerText.trim();
      if (msg && !/^info\s/.test(msg)) return msg;   // "info / Thinking level set to MEDIUM / close" is a notice, not an error
    }
    return "";
  }

  async function runJob(job) {
    if (isRunning()) throw new Error("AI Studio is already running something");
    await deleteAllTurns();
    var text = job.system ? (job.system + "\n\n" + job.prompt).trim() : String(job.prompt || "").trim();
    setInput(text);
    await waitFor(function () { var b = runButton(); return b && !b.disabled; }, 5000, "the Run button");
    runButton().click();

    // Started: either the button turned into Stop or a turn appeared. The first run in a new chat saves it as a prompt and
    // blanks the page for a while, so allow 45 s. If after 6 s the text is still in the box (the click was lost), click once more.
    function started() { return isRunning() || turns().length > 0 || !!pageError(); }
    try {
      await waitFor(started, 6000, "the run to start");
    } catch (e) {
      var box = document.querySelector(SEL.input);
      if (box && box.value.trim() && runButton() && !runButton().disabled) runButton().click();
      await waitFor(started, 39000, "the run to start");
    }
    if (!isRunning() && !turns().length) throw new Error("AI Studio: " + pageError());

    var end = Date.now() + (job.timeout_ms || REPLY_TIMEOUT_MS);
    var last = "", stableSince = 0;
    while (Date.now() < end) {
      await sleep(300);
      var now = replyText();
      if (isRunning() || !now) {
        last = now;
        stableSince = Date.now();
        if (!isRunning() && !now && pageError()) break;
        continue;
      }
      if (now !== last) { last = now; stableSince = Date.now(); continue; }
      if (Date.now() - stableSince >= SETTLE_MS) return now;
    }
    var err = pageError();
    throw new Error(err ? "AI Studio: " + err : "No reply before the time limit");
  }

  // ---------- main loop ----------
  async function loop() {
    while (true) {
      if (!isBridgeTab()) { setBadge(idleState()); await sleep(2000); continue; }
      if (!onPromptPage()) { setBadge("nopage"); await sleep(2000); continue; }
      var res;
      try {
        res = await request("GET", "/aistudio_bridge/poll?timeout=" + POLL_TIMEOUT_S, null, (POLL_TIMEOUT_S + 5) * 1000);
      } catch (e) {
        setBadge("noserver");
        await sleep(3000);
        continue;
      }
      if (!res || res.status !== "JOB" || !res.job) {
        if (badge.textContent.indexOf("failed") < 0) setBadge("idle");
        continue;
      }
      var job = res.job;
      if (!isBridgeTab()) {   // moved off the bridge chat during the poll: hand the job back as failed, never run it here
        try { await request("POST", "/aistudio_bridge/result", { id: job.id, error: "The bridge chat was closed" }); } catch (e3) { /* */ }
        continue;
      }
      setBadge("working");
      console.log("[RP bridge] job " + job.id + " (" + (job.prompt || "").length + " chars)");
      try {
        var reply = await runJob(job);
        await request("POST", "/aistudio_bridge/result", { id: job.id, text: reply });
        console.log("[RP bridge] job " + job.id + " done (" + reply.length + " chars)");
        if (!isBridgeTab()) console.warn("[RP bridge] AI Studio moved this tab to another chat (" + location.pathname + ")");
        setBadge("idle");
      } catch (e) {
        console.warn("[RP bridge] job " + job.id + " failed:", e.message);
        try { await request("POST", "/aistudio_bridge/result", { id: job.id, error: e.message }); } catch (e2) { /* server gone */ }
        setBadge("error");
      }
    }
  }

  function start() {
    document.body.appendChild(badge);
    setBadge(idleState());
    loop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
