/*
 * TRAINING MANUAL (2026-12-24) -- what a level lets the character choose that is not a spell, as an open book: the Spellbook's own pages and controls (spellbook.css),
 * opened from the rail or the G key. Feats are its first page; weapon masteries and Expertise can join them later.
 *
 * WHAT IT READS: FEAT_DATA, FEAT_WEAPONS and FEAT_SPELL_NAMES (feat-data.js, generated from tools/feat_book.json) against window.stats. feat_can_* says what the
 * character is trained in (feats.txt feat_refresh). What is greyed out here is display only.
 *
 * WHAT IT WRITES: feat_pick_id and what is chosen with the feat, then it runs the dossier's one-shot codex_feat_now through window.GameQuietRun. feat_take_now
 * (feats.txt) checks every rule again and makes the change, so every rule stays in ChoiceScript.
 *
 * A feat is owed while feats_taken < feats_due. It can be taken at any time outside a fight, and the next level waits for it. ChoiceScript sets feat_book_open when
 * a level gives one, and the manual opens by itself once for it, after the Spellbook if that has picks of its own.
 */
(function () {
  "use strict";

  var TM = window.TrainingManual = window.TrainingManual || {};
  var KINDS = [["combat", "Combat"], ["armor", "Armor"], ["magic", "Magic"], ["skills", "Skills"], ["general", "General"]];
  var SCORES = [["str", "Strength"], ["dex", "Dexterity"], ["con", "Constitution"], ["int", "Intelligence"], ["wis", "Wisdom"], ["cha", "Charisma"]];
  var SKILLS = ["Acrobatics", "Animal Handling", "Arcana", "Athletics", "Deception", "History", "Insight", "Intimidation", "Investigation", "Medicine", "Nature",
    "Perception", "Performance", "Persuasion", "Religion", "Sleight of Hand", "Stealth", "Survival"].map(function (n) { return [n.toLowerCase().replace(/ /g, "_"), n]; });
  var ELEMENTS = [["acid", "Acid"], ["cold", "Cold"], ["fire", "Fire"], ["lightning", "Lightning"], ["thunder", "Thunder"]];
  var dlg = null, mode = "choose", picked = null, filters = {}, pending = false, toast = "", taken = false;
  // What is chosen with each feat, kept while the manual is open, so reading another feat does not lose it.
  var plans = {};

  function s() { return window.stats || {}; }
  function truthy(v) { return v === true || v === "true"; }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function nameIn(list, id) { for (var i = 0; i < list.length; i++) if (list[i][0] === id) return list[i][1]; return id; }
  function base(id) { return Number(s()["base_" + nameIn(SCORES, id).toLowerCase()]) || 0; }
  function has(f, extra) { return (f.extra || []).indexOf(extra) >= 0; }

  function owed() { return truthy(s().combat_engaged) ? 0 : Math.max(0, (Number(s().feats_due) || 0) - (Number(s().feats_taken) || 0)); }

  // What a feat still needs, in words; "" when it can be taken.
  function lacks(f) {
    var n = f.needs, st = s();
    if (!n) return "";
    if (n.training) return truthy(st["feat_can_" + n.training]) ? "" : n.training + " armor training";
    if (n.caster) return Number(st.spell_slots_max_1) > 0 || Number(st.pact_slots_max) > 0 ? "" : "spellcasting";
    return Number(st[n.score]) >= n.min ? "" : n.score.charAt(0).toUpperCase() + n.score.slice(1) + " " + n.min;
  }
  function mine(f) {
    var st = s();
    if (f.id === "asi") return Number(st.feat_asi_count) > 0;
    if (f.id === "elemental_adept") return Number(st.feat_elemental_adept) > 0;
    return truthy(st["feat_" + f.id]);
  }
  function byName(a, b) { return a.id === "asi" ? -1 : b.id === "asi" ? 1 : a.name < b.name ? -1 : 1; }
  function offers() {
    if (!owed()) return [];
    return (window.FEAT_DATA || []).filter(function (f) {
      if (f.id === "elemental_adept") return Number(s().feat_elemental_adept) < 5;
      return (f.repeat || !mine(f)) && !(f.grants && truthy(s()["feat_can_" + f.grants]));
    }).sort(byName);
  }
  function held() { return (window.FEAT_DATA || []).filter(mine).sort(byName); }
  // What was chosen with a feat the character has.
  function chosenWith(f) {
    var st = s(), sp = window.FEAT_SPELL_NAMES || {};
    if (f.id === "asi") return String(st.feat_asi_text || "");
    if (f.id === "skilled") return String(st.feat_skilled_text || "");
    if (f.id === "skill_expert") return String(st.feat_skill_expert_text || "");
    if (f.id === "elemental_adept") return ELEMENTS.filter(function (e) { return truthy(st["feat_ea_" + e[0]]); }).map(function (e) { return e[1]; }).join(", ");
    if (f.id === "fey_touched") return "Misty Step, " + (sp[st.feat_fey_spell] || "");
    if (f.id === "shadow_touched") return "Invisibility, " + (sp[st.feat_shadow_spell] || "");
    return "";
  }

  /* ------------------------------------------------------------------ what is chosen with a feat */

  function planOf(f) {
    var p = plans[f.id], open;
    if (!p) {
      p = plans[f.id] = { score: [], points: [], skills: [], expert: [], element: [], spell: [], weapon: [] };
      // One score to raise is no choice.
      open = (f.scores || []).filter(function (id) { return base(id) < 20; });
      if (f.scores && f.scores.length === 1 && open.length) p.score = open;
    }
    return p;
  }
  function sharp(name) { var st = s(); return [st.expertise_1, st.expertise_2, st.expertise_3, st.expertise_4].indexOf(name) >= 0; }
  function masters(id) { var st = s(), i; for (i = 1; i <= 5; i++) if (String(st["mastery_kind_" + i] || "") === id) return true; return false; }

  // The groups of choices a feat has: { key, title, room, items: [id, label, tip] }.
  function groupsOf(f) {
    var p = planOf(f), out = [], st = s();
    if (f.scores) out.push({ key: "score", title: "Raise by 1", room: 1, items: f.scores.map(function (id) {
      return [id, nameIn(SCORES, id) + " " + base(id) + (p.score[0] === id ? " to " + (base(id) + 1) : ""), "", base(id) >= 20]; }) });
    if (has(f, "points")) out.push({ key: "points", title: "Two points to spend", room: 2, items: SCORES.map(function (x) {
      var n = p.points.filter(function (q) { return q === x[0]; }).length;
      return [x[0], x[1] + " " + base(x[0]) + (n ? " to " + (base(x[0]) + n) : ""), "", base(x[0]) >= 20]; }) });
    if (has(f, "skills")) out.push({ key: "skills", title: f.skills > 1 ? "New skills" : "New skill", room: f.skills, items: SKILLS.filter(function (k) { return !truthy(st["skill_" + k[0]]); }) });
    if (has(f, "expert")) out.push({ key: "expert", title: "Proficiency counts twice", room: 1, items: SKILLS.filter(function (k) {
      return (truthy(st["skill_" + k[0]]) || p.skills.indexOf(k[0]) >= 0) && !sharp(k[1]); }) });
    if (has(f, "element")) out.push({ key: "element", title: "Element", room: 1, items: ELEMENTS.filter(function (e) { return !truthy(st["feat_ea_" + e[0]]); }) });
    if (has(f, "spell")) out.push({ key: "spell", title: "Spell", room: 1, items: f.spells.map(function (id) { return [id, (window.FEAT_SPELL_NAMES || {})[id] || id]; })
      .sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }) });
    if (has(f, "weapon")) out.push({ key: "weapon", title: "Kind of weapon", room: 1, items: (window.FEAT_WEAPONS || []).filter(function (w) { return !masters(w.id); })
      .map(function (w) { return [w.id, w.name + " (" + w.mastery + ")", w.mastery + ": " + w.text]; }) });
    return out;
  }
  function ready(f) { return !lacks(f) && !openGroups(f).length; }

  function choose(f, key, id) {
    var p = planOf(f), list = p[key], g = groupsOf(f).filter(function (x) { return x.key === key; })[0], at = list.indexOf(id);
    if (!g || pending) return;
    if (key === "points") {
      // Each click adds a point, up to 20; with none left to add, a click takes this score's points back.
      if (list.length < 2 && base(id) + list.filter(function (q) { return q === id; }).length < 20) list.push(id);
      else p.points = list.filter(function (q) { return q !== id; });
    } else if (at >= 0) list.splice(at, 1);
    else if (g.room === 1) p[key] = [id];
    else if (list.length < g.room) list.push(id);
    // Expertise may have been put in the skill just let go.
    if (key === "skills") p.expert = p.expert.filter(function (k) { return truthy(s()["skill_" + k]) || p.skills.indexOf(k) >= 0; });
    render();
    // A group just filled brings the next one still open into view: the longer feats run below the button.
    if (p[key].length === g.room) showNext(f, key);
  }
  function openGroups(f) { return groupsOf(f).filter(function (g) { return planOf(f)[g.key].length < g.room; }); }
  function showNext(f, key) {
    var next = openGroups(f)[0], el = next && next.key !== key && dlg.querySelector("[data-group='" + next.key + "']"), sheet = dlg.querySelector(".sb-page.right .sb-sheet"), over;
    if (!el) return;
    over = el.offsetTop + el.offsetHeight - (sheet.scrollTop + sheet.clientHeight);
    if (over > 0) sheet.scrollTop += Math.min(over + 8, el.offsetTop - sheet.scrollTop);
  }

  /* ------------------------------------------------------------------ drawing */

  function initials(name) { return name.replace(/[^A-Za-z \-]/g, "").split(/[\s\-]+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase(); }
  function kindWords(f) { return f.kinds.map(function (k) { return nameIn(KINDS, k); }).join(", "); }

  function render() {
    if (!dlg) return;
    var due = owed() || (pending ? 1 : 0), choosing = due > 0 && mode === "choose", all = choosing ? offers() : held();
    var on = KINDS.filter(function (k) { return filters[k[0]]; });
    var shown = !choosing || !on.length ? all : all.filter(function (f) { return on.some(function (k) { return f.kinds.indexOf(k[0]) >= 0; }); });
    if (picked && shown.every(function (f) { return f.id !== picked; })) picked = null;
    if (!picked && shown.length) picked = shown[0].id;
    var f = shown.filter(function (x) { return x.id === picked; })[0] || null;

    var filterHtml = !choosing ? "" : "<div class=\"sb-filters\"><div class=\"sb-filterrow\">" + KINDS.map(function (k) {
      return "<button type=\"button\" class=\"sb-filter\" data-filter=\"" + k[0] + "\" aria-pressed=\"" + !!filters[k[0]] + "\">" + k[1] + "</button>";
    }).join("") + "</div></div>";
    var rows = shown.map(function (x) {
      var why = choosing ? lacks(x) : "";
      return "<button type=\"button\" class=\"sb-row" + (why ? " tm-barred" : "") + "\" data-feat=\"" + x.id + "\" aria-pressed=\"" + (x.id === picked) + "\">" +
        "<span class=\"sb-ini\" aria-hidden=\"true\">" + esc(initials(x.name)) + "</span><span class=\"sb-name\">" + esc(x.name) + "</span>" +
        "<span class=\"sb-leader\" aria-hidden=\"true\"></span><span class=\"sb-school\">" + esc(why ? "needs " + why : kindWords(x)) + "</span></button>";
    }).join("");
    var left = rows ? "<div class=\"sb-list\">" + rows + "</div>" : "<div class=\"sb-empty\">You have no feat yet.</div>";

    var right = "", tray = "";
    if (f) {
      var why = choosing ? lacks(f) : "", with_ = choosing ? "" : chosenWith(f);
      right = "<div class=\"sb-read\"><h3>" + esc(f.name) + "</h3><div class=\"sb-meta\">Feat · " + esc(kindWords(f)) + "</div>" +
        "<div class=\"sb-pitch\">" + esc(f.pitch) + "</div><div class=\"sb-body\">" + esc(f.text) + "</div>" +
        (with_ ? "<div class=\"sb-origin\">" + esc(with_) + "</div>" : "") + (why ? "<div class=\"sb-origin\">Needs " + esc(why) + ".</div>" : "") + "</div>";
      if (choosing && !why) right += groupsOf(f).map(function (g) {
        var list = planOf(f)[g.key], full = list.length >= g.room;
        return "<div class=\"tm-group\" data-group=\"" + g.key + "\"><h4 class=\"sb-leafhead\">" + esc(g.title) + " <span class=\"tm-count\">" + list.length + " of " + g.room + "</span></h4><div class=\"tm-chips\">" +
          g.items.map(function (it) {
            var isOn = list.indexOf(it[0]) >= 0, shut = pending || it[3] || (!isOn && full && g.room > 1);
            return "<button type=\"button\" class=\"tm-chip\" data-chip=\"" + g.key + ":" + esc(it[0]) + "\" aria-pressed=\"" + isOn + "\"" + (it[2] ? " title=\"" + esc(it[2]) + "\"" : "") +
              (shut ? " disabled" : "") + ">" + esc(it[1]) + "</button>";
          }).join("") + "</div></div>";
      }).join("");
      if (choosing) tray = "<div class=\"sb-tray\"><div class=\"sb-learnrow\"><button type=\"button\" class=\"sb-cast\" data-take=\"1\"" + (pending || !ready(f) ? " disabled" : "") +
        (!why && openGroups(f).length ? " title=\"Still to choose: " + esc(openGroups(f).map(function (g) { return g.title.toLowerCase(); }).join(", ")) + "\"" : "") + ">Take this feat</button></div></div>";
    }
    if (toast) right += "<div class=\"sb-toast\">" + esc(toast) + "</div>";

    var ribbon = due < 1 ? "" : "<div class=\"sb-ribbon\">" + [["choose", "Choose (" + due + ")"], ["own", "Your feats (" + held().length + ")"]].map(function (r) {
      return "<button type=\"button\" class=\"sb-rib\" data-mode=\"" + r[0] + "\" aria-pressed=\"" + (r[0] === (choosing ? "choose" : "own")) + "\">" + r[1] + "</button>";
    }).join("") + "</div>";
    var foot = function (a, b) { return "<div class=\"sb-foot\"><span class=\"sb-runhead\">" + esc(a) + "</span><span class=\"sb-folio\">" + esc(b) + "</span></div>"; };
    var owner = String(s().name || "").trim();

    // The list, and the entry while its own choices are being made, stay where they were scrolled to.
    var keep = function (side, key) { var el = dlg.querySelector(".sb-page." + side + " .sb-sheet"), was = dlg.getAttribute("data-" + side); dlg.setAttribute("data-" + side, key); return el && was === key ? el.scrollTop : 0; };
    var topL = keep("left", choosing + on.join()), topR = keep("right", choosing + String(picked));
    dlg.innerHTML =
      "<div class=\"sb-head\"><h2>" + (choosing ? "Take a feat" : "Training Manual") + "</h2><span class=\"sb-who\">" + esc([s().name, s().class_name].filter(Boolean).join(" · ")) + "</span>" +
        "<span class=\"sb-spacer\"></span><button type=\"button\" class=\"sb-close\" data-close=\"1\" title=\"Close (Esc)\">×</button></div>" +
      "<div class=\"sb-board\"><div class=\"sb-book\">" +
        "<div class=\"sb-page left\"><div class=\"sb-side\"><div class=\"sb-pagehead\"><h3 class=\"sb-pagetitle\">Feats</h3>" + filterHtml + "</div><div class=\"sb-sheet\">" + left + "</div></div>" +
          foot(owner ? owner + "'s manual" : "A manual of arms", all.length + (choosing ? " to choose from" : all.length === 1 ? " feat" : " feats")) + "</div>" +
        "<div class=\"sb-page right\"><div class=\"sb-sheet\">" + ribbon + right + "</div>" + tray + foot("Feats", f ? (shown.indexOf(f) + 1) + " of " + shown.length : "") +
          "<div class=\"sb-seal\" aria-hidden=\"true\"></div></div>" +
      "</div></div>";
    fitTray();
    if (topL) dlg.querySelector(".sb-page.left .sb-sheet").scrollTop = topL;
    if (topR) dlg.querySelector(".sb-page.right .sb-sheet").scrollTop = topR;
  }
  // The entry scrolls above the button. Measured, so it is run again once the manual is on screen.
  function fitTray() {
    var t = dlg.querySelector(".sb-tray");
    if (t) dlg.querySelector(".sb-page.right .sb-sheet").style.bottom = (84 + t.offsetHeight) + "px";
  }

  /* ------------------------------------------------------------------ taking one */

  function take() {
    var f = offers().filter(function (x) { return x.id === picked; })[0], st = s(), p;
    if (!f || pending || !ready(f)) return;
    if (!window.GameQuietRun) { toast = "Training needs the game page open."; render(); return; }
    p = planOf(f);
    st.feat_pick_id = f.id;
    st.feat_half_pick = p.score[0] || "";
    st.feat_asi_first = p.points[0] || "";
    st.feat_asi_pick = p.points[1] && p.points[1] !== p.points[0] ? p.points[1] : "";
    st.feat_skill_1 = p.skills[0] || ""; st.feat_skill_2 = p.skills[1] || ""; st.feat_skill_3 = p.skills[2] || "";
    st.feat_expert_pick = p.expert[0] || "";
    st.feat_ea_pick = p.element[0] || "";
    st.feat_spell_pick = p.spell[0] || "";
    st.feat_weapon_pick = p.weapon[0] || "";
    pending = true; toast = ""; render();
    window.GameQuietRun("codex_feat_now", function (ok) {
      var now = s(), done = ok && String(now.feat_take_result) === "taken";
      pending = false;
      toast = String(now.spell_cast_toast || "") || (done ? "" : "That did not finish. Try again.");
      now.spell_cast_toast = "";
      if (!done) { render(); return; }
      taken = true; plans = {}; picked = null;
      // What was gained is said on the page behind, once the manual is shut.
      if (owed() > 0 && dlg.open) { render(); return; }
      now.spell_cast_toast = now.feat_last_title + ": " + now.feat_last_text;
      if (window.ShowSpellToast) window.ShowSpellToast();
      if (dlg.open) dlg.close(); else refreshBehind();
    });
  }
  // The page behind may turn on what was gained, so it is drawn again, once, when the manual closes. The dossier is left as it is.
  function refreshBehind() {
    var sc = s().scene;
    if (!taken || pending) return;
    taken = false;
    if (sc && sc.secondaryMode !== "stats" && typeof window.returnFromStats === "function") window.returnFromStats();
  }

  /* ------------------------------------------------------------------ the panel */

  function build() {
    dlg = document.createElement("dialog");
    dlg.id = "trainingManual";
    document.body.appendChild(dlg);
    // Delegated, because render() replaces everything inside on every click.
    dlg.addEventListener("click", function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest("[data-close],[data-filter],[data-feat],[data-chip],[data-take],button[data-mode]") : null, at;
      if (!el || el.disabled) return;
      if (el.hasAttribute("data-close")) { close(); return; }
      if (el.hasAttribute("data-take")) { take(); return; }
      if (pending) return;
      toast = "";
      if (el.hasAttribute("data-filter")) { at = el.getAttribute("data-filter"); filters[at] = !filters[at]; render(); return; }
      if (el.hasAttribute("data-mode")) { mode = el.getAttribute("data-mode"); picked = null; render(); return; }
      if (el.hasAttribute("data-feat")) { picked = el.getAttribute("data-feat"); render(); return; }
      at = el.getAttribute("data-chip").split(":");
      choose(offers().filter(function (x) { return x.id === picked; })[0], at[0], at[1]);
    });
    dlg.addEventListener("close", refreshBehind);
  }
  function available() { return owed() > 0 || held().length > 0; }
  function open() {
    if (!available()) return;
    if (!dlg) build();
    if (!pending) { mode = "choose"; picked = null; filters = {}; toast = ""; plans = {}; }
    render();
    if (!dlg.showModal) { window.alert("This browser is too old to show the manual."); return; }
    if (!dlg.open) { dlg.showModal(); fitTray(); }
  }
  function close() { if (dlg && dlg.open) dlg.close(); }

  // A level just gave a feat (feat_book_open, set by feat_book_call): the manual opens by itself, once. The flag is cleared in the save too. Spells go first.
  function answerCall() {
    var st = s(), sc = st.scene;
    if (!truthy(st.feat_book_open) || truthy(st.spell_book_open) || truthy(st.combat_engaged) || document.querySelector("dialog[open]") || document.getElementById("container2")) return;
    if (!document.querySelector("#main form, #main button")) return;       // no page is up yet
    st.feat_book_open = false;
    if (window.tempStatWrites && "feat_book_open" in window.tempStatWrites) window.tempStatWrites.feat_book_open = false;
    if (sc && typeof sc.refreshSavedProgress === "function") { try { sc.refreshSavedProgress(); } catch (e) { /* the next page saves it */ } }
    if (owed()) open();
  }
  window.setInterval(answerCall, 250);

  TM.available = available; TM.open = open; TM.close = close;
  TM.toggle = function () { if (dlg && dlg.open) close(); else open(); };
  TM.waiting = owed;             // for the rail button's badge
  TM.offers = offers; TM.held = held; TM.lacks = lacks;   // the browser probe reads these

  // G opens the manual, the way B opens the Spellbook. It never steals a keystroke from text entry, another open panel, or a fight's own keys.
  document.addEventListener("keydown", function (ev) {
    if ((ev.key !== "g" && ev.key !== "G") || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
    var t = ev.target, tag = t && t.tagName ? t.tagName.toLowerCase() : "", type = t && t.type;
    if ((tag === "input" && type !== "radio" && type !== "checkbox") || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
    if (document.querySelector("dialog[open]") || !available()) return;
    ev.preventDefault();
    open();
  });
})();
