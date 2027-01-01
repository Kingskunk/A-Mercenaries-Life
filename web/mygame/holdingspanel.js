/*
 * HOLDINGS PANEL & FARM DESK (2026-11-30; upgraded 2026-12-31):
 * The books of everything the player owns and owes, opened from the rail's Holdings button or from Merel's business
 * choice at the Pellam farm.
 *
 * - Away from the farm: Read-Only mode (status, fields, stock, hands, buildings, 12-week ledger, Lantern Lane, Mounts, Summary).
 * - Standing in the Pellam farm yard (when the hidden settle choice "📒 [pfdesk]" is present on the page):
 *   Manage Mode unlocks on the Pellam Farm tab. Changes (crops, harvest hold, clearing, livestock buy/sell, hired hands,
 *   buildings/loft/cottage, bulk produce in kind, share collection) are staged locally with live previews of Purse,
 *   Waiting Share, Labour coverage, Winter feed demand, and Land tax, then committed in one ChoiceScript turn via
 *   pf_desk_order + clicking the hidden settle option so economy currency_add, equipment grant_gear, first-time story
 *   introductions, and refresh locks remain 100% authoritative in ChoiceScript.
 *
 * New holdings or management UIs should use this single hidden settle-choice bridge directly — do NOT build a maze of
 * nested ChoiceScript fallback submenus first.
 */
