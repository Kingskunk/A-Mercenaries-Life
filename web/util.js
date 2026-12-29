/*
 * Copyright 2010 by Dan Fabulich.
 * 
 * Dan Fabulich licenses this file to you under the
 * ChoiceScript License, Version 1.0 (the "License"); you may
 * not use this file except in compliance with the License. 
 * You may obtain a copy of the License at
 * 
 *  http://www.choiceofgames.com/LICENSE-1.0.txt
 * 
 * See the License for the specific language governing
 * permissions and limitations under the License.
 * 
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND,
 * either express or implied.
 */

_global = typeof globalThis !== "undefined" ? globalThis : this;

(function() {
  var userAgent, url, protocol, appMeta;
  if (typeof window !== "undefined") {
    userAgent = navigator.userAgent;
    url = window.location.href;
    protocol = window.location.protocol;
    appMeta = window.document.querySelector("meta[name=apple-itunes-app]");
  }
  _global.isWebOS = /webOS/.test(userAgent);
  _global.isMobile = _global.isWebOS || /Mobile/.test(userAgent);
  _global.isFile = /^file:/.test(url);
  _global.isXul = /^chrome:/.test(url);
  try {
    _global.steamworksApi = require('steamworks.js');
    _global.isSteamworks = true;
  } catch (ignored) {}
  _global.isWinOldApp = false;
  try {
    isWinOldApp = window.external.IsWinOldApp();
  } catch (ignored) {}
  _global.isAndroid = /Android/.test(userAgent);
  _global.isOmnibusApp = /CoGnibus/.test(userAgent);
  _global.isIosApp = _global.isIosApp || (_global.isOmnibusApp && !_global.isAndroid);
  _global.isAndroidApp = _global.isAndroidApp || (_global.isOmnibusApp && _global.isAndroid);
  _global.isAmazonAndroidApp = _global.isAmazonAndroidApp || (_global.isAndroidApp && _global.flavor && _global.flavor.isAmazon());
  _global.isWeb = !_global.isIosApp && !_global.isAndroidApp && !_global.isWinOldApp && /^https?:/.test(url);
  _global.isSecureWeb = /^https:?$/.test(protocol);
  _global.isSafari = /Safari/.test(userAgent);
  _global.isIE = /(MSIE|Trident)/.test(userAgent);
  _global.isIPad = /iPad/.test(userAgent);
  _global.isIPhone = /iPhone/.test(userAgent);
  _global.isKindleFire = /Kindle Fire/.test(userAgent);
  _global.isWinStoreApp = "ms-appx:" == protocol;
  _global.isCef = !!_global.cefQuery;
  _global.isNode = typeof process !== "undefined";
  _global.isHeartsChoice = appMeta && /1487052276/.test(appMeta.getAttribute("content"))
})();

_global.loadTime = new Date().getTime();

function callIos(scheme, path) {
  if (!_global.isIosApp) return;
  if (typeof webkit !== "undefined" && webkit.messageHandlers) {
    return webkit.messageHandlers.choicescript.postMessage([scheme, path]);
  }
  if (path) {
    path = encodeURIComponent(path).replace(/[!~*')(]/g, function(match) {
      return "%" + match.charCodeAt(0).toString(16);
    });
  } else {
    path = "";
  }
  setTimeout(function() {
    var iframe = document.createElement("IFRAME");
    iframe.setAttribute("src", scheme + "://" + path);
    iframe.setAttribute("style", "display:none");
    document.documentElement.appendChild(iframe);
    iframe.parentNode.removeChild(iframe);
    iframe = null;
  }, 0);
}

function callMac(scheme, path) {
  if (typeof webkit !== "undefined" && webkit.messageHandlers) {
    return webkit.messageHandlers.choicescript.postMessage([scheme, path]);
  }
}

function safeCall(obj, fn) {
    if (!fn) return;
    var isHeadless = typeof window == "undefined";
    var debug = false || (!isHeadless && window.debug);
    if (isIE || isHeadless) {
        // just call through; onerror will be called and debugger will handle it
        if (typeof MSApp != "undefined") {
            if (obj) {
                MSApp.execUnsafeLocalFunction(function () { fn.call(obj); });
            } else {
                MSApp.execUnsafeLocalFunction(fn);
            }
        } else if (obj) {
            fn.call(obj);
        } else {
            fn.call();
        }
    } else {
        try {
            if (obj) {
                fn.call(obj);
            } else {
                fn.call();
            }
        } catch (e) {
            if (e.message) {
              window.reportError(e.message, e.fileName, e.lineNumber, e.columnNumber, e);
            } else if (e.stack) {
              window.reportError(e.stack, e.fileName, e.lineNumber, e.columnNumber, e);
            } else {
              window.reportError(toJson(e, '\n'));
            }

            if (window.console) {
              window.console.error(e);
              if (e.message) window.console.error("Message: " + e.message);
              if (e.stack) window.console.error("Stack: " + e.stack);
            }
            // Rethrow here so the debugger can handle it
            // On Firefox this causes a second prompt.  Meh!
            if (debug) throw e;
        }
    }
}

function safeCallback(callback) {
  return function() {
    safeCall(null, callback);
  };
}

function safeTimeout(fn, time) {
  setTimeout(function() {
    safeCall(null, fn);
  }, time);
}

// Continues a page in another scene file whose lines are already in memory (web/scene.js loadSceneFast). The continuation still runs only
// after the code that asked for it has finished, but as a microtask, with no timer. (2026-11-14: it used to be safeTimeout(fn, 0). A browser
// holds a chain of timers to 4 ms each, and one page crosses scene files dozens of times -- a time advance alone is 36 crossings -- so a page
// turn spent about 300 ms doing nothing.) Nothing else gets a turn between two crossings now: no click, no timer, no repaint, so nothing can
// see a page half run. A test harness that has replaced safeTimeout with its own (refresh_fuzz_test.js makes it immediate) keeps its own.
var timerSafeTimeout = safeTimeout;
function safeHandOff(fn) {
  if (typeof Promise === "undefined" || safeTimeout !== timerSafeTimeout) return safeTimeout(fn, 0);
  Promise.resolve().then(function() {
    safeCall(null, fn);
  });
}

function isDefined(x) {
    return "undefined" !== typeof x;
}

// The save is written as plain ASCII: every character above 127 becomes \uXXXX. JSON.stringify has already escaped the control characters
// (below 32), so only the characters above 127 are visited here. (2026-11-14: this used to run a callback on every character of the save, about
// 200,000 of them three times a page, which was 60-70 ms of each page turn. The output is the same, except that U+2028 and U+2029 are now
// escaped as well; the old pattern skipped them because "." does not match a line separator. Both forms read back as the same text.)
var jsonNonAsciiPattern = /[\u0080-￿]/g;
function jsonStringifyAscii(obj) {
  return JSON.stringify(obj).replace(jsonNonAsciiPattern, function(x) {
    var outCode = x.charCodeAt(0).toString(16);
    return "\\u" + "0000".slice(outCode.length) + outCode;
  });
}

function toJson(obj, standardized) {
 if (typeof JSON != "undefined" && JSON.stringify) {
  return jsonStringifyAscii(obj);
 }
 switch (typeof obj) {
  case 'object':
   if (obj) {
    var list = [];
    if (obj instanceof Array) {
     for (var i=0;i < obj.length;i++) {
      list.push(toJson(obj[i], standardized));
     }
     return '[' + list.join(',') + ']';
    } else {
     for (var prop in obj) {
      if (prop == "scene") continue;
      if (!standardized && /^[a-zA-Z][a-zA-Z_0-9]\w+$/.test(prop) && !/\b(abstract|boolean|break|byte|case|catch|char|class|comment|const|continue|debugger|default|delete|do|double|else|enum|export|extends|false|final|finally|float|for|function|goto|if|implements|import|in|instanceof|int|interface|label|long|native|new|null|package|private|protected|public|return|short|static|super|switch|synchronized|this|throws|transient|true|try|typeof|var|void|volatile|while|with)\b/.test(prop)) {
        list.push(prop + ':' + toJson(obj[prop], standardized));
      } else {
        list.push('"' + prop + '":' + toJson(obj[prop], standardized));
      }
     }
     return '{' + list.join(',') + '}';
    }
   } else {
    return 'null';
   }
   break;
  case 'string':
   var encoded = obj.replace(/(.)/g, function(x) {
     if (x == "'" || x == '"' || x == '\\') {
       return "\\" + x;
     }
     var code = x.charCodeAt(0);
     if (code > 127 || code < 32) {
       var outCode = code.toString(16);
       switch (outCode.length) {
         case 4:
           return "\\u" + outCode;
         case 3:
           return "\\u0" + outCode;
         case 2:
           return "\\u00" + outCode;
         case 1:
           return "\\u000" + outCode;
         default:
           return x;
       }
     }
     return x;
   });
   return '"' + encoded + '"';
  case 'number':
  case 'boolean':
   return String(obj);
  case 'function':
   return 'badfunction';
  case 'undefined':
    return 'undefined';
  default:
   throw new Error("invalid type: " + typeof obj);
 }
}

