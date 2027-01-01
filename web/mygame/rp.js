/*
 * RP ENGINE (rp.js) -- mounts an inline roleplay console whenever a ChoiceScript page
 * contains a `[RP_SESSION:<id>]` marker paragraph.
 *
 * Connects to the MemPalace server (`server.py`) for:
 *   1. `/search` and `/bulk_sync` (per-thread vector/keyword memories)
 *   2. `/rp_generate` with `mode: "perchance"` (unrestricted Perchance AI via open tab)
 *      or `mode: "openrouter"` (direct OpenRouter models via `/get_free_models`)
 *      or `mode: "aistudio"` (an open Google AI Studio window, driven by tools/aistudio_bridge.user.js)
 *   3. Appends player & AI turns as real `<p>` elements in `#text` via `window.printParagraph`
 *      so the built-in Kokoro/Edge TTS Reader automatically reads new turns aloud.
 */
(function () {
  "use strict";

  var RP = window.RPEngine = window.RPEngine || {};
  var STORAGE_KEY = "cs_rp_settings_v1";
  var ACTIVE_SESSION_KEY = "cs_rp_active_session_v1";
  var MARKER_RE = /^\[RP_SESSION:([a-zA-Z0-9_-]+)\]$/;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function evalField(v, s) {
    return typeof v === "function" ? v(s) : (v || "");
  }

  function statsNow() {
    return window.stats || {};
  }

  function getServerUrl() {
    // Always read live from the Read Aloud (TTS) settings first, or same-origin when served from server.py (:5000 / ngrok), else http://127.0.0.1:5000
    try {
      var ttsInput = typeof document !== "undefined" && document.getElementById("ttsServerUrl");
      if (ttsInput && ttsInput.value && ttsInput.value.trim()) {
        return ttsInput.value.trim().replace(/\/+$/, "");
      }
      var ttsSaved = JSON.parse(localStorage.getItem("tts_reader_settings_v1") || "{}");
      if (ttsSaved && ttsSaved.serverUrl && ttsSaved.serverUrl.trim()) {
        return ttsSaved.serverUrl.trim().replace(/\/+$/, "");
      }
      if (typeof location !== "undefined" && /^https?:/i.test(location.protocol) && location.pathname.indexOf("/game") === 0) {
        return location.origin.replace(/\/+$/, "");
      }
    } catch (e) { }
    return "http://127.0.0.1:5000";
  }

  function loadSettings() {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { }
    return {
      mode: saved.mode || "auto", // "auto" (Perchance if worker connected, else OpenRouter), "perchance", "openrouter", "aistudio"
      model: saved.model || "baidu/ernie-5.5-flash-preview:free",
      // AUTO REPLY (2026-11-26): off, Send posts the player's turn without a reply (the last word before /end);
      // "Get reply" (or Send with an empty box) asks for one. Kept per browser, like the mode and model.
      playerVoice: saved.playerVoice !== false,
      autoReply: saved.autoReply !== false,
      // MODEL PICKER (2026-11-26): starred model ids, and the picker's last filter, sort and hide-banned choice.
      starredModels: Array.isArray(saved.starredModels) ? saved.starredModels : [],
      modelFilter: saved.modelFilter || "all",
      modelSort: saved.modelSort || "cost",
      hideBanned: saved.hideBanned !== false,
      hideModerated: saved.hideModerated === true
    };
  }

  var settings = loadSettings();
  function saveSettings() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch (e) { }
  }

  // Active session state for the current page
  var session = {
    active: false,
    id: null,
    originId: null,
    pageId: null,
    cfg: null,
    baseCfg: null,
    phase: "base",         // "base" | "escalated" (talk -> intimate) | "pillow_talk" (intimate -> locked-grade talk)
    escalated: false,
    escalatedAtTurn: 0,
    pendingEscalate: false,
    ateMeal: false,
    hadDrink: false,
    intimacyAudio: false,
    tab: null,             // the house bill (computeTab), for a talk scene with a menu
    outcomes: null,        // end-of-scene outcomes (meal, drink, slept, took, gave), reviewed before exit
    lockedEvalResult: null,
    sessionNonce: "",      // suffix on sticky session_id when system prompt switches phase so cache re-pins cleanly
    openingText: "",
    turns: [],        // [{ role: "user" | "ai", text: "...", pEls: [<p>, ...] }]
    advisedStarters: null, // optional [{ label, prompt }] from manual AI advice
    advisedBeats: null,    // optional [{ label, prompt }] from manual AI advice
    adviseSeq: 0,
    evalSeq: 0,
    evalResult: null,      // optional { rating, hits, misses, summary, fallback, modelLabel }
    evalBypass: false,
    memReviewSeq: 0,
    memReview: null,       // optional { status, text, error, model, memId, threadId, dateLabel, npcName, location, playerName, transcript, chunked, fromEval }
    memoryCommitted: false,
    sceneReady: false,     // true once AI emits [ACT_COMPLETE] or player runs /end
    naturalComplete: false,
    exitLabel: "",         // optional soft exit button label emitted by AI via [ACT_COMPLETE: ...]
    defaultNextLabel: "",  // baseline ChoiceScript Next button label captured on mount / escalation
    settled: false,        // a talk the AI ended: the composer is swapped for "Keep talking" (setSettled)
    triggerEval: null,
    triggerMemReview: null,
    boxEl: null,
    handleTurnAction: null,
    saveMemory: true, // whether to distill & save this visit to MemPalace on exit
    busy: false,
    workerConnected: false,
    freeModels: []
  };

  var pendingLoadedSession = null;

  function currentPageKey(sceneId) {
    var s = statsNow();
    return String(sceneId || "") + "::" + String(s.page_id !== undefined ? s.page_id : "") + "::" + String(s.intimate_encounters !== undefined ? s.intimate_encounters : "");
  }

  function buildActiveSessionPayload(draftText) {
    if (!session.active || !session.originId) return null;
    var cleanTurns = session.turns.map(function (t) {
      var c = { role: t.role, text: t.text };
      if (Array.isArray(t.sold) && t.sold.length) c.sold = t.sold.slice(0);
      return c;
    });
    return {
      key: session.pageId,
      id: session.originId,
      activeId: session.id,
      phase: session.phase || "base",
      escalated: !!session.escalated,
      escalatedAtTurn: Number(session.escalatedAtTurn) || 0,
      pendingEscalate: !!session.pendingEscalate,
      ateMeal: !!session.ateMeal,
      hadDrink: !!session.hadDrink,
      intimacyAudio: session.intimacyAudio,
      lockedEvalResult: session.lockedEvalResult || null,
      sessionNonce: session.sessionNonce || "",
      turns: cleanTurns,
      advisedStarters: Array.isArray(session.advisedStarters) ? session.advisedStarters : null,
      advisedBeats: Array.isArray(session.advisedBeats) ? session.advisedBeats : null,
      evalResult: session.evalResult || null,
      memReview: session.memReview ? {
        status: session.memReview.status,
        text: session.memReview.text || "",
        error: session.memReview.error || "",
        model: session.memReview.model || "",
        memId: session.memReview.memId || "",
        threadId: session.memReview.threadId || "",
        dateLabel: session.memReview.dateLabel || "",
        npcName: session.memReview.npcName || "",
        location: session.memReview.location || "",
        setting: session.memReview.setting || "",
        playerName: session.memReview.playerName || "",
        chunked: !!session.memReview.chunked,
        fromEval: !!session.memReview.fromEval,
        noMemory: !!session.memReview.noMemory,
        outcomes: session.memReview.outcomes || null
      } : null,
      sceneReady: !!session.sceneReady,
      naturalComplete: !!session.naturalComplete,
      exitLabel: session.exitLabel || "",
      settled: !!session.settled,
      saveMemory: session.saveMemory !== false,
      draft: typeof draftText === "string" ? draftText : ""
    };
  }

  function saveActiveSession(draftText) {
    var payload = buildActiveSessionPayload(draftText);
    if (!payload) return;
    try {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(payload));
    } catch (e) { }
  }

  function loadActiveSession(sceneId) {
    var curKey = currentPageKey(sceneId);
    if (pendingLoadedSession && typeof pendingLoadedSession === "object") {
      var staged = pendingLoadedSession;
      pendingLoadedSession = null;
      if (staged.key === curKey || staged.id === sceneId || staged.activeId === sceneId) {
        staged.key = curKey;
        try { localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(staged)); } catch (e) { }
        return staged;
      }
    }
    try {
      var raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || data.key !== curKey) return null;
      return data;
    } catch (e) {
      return null;
    }
  }

  function clearActiveSession() {
    pendingLoadedSession = null;
    try { localStorage.removeItem(ACTIVE_SESSION_KEY); } catch (e) { }
  }

  function exportActiveSession() {
    if (!session.active || !session.originId) return null;
    if (typeof document !== "undefined" && !document.getElementById("rpConsoleBox")) return null;
    var draft = "";
    try {
      var box = typeof document !== "undefined" && document.getElementById("rpConsoleBox");
      var ta = box && box.querySelector("textarea");
      if (ta && typeof ta.value === "string") draft = ta.value;
    } catch (e) { }
    return buildActiveSessionPayload(draft);
  }

  function prepareForSaveLoad(rpSnapshot) {
    // Drop live in-memory session state WITHOUT committing an abandoned RP to MemPalace.
    resetMemorySessionState();
    clearActiveSession();
    if (rpSnapshot && typeof rpSnapshot === "object" && (rpSnapshot.id || rpSnapshot.activeId)) {
      pendingLoadedSession = JSON.parse(JSON.stringify(rpSnapshot));
      try { localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(pendingLoadedSession)); } catch (e) { }
    }
  }

  function truthy(v) { return v === true || v === "true"; }

  function ensureWorldId(s) {
    if (!s.rp_world_id) {
      s.rp_world_id = "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }
    return s.rp_world_id;
  }

  function resolveThreadId(cfg, s) {
    if (!cfg || cfg.memory === false) return null;
    var base = evalField(cfg.threadId, s) || ("cs_" + cfg.id);
    var wid = ensureWorldId(s);
    return base + "_" + wid;
  }

  function getPlayerSummary(cfg, s, hasMemories) {
    var parts = [];
    var knowsName = cfg && (typeof cfg.knowsName === "function" ? cfg.knowsName(s) : truthy(cfg.knowsName));
    if (knowsName && s.name) {
      parts.push("Name: " + s.name);
    } else if (hasMemories) {
      parts.push("Name: Only known if recorded in past memories below; otherwise unknown");
    } else {
      parts.push("Name: Unknown (the player has not given a name)");
    }
    if (s.gender) parts.push("Gender: " + s.gender);
    if (s.age_desc) parts.push("Age: " + s.age_desc);
    else if (s.age) parts.push("Age: " + s.age);
    if (s.race_title || s.race) parts.push("Race: " + (s.race_title || s.race));
    if (s.build_desc || s.build) parts.push("Build: " + (s.build_desc || s.build));
    if (s.hair_eyes) parts.push("Hair & Eyes: " + s.hair_eyes);
    if (s.skin_tone) parts.push("Skin: " + s.skin_tone);

    // Physical condition from current vs max HP
    var hpCur = Number(s.hp_current), hpMax = Number(s.hp_max);
    if (hpMax > 0 && isFinite(hpCur)) {
      if (hpCur <= hpMax * 0.4) {
        parts.push("Condition: Visibly battered, bruised, and bloodied from recent fighting");
      } else if (hpCur < hpMax * 0.85) {
        parts.push("Condition: Carrying fresh scrapes and bruises from recent work");
      }
    }

    // Gear: either stripped/laid aside or worn. An escalated talk-to-intimate transition starts clothed so gear comes off naturally in prose;
    // otherwise the scene's own `undressed` wins, or its kind decides (SCENE_KINDS).
    var kindGear = sceneKind(cfg);
    var undressed = (cfg && cfg._escalatedFromTalk)
      ? false
      : ((cfg && cfg.undressed !== undefined) ? cfg.undressed !== false : (!kindGear || kindGear.undressed));
    var resolveLook = (window.RP_DATA_HELPERS && window.RP_DATA_HELPERS.resolveGearLook) || function () { return ""; };
    function gearLabelWithLook(id, slot, prose) {
      var p = String(prose || "").trim();
      var look = resolveLook(id, slot, s);
      if (!look) return p;
      if (!p) return look;
      // Avoid redundant "iron plate harness (overlapping iron plates...)" when look already starts with the exact prose
      if (look.toLowerCase().indexOf(p.toLowerCase()) === 0) return look;
      return p + " (" + look + ")";
    }
    function gearVisualOnly(id, slot, prose) {
      return resolveLook(id, slot, s) || String(prose || "").trim();
    }

    var primaryWeapon = (s.weapon_prose && s.equipped_weapon_id !== "none")
      ? gearLabelWithLook(s.equipped_weapon_id, "weapon", s.weapon_prose) : "";
    var secondaryWeapon = (s.sidearm_prose && s.equipped_sidearm_id && s.equipped_sidearm_id !== "none" && s.sidearm_prose !== "empty hand")
      ? gearLabelWithLook(s.equipped_sidearm_id, "sidearm", s.sidearm_prose) : "";
    var shieldId = truthy(s.shield_equipped) ? (s.equipped_shield_id && s.equipped_shield_id !== "none" ? s.equipped_shield_id : "shield") : "";
    var equippedShield = (shieldId && s.shield_prose && s.shield_prose !== "free off-hand")
      ? gearLabelWithLook(shieldId, "shield", s.shield_prose) : "";

    var lines = [];
    if (parts.length) lines.push(parts.join(" | "));

    if (undressed) {
      var laidWeapons = [];
      if (primaryWeapon) laidWeapons.push(primaryWeapon);
      if (secondaryWeapon) laidWeapons.push(secondaryWeapon);
      if (laidWeapons.length === 1) lines.push("Weapon laid nearby: " + laidWeapons[0]);
      else if (laidWeapons.length > 1) lines.push("Weapons laid nearby: " + laidWeapons.join("; "));
      if (equippedShield) lines.push("Shield laid nearby: " + equippedShield);
      if (s.armor_prose && s.equipped_armor_id !== "none") {
        lines.push("Armor removed: " + gearLabelWithLook(s.equipped_armor_id, "armor", s.armor_prose));
      }
    } else {
      var wearLines = [];
      var armorWorn = s.armor_prose && s.equipped_armor_id !== "none";
      if (armorWorn) {
        var isPlainClothes = (s.armor_type === "cloth") || /shirt|tunic|blouse|clothes|robe|dress|gown|doublet|coat|vest|cassock/i.test(String(s.armor_prose));
        if (isPlainClothes) {
          wearLines.push("- Clothes: " + gearVisualOnly(s.equipped_armor_id, "armor", s.armor_prose));
        } else {
          // The gear slots say nothing of what is under armor; state it so the AI does not invent luxury fabrics once armor comes off.
          wearLines.push("- Armor: " + gearLabelWithLook(s.equipped_armor_id, "armor", s.armor_prose) + ", over a plain linen shirt and trousers");
        }
      }
      if (s.cloak_prose && s.equipped_cloak_id && s.equipped_cloak_id !== "none") {
        wearLines.push("- Cloak: " + gearVisualOnly(s.equipped_cloak_id, "cloak", s.cloak_prose));
      }
      if (s.head_prose && s.equipped_head_id && s.equipped_head_id !== "none" && s.head_prose !== "bare head") {
        wearLines.push("- Head: " + gearVisualOnly(s.equipped_head_id, "head", s.head_prose));
      }
      if (s.feet_prose && s.equipped_feet_id && s.equipped_feet_id !== "none") {
        wearLines.push("- Boots: " + gearVisualOnly(s.equipped_feet_id, "feet", s.feet_prose));
      }
      var beltHands = [];
      if (s.waist_prose && s.equipped_waist_id && s.equipped_waist_id !== "none" && s.waist_prose !== "unbelted waist") {
        beltHands.push(gearVisualOnly(s.equipped_waist_id, "waist", s.waist_prose));
      }
      if (s.hands_prose && s.equipped_hands_id && s.equipped_hands_id !== "none") {
        beltHands.push(gearVisualOnly(s.equipped_hands_id, "hands", s.hands_prose));
      }
      if (beltHands.length) wearLines.push("- Belt & hands: " + beltHands.join("; "));
      var neckRings = [];
      if (s.neck_prose && s.equipped_neck_id && s.equipped_neck_id !== "none" && s.neck_prose !== "bare throat") {
        neckRings.push(gearVisualOnly(s.equipped_neck_id, "neck", s.neck_prose));
      }
      if (s.ring1_prose && s.equipped_ring1_id && s.equipped_ring1_id !== "none" && s.ring1_prose !== "bare finger") {
        neckRings.push(gearVisualOnly(s.equipped_ring1_id, "ring", s.ring1_prose));
      }
      if (s.ring2_prose && s.equipped_ring2_id && s.equipped_ring2_id !== "none" && s.ring2_prose !== "bare finger") {
        neckRings.push(gearVisualOnly(s.equipped_ring2_id, "ring", s.ring2_prose));
      }
      if (neckRings.length) wearLines.push("- Neck & rings: " + neckRings.join("; "));
      if (wearLines.length) {
        lines.push("Wearing:\n" + wearLines.join("\n"));
      }
      var arms = [];
      if (primaryWeapon) arms.push(primaryWeapon);
      if (secondaryWeapon) arms.push(secondaryWeapon);
      if (equippedShield) arms.push(equippedShield);
      if (arms.length) lines.push("Carried arms: " + arms.join("; "));
    }
    return lines.join("\n") || "A road-weary mercenary";
  }

  // The game's own calendar (calendar.txt): twelve star-sign months of 28 to 32 days, a seven-day week, years in IR.
  var CAL_MONTHS = [
    ["Aries", 30, "spring"], ["Taurus", 31, "spring"], ["Gemini", 32, "spring"],
    ["Cancer", 31, "summer"], ["Leo", 31, "summer"], ["Virgo", 31, "summer"],
    ["Libra", 31, "autumn"], ["Scorpio", 30, "autumn"], ["Sagittarius", 30, "autumn"],
    ["Capricorn", 28, "winter"], ["Aquarius", 30, "winter"], ["Pisces", 30, "winter"]
  ];
  var CAL_WEEK = ["Ironday", "Tideday", "Marketday", "Hearthday", "Forgeday", "Greyday", "Hallowday"];

  function currentClockMinutes(s) {
    if (!s) return null;
    if (s.clock_hour !== undefined && s.clock_hour !== null && s.clock_hour !== "" && !isNaN(Number(s.clock_hour))) {
      var h = Math.floor(Number(s.clock_hour));
      var m = (s.clock_minute !== undefined && s.clock_minute !== null && !isNaN(Number(s.clock_minute))) ? Math.floor(Number(s.clock_minute)) : 0;
      if (h >= 0 && h < 24 && m >= 0 && m < 60) return h * 60 + m;
    }
    var cm = String(s.clock_time || "").match(/^(\d{1,2}):(\d{2})$/);
    if (cm) {
      var h2 = parseInt(cm[1], 10), m2 = parseInt(cm[2], 10);
      if (h2 >= 0 && h2 < 24 && m2 >= 0 && m2 < 60) return h2 * 60 + m2;
    }
    return null;
  }

  function formatClock24(s) {
    var mins = currentClockMinutes(s);
    if (mins === null) return "";
    var h = Math.floor(mins / 60), m = mins % 60;
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  // Natural season progression from the game's 12-month calendar (e.g. "late autumn (winter about a month away)").
  function getSeasonProgressSummary(s) {
    var season = s.current_season ? String(s.current_season).toLowerCase() : "";
    var mNum = Number(s.calendar_month_num) || 0;
    if (mNum < 1 || mNum > 12) {
      var mName = String(s.calendar_month || "");
      for (var i = 0; i < CAL_MONTHS.length; i++) {
        if (CAL_MONTHS[i][0] === mName) { mNum = i + 1; break; }
      }
    }
    if (mNum < 1 || mNum > 12) return season;
    var mIdx = mNum - 1;
    var sIdx = Math.floor(mIdx / 3);
    var curSeason = CAL_MONTHS[mIdx][2];
    var nextSeason = ["summer", "autumn", "winter", "spring"][sIdx];
    var mLen = CAL_MONTHS[mIdx][1];
    var day = Math.max(1, Math.min(mLen, Number(s.calendar_day) || 15));
    var daysLeft = mLen - day;
    for (var k = mIdx + 1; k < (sIdx + 1) * 3; k++) {
      daysLeft += CAL_MONTHS[k][1];
    }
    if (daysLeft <= 7) return "the very end of " + curSeason + " (" + nextSeason + " only days away)";
    if (daysLeft <= 16) return "late " + curSeason + " (" + nextSeason + " a couple of weeks away)";
    if (daysLeft <= 35) return "late " + curSeason + " (" + nextSeason + " about a month away)";
    if (daysLeft <= 55) return "mid-" + curSeason + " (" + nextSeason + " roughly a month and a half away)";
    if (daysLeft <= 75) return "early-to-mid " + curSeason + " (" + nextSeason + " two months off)";
    return "early " + curSeason + " (" + nextSeason + " a full season away)";
  }

  // The date the way people in the game say it, plus an OOC [HH:MM] 24-hour reference so the AI knows exact hours passed.
  // Characters with noMortalCalendar (e.g. Fluralainn) omit mortal weekdays, month names, and Imperial years in narrator prompts,
  // while the advisor (speaking AS the mortal player) keeps the player's mortal date alongside the season's progression.
  function getCurrentDateSummary(s, cfg, isAdvisor) {
    var parts = [];
    var noCal = !!(cfg && truthy(cfg.noMortalCalendar));
    if (noCal && !isAdvisor) {
      var sp = getSeasonProgressSummary(s);
      if (sp) parts.push(sp);
    } else {
      var dow = s.day_of_week ? s.day_of_week + ", " : "";
      var seasonLabel = noCal ? getSeasonProgressSummary(s) : (s.current_season ? String(s.current_season).toLowerCase() : "");
      if (s.calendar_date) parts.push(dow + "the " + s.calendar_date + (seasonLabel ? " (" + seasonLabel + ")" : ""));
      else parts.push("Day " + (Number(s.campaign_day) || 1) + (s.day_of_week ? " (" + s.day_of_week + ")" : "") + (seasonLabel ? " (" + seasonLabel + ")" : ""));
    }
    var HOURS = { "Pre-Dawn": "before dawn, still dark", "Morning": "morning", "Midday": "midday", "Afternoon": "afternoon", "Dusk": "dusk, the light going", "Night": "night" };
    var clock24 = formatClock24(s);
    if (s.time_period) {
      var tod = HOURS[s.time_period] || String(s.time_period).toLowerCase();
      parts.push(clock24 ? (tod + " [" + clock24 + "]") : tod);
    } else if (clock24) {
      parts.push("[" + clock24 + "]");
    }
    if (s.weather) parts.push("weather: " + String(s.weather).toLowerCase());
    return parts.join(" · ");
  }

  // How people in this world count time, so the AI never reaches for January or Monday, and answers a "what month is it?" correctly.
  // IR is the Imperial Reckoning, the Meridian Empire's year count (lorebook-data.js imperial_reckoning, confirmed by the designer 2026-11-25).
  // CALENDAR & COIN (2026-11-25): a two-line core goes in every system prompt; the month list and the week, and the coins,
  // join the turn's context only when what is being said touches them (calendarTriggered / coinTriggered).
  function getCalendarCore(s, cfg, isAdvisor) {
    var noCal = !!(cfg && truthy(cfg.noMortalCalendar));
    if (noCal && !isAdvisor) {
      return "- She does not keep mortal calendars: she feels the turning of the seasons directly (how deep the season is and how near the next one lies through sap, leaf-fall, frost, sun, and moons), and never uses mortal weekdays, month names, or Imperial years (nor real-world ones like January or Monday). Any [HH:MM] or (HH:MM) clock timestamps in NOW or past memories are out-of-character reference only so you know how many hours passed — characters never say clock digits aloud.";
    }
    var year = s.calendar_year || "428";
    var lines = [
      "- Months and weekdays have their own names here; never use real-world ones (no January, no Monday). Nobody owns a clock: time goes by the light, meals and bells. Any [HH:MM] or (HH:MM) clock timestamps in NOW or past memories are out-of-character reference only so you know how many hours passed — characters never say clock digits aloud.",
      "- The year is " + year + " IR, the Imperial Reckoning: the old Meridian Empire's count of years, still used though its legions left about thirty years ago. Ordinary folk say 'this year' or 'the year " + year + "'."
    ];
    if (noCal && isAdvisor) {
      lines.push("- Note: the player knows mortal weekdays and dates, but " + companionRef(cfg, s) + " does NOT keep mortal calendars — she measures time by the turning of the seasons, frost, sap, sun, and moons, so never ask her about mortal weekdays (like Hearthday or Marketday) as if she tracks them.");
    }
    return lines.join("\n");
  }
  function getCalendarDetail(s) {
    var cur = String(s.calendar_month || "");
    var idx = -1;
    for (var i = 0; i < CAL_MONTHS.length; i++) if (CAL_MONTHS[i][0] === cur) idx = i;
    var bySeason = ["spring", "summer", "autumn", "winter"].map(function (season) {
      return CAL_MONTHS.filter(function (m) { return m[2] === season; }).map(function (m) { return m[0]; }).join(", ") + " (" + season + ")";
    }).join("; ");
    var lines = ["- The months, in order, each about thirty days: " + bySeason + "."];
    if (idx >= 0) {
      var prev = CAL_MONTHS[(idx + 11) % 12][0], next = CAL_MONTHS[(idx + 1) % 12][0];
      lines.push("- This month is " + cur + "; last month was " + prev + ", next is " + next + ".");
    }
    lines.push("- The week: " + CAL_WEEK.join(", ") + ". Hallowday is the rest day." + (s.day_of_week ? " Today is " + s.day_of_week + "." : ""));
    return lines.join("\n");
  }
  var COIN_LINE = "- Coin: copper bits; a silver mark is 10 bits; a gold crown is 10 marks.";
  var CALENDAR_WORDS = new RegExp("\\b(" + CAL_MONTHS.map(function (m) { return m[0]; }).concat(CAL_WEEK,
    ["month", "months", "week", "weeks", "weekday", "season", "seasons", "spring", "summer", "autumn", "winter", "year", "years",
      "date", "tomorrow", "yesterday", "days", "calendar", "rest day", "how long", "when"]).join("|") + ")\\b", "i");
  var COIN_WORDS = /\b(coin|coins|copper|coppers|bits?|silver|marks?|gold|crowns?|price|prices|cost|costs|pay|paid|pays|wage|wages|money|purse|buy|bought|sell|sold|cheap|dear)\b/i;
  function calendarTriggered(focusParts) {
    return (focusParts || []).some(function (p) { return CALENDAR_WORDS.test(String(p || "")); });
  }
  function coinTriggered(focusParts) {
    return (focusParts || []).some(function (p) { return COIN_WORDS.test(String(p || "")); });
  }

  function formatMemoryDateLabel(s, cfg) {
    var dayNum = Number(s.campaign_day) || 1;
    var tp = s.time_period ? " " + s.time_period : "";
    var clock24 = formatClock24(s);
    var clk = clock24 ? " (" + clock24 + ")" : "";
    if (cfg && truthy(cfg.noMortalCalendar)) {
      var sp = getSeasonProgressSummary(s);
      var seasOnly = sp ? " (" + sp.split(" (")[0] + ")" : (s.current_season ? " (" + String(s.current_season).toLowerCase() + ")" : "");
      // "Day 25, Dusk (19:00) (late autumn)": keeps Day N and (HH:MM) for elapsed-time math without leaking mortal weekdays/months/years.
      return "Day " + dayNum + (tp ? "," + tp : "") + clk + seasOnly;
    }
    var dow = s.day_of_week ? ", " + s.day_of_week : "";
    var seas = s.current_season ? " (" + s.current_season + ")" : "";
    var date = s.calendar_date ? ", the " + s.calendar_date : "";
    // "Day 10, Ironday Night (22:15), the 14th of Scorpio, 428 IR (Autumn)": exact 24h time sits with time of day.
    return "Day " + dayNum + dow + tp + clk + date + seas;
  }

  /**
   * Approximate token count from average BPE/SentencePiece density (~3.8 chars/token).
   * Used by the scaling slicer when Perchance's in-tab tokenizer is outside this frame.
   */
  function estimateTokens(text) {
    var s = String(text || "");
    if (!s) return 0;
    return Math.ceil(s.length / 3.8);
  }

  function isFreeOpenRouterModel(modelId) {
    var mid = String(modelId || "");
    var low = mid.toLowerCase();
    if (low.indexOf(":free") !== -1) return true;
    var list = session.freeModels || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === mid) return !!list[i].is_free;
    }
    return false;
  }

  /** Perchance and AI Studio pick their own model, so the OpenRouter model chip is hidden for them. */
  function usesOwnModel(mode) {
    return mode === "perchance" || mode === "aistudio";
  }

  /**
   * Mirror Perchance's SCALING_SLICER / PF_HARD_MAX context ceilings (0.82 safety factor).
   */
  function getTokenBudget(mode, modelId) {
    var isRemote = mode === "openrouter";
    var isFree = isRemote && isFreeOpenRouterModel(modelId);
    // AI Studio's Gemini models take far more than this; 28000 keeps the pasted prompt a sane size.
    var ceiling = mode === "aistudio" ? 28000 : isRemote ? (isFree ? 28000 : 18300) : 8415;
    return {
      ceiling: ceiling,
      hardMax: Math.floor(ceiling * 0.82)
    };
  }

  /**
   * Trim the oldest turns one by one only when the full assembled prompt exceeds hardMax.
   * No static turn count: all turns fit unless the active model's token budget is full.
   */
  function fitTurnsToTokenBudget(turns, buildFullPromptFn, opts) {
    var arr = Array.isArray(turns) ? turns : [];
    if (!arr.length) return [];
    var o = opts || {};
    var budget = o.hardMax || getTokenBudget(o.mode, o.modelId).hardMax;
    var minKeep = typeof o.minKeep === "number" ? Math.min(o.minKeep, arr.length) : Math.min(2, arr.length);
    var slice = arr.slice(0);
    while (slice.length > minKeep && estimateTokens(buildFullPromptFn(slice)) > budget) {
      slice.shift();
    }
    return slice;
  }

  function parseRolledProfile(s) {
    if (!s) return null;
    if (typeof window !== "undefined" && window.RP_DATA_HELPERS && window.RP_DATA_HELPERS.parseGenericProfile) {
      return window.RP_DATA_HELPERS.parseGenericProfile(s);
    }
    if (!s.corve_generic_profile || typeof s.corve_generic_profile !== "string") return null;
    try {
      var obj = JSON.parse(s.corve_generic_profile);
      return obj && Array.isArray(obj.kinks) ? obj : null;
    } catch (e) {
      return null;
    }
  }

  /*
   * SCENE KINDS (2026-11-25). A scene's `kind` (rp-data.js RP_DATA; "intimate" when left out) picks the narrator's
   * opening line and rules, the helper's suggestion styles, whether the player is undressed by default, and the grader.
   *   role          the narrator prompt's first line
   *   rules(cfg,s)  extra narrator rules after the shared voice rules (graded: true when the scene has a hidden profile)
   *   advisorRole, advisorVariety, advisorLabels   the suggestion helper's prompt
   *   undressed     default for a scene that does not set `undressed` itself
   *   grader        "intimate" (the four-part score against her hidden profile) or null (no grade; Next shows at once,
   *                 and the hidden profile is neither sent nor graded)
   * A new kind (a radiant job, a market haggle) is a new entry here plus scenes that name it.
   */
  var SCENE_KINDS = {
    intimate: {
      role: "You are narrating an interactive, uncensored roleplay scene inside a gritty low-fantasy RPG.",
      rules: function (cfg, s, graded) {
        var audioRule = "- AUDIO: End replies with space-separated tags only for changes you narrate. Independent loops start off and persist until changed. Stop each when it ceases. " +
          "[BREATHING_SOFT] [BREATHING_HEAVY] [BREATHING_OFF] for audible breathing. [KISSING_ON] [KISSING_OFF] for sustained kissing. " +
          (cfg.bedFrame ? "[BED_CREAK_SLOW] [BED_CREAK_FAST] [BED_CREAK_OFF] for low creaks or [BED_SQUEAK_SLOW] [BED_SQUEAK_FAST] [BED_SQUEAK_OFF] for higher squeaks. Only during bed movement. " : "") +
          "Control moans independently. Start only the voice actually heard and stop it when it falls silent. " +
          "[FEMALE_MOANS_ON] [FEMALE_MOANS_OFF] and [MALE_MOANS_ON] [MALE_MOANS_OFF]. ON starts soft. Replace ON with SOFT, INTENSE or MUFFLED to set intensity. " +
          "[BODY_SLAP_SLOW] [BODY_SLAP_FAST] [BODY_SLAP_OFF] for repeated audible skin-on-skin body contact only, never a single strike. " +
          "[PACE_SLOWER] [PACE_FASTER] adjust ongoing body contact, bed and kissing loops by one step. [PACE_NORMAL] resets speed. " +
          "For one isolated sound use [SFX_KISS] or [SFX_GASP] (companion). No tags in ordinary conversation except to stop loops.";
        if (!graded) return [audioRule];
        return [
          "- ATTENTIVE RECIPROCITY: " + (evalField(cfg.reciprocity, s) || "Remember the player is a paying guest she genuinely wants to leave thoroughly spent and satisfied.") + " Her Kinks, Dislikes, and Traits shape HOW she enjoys the encounter and how she responds—they do NOT make her a passive or entitled receiver. She takes active physical initiative with her own hands, mouth, hips, and rhythm to pleasure the player, and rewards the player eagerly whenever they read her cues well.",
          "- LIVE PREFERENCE & DISLIKE CUES: When untouched or between beats, weave subtle physical invitations toward one of her Kinks. STRICT BOUNDARY RULE: If the player triggers one of her Dislikes, she MUST visibly resist right away in-character (stiffen, catch or push their hands off, recoil, or give a sharp quiet warning)—never reward or eagerly escalate through an active Dislike unless they soften or adjust. If the player asks in-character what she wants, let her answer authentically according to her traits (candid if Candid/Bold, teasingly reserved if Guarded/Stubborn).",
          "- PACING & CLIMAX SIGNAL: Do NOT rush to finish early. Do NOT emit the completion tag merely because SHE has climaxed—if she finishes first, she should naturally shift her focus to bringing the player to release too. End a reply with the tag [ACT_COMPLETE] only once the PLAYER ('you') has genuinely reached climax and the scene is settling into afterglow, or the player clearly winds the encounter down; never earlier. You may optionally put a soft, natural 2-5 word exit button phrase matching how the scene actually closes inside the tag (e.g. [ACT_COMPLETE: Drift off to sleep…], [ACT_COMPLETE: Linger in the quiet…], [ACT_COMPLETE: Dry off by the hearth…], or [ACT_COMPLETE: Gather your gear and go…]), or use plain [ACT_COMPLETE].",
          audioRule
        ];
      },
      advisorRole: "You are a roleplay co-writer drafting ready-to-send in-character replies for the player ('You') in an uncensored, gritty low-fantasy scene.",
      advisorVariety: "- Offer 4 genuinely distinct responses shaped by this exact moment—each taking a different intent, tone, or angle drawn naturally from what the companion just said or did, her personality and cues, and the player's character. Never force fixed archetypes or repeat the same formula across turns.",
      undressed: true,
      grader: "intimate"
    },
    talk: {
      role: "You are narrating an interactive roleplay scene inside a gritty low-fantasy RPG. This scene is a conversation, not a bedroom scene.",
      rules: function (cfg, s) {
        if (cfg && cfg._pillowTalk) {
          return [
            "- POST-INTIMACY AFTERGLOW CONVERSATION: They have just finished being intimate and are resting together in quiet, easy afterglow. Keep the scene to relaxed talk, small affectionate gestures, and the quiet room around them. The companion speaks like a person, never like a guidebook, and does NOT push into another sexual round.",
            "- SCENE END: End a reply with the tag [ACT_COMPLETE] once the talk reaches a natural close or the player takes their leave; never earlier. You may optionally put a soft 2-5 word exit button phrase matching how the scene ends inside the tag (e.g. [ACT_COMPLETE: Drift off to sleep…] or [ACT_COMPLETE: Step out into the lane…]), or use plain [ACT_COMPLETE]."
          ];
        }
        // SCENE SCOPE (2026-11-28): where the talk happens and how the game closes it (rp-data.js sceneScope), and what
        // [ACT_COMPLETE] does in a talk: it settles the console and shows the scene's exit, so the reply that carries it is the
        // last one unless the player chooses to keep talking.
        var scope = evalField(cfg && cfg.sceneScope, s);
        var talkEnd = "- SCENE END: You decide when this talk is over. End a reply with the tag [ACT_COMPLETE] once the talk reaches a natural close or the player takes their leave; never earlier. You may optionally put a soft 2-5 word exit button phrase matching how the visit ends inside the tag (e.g. [ACT_COMPLETE: Step out into the lane…] or [ACT_COMPLETE: Linger a moment longer…]), or use plain [ACT_COMPLETE]. That tag ends the scene: the game then offers the player the way out and writes the parting itself, so that reply leaves her where she is, without seeing the player out, tidying up or leaving the room.";
        var scopeLines = scope ? ["- SCENE SCOPE: " + scope, talkEnd] : [talkEnd];
        scopeLines = scopeLines.concat(menuPromptLines(cfg, s));
        scopeLines = scopeLines.concat(exchangePromptLines(cfg, s));
        scopeLines = scopeLines.concat(tradeTipPromptLines(cfg, s));
        var esc = resolveEscalation(cfg, s);
        if (esc && esc.allowed) {
          return [
            "- A CONVERSATION (OPEN TO ESCALATION): Begin grounded in talk, small actions, and the room around you. The companion has her own wants and moods: she can disagree, tease, banter, flirt warmly, ask the player things back, or lean close. She speaks like a person, never like a guidebook.",
            "- ESCALATION SIGNAL: She is open to taking things further tonight. Do NOT coldly shut down flirtation or advances. If the player clearly initiates sex or invites her to bed (and she is willing in character), let her respond warmly and make her interest clear (pulling them toward the bed or barring the door), and end that reply with the tag [ESCALATE_INTIMATE]. Keep prose out of explicit sex until the transition occurs."
          ].concat(scopeLines);
        }
        var boundary = (esc && esc.reasonNotNow)
          ? esc.reasonNotNow
          : "If the player pushes toward full sex, she answers naturally in character (teasing, naming another time, or simply declining for now) without turning weirdly cold, and the scene stays a conversation.";
        return [
          "- A CONVERSATION: keep to talk, small actions and the room around you. The companion has her own wants and moods: she can disagree, tease, flirt warmly in character, change the subject, ask the player things back, or fall quiet. She speaks like a person, never like a guidebook.",
          "- BOUNDARY FOR THIS VISIT: " + boundary
        ].concat(scopeLines);
      },
      advisorRole: "You are a roleplay co-writer drafting ready-to-send in-character replies for the player ('You') in a gritty low-fantasy conversation scene.",
      advisorVariety: "- Offer 4 genuinely distinct responses shaped by this exact moment—each taking a different intent, tone, or angle drawn naturally from what the companion just said or did, her mood and personality, and the player's character. Never force fixed archetypes or repeat the same formula across turns.",
      undressed: false,
      grader: null
    }
  };

  function resolveHospitality(cfg, s) {
    if (!cfg || !cfg.hospitality || typeof cfg.hospitality !== "object") return null;
    var h = cfg.hospitality;
    var meal = typeof h.meal === "function" ? !!h.meal(s) : !!h.meal;
    var drink = typeof h.drink === "function" ? !!h.drink(s) : !!h.drink;
    var sleep = typeof h.sleep === "function" ? !!h.sleep(s) : !!h.sleep;
    var wash = typeof h.wash === "function" ? !!h.wash(s) : !!h.wash;
    if (!meal && !drink && !sleep && !wash) return null;
    return { meal: meal, drink: drink, sleep: sleep, wash: wash };
  }

  function resolveSceneOutcomesSpec(baseCfg, curCfg, s) {
    var hBase = resolveHospitality(baseCfg, s);
    var hCur = (curCfg && curCfg !== baseCfg) ? resolveHospitality(curCfg, s) : null;
    var hosp = null;
    if (hBase || hCur) {
      hosp = {
        meal: !!((hBase && hBase.meal) || (hCur && hCur.meal)),
        drink: !!((hBase && hBase.drink) || (hCur && hCur.drink)),
        sleep: !!((hBase && hBase.sleep) || (hCur && hCur.sleep)),
        wash: !!((hBase && hBase.wash) || (hCur && hCur.wash))
      };
      if (!hosp.meal && !hosp.drink && !hosp.sleep && !hosp.wash) hosp = null;
    }
    var ex = resolveExchange(baseCfg, s);
    var tip = resolveTradeTip(baseCfg, s);
    var activeTip = (tip && !tip.onCooldown) ? tip : null;
    var time = resolveAdaptiveTime(baseCfg, s);
    if (!hosp && !ex && !activeTip && !time) return null;
    return { hosp: hosp, ex: ex, tip: activeTip, time: time };
  }

  /*
   * ADAPTIVE RP TIME SPENT (2026-12-15). Keeps each scene's existing base entry duration untouched (30m or 60m)
   * and suggests extra minutes from user turn count (editable in Scene Outcomes; defaults to 0 on any fallback
   * or when slept is checked). equipment.txt rp_apply_extra_time applies it once on *_after.
   */
  function resolveAdaptiveTime(cfg, s) {
    if (!cfg || cfg.kind !== "talk" || cfg.adaptiveTime === false || cfg.id === "lyra_afterglow") return null;
    var baseMin = Number(cfg.baseMinutes) === 30 ? 30 : 60;
    var options = baseMin === 30
      ? [
        { extra: 0, label: "Short (~30 min)" },
        { extra: 30, label: "Normal (~1 hour)" },
        { extra: 90, label: "Long (~2 hours)" }
      ]
      : [
        { extra: 0, label: "Normal (~1 hour)" },
        { extra: 60, label: "Long (~2 hours)" },
        { extra: 120, label: "Very long (~3 hours)" }
      ];
    return { baseMinutes: baseMin, options: options };
  }

  function suggestExtraMinutes(timeSpec, userTurnCount) {
    if (!timeSpec) return 0;
    var n = Math.max(0, Number(userTurnCount) || 0);
    if (timeSpec.baseMinutes === 30) {
      if (n >= 14) return 90;
      if (n >= 6) return 30;
      return 0;
    }
    if (n >= 20) return 120;
    if (n >= 10) return 60;
    return 0;
  }

  /*
   * LIVE TRADE TIP (2026-12-15). A talk scene with `tradeTip: { fromKey, cooldownVar, cooldownDays, note }`
   * queries window.TradeBook + window.World dynamically for the nearest neighboring open market the player
   * does not hold in stats.trade_seen (never the current settlement, and automatically picks up any new
   * markets or trade goods with zero manual lists). Confirmed in Scene Outcomes at exit; equipment.txt
   * rp_settle_trade_tip writes the fresh prices into stats.trade_seen and stamps the cooldown day.
   */
  function resolveTradeTip(cfg, s) {
    var raw = cfg && cfg.tradeTip;
    if (typeof raw === "function") raw = raw(s);
    if (!raw || typeof raw !== "object") return null;
    var fromKey = typeof raw.fromKey === "function" ? raw.fromKey(s) : raw.fromKey;
    if (!fromKey) return null;
    var cooldownVar = raw.cooldownVar ? String(raw.cooldownVar) : "";
    var cooldownDays = Math.max(0, Number(raw.cooldownDays !== undefined ? raw.cooldownDays : 3) || 0);
    var today = Math.max(1, Number(s && s.campaign_day) || 1);
    var lastDay = cooldownVar ? (Number(s && s[cooldownVar]) || 0) : 0;
    var onCooldown = cooldownDays > 0 && lastDay > 0 && (today - lastDay) < cooldownDays;
    var G = typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : {});
    var TB = G.TradeBook || null;
    var Wd = G.World || null;
    var MD = G.MARKET_DEFS || null;
    var TD = G.TRADE_DATA || null;
    if (!TB || !TB.parseSeen || !TB.choose) return null;
    var seen = TB.parseSeen(s && s.trade_seen, today);
    var picks = TB.choose(seen, fromKey, 1);
    if (!picks || !picks.length) return null;
    var pick = picks[0];
    var key = pick.key;
    var place = TB.placeName ? TB.placeName(key) : key;
    var line = TB.tidbit ? TB.tidbit(key, today, s || {}) : "";
    if (!line && Wd && Wd.derive && MD && MD[key]) {
      var seed = Number(s && s.world_seed) || 1;
      var def = Wd.derive(MD[key], today, seed);
      var items = (TD && TD.items) || {};
      var bestId = "";
      var bestMove = 0;
      Object.keys(def.goods || {}).sort().forEach(function (id) {
        var g = def.goods[id];
        if (!g || g.fixed || g.unstocked || !items[id]) return;
        var r = Number(g.worldRatio) || 1;
        var move = Math.log(r > 0 ? r : 1);
        if (Math.abs(move) > Math.abs(bestMove)) { bestMove = move; bestId = id; }
      });
      if (bestId && Math.abs(bestMove) >= 0.08) {
        var nm = String(items[bestId].title || bestId).toLowerCase();
        line = bestMove > 0
          ? ("At " + place + ", the price of " + nm + " is running high right now.")
          : ("At " + place + ", the price of " + nm + " is running low right now.");
      } else {
        line = "Wagoners coming through from " + place + " have been trading fresh road prices.";
      }
    }
    return {
      fromKey: fromKey,
      cooldownVar: cooldownVar,
      cooldownDays: cooldownDays,
      onCooldown: onCooldown,
      key: key,
      place: place,
      mode: pick.mode,
      line: line,
      note: raw.note ? String(raw.note) : ""
    };
  }

  function tradeTipPromptLines(cfg, s) {
    var raw = cfg && cfg.tradeTip;
    if (typeof raw === "function") raw = raw(s);
    if (!raw || typeof raw !== "object") return [];
    var note = raw.note ? String(raw.note) : "";
    return [
      "- ROAD & MARKET WORD: She hears fresh prices and road news from nearby settlements" +
      (note ? " (" + note + ")" : "") +
      ". If this turn's context includes a trade tip she heard, she may share it naturally in character if talk turns to roads, prices, or business — never as a guidebook recital or game prompt, and never invent market prices that are not in this turn's context."
    ];
  }

  /*
   * HOUSE MENU (2026-12-04). A talk scene with `menu` (rp-data.js: [{ id, name, type "food"|"drink", price, desc }]) sells
   * from it. The system prompt lists the menu; each turn's context gives the player's tab and what they have left to spend;
   * a reply that serves an item ends with [SOLD: <id>]. The bill is worked out from the turns themselves (each AI turn
   * keeps the ids it sold), so a deleted or regenerated reply takes its sales with it. An item is billed only if it fits
   * the purse; one that does not is refused, and the next turn tells the AI. rp_tab_cost, rp_tab_food and rp_tab_drink
   * (the last of each, by id) and rp_tab_summary go to the game, and the scene's after label pays the bill
   * (economy.txt rp_settle_tab; each id's effect is in economy.txt tavern_menu_item).
   */
  function resolveMenu(cfg, s) {
    var m = cfg && cfg.menu;
    if (typeof m === "function") m = m(s);
    return Array.isArray(m) && m.length ? m : null;
  }

  function purseCopper(s) {
    return (Number(s && s.gold) || 0) * 100 + (Number(s && s.silver) || 0) * 10 + (Number(s && s.copper) || 0);
  }

  function formatCopper(n) {
    return n === 1 ? "1 copper bit" : n + " copper bits";
  }

  function menuKey(v) {
    return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  }

  function menuItemFor(menu, ref) {
    var key = menuKey(ref);
    for (var i = 0; i < menu.length; i++) {
      if (menu[i] && (menu[i].id === key || menuKey(menu[i].name) === key)) return menu[i];
    }
    return null;
  }

  function computeTab(menu, turns, purse) {
    var tab = { cost: 0, food: "", drink: "", counts: {}, order: [], lastSold: [], lastRefused: [], summary: "" };
    var list = Array.isArray(turns) ? turns : [];
    var lastAi = -1;
    list.forEach(function (t, i) { if (t && t.role === "ai") lastAi = i; });
    list.forEach(function (t, i) {
      if (!t || t.role !== "ai" || !Array.isArray(t.sold)) return;
      t.sold.forEach(function (ref) {
        var item = menuItemFor(menu, ref);
        if (!item) return;
        var price = Math.max(0, Number(item.price) || 0);
        if (tab.cost + price > purse) {
          if (i === lastAi) tab.lastRefused.push(item);
          return;
        }
        tab.cost += price;
        if (!tab.counts[item.id]) { tab.counts[item.id] = 0; tab.order.push(item); }
        tab.counts[item.id] += 1;
        if (item.type === "food") tab.food = item.id; else tab.drink = item.id;
        if (i === lastAi) tab.lastSold.push(item);
      });
    });
    tab.summary = tab.order.map(function (it) {
      return it.name + (tab.counts[it.id] > 1 ? " \u00d7" + tab.counts[it.id] : "");
    }).join(", ");
    return tab;
  }

  // Works the tab out again from the turns and hands it to the game. Call after any change to the turns.
  function syncTab(cfg) {
    var s = statsNow();
    var menu = resolveMenu(cfg, s);
    if (!menu) { session.tab = null; return null; }
    var tab = computeTab(menu, session.turns, purseCopper(s));
    session.tab = tab;
    s.rp_tab_cost = tab.cost;
    s.rp_tab_food = tab.food || "none";
    s.rp_tab_drink = tab.drink || "none";
    s.rp_tab_summary = tab.summary;
    return tab;
  }

  function menuPromptLines(cfg, s) {
    var menu = resolveMenu(cfg, s);
    if (!menu) return [];
    var hosp = resolveHospitality(cfg, s);
    var listed = menu.map(function (it) {
      return it.name + " [id " + it.id + "] (" + it.type + ", " + formatCopper(Number(it.price) || 0) + "): " + it.desc;
    }).join("; ");
    return [
      "- HOUSE MENU (prices in copper bits; 10 bits make a silver mark): " + listed + ". Nothing else is sold here, and nothing on it is given away" + (hosp && hosp.drink ? ", apart from the drink already poured for the player when the scene began, which is on the house" : "") + ".",
      "- SALE TAG: Only when the player orders something on the menu and can pay for it (this turn's context says what they have left to spend), she takes the coin and serves it, and that reply ends with [SOLD: <id>] once for each item served (two mugs: [SOLD: ridge_ale] [SOLD: ridge_ale]). Never tag what the player did not order or she did not serve. If the player cannot pay, she does not serve it and says so."
    ];
  }

  /*
   * ITEM EXCHANGE & END-OF-SCENE OUTCOMES (2026-12-14).
   * Nothing is parsed or applied live during chat (so deleting, editing, or regenerating turns never desyncs inventory,
   * meals, or sleep). Instead, when the player exits to the Review step, one lightweight end-of-scene check inspects the
   * final transcript for enabled outcomes (`ate_meal`, `had_drink`, `slept`, `took`, `gave`), validates them against live
   * pack ownership (excluding worn gear and keep-tagged items via `window.Discard`), cooldown, and favor credit, and displays
   * an editable "Scene Outcomes" strip on the Review card. Confirmed values are written to `window.stats` right before
   * advancing onto the `*_after` ChoiceScript page (`equipment.txt rp_settle_exchange`).
   */
  function tradeCatalogItem(id) {
    var td = typeof window !== "undefined" && window.TRADE_DATA && window.TRADE_DATA.items;
    return (td && td[id]) || null;
  }

  function exchangeItemInfo(entry) {
    if (!entry || !entry.id) return null;
    var id = String(entry.id);
    var cat = tradeCatalogItem(id);
    var title = entry.title || (cat && cat.title) || entry.name || (cat && cat.name) || id;
    var name = entry.name || (cat && cat.name) || String(title).toLowerCase();
    var rawVal = Number(entry.value) || (cat && Number(cat.retail)) ||
      (cat && cat.sell && (Number(cat.sell.herbalistPiece) || Number(cat.sell.smithPiece) || Number(cat.sell.gamePiece) || Number(cat.sell.pawnFixed))) || 1;
    return {
      id: id,
      title: title,
      name: name,
      unitValue: Math.max(1, Math.round(rawVal)),
      max: Math.max(1, Number(entry.max) || 1),
      tier: entry.tier === "earned" ? "earned" : "token",
      ask: !!entry.ask,
      bypassCooldown: !!entry.bypassCooldown,
      cue: entry.cue || "",
      when: typeof entry.when === "function" ? entry.when : null
    };
  }

  function giveableCopies(id, s) {
    var st = s || {};
    var D = typeof window !== "undefined" ? window.Discard : null;
    if (D && typeof D.status === "function") {
      var dr = D.status(id, st);
      if (dr && (dr.code === "keep" || dr.code === "story" || dr.code === "unknown")) return 0;
    }
    var cat = tradeCatalogItem(id);
    var owned = 0;
    if (!cat) {
      owned = truthy(st["has_" + id]) ? 1 : 0;
    } else if (cat.kind === "salvage" && cat.sell && cat.sell.countVar) {
      owned = Math.max(0, Number(st[cat.sell.countVar]) || 0);
    } else if (truthy(st["has_" + id])) {
      owned = 1 + (cat.stack ? Math.max(0, Number(st["spare_" + id]) || 0) : 0);
    }
    if (owned > 0 && (!cat || cat.kind !== "salvage") && D && typeof D.worn === "function" && D.worn(id, st)) {
      owned = Math.max(0, owned - 1);
    }
    return owned;
  }

  function resolveExchange(cfg, s) {
    if (!cfg || sceneKind(cfg) !== SCENE_KINDS.talk || cfg._pillowTalk) return null;
    var ex = cfg.exchange;
    if (typeof ex === "function") ex = ex(s);
    if (!ex || typeof ex !== "object") return null;
    var st = s || {};
    var takes = (Array.isArray(ex.takes) ? ex.takes : []).map(exchangeItemInfo).filter(function (it) {
      return it && (!it.when || it.when(st));
    });
    var gives = (Array.isArray(ex.gives) ? ex.gives : []).map(exchangeItemInfo).filter(function (it) {
      return it && (!it.when || it.when(st));
    });
    if (!takes.length && !gives.length) return null;
    return {
      cooldownVar: ex.cooldownVar ? String(ex.cooldownVar) : "",
      cooldownDays: ex.cooldownDays !== undefined ? Math.max(0, Number(ex.cooldownDays) || 0) : 3,
      favorVar: ex.favorVar ? String(ex.favorVar) : "",
      favorCap: Math.max(1, Number(ex.favorCap) || 30),
      note: evalField(ex.note, st) || "",
      takes: takes,
      gives: gives
    };
  }

  function exchangeItemFor(list, ref) {
    var key = menuKey(ref);
    if (!key) return null;
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (it && (menuKey(it.id) === key || menuKey(it.name) === key || menuKey(it.title) === key)) return it;
    }
    return null;
  }

  function exchangeAvailability(ex, s, tookId, tookQty) {
    var st = s || {};
    var day = Math.max(1, Number(st.campaign_day) || 1);
    var lastGiftDay = ex.cooldownVar ? (Number(st[ex.cooldownVar]) || 0) : 0;
    var canGiveToday = !(lastGiftDay > 0 && (day - lastGiftDay) < ex.cooldownDays);
    var baseFavor = ex.favorVar ? Math.max(0, Number(st[ex.favorVar]) || 0) : 0;
    var availableTakes = [];
    ex.takes.forEach(function (it) {
      var owned = giveableCopies(it.id, st);
      var cap = Math.min(it.max, owned);
      if (cap > 0) {
        availableTakes.push({ id: it.id, title: it.title, name: it.name, cap: cap, owned: owned, unitValue: it.unitValue, cue: it.cue });
      }
    });
    var tookItem = tookId ? exchangeItemFor(ex.takes, tookId) : null;
    var validTookQty = 0;
    var tookValue = 0;
    if (tookItem) {
      var capNow = Math.min(tookItem.max, giveableCopies(tookItem.id, st));
      validTookQty = Math.max(0, Math.min(capNow, Number(tookQty) || 0));
      tookValue = validTookQty * tookItem.unitValue;
    }
    var liveFavor = baseFavor + tookValue;
    var availableGives = [];
    ex.gives.forEach(function (it) {
      if (!canGiveToday && !it.bypassCooldown) return;
      if (it.tier === "earned" && ex.favorVar && liveFavor < it.unitValue) return;
      availableGives.push(it);
    });
    return {
      canGiveToday: canGiveToday,
      baseFavor: baseFavor,
      liveFavor: liveFavor,
      tookItem: validTookQty > 0 ? tookItem : null,
      tookQty: validTookQty,
      tookValue: tookValue,
      availableTakes: availableTakes,
      availableGives: availableGives
    };
  }

  function validateSceneOutcomes(raw, spec, s) {
    var r = (raw && typeof raw === "object") ? raw : {};
    var hosp = spec && spec.hosp;
    var ex = spec && spec.ex;
    var tip = spec && spec.tip;
    var time = spec && spec.time;
    var sleptVal = !!(hosp && hosp.sleep && (r.slept || r.stayed_night));
    var extraMin = 0;
    if (time && !sleptVal) {
      var rawExtra = Number(r.extraMinutes !== undefined ? r.extraMinutes : r.extra_minutes) || 0;
      for (var ti = 0; ti < time.options.length; ti++) {
        if (time.options[ti].extra === rawExtra) { extraMin = rawExtra; break; }
      }
    }
    var out = {
      ateMeal: !!(hosp && hosp.meal && (r.ateMeal || r.ate_meal)),
      hadDrink: !!(hosp && hosp.drink && (r.hadDrink || r.had_drink)),
      slept: sleptVal,
      washed: !!(hosp && hosp.wash && (r.washed || r.bathed || r.took_bath)),
      sharedTradeTip: !!(tip && !tip.onCooldown && (r.sharedTradeTip || r.shared_trade_tip)),
      extraMinutes: extraMin,
      tookId: "",
      tookTitle: "",
      tookQty: 0,
      gaveId: "",
      gaveTitle: "",
      gaveQty: 0,
      gaveEarned: false,
      canGiveToday: false,
      availableTakes: [],
      availableGives: []
    };
    if (ex) {
      var rawTookId = r.tookId || r.took_id || "";
      var rawTookQty = Number(r.tookQty !== undefined ? r.tookQty : r.took_qty) || (rawTookId ? 1 : 0);
      var av = exchangeAvailability(ex, s, rawTookId, rawTookQty);
      out.canGiveToday = av.canGiveToday;
      out.availableTakes = av.availableTakes;
      out.availableGives = av.availableGives;
      if (av.tookItem && av.tookQty > 0) {
        out.tookId = av.tookItem.id;
        out.tookTitle = av.tookItem.title;
        out.tookQty = av.tookQty;
      }
      var rawGaveId = r.gaveId || r.gave_id || "";
      if (rawGaveId && av.availableGives.length) {
        var gItem = exchangeItemFor(av.availableGives, rawGaveId);
        if (gItem) {
          out.gaveId = gItem.id;
          out.gaveTitle = gItem.title;
          out.gaveQty = 1;
          out.gaveEarned = (gItem.tier === "earned");
        }
      }
    }
    return out;
  }

  function buildOutcomeCheckPrompt(spec, baseCfg, s, transcript) {
    var C = companionRef(baseCfg, s);
    var P = playerRef(baseCfg, s);
    var hosp = spec && spec.hosp;
    var ex = spec && spec.ex;
    var tip = spec && spec.tip;
    var rules = [];
    var keys = [];
    if (hosp && hosp.meal) {
      keys.push('"ate_meal": true|false');
      rules.push("- ate_meal: true ONLY if " + P + " actually ate food served in this scene (not merely sat beside it or talked).");
    }
    if (hosp && hosp.drink) {
      keys.push('"had_drink": true|false');
      rules.push("- had_drink: true ONLY if " + P + " actually drank a drink served in this scene.");
    }
    if (hosp && hosp.sleep) {
      keys.push('"slept": true|false');
      rules.push("- slept: true ONLY if " + P + " and " + C + " actually settled down and went to sleep for the night by the end of the scene (not merely rested briefly, lay in bed talking, or parted ways awake).");
    }
    if (hosp && hosp.wash) {
      keys.push('"washed": true|false');
      rules.push("- washed: true ONLY if " + P + " actually bathed or thoroughly washed up with water (in a tub, washbasin, or clear stream/spring) during this scene (not merely talked about bathing, dipped fingers, or splashed hands).");
    }
    if (ex) {
      var av = exchangeAvailability(ex, s, "", 0);
      if (av.availableTakes.length) {
        keys.push('"took_id": "<id or empty string>"', '"took_qty": <0..max>');
        rules.push("- took_id / took_qty: ONLY if " + P + " offered or handed over one of these carried items AND " + C + " accepted and kept it (if she refused it or handed it back, use \"\" and 0). Allowed items: " +
          av.availableTakes.map(function (it) { return it.id + " (" + it.title + ", max " + it.cap + ")"; }).join(", ") + ".");
      }
      var promptGives = av.canGiveToday ? ex.gives : ex.gives.filter(function (it) { return it.bypassCooldown; });
      if (promptGives.length) {
        // List eligible gives items (earned items may unlock if took_id is accepted in this same visit; validateSceneOutcomes enforces final favor).
        keys.push('"gave_id": "<id or empty string>"');
        rules.push("- gave_id: ONLY if " + C + " actually handed over one of these items for " + P + " to keep and take away (not merely serving supper at the table). Allowed items: " +
          promptGives.map(function (it) { return it.id + " (" + it.title + ")"; }).join(", ") + ".");
      }
    }
    if (tip && !tip.onCooldown) {
      keys.push('"shared_trade_tip": true|false');
      rules.push("- shared_trade_tip: true ONLY if " + C + " actually shared road or market news/prices about " + tip.place + " during this scene.");
    }
    var sys = [
      "You are a strict RPG state auditor. Read the finished roleplay transcript and determine ONLY which concrete outcomes actually happened in the scene.",
      "Output ONLY a single JSON object with these keys: { " + keys.join(", ") + " }. No prose, no markdown fences, no commentary.",
      "RULES:",
      rules.join("\n")
    ].join("\n");
    var user = "FINISHED TRANSCRIPT:\n" + String(transcript || "").slice(-24000) + "\n\nReturn ONLY the JSON object now.";
    return { system: sys, user: user };
  }

  function parseOutcomeCheckResponse(rawText, spec, s) {
    var txt = String(rawText || "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
    var m = txt.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try {
      var parsed = JSON.parse(m[0]);
      if (!parsed || typeof parsed !== "object") return null;
      return validateSceneOutcomes(parsed, spec, s);
    } catch (e) {
      return null;
    }
  }

  function exchangePromptLines(cfg, s) {
    var ex = resolveExchange(cfg, s);
    if (!ex) return [];
    var lines = [];
    if (ex.takes.length) {
      var takeList = ex.takes.map(function (it) {
        return it.title + (it.ask ? " (may mention needing in passing if talk turns to errands or home)" : "") + (it.cue ? ": " + it.cue : "");
      }).join("; ");
      lines.push("- GIFTS & PRACTICAL ITEMS SHE APPRECIATES: " + takeList + "." + (ex.note ? " " + ex.note : "") + " She never badgers the player for items unprompted, and never accepts an item the player does not actually carry (this turn's context lists what they carry).");
    }
    if (ex.gives.length) {
      lines.push("- PARTING GIFTS & PROVISIONS: She is not a shop counter or dispenser. Only when this turn's context lists items she can spare today AND her mood and the moment genuinely earn it (warm company, sending them off for the road, or fair return for help), she may hand over ONE item from that available list for the player to take away. Refuse bald begging or entitlement in character, and give nothing away when this turn's context says she has nothing set aside today.");
    }
    return lines;
  }

  function resolveEscalation(cfg, s) {
    if (!cfg || !cfg.escalate || !cfg.escalate.target) return null;
    var targetCfg = resolveSceneConfig(cfg.escalate.target);
    if (!targetCfg) return null;
    var allowed = typeof cfg.escalate.allowed === "function" ? !!cfg.escalate.allowed(s) : !!cfg.escalate.allowed;
    var reasonNotNow = evalField(cfg.escalate.reasonNotNow, s) || "";
    return {
      spec: cfg.escalate,
      targetCfg: targetCfg,
      allowed: allowed,
      reasonNotNow: reasonNotNow
    };
  }

  function resolvePillowTalk(cfg) {
    if (!cfg || !cfg.pillowTalk || !cfg.pillowTalk.target) return null;
    var targetCfg = resolveSceneConfig(cfg.pillowTalk.target);
    if (!targetCfg) return null;
    return {
      spec: cfg.pillowTalk,
      targetCfg: targetCfg
    };
  }

  function sceneKind(cfg) {
    return SCENE_KINDS[(cfg && cfg.kind) || "intimate"] || null;
  }

  // The hidden profile is only used by a kind that grades against it: a conversation never sends or grades kinks.
  function resolveSceneProfile(cfg, s) {
    var kind = sceneKind(cfg);
    if (!kind || !kind.grader) return null;
    if (cfg && cfg.profile && Array.isArray(cfg.profile.kinks)) {
      return cfg.profile;
    }
    return parseRolledProfile(s);
  }

  // A scene's full config: its RP_DATA entry laid over the character it names (rp-data.js RP_CHARACTERS), scene fields winning.
  // A scene with no character (an anonymous encounter) is used as it is.
  function resolveSceneConfig(sceneId) {
    var scene = (window.RP_DATA || {})[sceneId];
    if (!scene) return null;
    var who = scene.character ? (window.RP_CHARACTERS || {})[scene.character] : null;
    if (!who) return scene;
    var cfg = {};
    Object.keys(who).forEach(function (k) { cfg[k] = who[k]; });
    Object.keys(scene).forEach(function (k) { cfg[k] = scene[k]; });
    cfg.id = scene.id || sceneId;
    return cfg;
  }

  // The headings of a companion's hidden-profile block. A companion can phrase its own (cfg.profileHeadings, any of the four keys);
  // the rest fall back to Widow Corve's wording. The labels and cues under each heading are the profile's own, so the evaluator's
  // "exact labels" checks are unaffected by the phrasing.
  var DEFAULT_PROFILE_HEADINGS = {
    kinks: "KINKS / FETISHES (she responds with keen heat when engaged cleanly):",
    dislikes: "DISLIKES (if triggered, show unmistakable physical resistance or a sharp quiet pushback so the player can adjust):",
    positiveTraits: "POSITIVE PERSONALITY TRAITS:",
    negativeTrait: "NEGATIVE PERSONALITY TRAIT (navigable friction/quirk):"
  };
  function profileHeading(cfg, key) {
    var h = cfg && cfg.profileHeadings;
    return (h && h[key]) || DEFAULT_PROFILE_HEADINGS[key];
  }

  function formatProfileForPrompt(profile, cfg) {
    if (!profile) return "";
    var out = [];
    if (Array.isArray(profile.kinks) && profile.kinks.length) {
      out.push(profileHeading(cfg, "kinks"));
      profile.kinks.forEach(function (k) { out.push("- " + k.label + ": " + k.cue); });
    }
    if (Array.isArray(profile.dislikes) && profile.dislikes.length) {
      out.push(profileHeading(cfg, "dislikes"));
      profile.dislikes.forEach(function (d) { out.push("- " + d.label + ": " + d.cue); });
    }
    if (Array.isArray(profile.positiveTraits) && profile.positiveTraits.length) {
      out.push(profileHeading(cfg, "positiveTraits"));
      profile.positiveTraits.forEach(function (t) { out.push("- " + t.label + ": " + t.cue); });
    }
    if (profile.negativeTrait) {
      out.push(profileHeading(cfg, "negativeTrait"));
      out.push("- " + profile.negativeTrait.label + ": " + profile.negativeTrait.cue);
    }
    return out.join("\n");
  }


  function formatWarmthDuration(rating) {
    var r = Math.max(0, Math.min(20, Math.round(Number(rating) || 0)));
    var totalMin = 640;
    var chaBonus = 1;
    var clearsMalaise = false;
    var tier = "Standard";
    if (r >= 16) {
      tier = "Peak";
      chaBonus = 2;
      clearsMalaise = true;
      totalMin = 840 + ((r - 16) * 30);
    } else if (r >= 11) {
      tier = "Good";
      chaBonus = 1;
      clearsMalaise = true;
      totalMin = 720 + ((r - 11) * 30);
    } else if (r >= 6) {
      tier = "Routine";
      chaBonus = 1;
      totalMin = 480 + ((r - 6) * 30);
    } else if (r >= 1) {
      tier = "Poor";
      chaBonus = 1;
      totalMin = 240;
    }
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    var label = h + (h === 1 ? " Hour" : " Hours") + (m > 0 ? (" " + m + " Minutes") : "");
    var bonusLabel = "+" + chaBonus + " CHA" + (clearsMalaise ? " · Mind Eased" : "");
    return {
      rating: r,
      tier: tier,
      chaBonus: chaBonus,
      clearsMalaise: clearsMalaise,
      totalMinutes: totalMin,
      label: label,
      bonusLabel: bonusLabel
    };
  }

  // The boon a graded session pays, for the card and the fallback note. A companion can supply cfg.formatBoon(rating) returning
  // { name, rating, tier, label, bonusLabel }; otherwise it is Widow Corve's Carnal Warmth (+CHA, formatWarmthDuration).
  function boonFor(cfg, rating) {
    if (cfg && typeof cfg.formatBoon === "function") return cfg.formatBoon(rating);
    var d = formatWarmthDuration(rating);
    d.name = "Carnal Warmth";
    return d;
  }

  /*
   * WHO IS WHO (2026-11-25, designer: "you" in the notes was confusing even to read). Every section the AI reads ABOUT the
   * player calls the player by name, or "the player" when the companion does not know the name (knowsName); the AI is told
   * once, in the voice rules, that its own replies still narrate to the player as "you".
   */
  function companionKnowsName(cfg, s) {
    return !!(cfg && (typeof cfg.knowsName === "function" ? cfg.knowsName(s) : truthy(cfg.knowsName)));
  }
  function playerRef(cfg, s) {
    return companionKnowsName(cfg, s) && s && s.name ? String(s.name) : "the player";
  }
  function companionRef(cfg, s) {
    return evalField(cfg && cfg.npcName, s) || "the companion";
  }
  function whoIsWhoRule(cfg, s) {
    var p = playerRef(cfg, s), c = companionRef(cfg, s);
    return p === "the player"
      ? "- WHO IS WHO: the sections below call the player 'the player' and the companion by name (" + c + "). " + c + " does not know the player's name unless the player says it. In your replies, always narrate to the player as 'you'."
      : "- WHO IS WHO: the player is " + p + ". The sections below call the player '" + p + "' and the companion '" + c + "'. In your replies, always narrate to " + p + " as 'you' (never 'he', 'she' or '" + p + "' in the narration).";
  }

  /*
   * KNOWLEDGE ON DEMAND (2026-11-26; Resources & Quest/RP_KNOWLEDGE_PLAN.md). A character's `knowledge` (rp-data.js) links them to
   * knowledge pools (window.RPKnowledge, rp-knowledge/*.js) at a standing, "common", "learned" or "insider":
   *   pools { poolId: standing }   rumors { entryId: "their own version" }   skip [entry ids]   max (default 3)
   * A common character gets an entry's common text (no common text: unknown to them); learned gets the learned text, or the
   * common where there is none; insider also gets the secret. A pool's rumors ride beside an entry as what folk say, or stand
   * alone as hearsay when the entry itself is out of reach. Each turn, entries in reach whose title or aliases appear in what
   * is being said are sent (the player's latest words count most, then the last reply, then the turn before), at most `max`.
   * Entries found by meaning on the server rank below every keyword match. Keyword matching runs in the page, so it works
   * with the server down and the preview tool can test it offline. The lorebook is the player's and is never read here.
   */
  function knowledgePools() {
    var K = typeof window !== "undefined" && window.RPKnowledge;
    return K && K.pools ? K.pools : {};
  }
  function knowledgeText(v, s) {
    try { if (typeof v === "function") v = v(s || {}); } catch (err) { v = ""; }
    return String(v || "").replace(/\s+/g, " ").trim();
  }
  function knowledgeIndex() {
    var pools = knowledgePools(), idx = {};
    Object.keys(pools).forEach(function (pid) {
      (pools[pid].entries || []).forEach(function (e) { if (e && e.id && !idx[e.id]) idx[e.id] = e; });
    });
    return idx;
  }
  var STANDING_RANK = { common: 1, learned: 2, insider: 3 };
  var STANDING_NAME = { 1: "common", 2: "learned", 3: "insider" };
  function lowerTerm(t) { return String(t || "").replace(/^the\s+/i, "").trim().toLowerCase(); }
  // The entry whose title or an alias is this name ("Langston", "The Longshade"), or null.
  function knowledgeEntryNamed(idx, name) {
    var want = lowerTerm(name);
    if (!want) return null;
    var ids = Object.keys(idx);
    for (var i = 0; i < ids.length; i++) {
      var e = idx[ids[i]];
      if ([e.title].concat(e.aliases || []).some(function (t) { return lowerTerm(t) === want; })) return e;
    }
    return null;
  }
  // knowledge.home: the entry id of the character's own town or village (or a function of the stats returning one; null for
  // a character with no home in the Marches). Their home and its local pool (the pool with the same id) come at learned.
  function knowledgeHome(scope, s) {
    var h = scope && scope.home;
    if (typeof h === "function") { try { h = h(s || {}); } catch (err) { h = ""; } }
    return h ? String(h) : "";
  }
  // The wagon lines of the home's yard (caravan-data.js, Overworld.caravanLines), read from the game's own data so a new
  // line needs nothing here: [{ name, entry, out, back, days }]. The yard is the overworld node named like the home entry.
  function homeWagonLines(idx, homeEntry) {
    var O = typeof window !== "undefined" && window.Overworld;
    if (!O || !O.caravanLines || !O.nodes || !homeEntry) return [];
    var names = [homeEntry.title].concat(homeEntry.aliases || []).map(lowerTerm);
    var code = Object.keys(O.nodes).filter(function (k) { return names.indexOf(lowerTerm(O.nodes[k].name)) !== -1; })[0];
    if (!code) return [];
    var by = {}, order = [];
    O.caravanLines.forEach(function (l) {
      var other = l.from === code ? l.to : l.to === code ? l.from : "";
      if (!other || !O.nodes[other]) return;
      if (!by[other]) { by[other] = { name: O.nodes[other].name, entry: knowledgeEntryNamed(idx, O.nodes[other].name), out: false, back: false, days: "" }; order.push(other); }
      if (l.from === code) by[other].out = true; else by[other].back = true;
      if (!by[other].days) by[other].days = String(l.days || "Two").toLowerCase();
    });
    return order.map(function (k) { return by[k]; });
  }
  function wagonLineText(home, line) {
    var road = ", " + line.days + " days on the road.";
    if (line.out && line.back) return "Caravans run every week between " + home + " and " + line.name + ", both ways" + road;
    if (line.out) return "A caravan leaves " + home + " for " + line.name + " every week" + road;
    return "A caravan comes into " + home + " from " + line.name + " every week" + road;
  }
  function namesList(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }
  // Every entry the character can reach: { id: { entry, pool, standing, text, rumors: [..], hearsay } }.
  function knowledgeReach(cfg, s) {
    var scope = cfg && cfg.knowledge;
    if (!scope || !scope.pools) return {};
    var pools = knowledgePools(), skip = scope.skip || [], reach = {}, folk = {}, idx = knowledgeIndex();
    var homeId = knowledgeHome(scope, s), scopePools = {};
    Object.keys(scope.pools).forEach(function (pid) { scopePools[pid] = scope.pools[pid]; });
    if (homeId && pools[homeId] && (STANDING_RANK[scopePools[homeId]] || 0) < 2) scopePools[homeId] = "learned";
    function addEntry(e, pid, rank, extra) {
      if (!e || !e.id || skip.indexOf(e.id) !== -1) return;
      if (typeof e.when === "function") {
        var ok = false;
        try { ok = !!e.when(s || {}); } catch (err) { ok = false; }
        if (!ok) return;
      }
      var common = knowledgeText(e.common, s), er = rank;
      if (e.id === homeId && er < 2) er = 2;
      // commonIn: a small place's common text is known only to people of the listed pools (its own region and its
      // local pool), at their standing there; anyone else needs learned standing to know it at all.
      if (Array.isArray(e.commonIn)) {
        var local = 0;
        e.commonIn.forEach(function (p) {
          var r2 = Object.prototype.hasOwnProperty.call(scopePools, p) ? (STANDING_RANK[scopePools[p]] || 1) : 0;
          if (r2 > local) local = r2;
        });
        if (!local && er < 2 && !extra) common = "";
        if (local > er) er = local;
      }
      var text = er >= 2 ? (knowledgeText(e.learned, s) || common) : (common || (extra ? knowledgeText(e.learned, s) : ""));
      if (er >= 3) { var sec = knowledgeText(e.secret, s); if (sec) text = text ? text + " " + sec : sec; }
      if (!text) return;
      if (!reach[e.id] || er > reach[e.id].rank) reach[e.id] = { entry: e, pool: pid, standing: STANDING_NAME[er], rank: er, text: text, rumors: [], hearsay: false };
    }
    Object.keys(scopePools).forEach(function (pid) {
      var pool = pools[pid], st = scopePools[pid], rank = STANDING_RANK[st] || 1;
      if (!pool) return;
      (pool.entries || []).forEach(function (e) { addEntry(e, pid, rank, false); });
      var rumors = pool.rumors || {};
      Object.keys(rumors).forEach(function (eid) {
        if (skip.indexOf(eid) !== -1) return;
        var r = rumors[eid] || {};
        var rt = rank >= 2 ? (knowledgeText(r.learned, s) || knowledgeText(r.common, s)) : knowledgeText(r.common, s);
        if (rt) (folk[eid] = folk[eid] || []).push(rt);
      });
    });
    // The home entry at learned even when its pool is not among the character's (a village entry in the realm pool).
    if (homeId && idx[homeId]) addEntry(idx[homeId], reach[homeId] ? reach[homeId].pool : "home", 2, true);
    // Wagon lines: what the carters bring home. Each place the home's yard runs a caravan to or from is known at least at
    // common, with a line saying so, and so is the common text of that place's own local pool.
    if (homeId && reach[homeId]) {
      var lines = homeWagonLines(idx, idx[homeId]), homeName = idx[homeId].title;
      var linked = lines.filter(function (l) { return l.entry; });
      linked.forEach(function (l) {
        var d = l.entry;
        addEntry(d, "wagons", 1, true);
        if (pools[d.id] && !scopePools[d.id]) (pools[d.id].entries || []).forEach(function (e) { if (!reach[e.id]) addEntry(e, "wagons", 1, false); });
        if (reach[d.id]) reach[d.id].text = endStop(reach[d.id].text) + " " + wagonLineText(homeName, l);
      });
      if (linked.length) reach[homeId].text = endStop(reach[homeId].text) + " Caravans from " + homeName + "'s wagon lot go to " + namesList(linked.map(function (l) { return l.name; })) + ".";
    }
    var own = scope.rumors || {};
    Object.keys(folk).concat(Object.keys(own)).forEach(function (eid) {
      var mine = own[eid] ? knowledgeText(own[eid], s) : "", said = folk[eid] || [];
      if (!mine && !said.length) return;
      if (!reach[eid]) {
        if (!idx[eid]) return;
        reach[eid] = { entry: idx[eid], pool: "", standing: "", rank: 0, text: "", rumors: [], hearsay: true };
      }
      reach[eid].rumors = said;
      reach[eid].own = mine;
    });
    return reach;
  }
  function knowledgeTerms(e) {
    var seen = {}, out = [];
    [e.title].concat(e.aliases || []).forEach(function (t) {
      t = String(t || "").trim();
      var k = t.toLowerCase();
      if (t.length >= 3 && !seen[k]) { seen[k] = true; out.push(t); }
    });
    return out;
  }
  function termRegex(t) {
    return new RegExp("(^|[^A-Za-z])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=[^A-Za-z]|$)", "i");
  }
  // focusParts: [the player's latest words, the last reply, the turn before], most important first.
  function knowledgeMatches(cfg, s, focusParts, extraIds) {
    var scope = cfg && cfg.knowledge;
    if (!scope) return [];
    var reach = knowledgeReach(cfg, s);
    var parts = (focusParts || []).map(function (p) { return String(p || ""); });
    var found = [];
    Object.keys(reach).forEach(function (id) {
      var r = reach[id], score = 0, hit = "";
      knowledgeTerms(r.entry).forEach(function (t) {
        var re = termRegex(t);
        for (var i = 0; i < parts.length; i++) {
          if (re.test(parts[i])) { var sc = (parts.length - i) * 10 + Math.min(t.length, 9); if (sc > score) { score = sc; hit = t; } break; }
        }
      });
      // A semantic hit (by meaning, from the server) ranks below every keyword match, in the server's order.
      var semIdx = extraIds ? extraIds.indexOf(id) : -1;
      if (!score && semIdx !== -1) { score = 1 + (extraIds.length - semIdx) / 100; hit = "(by meaning)"; }
      if (score) found.push({ id: id, reach: r, score: score, hit: hit });
    });
    found.sort(function (a, b) { return b.score - a.score; });
    return found.slice(0, Math.max(1, Number(scope.max) || 3));
  }
  function endStop(t) { t = String(t || "").trim(); return t && !/[.!?]["\u201d']?$/.test(t) ? t + "." : t; }
  // name: the character, for their own version of a rumor ("Lina's own version: ...").
  function formatKnowledgeMatch(m, name) {
    var r = m.reach, title = r.entry.title;
    var folk = r.rumors.length ? " Folk here say: " + r.rumors.map(endStop).join(" ") : "";
    var own = r.own ? " " + (name ? name + "'s" : "Their") + " own version: " + endStop(r.own) : "";
    if (r.hearsay) return "- " + title + ": hearsay only." + folk + own + " Knows no more than that, and would say so.";
    return "- " + title + ": " + endStop(r.text) + folk + own;
  }

  function getScheduleTable(cfg) {
    if (!cfg || !cfg.character) return null;
    var S = typeof window !== "undefined" && window.RPSchedules;
    return S && S.byChar && S.byChar[cfg.character] ? S.byChar[cfg.character] : null;
  }
  function currentWeekdayIdx(s) {
    if (s && s.day_of_week) {
      var idx = CAL_WEEK.indexOf(String(s.day_of_week));
      if (idx >= 0) return idx;
    }
    var d = Number(s && s.campaign_day);
    if (d > 0 && isFinite(d)) return (Math.floor(d) - 1) % CAL_WEEK.length;
    return -1;
  }
  function scheduleEntryText(table, dayName, s) {
    if (!table || !dayName || !table[dayName]) return "";
    return String(evalField(table[dayName], s) || "").replace(/\s+/g, " ").trim();
  }
  // Yesterday, today, and tomorrow from the companion's weekly routine (rp-schedules/*.js).
  // Kept to 3 lines in the system prompt so it stays compact and cacheable for the whole visit.
  function buildScheduleBlock(cfg, s) {
    var table = getScheduleTable(cfg);
    var idx = currentWeekdayIdx(s);
    if (!table || idx < 0) return "";
    var prevName = CAL_WEEK[(idx + 6) % 7];
    var todayName = CAL_WEEK[idx];
    var nextName = CAL_WEEK[(idx + 1) % 7];
    var lines = [];
    var prevTxt = scheduleEntryText(table, prevName, s);
    var todayTxt = scheduleEntryText(table, todayName, s);
    var nextTxt = scheduleEntryText(table, nextName, s);
    if (prevTxt) lines.push("- Yesterday (" + prevName + "): " + prevTxt);
    if (todayTxt) lines.push("- Today (" + todayName + "): " + todayTxt);
    if (nextTxt) lines.push("- Tomorrow (" + nextName + "): " + nextTxt);
    return lines.join("\n");
  }
  // On-demand lookup for any other weekday explicitly named in the current turn (e.g. "What do you do on Forgeday?").
  function buildNamedWeekdaySchedule(cfg, s, focusParts) {
    var table = getScheduleTable(cfg);
    var idx = currentWeekdayIdx(s);
    if (!table || idx < 0 || !focusParts || !focusParts.length) return "";
    var skip = [CAL_WEEK[(idx + 6) % 7], CAL_WEEK[idx], CAL_WEEK[(idx + 1) % 7]];
    var joined = focusParts.map(function (p) { return String(p || ""); }).join(" ");
    var lines = [];
    CAL_WEEK.forEach(function (dayName) {
      if (skip.indexOf(dayName) !== -1) return;
      if (new RegExp("\\b" + dayName + "\\b", "i").test(joined)) {
        var txt = scheduleEntryText(table, dayName, s);
        if (txt) lines.push("- " + dayName + "s: " + txt);
      }
    });
    return lines.join("\n");
  }

  function buildContextBlocks(cfg, s, isAdvisor) {
    var settingText = [evalField(cfg.setting, s), evalField(cfg._transitionNote, s)].filter(Boolean).join(" ");
    var companionText = evalField(cfg.companion, s);
    // A scene adds its own lines after the character's (rp-data.js RP_CHARACTERS: scenePersona, sceneKnowledge).
    var personaText = [evalField(cfg.persona, s), evalField(cfg.scenePersona, s)].filter(Boolean).join(" ");
    var npcKnowledge = [evalField(cfg.npcKnowledge, s), evalField(cfg.sceneKnowledge, s)].filter(Boolean).join("\n");
    var activeProfile = resolveSceneProfile(cfg, s);
    var profileBlock = formatProfileForPrompt(activeProfile, cfg);

    // ORDER (2026-11-25), for prompt caching: a provider reuses only an identical start of the prompt, so what never changes
    // comes first (the companion, her persona, her world, her hidden tastes), then what changes from visit to visit (what she
    // knows of the player, the calendar, the player, the room's light, NOW), and last what can change every turn (the knowledge
    // matched to what is being said, and the memories fetched for it).
    var worldKnowledge = evalField(cfg.worldKnowledge, s);
    var P = playerRef(cfg, s), C = companionRef(cfg, s);
    var PU = P === "the player" ? "THE PLAYER" : P.toUpperCase() + " (THE PLAYER)";
    var lines = [
      "COMPANION:",
      companionText,
      "",
      "COMPANION PERSONA & BEHAVIOR:",
      personaText
    ];
    if (worldKnowledge) {
      lines.push("", "HER WIDER WORLD (an ordinary local's horizon: beyond this she knows little, and says so plainly rather than inventing places, rulers or events):", worldKnowledge);
    }
    if (profileBlock) {
      lines.push(
        "",
        "COMPANION HIDDEN PREFERENCES & TEMPERAMENT (NEVER break character or mention these as game mechanics; reveal them strictly through natural reactions and subtle physical tells):",
        profileBlock
      );
    }
    if (npcKnowledge) {
      lines.push("", "HER OWN LIFE & HOW SHE FIRST MET " + PU + ":", npcKnowledge);
    }
    var noCal = !!(cfg && truthy(cfg.noMortalCalendar));
    lines.push(
      "",
      (noCal && !isAdvisor) ? "TIME & SEASONS (how she measures time):" : "CALENDAR (how people here count time):",
      getCalendarCore(s, cfg, isAdvisor),
      "",
      PU + " AS " + C.toUpperCase() + " SEES THEM:",
      getPlayerSummary(cfg, s, !!(cfg && cfg.memory)),
      "",
      "SETTING:",
      settingText
    );
    var scheduleBlock = buildScheduleBlock(cfg, s);
    if (scheduleBlock) {
      lines.push(
        "",
        "HER ROUTINE AROUND TODAY (only mention naturally if talk turns to her week, chores, or plans):",
        scheduleBlock
      );
    }
    lines.push(
      "",
      "NOW: " + getCurrentDateSummary(s, cfg, isAdvisor)
    );
    return lines;
  }

  /*
   * THE TURN'S CONTEXT (2026-11-25): what can change from one turn to the next goes in the user message, after the
   * conversation and just before the player's action, never in the system prompt. The system prompt then stays the same
   * for the whole visit and the conversation only grows at its end, so a provider can cache everything up to here.
   * Holds: the knowledge matched to what is being said, the month list and week or the coins when they come up, and the
   * memories fetched for this turn. Empty when none of them applies.
   */
  function buildTurnContext(cfg, s, memBlock, focusParts, semanticIds, isAdvisor) {
    var C = companionRef(cfg, s), P = playerRef(cfg, s);
    var PU = P === "the player" ? "THE PLAYER" : P.toUpperCase() + " (THE PLAYER)";
    var out = [];
    if (session.intimacyAudio && sceneKind(cfg) === SCENE_KINDS.intimate) {
      var playing = Object.keys(session.intimacyAudio.loops);
      if (session.intimacyAudio.pace) out.push("Pace adjustment " + (session.intimacyAudio.pace * 10) + "% (limits -30% to +30%).");
      out.push("Current audio loops: " + (playing.map(function (k) { return k + "_" + session.intimacyAudio.loops[k]; }).join(", ") || "none"));
    }
    var known = knowledgeMatches(cfg, s, focusParts, semanticIds);
    if (known.length) {
      out.push("WHAT " + C.toUpperCase() + " KNOWS ABOUT WHO AND WHAT IS BEING TALKED ABOUT (beyond these lines and her notes in the system prompt, she does not know more about them):\n" + known.map(function (m) { return formatKnowledgeMatch(m, C); }).join("\n"));
    }
    var cal = (!(cfg && truthy(cfg.noMortalCalendar)) || !!isAdvisor) && calendarTriggered(focusParts), coin = coinTriggered(focusParts);
    if (cal || coin) {
      out.push((cal && coin ? "CALENDAR & COIN" : cal ? "CALENDAR" : "COIN") + " (how people here count " + (cal && coin ? "time and money" : cal ? "time" : "money") + "):\n" +
        [cal ? getCalendarDetail(s) : "", coin ? COIN_LINE : ""].filter(Boolean).join("\n"));
    }
    var menu = resolveMenu(cfg, s);
    if (menu) {
      var tab = computeTab(menu, session.turns, purseCopper(s));
      var left = purseCopper(s) - tab.cost;
      var tabLines = [
        tab.order.length ? "Bought this visit: " + tab.summary + " (" + formatCopper(tab.cost) + " in all)." : "Nothing bought from the menu yet this visit.",
        left > 0 ? "The player has " + formatCopper(left) + " left to spend." : "The player has no coin left to spend, so nothing more can be sold to them."
      ];
      if (tab.lastRefused.length) {
        tabLines.push("In her last reply the player could not pay for " + tab.lastRefused.map(function (it) { return it.name; }).join(" and ") + ", so it was not sold: she has not served it, and takes it back or asks for the coin.");
      }
      out.push("THE PLAYER'S PURSE AND TAB:\n" + tabLines.map(function (l) { return "- " + l; }).join("\n"));
    }
    var ex = resolveExchange(cfg, s);
    if (ex) {
      var av = exchangeAvailability(ex, s, "", 0);
      var exLines = [];
      if (ex.takes.length) {
        if (av.availableTakes.length) {
          exLines.push("Carried in the player's pack right now (can be offered): " + av.availableTakes.map(function (it) {
            return it.title + (it.cap > 1 ? " (up to " + it.cap + ")" : "");
          }).join(", ") + ". Nothing else from her list is in their pack.");
        } else {
          exLines.push("The player is not carrying any item from her list right now.");
        }
      }
      if (ex.gives.length) {
        if (av.availableGives.length) {
          exLines.push("Items she could spare today if the moment and her mood genuinely earn it (at most one this visit): " + av.availableGives.map(function (it) {
            return it.title + (it.cue ? " (" + it.cue + ")" : "");
          }).join("; ") + ".");
        } else if (!av.canGiveToday) {
          exLines.push("She already gave the player something recently and has nothing set aside to give away today.");
        } else {
          exLines.push("She has nothing set aside to give away today.");
        }
      }
      if (exLines.length) {
        out.push("ITEM EXCHANGE THIS VISIT:\n" + exLines.map(function (l) { return "- " + l; }).join("\n"));
      }
    }
    var tip = resolveTradeTip(cfg, s);
    if (tip) {
      if (tip.onCooldown) {
        out.push("TRADE TIP SHE HEARD THIS VISIT:\n- She already passed along her latest road and market word recently and has no fresh prices to report today.");
      } else {
        out.push("TRADE TIP SHE HEARD THIS VISIT:\n- About " + tip.place + " (she may share this naturally in character if talk turns to roads, prices, or business; sharing it updates the player's Tradebook): " + tip.line);
      }
    }
    var namedSched = buildNamedWeekdaySchedule(cfg, s, focusParts);
    if (namedSched) {
      out.push("HER USUAL ROUTINE ON THE DAY MENTIONED:\n" + namedSched);
    }
    if (memBlock) {
      out.push("WHAT " + C.toUpperCase() + " REMEMBERS ABOUT " + PU + " FROM PAST VISITS (these visits happened on earlier days. What was done or said in them is past, and temporary logistics like travel, meals, or stabling a horse are over unless repeated today. Lasting facts in them still hold now unless this scene or a later memory says they changed: how a place is, a standing problem, who runs what, an injury, a habit, a standing invitation. A lasting fact written in the past tense is still true unless the memory says it ended. Where two memories disagree, the one from the later day holds. If the player's name or a personal detail is recorded here, " + C + " now knows it):\n" + memBlock);
    }
    return out.join("\n\n");
  }

  function buildSystemPrompt(cfg, s) {
    var hasProfile = !!resolveSceneProfile(cfg, s);
    var kind = sceneKind(cfg) || SCENE_KINDS.intimate;
    var lines = [
      kind.role,
      "PERSPECTIVE & VOICE RULES:",
      "- Write strictly in SECOND PERSON PRESENT TENSE ('You...'), matching the opening scene prose.",
      whoIsWhoRule(cfg, s),
      "- Use names sparingly: two people alone in a room do not say each other's name in every exchange. Have the companion speak the player's name only on rare beats (real emphasis, teasing, or peak intimacy), never as a filler tag in every reply. In narration, use 'she'/'her' naturally once she is in view rather than repeating her name every sentence.",
      "- Keep the prose grounded, tactile, physical, and sensory.",
      "- Stay strictly faithful to the clothing, materials, and setting established in the scene (do not invent luxury fabrics or props that are not there, and never refer to trousers, shifts, or other garments that have already been taken off).",
      "- Never dictate the player's spoken words, internal thoughts, or involuntary emotional reactions (never tell the player they are trembling, nervous, or overwhelmed; only describe physical sensations and the companion's actions).",
      "- Never invent lasting facts the sections below do not give: no surnames, new relatives, scars, injuries or past events for the companion or anyone she knows. Someone named without a surname keeps none, and never borrows the surname of anyone else in these sections. Passing details of tonight (what she is doing, the fire, the food) are fine.",
      "- Let what the player says and does shape the scene. The companion's words and actions follow from what matters to them in the moment.",
      "- Never reuse a description from your earlier replies in this scene (the same laugh, the same look in her eyes, the same gesture): find a new one or leave it out.",
      "- Say it once: when a spoken line has made its point, end it there. Never add a clause that repeats the point through an image or object (after 'One big-talking log rider years back,' do not add 'and nobody else has ever climbed those stairs'). People name the real thing they mean: the room, the bed, themselves ('Nobody else has been in this bed'). If cutting the last clause loses no fact, cut it.",
      "- No motif refrains or trade metaphors: do not turn a job prop, quest object, or place into a figurative stand-in for what someone means (do not say 'men hiding behind bad ink', 'went up that road with him', or 'that door is closed'). Say the plain thing people actually say ('men sneaking around behind my back', 'hasn't come back', 'I'm not talking about that').",
      "- Do NOT write a list of choices at the end, do NOT speak as an AI assistant, and do NOT summarize or rush to the end of the scene unless the player initiates finishing.",
      "- Write 1 or 2 paragraphs per response, as long as the moment needs, and end on a finished sentence. Write it once and send it: no drafts, no revisions, no counting."
    ];
    lines = lines.concat(kind.rules(cfg, s, hasProfile));
    lines.push("");
    return lines.concat(buildContextBlocks(cfg, s)).join("\n");
  }

  function buildAdvisorSystemPrompt(cfg, s) {
    var hasProfile = !!resolveSceneProfile(cfg, s);
    var kind = sceneKind(cfg) || SCENE_KINDS.intimate;
    var p = playerRef(cfg, s), c = companionRef(cfg, s);
    var advisorWho = p === "the player"
      ? "- WHO IS WHO: You are drafting first-person ('I...') replies for the player speaking and acting toward " + c + "."
      : "- WHO IS WHO: You are drafting first-person ('I...') replies for " + p + " speaking and acting toward " + c + ".";
    var lines = [
      kind.advisorRole,
      "Based on the room, companion persona, memories, and where the scene stands right now, draft 4 distinct, ready-to-send in-character roleplay replies written AS the player character.",
      advisorWho,
      "STRICT SCENE-GROUNDING (NO HALLUCINATIONS):",
      "- Reference ONLY people, objects, clothing, posture, wounds, locations, and facts explicitly established in the Opening Scene, Conversation So Far, Memories, or Player Context.",
      "- NEVER invent new props, drinks, furniture, scars, weather, NPCs, or backstory events that were not already mentioned in the scene.",
      "- React directly to what the companion just said or did in the latest turn (or the opening moment if the scene has just begun).",
      "- NO GODMODING: Write ONLY the player's own actions, expressions, and spoken words. Never narrate the companion's reaction, dialogue, thoughts, or feelings, and never skip time or change locations.",
      "VOICE & DETAIL:",
      "- Write each reply in first person ('I...') as natural, vivid roleplay prose (a brief 2–3 sentence reply blending grounded physical action or body language with spoken dialogue in \"double quotes\" when natural).",
      "- Write the actual reply the player would send—never meta stage directions or summaries like 'Ask her about...'.",
      "- Plain speech only: say what the player means directly instead of turning a job prop, quest object, or place into a metaphor or motif.",
      "VARIETY GUIDELINES:",
      kind.advisorVariety
    ];
    if (hasProfile) {
      lines.push("- Keep the 4 choices balanced across distinct styles and never name or spoil hidden kink, dislike, or trait labels outright.");
    }
    lines.push(
      "",
      "OUTPUT FORMAT ( OUTPUT EACH CHOICE ONLY IN THESE 4 LINES):",
      "Short Label || Ready-to-send first-person player reply on a single line.",
      "- Short Label: 2 to 4 words summarizing the beat for a UI button.",
      "- Reply: A vivid, strictly grounded first-person reply ready for the player to send or edit (all on one line, no line breaks inside an option, no preamble, no numbering, no extra commentary).",
      ""
    );
    return lines.concat(buildContextBlocks(cfg, s, true)).join("\n");
  }

  function buildEvaluationSystemPrompt(cfg, s, profile) {
    var lines = [
      "You are a strict, impartial post-scene evaluator for an adult low-fantasy RPG encounter.",
      "Grade how well the player ('You') performed with this companion based strictly on the transcript below and her hidden profile.",
      "ANTI-INFLATION RULE: Do NOT hand out high scores merely for being polite or avoiding Dislikes. Polite routine play that misses her Kinks should land around 8 to 11 total, NOT 16+.",
      "",
      "COMPANION PROFILE TO GRADE AGAINST:",
      formatProfileForPrompt(profile, cfg),
      "",
      "SCORE 4 SEPARATE CATEGORIES (OUR CODE SUMS THEM TO 20):",
      "1. KINKS_SCORE (0 to 6): +3 per distinct Kink from her profile genuinely engaged by the player (0 if none, 1-2 if barely brushed, 3 for one clear hit, 6 for two or more distinct Kinks landed).",
      "2. BOUNDARIES_SCORE (0 to 4): 4 if zero Dislikes triggered; 3 if triggered once but the player immediately adjusted; 1-2 if clumsily tripped; 0 if pushed through a Dislike repeatedly.",
      "3. TRAITS_SCORE (0 to 5): How well the player played to her Positive Traits AND navigated her Negative Trait (2-3 = neutral/adequate, 4-5 = actively read and leveraged her temperament).",
      "4. PACING_SCORE (0 to 5): Sensory progression, initiative, and attentiveness across turns (1-2 = rushed or passive, 3 = steady, 4-5 = rich, natural build-up and mutual satisfaction).",
      "",
      "OUTPUT FORMAT (STRICT — KEEP ANY INTERNAL ANALYSIS BRIEF, THEN OUTPUT ONLY THESE 5 LINES AND END EVERY LINE WITH A PERIOD):",
      "KINKS_SCORE: <integer 0-6> | <exact comma-separated Kink labels from her profile that the player genuinely landed, or None>.",
      "BOUNDARIES_SCORE: <integer 0-4> | <exact comma-separated Dislike labels triggered, or Clean>.",
      "TRAITS_SCORE: <integer 0-5> | <brief 1-clause note on how you handled her Positive & Negative Traits>.",
      "PACING_SCORE: <integer 0-5> | <brief 1-clause note on pacing, initiative, and attentiveness>.",
      "SUMMARY: <2 concise sentences addressed directly to 'You' explaining what worked well and where you fell short>."
    ];
    return lines.join("\n");
  }

  function buildEvaluationUserPrompt(sysPrompt, mode, modelId) {
    var escIdx = (session.escalated && session.escalatedAtTurn > 0) ? session.escalatedAtTurn : 0;
    function formatEvalTurns(turnsSlice) {
      if (!escIdx) return formatTurnsForPrompt(turnsSlice);
      var startIdx = session.turns.length - turnsSlice.length;
      var out = [];
      for (var i = 0; i < turnsSlice.length; i++) {
        if (startIdx + i === escIdx) {
          out.push("--- INTIMATE ENCOUNTER BEGINS HERE (GRADE ONLY THIS PORTION) ---");
        }
        var t = turnsSlice[i];
        out.push((t.role === "user" ? "PLAYER ACTION: " : "SCENE CONTINUATION:\n") + t.text);
      }
      return out.join("\n\n");
    }
    function assemble(turnsSlice) {
      var historyLines = [];
      if (session.openingText) {
        historyLines.push("OPENING SCENE:\n" + session.openingText);
      }
      historyLines.push("ENCOUNTER TRANSCRIPT:\n" + formatEvalTurns(turnsSlice));
      historyLines.push(
        escIdx
          ? "TASK: This visit started as conversation and escalated at the marker above. Grade STRICTLY the intimate portion after the marker (using earlier talk only as background context) using the exact 5-line format (KINKS_SCORE, BOUNDARIES_SCORE, TRAITS_SCORE, PACING_SCORE, SUMMARY). Use exact Kink/Dislike labels from her profile and end every line with a period."
          : "TASK: Score the 4 categories strictly using the exact 5-line format (KINKS_SCORE, BOUNDARIES_SCORE, TRAITS_SCORE, PACING_SCORE, SUMMARY). Use exact Kink/Dislike labels from her profile and end every line with a period."
      );
      return historyLines.join("\n\n");
    }

    var fitted = fitTurnsToTokenBudget(
      session.turns,
      function (slice) { return (sysPrompt ? sysPrompt + "\n\n" : "") + assemble(slice); },
      { mode: mode, modelId: modelId, minKeep: 2 }
    );
    return assemble(fitted);
  }

  function formatTurnsForPrompt(turnsSlice) {
    return turnsSlice.map(function (t) {
      return (t.role === "user" ? "PLAYER ACTION: " : "SCENE CONTINUATION:\n") + t.text;
    }).join("\n\n");
  }

  // turnContext (buildTurnContext): goes after the conversation, right before the player's action, so the system prompt and
  // the conversation before it stay the same from turn to turn and can be cached.
  function buildUserPrompt(playerAction, sysPrompt, mode, modelId, turnContext) {
    function assemble(turnsSlice) {
      var historyLines = [];
      if (session.openingText) {
        historyLines.push("OPENING SCENE ON PAGE:\n" + session.openingText);
      }
      if (turnsSlice.length > 0) {
        historyLines.push("RECENT TURNS:\n" + formatTurnsForPrompt(turnsSlice));
      }
      if (turnContext) historyLines.push(turnContext);
      historyLines.push("CURRENT PLAYER ACTION / DIRECTION:\n" + playerAction);
      if (turnsSlice.length === 0 && resolveSceneProfile(session.cfg, statsNow())) {
        historyLines.push(
          "Continue the scene immediately in second-person present tense ('You...') for 1-2 paragraphs. In this opening turn, react naturally to the player's physical build/skin and establish her personality (both positive traits and negative quirk) alongside at least one subtle, in-character physical hint toward one of her Kinks:"
        );
      } else if (turnsSlice.length === 0) {
        historyLines.push(
          "Continue the scene immediately in second-person present tense ('You...') for 1-2 paragraphs, reacting naturally to the player's physical build, skin, and appearance in the room:"
        );
      } else {
        historyLines.push("Continue the scene immediately in second-person present tense ('You...') for 1-2 paragraphs:");
      }
      return historyLines.join("\n\n");
    }

    var historyTurns = session.turns.slice(0);
    if (historyTurns.length > 0 && historyTurns[historyTurns.length - 1].role === "user" && historyTurns[historyTurns.length - 1].text === playerAction) {
      historyTurns.pop();
    }

    var fitted = fitTurnsToTokenBudget(
      historyTurns,
      function (slice) { return (sysPrompt ? sysPrompt + "\n\n" : "") + assemble(slice); },
      { mode: mode, modelId: modelId, minKeep: 2 }
    );
    return assemble(fitted);
  }

  function buildAdvisorUserPrompt(sysPrompt, mode, modelId, turnContext) {
    function assemble(turnsSlice) {
      var historyLines = [];
      if (session.openingText) {
        historyLines.push("OPENING SCENE ON PAGE:\n" + session.openingText);
      }
      if (turnsSlice.length > 0) {
        historyLines.push("CONVERSATION SO FAR:\n" + formatTurnsForPrompt(turnsSlice));
      }
      if (turnContext) historyLines.push(turnContext);
      historyLines.push(
        turnsSlice.length > 0
          ? "TASK: Draft 4 distinct, ready-to-send first-person in-character player replies (2-3 sentences each) reacting directly to the companion's latest turn above. Stay strictly grounded in what is already in the scene—do not invent new objects, details, or companion reactions."
          : "TASK: Draft 4 distinct, ready-to-send first-person in-character opening replies (2-3 sentences each) for the player to begin this scene. Stay strictly grounded in the opening scene above—do not invent new objects, details, or companion reactions."
      );
      return historyLines.join("\n\n");
    }

    var fitted = fitTurnsToTokenBudget(
      session.turns,
      function (slice) { return (sysPrompt ? sysPrompt + "\n\n" : "") + assemble(slice); },
      { mode: mode, modelId: modelId, minKeep: 2 }
    );
    return assemble(fitted);
  }

  var moanModes = ["soft", "intense", "muffled", "off"];
  var audioModes = {
    breathing: ["soft", "heavy", "off"], female_moans: moanModes, male_moans: moanModes,
    kissing: ["on", "off"], bed_creak: ["slow", "fast", "off"], bed_squeak: ["slow", "fast", "off"],
    body_slap: ["slow", "fast", "off"], pace: ["slower", "normal", "faster"], sfx: ["kiss", "gasp"]
  };

  function sanitizeExitLabel(raw) {
    var t = String(raw || "")
      .replace(/^["'\u201c\u2018`*\[\s]+|["'\u201d\u2019`*\]\s]+$/g, "")
      .replace(/^(?:exit|button|label|next)\s*[:=\-]\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!t || t.length < 3 || t.length > 52) return "";
    if (/\b(?:act[_\s-]?complete|next\s+button|scene\s+end|tag|prompt|json)\b/i.test(t)) return "";
    if (/[\[\]{}<>|]/.test(t)) return "";
    t = t.replace(/[.!?]+$/, "").trim();
    if (!t || t.length < 3) return "";
    if (t.charAt(t.length - 1) !== "\u2026") t += "\u2026";
    return t;
  }

  function parseSceneReadyResponse(rawText) {
    var s = String(rawText || "");
    var actRe = /\\?\[{1,2}\s*ACT[\s_\\-]+COMPLETE(?:\s*[:=\-]\s*([^\[\]\r\n]+?))?[\s.!]*\\?\]{1,2}/i;
    var escRe = /\\?\[{1,2}\s*ESCALATE[\s_\\-]+INTIMATE[\s.!]*\\?\]{1,2}/i;
    var ateRe = /\\?\[{1,2}\s*ATE[\s_\\-]+MEAL[\s.!]*\\?\]{1,2}/i;
    var drinkRe = /\\?\[{1,2}\s*HAD[\s_\\-]+DRINK[\s.!]*\\?\]{1,2}/i;
    var actMatch = s.match(actRe);
    var actComplete = !!actMatch;
    var exitLabel = (actMatch && actMatch[1]) ? sanitizeExitLabel(actMatch[1]) : "";
    var escalateIntimate = escRe.test(s);
    var ateMeal = ateRe.test(s);
    var hadDrink = drinkRe.test(s);
    var cues = [];
    var cueRe = /\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*((?:(?:FEMALE|MALE)[\s_\\-]+)?MOANS?|BREATHING|KISSING|BED[\s_\\-]+(?:CREAK|SQUEAK)|BODY[\s_\\-]+SLAP|ORAL|PACE|SFX)[\s_:\\-]+([A-Z]+)[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi;
    s = s.replace(cueRe, function (raw, channel, mode) {
      channel = channel.toLowerCase().replace(/[\s_\\-]+/g, "_").replace(/moan$/, "moans");
      mode = mode.toLowerCase();
      // Strip retired cues from older model replies without starting any audio.
      if (channel === "oral" || channel === "moans") return "\n";
      if (audioModes[channel] === moanModes && mode === "on") mode = "soft";
      if (audioModes[channel].indexOf(mode) === -1) return raw;
      cues.push([channel, mode]);
      return "\n";
    });
    var sold = [];
    var soldRe = /\\?\[{1,2}\s*SOLD\s*[:=\-]\s*([^\[\]]+?)\s*\\?\]{1,2}/gi;
    var sm;
    while ((sm = soldRe.exec(s))) {
      var ref = sm[1].replace(/[*`]/g, "").trim();
      var times = 1;
      var mult = ref.match(/^(.*?)\s*(?:x|\u00d7)\s*(\d+)$/i);
      if (mult) { ref = mult[1].trim(); times = Math.min(5, Math.max(1, Number(mult[2]) || 1)); }
      for (var n = 0; n < times; n++) sold.push(ref);
    }
    var took = [];
    var tookRe = /\\?\[{1,2}\s*TOOK\s*[:=\-]\s*([^\[\]]+?)\s*\\?\]{1,2}/gi;
    var tm;
    while ((tm = tookRe.exec(s))) {
      var tref = tm[1].replace(/[*`]/g, "").trim();
      var ttimes = 1;
      var tmult = tref.match(/^(.*?)\s*(?:x|\u00d7)\s*(\d+)$/i);
      if (tmult) { tref = tmult[1].trim(); ttimes = Math.min(5, Math.max(1, Number(tmult[2]) || 1)); }
      for (var tn = 0; tn < ttimes; tn++) took.push(tref);
    }
    var gave = [];
    var gaveRe = /\\?\[{1,2}\s*GAVE\s*[:=\-]\s*([^\[\]]+?)\s*\\?\]{1,2}/gi;
    var gm;
    while ((gm = gaveRe.exec(s))) {
      var gref = gm[1].replace(/[*`]/g, "").trim();
      var gtimes = 1;
      var gmult = gref.match(/^(.*?)\s*(?:x|\u00d7)\s*(\d+)$/i);
      if (gmult) { gref = gmult[1].trim(); gtimes = Math.min(5, Math.max(1, Number(gmult[2]) || 1)); }
      for (var gn = 0; gn < gtimes; gn++) gave.push(gref);
    }
    var cleaned = s
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*ACT[\s_\\-]+COMPLETE(?:\s*[:=\-][^\[\]\r\n]*)?[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*ESCALATE[\s_\\-]+INTIMATE[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*ATE[\s_\\-]+MEAL[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*HAD[\s_\\-]+DRINK[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*SOLD\s*[:=\-][^\[\]]*\\?\]{1,2}(?:\*{1,2}|`)?[,;\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*TOOK\s*[:=\-][^\[\]]*\\?\]{1,2}(?:\*{1,2}|`)?[,;\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*GAVE\s*[:=\-][^\[\]]*\\?\]{1,2}(?:\*{1,2}|`)?[,;\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*SLEPT[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .replace(/\s*(?:\*{1,2}|`)?\\?\[{1,2}\s*WASHED[\s.!]*\\?\]{1,2}(?:\*{1,2}|`)?[,;!\s]*/gi, "\n")
      .trim();
    return { text: cleaned, actComplete: actComplete, exitLabel: exitLabel, escalateIntimate: escalateIntimate, ateMeal: ateMeal, hadDrink: hadDrink, cues: cues, sold: sold, took: took, gave: gave };
  }

  function shortenChipLabel(promptText) {
    var clean = String(promptText || "").replace(/^["'\u201c\u2018]+|["'\u201d\u2019]+$/g, "").trim();
    var words = clean.split(/\s+/).filter(Boolean);
    if (words.length <= 4) return clean.replace(/[.!?]+$/, "");
    return words.slice(0, 4).join(" ").replace(/[,:;]+$/, "") + "\u2026";
  }

  /**
   * Parse AI-advised lines into [{ label, prompt }] cleanly even when free models
   * emit numbering, bullets, bold markdown, or omit the `||` delimiter.
   */
  function parseAdvisedChoices(rawText) {
    var s = String(rawText || "");
    s = s.replace(/<think>[\s\S]*?<\/think>/gi, "");
    s = s.replace(/```[a-zA-Z]*\n?/g, "").replace(/```/g, "");
    var lines = s.split(/\r?\n/);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      // Strip leading bullets / numbers like "1.", "1)", "-", "*", "•"
      line = line.replace(/^(?:[-*\u2022]+|\d+[.):])\s*/, "").trim();
      if (!line) continue;
      // Skip conversational preambles
      if (/^(?:here are|sure|certainly|below are|options?:|choices?:)/i.test(line) && line.indexOf("||") === -1) {
        continue;
      }
      var label = "";
      var prompt = "";
      var sepIdx = line.indexOf("||");
      if (sepIdx !== -1) {
        label = line.slice(0, sepIdx).trim();
        prompt = line.slice(sepIdx + 2).trim();
      } else {
        var altMatch = line.match(/^([^|:—-]{2,36})\s*(?:\||—|:)\s+(.{8,})$/);
        if (altMatch) {
          label = altMatch[1].trim();
          prompt = altMatch[2].trim();
        } else {
          prompt = line;
        }
      }
      label = label.replace(/^\*+|\*+$/g, "").replace(/^["']|["']$/g, "").trim();
      prompt = prompt.replace(/^\*+|\*+$/g, "").trim();
      if (!prompt || prompt.length < 6) continue;
      if (!label || label.length > 42) {
        label = shortenChipLabel(prompt);
      }
      out.push({ label: label, prompt: prompt });
      if (out.length >= 4) break;
    }
    return out;
  }

  function matchProfileItems(list, text) {
    if (!Array.isArray(list) || !list.length) return [];
    var norm = String(text || "").toLowerCase();
    if (!norm || /^\s*(none|clean|n\/a|none noted)\.?$/i.test(norm)) return [];
    var matched = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var lbl = String(item.label || "").toLowerCase();
      if (!lbl) continue;
      if (norm.indexOf(lbl) >= 0) {
        matched.push(item.id || item.label);
        continue;
      }
      // Also match significant words (e.g., "Slow Edging" for "Slow Edging & Teasing")
      var tokens = lbl.split(/[^a-z0-9]+/).filter(function (w) { return w.length >= 4 && w !== "with" && w !== "from" && w !== "that" && w !== "your"; });
      var hits = 0;
      for (var j = 0; j < tokens.length; j++) {
        if (norm.indexOf(tokens[j]) >= 0) hits++;
      }
      if (tokens.length > 0 && hits >= Math.min(2, tokens.length)) {
        matched.push(item.id || item.label);
      }
    }
    return matched;
  }

  function parseSubScoreLine(line, keyRe, maxVal) {
    var m = line.match(keyRe);
    if (!m) return null;
    var rest = m[1].replace(/^\*+|\*+$/g, "").trim();
    var mNum = rest.match(/^(\d{1,2})(?:\s*(?:\/|out of)\s*\d{1,2})?(?:\s*[|:\-—]\s*(.*))?$/i);
    if (!mNum) return null;
    var val = Math.max(0, Math.min(maxVal, parseInt(mNum[1], 10)));
    var note = (mNum[2] || "").replace(/^\*+|\*+$/g, "").replace(/\.+$/, "").trim();
    return { score: val, max: maxVal, note: note };
  }

  function parseEvaluationResult(rawText, opts) {
    var s = String(rawText || "");
    s = s.replace(/<think>[\s\S]*?<\/think>/gi, "");
    s = s.replace(/```[a-zA-Z]*\n?/g, "").replace(/```/g, "").trim();
    var hits = "";
    var misses = "";
    var summary = "";
    var rating = null;
    var kinksSub = null;
    var boundsSub = null;
    var traitsSub = null;
    var pacingSub = null;
    var activeKey = "";
    var lines = s.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim().replace(/^(?:[-*\u2022]+|\d+[.):])\s*/, "").trim();
      if (!line) continue;
      var k = parseSubScoreLine(line, /^(?:\*\*)?KINKS_SCORE(?:\*\*)?\s*[:-]\s*(.*)$/i, 6);
      if (k) { activeKey = "kinks"; kinksSub = k; hits = k.note || "None"; continue; }
      var b = parseSubScoreLine(line, /^(?:\*\*)?BOUNDARIES_SCORE(?:\*\*)?\s*[:-]\s*(.*)$/i, 4);
      if (b) { activeKey = "boundaries"; boundsSub = b; misses = b.note || "Clean"; continue; }
      var t = parseSubScoreLine(line, /^(?:\*\*)?TRAITS_SCORE(?:\*\*)?\s*[:-]\s*(.*)$/i, 5);
      if (t) { activeKey = "traits"; traitsSub = t; continue; }
      var p = parseSubScoreLine(line, /^(?:\*\*)?PACING_SCORE(?:\*\*)?\s*[:-]\s*(.*)$/i, 5);
      if (p) { activeKey = "pacing"; pacingSub = p; continue; }
      var mHits = line.match(/^(?:\*\*)?HITS(?:\*\*)?\s*[:-]\s*(.*)$/i);
      if (mHits) { activeKey = "hits"; hits = mHits[1].replace(/^\*+|\*+$/g, "").trim(); continue; }
      var mMiss = line.match(/^(?:\*\*)?MISSES(?:\*\*)?\s*[:-]\s*(.*)$/i);
      if (mMiss) { activeKey = "misses"; misses = mMiss[1].replace(/^\*+|\*+$/g, "").trim(); continue; }
      var mSum = line.match(/^(?:\*\*)?(?:SUMMARY|REVIEW|VERDICT)(?:\*\*)?\s*[:-]\s*(.*)$/i);
      if (mSum) { activeKey = "summary"; summary = mSum[1].replace(/^\*+|\*+$/g, "").trim(); continue; }
      var mRate = line.match(/^(?:\*\*)?(?:RATING|SCORE|GRADE)(?:\*\*)?\s*[:-]\s*\**\s*(\d{1,2})\s*\**(?:\s*(?:\/|out of)\s*20)?\b/i);
      if (mRate) {
        activeKey = "rating";
        var n = parseInt(mRate[1], 10);
        if (!isNaN(n)) rating = Math.max(1, Math.min(20, n));
        continue;
      }
      if (activeKey === "summary") {
        summary = (summary ? summary + " " : "") + line.replace(/^\*+|\*+$/g, "").trim();
      }
    }

    var breakdown = null;
    var userTurns = opts && typeof opts.userTurns === "number" ? opts.userTurns : null;
    if (kinksSub && boundsSub && traitsSub && pacingSub) {
      var pacingScore = pacingSub.score;
      if (userTurns !== null && userTurns <= 1) pacingScore = Math.min(pacingScore, 1);
      else if (userTurns !== null && userTurns === 2) pacingScore = Math.min(pacingScore, 3);
      var sum = kinksSub.score + boundsSub.score + traitsSub.score + pacingScore;
      if (userTurns !== null && userTurns <= 1) sum = Math.min(sum, 10);
      else if (userTurns !== null && userTurns === 2) sum = Math.min(sum, 14);
      rating = Math.max(1, Math.min(20, sum));
      breakdown = {
        kinks: { score: kinksSub.score, max: 6, note: kinksSub.note },
        boundaries: { score: boundsSub.score, max: 4, note: boundsSub.note },
        traits: { score: traitsSub.score, max: 5, note: traitsSub.note },
        pacing: { score: pacingScore, max: 5, note: pacingSub.note }
      };
    } else {
      if (rating === null) {
        var alt = s.match(/\b(20|1\d|[1-9])\s*(?:\/|out of)\s*20\b/i);
        if (alt) rating = Math.max(1, Math.min(20, parseInt(alt[1], 10)));
      }
      if (rating !== null && userTurns !== null) {
        if (userTurns <= 1) rating = Math.min(rating, 10);
        else if (userTurns === 2) rating = Math.min(rating, 14);
      }
    }

    if (!summary && s && rating !== null) {
      summary = s.replace(/^(?:[-*\u2022]+\s*)?(?:\*\*)?(?:KINKS_SCORE|BOUNDARIES_SCORE|TRAITS_SCORE|PACING_SCORE|HITS|MISSES|RATING|SCORE|GRADE)[^\n]*$/gim, "").trim().slice(0, 360);
    }
    if (rating === null) return null;

    var profile = opts && opts.profile ? opts.profile : null;
    var discoveredKinks = profile ? matchProfileItems(profile.kinks, hits) : [];
    var trippedDislikes = profile ? matchProfileItems(profile.dislikes, misses) : [];

    return {
      rating: rating,
      breakdown: breakdown,
      hits: hits || "None",
      misses: misses || "Clean",
      discoveredKinks: discoveredKinks,
      trippedDislikes: trippedDislikes,
      summary: summary || "Evaluation completed."
    };
  }

  /*
   * MEMORY ORDER (2026-11-25). A memory file is named msg_<order>_day<day>_<scene id>.txt in the character's room. The order
   * is the game's page_id, which goes up every time the player advances a page and is restored with a save: so every
   * session gets its own file (a talk and a tryst on one day no longer overwrite each other; the server replaces only a
   * file with the same order, i.e. a refresh or a replayed page), and a reloaded earlier save hides memories made after it
   * (the server drops orders above max_visit). It used to be intimate_encounters, which a Lina night never raises.
   */
  function memoryOrder(s) {
    return Math.max(0, Number(s && s.page_id) || 0);
  }

  // Memories are written through OpenRouter, never Perchance (its context is too short and its summaries too loose), by the
  // OpenRouter model picked in the console's model list. With AI Studio selected (2026-12-04) they go to the AI Studio window
  // instead; the server falls back to OpenRouter if that window is closed or fails.
  function memoryModel() {
    return settings.model;
  }

  function memoryMode() {
    return settings.mode === "aistudio" ? "aistudio" : "openrouter";
  }

  // What the knowledge lookup reads: the player's latest words, then the turns before them, newest first (the opening prose last).
  function knowledgeFocusParts(playerText) {
    var texts = (session.turns || []).map(function (t) { return t && t.text; }).filter(Boolean).reverse();
    if (playerText && texts[0] !== playerText) texts.unshift(playerText);
    var parts = texts.slice(0, 3);
    if (parts.length < 3 && session.openingText) parts.push(session.openingText);
    return parts;
  }

  /*
   * KNOWLEDGE BY MEANING (2026-11-26): every pool's entries also live on the Mempalace server as one room (server.py
   * /sync_knowledge, /search_knowledge), so an entry can be found when nobody names it ("the old war", "the lords up north").
   * One room for all pools: one search a turn, and the page keeps only hits inside the character's reach (knowledgeMatches
   * extraIds), ranked below any keyword match. The page sends the entries once per load when their version (a hash of the
   * text) differs from the server's. With the server down, keyword matching still works alone.
   */
  var KNOWLEDGE_SEMANTIC_THRESHOLD = 0.45;
  var knowledgeSync = { done: false, busy: false };
  // What the room indexes for an entry: its pool, title, aliases and every text (as they read with no story flags set).
  function exportKnowledgeEntries() {
    var pools = knowledgePools(), out = [], seen = {};
    Object.keys(pools).forEach(function (pid) {
      (pools[pid].entries || []).forEach(function (e) {
        if (!e || !e.id || seen[e.id]) return;
        seen[e.id] = true;
        var also = (e.aliases || []).filter(function (a) { return String(a).toLowerCase() !== String(e.title).toLowerCase(); });
        var texts = [knowledgeText(e.common, {}), knowledgeText(e.learned, {}), knowledgeText(e.secret, {})].filter(Boolean);
        out.push({ id: e.id, pool: pid, text: e.title + " (" + (pools[pid].title || pid) + ")." + (also.length ? " Also called: " + also.join(", ") + "." : "") + " " + texts.join(" ") });
      });
    });
    return out;
  }
  function knowledgeVersion(entries) {
    var str = entries.map(function (e) { return e.id + "\u0001" + e.text; }).join("\u0002"), h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return entries.length + "-" + h.toString(36);
  }
  function syncKnowledgeToServer() {
    var baseUrl = getServerUrl();
    if (!baseUrl || knowledgeSync.done || knowledgeSync.busy) return;
    var entries = exportKnowledgeEntries();
    if (!entries.length) return;
    var version = knowledgeVersion(entries);
    var post = function (body) {
      return fetch(baseUrl + "/sync_knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
        body: JSON.stringify(body)
      }).then(function (r) { return r.ok ? r.json() : null; });
    };
    knowledgeSync.busy = true;
    post({ version: version }).then(function (d) {
      if (d && d.current) return d;
      return post({ version: version, entries: entries });
    }).then(function (d) { if (d) knowledgeSync.done = true; })
      .catch(function () { })
      .then(function () { knowledgeSync.busy = false; });
  }
  // A search takes under a second (Mempalace/search_worker.py), or 6 to 14s when the server falls back to the mempalace command, so it only runs when the player's
  // line sounds like talk about something: a question, or words like know, heard, tell, remember, about.
  var KNOWLEDGE_TALK_WORDS = /\?|\b(know|knew|heard|hear|tell|told|remember|about|who|what|where|why|ever|story|stories|rumou?rs?|news)\b/i;
  // Entry ids found by meaning for this turn, best first; [] when the line is not talk, or the server is down, slow (8s) or mining.
  function fetchKnowledgeHits(cfg, focusParts) {
    var baseUrl = getServerUrl();
    var query = (focusParts || []).slice(0, 2).join("\n").slice(0, 600);
    if (!baseUrl || !cfg || !cfg.knowledge || !query || !KNOWLEDGE_TALK_WORDS.test(String((focusParts || [])[0] || ""))) return Promise.resolve([]);
    var timeout = new Promise(function (resolve) { setTimeout(function () { resolve([]); }, 8000); });
    var ask = fetch(baseUrl + "/search_knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
      body: JSON.stringify({ query: query, limit: 6, threshold: KNOWLEDGE_SEMANTIC_THRESHOLD })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return (d && Array.isArray(d.hits)) ? d.hits.map(function (h) { return h.id; }) : []; })
      .catch(function () { return []; });
    return Promise.race([ask, timeout]);
  }

  function fetchMemories(threadId, queryText) {
    var baseUrl = getServerUrl();
    if (!baseUrl || !threadId) return Promise.resolve("");
    var s = statsNow();
    var currentDay = Number(s.campaign_day) || 1;
    var currentMinute = currentClockMinutes(s);
    var maxVisit = memoryOrder(s);
    return fetch(baseUrl + "/get_npc_memories", {
      method: "POST",
      headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
      body: JSON.stringify({
        thread_id: threadId,
        current_day: currentDay,
        current_minute: currentMinute,
        max_visit: maxVisit,
        query: queryText || ""
      })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(formatMemoryBlock)
      .catch(function () { return ""; });
  }

  // The memories as the prompt lists them. PROMISES & FOLLOW-UPS: the server returns only the last visit's unresolved
  // promises/plans on their own (server.py get_npc_memories), tagged with elapsed time so stale visit-night logistics never confuse the AI.
  function formatMemoryBlock(d) {
    if (!d || !Array.isArray(d.memories) || !d.memories.length) return "";
    var lines = d.memories.map(function (m) { return "- " + m.content; });
    // LASTING FACTS (server.py, 2026-12-23): the companion's list of what is true now, rebuilt after every saved visit, so it
    // goes first and wins over an older memory that says otherwise.
    if (Array.isArray(d.lasting) && d.lasting.length) {
      lines.unshift("- WHAT IS TRUE NOW (kept up to date after every visit; where an older memory below says otherwise, this holds): " + d.lasting.join("; "));
    }
    if (d.threads) {
      var when = d.threads_elapsed ? ("from " + d.threads_elapsed) : "from the last visit";
      lines.push("- UNRESOLVED PROMISES & PLANS (" + when + " — bring up only if still relevant, and never assume temporary details from that night still apply today): " + d.threads);
    }
    return lines.join("\n");
  }

  // The transcript sent to be summarised. The server notes a long one part by part (server.py MEMORY_CHUNK_OVER), so it is
  // sent whole up to 80000 characters; past that, its start and its end (where names, promises and goodbyes usually are).
  function memoryTranscript(text) {
    var MAX = 80000;
    if (text.length <= MAX) return text;
    return text.slice(0, 20000) + "\n\n[... middle of the scene left out ...]\n\n" + text.slice(text.length - (MAX - 20000));
  }

  function buildSessionMemoryMeta(activeCfg, s) {
    var threadId = resolveThreadId(activeCfg, s);
    if (!threadId) return null;
    var transcript = session.turns.map(function (t) {
      return (t.role === "user" ? "Player: " : "Scene: ") + t.text;
    }).join("\n\n");
    var dayNum = Number(s.campaign_day) || 1;
    var memId = "msg_" + Math.max(1, memoryOrder(s)) + "_day" + dayNum + "_" + String(activeCfg.id || "rp").replace(/[^A-Za-z0-9_]/g, "");
    var npcName = evalField(activeCfg.npcName, s) || evalField(activeCfg.title, s).split("\u2014")[0].trim() || "the companion";
    var locName = evalField(activeCfg.subtitle, s) || evalField(activeCfg.title, s) || "the scene";
    var settingForMemory = [evalField(activeCfg.setting, s), evalField(activeCfg._transitionNote, s)].filter(Boolean).join(" ");
    var dateLabel = formatMemoryDateLabel(s, activeCfg);
    var playerName = companionKnowsName(activeCfg, s) ? String(s.name || "") : "";
    var devName = (window.ampSaveLoad && typeof window.ampSaveLoad.getDeviceName === "function") ? window.ampSaveLoad.getDeviceName() : "";
    return {
      threadId: threadId,
      memId: memId,
      npcName: npcName,
      location: locName,
      setting: settingForMemory,
      dateLabel: dateLabel,
      playerName: playerName,
      character: String(s.name || ""),
      class_name: String(s.class_name || s.character_class || ""),
      device: devName,
      transcript: memoryTranscript(transcript)
    };
  }

  // A notice that stays on screen after the roleplay has closed, for a background memory save that failed (2026-12-23).
  // It used to fail without a word. "Try again" resends the same visit.
  function showMemorySaveNotice(npcName, reason, retry) {
    if (typeof document === "undefined" || !document.body || !document.createElement) return;
    var old = document.getElementById("rpMemSaveNotice");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var box = document.createElement("div");
    box.id = "rpMemSaveNotice";
    box.setAttribute("role", "alert");
    box.style.cssText = "position:fixed;right:16px;bottom:16px;max-width:340px;z-index:9999;padding:12px 14px;border-radius:8px;" +
      "background:#2b2320;color:#f3e9dc;border:1px solid #8a5a44;box-shadow:0 4px 16px rgba(0,0,0,.4);font:14px/1.4 Georgia,serif;";
    var msg = document.createElement("div");
    msg.textContent = npcName + "'s memory of this visit was not saved (" + reason + "). Earlier memories are unchanged.";
    box.appendChild(msg);
    var row = document.createElement("div");
    row.style.cssText = "margin-top:8px;text-align:right;";
    function btn(label, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "margin-left:8px;padding:3px 10px;cursor:pointer;";
      b.addEventListener("click", fn);
      row.appendChild(b);
      return b;
    }
    if (retry) {
      var again = btn("Try again", function () {
        again.disabled = true;
        again.textContent = "Saving\u2026";
        retry();
      });
    }
    btn("Dismiss", function () { if (box.parentNode) box.parentNode.removeChild(box); });
    box.appendChild(row);
    document.body.appendChild(box);
  }

  function sendBackgroundMemory(baseUrl, body, npcName) {
    var memoryOk = function (r) {
      return r.json().catch(function () { return null; }).then(function (d) {
        if (r.ok && d && d.status !== "failed") {
          var n = document.getElementById("rpMemSaveNotice");
          if (n && n.parentNode) n.parentNode.removeChild(n);
          return;
        }
        throw new Error((d && (d.error || d.reason)) || ("HTTP " + r.status));
      });
    };
    fetch(baseUrl + "/append_memory", {
      method: "POST",
      headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
      body: JSON.stringify(body)
    }).then(memoryOk).catch(function (err) {
      var reason = (err && err.message) || "the memory server did not answer";
      if (/Failed to fetch|NetworkError|Load failed/i.test(reason)) reason = "the memory server did not answer";
      showMemorySaveNotice(npcName, reason, function () { sendBackgroundMemory(baseUrl, body, npcName); });
    });
  }

  function commitSessionToMemPalace() {
    var baseUrl = getServerUrl();
    if (!baseUrl || !session.cfg || session.cfg.memory === false || session.saveMemory === false || session.turns.length === 0 || session.memoryCommitted) return;
    var meta = buildSessionMemoryMeta(session.cfg, statsNow());
    if (!meta) return;
    sendBackgroundMemory(baseUrl, {
      thread_id: meta.threadId,
      id: meta.memId,
      text: meta.transcript,
      distill: true,
      npc_name: meta.npcName,
      location: meta.location,
      setting: meta.setting,
      date_label: meta.dateLabel,
      player_name: meta.playerName,
      character: meta.character,
      class_name: meta.class_name,
      device: meta.device,
      mode: memoryMode(),
      model: memoryModel(),
      timeout: 120
    }, meta.npcName);
  }

  function resetMemorySessionState() {
    if (window.RPAudio) window.RPAudio.stop();
    session.active = false;
    session.id = null;
    session.originId = null;
    session.pageId = null;
    session.cfg = null;
    session.phase = "base";
    session.escalated = false;
    session.escalatedAtTurn = 0;
    session.pendingEscalate = false;
    session.ateMeal = false;
    session.hadDrink = false;
    session.intimacyAudio = false;
    session.tab = null;
    session.lockedEvalResult = null;
    session.sessionNonce = "";
    session.openingText = "";
    session.turns = [];
    session.advisedStarters = null;
    session.advisedBeats = null;
    session.adviseSeq += 1;
    session.evalSeq += 1;
    session.evalResult = null;
    session.evalBypass = false;
    session.memReviewSeq += 1;
    session.memReview = null;
    session.memoryCommitted = false;
    session.sceneReady = false;
    session.naturalComplete = false; session.exitLabel = ""; session.defaultNextLabel = ""; session.settled = false;
    session.triggerEval = null;
    session.triggerMemReview = null;
    session.handleTurnAction = null;
    session.syncNextBtn = null;
    session.boxEl = null;
    session.busy = false;
  }

  // Called on a genuine new game (see restoreGame() in web/util.js).
  // Clears any active RP session cache and assigns a fresh rp_world_id for the new playthrough
  // WITHOUT wiping other save slots' or other devices' MemPalace rooms on the server!
  RP.resetAll = function () {
    resetMemorySessionState();
    clearActiveSession();
    var s = statsNow();
    s.rp_world_id = "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };

  RP.getServerUrl = getServerUrl;
  RP.getMemoryModel = memoryModel;
  RP.currentClockMinutes = currentClockMinutes;
  RP.exportActiveSession = exportActiveSession;
  RP.prepareForSaveLoad = prepareForSaveLoad;
  RP.estimateTokens = estimateTokens;
  RP.getTokenBudget = getTokenBudget;
  RP.fitTurnsToTokenBudget = fitTurnsToTokenBudget;
  RP.parseAdvisedChoices = parseAdvisedChoices;
  RP.parseEvaluationResult = parseEvaluationResult;
  RP.formatWarmthDuration = formatWarmthDuration;
  RP.boonFor = boonFor;
  // For tools/rp_prompt_preview.js: the exact prompts a session would send, built from a scene id and a stats object.
  RP.resolveSceneConfig = resolveSceneConfig;
  RP.resolveEscalation = resolveEscalation;
  RP.resolvePillowTalk = resolvePillowTalk;
  RP.sceneKind = sceneKind;
  RP.SCENE_KINDS = SCENE_KINDS;
  RP.knowledgeMatches = knowledgeMatches;
  RP.knowledgeReach = knowledgeReach;
  RP.buildTurnContext = buildTurnContext;
  RP.exportKnowledgeEntries = exportKnowledgeEntries;
  RP.knowledgeVersion = knowledgeVersion;
  RP.KNOWLEDGE_SEMANTIC_THRESHOLD = KNOWLEDGE_SEMANTIC_THRESHOLD;
  RP.companionKnowsName = companionKnowsName;
  RP.memoryOrder = memoryOrder;
  RP.memoryTranscript = memoryTranscript;
  RP.formatMemoryBlock = formatMemoryBlock;
  RP.sendBackgroundMemory = sendBackgroundMemory;
  RP.formatMemoryDateLabel = formatMemoryDateLabel;
  RP.buildSystemPrompt = buildSystemPrompt;
  RP.buildAdvisorSystemPrompt = buildAdvisorSystemPrompt;
  RP.buildEvaluationSystemPrompt = buildEvaluationSystemPrompt;
  RP.resolveSceneProfile = resolveSceneProfile;
  RP.parseSceneReadyResponse = parseSceneReadyResponse;
  RP.resolveMenu = resolveMenu;
  RP.computeTab = computeTab;
  RP.purseCopper = purseCopper;
  RP.resolveExchange = resolveExchange;
  RP.resolveTradeTip = resolveTradeTip;
  RP.resolveAdaptiveTime = resolveAdaptiveTime;
  RP.suggestExtraMinutes = suggestExtraMinutes;
  RP.resolveSceneOutcomesSpec = resolveSceneOutcomesSpec;
  RP.exchangeAvailability = exchangeAvailability;
  RP.validateSceneOutcomes = validateSceneOutcomes;
  RP.buildOutcomeCheckPrompt = buildOutcomeCheckPrompt;
  RP.parseOutcomeCheckResponse = parseOutcomeCheckResponse;
  RP.giveableCopies = giveableCopies;

  if (typeof document === "undefined") return; // node tests stop here

  function liveTextContainer() {
    var c1 = document.querySelector("#container1 #text");
    if (c1) return c1;
    var texts = document.querySelectorAll("#text");
    return texts.length ? texts[texts.length - 1] : null;
  }

  function collectOpeningNarrative(textEl, stopNode) {
    var ps = textEl.querySelectorAll("p");
    var out = [];
    for (var i = 0; i < ps.length; i++) {
      if (ps[i] === stopNode) break;
      var t = (ps[i].textContent || "").replace(/\s+/g, " ").trim();
      if (!t || t.charAt(0) === "\u25C8" || (t.charAt(0) === "[" && t.charAt(t.length - 1) === "]")) continue;
      out.push(t);
    }
    return out.join("\n\n");
  }

  function renderTurnParagraphs(container, text, cssClass) {
    var paras = String(text || "").split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
    var created = [];
    paras.forEach(function (paraText) {
      var p;
      // Use window.printParagraph if available so TTSReader's hook automatically receives and queues the new paragraph!
      if (typeof window.printParagraph === "function") {
        p = window.printParagraph(paraText, container);
      } else {
        p = document.createElement("p");
        p.textContent = paraText;
        container.appendChild(p);
      }
      if (p) {
        if (cssClass) p.classList.add(cssClass);
        created.push(p);
      }
    });
    return created;
  }

  function createTurnBlock(role, text, beforeNode) {
    var textEl = liveTextContainer();
    if (!textEl) return null;
    var cssClass = role === "user" ? "rp-player-turn" : "rp-ai-turn";

    var wrap = document.createElement("div");
    wrap.className = "rp-turn";
    wrap.setAttribute("data-role", role);

    var content = document.createElement("div");
    content.className = "rp-turn-content";
    wrap.appendChild(content);

    var actions = document.createElement("div");
    actions.className = "rp-turn-actions";
    actions.innerHTML =
      '<button type="button" class="rp-tbtn" data-tact="edit" title="Edit this message">\u270E</button>' +
      '<button type="button" class="rp-tbtn" data-tact="regen" title="Regenerate AI response from here">\u21BB</button>' +
      '<button type="button" class="rp-tbtn rp-tbtn-del" data-tact="del" title="Delete this message">\u2715</button>';
    wrap.appendChild(actions);

    if (beforeNode && beforeNode.parentNode === textEl) {
      textEl.insertBefore(wrap, beforeNode);
    } else {
      textEl.appendChild(wrap);
    }

    var pEls = renderTurnParagraphs(content, text, cssClass);
    var turnObj = { role: role, text: text, wrap: wrap, content: content, actions: actions, pEls: pEls };
    wrap._rpTurn = turnObj;
    return turnObj;
  }

  function checkServerAndModels(box) {
    syncKnowledgeToServer();
    var dot = box.querySelector(".rp-dot");
    var badgeText = box.querySelector(".rp-badge-text");
    var modelSelect = box.querySelector(".rp-model-select");
    var memBtn = box.querySelector('[data-act="memories"]');
    var baseUrl = getServerUrl();
    if (!baseUrl) {
      dot.className = "rp-dot bad";
      badgeText.textContent = "No Server URL";
      return;
    }

    fetch(baseUrl + "/perchance_bridge/status", {
      headers: { "ngrok-skip-browser-warning": "true" }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (st) {
        if (!st) throw new Error("Unreachable");
        session.workerConnected = !!st.worker_connected;
        if (settings.mode === "aistudio") {
          return fetch(baseUrl + "/aistudio_bridge/status", { headers: { "ngrok-skip-browser-warning": "true" } })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (as) {
              var up = !!(as && as.worker_connected);
              dot.className = up ? "rp-dot ok" : "rp-dot warn";
              badgeText.textContent = up ? "AI Studio Ready" : "AI Studio window closed";
            });
        }
        if (session.workerConnected) {
          dot.className = "rp-dot ok";
          badgeText.textContent = "Perchance AI Ready";
        } else {
          dot.className = "rp-dot warn";
          badgeText.textContent = "OpenRouter Ready (Perchance tab closed)";
        }
      })
      .catch(function () {
        dot.className = "rp-dot bad";
        badgeText.textContent = "MemPalace Offline";
      });

    fetch(baseUrl + "/get_free_models", {
      headers: { "ngrok-skip-browser-warning": "true" }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.models) || !modelSelect) return;
        session.freeModels = data.models;
        var html = "";
        data.models.forEach(function (m) {
          var sel = m.id === settings.model ? " selected" : "";
          html += '<option value="' + esc(m.id) + '"' + sel + '>' + esc(m.name || m.id) + '</option>';
        });
        if (html) modelSelect.innerHTML = html;
        if (typeof session.onModelsLoaded === "function") session.onModelsLoaded();
      })
      .catch(function () { });

    if (memBtn && session.cfg && session.cfg.memory !== false) {
      var threadId = resolveThreadId(session.cfg, statsNow());
      if (threadId) {
        var maxV = memoryOrder(statsNow());
        fetch(baseUrl + "/get_npc_memories", {
          method: "POST",
          headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
          body: JSON.stringify({ thread_id: threadId, current_day: Number(statsNow().campaign_day) || 1, max_visit: maxV })
        }).then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            var count = (d && Array.isArray(d.all)) ? d.all.length : 0;
            memBtn.textContent = "Memories (" + count + ")";
          })
          .catch(function () { });
      }
    }
  }

  var DEFAULT_BEATS = [
    { label: "\u25B8 Let them lead", prompt: "Continue the moment naturally, letting the companion take the lead." },
    { label: "Slow & lingering", prompt: "Slow the pace down, savoring the touch and taking your time." },
    { label: "More urgent", prompt: "Tighten your grip and quicken the rhythm with deeper intensity." },
    { label: "Shift position", prompt: "Shift position, guiding the companion into a new angle." }
  ];

  function mountConsole(markerParagraph, sceneId) {
    var baseCfg = resolveSceneConfig(sceneId);
    if (!baseCfg) return;
    var cfg = baseCfg;
    var textEl = markerParagraph.parentNode;
    if (!textEl) return;

    var s = statsNow();
    session.active = true;
    session.id = sceneId;
    session.originId = sceneId;
    session.pageId = currentPageKey(sceneId);
    session.cfg = cfg;
    session.baseCfg = baseCfg;
    session.phase = "base";
    session.escalated = false;
    session.escalatedAtTurn = 0;
    session.pendingEscalate = false;
    session.ateMeal = false;
    session.hadDrink = false;
    session.intimacyAudio = false;
    session.tab = null;
    session.lockedEvalResult = null;
    session.sessionNonce = "";
    session.turns = [];
    session.advisedStarters = null;
    session.advisedBeats = null;
    session.adviseSeq += 1;
    session.evalSeq += 1;
    session.evalResult = null;
    session.evalBypass = false;
    session.memReviewSeq += 1;
    session.memReview = null;
    session.memoryCommitted = false;
    session.sceneReady = false;
    session.naturalComplete = false; session.exitLabel = ""; session.defaultNextLabel = ""; session.settled = false;
    session.triggerEval = null;
    session.triggerMemReview = null;
    session.handleTurnAction = null;
    session.syncNextBtn = null;
    session.saveMemory = cfg.memory !== false;
    session.busy = false;
    session.openingText = collectOpeningNarrative(textEl, markerParagraph);

    var box = document.createElement("div");
    box.className = "rp-box";
    box.id = "rpConsoleBox";
    session.boxEl = box;

    var title = evalField(cfg.title, s) || "Roleplay Session";
    var subtitle = evalField(cfg.subtitle, s) || "";
    var staticStarters = cfg.starters || [];
    var staticBeats = cfg.beats || DEFAULT_BEATS;
    var hasMem = cfg.memory !== false;

    box.innerHTML =
      '<div class="rp-head">' +
      '<div class="rp-title-wrap">' +
      '<div class="rp-title">\u25C8 ' + esc(title) + '</div>' +
      '<div class="rp-sub"' + (subtitle ? '' : ' style="display:none"') + '>' + esc(subtitle) + '</div>' +
      '</div>' +
      '<div class="rp-controls">' +
      '<span class="rp-locked-boon" hidden></span>' +
      '<span class="rp-badge" title="Connection status to MemPalace & Perchance">' +
      '<span class="rp-dot"></span><span class="rp-badge-text">Checking...</span>' +
      '</span>' +
      '<button type="button" class="rp-btn rp-btn-sm" data-act="scene-info" title="View the room, surroundings, and companion appearance for this scene">Scene</button>' +
      (hasMem ? '<button type="button" class="rp-btn rp-btn-sm" data-act="memories" title="View or edit what this companion remembers about you">Memories (0)</button>' : '') +
      '<select class="rp-select rp-mode-select" title="Choose AI Engine">' +
      '<option value="auto"' + (settings.mode === "auto" ? " selected" : "") + '>Auto (Perchance \u2192 OpenRouter)</option>' +
      '<option value="perchance"' + (settings.mode === "perchance" ? " selected" : "") + '>Perchance AI (Unrestricted)</option>' +
      '<option value="openrouter"' + (settings.mode === "openrouter" ? " selected" : "") + '>OpenRouter Free Models</option>' +
      '<option value="aistudio"' + (settings.mode === "aistudio" ? " selected" : "") + '>Google AI Studio (browser)</option>' +
      '</select>' +
      '<button type="button" class="rp-model-chip" data-act="models" title="Choose the OpenRouter model"' + (usesOwnModel(settings.mode) ? ' style="display:none"' : '') + '>' + esc(settings.model.split("/").pop()) + '</button>' +
      '<select class="rp-select rp-model-select" title="OpenRouter Model" style="display:none">' +
      '<option value="' + esc(settings.model) + '">' + esc(settings.model.split("/").pop()) + '</option>' +
      '</select>' +
      '</div>' +
      '</div>' +
      '<div class="rp-body">' +
      '<div class="rp-drawer rp-model-drawer" hidden>' +
      '<div class="rp-drawer-head">' +
      '<span>Choose a model</span>' +
      '<button type="button" class="rp-btn rp-btn-sm" data-act="close-models">\u00D7 Close</button>' +
      '</div>' +
      '<div class="rp-model-tools">' +
      '<input type="search" class="rp-model-search" placeholder="Search models">' +
      '<div class="rp-model-filters">' +
      '<button type="button" data-mfilter="all">All</button>' +
      '<button type="button" data-mfilter="free">Free</button>' +
      '<button type="button" data-mfilter="paid">Paid</button>' +
      '<button type="button" data-mfilter="starred">\u2605 Starred</button>' +
      '</div>' +
      '<label class="rp-mem-check"><input type="checkbox" class="rp-model-hide-banned"><span>Hide banned</span></label>' +
      '<label class="rp-mem-check" title="OpenRouter screens these prompts and refuses ones it flags"><input type="checkbox" class="rp-model-hide-moderated"><span>Hide moderated</span></label>' +
      '<select class="rp-select rp-model-sort" title="Sort">' +
      '<option value="cost">Cheapest</option>' +
      '<option value="newest">Newest</option>' +
      '<option value="context">Largest context</option>' +
      '<option value="used">Most used by you</option>' +
      '</select>' +
      '</div>' +
      '<div class="rp-model-count"></div>' +
      '<div class="rp-model-grid"></div>' +
      '</div>' +
      '<div class="rp-drawer rp-scene-drawer" hidden>' +
      '<div class="rp-drawer-head">' +
      '<span>Scene &amp; Surroundings</span>' +
      '<button type="button" class="rp-btn rp-btn-sm" data-act="close-scene-info">\u00D7 Close</button>' +
      '</div>' +
      '<div class="rp-scene-info-body"></div>' +
      '</div>' +
      '<div class="rp-drawer rp-mem-drawer" hidden>' +
      '<div class="rp-drawer-head">' +
      '<span>Companion Memories</span>' +
      '<button type="button" class="rp-btn rp-btn-sm" data-act="close-memories">\u00D7 Close</button>' +
      '</div>' +
      '<div class="rp-mem-list"></div>' +
      '</div>' +
      '<div class="rp-typing" hidden>' +
      '<div class="rp-typing-dots"><span></span><span></span><span></span></div>' +
      '<span class="rp-typing-text">Writing response...</span>' +
      '</div>' +
      '<div class="rp-eval-card" hidden></div>' +
      '<div class="rp-mem-review-card" hidden></div>' +
      '<div class="rp-escalate-bar" hidden></div>' +
      '<div class="rp-settle-bar" hidden>' +
      '<span class="rp-settle-text">The talk has come to a close.</span>' +
      '<button type="button" class="rp-btn rp-btn-sm" data-act="keep-talking">Keep talking</button>' +
      '</div>' +
      '<div class="rp-composer">' +
      '<div class="rp-starters"></div>' +
      '<div class="rp-beats" style="display:none"></div>' +
      '<div class="rp-offers rp-beats" style="display:none"></div>' +
      '<textarea class="rp-input" placeholder="Write what you do or say (or click a prompt chip above)..."></textarea>' +
      '<div class="rp-foot">' +
      '<div class="rp-actions-left">' +
      '<button type="button" class="rp-btn rp-btn-primary" data-act="send">Send / Continue</button>' +
      '<button type="button" class="rp-btn rp-btn-advise" data-act="advise" title="Ask the AI to advise context-aware choices for this moment (replaces static chips)">\u2726 Advise</button>' +
      '<button type="button" class="rp-btn rp-btn-reply" data-act="reply" title="Ask for a reply to what you have posted"' + (settings.autoReply ? ' hidden' : '') + '>Get reply</button>' +
      '</div>' +
      '<div class="rp-actions-right">' +
      '<label class="rp-mem-check rp-auto-reply-check" title="When unchecked, Send posts your turn without a reply, so you can have the last word"><input type="checkbox" class="rp-auto-reply-cb"' + (settings.autoReply ? ' checked' : '') + '><span>Auto reply</span></label>' +
      '<label class="rp-mem-check rp-voice-option" title="Uncheck to hear only your partner and shared sounds"><input type="checkbox" class="rp-player-voice"' + (settings.playerVoice ? ' checked' : '') + '><span>My voice</span></label>' +
      (hasMem ? '<label class="rp-mem-check" title="When checked, this scene will be distilled into a memory for this companion when you leave"><input type="checkbox" class="rp-save-mem-cb" checked><span>Save as memory</span></label>' : '') +
      '<span class="rp-status">Scene in progress. Type &quot;/end&quot; anytime to wrap up early.</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>';

    textEl.replaceChild(box, markerParagraph);

    var titleEl = box.querySelector(".rp-title");
    var subEl = box.querySelector(".rp-sub");
    var lockedBoonEl = box.querySelector(".rp-locked-boon");
    var escalateBarEl = box.querySelector(".rp-escalate-bar");
    var inputEl = box.querySelector(".rp-input");
    var statusEl = box.querySelector(".rp-status");
    var sendBtn = box.querySelector('[data-act="send"]');
    var adviseBtn = box.querySelector('[data-act="advise"]');
    var replyBtn = box.querySelector('[data-act="reply"]');
    var autoReplyCb = box.querySelector(".rp-auto-reply-cb");
    var modeSel = box.querySelector(".rp-mode-select");
    var modelSel = box.querySelector(".rp-model-select");
    var composerEl = box.querySelector(".rp-composer");
    var settleBarEl = box.querySelector(".rp-settle-bar");
    // SETTLED (2026-11-28): a talk the AI ended with [ACT_COMPLETE] swaps the composer for "Keep talking"; the exit stays shown.
    var voiceOption = box.querySelector(".rp-voice-option");
    var voiceCb = box.querySelector(".rp-player-voice");
    function setIntimacyAudio(state, cues) {
      var st = statsNow();
      var enabled = sceneKind(cfg) === SCENE_KINDS.intimate && !session.sceneReady && session.phase !== "pillow_talk";
      if ((!state || !enabled) && window.RPAudio) window.RPAudio.stop();
      session.intimacyAudio = enabled && window.RPAudio ?
        window.RPAudio.apply(state, cues || [], cfg, st, settings.playerVoice) : false;
      st.ambience_intimacy = !!(session.intimacyAudio && Object.keys(window.RPAudio.mix()).length);
      if (window.Ambience) window.Ambience.update();
    }
    voiceCb.addEventListener("change", function () {
      settings.playerVoice = voiceCb.checked;
      saveSettings();
      setIntimacyAudio(session.intimacyAudio);
    });

    function setSettled(on) {
      session.settled = !!on;
      if (settleBarEl) settleBarEl.hidden = !on;
      if (composerEl) composerEl.hidden = !!on;
    }
    var evalCardEl = box.querySelector(".rp-eval-card");
    var memReviewCardEl = box.querySelector(".rp-mem-review-card");
    var starterWrap = box.querySelector(".rp-starters");
    var beatsWrap = box.querySelector(".rp-beats");
    var offersWrap = box.querySelector(".rp-offers");
    var typingEl = box.querySelector(".rp-typing");
    var typingTextEl = box.querySelector(".rp-typing-text");
    var sceneDrawer = box.querySelector(".rp-scene-drawer");
    var sceneInfoBody = box.querySelector(".rp-scene-info-body");
    var memDrawer = box.querySelector(".rp-mem-drawer");
    var modelChip = box.querySelector(".rp-model-chip");
    var modelDrawer = box.querySelector(".rp-model-drawer");
    var modelGrid = box.querySelector(".rp-model-grid");
    var modelCount = box.querySelector(".rp-model-count");
    var modelSearch = box.querySelector(".rp-model-search");
    var modelSortSel = box.querySelector(".rp-model-sort");
    var modelHideBanned = box.querySelector(".rp-model-hide-banned");
    var modelHideModerated = box.querySelector(".rp-model-hide-moderated");
    var memList = box.querySelector(".rp-mem-list");
    var saveMemCb = box.querySelector(".rp-save-mem-cb");

    function insertPhaseDivider(labelText) {
      if (!labelText || !box || !box.parentNode) return;
      var div = document.createElement("div");
      div.className = "rp-phase-divider";
      div.textContent = "\u2014 " + labelText + " \u2014";
      box.parentNode.insertBefore(div, box);
    }

    function renderSceneInfoDrawer() {
      if (!sceneInfoBody) return;
      var st = statsNow();
      var settingText = [evalField(cfg.setting, st), evalField(cfg._transitionNote, st)].filter(Boolean).join(" ").trim();
      var companionText = String(evalField(cfg.companion, st) || "").trim();
      var sections = [];
      if (settingText) {
        // Split multi-room all-caps labels (e.g. "MAIN ROOM:", "BACK WASHROOM:", "GROUND-FLOOR PARLOR:") onto their own lines for quick scanning.
        var formattedSetting = settingText.replace(/\s+((?:[A-Z][A-Z'\u2019& -]{2,}):)/g, "\n\n$1");
        var settingParas = formattedSetting.split(/\n{2,}/).map(function (p) {
          return '<p class="rp-scene-text">' + esc(p.trim()) + '</p>';
        }).join("");
        sections.push(
          '<div class="rp-scene-section">' +
          '<div class="rp-scene-label">Surroundings</div>' +
          settingParas +
          '</div>'
        );
      }
      if (companionText) {
        sections.push(
          '<div class="rp-scene-section">' +
          '<div class="rp-scene-label">Companion</div>' +
          '<p class="rp-scene-text">' + esc(companionText) + '</p>' +
          '</div>'
        );
      }
      sceneInfoBody.innerHTML = sections.length
        ? sections.join("")
        : '<div class="rp-status">No scene details listed for this encounter.</div>';
    }

    function updateHeaderForCfg() {
      voiceOption.style.display = sceneKind(cfg) === SCENE_KINDS.intimate ? "" : "none";
      var st = statsNow();
      var t = evalField(cfg.title, st) || "Roleplay Session";
      var sub = evalField(cfg.subtitle, st) || "";
      if (titleEl) titleEl.textContent = "\u25C8 " + t;
      if (subEl) {
        subEl.textContent = sub;
        subEl.style.display = sub ? "" : "none";
      }
      if (sceneDrawer && !sceneDrawer.hidden) renderSceneInfoDrawer();
      if (lockedBoonEl) {
        if (session.lockedEvalResult) {
          var lockedRating = !session.lockedEvalResult.fallback ? (Number(session.lockedEvalResult.rating) || 0) : 0;
          var lockedCfg = session.escalated && baseCfg.escalate ? resolveSceneConfig(baseCfg.escalate.target) : baseCfg;
          var lb = boonFor(lockedCfg || cfg, lockedRating);
          lockedBoonEl.textContent = "\u2605 Locked: " + (session.lockedEvalResult.fallback ? "Base" : (lockedRating + "/20")) + " \u00B7 " + lb.bonusLabel + " (" + lb.label + ")";
          lockedBoonEl.hidden = false;
        } else {
          lockedBoonEl.hidden = true;
          lockedBoonEl.textContent = "";
        }
      }
    }

    function renderEscalateControls() {
      var st = statsNow();
      var escInfo = session.phase === "base" ? resolveEscalation(baseCfg, st) : null;
      var canEsc = !!(escInfo && escInfo.allowed && !session.evalResult && !session.lockedEvalResult && !session.memReview);
      // No manual "move to bed" button: only the AI's own readiness signal (pendingEscalate) offers the intimate scene.
      if (escalateBarEl) {
        if (canEsc && session.pendingEscalate) {
          var promptTitle = evalField(escInfo.spec.promptTitle, st) || "She is ready to take this further";
          var confirmLabel = escInfo.spec.confirmLabel || "Continue to intimate scene";
          escalateBarEl.innerHTML =
            '<span class="rp-escalate-text">\u2726 ' + esc(promptTitle) + '</span>' +
            '<div class="rp-escalate-actions">' +
            '<button type="button" class="rp-btn rp-btn-primary" data-act="confirm-escalate">' + esc(confirmLabel) + ' \u2192</button>' +
            '<button type="button" class="rp-btn" data-act="dismiss-escalate">Keep talking</button>' +
            '</div>';
          escalateBarEl.hidden = false;
        } else {
          escalateBarEl.hidden = true;
          escalateBarEl.innerHTML = "";
        }
      }
    }

    function performEscalation(isRestore) {
      var st = statsNow();
      var escInfo = resolveEscalation(baseCfg, st);
      if (!escInfo || !escInfo.targetCfg) return false;
      if (!isRestore && !escInfo.allowed) return false;
      var nextCfg = {};
      Object.keys(escInfo.targetCfg).forEach(function (k) { nextCfg[k] = escInfo.targetCfg[k]; });
      nextCfg._escalatedFromTalk = true;
      nextCfg._transitionNote = evalField(escInfo.spec.transitionNote, st) || "";
      cfg = nextCfg;
      session.cfg = cfg;
    session.baseCfg = baseCfg;
      session.id = cfg.id || escInfo.spec.target;
      session.phase = "escalated";
      session.escalated = true;
      session.pendingEscalate = false;
      session.sceneReady = false;
      session.naturalComplete = false; session.exitLabel = ""; setSettled(false);
      session.sessionNonce = "_esc";
      if (!isRestore) {
        session.escalatedAtTurn = session.turns.length;
        session.advisedStarters = null;
        session.advisedBeats = null;
        insertPhaseDivider(escInfo.spec.dividerText || "Moving to the bed");
      }
      staticStarters = cfg.starters || [];
      staticBeats = cfg.beats || DEFAULT_BEATS;
      st.rp_escalated = true;
      setIntimacyAudio(false);
      if (escInfo.spec.subplace) {
        st.scenery_subplace = escInfo.spec.subplace;
        if (window.Scenery && typeof window.Scenery.refresh === "function") {
          try { window.Scenery.refresh(); } catch (e) { }
        }
      }
      if (window.Ambience && typeof window.Ambience.refresh === "function") {
        try { window.Ambience.refresh(); } catch (e) { }
      }
      if (escInfo.spec.nextBtnLabel) {
        session.defaultNextLabel = escInfo.spec.nextBtnLabel;
      }
      var nextBtn = document.querySelector("#main button.next");
      if (nextBtn && session.defaultNextLabel) {
        nextBtn.textContent = session.defaultNextLabel;
      }
      updateHeaderForCfg();
      renderEscalateControls();
      renderChips();
      if (!isRestore) {
        saveActiveSession(inputEl ? inputEl.value : "");
        setStatus("Intimate scene active — hidden tastes and grading are now live. Type \"/end\" when finished.");
      }
      updateButtons();
      return true;
    }

    function performPillowTalk(isRestore) {
      var st = statsNow();
      var sourceCfg = (session.escalated && baseCfg.escalate) ? resolveSceneConfig(baseCfg.escalate.target) : baseCfg;
      var ptInfo = resolvePillowTalk(sourceCfg || cfg);
      if (!ptInfo || !ptInfo.targetCfg) return false;
      if (!isRestore) {
        session.lockedEvalResult = session.evalResult;
      }
      var lockedRating = (session.lockedEvalResult && !session.lockedEvalResult.fallback) ? (Number(session.lockedEvalResult.rating) || 0) : 0;
      st.rp_encounter_rating = lockedRating;
      st.rp_escalated = !!session.escalated;
      setIntimacyAudio(false);
      var nextCfg = {};
      Object.keys(ptInfo.targetCfg).forEach(function (k) { nextCfg[k] = ptInfo.targetCfg[k]; });
      nextCfg.kind = "talk";
      nextCfg._pillowTalk = true;
      nextCfg.supportsEvaluation = false;
      nextCfg.undressed = true;
      nextCfg._transitionNote = evalField(ptInfo.spec.settingNote, st) || "They have just finished being intimate.";
      cfg = nextCfg;
      session.cfg = cfg;
    session.baseCfg = baseCfg;
      session.id = ptInfo.spec.target;
      session.phase = "pillow_talk";
      session.pendingEscalate = false;
      session.evalResult = null;
      session.evalBypass = true;
      session.sceneReady = true;
      if (!isRestore) session.exitLabel = "";
      session.sessionNonce = "_pt";
      if (!isRestore) {
        session.advisedStarters = null;
        session.advisedBeats = null;
        insertPhaseDivider(ptInfo.spec.dividerText || "Quiet afterglow");
      }
      staticStarters = cfg.starters || [];
      staticBeats = cfg.beats || DEFAULT_BEATS;
      if (evalCardEl) {
        evalCardEl.hidden = true;
        evalCardEl.innerHTML = "";
      }
      if (composerEl) composerEl.hidden = false;
      updateHeaderForCfg();
      renderEscalateControls();
      renderChips();
      if (!isRestore) {
        saveActiveSession(inputEl ? inputEl.value : "");
        setStatus("Grade locked — linger and talk as long as you like, then click Next below when ready.");
      }
      updateButtons();
      if (!isRestore && inputEl && inputEl.focus) inputEl.focus();
      return true;
    }

    function renderChips() {
      if (starterWrap) {
        var useAdvisedStarters = Array.isArray(session.advisedStarters) && session.advisedStarters.length > 0;
        if (useAdvisedStarters) {
          starterWrap.innerHTML =
            '<div class="rp-chips-head">' +
            '<span class="rp-beats-label rp-beats-label-adv">\u2726 Advised Moves</span>' +
            '<button type="button" class="rp-chip rp-chip-reset" data-act="reset-chips" title="Restore the static fallback choices">\u21A9 Default</button>' +
            '</div>' +
            '<div class="rp-starters-grid">' +
            session.advisedStarters.map(function (c) {
              return (
                '<button type="button" class="rp-chip rp-chip-advised rp-chip-card" data-starter="' + esc(c.prompt) + '" title="' + esc(c.prompt) + '">' +
                '<span class="rp-card-title">' + esc(c.label) + '</span>' +
                '<span class="rp-card-desc">' + esc(c.prompt) + '</span>' +
                '</button>'
              );
            }).join("") +
            '</div>';
        } else {
          starterWrap.innerHTML =
            '<div class="rp-chips-head">' +
            '<span class="rp-beats-label">Opening Moves</span>' +
            '</div>' +
            '<div class="rp-starters-grid">' +
            staticStarters.map(function (st) {
              return (
                '<button type="button" class="rp-chip rp-chip-card" data-starter="' + esc(st) + '">' +
                '<span class="rp-card-desc">' + esc(st) + '</span>' +
                '</button>'
              );
            }).join("") +
            '</div>';
        }
      }

      if (beatsWrap) {
        var useAdvisedBeats = Array.isArray(session.advisedBeats) && session.advisedBeats.length > 0;
        beatsWrap.classList.toggle("rp-beats-advised", useAdvisedBeats);
        if (useAdvisedBeats) {
          beatsWrap.innerHTML =
            '<div class="rp-chips-head">' +
            '<span class="rp-beats-label rp-beats-label-adv">\u2726 Advised Moves</span>' +
            '<button type="button" class="rp-chip rp-chip-reset" data-act="reset-chips" title="Restore the static fallback choices">\u21A9 Default</button>' +
            '</div>' +
            '<div class="rp-starters-grid">' +
            session.advisedBeats.map(function (b) {
              return (
                '<button type="button" class="rp-chip rp-chip-advised rp-chip-card" data-beat="' + esc(b.prompt) + '" title="Click to load this draft into the text box">' +
                '<span class="rp-card-title">' + esc(b.label) + '</span>' +
                '<span class="rp-card-desc">' + esc(b.prompt) + '</span>' +
                '</button>'
              );
            }).join("") +
            '</div>';
        } else {
          var chipsHtml = staticBeats.map(function (b) {
            return '<button type="button" class="rp-chip rp-chip-beat" data-beat="' + esc(b.prompt) + '" title="' + esc(b.prompt) + '">' + esc(b.label) + '</button>';
          }).join("");
          beatsWrap.innerHTML = '<span class="rp-beats-label">Next Beat:</span>' + chipsHtml;
        }
      }
    }

    function renderOffers() {
      if (!offersWrap) return;
      var ex = resolveExchange(cfg, statsNow());
      if (!ex) {
        offersWrap.style.display = "none";
        offersWrap.innerHTML = "";
        return;
      }
      var av = exchangeAvailability(ex, statsNow(), "", 0);
      if (!av.availableTakes.length) {
        offersWrap.style.display = "none";
        offersWrap.innerHTML = "";
        return;
      }
      var who = companionRef(cfg, statsNow());
      offersWrap.innerHTML = '<span class="rp-beats-label">Offer:</span>' + av.availableTakes.map(function (it) {
        var prompt = "Take out the " + it.name + " from your pack and offer it to " + who + ".";
        var label = it.title + (it.owned > 1 ? " (" + it.owned + ")" : "");
        return '<button type="button" class="rp-chip rp-chip-beat" data-offer="' + esc(prompt) + '" title="' + esc(prompt) + '"' + (session.busy ? " disabled" : "") + '>' + esc(label) + '</button>';
      }).join("");
      offersWrap.style.display = "flex";
    }

    function updateChipsVisibility() {
      var hasTurns = session.turns.length > 0;
      var hasStarters = (Array.isArray(session.advisedStarters) && session.advisedStarters.length > 0) || staticStarters.length > 0;
      if (starterWrap) starterWrap.style.display = (!hasTurns && hasStarters) ? "" : "none";
      if (beatsWrap) beatsWrap.style.display = hasTurns ? "flex" : "none";
      renderOffers();
    }

    function syncChoiceScriptNextBtn(nextBtn) {
      var liveBox = document.getElementById("rpConsoleBox");
      if (!liveBox || liveBox !== session.boxEl) return;
      var nb = nextBtn || document.querySelector("#main button.next");
      if (!nb) return;
      // A talk scene (2026-11-28) shows its exit only once it is over: [ACT_COMPLETE] from the AI or /end from the player.
      if (!session.defaultNextLabel && nb.textContent) {
        session.defaultNextLabel = nb.textContent.trim();
      }
      var desiredLabel = (!cfg.fixedExitLabel && session.exitLabel) ? session.exitLabel : session.defaultNextLabel;
      if (desiredLabel && nb.textContent !== desiredLabel) {
        nb.textContent = desiredLabel;
      }
      var isTalkScene = sceneKind(cfg) === SCENE_KINDS.talk;
      var showNext = !session.evalResult && !session.memReview && (!!session.sceneReady || (!isTalkScene && !resolveSceneProfile(cfg, statsNow())));
      nb.style.display = showNext ? "" : "none";
      if (showNext) nb.disabled = !!session.busy;
    }
    session.syncNextBtn = syncChoiceScriptNextBtn;

    function updateButtons() {
      sendBtn.disabled = session.busy;
      if (adviseBtn) adviseBtn.disabled = session.busy;
      if (replyBtn) replyBtn.disabled = session.busy || !!session.evalResult || !!session.memReview;
      // The chip's cost a turn grows with the scene.
      if (!session.busy) renderModelChip();
      Array.prototype.forEach.call(box.querySelectorAll(".rp-chip"), function (c) {
        c.disabled = session.busy;
      });
      if (typingEl) typingEl.hidden = !session.busy;
      renderEscalateControls();
      updateChipsVisibility();
      syncChoiceScriptNextBtn();
    }

    function setStatus(msg) {
      if (statusEl) statusEl.textContent = msg;
    }

    function engineName(m) {
      return m === "perchance" ? "Perchance AI" : m === "aistudio" ? "AI Studio" : "OpenRouter";
    }

    function resolveActiveMode() {
      if (settings.mode === "auto") {
        return session.workerConnected ? "perchance" : "openrouter";
      }
      return settings.mode;
    }

    function dispatchRpGenerate(chosenMode, sysPrompt, buildPromptForMode, maxTokens, actionLabel, extraOpts) {
      var baseUrl = getServerUrl();
      var usrPrompt = buildPromptForMode(chosenMode, settings.model);
      // One id per scene on this page (and per job: the narrator, the helper and the grader each have their own prompt),
      // so OpenRouter keeps the scene on the provider that holds its prompt cache (server.py universal_core: session_id).
      // sessionNonce separates cache buckets cleanly when a session escalates to intimate or shifts to pillow talk.
      var job = String(actionLabel || "Generating").toLowerCase().replace(/[^a-z]+/g, "");
      var stickyId = ("cs_" + (session.pageId || session.id || "rp") + (session.sessionNonce || "") + "_" + (statsNow().rp_world_id || "") + "_" + job).replace(/[^A-Za-z0-9_:.-]/g, "_").slice(0, 200);
      var reqBody = {
        mode: chosenMode,
        model: settings.model,
        raw_mode: true,
        max_tokens: maxTokens,
        system: sysPrompt,
        prompt: usrPrompt,
        session_id: stickyId
      };
      if (extraOpts && extraOpts.reasoning_effort) {
        reqBody.reasoning_effort = extraOpts.reasoning_effort;
      }
      return fetch(baseUrl + "/rp_generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
        body: JSON.stringify(reqBody)
      }).then(function (r) { return r.json(); })
        .then(function (res) {
          if (res.status !== "SUCCESS" && settings.mode === "auto" && chosenMode === "perchance") {
            setStatus("Perchance tab asleep — falling back to OpenRouter...");
            if (typingTextEl) typingTextEl.textContent = actionLabel + " (OpenRouter fallback)...";
            var fallbackPrompt = buildPromptForMode("openrouter", settings.model);
            var fbBody = {
              mode: "openrouter",
              model: settings.model,
              raw_mode: true,
              max_tokens: maxTokens,
              system: sysPrompt,
              prompt: fallbackPrompt,
              session_id: stickyId
            };
            if (extraOpts && extraOpts.reasoning_effort) {
              fbBody.reasoning_effort = extraOpts.reasoning_effort;
            }
            return fetch(baseUrl + "/rp_generate", {
              method: "POST",
              headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
              body: JSON.stringify(fbBody)
            }).then(function (r2) { return r2.json(); });
          }
          return res;
        });
    }

    function renderMemoriesDrawer() {
      if (!memList) return;
      var threadId = resolveThreadId(cfg, statsNow());
      var baseUrl = getServerUrl();
      if (!threadId || !baseUrl) {
        memList.innerHTML = '<div class="rp-status">No persistent memory room for this scene.</div>';
        return;
      }
      memList.innerHTML = '<div class="rp-status">Loading memories...</div>';
      var st = statsNow();
      var maxV = memoryOrder(st);
      fetch(baseUrl + "/get_npc_memories", {
        method: "POST",
        headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
        body: JSON.stringify({ thread_id: threadId, current_day: Number(st.campaign_day) || 1, current_minute: currentClockMinutes(st), max_visit: maxV })
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var items = (d && Array.isArray(d.all)) ? d.all : [];
          var memBtn = box.querySelector('[data-act="memories"]');
          if (memBtn) memBtn.textContent = "Memories (" + items.length + ")";
          if (!items.length) {
            memList.innerHTML = '<div class="rp-status">No past memories recorded with this companion yet. Memories are distilled and saved when you finish a visit.</div>';
            return;
          }
          memList.innerHTML = items.map(function (m, idx) {
            var label = m.order ? ("Visit #" + m.order) : ("Memory #" + (idx + 1));
            if (m.saved_day) label += " \u00B7 Day " + m.saved_day;
            var rdBtn = m.has_transcript
              ? '<button type="button" class="rp-btn rp-btn-sm rp-btn-advise" data-act="redistill-mem" data-id="' + esc(m.source) + '" title="Re-distill this memory from the saved visit transcript using the currently selected model (does not overwrite until you click Save)">\u21BB Re-distill</button>'
              : '';
            return (
              '<div class="rp-mem-item" data-mem-id="' + esc(m.source) + '">' +
              '<div class="rp-mem-meta">' +
              '<span>' + esc(label) + '</span>' +
              '<div class="rp-actions-left">' +
              rdBtn +
              '<button type="button" class="rp-btn rp-btn-sm" data-act="save-mem" data-id="' + esc(m.source) + '">Save</button>' +
              '<button type="button" class="rp-btn rp-btn-sm" data-act="del-mem" data-id="' + esc(m.source) + '">Delete</button>' +
              '</div>' +
              '</div>' +
              '<textarea class="rp-mem-textarea">' + esc(m.content) + '</textarea>' +
              '</div>'
            );
          }).join("");
        })
        .catch(function () {
          memList.innerHTML = '<div class="rp-status">Could not reach MemPalace server.</div>';
        });
    }

    function renderTagRow(titleText, items, clsName) {
      if (!items || !items.length) return "";
      var pills = items.map(function (it) {
        return '<span class="rp-eval-tag ' + clsName + '" title="' + esc(it.cue || "") + '">' + esc(it.label) + '</span>';
      }).join("");
      return '<div class="rp-eval-row"><span class="rp-eval-row-label">' + esc(titleText) + '</span><div class="rp-eval-tags">' + pills + '</div></div>';
    }

    function renderEvalCard(result, nextBtn) {
      if (!evalCardEl || !result) return;
      var profile = resolveSceneProfile(cfg, statsNow());
      var dur = boonFor(cfg, result.fallback ? 0 : result.rating);
      var scoreText = result.fallback ? "Base Only" : (dur.rating + " / 20 · " + dur.tier);
      var boonText = result.fallback
        ? dur.name + ": " + dur.label + " (grading unavailable)"
        : dur.name + ": " + dur.bonusLabel + " · " + dur.label;

      var subscoresHtml = "";
      if (result.breakdown) {
        var bd = result.breakdown;
        subscoresHtml =
          '<div class="rp-eval-subscores">' +
          '<div class="rp-eval-sub" title="' + esc(bd.kinks.note || "") + '"><span>Kinks</span><strong>' + bd.kinks.score + '/' + bd.kinks.max + '</strong></div>' +
          '<div class="rp-eval-sub" title="' + esc(bd.boundaries.note || "") + '"><span>Boundaries</span><strong>' + bd.boundaries.score + '/' + bd.boundaries.max + '</strong></div>' +
          '<div class="rp-eval-sub" title="' + esc(bd.traits.note || "") + '"><span>Traits</span><strong>' + bd.traits.score + '/' + bd.traits.max + '</strong></div>' +
          '<div class="rp-eval-sub" title="' + esc(bd.pacing.note || "") + '"><span>Pacing</span><strong>' + bd.pacing.score + '/' + bd.pacing.max + '</strong></div>' +
          '</div>';
      }

      var discoveredKinks = Array.isArray(result.discoveredKinks) ? result.discoveredKinks : [];
      var trippedDislikes = Array.isArray(result.trippedDislikes) ? result.trippedDislikes : [];
      var profileHtml = "";
      if (profile) {
        var kinkPills = (profile.kinks || []).map(function (it) {
          var key = it.id || it.label;
          var found = discoveredKinks.indexOf(key) >= 0;
          return found
            ? '<span class="rp-eval-tag rp-eval-tag-hit" title="' + esc(it.cue || "") + '">\u2713 ' + esc(it.label) + '</span>'
            : '<span class="rp-eval-tag rp-eval-tag-unknown" title="Undiscovered preference">? Undiscovered</span>';
        }).join("");

        var trippedItems = (profile.dislikes || []).filter(function (it) {
          return trippedDislikes.indexOf(it.id || it.label) >= 0;
        });
        var dislikePills = trippedItems.length
          ? trippedItems.map(function (it) {
            return '<span class="rp-eval-tag rp-eval-tag-dislike" title="' + esc(it.cue || "") + '">\u2717 ' + esc(it.label) + '</span>';
          }).join("")
          : '<span class="rp-eval-tag rp-eval-tag-clean">\u2713 No Dislikes Tripped</span>';

        var traitsList = [];
        if (Array.isArray(profile.positiveTraits)) {
          profile.positiveTraits.forEach(function (t) { traitsList.push({ label: "+ " + t.label, cue: t.cue }); });
        }
        if (profile.negativeTrait) {
          traitsList.push({ label: "- " + profile.negativeTrait.label, cue: profile.negativeTrait.cue, isNeg: true });
        }
        var traitTagsHtml = traitsList.length
          ? '<div class="rp-eval-row"><span class="rp-eval-row-label">Temperament:</span><div class="rp-eval-tags">' +
          traitsList.map(function (t) {
            return '<span class="rp-eval-tag ' + (t.isNeg ? "rp-eval-tag-neg" : "rp-eval-tag-pos") + '" title="' + esc(t.cue || "") + '">' + esc(t.label) + '</span>';
          }).join("") +
          '</div></div>'
          : "";

        profileHtml =
          '<div class="rp-eval-profile">' +
          '<div class="rp-eval-profile-head">Companion Readout (' + discoveredKinks.length + '/' + (profile.kinks ? profile.kinks.length : 0) + ' Kinks Found)</div>' +
          '<div class="rp-eval-row"><span class="rp-eval-row-label">Kinks:</span><div class="rp-eval-tags">' + kinkPills + '</div></div>' +
          '<div class="rp-eval-row"><span class="rp-eval-row-label">Dislikes:</span><div class="rp-eval-tags">' + dislikePills + '</div></div>' +
          traitTagsHtml +
          '</div>';
      }

      var feedbackLines = [];
      if (result.breakdown) {
        if (result.breakdown.traits.note) feedbackLines.push('<div><strong>Temperament:</strong> ' + esc(result.breakdown.traits.note) + '</div>');
        if (result.breakdown.pacing.note) feedbackLines.push('<div><strong>Pacing:</strong> ' + esc(result.breakdown.pacing.note) + '</div>');
      } else {
        if (result.hits) feedbackLines.push('<div><strong>What landed:</strong> ' + esc(result.hits) + '</div>');
        if (result.misses) feedbackLines.push('<div><strong>Where you slipped:</strong> ' + esc(result.misses) + '</div>');
      }

      var ptInfo = !session.lockedEvalResult ? resolvePillowTalk(cfg) : null;
      var pillowBtnHtml = ptInfo
        ? '<button type="button" class="rp-btn rp-btn-pillow" data-act="pillow-talk" title="Lock this grade and boon, then linger in quiet afterglow conversation">' + esc(ptInfo.spec.buttonLabel || "Accept Grade & Pillow Talk") + '</button>'
        : '';

      evalCardEl.innerHTML =
        '<div class="rp-eval-head">' +
        '<div class="rp-eval-title">\u2726 Post-Scene Review</div>' +
        '<div class="rp-eval-badges">' +
        '<span class="rp-eval-score">' + esc(scoreText) + '</span>' +
        '<span class="rp-eval-boon">' + esc(boonText) + '</span>' +
        '</div>' +
        '</div>' +
        subscoresHtml +
        '<div class="rp-eval-summary">' + esc(result.summary || "") + '</div>' +
        (feedbackLines.length ? '<div class="rp-eval-feedback">' + feedbackLines.join("") + '</div>' : '') +
        profileHtml +
        '<div class="rp-eval-foot">' +
        '<button type="button" class="rp-btn" data-act="resume-rp" title="Return to the scene and keep roleplaying before finishing">\u2190 Continue Roleplay</button>' +
        '<div class="rp-actions-left">' +
        '<button type="button" class="rp-btn rp-btn-advise" data-act="retry-eval" title="Re-run the AI evaluation before continuing (works with any engine or model selected above)">\u21BB Re-evaluate</button>' +
        pillowBtnHtml +
        '<button type="button" class="rp-btn rp-btn-primary" data-act="finish-eval">Continue &amp; Rest \u2192</button>' +
        '</div>' +
        '</div>';

      evalCardEl.hidden = false;
      if (composerEl) composerEl.hidden = true;
      renderEscalateControls();
      syncChoiceScriptNextBtn(nextBtn);
      if (evalCardEl.scrollIntoView) {
        evalCardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function runPostSceneEvaluation(nextBtn) {
      setIntimacyAudio(false);
      if (session.lockedEvalResult) {
        var lockedVal = !session.lockedEvalResult.fallback ? (Number(session.lockedEvalResult.rating) || 0) : 0;
        statsNow().rp_encounter_rating = lockedVal;
        statsNow().rp_escalated = !!session.escalated;
        session.evalBypass = true;
        if (nextBtn) nextBtn.click();
        return;
      }
      if (session.evalResult) {
        renderEvalCard(session.evalResult, nextBtn);
        return;
      }
      if (session.busy) return;
      var profile = resolveSceneProfile(cfg, statsNow());
      if (!profile || session.turns.length === 0) {
        session.evalBypass = true;
        if (nextBtn) nextBtn.click();
        return;
      }

      session.busy = true;
      var mySeq = ++session.evalSeq;
      if (nextBtn) nextBtn.disabled = true;
      updateButtons();

      var chosenMode = resolveActiveMode();
      var waitMsg = "Reviewing encounter (" + engineName(chosenMode) + ")...";
      setStatus(waitMsg);
      if (typingTextEl) typingTextEl.textContent = waitMsg;

      var evalTurnsSlice = (session.escalated && session.escalatedAtTurn > 0)
        ? session.turns.slice(session.escalatedAtTurn)
        : session.turns;
      var userTurnsCount = evalTurnsSlice.filter(function (t) { return t.role === "user"; }).length;
      var evalParseOpts = { userTurns: userTurnsCount, profile: profile };
      var evalSys = buildEvaluationSystemPrompt(cfg, statsNow(), profile);
      dispatchRpGenerate(
        chosenMode,
        evalSys,
        function (m, mid) { return buildEvaluationUserPrompt(evalSys, m, mid); },
        3200,
        "Grading"
      ).then(function (res) {
        if (mySeq !== session.evalSeq) return;
        var parsed = (res && res.status === "SUCCESS" && res.text) ? parseEvaluationResult(res.text, evalParseOpts) : null;
        if (!parsed && settings.mode === "auto" && res && res.mode === "perchance") {
          if (typingTextEl) typingTextEl.textContent = "Retrying grade via OpenRouter...";
          setStatus("Perchance grading unparseable — retrying via OpenRouter...");
          return dispatchRpGenerate(
            "openrouter",
            evalSys,
            function (m, mid) { return buildEvaluationUserPrompt(evalSys, m, mid); },
            3200,
            "Grading"
          ).then(function (res2) {
            if (mySeq !== session.evalSeq) return;
            var parsed2 = (res2 && res2.status === "SUCCESS" && res2.text) ? parseEvaluationResult(res2.text, evalParseOpts) : null;
            finishEvalResponse(res2, parsed2);
          });
        }
        finishEvalResponse(res, parsed);
      }).catch(function (err) {
        if (mySeq !== session.evalSeq) return;
        session.busy = false;
        session.evalResult = {
          rating: 0,
          fallback: true,
          hits: "N/A",
          misses: "N/A",
          summary: "Network error during grading (" + (err && err.message ? err.message : String(err)) + "), so " + boonFor(cfg, 0).name + " keeps its base duration of " + boonFor(cfg, 0).label + "."
        };
        saveActiveSession(inputEl.value);
        updateButtons();
        renderEvalCard(session.evalResult, nextBtn);
      });

      function finishEvalResponse(res, parsed) {
        session.busy = false;
        if (parsed) {
          session.evalResult = parsed;
        } else {
          var errMsg = (res && (res.error || res.reason)) || "Could not parse AI grade";
          var rawSnippet = (res && res.text) ? (" Raw reply: \"" + String(res.text).replace(/\s+/g, " ").trim().slice(0, 140) + "\"") : "";
          session.evalResult = {
            rating: 0,
            fallback: true,
            hits: "N/A",
            misses: "N/A",
            summary: "Grading could not complete (" + errMsg + "), so " + boonFor(cfg, 0).name + " keeps its base duration of " + boonFor(cfg, 0).label + "." + rawSnippet
          };
        }
        saveActiveSession(inputEl.value);
        updateButtons();
        renderEvalCard(session.evalResult, nextBtn);
      }
    }

    session.triggerEval = runPostSceneEvaluation;

    function needsMemoryReview() {
      return !!(cfg && cfg.memory !== false && session.saveMemory !== false &&
        session.turns.length > 0 && !session.memoryCommitted &&
        getServerUrl() && resolveThreadId(cfg, statsNow()));
    }

    function needsExitReview() {
      return needsMemoryReview() || !!(session.turns.length > 0 && !session.memoryCommitted &&
        resolveSceneOutcomesSpec(baseCfg, cfg, statsNow()));
    }

    function applyOutcomesToStats(outcomes) {
      var st = statsNow();
      var spec = resolveSceneOutcomesSpec(baseCfg, cfg, st);
      if (!spec) return;
      var o = validateSceneOutcomes(outcomes, spec, st);
      if (spec.hosp) {
        if (spec.hosp.meal) st.rp_ate_meal = !!o.ateMeal;
        if (spec.hosp.drink) st.rp_had_drink = !!o.hadDrink;
        if (spec.hosp.sleep) st.rp_slept = !!o.slept;
        if (spec.hosp.wash) st.rp_washed = !!o.washed;
      }
      if (spec.ex) {
        st.rp_took_id = o.tookId || "none";
        st.rp_took_qty = o.tookQty || 0;
        st.rp_gave_id = o.gaveId || "none";
        st.rp_gave_qty = o.gaveQty || 0;
        st.rp_gave_earned = !!o.gaveEarned;
      }
      if (spec.tip) {
        if (!spec.tip.onCooldown && o.sharedTradeTip) {
          st.rp_trade_tip_key = spec.tip.key;
          st.rp_trade_tip_place = spec.tip.place;
        } else {
          st.rp_trade_tip_key = "none";
          st.rp_trade_tip_place = "";
        }
      }
      if (spec.time) {
        st.rp_extra_minutes = o.slept ? 0 : (Number(o.extraMinutes) || 0);
      }
    }

    function advanceChoiceScriptPage() {
      session.evalBypass = true;
      var nb = document.querySelector("#main button.next");
      if (nb) {
        nb.style.display = "";
        nb.disabled = false;
        nb.click();
      }
    }

    function renderOutcomesStripHtml(outcomes, spec) {
      if (!spec) return "";
      var st = statsNow();
      var o = validateSceneOutcomes(outcomes, spec, st);
      var hosp = spec.hosp;
      var ex = spec.ex;
      var tip = spec.tip;
      var who = companionRef(baseCfg, st);
      var checks = [];
      if (hosp && hosp.meal) {
        checks.push('<label class="rp-outcome-check"><input type="checkbox" data-outcome="ateMeal"' + (o.ateMeal ? ' checked' : '') + '><span>Ate meal</span></label>');
      }
      if (hosp && hosp.drink) {
        checks.push('<label class="rp-outcome-check"><input type="checkbox" data-outcome="hadDrink"' + (o.hadDrink ? ' checked' : '') + '><span>Had drink</span></label>');
      }
      if (hosp && hosp.sleep) {
        checks.push('<label class="rp-outcome-check"><input type="checkbox" data-outcome="slept"' + (o.slept ? ' checked' : '') + '><span>Stayed the night (slept)</span></label>');
      }
      if (hosp && hosp.wash) {
        checks.push('<label class="rp-outcome-check"><input type="checkbox" data-outcome="washed"' + (o.washed ? ' checked' : '') + '><span>Bathed / washed up</span></label>');
      }
      if (tip && !tip.onCooldown) {
        checks.push('<label class="rp-outcome-check"><input type="checkbox" data-outcome="sharedTradeTip"' + (o.sharedTradeTip ? ' checked' : '') + '><span>Trade tip: ' + esc(tip.place) + ' (update Tradebook)</span></label>');
      }
      var selects = [];
      if (ex && ex.takes.length) {
        var curTookVal = (o.tookId && o.tookQty > 0) ? (o.tookId + ":" + o.tookQty) : "";
        var tookOpts = ['<option value="">None</option>'];
        o.availableTakes.forEach(function (it) {
          for (var q = 1; q <= it.cap; q++) {
            var val = it.id + ":" + q;
            var lbl = it.title + (q > 1 ? " \u00d7" + q : "");
            tookOpts.push('<option value="' + esc(val) + '"' + (curTookVal === val ? ' selected' : '') + '>' + esc(lbl) + '</option>');
          }
        });
        selects.push(
          '<label class="rp-outcome-field"><span>Gave to ' + esc(who) + ':</span>' +
          '<select class="rp-select rp-outcome-select" data-outcome="took"' + (o.availableTakes.length ? '' : ' disabled') + '>' +
          (o.availableTakes.length ? tookOpts.join("") : '<option value="">None in pack</option>') +
          '</select></label>'
        );
      }
      if (ex && ex.gives.length) {
        var gaveOpts = ['<option value="">None</option>'];
        o.availableGives.forEach(function (it) {
          gaveOpts.push('<option value="' + esc(it.id) + '"' + (o.gaveId === it.id ? ' selected' : '') + '>' + esc(it.title) + '</option>');
        });
        selects.push(
          '<label class="rp-outcome-field"><span>Received from ' + esc(who) + ':</span>' +
          '<select class="rp-select rp-outcome-select" data-outcome="gave"' + (o.availableGives.length ? '' : ' disabled') + '>' +
          (o.availableGives.length
            ? gaveOpts.join("")
            : (o.canGiveToday ? '<option value="">None available</option>' : '<option value="">On cooldown today</option>')) +
          '</select></label>'
        );
      }
      if (spec.time && spec.time.options && spec.time.options.length) {
        var timeOpts = spec.time.options.map(function (opt) {
          return '<option value="' + esc(String(opt.extra)) + '"' + (o.extraMinutes === opt.extra ? ' selected' : '') + '>' + esc(opt.label) + '</option>';
        });
        selects.push(
          '<label class="rp-outcome-field"><span>Time spent:</span>' +
          '<select class="rp-select rp-outcome-select" data-outcome="extraMinutes"' + (o.slept ? ' disabled' : '') + '>' +
          (o.slept ? '<option value="0">Until morning (slept)</option>' : timeOpts.join("")) +
          '</select></label>'
        );
      }
      return (
        '<div class="rp-outcomes-box">' +
        '<div class="rp-outcomes-title">Scene Outcomes <span class="rp-outcomes-sub">(applied when you leave)</span></div>' +
        (checks.length ? '<div class="rp-outcomes-row">' + checks.join("") + '</div>' : '') +
        (selects.length ? '<div class="rp-outcomes-row">' + selects.join("") + '</div>' : '') +
        '</div>'
      );
    }

    function renderMemReviewCard(review, nextBtn) {
      if (!memReviewCardEl || !review) return;
      var st = statsNow();
      var spec = resolveSceneOutcomesSpec(baseCfg, cfg, st);
      var noMem = !!review.noMemory;
      var modelShort = String(review.model || memoryModel() || "").split("/").pop();
      var isErr = !noMem && !!review.error;
      var backLabel = (review.fromEval && session.evalResult) ? "\u2190 Back to Grade" : "\u2190 Continue Roleplay";
      var metaBadge = (review.npcName || companionRef(baseCfg, st) || "Companion") + (review.dateLabel ? (" \u00B7 " + review.dateLabel) : "");
      var statusBadge = noMem
        ? '<span class="rp-eval-boon">Outcomes Only</span>'
        : (isErr
          ? '<span class="rp-eval-boon rp-mem-badge-err">Distill Failed</span>'
          : '<span class="rp-eval-boon">' + esc(modelShort || "OpenRouter") + (review.chunked ? " \u00B7 chunked" : "") + '</span>');

      if (spec) {
        review.outcomes = validateSceneOutcomes(review.outcomes, spec, st);
      }
      var outcomesHtml = spec ? renderOutcomesStripHtml(review.outcomes, spec) : "";

      memReviewCardEl.innerHTML =
        '<div class="rp-eval-head">' +
        '<div class="rp-eval-title">\u2726 ' + (noMem ? 'Scene Outcomes Review' : 'Visit Memory Review') + '</div>' +
        '<div class="rp-eval-badges">' +
        '<span class="rp-eval-boon">' + esc(metaBadge) + '</span>' +
        statusBadge +
        '</div>' +
        '</div>' +
        (isErr ? '<div class="rp-mem-review-error"><strong>Distillation error:</strong> ' + esc(review.error) + ' \u2014 pick another model above and click Re-distill, or write/edit the memory manually below.</div>' : '') +
        (noMem ? '' : '<textarea class="rp-mem-textarea rp-mem-review-ta" placeholder="Write or edit what this companion should remember from this visit..."></textarea>') +
        (noMem ? '' : '<div class="rp-mem-review-hint">Review or edit before saving to MemPalace. Switch models in the header above and click <strong>Re-distill</strong> to redo from this visit\u2019s transcript.</div>') +
        outcomesHtml +
        '<div class="rp-eval-foot">' +
        '<div class="rp-actions-left">' +
        '<button type="button" class="rp-btn" data-act="back-from-mem-review">' + esc(backLabel) + '</button>' +
        (noMem ? '' : '<button type="button" class="rp-btn" data-act="skip-mem-review" title="Leave this scene without saving a memory">Leave without saving</button>') +
        '</div>' +
        '<div class="rp-actions-left">' +
        (noMem ? '' : '<button type="button" class="rp-btn rp-btn-advise" data-act="redistill-mem-review" title="Re-distill this visit\u2019s memory using the currently selected model">\u21BB Re-distill</button>') +
        (noMem
          ? '<button type="button" class="rp-btn rp-btn-primary" data-act="skip-mem-review">Confirm &amp; Continue \u2192</button>'
          : '<button type="button" class="rp-btn rp-btn-primary" data-act="save-mem-review">Save Memory &amp; Continue \u2192</button>') +
        '</div>' +
        '</div>';

      var ta = memReviewCardEl.querySelector(".rp-mem-review-ta");
      if (ta) {
        ta.value = review.text || "";
        ta.addEventListener("input", function () {
          if (session.memReview) {
            session.memReview.text = ta.value;
            saveActiveSession(inputEl.value);
          }
        });
      }

      if (spec) {
        Array.prototype.forEach.call(memReviewCardEl.querySelectorAll("[data-outcome]"), function (el) {
          el.addEventListener("change", function () {
            if (!session.memReview) return;
            var cur = Object.assign({}, session.memReview.outcomes || {});
            var field = el.getAttribute("data-outcome");
            if (field === "ateMeal") cur.ateMeal = !!el.checked;
            else if (field === "hadDrink") cur.hadDrink = !!el.checked;
            else if (field === "slept") cur.slept = !!el.checked;
            else if (field === "washed") cur.washed = !!el.checked;
            else if (field === "sharedTradeTip") cur.sharedTradeTip = !!el.checked;
            else if (field === "extraMinutes") cur.extraMinutes = Number(el.value) || 0;
            else if (field === "took") {
              var parts = String(el.value || "").split(":");
              cur.tookId = parts[0] || "";
              cur.tookQty = parts[0] ? (Number(parts[1]) || 1) : 0;
            } else if (field === "gave") {
              cur.gaveId = String(el.value || "");
            }
            session.memReview.outcomes = validateSceneOutcomes(cur, spec, statsNow());
            saveActiveSession(inputEl.value);
            if (field === "took" || field === "slept") {
              // Changing what was given can unlock/lock earned rewards; toggling slept disables/enables Time spent.
              renderMemReviewCard(session.memReview, nextBtn);
            }
          });
        });
      }

      if (evalCardEl) evalCardEl.hidden = true;
      if (composerEl) composerEl.hidden = true;
      memReviewCardEl.hidden = false;
      renderEscalateControls();
      syncChoiceScriptNextBtn(nextBtn);
      if (memReviewCardEl.scrollIntoView) {
        memReviewCardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    function runMemoryPreview(nextBtn, fromEval) {
      if (session.busy) return;
      setIntimacyAudio(false);
      var st = statsNow();
      var wantMem = needsMemoryReview();
      var spec = resolveSceneOutcomesSpec(baseCfg, cfg, st);
      if (!wantMem && !spec) {
        session.memoryCommitted = true;
        advanceChoiceScriptPage();
        return;
      }
      var meta = buildSessionMemoryMeta(cfg, st);
      if (wantMem && !meta) wantMem = false;
      if (!wantMem && !spec) {
        session.memoryCommitted = true;
        advanceChoiceScriptPage();
        return;
      }

      var prevDraft = (session.memReview && session.memReview.text) ? session.memReview.text : "";
      var keepFromEval = fromEval !== undefined ? !!fromEval : !!(session.memReview && session.memReview.fromEval);
      var chosenModel = memoryModel();
      var shortModel = String(chosenModel || "").split("/").pop();

      session.busy = true;
      var mySeq = ++session.memReviewSeq;
      if (evalCardEl) evalCardEl.hidden = true;
      if (memReviewCardEl) memReviewCardEl.hidden = true;
      if (composerEl) composerEl.hidden = true;
      if (nextBtn) nextBtn.disabled = true;
      updateButtons();

      var npcLabel = (meta && meta.npcName) || companionRef(baseCfg, st) || "Companion";
      var waitMsg = wantMem
        ? ("Recording memory" + (spec ? " & checking outcomes" : "") + " for " + npcLabel + " (" + shortModel + ")...")
        : ("Checking scene outcomes (" + shortModel + ")...");
      setStatus(waitMsg);
      if (typingTextEl) typingTextEl.textContent = waitMsg;

      var memPromise = wantMem
        ? fetch(getServerUrl() + "/append_memory", {
          method: "POST",
          headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
          body: JSON.stringify({
            thread_id: meta.threadId,
            id: meta.memId,
            text: meta.transcript,
            distill: true,
            preview: true,
            npc_name: meta.npcName,
            location: meta.location,
            setting: meta.setting,
            date_label: meta.dateLabel,
            player_name: meta.playerName,
            character: meta.character,
            class_name: meta.class_name,
            device: meta.device,
            mode: memoryMode(),
            model: chosenModel,
            timeout: 120
          })
        }).then(function (r) {
          return r.json().catch(function () { return { status: "failed", error: "HTTP " + r.status }; });
        }).catch(function (err) {
          return { status: "failed", error: (err && err.message) ? err.message : "Could not reach MemPalace server" };
        })
        : Promise.resolve(null);

      var transcriptText = (meta && meta.transcript) ? meta.transcript : memoryTranscript(baseCfg, st);
      var userTurns = (session.turns || []).filter(function (t) { return t && t.role === "user"; }).length;
      var defaultExtra = (spec && spec.time) ? suggestExtraMinutes(spec.time, userTurns) : 0;
      var needsLlmAudit = !!(spec && (spec.hosp || spec.ex || spec.tip));
      var outcomePromise = (needsLlmAudit && getServerUrl())
        ? (function () {
          var op = buildOutcomeCheckPrompt(spec, baseCfg, st, transcriptText);
          return dispatchRpGenerate(
            memoryMode(),
            op.system,
            function () { return op.user; },
            300,
            "Outcomes"
          ).then(function (res) {
            var parsed = (res && res.status === "SUCCESS" && res.text)
              ? parseOutcomeCheckResponse(res.text, spec, statsNow())
              : null;
            var out = parsed || validateSceneOutcomes(null, spec, statsNow());
            if (spec && spec.time && !out.slept) out.extraMinutes = defaultExtra;
            return validateSceneOutcomes(out, spec, statsNow());
          }).catch(function () {
            return validateSceneOutcomes({ extraMinutes: defaultExtra }, spec, statsNow());
          });
        })()
        : Promise.resolve(spec ? validateSceneOutcomes({ extraMinutes: defaultExtra }, spec, st) : null);

      Promise.all([memPromise, outcomePromise]).then(function (both) {
        if (mySeq !== session.memReviewSeq) return;
        session.busy = false;
        var res = both[0];
        var outcomes = both[1];
        if (!wantMem) {
          session.memReview = {
            status: "ready",
            text: "",
            error: "",
            model: chosenModel,
            npcName: npcLabel,
            dateLabel: formatMemoryDateLabel(statsNow(), session.cfg),
            fromEval: keepFromEval,
            noMemory: true,
            outcomes: outcomes
          };
          setStatus("Review scene outcomes below before leaving.");
        } else if (res && res.status === "success" && res.memory) {
          session.memReview = {
            status: "ready",
            text: res.memory,
            error: "",
            model: res.model || chosenModel,
            memId: meta.memId,
            threadId: meta.threadId,
            dateLabel: meta.dateLabel,
            npcName: meta.npcName,
            location: meta.location,
            setting: meta.setting,
            playerName: meta.playerName,
            chunked: !!res.chunked,
            fromEval: keepFromEval,
            noMemory: false,
            outcomes: outcomes
          };
          setStatus("Memory drafted \u2014 review memory and scene outcomes before saving.");
        } else {
          var errMsg = (res && (res.error || res.reason)) || "Model returned no usable memory";
          session.memReview = {
            status: "error",
            text: prevDraft || (meta.dateLabel ? ("[" + meta.dateLabel + "] ") : ""),
            error: errMsg,
            model: chosenModel,
            memId: meta.memId,
            threadId: meta.threadId,
            dateLabel: meta.dateLabel,
            npcName: meta.npcName,
            location: meta.location,
            setting: meta.setting,
            playerName: meta.playerName,
            chunked: false,
            fromEval: keepFromEval,
            noMemory: false,
            outcomes: outcomes
          };
          setStatus("Memory distillation failed \u2014 switch models and Re-distill, or edit manually.");
        }
        saveActiveSession(inputEl.value);
        updateButtons();
        renderMemReviewCard(session.memReview, nextBtn);
      });
    }

    function saveReviewedMemory(saveBtn) {
      if (session.busy || !session.memReview) return;
      var ta = memReviewCardEl ? memReviewCardEl.querySelector(".rp-mem-review-ta") : null;
      var finalText = String((ta ? ta.value : session.memReview.text) || "").trim();
      if (finalText.length < 10) {
        session.memReview.error = "Memory text is too short (at least 10 characters). Edit it, Re-distill, or click Leave without saving.";
        renderMemReviewCard(session.memReview);
        return;
      }
      var meta = buildSessionMemoryMeta(cfg, statsNow());
      var rev = session.memReview;
      var threadId = rev.threadId || (meta && meta.threadId);
      var memId = rev.memId || (meta && meta.memId);
      if (!threadId || !memId) {
        applyOutcomesToStats(rev.outcomes);
        session.memoryCommitted = true;
        session.memReview = null;
        advanceChoiceScriptPage();
        return;
      }

      session.busy = true;
      var mySeq = ++session.memReviewSeq;
      if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.textContent = "Saving\u2026";
      }
      if (typingTextEl) typingTextEl.textContent = "Saving memory to MemPalace...";
      setStatus("Saving memory to MemPalace...");
      updateButtons();

      fetch(getServerUrl() + "/append_memory", {
        method: "POST",
        headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
        body: JSON.stringify({
          thread_id: threadId,
          id: memId,
          text: finalText,
          distill: false,
          preview: false,
          transcript: meta ? meta.transcript : "",
          npc_name: rev.npcName || (meta && meta.npcName) || "",
          location: rev.location || (meta && meta.location) || "",
          setting: rev.setting || (meta && meta.setting) || "",
          date_label: rev.dateLabel || (meta && meta.dateLabel) || "",
          player_name: rev.playerName !== undefined ? rev.playerName : ((meta && meta.playerName) || ""),
          character: (meta && meta.character) || String(statsNow().name || ""),
          class_name: (meta && meta.class_name) || String(statsNow().class_name || statsNow().character_class || ""),
          device: (meta && meta.device) || "",
          model: memoryModel(),
          mode: memoryMode()
        })
      }).then(function (r) {
        return r.json().catch(function () { return null; }).then(function (d) {
          return { ok: r.ok, status: r.status, data: d };
        });
      }).then(function (res) {
        if (mySeq !== session.memReviewSeq) return;
        session.busy = false;
        if (res.ok && res.data && res.data.status === "success") {
          applyOutcomesToStats(rev.outcomes);
          session.memoryCommitted = true;
          session.memReview = null;
          if (memReviewCardEl) {
            memReviewCardEl.hidden = true;
            memReviewCardEl.innerHTML = "";
          }
          setStatus("Memory saved.");
          advanceChoiceScriptPage();
        } else {
          var errMsg = (res.data && (res.data.error || res.data.reason)) || ("HTTP " + res.status);
          session.memReview.text = finalText;
          session.memReview.error = "Could not save memory (" + errMsg + ")";
          saveActiveSession(inputEl.value);
          updateButtons();
          renderMemReviewCard(session.memReview);
          setStatus("Save failed \u2014 your draft is preserved below.");
        }
      }).catch(function (err) {
        if (mySeq !== session.memReviewSeq) return;
        session.busy = false;
        session.memReview.text = finalText;
        session.memReview.error = "Could not reach MemPalace server (" + ((err && err.message) || "network error") + ")";
        saveActiveSession(inputEl.value);
        updateButtons();
        renderMemReviewCard(session.memReview);
        setStatus("Save failed \u2014 your draft is preserved below.");
      });
    }

    session.triggerMemReview = runMemoryPreview;

    // Restore turns, phase (escalated / pillow talk), locked grade, advised chips, draft, or pending evaluation / memory review card
    // if the page was refreshed or returned to from Show Stats / Menu
    var restored = loadActiveSession(sceneId);
    if (restored && Array.isArray(restored.turns) && restored.turns.length > 0) {
      var escIdxRestore = (restored.escalated && Number(restored.escalatedAtTurn) > 0) ? Number(restored.escalatedAtTurn) : -1;
      var escInfoRestore = resolveEscalation(baseCfg, statsNow());
      restored.turns.forEach(function (t, idx) {
        if (idx === escIdxRestore && escInfoRestore) {
          insertPhaseDivider(escInfoRestore.spec.dividerText || "Moving to the bed");
        }
        var turnObj = createTurnBlock(t.role, t.text, box);
        if (turnObj) {
          if (Array.isArray(t.sold)) turnObj.sold = t.sold.slice(0);
          session.turns.push(turnObj);
        }
      });
      if (escIdxRestore === restored.turns.length && escInfoRestore) {
        insertPhaseDivider(escInfoRestore.spec.dividerText || "Moving to the bed");
      }
      setStatus("Session restored (" + Math.ceil(session.turns.length / 2) + " exchange(s)).");
    }
    if (restored && restored.escalated) {
      session.escalatedAtTurn = Number(restored.escalatedAtTurn) || 0;
      performEscalation(true);
    }
    if (restored && restored.lockedEvalResult) {
      session.lockedEvalResult = restored.lockedEvalResult;
    }
    if (restored && restored.phase === "pillow_talk") {
      performPillowTalk(true);
    }
    if (restored && typeof restored.pendingEscalate === "boolean") {
      session.pendingEscalate = restored.pendingEscalate;
    }
    if (restored && typeof restored.ateMeal === "boolean") {
      session.ateMeal = restored.ateMeal;
    }
    if (restored && typeof restored.hadDrink === "boolean") {
      session.hadDrink = restored.hadDrink;
    }
    statsNow().rp_ate_meal = !!session.ateMeal;
    statsNow().rp_had_drink = !!session.hadDrink;
    syncTab(baseCfg);
    if (restored && restored.sessionNonce) {
      session.sessionNonce = restored.sessionNonce;
    }
    if (restored && Array.isArray(restored.advisedStarters)) {
      session.advisedStarters = restored.advisedStarters;
    }
    if (restored && Array.isArray(restored.advisedBeats)) {
      session.advisedBeats = restored.advisedBeats;
    }
    if (restored && restored.draft) {
      inputEl.value = restored.draft;
    }
    if (restored && typeof restored.saveMemory === "boolean") {
      session.saveMemory = restored.saveMemory;
      if (saveMemCb) saveMemCb.checked = restored.saveMemory;
    }
    if (restored && restored.evalResult && session.phase !== "pillow_talk") {
      session.evalResult = restored.evalResult;
    }
    if (restored && restored.memReview) {
      session.memReview = restored.memReview;
    }
    if (restored && typeof restored.sceneReady === "boolean") {
      session.sceneReady = restored.sceneReady;
    }
    if (restored && typeof restored.naturalComplete === "boolean") {
      session.naturalComplete = restored.naturalComplete;
    }
    if (restored && typeof restored.exitLabel === "string") {
      session.exitLabel = sanitizeExitLabel(restored.exitLabel);
    }
    setIntimacyAudio(restored && restored.intimacyAudio);
    if (restored && restored.settled && !session.evalResult && !session.memReview) {
      setSettled(true);
    }
    updateHeaderForCfg();
    renderEscalateControls();
    renderChips();
    updateButtons();
    setTimeout(function () { syncChoiceScriptNextBtn(); }, 0);
    if (session.memReview) {
      renderMemReviewCard(session.memReview);
    } else if (session.evalResult) {
      renderEvalCard(session.evalResult);
    }

    if (saveMemCb) {
      saveMemCb.addEventListener("change", function () {
        session.saveMemory = !!saveMemCb.checked;
        saveActiveSession(inputEl.value);
        setStatus(session.saveMemory ? "This visit will be saved to memory on exit." : "Memory saving off for this visit.");
      });
    }

    inputEl.addEventListener("input", function () {
      saveActiveSession(inputEl.value);
    });

    // Auto reply off: the player's turn is posted and nothing is generated.
    function postTurnOnly(playerText) {
      if (session.busy || session.evalResult || session.memReview || !playerText) return;
      session.adviseSeq += 1;
      session.advisedStarters = null;
      session.advisedBeats = null;
      renderChips();
      var userTurn = createTurnBlock("user", playerText, box);
      if (userTurn) session.turns.push(userTurn);
      saveActiveSession(inputEl.value);
      updateButtons();
      setStatus("Your turn is posted.");
      if (userTurn && userTurn.wrap && userTurn.wrap.scrollIntoView) userTurn.wrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // A reply to what is already posted: the last turn, if it is the player's, is the action (as a regenerate does).
    function requestReply() {
      if (session.busy || session.evalResult || session.memReview) return;
      var last = session.turns.length ? session.turns[session.turns.length - 1] : null;
      if (last && last.role === "user") runGeneration(last.text, true);
      else runGeneration("Continue the moment naturally, letting the companion take the lead.", false);
    }

    // What the player's text does: a turn and its reply, or (auto reply off) the turn alone.
    function playerTurn(playerText) {
      if (settings.autoReply) runGeneration(playerText, false);
      else postTurnOnly(playerText);
    }

    /*
     * MODEL PICKER (2026-11-26): cards built from /get_free_models (server.py MODEL CARDS and MODEL RECORD): prices, an
     * estimated cost a turn for this scene's prompt, context, release date, thinking, ban status and the player's own
     * record with the model. Picking a card sets the hidden select, which the rest of rp.js reads.
     */
    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var REPLY_TOKENS = 450;
    function modelById(id) {
      var list = session.freeModels || [];
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    }
    function shortModelName(m) {
      var n = String((m && m.name) || "");
      var i = n.indexOf(": ");
      return i !== -1 ? n.slice(i + 2) : n;
    }
    function modelMaker(m) {
      var n = String((m && m.name) || "");
      var i = n.indexOf(": ");
      return i !== -1 ? n.slice(0, i) : String((m && m.id) || "").split("/")[0];
    }
    // This scene's prompt as it stands, in tokens: the system message, the opening and every turn, plus the turn's context.
    function scenePromptTokens() {
      var sys = "";
      try { sys = buildSystemPrompt(cfg, statsNow()); } catch (e) { }
      var turns = (session.turns || []).map(function (x) { return x.text; }).join("\n\n");
      return estimateTokens(sys) + estimateTokens(session.openingText || "") + estimateTokens(turns) + 400;
    }
    function turnCost(m, promptTokens) {
      if (!m || m.is_free) return null;
      var inP = (m.prompt_per_1m || 0) / 1e6, outP = (m.completion_per_1m || 0) / 1e6;
      var plain = promptTokens * inP + REPLY_TOKENS * outP;
      var cached = null;
      if (m.cache_read_per_1m != null) {
        var fresh = Math.min(promptTokens, 300);
        cached = (promptTokens - fresh) * (m.cache_read_per_1m / 1e6) + fresh * inP + REPLY_TOKENS * outP;
      }
      return { plain: plain, cached: cached };
    }
    function money(v) {
      if (v == null) return "";
      if (v === 0) return "$0";
      if (v < 0.01) return "$" + v.toPrecision(2).replace(/0+$/, "").replace(/\.$/, "");
      return "$" + v.toFixed(2);
    }
    function per1m(v) {
      if (v == null) return "\u2013";
      if (v === 0) return "$0";
      return v < 0.01 ? "$" + v.toFixed(4) : v < 0.1 ? "$" + v.toFixed(3) : "$" + v.toFixed(2);
    }
    function kTokens(n) {
      if (!n) return "\u2013";
      if (n >= 1000000) return (Math.round(n / 100000) / 10) + "M";
      return Math.round(n / 1000) + "k";
    }
    function released(ts) {
      if (!ts) return "\u2013";
      var d = new Date(ts * 1000);
      return MONTHS[d.getMonth()] + " " + d.getFullYear();
    }
    function banInfo(m) {
      var st = m.local_status || {};
      if (st.is_shackled) {
        var h = st.unban_at ? Math.max(1, Math.ceil((st.unban_at * 1000 - Date.now()) / 3600000)) : 0;
        return { banned: true, label: h ? "Banned, back in " + h + "h" : "Banned" };
      }
      if (st.strikes) return { banned: false, label: st.strikes + "/3 strikes" };
      return { banned: false, label: "" };
    }
    function isStarred(id) { return settings.starredModels.indexOf(id) !== -1; }

    function renderModelChip() {
      if (!modelChip) return;
      var m = modelById(settings.model);
      if (!m) { modelChip.textContent = settings.model.split("/").pop(); return; }
      var c = turnCost(m, scenePromptTokens());
      // The uncached cost (2026-11-27): talk and intimate scenes are short, so most turns pay the full input price; the card shows the cached figure beside it.
      var cost = m.is_free ? "Free" : (c ? "\u2248" + money(100 * c.plain) + " / 100 turns" : "");
      modelChip.textContent = shortModelName(m) + " \u00B7 " + cost + " \u00B7 " + kTokens(m.context_length);
    }

    // BEST DEAL (server.py): a paid card is priced from the provider the router picks first (m.via); m.providers lists
    // them all in that order, with uptime over the last 30 minutes.
    function priceRange(m) {
      var ps = m.providers || [];
      if (ps.length < 2) return "";
      var lo = Infinity, hi = 0;
      ps.forEach(function (p) { lo = Math.min(lo, p.prompt); hi = Math.max(hi, p.prompt); });
      return " · in " + per1m(lo) + "–" + per1m(hi) + " across " + ps.length + " providers";
    }
    function providersHtml(m) {
      var ps = m.providers || [];
      if (!ps.length) return "";
      var rows = ps.map(function (p, i) {
        var up = p.uptime == null ? "–" : Math.round(p.uptime) + "%";
        return '<tr class="' + (i === 0 ? "best" : "") + (p.uptime != null && p.uptime <= 0 ? " down" : "") + '">' +
          '<td>' + esc(p.name) + '</td><td>' + per1m(p.prompt) + '</td><td>' + per1m(p.completion) + '</td><td>' + per1m(p.cache_read) + '</td><td>' + up + '</td></tr>';
      }).join("");
      return '<details class="rp-mdesc rp-mproviders"><summary>Providers (' + ps.length + ')</summary>' +
        '<table><thead><tr><th>Provider</th><th>In</th><th>Out</th><th>Cache</th><th>Up</th></tr></thead><tbody>' + rows + '</tbody></table></details>';
    }

    function modelCardHtml(m, promptTokens) {
      var c = turnCost(m, promptTokens);
      var ban = banInfo(m);
      var u = m.usage;
      var badges = [
        m.is_free ? '<span class="rp-mbadge free">Free</span>' : '<span class="rp-mbadge paid">Paid</span>',
        m.thinking ? '<span class="rp-mbadge think" title="Reasons before it replies: slower, often better">Thinking</span>' : '',
        m.moderated ? '<span class="rp-mbadge warn" title="OpenRouter screens these prompts and refuses ones it flags">Moderated</span>' : '',
        (u && u.refusals && u.turns && u.refusals / (u.turns + (u.failures || 0)) >= 0.2) ? '<span class="rp-mbadge bad" title="Refused often in your scenes">Refuses</span>' : '',
        ban.label ? '<span class="rp-mbadge ' + (ban.banned ? "bad" : "warn") + '">' + esc(ban.label) + '</span>' : '',
        m.id === settings.model ? '<span class="rp-mbadge cur">In use</span>' : ''
      ].join("");
      // Per 100 turns: a single turn of a cheap model is a fraction of a cent, too small to read.
      var costLine = m.is_free ? "Free" :
        ("\u2248" + money(100 * c.plain) + " / 100 turns" + (c.cached != null ? " \u00B7 \u2248" + money(100 * c.cached) + " cached" : ""));
      var record = u && (u.turns || u.failures) ?
        ("You: " + u.turns + " turn" + (u.turns === 1 ? "" : "s") +
          (u.avg_secs != null ? " \u00B7 " + u.avg_secs + "s avg" : "") +
          (u.avg_cost ? " \u00B7 " + money(100 * u.avg_cost) + " / 100 turns" : "") +
          (u.cached_share ? " \u00B7 " + Math.round(u.cached_share * 100) + "% cached" : "") +
          (u.failures ? " \u00B7 " + u.failures + " failed" : "") +
          // REFUSALS (server.py looks_like_refusal): replies that read as the model declining the scene, and moderation 403s.
          (u.refusals ? " \u00B7 refused " + u.refusals + " of " + (u.turns + (u.failures || 0)) : "")) : "Not used yet";
      return '<div class="rp-model-card' + (m.id === settings.model ? " current" : "") + (ban.banned ? " banned" : "") + '" data-model-id="' + esc(m.id) + '">' +
        '<div class="rp-mcard-top">' +
        '<div class="rp-mcard-name"><span>' + esc(shortModelName(m)) + '</span><small>' + esc(modelMaker(m)) + '</small></div>' +
        '<button type="button" class="rp-mstar' + (isStarred(m.id) ? " on" : "") + '" data-star="' + esc(m.id) + '" title="Star">' + (isStarred(m.id) ? "\u2605" : "\u2606") + '</button>' +
        '</div>' +
        '<div class="rp-mbadges">' + badges + '</div>' +
        '<div class="rp-mcost">' + costLine + '</div>' +
        (m.via ? '<div class="rp-mvia">via <b>' + esc(m.via) + '</b>' + priceRange(m) + '</div>' : '') +
        '<div class="rp-mstats">' +
        (m.is_free ? '' : '<span>In <b>' + per1m(m.prompt_per_1m) + '</b></span><span>Out <b>' + per1m(m.completion_per_1m) + '</b></span><span>Cache <b>' + per1m(m.cache_read_per_1m) + '</b></span>') +
        '<span>Context <b>' + kTokens(m.context_length) + '</b></span><span>Reply max <b>' + kTokens(m.max_output) + '</b></span><span>Released <b>' + released(m.created) + '</b></span>' +
        '</div>' +
        '<div class="rp-mrecord">' + esc(record) + '</div>' +
        providersHtml(m) +
        (m.description ? '<details class="rp-mdesc"><summary>About</summary><p>' + esc(m.description) + '</p></details>' : '') +
        '</div>';
    }

    function renderModelGrid() {
      if (!modelGrid) return;
      var list = (session.freeModels || []).slice(0);
      var q = (modelSearch && modelSearch.value || "").trim().toLowerCase();
      var promptTokens = scenePromptTokens();
      list = list.filter(function (m) {
        if (settings.modelFilter === "free" && !m.is_free) return false;
        if (settings.modelFilter === "paid" && m.is_free) return false;
        if (settings.modelFilter === "starred" && !isStarred(m.id)) return false;
        if (settings.hideBanned && banInfo(m).banned && m.id !== settings.model) return false;
        if (settings.hideModerated && m.moderated && m.id !== settings.model) return false;
        if (q && (String(m.name) + " " + m.id).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var costOf = function (m) { var c = turnCost(m, promptTokens); return c ? c.plain : 0; };
      var sorters = {
        cost: function (a, b) { return costOf(a) - costOf(b); },
        newest: function (a, b) { return (b.created || 0) - (a.created || 0); },
        context: function (a, b) { return (b.context_length || 0) - (a.context_length || 0); },
        used: function (a, b) { return ((b.usage && b.usage.turns) || 0) - ((a.usage && a.usage.turns) || 0); }
      };
      var sorter = sorters[settings.modelSort] || sorters.cost;
      list.sort(function (a, b) {
        var s = (isStarred(b.id) ? 1 : 0) - (isStarred(a.id) ? 1 : 0);
        return s || sorter(a, b) || String(a.name).localeCompare(String(b.name));
      });
      if (modelCount) modelCount.textContent = list.length + " of " + (session.freeModels || []).length + " models \u00B7 costs for this scene's prompt, about " + kTokens(promptTokens) + " tokens";
      modelGrid.innerHTML = list.length ? list.map(function (m) { return modelCardHtml(m, promptTokens); }).join("") :
        '<div class="rp-model-empty">' + ((session.freeModels || []).length ? "No model matches." : "The model list has not loaded.") + '</div>';
      Array.prototype.forEach.call(box.querySelectorAll("[data-mfilter]"), function (b) {
        b.classList.toggle("on", b.getAttribute("data-mfilter") === settings.modelFilter);
      });
    }

    function pickModel(id) {
      if (!id) return;
      if (!Array.prototype.some.call(modelSel.options, function (o) { return o.value === id; })) {
        var opt = document.createElement("option");
        opt.value = id;
        opt.textContent = id;
        modelSel.appendChild(opt);
      }
      modelSel.value = id;
      settings.model = id;
      saveSettings();
      renderModelChip();
      modelDrawer.hidden = true;
      setStatus("Model: " + shortModelName(modelById(id) || { name: id }) + ".");
    }

    if (modelSortSel) modelSortSel.value = settings.modelSort;
    if (modelHideBanned) modelHideBanned.checked = settings.hideBanned;
    if (modelHideModerated) modelHideModerated.checked = settings.hideModerated;
    if (modelHideModerated) modelHideModerated.addEventListener("change", function () {
      settings.hideModerated = modelHideModerated.checked;
      saveSettings();
      renderModelGrid();
    });
    session.onModelsLoaded = function () {
      renderModelChip();
      if (modelDrawer && !modelDrawer.hidden) renderModelGrid();
    };
    if (modelSearch) modelSearch.addEventListener("input", renderModelGrid);
    if (modelSortSel) modelSortSel.addEventListener("change", function () {
      settings.modelSort = modelSortSel.value;
      saveSettings();
      renderModelGrid();
    });
    if (modelHideBanned) modelHideBanned.addEventListener("change", function () {
      settings.hideBanned = modelHideBanned.checked;
      saveSettings();
      renderModelGrid();
    });
    if (modelDrawer) modelDrawer.addEventListener("click", function (ev) {
      var tgt = ev.target;
      var star = tgt.closest ? tgt.closest("[data-star]") : null;
      if (star) {
        var sid = star.getAttribute("data-star");
        var at = settings.starredModels.indexOf(sid);
        if (at === -1) settings.starredModels.push(sid); else settings.starredModels.splice(at, 1);
        saveSettings();
        renderModelGrid();
        return;
      }
      var fb = tgt.closest ? tgt.closest("[data-mfilter]") : null;
      if (fb) {
        settings.modelFilter = fb.getAttribute("data-mfilter");
        saveSettings();
        renderModelGrid();
        return;
      }
      if (tgt.closest && tgt.closest(".rp-mdesc")) return;
      var card = tgt.closest ? tgt.closest(".rp-model-card") : null;
      if (card) pickModel(card.getAttribute("data-model-id"));
    });

    function runGeneration(playerText, isReroll) {
      if (session.busy) return;
      session.busy = true;
      session.adviseSeq += 1;
      session.advisedStarters = null;
      session.advisedBeats = null;
      renderChips();
      updateButtons();

      if (!isReroll && playerText) {
        var userTurn = createTurnBlock("user", playerText, box);
        if (userTurn) session.turns.push(userTurn);
        saveActiveSession(inputEl.value);
      }

      var chosenMode = resolveActiveMode();
      var waitMsg = "Generating via " + engineName(chosenMode) + "...";
      setStatus(waitMsg);
      if (typingTextEl) typingTextEl.textContent = waitMsg;

      var threadId = resolveThreadId(cfg, statsNow());

      var genFocus = knowledgeFocusParts(playerText);
      Promise.all([fetchMemories(threadId, playerText || "Continue the scene"), fetchKnowledgeHits(cfg, genFocus)]).then(function (got) {
        var memBlock = got[0];
        var sysPrompt = buildSystemPrompt(cfg, statsNow());
        var turnContext = buildTurnContext(cfg, statsNow(), memBlock, genFocus, got[1]);
        return dispatchRpGenerate(
          chosenMode,
          sysPrompt,
          function (m, mid) {
            return buildUserPrompt(playerText || "Continue the scene naturally from where it left off.", sysPrompt, m, mid, turnContext);
          },
          4000,
          "Generating"
        );
      }).then(function (res) {
        session.busy = false;
        if (session.boxEl !== box || !session.active) return;
        if (res && res.status === "SUCCESS" && res.text && res.text !== "...") {
          var readyInfo = parseSceneReadyResponse(res.text);
          var aiTextClean = readyInfo.text;
          var aiTurn = aiTextClean && createTurnBlock("ai", aiTextClean, box);
          if (aiTurn) {
            if (readyInfo.sold && readyInfo.sold.length) aiTurn.sold = readyInfo.sold;
            session.turns.push(aiTurn);
          }
          var tabNow = syncTab(baseCfg);
          if (readyInfo.actComplete) {
            session.sceneReady = true;
            session.naturalComplete = true;
            if (!cfg.fixedExitLabel) {
              session.exitLabel = readyInfo.exitLabel || "";
            }
            setIntimacyAudio(false);
          } else if (sceneKind(cfg) === SCENE_KINDS.intimate) {
            setIntimacyAudio(session.intimacyAudio, readyInfo.cues);
          }
          var escCheck = (session.phase === "base" && readyInfo.escalateIntimate) ? resolveEscalation(baseCfg, statsNow()) : null;
          if (escCheck && escCheck.allowed) {
            session.pendingEscalate = true;
          }
          var hospNotes = [];
          if (tabNow) {
            tabNow.lastSold.forEach(function (it) { hospNotes.push(it.name + " " + formatCopper(Number(it.price) || 0)); });
            tabNow.lastRefused.forEach(function (it) { hospNotes.push("can't afford " + it.name + " (" + formatCopper(Number(it.price) || 0) + "), not sold"); });
            if (tabNow.lastSold.length) hospNotes.push("bill " + formatCopper(tabNow.cost));
          }
          var hospSuffix = hospNotes.length ? (" \u00b7 " + hospNotes.join(" & ")) : "";
          saveActiveSession(inputEl.value);
          var engineTag = usesOwnModel(res.mode) ? engineName(res.mode) : settings.model.split("/").pop();
          if (escCheck && escCheck.allowed) {
            setStatus("Ready to move further (" + engineTag + ")" + hospSuffix + " — confirm below to switch to the intimate scene, or keep talking.");
          } else if (readyInfo.actComplete) {
            var isIntimatePhase = !!resolveSceneProfile(cfg, statsNow());
            if (sceneKind(cfg) === SCENE_KINDS.talk) setSettled(true);
            setStatus(isIntimatePhase
              ? "Scene winding down (" + engineTag + ")" + hospSuffix + " — click the button below when ready to review & finish."
              : "Natural close reached (" + engineTag + ")" + hospSuffix + " — click the button below whenever you are ready to move on.");
          } else {
            setStatus("Turn complete (" + engineTag + ")" + hospSuffix + ".");
          }
          if (aiTurn && aiTurn.wrap && aiTurn.wrap.scrollIntoView) {
            aiTurn.wrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        } else {
          var errMsg = (res && (res.error || res.reason)) || "Generation failed";
          setStatus("Error: " + errMsg + " (try another model or check Perchance tab).");
        }
        updateButtons();
        if (session.pendingEscalate && escalateBarEl && !escalateBarEl.hidden && escalateBarEl.scrollIntoView) {
          escalateBarEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }).catch(function (err) {
        session.busy = false;
        setStatus("Network error: " + (err && err.message ? err.message : String(err)));
        updateButtons();
      });
    }

    function runAdviseChoices() {
      if (session.busy) return;
      session.busy = true;
      var mySeq = ++session.adviseSeq;
      var targetIsStarter = session.turns.length === 0;
      updateButtons();

      var chosenMode = resolveActiveMode();
      var waitMsg = "Advising choices via " + engineName(chosenMode) + "...";
      setStatus(waitMsg);
      if (typingTextEl) typingTextEl.textContent = waitMsg;

      var threadId = resolveThreadId(cfg, statsNow());
      var recentHint = session.turns.slice(-2).map(function (t) { return t.text; }).join(" ").slice(0, 300);

      var advFocus = knowledgeFocusParts("");
      Promise.all([fetchMemories(threadId, recentHint || "Advise choices for this scene"), fetchKnowledgeHits(cfg, advFocus)]).then(function (got) {
        var memBlock = got[0];
        if (mySeq !== session.adviseSeq) return null;
        var sysPrompt = buildAdvisorSystemPrompt(cfg, statsNow());
        var turnContext = buildTurnContext(cfg, statsNow(), memBlock, advFocus, got[1], true);
        return dispatchRpGenerate(
          chosenMode,
          sysPrompt,
          function (m, mid) {
            return buildAdvisorUserPrompt(sysPrompt, m, mid, turnContext);
          },
          4000,
          "Advising choices",
          { reasoning_effort: "low" }
        );
      }).then(function (res) {
        if (mySeq !== session.adviseSeq) return;
        session.busy = false;
        if (res && res.status === "SUCCESS" && res.text && res.text !== "...") {
          var choices = parseAdvisedChoices(res.text);
          if (choices.length > 0) {
            if (targetIsStarter) session.advisedStarters = choices;
            else session.advisedBeats = choices;
            renderChips();
            saveActiveSession(inputEl.value);
            var engineLabel = usesOwnModel(res.mode) ? engineName(res.mode) : settings.model.split("/").pop();
            setStatus("Advised " + choices.length + " drafts (" + engineLabel + "). Click one to fill the text box, or press \u21A9 Default.");
          } else {
            setStatus("Could not parse advised choices — keeping static fallback.");
          }
        } else {
          var errMsg = (res && (res.error || res.reason)) || "Advice failed";
          setStatus("Advise error: " + errMsg + " (keeping static fallback).");
        }
        updateButtons();
      }).catch(function (err) {
        if (mySeq !== session.adviseSeq) return;
        session.busy = false;
        setStatus("Network error: " + (err && err.message ? err.message : String(err)) + " (keeping static fallback).");
        updateButtons();
      });
    }

    modeSel.addEventListener("change", function () {
      settings.mode = modeSel.value;
      if (modelChip) modelChip.style.display = usesOwnModel(settings.mode) ? "none" : "";
      if (usesOwnModel(settings.mode) && modelDrawer) modelDrawer.hidden = true;
      saveSettings();
      checkServerAndModels(box);
    });

    modelSel.addEventListener("change", function () {
      settings.model = modelSel.value;
      saveSettings();
    });

    if (autoReplyCb) autoReplyCb.addEventListener("change", function () {
      settings.autoReply = autoReplyCb.checked;
      saveSettings();
      if (replyBtn) replyBtn.hidden = settings.autoReply;
    });

    box.addEventListener("click", function (ev) {
      var target = ev.target;
      var actBtn = target.closest ? target.closest("[data-act]") : null;
      if (actBtn) {
        var act = actBtn.getAttribute("data-act");
        if (act === "reset-chips") {
          if (session.busy) return;
          session.adviseSeq += 1;
          session.advisedStarters = null;
          session.advisedBeats = null;
          renderChips();
          saveActiveSession(inputEl.value);
          updateButtons();
          setStatus("Static fallback choices restored.");
          return;
        }
        if (act === "advise") {
          if (session.evalResult || session.memReview) return;
          runAdviseChoices();
          return;
        }
        if (act === "keep-talking") {
          setSettled(false);
          saveActiveSession(inputEl.value);
          updateButtons();
          setStatus("Still talking. The way out stays below whenever you want it.");
          if (inputEl && inputEl.focus) inputEl.focus();
          return;
        }
        if (act === "resume-rp") {
          if (session.busy) return;
          session.evalSeq += 1;
          session.evalResult = null;
          session.evalBypass = false;
          session.sceneReady = !!session.naturalComplete;
          if (evalCardEl) {
            evalCardEl.hidden = true;
            evalCardEl.innerHTML = "";
          }
          if (composerEl) composerEl.hidden = false;
          saveActiveSession(inputEl.value);
          updateButtons();
          setStatus(session.sceneReady
            ? "Roleplay resumed. Click the button below whenever you wish to finish."
            : "Roleplay resumed. Type \"/end\" anytime to wrap up early.");
          if (inputEl && inputEl.focus) inputEl.focus();
          return;
        }
        if (act === "retry-eval") {
          if (session.busy) return;
          session.evalResult = null;
          if (evalCardEl) evalCardEl.hidden = true;
          runPostSceneEvaluation(document.querySelector("#main button.next"));
          return;
        }
        if (act === "confirm-escalate") {
          if (session.busy || session.phase !== "base") return;
          performEscalation(false);
          return;
        }
        if (act === "dismiss-escalate") {
          session.pendingEscalate = false;
          renderEscalateControls();
          saveActiveSession(inputEl.value);
          setStatus("Staying with conversation.");
          return;
        }
        if (act === "pillow-talk") {
          if (session.busy || !session.evalResult) return;
          performPillowTalk(false);
          return;
        }
        if (act === "finish-eval") {
          var ratingVal = (session.evalResult && !session.evalResult.fallback) ? (Number(session.evalResult.rating) || 0) : 0;
          statsNow().rp_encounter_rating = ratingVal;
          statsNow().rp_escalated = !!session.escalated;
          var nextBtn = document.querySelector("#main button.next");
          if (needsExitReview()) {
            runMemoryPreview(nextBtn, true);
          } else {
            session.memoryCommitted = true;
            advanceChoiceScriptPage();
          }
          return;
        }
        if (act === "back-from-mem-review") {
          if (session.busy) return;
          var wasFromEval = !!(session.memReview && session.memReview.fromEval && session.evalResult);
          session.memReviewSeq += 1;
          session.memReview = null;
          if (memReviewCardEl) {
            memReviewCardEl.hidden = true;
            memReviewCardEl.innerHTML = "";
          }
          if (wasFromEval && evalCardEl) {
            renderEvalCard(session.evalResult);
            setStatus("Returned to Post-Scene Review.");
          } else {
            if (composerEl) composerEl.hidden = false;
            setStatus("Roleplay resumed — nothing was saved to memory yet.");
            if (inputEl && inputEl.focus) inputEl.focus();
          }
          saveActiveSession(inputEl.value);
          updateButtons();
          return;
        }
        if (act === "redistill-mem-review") {
          if (session.busy || !session.memReview) return;
          var taCur = memReviewCardEl ? memReviewCardEl.querySelector(".rp-mem-review-ta") : null;
          if (taCur) session.memReview.text = taCur.value;
          runMemoryPreview(document.querySelector("#main button.next"), !!session.memReview.fromEval);
          return;
        }
        if (act === "save-mem-review") {
          saveReviewedMemory(actBtn);
          return;
        }
        if (act === "skip-mem-review") {
          if (session.busy) return;
          var skipOutcomes = session.memReview ? session.memReview.outcomes : null;
          applyOutcomesToStats(skipOutcomes);
          session.memReviewSeq += 1;
          session.memReview = null;
          session.memoryCommitted = true;
          if (memReviewCardEl) {
            memReviewCardEl.hidden = true;
            memReviewCardEl.innerHTML = "";
          }
          setStatus("Leaving scene.");
          advanceChoiceScriptPage();
          return;
        }
      }

      function fillComposerFromChip(chipEl, draftText) {
        if (!inputEl) return;
        var val = String(draftText || "").trim();
        inputEl.value = val;
        inputEl.style.height = "auto";
        var targetH = Math.min(Math.max(inputEl.scrollHeight + 4, 140), 320);
        inputEl.style.height = targetH + "px";
        Array.prototype.forEach.call(box.querySelectorAll(".rp-chip-selected"), function (el) {
          el.classList.remove("rp-chip-selected");
        });
        if (chipEl && chipEl.classList) chipEl.classList.add("rp-chip-selected");
        if (inputEl.focus) inputEl.focus();
        if (inputEl.setSelectionRange) {
          try { inputEl.setSelectionRange(val.length, val.length); } catch (e) { }
        }
        saveActiveSession(inputEl.value);
        setStatus("Draft loaded into text box — edit as you like, then click Send.");
      }

      var starterBtn = target.closest ? target.closest("[data-starter]") : null;
      if (starterBtn && !session.busy) {
        fillComposerFromChip(starterBtn, starterBtn.getAttribute("data-starter"));
        return;
      }

      var beatBtn = target.closest ? target.closest("[data-beat]") : null;
      if (beatBtn && !session.busy) {
        fillComposerFromChip(beatBtn, beatBtn.getAttribute("data-beat"));
        return;
      }

      var offerBtn = target.closest ? target.closest("[data-offer]") : null;
      if (offerBtn && !session.busy) {
        fillComposerFromChip(offerBtn, offerBtn.getAttribute("data-offer"));
        return;
      }

      if (!actBtn) return;
      var actName = actBtn.getAttribute("data-act");

      if (actName === "send") {
        var val = inputEl.value.trim();
        inputEl.value = "";
        inputEl.style.height = "";
        if (/^\/intimate(?:\s|$)/i.test(val)) {
          if (session.busy || session.evalResult) return;
          if (session.phase === "base") {
            var escCmd = resolveEscalation(baseCfg, statsNow());
            if (escCmd && escCmd.allowed) {
              performEscalation(false);
            } else {
              setStatus("Not available right now (" + ((escCmd && escCmd.reasonNotNow) || "conversation only on this visit") + ").");
            }
          } else {
            setStatus("Already past the talk phase.");
          }
          return;
        }
        if (/^\/end(?:\s|$)/i.test(val)) {
          if (session.busy || session.evalResult || session.memReview) return;
          session.sceneReady = true;
          setIntimacyAudio(false);
          saveActiveSession("");
          updateButtons();
          var endNextBtn = document.querySelector("#main button.next");
          if (session.lockedEvalResult) {
            var lVal = !session.lockedEvalResult.fallback ? (Number(session.lockedEvalResult.rating) || 0) : 0;
            statsNow().rp_encounter_rating = lVal;
            statsNow().rp_escalated = !!session.escalated;
            session.evalBypass = true;
            if (needsExitReview()) {
              runMemoryPreview(endNextBtn, false);
            } else {
              setStatus("Grade locked \u2014 click the Next button below to finish.");
            }
          } else if (session.turns.length > 0 && resolveSceneProfile(cfg, statsNow())) {
            runPostSceneEvaluation(endNextBtn);
          } else if (needsExitReview()) {
            runMemoryPreview(endNextBtn, false);
          } else {
            setStatus("Ended early \u2014 click the Next button below to continue.");
          }
          return;
        }
        if (!val) requestReply();
        else playerTurn(val);
      } else if (actName === "reply") {
        requestReply();
      } else if (actName === "models") {
        modelDrawer.hidden = !modelDrawer.hidden;
        if (!modelDrawer.hidden) {
          renderModelGrid();
          if (modelSearch) modelSearch.focus();
        }
      } else if (actName === "close-models") {
        modelDrawer.hidden = true;
      } else if (actName === "scene-info") {
        if (sceneDrawer) {
          sceneDrawer.hidden = !sceneDrawer.hidden;
          if (!sceneDrawer.hidden) renderSceneInfoDrawer();
        }
      } else if (actName === "close-scene-info") {
        if (sceneDrawer) sceneDrawer.hidden = true;
      } else if (actName === "memories") {
        memDrawer.hidden = !memDrawer.hidden;
        if (!memDrawer.hidden) renderMemoriesDrawer();
      } else if (actName === "close-memories") {
        memDrawer.hidden = true;
      } else if (actName === "redistill-mem") {
        var rdId = actBtn.getAttribute("data-id");
        var rdItem = actBtn.closest(".rp-mem-item");
        var rdTa = rdItem ? rdItem.querySelector(".rp-mem-textarea") : null;
        var rdThreadId = resolveThreadId(cfg, statsNow());
        if (!rdId || !rdTa || !rdThreadId) return;
        actBtn.disabled = true;
        actBtn.textContent = "Re-distilling\u2026";
        setStatus("Re-distilling past visit memory (" + String(memoryModel() || "").split("/").pop() + ")...");
        fetch(getServerUrl() + "/redistill_memory", {
          method: "POST",
          headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
          body: JSON.stringify({
            thread_id: rdThreadId,
            id: rdId,
            model: memoryModel(),
            mode: memoryMode(),
            preview: true,
            timeout: 120
          })
        }).then(function (r) { return r.json().catch(function () { return null; }); })
          .then(function (res) {
            actBtn.disabled = false;
            actBtn.textContent = "\u21BB Re-distill";
            if (res && res.status === "success" && res.memory) {
              rdTa.value = res.memory;
              setStatus("Re-distilled (" + String(res.model || "").split("/").pop() + ") \u2014 review and click Save on that memory to keep it.");
            } else {
              setStatus("Re-distill failed: " + ((res && res.error) || "unknown error"));
            }
          }).catch(function () {
            actBtn.disabled = false;
            actBtn.textContent = "\u21BB Re-distill";
            setStatus("Re-distill failed: could not reach MemPalace server.");
          });
      } else if (actName === "save-mem") {
        var memId = actBtn.getAttribute("data-id");
        var itemEl = actBtn.closest(".rp-mem-item");
        var ta = itemEl ? itemEl.querySelector(".rp-mem-textarea") : null;
        var threadId = resolveThreadId(cfg, statsNow());
        if (!memId || !ta || !threadId) return;
        actBtn.disabled = true;
        actBtn.textContent = "Saving...";
        var stSave = statsNow();
        var devSave = (window.ampSaveLoad && typeof window.ampSaveLoad.getDeviceName === "function") ? window.ampSaveLoad.getDeviceName() : "";
        fetch(getServerUrl() + "/append_memory", {
          method: "POST",
          headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
          body: JSON.stringify({
            thread_id: threadId,
            id: memId,
            text: ta.value.trim(),
            distill: false,
            character: String(stSave.name || ""),
            class_name: String(stSave.class_name || stSave.character_class || ""),
            device: devSave,
            model: memoryModel(),
            mode: memoryMode()
          })
        }).then(function (r) {
          actBtn.disabled = false;
          if (!r.ok) {
            actBtn.textContent = "Error";
            setStatus("Could not save that memory (HTTP " + r.status + "). Your edit is still in the box.");
            return;
          }
          actBtn.textContent = "Saved \u2713";
          setTimeout(function () { actBtn.textContent = "Save"; }, 1500);
        }).catch(function () {
          actBtn.disabled = false;
          actBtn.textContent = "Error";
        });
      } else if (actName === "del-mem") {
        var delId = actBtn.getAttribute("data-id");
        var delThreadId = resolveThreadId(cfg, statsNow());
        if (!delId || !delThreadId) return;
        actBtn.disabled = true;
        fetch(getServerUrl() + "/delete_npc_memory", {
          method: "POST",
          headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
          body: JSON.stringify({ thread_id: delThreadId, id: delId })
        }).then(function () {
          renderMemoriesDrawer();
        }).catch(function () {
          actBtn.disabled = false;
        });
      }
    });

    // Per-turn hover actions: edit, regenerate from here, or delete ANY individual message
    session.handleTurnAction = function (btn) {
      var wrap = btn.closest(".rp-turn");
      if (!wrap || !wrap._rpTurn) return;
      var turn = wrap._rpTurn;
      var tact = btn.getAttribute("data-tact");

      if (tact === "del") {
        if (session.busy || session.evalResult || session.memReview) return;
        var idx = session.turns.indexOf(turn);
        if (idx !== -1) session.turns.splice(idx, 1);
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        syncTab(baseCfg);
        saveActiveSession(inputEl.value);
        updateButtons();
        setStatus("Message deleted.");
      } else if (tact === "regen") {
        if (session.busy || session.evalResult || session.memReview) return;
        var ridx = session.turns.indexOf(turn);
        if (ridx === -1) return;
        var cutFrom = turn.role === "user" ? ridx + 1 : ridx;
        for (var k = session.turns.length - 1; k >= cutFrom; k--) {
          var rem = session.turns.pop();
          if (rem && rem.wrap && rem.wrap.parentNode) rem.wrap.parentNode.removeChild(rem.wrap);
        }
        session.sceneReady = false;
        session.naturalComplete = false; setSettled(false);
        syncTab(baseCfg);
        saveActiveSession(inputEl.value);
        var promptTurn = session.turns.length ? session.turns[session.turns.length - 1] : null;
        var promptText = (promptTurn && promptTurn.role === "user") ? promptTurn.text : "Continue the moment naturally.";
        runGeneration(promptText, true);
      } else if (tact === "edit") {
        if (session.busy || session.evalResult || session.memReview) return;
        if (wrap.querySelector(".rp-inline-editor")) return;
        turn.content.style.display = "none";
        turn.actions.style.display = "none";

        var editor = document.createElement("div");
        editor.className = "rp-inline-editor";
        editor.innerHTML =
          '<div class="rp-inline-editor-head">Edit ' + (turn.role === "user" ? "Your Message" : "Companion Response") + '</div>' +
          '<textarea class="rp-edit-textarea"></textarea>' +
          '<div class="rp-inline-editor-foot">' +
          '<button type="button" class="rp-btn rp-btn-sm" data-iedit="cancel">\u2715</button>' +
          '<button type="button" class="rp-btn rp-btn-primary rp-btn-sm" data-iedit="save">Save</button>' +
          '</div>';
        var ta = editor.querySelector(".rp-edit-textarea");
        ta.value = turn.text;
        wrap.appendChild(editor);
        ta.focus();

        editor.addEventListener("click", function (eev) {
          var eb = eev.target && eev.target.closest ? eev.target.closest("[data-iedit]") : null;
          if (!eb) return;
          var what = eb.getAttribute("data-iedit");
          if (what === "cancel") {
            editor.remove();
            turn.content.style.display = "";
            turn.actions.style.display = "";
          } else if (what === "save") {
            var updated = ta.value.trim();
            if (!updated) return;
            turn.text = updated;
            turn.content.innerHTML = "";
            turn.pEls = renderTurnParagraphs(turn.content, updated, turn.role === "user" ? "rp-player-turn" : "rp-ai-turn");
            editor.remove();
            turn.content.style.display = "";
            turn.actions.style.display = "";
            saveActiveSession(inputEl.value);
            setStatus("Message updated.");
          }
        });
      }
    };

    if (!textEl._rpTurnActionsWired) {
      textEl._rpTurnActionsWired = true;
      textEl.addEventListener("click", function (ev) {
        var t = ev.target;
        var btn = t && t.closest ? t.closest("[data-tact]") : null;
        if (btn && typeof session.handleTurnAction === "function") {
          session.handleTurnAction(btn);
        }
      });
    }

    checkServerAndModels(box);
  }

  // While an RP console is mounted on the live page (#rpConsoleBox), block ui.js's global
  // shortcuts (especially Space, which otherwise clicks "Rest together..." and ends the
  // scene early, plus hotkeys like Q/V/E/W/digits when typing in the textarea).
  document.addEventListener("keydown", function (ev) {
    var box = document.getElementById("rpConsoleBox");
    if (!box) return;
    var t = ev.target;
    var tag = t && t.tagName ? t.tagName.toUpperCase() : "";
    var inField = (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT" || (t && t.isContentEditable));
    var inRpUi = inField && (box.contains(t) || !!(t.closest && t.closest(".rp-turn")));
    if (inRpUi) {
      // Handle Enter (without Shift) inside the main RP input textarea to send the turn
      if (tag === "TEXTAREA" && t.classList && t.classList.contains("rp-input") && ev.key === "Enter" && !ev.shiftKey) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        var sendBtn = box.querySelector('[data-act="send"]');
        if (sendBtn && !sendBtn.disabled) sendBtn.click();
        return;
      }
      // Let the user type spaces, letters, numbers, and symbols freely without triggering ui.js
      ev.stopImmediatePropagation();
      return;
    }
    // Even if focus is outside the textarea on an active RP page, prevent Space from clicking Next ("Rest together...")
    if (ev.key === " " || ev.key === "Spacebar") {
      if (tag !== "BUTTON" && tag !== "A") {
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }
    }
  }, true);

  // Intercept ChoiceScript's Next (*page_break) button in capture phase when an RP console is live:
  // 1. Intimate scenes run Post-Scene Evaluation first.
  // 2. Any memory-enabled scene with turns runs the on-page Visit Memory Review before leaving the page.
  document.addEventListener("click", function (ev) {
    if (!session.active || !session.boxEl) return;
    var liveBox = document.getElementById("rpConsoleBox");
    if (!liveBox || liveBox !== session.boxEl) return;
    var nextBtn = ev.target && ev.target.closest ? ev.target.closest("#main button.next") : null;
    if (!nextBtn) return;
    if (!session.evalBypass && typeof session.triggerEval === "function" &&
      resolveSceneProfile(session.cfg, statsNow()) && session.turns.length > 0) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      session.triggerEval(nextBtn);
      return;
    }
    if (!session.memoryCommitted && typeof session.triggerMemReview === "function" &&
      session.turns.length > 0 && (
        (session.cfg && session.cfg.memory !== false && session.saveMemory !== false) ||
        !!resolveSceneOutcomesSpec(session.baseCfg || session.cfg, session.cfg, statsNow())
      )) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      session.triggerMemReview(nextBtn, false);
      return;
    }
  }, true);

  function scanForMarker() {
    var textEl = liveTextContainer();
    if (!textEl) return;
    // If we moved to a normal story page where rp_active_scene is "none" (e.g. after confirming exit)
    // and not in the temporary stats/menu view, clear the persisted active session buffer.
    // On-page Memory Review handles normal commits (setting session.memoryCommitted = true);
    // commitSessionToMemPalace() remains a no-op safety net if already committed or skipped.
    var s = statsNow();
    if (s && s.name && !s.rp_world_id) {
      ensureWorldId(s);
    }
    var isSecondary = s.scene && s.scene.secondaryMode === "stats";
    if (!isSecondary && (!s.rp_active_scene || s.rp_active_scene === "none") && !document.getElementById("rpConsoleBox")) {
      if (session.active) {
        if (!session.memoryCommitted) {
          commitSessionToMemPalace();
        }
        resetMemorySessionState();
        clearActiveSession();
      }
    }
    if (session.active && document.getElementById("rpConsoleBox") && typeof session.syncNextBtn === "function") {
      session.syncNextBtn();
    }
    var ps = textEl.querySelectorAll("p");
    for (var i = 0; i < ps.length; i++) {
      var raw = (ps[i].textContent || "").trim();
      var m = MARKER_RE.exec(raw);
      if (m) {
        mountConsole(ps[i], m[1]);
        return;
      }
    }
  }

  var obs = new MutationObserver(function () {
    scanForMarker();
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  } else {
    window.addEventListener("DOMContentLoaded", function () {
      obs.observe(document.body, { childList: true, subtree: true });
      scanForMarker();
    });
  }
})();