(function () {
  "use strict";
  var dlg = null, lastFocus = null, tab = "", subtab = "fields";
  var draft = null, scanQueued = false;
  // A day's clearing done inside the panel: running now; its result, shown in the field's card; the page behind is out of date and is rebuilt once, when the panel closes.
  var working = false, workNote = "", pageStale = false;
  var SETTLE_MARK = "📒";

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function statsNow() { return window.stats || {}; }
  function truthy(v) { return v === true || v === "true"; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function H() { return window.Holdings || null; }
  function owned(s) {
    var h = H(), out = [];
    if (!h) return out;
    Object.keys(h.HOLDINGS).forEach(function (id) { if (truthy(s[h.HOLDINGS[id].owned])) out.push(id); });
    return out;
  }
  function lantern(s) { return truthy(s.mw_holding_owned); }
  function place(id) { var O = window.Overworld, n = O && O.nodes ? O.nodes[String(id)] : null; return n ? n.name : "somewhere on the road"; }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function round1(n) { return Math.round(num(n) * 10) / 10; }
  function short(c) {
    c = Math.max(0, Math.floor(Number(c) || 0));
    var g = Math.floor(c / 100), sv = Math.floor((c % 100) / 10), cp = c % 10, t = "";
    if (g) t += g + "g ";
    if (sv) t += sv + "s ";
    if (cp || !t) t += cp + "c";
    return t.trim();
  }
  function signedShort(c) {
    c = Math.round(num(c));
    if (!c) return "0c";
    return (c < 0 ? "−" : "+") + short(Math.abs(c));
  }

  /* ------------------------------------------------------------------ ChoiceScript page bridge */

  function findChoiceLabels() {
    var c1 = document.getElementById("container1");
    if (!c1) return [];
    return Array.prototype.slice.call(c1.querySelectorAll("form .choice label"));
  }
  function findSettle() {
    var labs = findChoiceLabels();
    for (var i = 0; i < labs.length; i++) {
      var t = (labs[i].textContent || "").trim();
      if (t.indexOf(SETTLE_MARK) === 0 || t.indexOf("[pfdesk]") >= 0) return labs[i];
    }
    return null;
  }
  function findBusinessLabel() {
    var labs = findChoiceLabels();
    for (var i = 0; i < labs.length; i++) {
      if ((labs[i].textContent || "").indexOf("Sit down with Merel over the farm's business") >= 0) return labs[i];
    }
    return null;
  }
  function findProduceLabel() {
    var labs = findChoiceLabels();
    for (var i = 0; i < labs.length; i++) {
      if ((labs[i].textContent || "").indexOf("Take some of the farm's produce home") >= 0) return labs[i];
    }
    return null;
  }
  function canManagePellam() { return !!findSettle(); }

  function fixChoiceEdges(box) {
    var rows = box ? box.children : [], first = null, last = null, i;
    for (i = 0; i < rows.length; i++) {
      if (rows[i].style.display === "none") continue;
      if (!first) first = rows[i];
      last = rows[i];
    }
    for (i = 0; i < rows.length; i++) {
      rows[i].classList.toggle("hp-first-visible", rows[i] === first && rows[0] !== first);
      rows[i].classList.toggle("hp-last-visible", rows[i] === last && rows[rows.length - 1] !== last);
    }
  }

  function submitLabel(lab) {
    if (!lab) return false;
    var radio = lab.querySelector("input[type=radio]");
    if (!radio) return false;
    var form = radio.form;
    radio.checked = true;
    if (form && typeof form.onsubmit === "function") { form.onsubmit(); return true; }
    if (form) { form.submit(); return true; }
    return false;
  }

  function commitOrder(orderObj) {
    var settle = findSettle();
    if (!settle) return;
    var s = statsNow();
    s.pf_desk_order = JSON.stringify(orderObj || {});
    draft = null;
    pageStale = false;   // the order moves to a new page, so the old one must not be rebuilt first
    close();
    submitLabel(settle);
  }

  // Clearing the weedy strip takes the day, and it stays in the panel, as brewing does in the Pack (2026-12-31, the designer). ChoiceScript does the work: choicescript_stats codex_farm_clear, run by
  // inventory.js quietRun. What is staged in the panel stays staged.
  function clearSelf() {
    if (working) return;
    if (typeof window.GameQuietRun !== "function") { commitOrder({ action: "clear_self" }); return; }
    working = true; workNote = ""; paint();
    window.GameQuietRun("codex_farm_clear", function (ok) {
      var s = statsNow(), h = H();
      working = false; pageStale = true;
      workNote = String(s.pf_clear_note || "") || (ok ? "" : "That did not finish. Try again.");
      s.pf_clear_note = "";
      var st = h ? h.state(s, "pellam") : null, f = st && st.fields ? st.fields[1] : null;
      if (draft && f && f.cleared) { draft.clearPay = false; draft.crops[2] = f.next || f.crop; }
      if (dlg && dlg.open) {
        paint();
        var noteEl = dlg.querySelector(".hp-work-note");
        if (noteEl && noteEl.scrollIntoView) noteEl.scrollIntoView({ block: "nearest" });
      } else { workNote = ""; refreshPage(); }
    });
  }
  function refreshPage() {
    if (!pageStale || working) return;
    pageStale = false;
    if (typeof window.returnFromStats === "function") window.returnFromStats();
  }

  function wirePage() {
    scanQueued = false;
    var settle = findSettle();
    if (!settle) {
      draft = null;
      return;
    }
    if (settle.parentNode && settle.parentNode.style.display !== "none") {
      settle.parentNode.style.display = "none";
    }
    var prodLab = findProduceLabel();
    if (prodLab && prodLab.parentNode && prodLab.parentNode.style.display !== "none") {
      prodLab.parentNode.style.display = "none";
    }
    if (settle.parentNode) fixChoiceEdges(settle.parentNode.parentNode);

    var biz = findBusinessLabel();
    if (biz && !biz.getAttribute("data-hp-wired")) {
      biz.setAttribute("data-hp-wired", "1");
      if (!biz.querySelector(".hp-biz-tag")) {
        var tag = document.createElement("span");
        tag.className = "hp-biz-tag";
        tag.textContent = "Farm Desk";
        biz.appendChild(tag);
      }
      biz.addEventListener("click", function (ev) {
        if (!findSettle()) return;
        ev.preventDefault();
        ev.stopPropagation();
        open("pellam");
      }, true);
      var form = biz.closest ? biz.closest("form") : null;
      if (form && !form.getAttribute("data-hp-form")) {
        form.setAttribute("data-hp-form", "1");
        form.addEventListener("submit", function (ev) {
          var r = biz.querySelector("input[type=radio]");
          if (r && r.checked && findSettle()) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            open("pellam");
          }
        }, true);
      }
    }
  }
  function queueWire() { if (!scanQueued) { scanQueued = true; window.requestAnimationFrame(wirePage); } }

  /* ------------------------------------------------------------------ Staged draft helpers */

  function freshDraft(st) {
    var K = (st && st.stock) || {}, Hh = (st && st.hands) || {};
    var crops = {};
    ((st && st.fields) || []).forEach(function (f, i) { crops[i + 1] = f.next || f.crop; });
    return {
      collect: false,
      crops: crops,
      hold: !!(st && st.holdOn),
      clearPay: false,
      stock: {
        hens: st ? st.hens : 12,
        geese: K.geese || 0,
        sty: K.sty || 0,
        pigs: K.pigs || 0,
        cow: K.cow || 0,
        ox: K.ox || 0,
        sheep: K.sheep || 0
      },
      hands: { farmhand: Hh.farmhand || 0, shepherd: Hh.shepherd || 0 },
      build: { barn: false, orchard: false, bees: false, mill: false, loft: false, cottage: false },
      produce: { farm_eggs: 0, dressed_chicken: 0, cheese: 0, butter: 0, boar_meat: 0 }
    };
  }
  function ensureDraft(st) {
    if (!draft) draft = freshDraft(st);
    return draft;
  }

  /* ------------------------------------------------------------------ Mounts & Lantern Lane (existing tabs) */

  function mounts(s) {
    var views = window.MountRoster ? window.MountRoster.views(s) : ((truthy(s.has_horse) || s.horse_at) ? [s] : []);
    return views.map(mountRow);
  }
  function mountRow(s) {
    var withYou = truthy(s.has_horse);
    var O = window.Overworld, today = num(s.campaign_day), w = window.MountKinds ? window.MountKinds.of(s).words : { noun: "horse", kept: "stable" }, r = { name: String(s.horse_name || "Your " + w.noun), sex: (w.breed && w.breed !== "horse" ? w.breed + " " : "") + String(s.horse_sex || ""), where: "", owed: 0, due: "", alert: false };
    if (withYou) {
      r.where = "With you";
      r.owed = num(s.horse_owed);
      var unpaid = num(s.horse_unpaid_days);
      if (unpaid > 0) { var left = Math.max(0, 3 - unpaid); r.due = left <= 0 ? "Kept for board today" : "Kept for board after " + plural(left, "more unpaid day"); r.alert = true; }
    } else if (s.horse_state && !truthy(s.horse_known)) {
      var at0 = s.horse_where || s.horse_lost_at, camp0 = !!s.camp_tile && String(s.camp_tile) === String(at0) && today <= num(s.camp_day) + 10, gone0 = Math.max(0, today - num(s.horse_left_day));
      r.where = (camp0 ? "On your camp's picket line at " : "Tethered at ") + place(at0) + (gone0 ? ", left " + plural(gone0, "day") + " ago" : ", left today");
    } else if (s.horse_state === "sent") {
      var hs = truthy(s.horse_send_home) && O && O.homeAt ? O.homeAt(s, String(s.horse_at)) : null, dl = Math.max(0, num(s.horse_arrive_day) - today);
      r.where = "On the road to " + (hs ? hs.name : place(s.horse_at));
      r.due = "Arrives " + (dl <= 0 ? "tonight" : dl === 1 ? "tomorrow" : "in " + dl + " days");
    } else if (s.horse_state === "stable" && s.horse_stable_why === "home") {
      var h = O && O.homeAt ? O.homeAt(s, String(s.horse_at)) : null;
      r.where = "Stalled in " + (h ? h.name : "your home");
      r.owed = O && O.horseFee ? O.horseFee(s) : 0;
    } else if (s.horse_state === "stable") {
      r.where = "In the " + w.kept + " at " + place(s.horse_at) + (s.horse_stable_why === "kept" ? ", kept for board" : s.horse_stable_why === "boarded" ? ", boarded" : "");
      r.owed = O && O.horseFee ? Math.max(0, O.horseFee(s)) : 0;
      var hl = O && O.horseHoldLeft ? O.horseHoldLeft(s) : 0, bl = O && O.boardLeft ? O.boardLeft(s) : 0;
      if (bl > 0) { r.due = "Paid up for " + plural(bl, "more day"); r.alert = bl <= 2; }
      else { r.due = "Sold " + (hl <= 0 ? "after today" : hl === 1 ? "after tomorrow" : "in " + hl + " days"); r.alert = hl <= 3; }
    } else if (s.horse_state === "bolted") {
      r.where = "Ran off from " + place(s.horse_lost_at || s.horse_at);
    } else {
      var camp = !!s.camp_tile && String(s.camp_tile) === String(s.horse_at) && today <= num(s.camp_day) + 10;
      var gone = Math.max(0, today - num(s.horse_left_day));
      r.where = (camp ? "On your camp's picket line at " : "Tethered at ") + place(s.horse_at) + (gone ? ", left " + plural(gone, "day") + " ago" : ", left today");
    }
    return r;
  }
  function extras(s) { var t = []; if (lantern(s)) t.push("lantern"); if (mounts(s).length) t.push("mounts"); return t; }
  function available() { var s = statsNow(); return owned(s).length > 0 || extras(s).length > 0; }
  function alerts() { return mounts(statsNow()).filter(function (r) { return r.alert; }).length; }

  var UPGRADES = [ ["bed", "Bed"], ["tub", "Wash tub"], ["hearth", "Cooking hearth"], ["storage", "Fitted storage"], ["stable", "Mews"] ];
  function lanternTab(s) {
    var today = num(s.campaign_day), pend = String(s.mw_holding_upgrade_pending_id || ""), ready = num(s.mw_holding_upgrade_ready_day);
    var out = "<div class=\"hp-grid\"><div><span class=\"hp-label\">Where</span>Middle Ward, Port Valen</div>";
    UPGRADES.forEach(function (u) {
      var line = truthy(s["mw_holding_" + u[0] + "_upgrade"]) ? "Built" :
        (pend === u[0] ? (today >= ready ? "Finished, waiting to be fitted" : "Being made, ready " + (ready - today === 1 ? "tomorrow" : "in " + (ready - today) + " days")) : "None");
      out += "<div><span class=\"hp-label\">" + esc(u[1]) + "</span>" + esc(line) + "</div>";
    });
    var P = window.InventoryPanel, st = truthy(s.mw_holding_storage_upgrade) && P && P.containerOf ? P.containerOf("lantern_lane", s) : null;
    if (st) out += "<div><span class=\"hp-label\">In storage</span>" + esc(Math.round(st.total * 10) / 10) + " of " + esc(st.capacity) + " lb" + (st.entries.length ? ", " + esc(plural(st.entries.length, "kind")) + " of goods" : "") + "</div>";
    return out + "</div>";
  }
  function mountsTab(s) {
    var rows = mounts(s);
    return "<table class=\"hp-weeks\"><thead><tr><th>Mount</th><th>Where</th><th>Owed</th><th>Due</th></tr></thead><tbody>" + rows.map(function (r) {
      return "<tr" + (r.alert ? " class=\"hp-noted\"" : "") + "><td>" + esc(r.name) + (r.sex ? " <span class=\"hp-sub-inline\">" + esc(r.sex) + "</span>" : "") + "</td><td>" + esc(r.where) +
        "</td><td>" + (r.owed > 0 ? esc(short(r.owed)) : "Nothing") + "</td><td>" + esc(r.due) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function owedTable(s) {
    var rows = mounts(s).filter(function (r) { return r.owed > 0 || r.due; });
    var total = rows.reduce(function (a, r) { return a + r.owed; }, 0);
    if (!rows.length) return "<p class=\"hp-sub\">Owed</p><p class=\"hp-empty\">Nothing owed.</p>";
    return "<p class=\"hp-sub\">Owed</p><table class=\"hp-weeks hp-sum\"><thead><tr><th>For</th><th>Owed</th><th>Due</th></tr></thead><tbody>" + rows.map(function (r) {
      return "<tr" + (r.alert ? " class=\"hp-noted\"" : "") + "><td>" + esc(r.name) + "</td><td>" + esc(short(r.owed)) + "</td><td>" + esc(r.due) + "</td></tr>";
    }).join("") + (rows.length > 1 ? "<tr class=\"hp-total\"><td>All</td><td>" + esc(short(total)) + "</td><td></td></tr>" : "") + "</tbody></table>";
  }

  /* ------------------------------------------------------------------ Farm Desk & Read-Only Farm Tab */

  var NOTE = { harvest: "Harvest", good_harvest: "Heavy harvest", poor_harvest: "Thin harvest", blight: "Blight", murrain: "Poultry sickness", bumper_harvest: "Good year on the Lane",
    sowing: "Sowing", held: "Part held for winter", calf: "Calf sold", shearing: "Shearing", lambs: "Lambs sold", goslings: "Goslings sold", slaughter: "Pigs killed",
    fodder: "Fodder bought", hard_winter: "Hard winter", lost_poultry: "Poultry lost", lost_sheep: "A sheep lost", lost_pig: "A pig lost",
    short: "Short of hands", apples: "Apples sold", honey: "Honey and wax sold", mill: "Mill rent", tax: "Land tax paid", tax_kind: "Tax paid partly in kind", lease: "Grazing lease paid",
    loan_back: "Seed loan repaid", rick_fire: "Hay rick burned", ewe_lost: "Ewe lost at lambing",
    rotated: "Rotated beans to barley", broke_beans: "Sowed beans on thin ground", restocked: "Restocked yard hens" };

  var CROP_INFO = {
    barley: { seed: "8s seed", tag: "Steady · holds well" },
    oats:   { seed: "6s seed", tag: "½ blight hit · holds well" },
    roots:  { seed: "4s seed", tag: "Up late Virgo · won't keep" },
    beans:  { seed: "6s seed", tag: "+20% soil next yr" }
  };

  function fieldNow(f, day) {
    var h = H(), C = h.CROPS[f.crop], yd = h.yearDay(day);
    if (!C) return f.readyDay ? "Weeds, being cleared (" + Math.max(1, f.readyDay - day) + "d left)" : (f.id === "weedy" && f.cleared ? "Cleared, waiting for spring" : "Overgrown with weeds");
    if (yd >= C.at + 7) return "Stubble until spring";
    return C.name + (C.at === 170 ? " · up in late Virgo" : " · cut in early Scorpio");
  }

  function seasonHint(h, today, s) {
    var season = h.seasonOf(today), yd = h.yearDay(today);
    if (yd < 90) return season + " · Sowing & pig weaners open";
    if (yd >= 210 && yd <= 224) return season + " · Harvest & tax window";
    if (yd >= 270) return season + " · Animals drawing winter feed";
    return season + " · Changes take effect next spring";
  }

  function renderStatusStrip(id, s, base, prev, manage) {
    var h = H(), today = num(s.campaign_day);
    var lab = prev ? prev.labourAfter : h.labourCover(base);
    var win = prev ? prev.winterAfter : h.winterNeed(base);
    var stShow = prev ? prev.stAfter : base;
    var cap = stShow.barn === 1 ? 120 : 40;
    var grain = Math.floor((stShow.store && stShow.store.grain) || 0);
    var hay = Math.floor(stShow.hay || 0);
    var feedHave = grain + hay;
    var feedWarn = win.seasonNormal > 0 && feedHave < win.seasonNormal;

    var labPct = lab.cover > 0 ? Math.min(100, Math.round((lab.need / lab.cover) * 100)) : 100;
    var labCls = lab.ratio < 1 ? "hp-bad" : (lab.need >= lab.cover - 1 ? "hp-warn" : "hp-ok");
    var labSub = lab.ratio < 1
      ? ("Short: " + Math.round(lab.ratio * 100) + "% yield")
      : (round1(lab.cover - lab.need) + " to spare");

    var purseNow = prev ? prev.purseBefore : (num(s.gold) * 100 + num(s.silver) * 10 + num(s.copper));
    var purseEnd = prev ? prev.purseAfter : purseNow;
    var purseDelta = purseEnd - purseNow;
    var heldNow = base.held || 0;
    var heldEnd = prev ? prev.heldAfter : heldNow;
    var d = manage ? ensureDraft(base) : null;

    var modeBadge = manage
      ? "<span class=\"hp-mode hp-mode-live\">At the farm · Managing with Merel</span>"
      : "<span class=\"hp-mode hp-mode-ro\">Read-only · Visit the farm to make changes</span>";

    var collectBtn = "";
    if (manage && heldNow > 0) {
      var remAfterProd = Math.max(0, heldNow - (prev ? prev.produceCost : 0));
      collectBtn = "<button type=\"button\" class=\"hp-pill-btn" + (d.collect ? " on" : "") + "\" data-pf=\"collect\"" + (remAfterProd <= 0 ? " disabled" : "") + ">" +
        (d.collect ? "✓ Collecting " + esc(short(remAfterProd)) : "Collect " + esc(short(remAfterProd))) + "</button>";
    }

    return "<div class=\"hp-banner\">" +
      "<div class=\"hp-banner-top\">" +
        "<span class=\"hp-season-pill\">" + esc(seasonHint(h, today, s)) + "</span>" +
        modeBadge +
      "</div>" +
      "<div class=\"hp-kpis\">" +
        "<div class=\"hp-kpi\">" +
          "<span class=\"hp-label\">Your purse</span>" +
          "<div class=\"hp-kpi-val" + (purseEnd < 0 ? " hp-bad-txt" : "") + "\">" + esc(short(Math.max(0, purseEnd))) +
            (purseDelta !== 0 ? " <span class=\"hp-delta " + (purseDelta > 0 ? "pos" : "neg") + "\">" + esc(signedShort(purseDelta)) + "</span>" : "") +
          "</div>" +
          (purseEnd < 0 ? "<div class=\"hp-kpi-sub hp-bad-txt\">Short " + esc(short(-purseEnd)) + "</div>" : "<div class=\"hp-kpi-sub\">Available coin</div>") +
        "</div>" +
        "<div class=\"hp-kpi\">" +
          "<span class=\"hp-label\">Waiting with Merel</span>" +
          "<div class=\"hp-kpi-val hp-coin\">" + esc(short(heldEnd)) +
            (heldEnd !== heldNow ? " <span class=\"hp-delta neg\">" + esc(signedShort(heldEnd - heldNow)) + "</span>" : "") +
          "</div>" +
          "<div class=\"hp-kpi-sub\">" + (collectBtn || (heldNow > 0 ? "Collect at the farm" : "Nothing waiting")) + "</div>" +
        "</div>" +
        "<div class=\"hp-kpi\">" +
          "<span class=\"hp-label\">Labour · " + esc(round1(lab.need)) + " / " + esc(round1(lab.cover)) + " hands</span>" +
          "<div class=\"hp-meter\"><div class=\"hp-meter-fill " + labCls + "\" style=\"width:" + labPct + "%\"></div></div>" +
          "<div class=\"hp-kpi-sub " + (lab.ratio < 1 ? "hp-bad-txt" : "") + "\">" + esc(labSub) + "</div>" +
        "</div>" +
        "<div class=\"hp-kpi\">" +
          "<span class=\"hp-label\">Store &amp; winter feed</span>" +
          "<div class=\"hp-kpi-val\">" + esc(grain) + "/" + cap + " bu grain" + (hay > 0 ? " · " + esc(hay) + " hay" : "") + "</div>" +
          "<div class=\"hp-kpi-sub" + (feedWarn ? " hp-warn-txt" : "") + "\">" +
            (win.seasonNormal > 0
              ? ("Winter ~" + esc(win.seasonNormal) + " bu (hard: " + esc(win.seasonHard) + ")" + (feedWarn ? " · short" : " · covered"))
              : "Minimal winter feed needed") +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function renderFieldsPane(s, base, prev, manage) {
    var h = H(), today = num(s.campaign_day), yd = h.yearDay(today), season = h.seasonOf(today);
    var d = manage ? ensureDraft(base) : null;
    var stShow = prev ? prev.stAfter : base;
    var canWorkNow = (s.time_period === "Morning" || s.time_period === "Pre-Dawn") && num(s.weather_severity) < 3;

    var cards = (base.fields || []).map(function (f, idx) {
      var n = idx + 1, isWeedy = f.id === "weedy" && !f.cleared;
      var curPlan = f.next || f.crop;
      var selCrop = manage ? (d.crops[n] || curPlan) : curPlan;
      var changed = manage && !isWeedy && selCrop !== curPlan;
      var tags = [];
      if (f.leased) tags.push("<span class=\"hp-tag\">Leased · 1g/yr</span>");
      if (f.size < 1 && !isWeedy) tags.push("<span class=\"hp-tag hp-tag-warn\">Thin soil (60% · grow Beans to enrich)</span>");
      if (f.soil > 1) tags.push("<span class=\"hp-tag hp-tag-good\">Rich soil (+20% yield)</span>");
      if (changed) tags.push("<span class=\"hp-tag hp-tag-staged\">Staged</span>");

      var body = "";
      if (isWeedy) {
        if (f.readyDay) {
          body = "<div class=\"hp-muted\">Lane hands are clearing this strip — ready in " + esc(Math.max(1, f.readyDay - today)) + " days.</div>";
        } else if (manage) {
          if (season === "Winter") {
            body = "<div class=\"hp-muted\">The ground is frozen — clearing waits for spring.</div>";
          } else {
            body = "<div class=\"hp-row-btns\">" +
              "<button type=\"button\" class=\"hp-btn" + (d.clearPay ? " on" : "") + "\" data-pf=\"clearPay\">" +
                (d.clearPay ? "✓ Paying Lane hands (4s · 7 days)" : "Pay Lane hands to clear · 4s (7 days)") +
              "</button>" +
              (canWorkNow
                ? "<button type=\"button\" class=\"hp-btn hp-btn-ghost\" data-pf=\"clearSelf\"" + (working ? " disabled" : "") + ">" +
                    (truthy(s.pf_f2_half) ? "Finish clearing it yourself [Until dusk]" : "Clear it yourself [Until dusk · Athletics DC 12]") +
                  "</button>"
                : "<span class=\"hp-muted\">Come by on a clear morning to clear it yourself.</span>") +
            "</div>";
          }
        } else {
          body = "<div class=\"hp-muted\">Uncultivated weeds. Clear it at the farm to open a second field.</div>";
        }
      } else {
        var pills = ["barley", "oats", "roots", "beans"].map(function (ck) {
          var C = h.CROPS[ck], ci = CROP_INFO[ck], active = selCrop === ck;
          return "<button type=\"button\" class=\"hp-crop-btn" + (active ? " on" : "") + "\"" +
            (manage ? (" data-pf=\"crop\" data-field=\"" + n + "\" data-crop=\"" + ck + "\"") : " disabled") + ">" +
            "<strong>" + esc(C.name) + "</strong>" +
            "<span>" + esc(ci.seed) + " · " + esc(ci.tag) + "</span>" +
          "</button>";
        }).join("");
        var autoNote = "";
        if (!f.next && selCrop === "beans") autoNote = " · Away next spring: Merel rotates to Barley";
        body = "<div class=\"hp-crop-grid\">" + pills + "</div>" +
          "<div class=\"hp-field-foot\">" + (yd < 90 ? "Takes effect this spring's sowing." : "Planned for next spring's sowing.") + esc(autoNote) + "</div>";
      }

      return "<div class=\"hp-card" + (changed || (isWeedy && d && d.clearPay) ? " hp-card-staged" : "") + "\">" +
        "<div class=\"hp-card-head\">" +
          "<div><div class=\"hp-card-title\">" + esc(f.name) + "</div><div class=\"hp-card-sub\">" + esc(fieldNow(f, today)) + "</div></div>" +
          "<div class=\"hp-tags\">" + tags.join("") + "</div>" +
        "</div>" +
        (f.id === "weedy" && workNote ? "<div class=\"hp-work-note\" role=\"status\">" + workNote.split("[n/]").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" : "") +
        body +
      "</div>";
    }).join("");

    var holdOn = manage ? d.hold : !!base.holdOn;
    var holdChanged = manage && holdOn !== !!base.holdOn;
    var hasBarn = (stShow.barn === 1);
    var holdCard = "<div class=\"hp-card" + (holdChanged ? " hp-card-staged" : "") + "\">" +
      "<div class=\"hp-card-head\">" +
        "<div><div class=\"hp-card-title\">Standing Harvest Order</div>" +
        "<div class=\"hp-card-sub\">" + (hasBarn ? "Your barn keeps held grain dry with zero spoilage." : "Without a barn, a tenth of held grain spoils in the byre.") + "</div></div>" +
        (holdChanged ? "<span class=\"hp-tag hp-tag-staged\">Staged</span>" : "") +
      "</div>" +
      "<div class=\"hp-seg\">" +
        "<button type=\"button\" class=\"" + (!holdOn ? "on" : "") + "\"" + (manage ? " data-pf=\"hold\" data-val=\"0\"" : " disabled") + ">" +
          "<strong>Sell at harvest</strong><span>Immediate coin in Scorpio</span>" +
        "</button>" +
        "<button type=\"button\" class=\"" + (holdOn ? "on" : "") + "\"" + (manage ? " data-pf=\"hold\" data-val=\"1\"" : " disabled") + ">" +
          "<strong>Hold part for winter</strong><span>Sells through winter at 1.4×" + (hasBarn ? "" : " (−10% spoilage)") + "</span>" +
        "</button>" +
      "</div>" +
    "</div>";

    return "<div class=\"hp-stack\">" + cards + holdCard + "</div>";
  }

  function renderStockPane(s, base, prev, manage) {
    var h = H(), today = num(s.campaign_day), sowOpen = h.yearDay(today) < 90;
    var d = manage ? ensureDraft(base) : null;
    var stShow = prev ? prev.stAfter : base;
    var K0 = base.stock || {}, K1 = stShow.stock || {};
    var maxSheep = base.lease ? 20 : h.STOCK.sheep.max;
    var maxGeese = base.lease ? 12 : h.STOCK.geese.max;

    var rows = [
      { kind: "hens",  name: "Laying hens",  cur: base.hens,      val: manage ? d.stock.hens : base.hens,   min: 12, max: 24,       step: 6, buyTxt: "9c / +6",    sellTxt: "4c / −6",    note: "Weekly eggs (glut past 12) · +0.5 hands past 12", lock: "" },
      { kind: "geese", name: "Geese",        cur: K0.geese || 0,  val: manage ? d.stock.geese : K0.geese || 0, min: 0, max: maxGeese, step: 6, buyTxt: "2s 5c / +6", sellTxt: "1s 2c / −6", note: "Goslings & feathers in autumn · +0.5 hands per 6", lock: "" },
      { kind: "sty",   name: "Pigsty",       cur: K0.sty || 0,    val: manage ? d.stock.sty : K0.sty || 0,  min: K0.sty || 0, max: 1, step: 1, buyTxt: "5c build",  sellTxt: "",           note: "Required before keeping pigs", lock: "" },
      { kind: "pigs",  name: "Weaner pigs",  cur: K0.pigs || 0,   val: manage ? d.stock.pigs : K0.pigs || 0, min: 0, max: 2,        step: 2, buyTxt: "1s / +2",    sellTxt: "5c / −2",    note: "Slaughtered in Sagittarius + winter salt pork · +0.5 hands",
        lock: (K1.sty || 0) <= 0 ? "Needs pigsty" : (!sowOpen && (manage ? d.stock.pigs : K0.pigs || 0) === 0 ? "Spring only" : "") },
      { kind: "cow",   name: "Milk cow",     cur: K0.cow || 0,    val: manage ? d.stock.cow : K0.cow || 0,  min: 0, max: 1,         step: 1, buyTxt: "2g",         sellTxt: "1g",         note: "Weekly dairy + autumn calf · +1 hand · 2 bu/wk winter", lock: "" },
      { kind: "ox",    name: "Plough ox",    cur: K0.ox || 0,     val: manage ? d.stock.ox : K0.ox || 0,    min: 0, max: 1,         step: 1, buyTxt: "2g 5s",      sellTxt: "1g 2s 5c",   note: "+5% on every harvest · +0.5 hands · 2 bu/wk winter", lock: "" },
      { kind: "sheep", name: "Ewes (flock)", cur: K0.sheep || 0,  val: manage ? d.stock.sheep : K0.sheep || 0, min: 0, max: maxSheep, step: 5, buyTxt: "1g 2s 5c / +5", sellTxt: "1s 2c / ewe", note: "Spring wool + autumn lambs · +0.1 hand/ewe", lock: "" }
    ];

    var stockHtml = "<div class=\"hp-card\"><div class=\"hp-card-head\">" +
      "<div><div class=\"hp-card-title\">Livestock</div><div class=\"hp-card-sub\">Merel puts in the other half on purchases; neighbours pay half value on sales (split evenly).</div></div>" +
      (base.lease ? "<span class=\"hp-tag hp-tag-good\">Grazing lease active</span>" : "") +
    "</div><div class=\"hp-list\">" +
    rows.map(function (r) {
      var diff = r.val - r.cur;
      var canDown = manage && r.kind !== "sty" && r.val > r.min;
      var canUp = manage && r.val + r.step <= r.max && !r.lock;
      if (r.kind === "sty" && r.cur === 0 && r.val === 1) canDown = true; // allow un-staging sty before commit
      var diffBadge = diff > 0 ? "<span class=\"hp-tag hp-tag-staged\">+" + diff + "</span>"
        : (diff < 0 ? "<span class=\"hp-tag hp-tag-warn\">" + diff + "</span>" : "");
      var controls = "";
      if (manage) {
        if (r.kind === "sty") {
          controls = r.cur >= 1
            ? "<span class=\"hp-done-pill\">Built</span>"
            : "<button type=\"button\" class=\"hp-btn" + (r.val ? " on" : "") + "\" data-pf=\"stock\" data-kind=\"sty\" data-dir=\"" + (r.val ? "-1" : "1") + "\">" + (r.val ? "✓ Building (5c)" : "Build · 5c") + "</button>";
        } else {
          controls = "<div class=\"hp-stepper\">" +
            "<button type=\"button\" data-pf=\"stock\" data-kind=\"" + r.kind + "\" data-dir=\"-1\"" + (canDown ? "" : " disabled") + " title=\"Sell (" + esc(r.sellTxt) + ")\">−</button>" +
            "<span class=\"hp-step-val\">" + esc(r.val) + "<small>/" + esc(r.max) + "</small></span>" +
            "<button type=\"button\" data-pf=\"stock\" data-kind=\"" + r.kind + "\" data-dir=\"1\"" + (canUp ? "" : " disabled") + " title=\"Buy (" + esc(r.buyTxt) + ")\">+</button>" +
          "</div>";
        }
      } else {
        controls = "<span class=\"hp-ro-count\">" + esc(r.val) + " <small>/ " + esc(r.max) + "</small></span>";
      }
      return "<div class=\"hp-row" + (diff !== 0 ? " hp-row-staged" : "") + "\">" +
        "<div class=\"hp-row-main\">" +
          "<div class=\"hp-row-title\">" + esc(r.name) + " " + diffBadge + (r.lock && manage ? " <span class=\"hp-tag\">" + esc(r.lock) + "</span>" : "") + "</div>" +
          "<div class=\"hp-row-note\">" + esc(r.note) + "</div>" +
        "</div>" +
        "<div class=\"hp-row-price\">" + (r.kind === "sty" ? (r.cur ? "" : esc(r.buyTxt)) : ("<span>Buy " + esc(r.buyTxt) + "</span><small>Sell " + esc(r.sellTxt) + "</small>")) + "</div>" +
        "<div class=\"hp-row-act\">" + controls + "</div>" +
      "</div>";
    }).join("") + "</div></div>";

    // Produce in kind
    var heldBase = base.held || 0;
    var prodSpent = prev ? prev.produceCost : 0;
    var heldAvail = Math.max(0, heldBase - prodSpent);
    var prodHtml = "";
    if (manage) {
      var prodRows = Object.keys(h.PRODUCE).map(function (pk) {
        var P = h.PRODUCE[pk], qty = d.produce[pk] || 0, avail = P.req(stShow);
        var canAdd = avail && heldAvail >= P.price;
        var reqHint = pk === "dressed_chicken" ? "Needs >12 hens" : (pk === "cheese" || pk === "butter" ? "Needs milk cow" : (pk === "boar_meat" ? "Salted pork in winter" : ""));
        return "<div class=\"hp-prod-item" + (qty > 0 ? " on" : "") + (!avail ? " off" : "") + "\">" +
          "<div class=\"hp-prod-info\"><strong>" + esc(P.name) + "</strong><span>" + (avail ? (esc(short(P.price)) + " from share") : esc(reqHint)) + "</span></div>" +
          "<div class=\"hp-stepper hp-stepper-sm\">" +
            "<button type=\"button\" data-pf=\"prod\" data-kind=\"" + pk + "\" data-dir=\"-1\"" + (qty > 0 ? "" : " disabled") + ">−</button>" +
            "<span class=\"hp-step-val\">" + esc(qty) + "</span>" +
            "<button type=\"button\" data-pf=\"prod\" data-kind=\"" + pk + "\" data-dir=\"1\"" + (canAdd ? "" : " disabled") + ">+</button>" +
          "</div>" +
        "</div>";
      }).join("");
      prodHtml = "<div class=\"hp-card\"><div class=\"hp-card-head\">" +
        "<div><div class=\"hp-card-title\">Take Produce Home</div>" +
        "<div class=\"hp-card-sub\">Deducted from your waiting share with Merel (" + esc(short(heldAvail)) + " available).</div></div>" +
        (prodSpent > 0 ? "<span class=\"hp-tag hp-tag-staged\">−" + esc(short(prodSpent)) + " share</span>" : "") +
      "</div>" +
      (heldBase <= 0 ? "<div class=\"hp-muted\">No coin waiting with Merel to draw produce against yet.</div>" : "<div class=\"hp-prod-grid\">" + prodRows + "</div>") +
      "</div>";
    }

    return "<div class=\"hp-stack\">" + stockHtml + prodHtml + "</div>";
  }

  function renderHandsUpgradesPane(s, base, prev, manage) {
    var h = H(), today = num(s.campaign_day);
    var d = manage ? ensureDraft(base) : null;
    var stShow = prev ? prev.stAfter : base;
    var H0 = base.hands || {}, K1 = stShow.stock || {};
    var lab = prev ? prev.labourAfter : h.labourCover(base);
    var fhCur = H0.farmhand || 0, fhVal = manage ? d.hands.farmhand : fhCur;
    var shCur = H0.shepherd || 0, shVal = manage ? d.hands.shepherd : shCur;
    var canSecond = lab.need > 12 || fhCur >= 2;
    var hasFlock = (K1.sheep || 0) > 0 || (K1.geese || 0) > 0;

    var workCard = "<div class=\"hp-card\"><div class=\"hp-card-head\">" +
      "<div><div class=\"hp-card-title\">Workforce &amp; Hired Hands</div>" +
      "<div class=\"hp-card-sub\">Wages come weekly out of farm takings before the split. Being short of hands cuts every yield in proportion.</div></div>" +
      "<span class=\"hp-tag " + (lab.ratio < 1 ? "hp-tag-bad" : "hp-tag-good") + "\">" + esc(round1(lab.need)) + " / " + esc(round1(lab.cover)) + " hands</span>" +
    "</div><div class=\"hp-list\">" +
      "<div class=\"hp-row\">" +
        "<div class=\"hp-row-main\"><div class=\"hp-row-title\">Merel &amp; Linnet <span class=\"hp-tag\">Partner</span></div><div class=\"hp-row-note\">Covers 8 hands of work · Half share of net profits</div></div>" +
        "<div class=\"hp-row-price\"><span>+8 hands</span></div>" +
        "<div class=\"hp-row-act\"><span class=\"hp-done-pill\">Always here</span></div>" +
      "</div>" +
      "<div class=\"hp-row" + (fhVal !== fhCur ? " hp-row-staged" : "") + "\">" +
        "<div class=\"hp-row-main\"><div class=\"hp-row-title\">Farmhands" + (fhVal === 1 ? " (Hob)" : fhVal === 2 ? " (Hob &amp; Wat)" : "") +
          (fhVal !== fhCur ? " <span class=\"hp-tag hp-tag-staged\">" + (fhVal > fhCur ? "Hiring" : "Letting go") + "</span>" : "") + "</div>" +
          "<div class=\"hp-row-note\">+4 hands each · 5c/day (3s 5c/wk)" + (!canSecond && fhVal === 1 ? " · 2nd hand unlocks past 12 hands of work" : "") + "</div></div>" +
        "<div class=\"hp-row-price\"><span>+" + (fhVal * 4) + " hands</span><small>" + (fhVal ? esc(short(fhVal * 35)) + "/wk" : "None") + "</small></div>" +
        "<div class=\"hp-row-act\">" + (manage
          ? "<div class=\"hp-stepper\"><button type=\"button\" data-pf=\"hand\" data-kind=\"farmhand\" data-dir=\"-1\"" + (fhVal > 0 ? "" : " disabled") + ">−</button><span class=\"hp-step-val\">" + fhVal + "<small>/2</small></span><button type=\"button\" data-pf=\"hand\" data-kind=\"farmhand\" data-dir=\"1\"" + ((fhVal === 0 || (fhVal === 1 && canSecond)) ? "" : " disabled") + ">+</button></div>"
          : "<span class=\"hp-ro-count\">" + fhVal + " <small>/ 2</small></span>") + "</div>" +
      "</div>" +
      "<div class=\"hp-row" + (shVal !== shCur ? " hp-row-staged" : "") + "\">" +
        "<div class=\"hp-row-main\"><div class=\"hp-row-title\">Shepherd boy" + (shVal ? " (Davy)" : "") +
          (shVal !== shCur ? " <span class=\"hp-tag hp-tag-staged\">" + (shVal ? "Hiring" : "Letting go") + "</span>" : "") + "</div>" +
          "<div class=\"hp-row-note\">Up to +2 hands for sheep &amp; geese · 2c/day (1s 4c/wk)" + (!hasFlock ? " · Needs sheep or geese" : "") + "</div></div>" +
        "<div class=\"hp-row-price\"><span>+" + esc(round1(lab.shepherd)) + " hands</span><small>" + (shVal ? "1s 4c/wk" : "None") + "</small></div>" +
        "<div class=\"hp-row-act\">" + (manage
          ? "<button type=\"button\" class=\"hp-btn" + (shVal ? " on" : "") + "\" data-pf=\"hand\" data-kind=\"shepherd\" data-dir=\"" + (shVal ? "-1" : "1") + "\"" + (!shVal && !hasFlock ? " disabled" : "") + ">" + (shVal ? "Hired (Let go)" : "Hire Davy") + "</button>"
          : "<span class=\"hp-ro-count\">" + (shVal ? "Hired" : "None") + "</span>") + "</div>" +
      "</div>" +
    "</div></div>";

    var builds = [
      { key: "barn",    status: base.barn === 1 ? "Built" : (base.barn > 1 ? "Building · " + Math.max(1, base.barn - today) + "d left" : ""), done: !!base.barn },
      { key: "orchard", status: (base.orchard && base.orchard.planted) ? (today - base.orchard.planted >= 300 ? "Bearing" : "Young saplings") : "", done: !!(base.orchard && base.orchard.planted) },
      { key: "bees",    status: base.bees ? "3 skeps active" : "", done: !!base.bees },
      { key: "mill",    status: base.mill ? "Owned" : "", done: !!base.mill },
      { key: "loft",    status: truthy(s.pf_loft_decent) ? "Fitted" : (num(s.pf_loft_ready_day) > 0 ? "Building · " + Math.max(1, num(s.pf_loft_ready_day) - today) + "d left" : ""), done: truthy(s.pf_loft_decent) || num(s.pf_loft_ready_day) > 0 },
      { key: "cottage", status: truthy(s.pf_cottage) ? "Built" : (num(s.pf_cottage_ready_day) > 0 ? "Building · " + Math.max(1, num(s.pf_cottage_ready_day) - today) + "d left" : ""), done: truthy(s.pf_cottage) || num(s.pf_cottage_ready_day) > 0 }
    ];

    var buildCard = "<div class=\"hp-card\"><div class=\"hp-card-head\">" +
      "<div><div class=\"hp-card-title\">Buildings, Plantings &amp; Rights</div>" +
      "<div class=\"hp-card-sub\">Barn, orchard &amp; hives split cost with Merel; the mill share, fitted loft &amp; cottage are yours alone.</div></div>" +
      "<span class=\"hp-tag" + (base.lease ? " hp-tag-good" : "") + "\">" + (base.lease ? "Grazing lease active (5s/yr)" : "Grazing lease: ask Wenna at the Hall") + "</span>" +
    "</div><div class=\"hp-bgrid\">" +
    builds.map(function (b) {
      var M = h.BUILD_META[b.key], staged = manage && !b.done && !!d.build[b.key];
      var act = "";
      if (b.done) act = "<span class=\"hp-done-pill\">" + esc(b.status) + "</span>";
      else if (manage) act = "<button type=\"button\" class=\"hp-btn" + (staged ? " on" : "") + "\" data-pf=\"build\" data-kind=\"" + b.key + "\">" + (staged ? "✓ Commissioned · " + esc(short(M.cost)) : "Commission · " + esc(short(M.cost))) + "</button>";
      else act = "<span class=\"hp-muted\">Not built · " + esc(short(M.cost)) + "</span>";
      return "<div class=\"hp-bitem" + (staged ? " hp-row-staged" : "") + (b.done ? " hp-bitem-done" : "") + "\">" +
        "<div class=\"hp-bitem-top\"><strong>" + esc(M.name) + "</strong>" + (M.weeks ? "<span class=\"hp-tag\">" + M.weeks + " wks</span>" : M.days ? "<span class=\"hp-tag\">" + M.days + " days</span>" : "") + "</div>" +
        "<div class=\"hp-row-note\">" + esc(M.note) + "</div>" +
        "<div class=\"hp-bitem-act\">" + act + "</div>" +
      "</div>";
    }).join("") + "</div></div>";

    return "<div class=\"hp-stack\">" + workCard + buildCard + "</div>";
  }

  function renderLedgerPane(s, base, prev) {
    var h = H(), today = num(s.campaign_day);
    var taxNow = h.taxAssessed(base), taxAfter = prev ? prev.taxAfter : taxNow;
    var summary = "<div class=\"hp-grid hp-ledger-sum\">" +
      "<div><span class=\"hp-label\">Waiting with Merel</span><b class=\"hp-coin\">" + esc(h.coinText(base.held)) + "</b></div>" +
      "<div><span class=\"hp-label\">Your share so far</span>" + esc(h.coinText(base.total)) + "</div>" +
      "<div><span class=\"hp-label\">Put by for land tax</span>" + esc(h.coinText(base.taxPut)) + (base.lastTax ? "<br><span class=\"hp-sub-inline\">Last year's due: " + esc(h.coinText(base.lastTax)) + "</span>" : "") + "</div>" +
      "<div><span class=\"hp-label\">Estimated Scorpio land tax</span>" + esc(h.coinText(taxAfter)) +
        (taxAfter !== taxNow ? " <span class=\"hp-delta " + (taxAfter > taxNow ? "neg" : "pos") + "\">" + esc(signedShort(taxAfter - taxNow)) + "</span>" : "") +
        (base.holdPot > 0 ? "<br><span class=\"hp-sub-inline\">" + esc(h.coinText(base.holdPot)) + " held for winter market</span>" : "") + "</div>" +
    "</div>";

    var weeks = "<p class=\"hp-sub\">The last twelve weeks</p>";
    if (!base.weeks || !base.weeks.length) {
      weeks += "<p class=\"hp-empty\">No full week has passed yet.</p>";
    } else {
      weeks += "<table class=\"hp-weeks\"><thead><tr><th>When</th><th>Eggs</th><th>Sold</th><th>Costs</th><th>Your half</th><th>Notes</th></tr></thead><tbody>";
      base.weeks.slice().reverse().forEach(function (w) {
        var ago = Math.max(0, Math.round((today - (w.d + 7)) / 7));
        var when = ago === 0 ? "This week" : (ago === 1 ? "A week ago" : ago + " weeks ago");
        var notes = (w.notes || []).map(function (n) { return NOTE[n] || ""; }).filter(Boolean).join(", ");
        weeks += "<tr" + (notes ? " class=\"hp-noted\"" : "") + "><td>" + esc(when) + "</td><td>" + esc(w.eggs) + "</td><td>" + esc(short(w.sold)) + "</td><td>" + esc(short(w.cost)) +
          "</td><td>" + esc(short(w.share)) + "</td><td class=\"hp-note\">" + esc(notes) + "</td></tr>";
      });
      weeks += "</tbody></table>";
    }
    return "<div class=\"hp-card\">" + summary + weeks + "</div>";
  }

  function farmTab(id, s) {
    var h = H(), base = h.state(s, id) || { held: 0, taxPut: 0, total: 0, hens: 0, store: { grain: 0 }, fields: [], stock: {}, hands: {}, weeks: [] };
    var manage = (id === "pellam") && canManagePellam();
    var prev = manage ? h.previewDesk(s, id, ensureDraft(base)) : null;

    var subtabs = "<div class=\"hp-subtabs\" role=\"tablist\">" +
      [ ["fields", "Fields & Harvest"], ["stock", "Stock & Produce"], ["work", "Hands & Upgrades"], ["ledger", "Ledger"] ].map(function (t) {
        return "<button type=\"button\" role=\"tab\" data-subtab=\"" + t[0] + "\" class=\"" + (subtab === t[0] ? "on" : "") + "\">" + esc(t[1]) + "</button>";
      }).join("") +
    "</div>";

    var pane = subtab === "fields" ? renderFieldsPane(s, base, prev, manage)
      : subtab === "stock" ? renderStockPane(s, base, prev, manage)
      : subtab === "work" ? renderHandsUpgradesPane(s, base, prev, manage)
      : renderLedgerPane(s, base, prev);

    return { html: renderStatusStrip(id, s, base, prev, manage) + subtabs + pane, manage: manage, prev: prev };
  }

  function freightTab(s) {
    var st = H().state(s, "merriden_yard"), today = num(s.campaign_day);
    var remaining = num(s.ba_yo_open_day) - today;
    var status = remaining > 0 ? "Under repair · Opens in " + plural(remaining, "day") : "Open · One weekly run";
    var out = "<h3>Barolo Freight Yard</h3><p class='hp-sub'>" + status + "</p>" +
      "<p>Margot Durnell manages one wagon, a driver and a pair of horses. Twelve casks go to Hartwell and the wagon returns with oil for Barolo.</p>" +
      "<p>Weekly costs in copper · Driver 48 · Feed 14 · Lodging 8 · Upkeep and dues 10</p>" +
      "<p>Operating fund " + esc(short(st.reserve)) + " · Your share 70% · Margot’s share 30%</p>" +
      "<p class='hp-sub'>Waiting at the office · " + esc(short(st.held)) + "</p>" +
      "<p>Next settlement in " + plural(st.day + 7 - today, "day") + ". Collect at the yard off the Vineyard Roads.</p>";
    if (!st.weeks.length) return out;
    out += "<p class='hp-sub'>Recent runs · Copper</p><table class='hp-weeks'><thead><tr><th>Day out</th><th>Wine</th><th>Oil</th><th>Costs</th><th>Net</th><th>Margot</th><th>You</th></tr></thead><tbody>";
    st.weeks.slice().reverse().forEach(function (w) {
      out += "<tr><td>" + w.d + "</td><td>" + w.outward + "</td><td>" + w.returning + "</td><td>" + w.cost +
        "</td><td>" + w.net + "</td><td>" + w.margot + "</td><td>" + w.share + "</td></tr>";
      var notes = [];
      if (w.flour) notes.push("Flour delivery +8");
      if (w.loading) notes.push("Extra loading −6");
      if (w.dividers) notes.push("Dividers −8");
      if (notes.length) out += "<tr><td colspan='7'>" + notes.join(" · ") + "</td></tr>";
    });
    return out + "</tbody></table>";
  }

  function summaryTab(ids, s) {
    if (!ids.length) return owedTable(s);
    var h = H(), waiting = 0, total = 0, recent = 0;
    var rows = ids.map(function (id) {
      var st = h.state(s, id) || { held: 0, total: 0, weeks: [] };
      var last4 = (st.weeks || []).slice(-4).reduce(function (a, w) { return a + (Number(w.share) || 0); }, 0);
      waiting += st.held; total += st.total; recent += last4;
      return "<tr><td>" + esc(h.HOLDINGS[id].name) + "</td><td>" + esc(short(last4)) + "</td><td>" + esc(short(st.held)) + "</td><td>" + esc(short(st.total)) + "</td></tr>";
    }).join("");
    return "<table class=\"hp-weeks hp-sum\"><thead><tr><th>Holding</th><th>Last four weeks</th><th>Waiting</th><th>Your share so far</th></tr></thead><tbody>" + rows +
      (ids.length > 1 ? "<tr class=\"hp-total\"><td>All holdings</td><td>" + esc(short(recent)) + "</td><td>" + esc(short(waiting)) + "</td><td>" + esc(short(total)) + "</td></tr>" : "") +
      "</tbody></table>" + owedTable(s);
  }

  /* ------------------------------------------------------------------ Dialog lifecycle & events */

  function handleAction(btn, ev) {
    var s = statsNow(), h = H(), base = h && h.state(s, "pellam");
    if (!base || working || !canManagePellam()) return;
    var d = ensureDraft(base), act = btn.getAttribute("data-pf");
    if (act === "collect") { d.collect = !d.collect; paint(); return; }
    if (act === "crop") {
      d.crops[num(btn.getAttribute("data-field"))] = btn.getAttribute("data-crop");
      paint(); return;
    }
    if (act === "hold") { d.hold = btn.getAttribute("data-val") === "1"; paint(); return; }
    if (act === "clearPay") { d.clearPay = !d.clearPay; paint(); return; }
    if (act === "clearSelf") { clearSelf(); return; }
    if (act === "build") {
      var bk = btn.getAttribute("data-kind");
      d.build[bk] = !d.build[bk];
      paint(); return;
    }
    if (act === "stock") {
      var sk = btn.getAttribute("data-kind"), dir = num(btn.getAttribute("data-dir"));
      var cur = d.stock[sk] || 0, K0 = base.stock || {};
      var baseVal = sk === "hens" ? base.hens : (K0[sk] || 0);
      var maxSheep = base.lease ? 20 : h.STOCK.sheep.max;
      var maxGeese = base.lease ? 12 : h.STOCK.geese.max;
      function stepWithBase(c, b, d2, stp, lo, hi) {
        if (d2 > 0) {
          if (c < b) return Math.min(b, c + stp);
          return Math.min(hi, c + stp);
        }
        if (c > b) return Math.max(b, c - stp);
        return Math.max(lo, c - stp);
      }
      if (sk === "sty") {
        d.stock.sty = dir > 0 ? 1 : (K0.sty || 0);
        if (!d.stock.sty) d.stock.pigs = 0;
      } else if (sk === "hens") {
        d.stock.hens = stepWithBase(cur, baseVal, dir, 6, 12, 24);
      } else if (sk === "geese") {
        d.stock.geese = stepWithBase(cur, baseVal, dir, 6, 0, maxGeese);
      } else if (sk === "pigs") {
        d.stock.pigs = dir > 0 ? 2 : 0;
      } else if (sk === "cow" || sk === "ox") {
        d.stock[sk] = dir > 0 ? 1 : 0;
      } else if (sk === "sheep") {
        d.stock.sheep = stepWithBase(cur, baseVal, dir, 5, 0, maxSheep);
      }
      if (!d.stock.sheep && !d.stock.geese) d.hands.shepherd = 0;
      if (d.stock.hens <= 12) d.produce.dressed_chicken = 0;
      if (!d.stock.cow) { d.produce.cheese = 0; d.produce.butter = 0; }
      paint(); return;
    }
    if (act === "hand") {
      var hk = btn.getAttribute("data-kind"), hdir = num(btn.getAttribute("data-dir"));
      if (hk === "farmhand") d.hands.farmhand = Math.max(0, Math.min(2, (d.hands.farmhand || 0) + hdir));
      if (hk === "shepherd") d.hands.shepherd = hdir > 0 ? 1 : 0;
      paint(); return;
    }
    if (act === "prod") {
      var pk = btn.getAttribute("data-kind"), pdir = num(btn.getAttribute("data-dir"));
      var step = (ev && ev.altKey) ? 5 : 1;
      d.produce[pk] = Math.max(0, (d.produce[pk] || 0) + pdir * step);
      paint(); return;
    }
    if (act === "reset") { draft = freshDraft(base); paint(); return; }
    if (act === "settle") {
      var prev = h.previewDesk(s, "pellam", d);
      if (!prev.ok || prev.changes <= 0) return;
      commitOrder(d);
      return;
    }
  }

  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.id = "holdingsPanel";
    dlg.setAttribute("aria-label", "Holdings");
    dlg.addEventListener("click", function (ev) {
      var t = ev.target;
      if (t === dlg || (t.getAttribute && t.getAttribute("data-act") === "close")) { close(); return; }
      var tabBtn = t.closest ? t.closest("[data-tab]") : null;
      if (tabBtn) { tab = tabBtn.getAttribute("data-tab"); paint(); return; }
      var subBtn = t.closest ? t.closest("[data-subtab]") : null;
      if (subBtn) { subtab = subBtn.getAttribute("data-subtab"); paint(); return; }
      var pfBtn = t.closest ? t.closest("[data-pf]") : null;
      if (pfBtn && !pfBtn.disabled) { handleAction(pfBtn, ev); return; }
    });
    dlg.addEventListener("close", function () {
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { } }
      lastFocus = null;
      workNote = "";
      refreshPage();
    });
    document.body.appendChild(dlg);
  }

  function paint() {
    var s = statsNow(), h = H(), ids = owned(s), more = extras(s), all = ids.concat(more);
    if (!h || !all.length) { close(); return; }
    if (tab !== "summary" && all.indexOf(tab) < 0) tab = all[0];
    var prevScroll = dlg && dlg.querySelector(".hp-body") ? dlg.querySelector(".hp-body").scrollTop : 0;

    var TITLE = { lantern: "No. 7 Lantern Lane", mounts: "Mounts" };
    var headTitle = (tab === "pellam" && canManagePellam()) ? "The Pellam Farm · Account Book" : "Holdings";
    var head = "<div class=\"hp-head\"><h2>" + esc(headTitle) + "</h2><button type=\"button\" class=\"hp-close\" data-act=\"close\" aria-label=\"Close holdings\">×</button></div>";
    var tabs = "<div class=\"hp-tabs\" role=\"tablist\">" + ids.map(function (id) {
      return "<button type=\"button\" role=\"tab\" data-tab=\"" + esc(id) + "\" aria-selected=\"" + (tab === id) + "\"" + (tab === id ? " class=\"on\"" : "") + ">" + esc(h.HOLDINGS[id].name) + "</button>";
    }).join("") + more.map(function (id) {
      return "<button type=\"button\" role=\"tab\" data-tab=\"" + id + "\" aria-selected=\"" + (tab === id) + "\"" + (tab === id ? " class=\"on\"" : "") + ">" + TITLE[id] + "</button>";
    }).join("") + "<button type=\"button\" role=\"tab\" data-tab=\"summary\" aria-selected=\"" + (tab === "summary") + "\"" + (tab === "summary" ? " class=\"on\"" : "") + ">Summary</button></div>";

    var bodyHtml = "", footHtml = "";
    if (tab === "summary") bodyHtml = summaryTab(ids, s);
    else if (tab === "lantern") bodyHtml = lanternTab(s);
    else if (tab === "mounts") bodyHtml = mountsTab(s);
    else if (tab === "merriden_yard") bodyHtml = freightTab(s);
    else {
      var res = farmTab(tab, s);
      bodyHtml = res.html;
      if (res.manage && res.prev) {
        var pr = res.prev;
        var summaryTxt = pr.changes === 0
          ? "No changes staged yet."
          : (plural(pr.changes, "change") + " staged" +
            (pr.netCoin !== 0 ? " · Net " + signedShort(pr.netCoin) : "") +
            (pr.items.length ? " · Pack: " + pr.items.join(", ") : ""));
        footHtml = "<div class=\"hp-foot\">" +
          "<div class=\"hp-foot-info" + (!pr.ok ? " hp-bad-txt" : "") + "\">" + esc(!pr.ok ? pr.error : summaryTxt) + "</div>" +
          "<div class=\"hp-foot-acts\">" +
            "<button type=\"button\" class=\"hp-btn hp-btn-ghost\" data-pf=\"reset\"" + (pr.changes ? "" : " disabled") + ">Reset</button>" +
            "<button type=\"button\" class=\"hp-btn hp-btn-primary\" data-pf=\"settle\"" + (pr.changes && pr.ok ? "" : " disabled") + ">Settle with Merel</button>" +
          "</div>" +
        "</div>";
      }
    }

    dlg.innerHTML = head + tabs + "<div class=\"hp-body\">" + bodyHtml + "</div>" + footHtml;
    var bodyEl = dlg.querySelector(".hp-body");
    if (bodyEl && prevScroll) bodyEl.scrollTop = prevScroll;
  }

  function open(preferTab) {
    var s = statsNow(), h = H();
    if (!h) return;
    var ids = owned(s);
    if (!ids.length && !extras(s).length) return;
    ids.forEach(function (id) { h.settle(s, id); });
    if (preferTab) tab = preferTab;
    else if (canManagePellam() && ids.indexOf("pellam") >= 0) tab = "pellam";
    if (canManagePellam()) {
      var st = h.state(s, "pellam");
      if (st) draft = freshDraft(st);
    } else {
      draft = null;
    }
    build();
    paint();
    if (dlg.open) return;
    lastFocus = document.activeElement;
    if (!dlg.showModal) return;
    dlg.showModal();
    var btn = dlg.querySelector(".hp-close");
    if (btn && btn.focus) btn.focus();
  }
  function close() { if (dlg && dlg.open) dlg.close(); }
  function toggle() { if (dlg && dlg.open) close(); else open(); }

  function start() {
    if (window.MutationObserver) {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          if (dlg && (t === dlg || (dlg.contains && dlg.contains(t)))) continue;
          queueWire();
          return;
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
    window.setInterval(wirePage, 900);
    wirePage();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  window.HoldingsPanel = { open: open, close: close, toggle: toggle, available: available, alerts: alerts, canManage: canManagePellam };
})();