var loginUrlBase = "https://www.choiceofgames.com/api/";
function xhrAuthRequest(method, endpoint, callback) {
  var paramBuilder = new Array(arguments.length*3);
  for (var i = 3; i < arguments.length; i=i+2) {
    if (i > 3) paramBuilder.push("&");
    paramBuilder.push(arguments[i]);
    paramBuilder.push("=");
    paramBuilder.push(arguments[i+1]);
  }
  var params = paramBuilder.join("");
  var xhr = findXhr();
  if (method == "POST") {
    xhr.open(method, loginUrlBase + endpoint + ".php", true);
    xhr.setRequestHeader("Content-type","application/x-www-form-urlencoded");
  } else {
    xhr.open(method, loginUrlBase + endpoint + ".php?" + params, true);
  }

  var done = false;

  xhr.onreadystatechange = function() {
    if (done) return;
    if (xhr.readyState != 4) return;
    done = true;
    var ok = xhr.status == 200;
    var response = {};
    try {
      if (xhr.responseText) response = JSON.parse(xhr.responseText);
    } catch (e) {
      ok = false;
    }
    if (!ok) {
      if (!response.error) response.error = "unknown error";
      response.status = xhr.status;
    }
    if (callback) safeCall(null, function() {callback(ok, response);});
  };
  xhr.send(params);
}

function login(email, password, register, subscribe, callback) {
  xhrAuthRequest("POST", "login", callback, "email", encodeURIComponent(email), "password", encodeURIComponent(password), "register", register, "subscribe", subscribe);
}

function forgotPassword(email, callback) {
  xhrAuthRequest("POST", "forgot", callback, "email", encodeURIComponent(email));
}

function logout(callback) {
  document.cookie = 'login=0;path=/;expires=Thu, 01 Jan 1970 00:00:01 GMT;';
  xhrAuthRequest("GET", "logout", callback);
  recordLogin(false);
  window.knownPurchases = null;
  window.registered = false;
  if (typeof FB != "undefined" && FB.logout) FB.logout();
  if (typeof gapi != "undefined" && gapi.auth && gapi.auth.signOut) gapi.auth.signOut();
}

function recordLogin(registered, loginId, email, callback) {
  if (initStore()) {
    if (registered) recordEmail(email);
    window.store.set("login", loginId || 0, function() {
      if (_global.isAndroidApp) {
        window.receiptRequestCallback = submitReceipts;
        androidBilling.requestReceipts();
      }
      safeCall(null, callback);
    });
    window.registered = registered;
  } else {
    safeTimeout(callback, 0);
  }
}

function getRemoteEmail(callback) {
  xhrAuthRequest("GET", "getuser", callback);
}

// Save-data format, deliberately independent of the public game version.
// Each migration transforms version N into N+1 and is never rewritten after
// release, allowing a player to skip any number of game updates safely.
var SAVE_SCHEMA_VERSION = 6;
var SAVE_SCHEMA_MIGRATIONS = {
  0: function migrateUnversionedSaveTo1(state) {
    if (!state.temps) state.temps = {};
    // ChoiceScript already knows every current *create default. Populate
    // variables that did not exist when an unversioned save was made while
    // preserving every value the player actually had.
    if (_global.nav && typeof _global.nav.repairStats === "function") {
      _global.nav.repairStats(state.stats);
    }
  },
  1: function migrateSaveTo2(state) {
    // Phase 1 of the shared smithing-career framework adds persistent
    // profession and site-permission stats. Repair against the current
    // startup definitions so established saves receive their defaults.
    if (_global.nav && typeof _global.nav.repairStats === "function") {
      _global.nav.repairStats(state.stats);
    }
  },
  2: function migrateSaveTo3(state) {
    // The first playable Halda shift adds its daily-use and replay-lock stats.
    // Repair against startup so saves from Phase 1 gain safe defaults.
    if (_global.nav && typeof _global.nav.repairStats === "function") {
      _global.nav.repairStats(state.stats);
    }
  },
  3: function migrateSaveTo4(state) {
    // Forge Hand introduces the one-time promotion offer flag. Repair keeps
    // Phase 2 saves valid without overwriting any established career values.
    if (_global.nav && typeof _global.nav.repairStats === "function") {
      _global.nav.repairStats(state.stats);
    }
  },
  4: function migrateSaveTo5(state) {
    // Smith's Assistant adds its promotion-ready flag. Repair supplies the
    // new default without changing established career state on older saves.
    if (_global.nav && typeof _global.nav.repairStats === "function") {
      _global.nav.repairStats(state.stats);
    }
  },
  5: function migrateSaveTo6(state) {
    var stats = state.stats;
    if (typeof stats.black_oath_mara_named !== "undefined") {
      stats.black_oath_edra_named = stats.black_oath_mara_named;
      delete stats.black_oath_mara_named;
    } else if (typeof stats.black_oath_edra_named === "undefined") {
      stats.black_oath_edra_named = false;
    }

    // Saves anchor both the current page and subroutine returns to scene source.
    function renameAnchor(frame) {
      if (frame.resumeLabel === "orren_retreat_to_mara") frame.resumeLabel = "orren_retreat_to_edra";
      if (typeof frame.resumeLineText === "string") {
        frame.resumeLineText = frame.resumeLineText.replace(/\bblack_oath_mara_named\b/g, "black_oath_edra_named")
          .replace(/\borren_retreat_to_mara\b/g, "orren_retreat_to_edra");
      }
    }
    function renameSceneAnchors(frame) {
      renameAnchor(frame);
      if (frame.temps && Array.isArray(frame.temps.choice_substack)) frame.temps.choice_substack.forEach(renameAnchor);
    }
    renameSceneAnchors(state);
    if (Array.isArray(stats.choice_subscene_stack)) stats.choice_subscene_stack.forEach(renameSceneAnchors);
  }
};

function parseSaveSchemaVersion(value) {
  if (typeof value === "undefined" || value === null || value === "") return 0;
  var version = Number(value);
  if (!isFinite(version) || version < 0 || Math.floor(version) !== version) return null;
  return version;
}

function getSaveSchemaVersion(state) {
  if (!state || !state.stats) return null;
  var topPresent = typeof state.saveSchemaVersion !== "undefined";
  var statPresent = typeof state.stats.save_schema_version !== "undefined";
  var topVersion = topPresent ? parseSaveSchemaVersion(state.saveSchemaVersion) : 0;
  var statVersion = statPresent ? parseSaveSchemaVersion(state.stats.save_schema_version) : 0;
  if (topVersion === null || statVersion === null) return null;
  // Every save written by this framework carries both copies. A mismatch is
  // corruption (or a hand-edited save), not permission to choose the lower
  // number and accidentally run an old migration over newer data.
  if (topPresent && statPresent && topVersion !== statVersion) return null;
  return topPresent ? topVersion : statVersion;
}

function runSaveMigrations(state, currentVersion, migrations) {
  var originalVersion = getSaveSchemaVersion(state);
  if (originalVersion === null) {
    return { ok: false, reason: "invalid_version", state: state };
  }
  if (originalVersion > currentVersion) {
    return {
      ok: false,
      reason: "newer_version",
      savedVersion: originalVersion,
      currentVersion: currentVersion,
      state: state
    };
  }

  var version = originalVersion;
  while (version < currentVersion) {
    var migrate = migrations[version];
    if (typeof migrate !== "function") {
      return {
        ok: false,
        reason: "missing_migration",
        savedVersion: originalVersion,
        missingVersion: version,
        currentVersion: currentVersion,
        state: state
      };
    }
    migrate(state);
    version++;
    state.saveSchemaVersion = version;
    state.stats.save_schema_version = version;
  }

  // Normalize string values emitted by startupgenerator.js to numbers even
  // when this save was already at the current schema.
  state.saveSchemaVersion = currentVersion;
  state.stats.save_schema_version = currentVersion;
  return {
    ok: true,
    state: state,
    migrated: originalVersion !== currentVersion,
    fromVersion: originalVersion,
    toVersion: currentVersion
  };
}

