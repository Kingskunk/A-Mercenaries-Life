/*
 * SHELL: the left rail (stage 2 of the interface redesign, 2026-10-02).
 *
 * The page's own button row (Show Stats, Lorebook, Inventory, Trade, Save / Load, Menu, Level Up) sits inside the engine's page container, which the engine copies and
 * animates on every page turn, so it cannot be moved or restyled safely. It stays in the page, hidden (shell.css), and this builds a persistent rail OUTSIDE the
 * containers whose buttons click the real ones. Nothing is duplicated in logic: the real buttons still do everything, and the rail only mirrors their state -- whether
 * each is showing (Trade and Level Up appear and vanish), the Lorebook's unread badge, and "Return" while the dossier or menu is open.
 *
 * Every real button is looked up by id on every click and every poll, never cached, for the reason levelup.js gives: the engine can rebuild the button bar.
 */
(function () {
  "use strict";

  // [real button id, icon key, rail label]
  // Stats moved into the Menu ("View your character sheet", ui.js) and Read moved to the banner row (the read dock below), 2026-11-30, the designer: the rail was full.
  var ITEMS = [
    ["lorebookButton", "lore", "Lore"],
    ["inventoryButton", "pack", "Pack"],
    ["tradeButton", "trade", "Trade"],
    ["saveLoadButton", "save", "Save"]
  ];
  var RAIL_KEY = "rail_hidden";
  var rail = null, railToggle = null, railHidden = false, entries = [], level = null, menu = null;
  try { railHidden = window.localStorage.getItem(RAIL_KEY) === "1"; } catch (e) { /* no storage: default to visible */ }

  function placeRailToggle() {
    if (!railToggle) return;
    var box = document.querySelector(".container");
    if (!box) return;
    var r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var z = window.UI_ZOOM || 1;
    var inset = r.width <= 760 ? 5 : 8;
    railToggle.style.left = Math.max(0, Math.round(r.left / z + inset)) + "px";
    railToggle.style.top = Math.round((r.top + r.height / 2) / z) + "px";
  }

  function applyRailHidden(savePref) {
    document.documentElement.classList.toggle("railHidden", railHidden);
    if (railToggle) {
      railToggle.textContent = railHidden ? "\u203A" : "\u2039";
      var label = railHidden ? "Show menu rail" : "Hide menu rail";
      railToggle.setAttribute("title", label);
      railToggle.setAttribute("aria-label", label);
      railToggle.setAttribute("aria-expanded", railHidden ? "false" : "true");
    }
    if (savePref) {
      try { window.localStorage.setItem(RAIL_KEY, railHidden ? "1" : "0"); } catch (e) { /* lasts until tab closes */ }
      try { window.dispatchEvent(new Event("resize")); } catch (e) {}
    }
    placeRailToggle();
  }

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }

  function realClick(id) {
    var real = document.getElementById(id);
    if (real) real.click();
  }

  function build() {
    rail = document.createElement("nav");
    rail.id = "rail";
    rail.setAttribute("aria-label", "Game menu");
    var html = "";
    ITEMS.forEach(function (it) {
      html += "<button type=\"button\" class=\"rbtn\" data-real=\"" + it[0] + "\" data-i=\"" + it[1] + "\" title=\"" + esc(it[2]) + "\"><i></i><span class=\"rbadge\" hidden></span></button>" +
              "<div class=\"rlabel\" data-for=\"" + it[0] + "\">" + esc(it[2]) + "</div>";
    });
    // Holdings (holdingspanel.js): the farm and later businesses. Hidden until the player owns one.
    html += "<button type=\"button\" class=\"rbtn\" data-open=\"holdings\" data-i=\"holdings\" title=\"Holdings\" hidden><i></i><span class=\"rbadge\" hidden></span></button>" +
            "<div class=\"rlabel\" data-for=\"holdings\" hidden>Holdings</div>";
    // The dungeon map: not a mirror of a page button, it opens dungeonmap.js. Hidden unless a dungeon run is on and something has been mapped (see sync).
    html += "<button type=\"button\" class=\"rbtn\" data-open=\"dungeonmap\" data-i=\"map\" title=\"Map (M)\" hidden><i></i></button>" +
            "<div class=\"rlabel\" data-for=\"dungeonmap\" hidden>Map</div>";
    // The spellbook: also not a mirror of a page button, it opens spellbook.js. Hidden until the character has some magic, however they came by it (a class
    // pick, a racial grant, a worn item), so a fighter never meets an empty book. The sidebar keeps its own Spellbook section either way.
    html += "<button type=\"button\" class=\"rbtn\" data-open=\"spellbook\" data-i=\"spells\" title=\"Spellbook (B)\" hidden><i></i><span class=\"rbadge\" hidden></span></button>" +
            "<div class=\"rlabel\" data-for=\"spellbook\" hidden>Spells</div>";
    // The Training Manual (manual.js): feats, weapon masteries and Expertise. Hidden from a character with none.
    html += "<button type=\"button\" class=\"rbtn\" data-open=\"manual\" data-i=\"manual\" title=\"Training Manual (G)\" hidden><i></i><span class=\"rbadge\" hidden></span></button>" +
            "<div class=\"rlabel\" data-for=\"manual\" hidden>Training</div>";
    html += "<div class=\"rspacer\"></div>" +
            "<button type=\"button\" class=\"rlevel\" data-real=\"levelUpButton\" title=\"You have earned a level\" hidden>&#9733;<br>LEVEL<br>UP</button>" +
            "<button type=\"button\" class=\"rbtn\" data-real=\"menuButton\" data-i=\"menu\" title=\"Menu\"><i></i><span class=\"rbadge\" hidden></span></button>" +
            "<div class=\"rlabel\" data-for=\"menuButton\">Menu</div>";
    rail.innerHTML = html;
    document.body.appendChild(rail);
    railToggle = document.createElement("button");
    railToggle.type = "button";
    railToggle.id = "railToggle";
    railToggle.setAttribute("aria-controls", "rail");
    document.body.appendChild(railToggle);
    applyRailHidden(false);
    railToggle.addEventListener("click", function () {
      railHidden = !railHidden;
      applyRailHidden(true);
      sync();
    });
    rail.addEventListener("click", function (ev) {
      var t = ev.target;
      while (t && t !== rail && !(t.getAttribute && (t.getAttribute("data-real") || t.getAttribute("data-open") || t.getAttribute("data-tts")))) t = t.parentNode;
      if (t && t !== rail) {
        if (t.getAttribute("data-tts")) ttsClick(t.getAttribute("data-tts"));
        else if (t.getAttribute("data-open") === "dungeonmap") {
          // The Map button opens the dungeon map inside a dungeon run (it is not shown anywhere else; the overworld has its own M key).
          if (window.DungeonMap && window.DungeonMap.available()) window.DungeonMap.toggle();
        }
        else if (t.getAttribute("data-open") === "spellbook") {
          if (window.SpellBook && window.SpellBook.available()) window.SpellBook.toggle();
        }
        else if (t.getAttribute("data-open") === "manual") {
          if (window.TrainingManual && window.TrainingManual.available()) window.TrainingManual.toggle();
        }
        else if (t.getAttribute("data-open") === "holdings") {
          if (window.HoldingsPanel && window.HoldingsPanel.available()) window.HoldingsPanel.toggle();
        }
        else realClick(t.getAttribute("data-real"));
      }
    });
  }

  // The reader is on once its launcher has been clicked (that click hides the launcher); it is playing while its play / pause button shows the pause glyph.
  function ttsState() {
    var launcher = document.getElementById("ttsLauncher");
    if (!launcher) return { present: false, on: false, playing: false, status: "" };
    var pp = document.getElementById("ttsPlayPause"), st = document.getElementById("ttsStatus");
    var r = window.TTSReader;
    return { present: true, on: launcher.style.display === "none", playing: !!pp && pp.textContent.indexOf("❚") >= 0, status: st ? st.textContent : "",
             idle: !!(r && r.isIdle && r.isIdle()) };
  }
  function ttsClick(what) {
    var st = ttsState();
    if (!st.present) return;
    if (what === "read") realClick(st.on ? "ttsPlayPause" : "ttsLauncher");
    // Stop stops; once nothing is playing or queued it becomes the off switch (its glyph turns to a cross).
    else if (what === "stop") { if (st.idle && window.TTSReader.turnOff) window.TTSReader.turnOff(); else realClick("ttsStop"); }
    else if (what === "gear") realClick("ttsGear");
  }
  function setHidden(el, hide) { if (el && el.hidden !== hide) el.hidden = hide; }

  // THE READ DOCK (2026-11-30, the designer): Read aloud moved off the rail to the right end of the banner row. It is its own element, outside the page containers like the
  // rail, so it shows whether the sidebar is docked or folded; while the status strip is on (sidebarstrip.js), the strip leaves room for it (--read-dock-w).
  var dock = null;
  function buildDock() {
    dock = document.createElement("div");
    dock.id = "readDock";
    dock.setAttribute("role", "group");
    dock.setAttribute("aria-label", "Read aloud");
    // 2026-11-30, the user: the dock is only ever as wide as the Read button, so the banner never shifts. Stop and settings hang below it as an overlay while the reader is on; no status text
    // (the paragraph highlight already shows where the reader is).
    dock.innerHTML = "<button type=\"button\" class=\"rdBtn rdMain\" data-tts=\"read\" title=\"Read this story aloud\" aria-label=\"Read this story aloud\"><i></i></button>" +
      "<span class=\"rdMore\">" +
      "<button type=\"button\" class=\"rdBtn rdMini\" data-tts=\"stop\" title=\"Stop reading\">&#9632;</button>" +
      "<button type=\"button\" class=\"rdBtn rdMini\" data-tts=\"gear\" title=\"Reader settings\">&#9881;</button></span>";
    document.body.appendChild(dock);
    // The Stop / settings box opens while a mouse is over the dock, and for a moment after any tap on it (a touch screen has no hover); it retracts by itself (2026-11-30, the user).
    var shut = null, over = false;
    function peek(ms) { dock.classList.add("open"); clearTimeout(shut); if (ms) shut = setTimeout(function () { dock.classList.remove("open"); }, ms); }
    dock.addEventListener("pointerenter", function (ev) { if (ev.pointerType === "mouse") { over = true; peek(0); } });
    dock.addEventListener("pointerleave", function (ev) { if (ev.pointerType === "mouse") { over = false; peek(1200); } });
    dock.addEventListener("click", function (ev) {
      var t = ev.target && ev.target.closest ? ev.target.closest("[data-tts]") : null;
      if (t) ttsClick(t.getAttribute("data-tts"));
      if (!over) peek(2500);
    });
  }
  function placeDock(present) {
    var root = document.documentElement;
    if (!present) { if (dock.style.display !== "none") dock.style.display = "none"; root.style.removeProperty("--read-dock-w"); return; }
    var hdrs = document.querySelectorAll("#header"), hdr = hdrs.length ? hdrs[hdrs.length - 1] : null;
    var r = hdr ? hdr.getBoundingClientRect() : null;
    if (!r || !r.width) { if (dock.style.display !== "none") dock.style.display = "none"; root.style.removeProperty("--read-dock-w"); return; }
    dock.style.display = "";
    var z = window.UI_ZOOM || 1, w = Math.ceil(dock.getBoundingClientRect().width / z), h = Math.ceil(dock.getBoundingClientRect().height / z);
    // 2026-12-11, the user: while the status strip shows, Read sits in its button row, over the slot the strip leaves for it (sidebarstrip.js), and the strip needs no room kept beside it
    var slot = document.querySelector("#sbStrip:not([style*=\"display: none\"]) .ssRead"), sr = slot ? slot.getBoundingClientRect() : null;
    if (sr && sr.width && root.classList.contains("sbStripOn")) {
      dock.style.left = Math.round(sr.left / z - 3) + "px";
      dock.style.top = Math.round(sr.top / z + (sr.height / z - h) / 2) + "px";
      root.style.removeProperty("--read-dock-w");
      return;
    }
    dock.style.left = Math.round(r.right / z - 22 - w) + "px";
    dock.style.top = Math.round(r.top / z + Math.max(0, (r.height / z - h) / 2)) + "px";
    root.style.setProperty("--read-dock-w", (w + 10) + "px");
  }
  function syncTts() {
    if (!dock) buildDock();
    var st = ttsState();
    var btn = dock.querySelector("[data-tts=\"read\"]");
    setHidden(dock.querySelector("[data-tts=\"stop\"]"), !(st.present && st.on));
    placeDock(st.present);
    if (!st.present) return;
    btn.classList.toggle("back", st.playing);
    var tip = !st.on ? "Read this story aloud" : (st.playing ? "Pause reading" : "Play reading");
    if (btn.getAttribute("title") !== tip) { btn.setAttribute("title", tip); btn.setAttribute("aria-label", tip); }
    var stopBtn = dock.querySelector("[data-tts=\"stop\"]");
    var stopGlyph = st.idle ? "✕" : "■", stopTip = st.idle ? "Turn the reader off" : "Stop reading";
    if (stopBtn.textContent !== stopGlyph) stopBtn.textContent = stopGlyph;
    if (stopBtn.getAttribute("title") !== stopTip) stopBtn.setAttribute("title", stopTip);
  }

  // The real button is "showing" unless the page (or a panel script) has display:none'd it. Trade and Level Up start hidden.
  function showing(real) { return !!real && real.style.display !== "none"; }

  // THE PLACE IN THE BANNER (2026-10-21, the user): the crimson banner at the top of every page said "A Mercenary's Path" and nothing else. Nearly every place already opens with a
  // heading line, [b]◈ HARBOR QUAYSIDE[/b], so the banner takes that name and the heading is hidden from the prose (no scene had to change). When a gameplay page has multiple ◈
  // headings (e.g. a closed-shop beat falling straight through to a town hub), the last heading is where the player actually landed, so it takes the banner and all ◈ headings on that
  // page are hidden. Multi-heading stats/dossier screens (choicescript_stats) stay exempt so their section headings remain visible. A page with no heading keeps the game's own title.
  // The h1 is rewritten rather than overlaid, so it reads the same to everything else.
  var defaultTitle = "", lastPlace = "";
  function isStatsPage() {
    var s = window.stats;
    if (!s) return false;
    if (String(s.sceneName || "") === "choicescript_stats") return true;
    var subs = s.choice_subscene_stack;
    if (subs) {
      for (var i = 0; i < subs.length; i++) {
        if (String(subs[i].name || "") === "choicescript_stats") return true;
      }
    }
    return false;
  }
  function hidePlaceHeading(b) {
    b.style.display = "none";
    b.setAttribute("data-place-hidden", "1");
    var n = b.nextSibling;
    while (n && n.nodeType === 3 && !n.textContent.replace(/\s+/g, "")) n = n.nextSibling;
    if (n && n.nodeName === "BR") n.style.display = "none";
    var p = b.parentNode;
    if (p && p.id !== "main" && !p.textContent.replace(b.textContent, "").replace(/\s+/g, "")) p.style.display = "none";
  }
  function syncPlace() {
    var t = document.getElementById("title");
    if (!t) return;
    if (!defaultTitle && t.textContent && !lastPlace) defaultTitle = t.textContent;
    if (!defaultTitle) return;
    var mains = document.querySelectorAll("#main");
    var main = mains.length ? mains[mains.length - 1] : null;
    var place = "", heads = [];
    if (main) {
      var bs = main.querySelectorAll("b");
      for (var i = 0; i < bs.length; i++) {
        var tx = bs[i].textContent.replace(/\s+/g, " ").trim();
        if (tx.charAt(0) === "\u25C8") heads.push({ el: bs[i], text: tx.replace(/^\u25C8\s*/, "") });
      }
    }
    if (heads.length === 1 && heads[0].text) {
      place = heads[0].text;
      hidePlaceHeading(heads[0].el);
    } else if (heads.length > 1 && !isStatsPage()) {
      for (var j = heads.length - 1; j >= 0; j--) {
        if (heads[j].text) { place = heads[j].text; break; }
      }
      if (place) {
        for (var k = 0; k < heads.length; k++) hidePlaceHeading(heads[k].el);
      }
    }
    var want = place || defaultTitle;
    if (t.textContent !== want) t.textContent = want;
    lastPlace = place;
  }

  function sync() {
    syncPlace();
    if (!rail) return;
    var s = window.stats || {};
    var btns = rail.querySelectorAll("[data-real]");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i], id = b.getAttribute("data-real"), real = document.getElementById(id);
      var on = showing(real);
      // The Stats and Menu buttons turn into "Return to the Game" while their screen is open: show it as a lit ring.
      b.classList.toggle("back", !!(real && real.getAttribute("data-return")));
      if (id === "tradeButton" || id === "levelUpButton") {
        if (b.hidden === on) b.hidden = !on;
        var lab = rail.querySelector(".rlabel[data-for=\"" + id + "\"]");
        if (lab && lab.hidden === on) lab.hidden = !on;
      }
      var badge = b.querySelector(".rbadge");
      if (badge) {
        var src = real && real.querySelector(".lb-badge");
        var txt = src ? src.textContent : "";
        if (txt) { if (badge.textContent !== txt) badge.textContent = txt; if (badge.hidden) badge.hidden = false; }
        else if (!badge.hidden) badge.hidden = true;
      }
      // the real button's own title carries the unread count ("3 new lorebook entries"), so the rail shows it too
      var rt = real ? (real.getAttribute("title") || "") : "";
      // The Pack is shut in a fight (inventory.js fightBlock): the rail icon dims and says why.
      if (id === "inventoryButton") {
        var shut = !!(window.InventoryPanel && window.InventoryPanel.fightBlock && window.InventoryPanel.fightBlock());
        b.classList.toggle("off", shut);
        if (b.getAttribute("aria-disabled") !== (shut ? "true" : null)) { if (shut) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled"); }
        rt = shut ? "Not in the middle of a fight." : (rt || "Pack");
      }
      if (rt && b.getAttribute("title") !== rt) b.setAttribute("title", rt);
    }
    syncTts();
    // the map button shows inside a dungeon run once something has been mapped. It does NOT show on the overworld (the user, 2026-11-02): there the page IS the map, and the button only re-centred it on you; the M key still does that.
    var mapBtn = rail.querySelector("[data-open=\"dungeonmap\"]"), mapLab = rail.querySelector(".rlabel[data-for=\"dungeonmap\"]");
    var haveMap = !!(window.DungeonMap && window.DungeonMap.available());
    if (mapBtn && mapBtn.hidden === haveMap) mapBtn.hidden = !haveMap;
    if (mapLab && mapLab.hidden === haveMap) mapLab.hidden = !haveMap;
    // the spellbook button shows as soon as the character knows anything castable (spellbook.js reads the slots; an item that grants a spell counts)
    var spBtn = rail.querySelector("[data-open=\"spellbook\"]"), spLab = rail.querySelector(".rlabel[data-for=\"spellbook\"]");
    // and stands down in a fight, where the battle bar casts (2026-12-24); the B key still opens the book to read
    var inFight = !!(window.stats && (window.stats.combat_engaged === true || window.stats.combat_engaged === "true"));
    var haveSpells = !inFight && !!(window.SpellBook && window.SpellBook.available());
    if (spBtn && spBtn.hidden === haveSpells) spBtn.hidden = !haveSpells;
    if (spLab && spLab.hidden === haveSpells) spLab.hidden = !haveSpells;
    // its badge: the spells, cantrips and invocations waiting to be chosen
    var spBadge = spBtn && spBtn.querySelector(".rbadge"), spN = haveSpells && window.SpellBook.waiting ? window.SpellBook.waiting() : 0;
    if (spBadge) { var spTxt = spN ? String(spN) : ""; if (spBadge.textContent !== spTxt) spBadge.textContent = spTxt; if (spBadge.hidden === !!spN) spBadge.hidden = !spN; }
    // the Training Manual's button shows once there is a feat, a weapon mastery or a skill with Expertise to show; its badge counts what is owed
    var tmBtn = rail.querySelector("[data-open=\"manual\"]"), tmLab = rail.querySelector(".rlabel[data-for=\"manual\"]");
    var haveManual = !!(window.TrainingManual && window.TrainingManual.available());
    if (tmBtn && tmBtn.hidden === haveManual) tmBtn.hidden = !haveManual;
    if (tmLab && tmLab.hidden === haveManual) tmLab.hidden = !haveManual;
    var tmBadge = tmBtn && tmBtn.querySelector(".rbadge"), tmN = haveManual ? window.TrainingManual.waiting() : 0;
    if (tmBadge) { var tmTxt = tmN ? String(tmN) : ""; if (tmBadge.textContent !== tmTxt) tmBadge.textContent = tmTxt; if (tmBadge.hidden === !!tmN) tmBadge.hidden = !tmN; }
    // the holdings button shows once the player owns a holding (holdingspanel.js)
    var hoBtn = rail.querySelector("[data-open=\"holdings\"]"), hoLab = rail.querySelector(".rlabel[data-for=\"holdings\"]");
    var haveHold = !!(window.HoldingsPanel && window.HoldingsPanel.available());
    if (hoBtn && hoBtn.hidden === haveHold) hoBtn.hidden = !haveHold;
    if (hoLab && hoLab.hidden === haveHold) hoLab.hidden = !haveHold;
    // its badge: the mounts a stable will soon keep or sell (holdingspanel.js alerts)
    var hoBadge = hoBtn && hoBtn.querySelector(".rbadge"), hoN = haveHold && window.HoldingsPanel.alerts ? window.HoldingsPanel.alerts() : 0;
    if (hoBadge) { var hoTxt = hoN ? String(hoN) : ""; if (hoBadge.textContent !== hoTxt) hoBadge.textContent = hoTxt; if (hoBadge.hidden === !!hoN) hoBadge.hidden = !hoN; }
    // room is reserved for the sidebar only while it is showing (it hides itself until the character exists)
    var sb = document.getElementById("statSidebar");
    var side = !!(sb && sb.style.display !== "none");
    if (document.documentElement.classList.contains("hasSidebar") !== side) document.documentElement.classList.toggle("hasSidebar", side);
    if (railToggle) {
      var lvlBtn = rail.querySelector(".rlevel");
      var hasAlert = railHidden && (!!(lvlBtn && !lvlBtn.hidden) || !!rail.querySelector(".rbadge:not([hidden])"));
      railToggle.classList.toggle("hasAlert", hasAlert);
      placeRailToggle();
    }
  }

  var queued = false;
  function queue() { if (!queued) { queued = true; window.requestAnimationFrame(function () { queued = false; sync(); }); } }

  // The window used to scroll, and the browser opened every new page at the top by itself. The story scrolls inside its frame now, and replacing its contents
  // keeps the old scroll position, so every page turn resets it. clearScreen is the engine's single page-turn entry point (ui.js).
  function resetStoryScroll() {
    var m = document.getElementById("main");
    if (m) m.scrollTop = 0;
  }
  function hookPageTurns() {
    var orig = window.clearScreen;
    if (typeof orig !== "function" || orig.__shellHooked) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      resetStoryScroll();
      return r;
    };
    wrapped.__shellHooked = true;
    window.clearScreen = wrapped;
  }

  // Double-clicking a choice takes it (choose and go), so a mouse player does not need the Next button. Single click still only selects; Enter and Space and the
  // Next button are unchanged. The Next button is looked up at the moment, because the engine rebuilds it on every page.
  document.addEventListener("dblclick", function (ev) {
    var row = ev.target && ev.target.closest ? ev.target.closest("#main .choice > div") : null;
    if (!row) return;
    var radio = row.querySelector("input[type=radio]");
    if (!radio || radio.disabled) return;
    radio.checked = true;
    var next = document.querySelector("#main button.next, #main .next");
    if (next) { ev.preventDefault(); next.click(); }
  });

  function start() {
    hookPageTurns();
    build();
    sync();
    window.addEventListener("resize", placeRailToggle);
    if (window.MutationObserver) new MutationObserver(queue).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "data-return", "title"] });
    window.setInterval(sync, 500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