function migrateSaveState(state) {
  if (!state || !state.stats || !state.stats.sceneName) {
    return { ok: false, reason: "invalid_state", state: state };
  }
  return runSaveMigrations(state, SAVE_SCHEMA_VERSION, SAVE_SCHEMA_MIGRATIONS);
}

function saveMigrationError(result) {
  if (result.reason === "newer_version") {
    return "This save uses save-data schema " + result.savedVersion +
      ", but this build only supports schema " + result.currentVersion +
      ". Update the game before loading it. The save has not been changed.";
  }
  if (result.reason === "missing_migration") {
    return "This build is missing the save migration from schema " +
      result.missingVersion + ". The save has not been changed.";
  }
  return "This save has an invalid save-data schema version. The save has not been changed.";
}

function saveCookie(callback, slot, stats, temps, lineNum, indent, deleted, undeleted) {
    var value = computeCookie(stats, temps, lineNum, indent, deleted, undeleted);
    if (slot && SAFE_MILESTONE_SLOTS.indexOf(slot) !== -1) {
      recordAutosaveSlotMeta(slot, {
        ts: Date.now(),
        note: (temps && temps._autosave_note) ? String(temps._autosave_note) : ""
      });
    }
    return writeCookie(value, slot, callback);
}

function computeCookie(stats, temps, lineNum, indent, deleted, undeleted) {
  var scene = stats.scene;
  delete stats.scene;
  if (scene) stats.sceneName = scene.name;
  var version = "UNKNOWN";
  if (typeof(window) != "undefined" && window && window.version) version = window.version;
  // Keep a copy inside stats as well as at the top level. Besides making the
  // version visible to imported/manual-save paths that temporarily pass only
  // stats and temps, this prevents a newer save from being silently restamped
  // as an older format before compatibility is checked.
  var schemaVersion = parseSaveSchemaVersion(stats.save_schema_version);
  var obj = { version: version, saveSchemaVersion: schemaVersion, stats: stats, temps: temps, lineNum: lineNum, indent: indent };
  // Record the nearest *label above lineNum (against the CURRENT scene
  // text), so restoreGame() can re-anchor this save by label name if the
  // scene file gets edited before this save is ever resumed -- see
  // Scene.prototype.computeResumeAnchor / resumeFromLabelAnchor.
  if (scene && typeof scene.computeResumeAnchor === "function") {
    var anchor = scene.computeResumeAnchor(lineNum);
    if (anchor) {
      obj.resumeLabel = anchor.label;
      obj.resumeOffset = anchor.offset;
      obj.resumeLineText = anchor.lineText;
    }
  }
  if (deleted) obj.deleted = deleted;
  if (undeleted) obj.undeleted = undeleted;
  var value = toJson(obj);
  stats.scene = scene;
  return value;
}

function writeCookie(value, slot, callback) {
  if (!_global.pseudoSave) _global.pseudoSave = {};
  if (!slot) {
    slot = "";
  }
  _global.pseudoSave[slot] = value;
  if (!initStore()) {
    if (callback) safeTimeout(callback, 0);
    return;
  }
  window.store.set("state"+slot, value, safeCallback(callback));
}

// Rolling page-start snapshots. The ordinary "" slot is still the live
// autosave; these eight are its last successfully rendered predecessors and
// are intentionally absent from the player's manual save-slot list.
var SAFE_AUTOSAVE_SLOTS = [
  "autosafe1", "autosafe2", "autosafe3", "autosafe4",
  "autosafe5", "autosafe6", "autosafe7", "autosafe8"
];
// Scene-authored milestone autosaves written at meaningful gameplay moments
// (rest, safe settlement hub, combat start, dungeon entry, overworld travel)
// so clicking through menus or combat rounds never pushes them out. Tried
// during automatic crash recovery after the rolling page history.
var SAFE_CHECKPOINT_SLOT = "autosafe_checkpoint";
var SAFE_MILESTONE_SLOTS = [
  "auto_rest",
  "auto_safe",
  "auto_combat",
  "auto_dungeon",
  "auto_travel",
  SAFE_CHECKPOINT_SLOT
];
var SAFE_RECOVERY_SLOTS = SAFE_AUTOSAVE_SLOTS.concat(SAFE_MILESTONE_SLOTS);
var SAFE_AUTOSAVE_META_KEY = "amp_autosave_meta_v1";
var safeAutosaveWriteBusy = false;
var pendingSafeAutosave = null;
var skipNextSafeAutosave = false;
var safeAutosaveRecoveryCursor = 0;

function readAutosaveMetaMap() {
  if (typeof localStorage === "undefined") return {};
  try {
    var raw = localStorage.getItem(SAFE_AUTOSAVE_META_KEY);
    if (!raw) return {};
    var parsed = JSON.parse(raw);
    return (parsed && typeof parsed === "object") ? parsed : {};
  } catch (e) {
    return {};
  }
}

function writeAutosaveMetaMap(map) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(SAFE_AUTOSAVE_META_KEY, JSON.stringify(map));
  } catch (e) {}
}

function recordAutosaveSlotMeta(slot, entry) {
  if (!slot) return;
  var map = readAutosaveMetaMap();
  map[slot] = entry || { ts: Date.now() };
  writeAutosaveMetaMap(map);
}

function shiftRollingAutosaveMeta() {
  var map = readAutosaveMetaMap();
  for (var i = SAFE_AUTOSAVE_SLOTS.length - 1; i >= 1; i--) {
    var prevKey = SAFE_AUTOSAVE_SLOTS[i - 1];
    var curKey = SAFE_AUTOSAVE_SLOTS[i];
    if (map[prevKey]) map[curKey] = map[prevKey];
    else delete map[curKey];
  }
  map[SAFE_AUTOSAVE_SLOTS[0]] = { ts: Date.now() };
  writeAutosaveMetaMap(map);
}

function popRollingAutosaveMeta() {
  var map = readAutosaveMetaMap();
  for (var i = 0; i < SAFE_AUTOSAVE_SLOTS.length - 1; i++) {
    var curKey = SAFE_AUTOSAVE_SLOTS[i];
    var nextKey = SAFE_AUTOSAVE_SLOTS[i + 1];
    if (map[nextKey]) map[curKey] = map[nextKey];
    else delete map[curKey];
  }
  delete map[SAFE_AUTOSAVE_SLOTS[SAFE_AUTOSAVE_SLOTS.length - 1]];
  writeAutosaveMetaMap(map);
}

function readStateSlot(slot, callback) {
  if (_global.pseudoSave && Object.prototype.hasOwnProperty.call(_global.pseudoSave, slot)) {
    return safeTimeout(function () { callback(_global.pseudoSave[slot] || null); }, 0);
  }
  var store = initStore();
  if (!store) return safeTimeout(function () { callback(null); }, 0);
  store.get("state" + slot, function (ok, value) {
    safeCall(null, function () { callback(ok && value ? value : null); });
  });
}

function recordSafeAutosave(value) {
  if (!value) return;
  if (skipNextSafeAutosave) {
    skipNextSafeAutosave = false;
    return;
  }
  pendingSafeAutosave = value;
  if (safeAutosaveWriteBusy) return;
  safeAutosaveWriteBusy = true;

  function drain() {
    var nextValue = pendingSafeAutosave;
    pendingSafeAutosave = null;
    var previous = [];

    function readNext(index) {
      if (index < SAFE_AUTOSAVE_SLOTS.length) {
        return readStateSlot(SAFE_AUTOSAVE_SLOTS[index], function (valueAtSlot) {
          previous[index] = valueAtSlot;
          readNext(index + 1);
        });
      }
      // Replaying or refreshing the same safe page should not consume the
      // whole history with identical snapshots.
      if (previous[0] === nextValue) return finish();
      // Shift oldest-first so no slot is overwritten before it is copied down.
      function writeAt(i) {
        if (i < 1) {
          shiftRollingAutosaveMeta();
          return writeCookie(nextValue, SAFE_AUTOSAVE_SLOTS[0], finish);
        }
        writeCookie(previous[i - 1] || "", SAFE_AUTOSAVE_SLOTS[i], function () {
          writeAt(i - 1);
        });
      }
      writeAt(SAFE_AUTOSAVE_SLOTS.length - 1);
    }

    function finish() {
      if (pendingSafeAutosave && pendingSafeAutosave !== nextValue) return drain();
      safeAutosaveWriteBusy = false;
    }

    readNext(0);
  }

  drain();
}

// Pops the current page (autosafe1) off the rolling history so Dev Mode can step
// cleanly backwards through autosafe2..autosafe8 without ping-ponging between two pages.
function rewindSafeAutosave(callback) {
  var attempts = 0;
  function tryStart() {
    if (safeAutosaveWriteBusy) {
      if (++attempts > 20) return callback({ ok: false, reason: "busy", remaining: 0 });
      return safeTimeout(tryStart, 25);
    }
    safeAutosaveWriteBusy = true;
    var previous = [];

    function readNext(index) {
      if (index < SAFE_AUTOSAVE_SLOTS.length) {
        return readStateSlot(SAFE_AUTOSAVE_SLOTS[index], function (valueAtSlot) {
          previous[index] = valueAtSlot;
          readNext(index + 1);
        });
      }
      if (!previous[1]) {
        safeAutosaveWriteBusy = false;
        return callback({ ok: false, reason: "empty", remaining: 0 });
      }
      var remaining = 0;
      for (var r = 2; r < SAFE_AUTOSAVE_SLOTS.length; r++) {
        if (previous[r]) remaining++;
      }
      // Shift forward: autosafe1 <- autosafe2, ..., autosafe7 <- autosafe8, autosafe8 <- "".
      function writeAt(i) {
        if (i >= SAFE_AUTOSAVE_SLOTS.length) {
          popRollingAutosaveMeta();
          safeAutosaveWriteBusy = false;
          skipNextSafeAutosave = true;
          return callback({ ok: true, raw: previous[1], remaining: remaining });
        }
        var nextVal = (i + 1 < SAFE_AUTOSAVE_SLOTS.length) ? (previous[i + 1] || "") : "";
        writeCookie(nextVal, SAFE_AUTOSAVE_SLOTS[i], function () {
          writeAt(i + 1);
        });
      }
      writeAt(0);
    }

    readNext(0);
  }

  tryStart();
}

function clearRewindSafeAutosaveSkip() {
  skipNextSafeAutosave = false;
}

// Called after an invalid continuation. Each repeated failure advances to
// the next older snapshot; a successfully rendered page resets the cursor.
function loadNextSafeAutosave(orElse) {
  function tryNext() {
    if (safeAutosaveRecoveryCursor >= SAFE_RECOVERY_SLOTS.length) {
      safeAutosaveRecoveryCursor = 0;
      return orElse();
    }
    var slot = SAFE_RECOVERY_SLOTS[safeAutosaveRecoveryCursor++];
    readStateSlot(slot, function (raw) {
      if (!raw) return tryNext();
      var state = null;
      try { state = jsonParse(raw); } catch (e) {}
      if (!isStateValid(state)) return tryNext();
      var migration = migrateSaveState(state);
      // A broken or future-format recovery candidate must not trap recovery
      // in a loop. Try the next older snapshot/checkpoint; the normal chapter
      // fallback remains the final candidate.
      if (!migration.ok) return tryNext();
      clearScreen(function () { restoreGame(migration.state, null, false); });
    });
  }
  tryNext();
}

function markSafeAutosaveRecoverySucceeded() {
  safeAutosaveRecoveryCursor = 0;
}

function clearCookie(callback, slot) {
    writeCookie('', slot, safeCallback(callback));
}

function areSaveSlotsSupported() {
  return !!(initStore() && window.Persist.type != "cookie");
}

function recordSave(slot, callback) {
  if (!areSaveSlotsSupported()) {
    safeTimeout(callback, 0);
    return;
  }
  restoreObject(initStore(), "save_list", [], function (saveList) {
    saveList.push(slot);
    window.store.set("save_list", toJson(saveList), safeCallback(callback));
  });
}

function recordDirtySlots(slots, callback) {
  if (!areSaveSlotsSupported()) {
    safeTimeout(callback, 0);
    return;
  }
  restoreObject(initStore(), "dirty_save_list", [], function (saveList) {
    saveSet = {};
    for (var i = 0; i < saveList.length; i++) {
      saveSet[saveList[i]] = 1;
    }
    for (i = 0; i < slots.length; i++) {
      if (!saveSet[slots[i]]) saveList.push(slots[i]);
    }
    window.store.set("dirty_save_list", toJson(saveList), safeCallback(callback));
  });
}

function recordEmail(email, callback) {
  if (initStore()) {
    window.recordedEmail = email;
    window.store.set("email", email, safeCallback(callback));
  } else {
    safeTimeout(callback, 0);
  }
}

function fetchEmail(callback) {
  if (!initStore()) {
    safeTimeout(function(){callback("");}, 0);
    return;
  }
  if (window.recordedEmail) {
    return safeTimeout(function() {
      callback(window.recordedEmail);
    })
  }
  if (window.isWeb) {
    var cookieEmail = getCookieByName("login");
    if (/@/.test(cookieEmail)) {
      return recordEmail(cookieEmail, function() {
        callback(cookieEmail);
      });
    }
  }
  // For some reason, this get seems to not respond sometimes
  // adding a fallback timeout
  window.store.get("email", function(ok, value) {
    safeCall(null, function() {
      if (ok) window.recordedEmail = value;
      if (!callback) return;
      var temp = callback;
      callback = null;
      if (ok && value) {
        temp(value);
      } else {
        temp("");
      }
    });
  });
  safeTimeout(function() {
    if (!callback) return;
    var temp = callback;
    callback = null;
    temp("");
  }, 1000);
}

function restoreObject(store, key, defaultValue, callback) {
  if (!store) {
    safeTimeout(function() {callback(defaultValue);}, 0);
    return;
  }
  store.get(key, function(ok, value) {
    var result = defaultValue;
    if (ok && value) {
      try{
        result = jsonParse(value);
      } catch (e) {}
    }
    safeCall(null, function() {callback(result);});
  });
}

function getDirtySaveList(callback) {
  restoreObject(initStore(), "dirty_save_list", [], function (slotList) {
    callback(slotList);
  });
}

function remoteSaveMerger(i, callback) {
  var remoteStore = new Persist.Store(window.remoteStoreNames[i]);
  restoreObject(remoteStore, "save_list", [], function (remoteSlotList) {
    fetchSavesFromSlotList(remoteStore, remoteSlotList, 0, [], function(remoteSaveList) {
      mergeRemoteSaves(remoteSaveList, 0/*recordDirty*/, function() {
        i++;
        if (i < window.remoteStoreNames.length) {
          remoteSaveMerger(i, callback);
        } else {
          callback.apply(null, arguments);
        }
      });
    });
  });
}

function getSaves(callback) {
  if (window.remoteStoreNames && window.remoteStoreNames.length) {
    remoteSaveMerger(0, callback);
  } else if (window.remoteStoreName && window.storeName != window.remoteStoreName) {
    var remoteStore = new Persist.Store(window.remoteStoreName);
    restoreObject(remoteStore, "save_list", [], function (remoteSlotList) {
      fetchSavesFromSlotList(remoteStore, remoteSlotList, 0, [], function(remoteSaveList) {
        mergeRemoteSaves(remoteSaveList, 0/*recordDirty*/, callback);
      });
    });
  } else {
    restoreObject(initStore(), "save_list", [], function (localSlotList) {
      fetchSavesFromSlotList(initStore(), localSlotList, 0, [], callback);
    });
  }
}

function fetchSavesFromSlotList(store, slotList, i, saveList, callback) {
  if (i >= slotList.length) {
    return safeCall(null, function() {callback(saveList);});
  }
  restoreObject(store, "state"+slotList[i], null, function(saveState) {
    if (saveState) {
      saveState.timestamp = slotList[i].substring(4/*"save".length*/);
      saveList.push(saveState);
    }
    fetchSavesFromSlotList(store, slotList, i+1, saveList, callback);
  });
}

function isWebSavePossible() {
  if (!initStore()) return false;
  if (!_global.isCogPublished) return false;
  if (/^http/.test(window.location.protocol)) {
    return document.domain == window.webSaveDomain || document.domain == "localhost";
  }
  // if it's a file URL with a valid store, either you're a 3rd party developer
  // who knows what you're doing, or you're a mobile app
  return true;
}


webSaveDomain = "www.choiceofgames.com";
webSaveUrl = "https://" + webSaveDomain + "/ajax_proxy.php/websave";

function submitRemoteSave(slot, email, subscribe, callback) {
  if (!isWebSavePossible()) return safeTimeout(function() { callback(false); });
  window.store.get("state"+slot, function(ok, value) {
    if (ok) {
      var timestamp = slot.substring(4/*"save".length*/);
      var xhr = findXhr();
      var gameName = window.remoteStoreName || window.storeName;
      var params = "email="+email+"&game="+gameName+"&realGame="+window.storeName+"&json="+encodeURIComponent(value)+"&timestamp="+ timestamp+"&subscribe="+subscribe;
      xhr.open("POST", webSaveUrl,true);
      xhr.setRequestHeader("Content-type","application/x-www-form-urlencoded");
      var done = false;

      xhr.onreadystatechange = function() {
        if (done) return;
        if (xhr.readyState != 4) return;
        done = true;
        var ok = xhr.status == 200;
        if (ok) {
          safeCall(null, function() {callback(true);});
        } else {
          recordDirtySlots([slot], function() {
            safeCall(null, function() {callback(false);});
          });
        }
      };
      xhr.send(params);
    } else {
      recordDirtySlots([slot], function() {
        asyncAlert("There was a problem uploading the saved game. This is probably a bug; please contact support@choiceofgames.com with code 17891.", function() {
          safeCall(null, function() {callback(false);});
        });
      });
    }
  });
}

function submitDirtySaves(dirtySaveList, email, callback) {
  function submitDirtySave(i) {
    if (dirtySaveList[i]) {
      submitRemoteSave(dirtySaveList[i], email, false, function(ok) {
        if (ok) {
          submitDirtySave(i+1);
        } else {
          safeCall(null, function() {callback(false);});
        }
      });
    } else {
      window.store.remove("dirty_save_list", function() {
        safeCall(null, function() {callback(true);});
      });
    }
  }
  submitDirtySave(0);
}

function submitAnyDirtySaves(callback) {
  if (!callback) callback = function(ok) {};
  try {
    getDirtySaveList(function(dirtySaveList) {
      if (dirtySaveList && dirtySaveList.length) {
        try {
          fetchEmail(function(email) {
            if (email) {
              submitDirtySaves(dirtySaveList, email, callback);
            } else {
              callback(false);
            }
          });
        } catch (e) {
          callback(false);
        }
      }
    });
  } catch (e) {
    callback(false);
  }
}

function getRemoteSaves(email, callback) {
  if (!isWebSavePossible()) {
    safeTimeout(function() {callback([]);}, 0);
    return;
  }
  var xhr = findXhr();
  var gameName = window.remoteStoreName || window.storeName;
  xhr.open("GET", webSaveUrl + "?email="+email+"&game="+gameName, true);
  var done = false;
  xhr.onreadystatechange = function() {
    if (done) return;
    if (xhr.readyState != 4) return;
    done = true;
    if (xhr.status != 200) {
      if (window.console) console.log("Couldn't load remote saves. " + xhr.status + ": " + xhr.responseText);
      safeCall(null, function() {callback(null);});
    } else {
      var result = xhr.responseText;
      result = jsonParse(result);
      var remoteSaveList = [];
      for (var i = 0; i < result.length; i++) {
        if (!result[i]) continue;
        var save = result[i].json;
        if (!save) continue;
        save.timestamp = result[i].timestamp;
        remoteSaveList.push(save);
      }
      safeCall(null, function() {callback(remoteSaveList);});
    }
  };
  xhr.send();
}

function mergeRemoteSaves(remoteSaveList, recordDirty, callback) {
  if (!isWebSavePossible()) {
    safeTimeout(function() { callback([], 0, []); }, 0);
    return;
  }
  restoreObject(initStore(), "save_list", [], function (localSlotList) {
    fetchSavesFromSlotList(initStore(), localSlotList, 0, [], function(localSaveList) {
      var localSlotMap = {};
      for (var i = 0; i < localSlotList.length; i++) {
        localSlotMap[localSlotList[i]] = i;
      }
      var remoteSlotMap = {};
      for (i = 0; i < remoteSaveList.length; i++) {
        remoteSlotMap["save"+remoteSaveList[i].timestamp] = 1;
      }
      var newRemoteSaves = 0;
      for (i = 0; i < remoteSaveList.length; i++) {
        var remoteSave = remoteSaveList[i];
        var slot = "save"+remoteSave.timestamp;
        saveCookie(null, slot, remoteSave.stats, remoteSave.temps, remoteSave.lineNum, remoteSave.indent, remoteSave.deleted, remoteSave.undeleted);
        if (typeof localSlotMap[slot] !== 'undefined') {
          localSaveList[localSlotMap[slot]] = remoteSave;
        } else {
          localSlotList.push(slot);
          localSaveList.push(remoteSave);
          newRemoteSaves++;
        }
      }

      var dirtySaveList = [];
      for (i = 0; i < localSlotList.length; i++) {
        if (!remoteSlotMap[localSlotList[i]]) {
          dirtySaveList.push(localSlotList[i]);
        }
      }

      if (recordDirty) {
        window.store.set("dirty_save_list", toJson(dirtySaveList), finale);
      } else {
        finale();
      }

      function finale() {
        if (newRemoteSaves) {
          window.store.set("save_list", toJson(localSlotList), function() {
            safeCall(null, function() { callback(localSaveList, newRemoteSaves, dirtySaveList); });
          });
        } else {
          safeCall(null, function() {callback(localSaveList, newRemoteSaves, dirtySaveList);});
        }
      }
    });
  });
}

function getAppId() {
  if (window.isIosApp) {
    var appBanner = document.querySelector("meta[name=apple-itunes-app]");
    return /app-id=(\d+)/.exec(appBanner.getAttribute("content"))[1];
  } else if (window.isAndroidApp) {
    var androidLink = document.getElementById('androidLink');
    return /id=([\.\w]+)/.exec(androidLink.href)[1];
  }
}

function submitReceipts(receipts, callback) {
  console.log("submitReceipts: " + JSON.stringify(receipts));
  if (!initStore()) return;
  if (!callback) callback = function(error) {
    if (window.transferPurchaseCallback) {
      window.transferPurchaseCallback(error || "done");
    }
  };
  var appId = receipts.appId;
  var count = 0;
  var error;
  function submitCallback(product) {
    return function submitCallback(ok, response) {
      if (!ok) {
        console.log("failed: " + product + " " + JSON.stringify(response));
        if (!error) {
          var match = /^receipt transaction already processed: (\d+) current login (\d+)$/.exec(response.error);
          if (match) {
            callback("409-" + match[1] + "-" + match[2]);
          } else {
            callback("" + response.status + "r");
          }
        }
        error = true;
      }
      if (error) return;
      count--;
      if (!count) {
        if (!receipts.avoidOverrides) cacheKnownPurchases(response);
        callback();
      }
    }
  }

  if (window.isAndroidApp) {
    window.store.get("login", function(ok, loginId) {
      loginId = loginId || 0;
      var platform = window.isAmazonAndroidApp ? 'amazon' : 'google';
      if (receipts.prePurchased && platform === 'google') {
        for (var i = 0; i < receipts.prePurchased.length; i++) {
          var product = receipts.prePurchased[i];
          count++;
          xhrAuthRequest("POST", "submit-device-receipt", submitCallback(product),
            'platform', platform,
            'company', receipts.company,
            'game_id', window.storeName,
            'app_package', appId,
            'product_id', product,
            'signature', encodeURIComponent(receipts.signature),
            'receipt', encodeURIComponent(receipts.signedData),
            'login_id', loginId
          );
        }
      }
      if (receipts.iaps) {
        for (var product in receipts.iaps) {
          count++;
          xhrAuthRequest("POST", "submit-device-receipt", submitCallback(product),
            'platform', platform,
            'company', receipts.company,
            'game_id', window.storeName,
            'app_package', appId,
            'product_id', product,
            'receipt', encodeURIComponent(receipts.iaps[product]),
            'login_id', loginId
          );
        }
      }
      if (!count) safeTimeout(function () { callback(); }, 0);
    });
  } else {
    callback("error");
  }
}

function delayBreakStart(callback) {
  var nowInSeconds = Math.floor(new Date().getTime() / 1000);
  if (!initStore()) {
    safeTimeout(function() {callback(nowInSeconds);}, 0);
    return;
  }
  window.store.get("delayBreakStart", function(ok, value) {
    var valueNum = value*1;
    safeCall(null, function() {
      if (ok && value && !isNaN(valueNum)) {
        callback(valueNum);
      } else {
        window.store.set("delayBreakStart", nowInSeconds);
        callback(nowInSeconds);
      }
    });
  });
}

function delayBreakEnd() {
  if (initStore()) window.store.remove("delayBreakStart");
}

function initStore() {
  if (!window.storeName) return false;
  if (window.store) return window.store;
  try {
    window.store = new Persist.Store(window.storeName);
  } catch (e) {
    console.error(e);
  }
  return window.store;
}
function loadAndRestoreGame(slot, forcedScene, forcedStats, forcedTemps) {
  function valueLoaded(ok, value) {
    safeCall(null, function() {
      var state = null;
      if (ok && value && ""+value) {
        //console.log("successfully loaded slot " + slot);
        state = jsonParse(value);
      } else if (slot == "backup") {
        console.log("loadAndRestoreGame couldn't find backup");
        if (typeof alertify !== "undefined") alertify.log("Failed restarting chapter. Restarting the game from scratch.");
        return restartGame();
      }
      restoreGame(state, forcedScene, false, forcedStats, forcedTemps);
    });
  }
  if (!slot) slot = "";
  if (_global.pseudoSave && pseudoSave[slot]) return valueLoaded(true, pseudoSave[slot]);
  if (!initStore()) return restoreGame(null, forcedScene);
  window.store.get("state"+slot, valueLoaded);
}

function isStateValid(state) {
  if (!state) return false;
  if (!state.stats) return false;
  if (!state.stats.sceneName) return false;
  return true;
}

function restartGame(shouldPrompt) {
  if (_global.blockRestart) {
    asyncAlert("Please wait until the timer has run out.");
    return;
  }
  function actuallyRestart(result) {
    if (!result) return;
    delayBreakEnd();
    submitAnyDirtySaves();
    clearCookie(function() {}, 'temp');
    clearCookie(function() {
      _global.nav.resetStats(_global.stats);
      clearScreen(restoreGame);
    }, "");
  }
  if (shouldPrompt) {
    asyncConfirm("Start over from the beginning?", actuallyRestart);
  } else {
    actuallyRestart(true);
  }
}

function restoreGame(state, forcedScene, userRestored, forcedStats, forcedTemps) {
    var scene;
    var secondaryMode = null;
    var saveSlot = "";
    var forcedSceneLabel = null;
    if (/\|/.test(forcedScene)) {
      var parts = forcedScene.split("|");
      forcedScene = parts[0];
      forcedSceneLabel = parts[1];
    }
    if (forcedScene == "choicescript_stats") {
      secondaryMode = "stats";
      saveSlot = "temp";
    } else if (forcedScene == "choicescript_upgrade") {
      secondaryMode = "upgrade";
      saveSlot = "temp";
    }
    if (isStateValid(state)) {
      var migration = migrateSaveState(state);
      if (!migration.ok) throw new Error(saveMigrationError(migration));
      state = migration.state;
    }
    if (!isStateValid(state)) {
        var startupScene = forcedScene ? forcedScene : _global.nav.getStartupScene();
        scene = new Scene(startupScene, _global.stats, _global.nav, {debugMode:_global.debug, secondaryMode:secondaryMode, saveSlot:saveSlot});
        trackEvent('game_start');
        // A genuinely new game (not a resume) is starting -- the Lorebook's
        // "already seen" tracking lives in localStorage, independent of the
        // save file, so it survives page reloads mid-playthrough. Reset it
        // here so a fresh playthrough gets NEW badges again.
        if (window.LoreBook && typeof LoreBook.resetSeen === "function") LoreBook.resetSeen();
        if (window.RPEngine && typeof RPEngine.resetAll === "function") RPEngine.resetAll();
    } else {
      if (forcedScene) state.stats.sceneName = forcedScene;
      if (forcedStats) {
        for (var stat in forcedStats) {
          state.stats[stat] = forcedStats[stat];
        }
      }
      if (forcedTemps) {
        for (var temp in forcedTemps) {
          state.temps[temp] = forcedTemps[temp];
        }
      }
      // Merge in any edits made on a "temp"-saveSlot secondary scene (the
      // Stats/Upgrade screen) since the main game's last real save -- a
      // settings toggle or an equipment change there records into
      // tempStatWrites (see setVar) rather than the "" slot directly, and
      // this is the ONE path every restore goes through (refresh, "Return to
      // Game", "Return to Menu", achievements return...). Without this, any
      // such edit is silently discarded the moment the player leaves that
      // screen, because this function overwrites _global.stats with the
      // older save from before they ever opened it.
      for (var tempStatKey in tempStatWrites) {
        if (tempStatWrites.hasOwnProperty(tempStatKey)) {
          state.stats[tempStatKey] = tempStatWrites[tempStatKey];
        }
      }
      tempStatWrites = {};
      _global.stats = state.stats;
      // Someday, inflate the navigator using the state object
      scene = new Scene(state.stats.sceneName, state.stats, _global.nav, {debugMode:state.debug || _global.debug, secondaryMode:secondaryMode, saveSlot:saveSlot});
      if (!forcedScene) {
        scene.temps = state.temps;
        scene.lineNum = state.lineNum;
        scene.indent = state.indent;
        // Stashed for checkSum()'s resumeFromLabelAnchor(): if this scene's
        // text no longer matches temps.choice_crc (i.e. it was edited since
        // this save was made), these let us re-resolve the resume point by
        // label name instead of trusting the now-possibly-wrong lineNum.
        scene.savedResumeLabel = state.resumeLabel;
        scene.savedResumeOffset = state.resumeOffset;
        scene.savedResumeLineText = state.resumeLineText;
        // A resume from the save: the page about to run again from its start is a replay (web/scene.js pageReplayGuard).
        scene._pageResumed = true;
      }
      if (userRestored) {
        scene.temps.choice_user_restored = true;
      }
    }
    if (forcedSceneLabel !== null) {
      scene.targetLabel = {label:forcedSceneLabel, origin:"url", originLine:0}
    }
    safeCall(scene, scene.execute);
}

function redirectScene(sceneName, label, originLine) {
  var scene = new Scene(sceneName, window.stats, window.nav, {debugMode:window.debug});
  if (label) scene.targetLabel = {label:label, origin:"choicescript_stats", originLine:originLine};
  scene.redirectingFromStats = true;
  clearScreen(function() {scene.execute();});
}

function restoreCheckpoint(slot) {
  clearScreen(function() {
    var scene = window.stats.scene;
    delete scene.secondaryMode;
    delete scene.saveSlot;
    scene.restore_checkpoint(slot);
  });
}

tempStatWrites = {};

function transferTempStatWrites() {
  if (!_global.isIosApp) return;
  callIos("transferwrites", JSON.stringify(tempStatWrites));
  tempStatWrites = {};
}

function getCookieByName(cookieName, ck) {
    if (!ck) ck = window.document.cookie;
    if (!ck) return null;
    var ckPairs = ck.split(/;/);
    for (var i = 0; i < ckPairs.length; i++) {
        var ckPair = trim(ckPairs[i]);
        var ckNameValue = ckPair.split(/=/);
        var ckName = decodeURIComponent(ckNameValue[0]);
        if (ckName === cookieName) {
            return decodeURIComponent(ckNameValue[1]);
        }
    }
    return null;
}

function parseQueryString(str) {
  if (!str) return null;
  str = String(str).substring(1);
  if (!str) return null;
  var map = {};
  var pairs = str.split("&");
  var i = pairs.length;
  while (i--) {
    var pair = pairs[i];
    var parts = pair.split("=");
    map[parts[0]] = parts[1];
  }
  return map;
}

function trim(str) {
    if (str === null || str === undefined) return null;
    var result = str.replace(/^\s+/g, "");
    // strip leading
    return result.replace(/\s+$/g, "");
    // strip trailing
}


function findOptimalDomain(docDomain) {
    if (!docDomain) docDomain = document.domain;
    // localhost and 127.0.0.1 will cause cookie not to be set; just omit them, it works fine
    if (docDomain == "localhost" || docDomain == "127.0.0.1") return null;
    // ip address
    if (/^\d+\.\d+\.\d+\.\d+$/.test(docDomain)) return null;
    // dotcom
    var result = docDomain.match(/(\w+\.\w{3}$)/);
    if (result) return result[1];
    return null;
}

function num(x, line, sceneName) {
    if (!line) line = "UNKNOWN";
    errorInfo = "line "+line;
    if (sceneName) errorInfo = sceneName + " " + errorInfo;
    var x_num = parseFloat(x);
    if (isNaN(x_num)) throw new Error(errorInfo+": Not a number: " + x);
    if (!isFinite(x_num)) throw new Error(errorInfo+": Not finite " + x);
    return x_num;
}

function bool(x, line, sceneName) {
  if (!line) line = "UNKNOWN";
  if ("boolean" == typeof x) {
    return x;
  } else if ("true" === x) {
    return true;
  } else if ("false" === x) {
    return false;
  }
  errorInfo = "line "+line;
  if (sceneName) errorInfo = sceneName + " " + errorInfo;
  throw new Error(errorInfo+": Neither true nor false: " + x);
}

function findXhr() {
  var ieFile = isIE && isFile;
  if (window.XMLHttpRequest && !ieFile) return new window.XMLHttpRequest();
  var ids = ['Msxml2.XMLHTTP', 'Microsoft.XMLHTTP', 'Msxml2.XMLHTTP.4.0'];
  for (var i = 0; i < 3; i++) {
    try {
      return new ActiveXObject(ids[i]);
    } catch (e) {}
  }
  throw new Error("Couldn't create XHR object");
}

    crcTable = "00000000 77073096 EE0E612C 990951BA 076DC419 706AF48F E963A535 9E6495A3 0EDB8832 79DCB8A4 E0D5E91E 97D2D988 09B64C2B 7EB17CBD E7B82D07 90BF1D91 1DB71064 6AB020F2 F3B97148 84BE41DE 1ADAD47D 6DDDE4EB F4D4B551 83D385C7 136C9856 646BA8C0 FD62F97A 8A65C9EC 14015C4F 63066CD9 FA0F3D63 8D080DF5 3B6E20C8 4C69105E D56041E4 A2677172 3C03E4D1 4B04D447 D20D85FD A50AB56B 35B5A8FA 42B2986C DBBBC9D6 ACBCF940 32D86CE3 45DF5C75 DCD60DCF ABD13D59 26D930AC 51DE003A C8D75180 BFD06116 21B4F4B5 56B3C423 CFBA9599 B8BDA50F 2802B89E 5F058808 C60CD9B2 B10BE924 2F6F7C87 58684C11 C1611DAB B6662D3D 76DC4190 01DB7106 98D220BC EFD5102A 71B18589 06B6B51F 9FBFE4A5 E8B8D433 7807C9A2 0F00F934 9609A88E E10E9818 7F6A0DBB 086D3D2D 91646C97 E6635C01 6B6B51F4 1C6C6162 856530D8 F262004E 6C0695ED 1B01A57B 8208F4C1 F50FC457 65B0D9C6 12B7E950 8BBEB8EA FCB9887C 62DD1DDF 15DA2D49 8CD37CF3 FBD44C65 4DB26158 3AB551CE A3BC0074 D4BB30E2 4ADFA541 3DD895D7 A4D1C46D D3D6F4FB 4369E96A 346ED9FC AD678846 DA60B8D0 44042D73 33031DE5 AA0A4C5F DD0D7CC9 5005713C 270241AA BE0B1010 C90C2086 5768B525 206F85B3 B966D409 CE61E49F 5EDEF90E 29D9C998 B0D09822 C7D7A8B4 59B33D17 2EB40D81 B7BD5C3B C0BA6CAD EDB88320 9ABFB3B6 03B6E20C 74B1D29A EAD54739 9DD277AF 04DB2615 73DC1683 E3630B12 94643B84 0D6D6A3E 7A6A5AA8 E40ECF0B 9309FF9D 0A00AE27 7D079EB1 F00F9344 8708A3D2 1E01F268 6906C2FE F762575D 806567CB 196C3671 6E6B06E7 FED41B76 89D32BE0 10DA7A5A 67DD4ACC F9B9DF6F 8EBEEFF9 17B7BE43 60B08ED5 D6D6A3E8 A1D1937E 38D8C2C4 4FDFF252 D1BB67F1 A6BC5767 3FB506DD 48B2364B D80D2BDA AF0A1B4C 36034AF6 41047A60 DF60EFC3 A867DF55 316E8EEF 4669BE79 CB61B38C BC66831A 256FD2A0 5268E236 CC0C7795 BB0B4703 220216B9 5505262F C5BA3BBE B2BD0B28 2BB45A92 5CB36A04 C2D7FFA7 B5D0CF31 2CD99E8B 5BDEAE1D 9B64C2B0 EC63F226 756AA39C 026D930A 9C0906A9 EB0E363F 72076785 05005713 95BF4A82 E2B87A14 7BB12BAE 0CB61B38 92D28E9B E5D5BE0D 7CDCEFB7 0BDBDF21 86D3D2D4 F1D4E242 68DDB3F8 1FDA836E 81BE16CD F6B9265B 6FB077E1 18B74777 88085AE6 FF0F6A70 66063BCA 11010B5C 8F659EFF F862AE69 616BFFD3 166CCF45 A00AE278 D70DD2EE 4E048354 3903B3C2 A7672661 D06016F7 4969474D 3E6E77DB AED16A4A D9D65ADC 40DF0B66 37D83BF0 A9BCAE53 DEBB9EC5 47B2CF7F 30B5FFE9 BDBDF21C CABAC28A 53B39330 24B4A3A6 BAD03605 CDD70693 54DE5729 23D967BF B3667A2E C4614AB8 5D681B02 2A6F2B94 B40BBE37 C30C8EA1 5A05DF1B 2D02EF8D";

    /* Number */
    function crc32( /* String */ str, /* Number */ crc ) {
        if( !crc ) crc = 0;
        var n = 0; //a number between 0 and 255 
        var x = 0; //an hex number 

        crc = crc ^ (-1);
        for( var i = 0, iTop = str.length; i < iTop; i++ ) {
            n = ( crc ^ str.charCodeAt( i ) ) & 0xFF;
            x = "0x" + crcTable.substr( n * 9, 8 );
            crc = ( crc >>> 8 ) ^ x;
        }
        return crc ^ (-1);
    }

function simpleDateFormat(date) {
  var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getDay()];
  var month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][date.getMonth()];
  var minutes = date.getMinutes();
  if (minutes < 10) minutes = "0" + ("" + minutes);
  var oneYearInMillis = 1000 * 60 * 60 * 24 * 365;
  var millisAgo = new Date().getTime() - date.getTime();
  var yearString = ""
  if (millisAgo > oneYearInMillis) {
    yearString = ", " + date.getFullYear();
  }
  return day + ", " + month + " " + date.getDate() + yearString;
}

function simpleDateTimeFormat(date) {
  var minutes = date.getMinutes();
  if (minutes < 10) minutes = "0" + ("" + minutes);
  return simpleDateFormat(date) + ", " + date.getHours() + ":" + minutes;
}

function jsonParse(str) {
  if (typeof JSON != "undefined") {
    try {
      return JSON.parse(str);
    } catch (e) {
      // try to handle unquoted keys
      try {
        return eval('('+str+')');
      } catch (e2) {
        // that might have failed because eval is forbidden
        try {
          eval("1");
        } catch (e3) {
          // eval forbidden; let's try a hack to fix unquoted keys
          var str2 = (str+"").replace(/([,\{])\s*(\w+)\s*\:/g, '$1"$2":');
          try {
            return JSON.parse(str2);
          } catch (e4) {}
        }
        // at this point, just report a clear error
        return JSON.parse(str);
      }
    }
  } else {
    return eval('('+str+')');
  }
}

function cefQuerySimple(method) {
  cefQuery({
    request:method,
    onSuccess: function(response) {console.log(method + " success");},
    onFailure: function(error_code, error_message) {console.error(method + " error: " + error_message);}
  });
}

shortMonthStrings = [null, "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse
// "Given a date string of "March 7, 2014", parse() assumes a local time zone, but given an
// ISO format such as "2014-03-07" it will assume a time zone of UTC for ES5 or local for
// ECMAScript 2015."
function parseDateStringInCurrentTimezone(YYYY_MM_DD, line) {
  var result = /^(\d{4})-(\d{2})-(\d{2})$/.exec(YYYY_MM_DD);
  if (!result) throw new Error("line "+line+": invalid date string " + YYYY_MM_DD);
  var fullYear = result[1];
  var oneBasedMonthNumber = parseInt(result[2],10);
  var dayOfMonth = parseInt(result[3],10);
  var shortMonthString = shortMonthStrings[oneBasedMonthNumber];
  return new Date(shortMonthString + " " + dayOfMonth + ", " + fullYear);
}

function matchBracket(line, brackets, startIndex) {
  var openBracket = brackets[0];
  var closeBracket = brackets[1];
  var brackets = 0;
  for (var i = startIndex; i < line.length; i++) {
    var c = line.charAt(i);
    if (c === openBracket) {
      brackets++;
    } else if (c === closeBracket) {
      if (brackets) {
        brackets--;
      } else {
        return i;
      }
    }
  }
  return -1;
}

function isStoreSceneCacheRequired() {
  if (!(initStore() &&
    _global.purchases &&
    _global.checkPurchase &&
    _global.hashes &&
    !(_global.isOmnibusApp && _global.isIosApp) &&
    hashes.scenes
  )) return false;
  var empty = true;
  for (var scene in purchases) {
    if (/^fake:/.test(scene)) continue;
    empty = false;
    break;
  }
  return !empty;
}

function updateSinglePaidSceneCache(sceneName, callback) {
  sceneName = sceneName.replace(/ /g, "_");
  var fileName = sceneName + ".txt.json";
  if (initStore() && _global.hashes && hashes.scenes && hashes.scenes[fileName]) {
    function actualRequest(receiptsSent) {
      var xhr = new XMLHttpRequest();
      var canonical = document.querySelector("link[rel=canonical]");
      var canonicalHref = canonical && canonical.getAttribute("href");
      if (window.beta) {
        canonicalHref = canonicalHref.replace('https://www.choiceofgames.com/', 'https://www.choiceofgames.com/beta/');
      }
      var url = canonicalHref + "scenes/" + fileName + "?hash="+hashes.scenes[fileName];
      xhr.open("GET", url);
      xhr.withCredentials = true;
      if (window.beta) {
        var betaPassword = window.betaPassword || "YmV0YTp5YXJkYXJt";
        xhr.setRequestHeader("Authorization", "Basic " + betaPassword);
      }
      xhr.onload = function() {
        var error;
        if (xhr.status !== 200) {
          try {
            error = JSON.parse(xhr.responseText).error;
          } catch (e) {}
        }
        if (xhr.status === 404) {
          try {
            if (error === "hash doesn't match") {
              return awaitAppUpdate(function() {
                callback("strange");
              })
            }
          } catch (e) {
            if (window.console) console.error(e, e.stack);
          }
        }
        if (xhr.status == 403 && _global.isOmnibusApp && _global.isAndroidApp) {
          if (!receiptsSent) {
            window.receiptRequestCallback = function(receipts) {
              window.receiptRequestCallback = null;
              submitReceipts(receipts, function(error) {
                if (error) {
                  return callback(error);
                } else {
                  actualRequest("receiptsSent");
                }
              });
            }
            androidBilling.requestReceipts();
            return;
          } else if (error === "not registered" || error == "not purchased") {
            return callback(error);
          }
        } else if (xhr.status !== 200) {
          return callback(xhr.status);
        }
        var result;
        try {
          result = jsonParse(xhr.responseText);
        } catch (e) {
          if (window.console) console.error(e, e.stack);
        }
        var ok = result && result.crc && result.lines && result.labels;
        if (!ok) return callback("network");
        window.store.set("cache_scene_"+sceneName, xhr.responseText, function() {
          window.store.set("cache_scene_hash_"+sceneName, hashes.scenes[fileName], function() {
            callback(null, result);
          });
        });
      };
      xhr.onerror = function() {
        callback("network");
      }
      console.log("updateSinglePaidSceneCache " + url);
      xhr.send();
    }
    actualRequest();
  }
}

function updateAllPaidSceneCaches(receiptsSent) {
  if (!isStoreSceneCacheRequired()) {
    if (window.isAndroidApp) {
      window.receiptRequestCallback = submitReceipts;
      androidBilling.requestReceipts();
    }
    return;
  }
  if (_global.isOmnibusApp && _global.isAndroidApp && !receiptsSent) {
    window.receiptRequestCallback = function(receipts) {
      submitReceipts(receipts, function() {updateAllPaidSceneCaches("receiptsSent");});
    };
    androidBilling.requestReceipts();
    return;
  }
  var flipped = {};
  for (var scene in purchases) {
    if (/^fake:/.test(scene)) continue;
    scene = scene.replace(/ /g, "_");
    if (!flipped[purchases[scene]]) flipped[purchases[scene]] = [];
    flipped[purchases[scene]].push(scene);
  }
  var products = [];
  for (var product in flipped) {
    products.push(product);
  }
  if (!products.length) return;
  checkPurchase(products.join(" "), function(ok, result) {
    if (!ok || !result) return;
    var sceneList = [];
    var push = Array.prototype.push;
    for (var product in flipped) {
      if (result[product]) {
        push.apply(sceneList, flipped[product]);
      }
    }
    if (!sceneList.length) return;
    for (var i = 0; i < sceneList.length; i++) {
      (function(i) {
        var scene = sceneList[i];
        var fileName = scene + ".txt.json";
        window.store.get("cache_scene_hash_"+scene, function(ok, result) {
          if (!ok || result !== hashes.scenes[fileName]) {
            updateSinglePaidSceneCache(scene, function() {});
          }
        });
      })(i);
    }
  })
}

function checkForAppUpdates() {
  if (navigator.serviceWorker) {
    navigator.serviceWorker.getRegistration().then(function(reg) {
      if (reg) reg.update();
    });
  }
}

function refreshIfAppUpdateReady() {
  if (navigator.serviceWorker) {
    if (window.controllerchanged) {
      return window.location.reload();
    }
    navigator.serviceWorker.getRegistration().then(function(reg) {
      if (reg.waiting) {
        reg.waiting.postMessage('skipWaiting');
        return window.location.reload();
      }
    });
  }
}

function awaitAppUpdate(callback) {

  var serviceWorkerExists = (navigator.serviceWorker && navigator.serviceWorker.controller);
  if (!serviceWorkerExists) return callback();

  var calledBack = false;
  var maybeCallback = function() {
    if (calledBack) return;
    calledBack = true;
    callback();
  }

  if (window.controllerchanged) return maybeCallback();
  setTimeout(maybeCallback, 10000);
  navigator.serviceWorker.getRegistration().then(function(reg) {
    if (!reg) return maybeCallback();
    if (reg.waiting) {
      reg.waiting.postMessage('skipWaiting');
      return maybeCallback();
    }
    var watchStateChange = function() {
      if (this.state == 'installed') {
        if (reg.waiting) reg.waiting.postMessage('skipWaiting');
        maybeCallback();
      }
    };
    if (reg.installing) reg.installing.addEventListener('statechange', watchStateChange);
    reg.update();
    reg.addEventListener('updatefound', function() {
      reg.installing.addEventListener('statechange', watchStateChange);
    })
  });
}

function remoteConfig(variable, callback) {
  if (!_global.isOmnibusApp) {
    safeTimeout(function() {callback(null);}, 0);
    return;
  }
  if (_global.isIosApp) {
    var nonce = "remoteConfig" + variable + (+new Date);
    window[nonce] = function(value) {
      delete window[nonce];
      callback(value);
    }
    callIos("remoteconfig", variable + " " + nonce);
  } else {
    var result = (_global.androidRemoteConfig && androidRemoteConfig.remoteConfig(variable)) || null;
    return safeTimeout(function() {callback(result);}, 0);
  }
}

function trackEvent(name, params) {
  try {
    //console.log('trackEvent', name, params);
    if (!params) params = {};
    params.game_id = _global.storeName;
    params.game_version = _global.version;
    if (typeof nativeTrackEvent !== "undefined") {
      window.nativeTrackEvent(name, params);
    } else if (typeof gtag !== "undefined") {
      gtag('event', name, params);
    }
  } catch (e) {
    console.error("Error tracking event", e);
  }
}
