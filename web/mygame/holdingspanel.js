/*
 * HOLDINGS PANEL (2026-11-30; Resources & Quest/quests/pellam_farm_phase2.md §5): the books of everything the player owns that earns while they are away, opened from the
 * rail's Holdings button (shell.js shows it only once a holding is owned). One tab per holding and a Summary tab. Built in the quest journal's frame (questjournal.css's look).
 *
 * It reads web/mygame/holdings.js: opening the panel first settles every owned holding up to today (safe to repeat), so the numbers are always current. It shows state only:
 * no instructions (the no-UI-prose rule). Coin is collected in person at the holding, never here (the designer's pick).
 *
 * 2026-12-08 (MECHANIC_IDEAS.md, "Mount roster"): the panel is the books of everything the player owns and owes, not only what earns. Two more tabs: No. 7 Lantern
 * Lane (mw_holding_owned: the upgrades, the one being made, the storage) and Mounts (where each mount is, what is owed for it, and the days before a stable sells it).
 * The Summary tab adds what is owed. The rail button shows for any of these, and carries a badge (shell.js) counting the mounts a stable will soon keep or sell.
 * Today the Mounts tab has one row, the horse (has_horse / horse_*); the roster adds rows in piece C.
 */
(function () {
  "use strict";
  var dlg = null, lastFocus = null, tab = "";

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function statsNow() { return window.stats || {}; }
  function truthy(v) { return v === true || v === "true"; }
  function H() { return window.Holdings || null; }
  function owned(s) {
    var h = H(), out = [];
    if (!h) return out;
    Object.keys(h.HOLDINGS).forEach(function (id) { if (truthy(s[h.HOLDINGS[id].owned])) out.push(id); });
    return out;
  }
  function num(v) { return Number(v) || 0; }
  function lantern(s) { return truthy(s.mw_holding_owned); }
  function place(id) { var O = window.Overworld, n = O && O.nodes ? O.nodes[String(id)] : null; return n ? n.name : "somewhere on the road"; }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  // One row per mount owned (mount-data.js MountRoster.views: the ridden one first, C3): where it is, what is owed for it now, and when a stable keeps or
  // sells it (alert: that is three days off or less).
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
      // it bolted or wandered off, and the player has not been back to read the ground: the row says what they believe, as the map pin does (horse_where)
      var at0 = s.horse_where || s.horse_lost_at, camp0 = !!s.camp_tile && String(s.camp_tile) === String(at0) && today <= num(s.camp_day) + 10, gone0 = Math.max(0, today - num(s.horse_left_day));
      r.where = (camp0 ? "On your camp's picket line at " : "Tethered at ") + place(at0) + (gone0 ? ", left " + plural(gone0, "day") + " ago" : ", left today");
    } else if (s.horse_state === "sent") {
      // C7: led by a groom to a stable or a home
      var hs = truthy(s.horse_send_home) && O && O.homeAt ? O.homeAt(s, String(s.horse_at)) : null, dl = Math.max(0, num(s.horse_arrive_day) - today);
      r.where = "On the road to " + (hs ? hs.name : place(s.horse_at));
      r.due = "Arrives " + (dl <= 0 ? "tonight" : dl === 1 ? "tomorrow" : "in " + dl + " days");
    } else if (s.horse_state === "stable" && s.horse_stable_why === "home") {
      // C6: at one of the player's homes: never sold, and the Lane's lane boy bills his wage until the mount is taken out
      var h = O && O.homeAt ? O.homeAt(s, String(s.horse_at)) : null;
      r.where = "Stalled in " + (h ? h.name : "your home");
      r.owed = O && O.horseFee ? O.horseFee(s) : 0;
    } else if (s.horse_state === "stable") {
      r.where = "In the " + w.kept + " at " + place(s.horse_at) + (s.horse_stable_why === "kept" ? ", kept for board" : s.horse_stable_why === "boarded" ? ", boarded" : "");
      r.owed = O && O.horseFee ? Math.max(0, O.horseFee(s)) : 0;
      var hl = O && O.horseHoldLeft ? O.horseHoldLeft(s) : 0, bl = O && O.boardLeft ? O.boardLeft(s) : 0;
      // C5: a boarded mount shows the days still paid for until they run out, then the days before the sale like any held mount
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
  // the rail's badge: how many mounts a stable will soon keep or sell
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
  function short(c) {
    c = Math.max(0, Math.floor(Number(c) || 0));
    var g = Math.floor(c / 100), sv = Math.floor((c % 100) / 10), cp = c % 10, t = "";
    if (g) t += g + "g ";
    if (sv) t += sv + "s ";
    if (cp || !t) t += cp + "c";
    return t.trim();
  }
  var NOTE = { harvest: "Harvest", good_harvest: "Heavy harvest", poor_harvest: "Thin harvest", blight: "Blight", murrain: "Poultry sickness", bumper_harvest: "Good year on the Lane",
    sowing: "Sowing", held: "Part held for winter", calf: "Calf sold", shearing: "Shearing", lambs: "Lambs sold", goslings: "Goslings sold", slaughter: "Pigs killed",
    fodder: "Fodder bought", hard_winter: "Hard winter", lost_poultry: "Poultry lost", lost_sheep: "A sheep lost", lost_pig: "A pig lost",
    short: "Short of hands", apples: "Apples sold", honey: "Honey and wax sold", mill: "Mill rent", tax: "Land tax paid", tax_kind: "Tax paid partly in kind", lease: "Grazing lease paid" };

  // What one of the Pellam farm's fields holds on a day (Phase 3: a crop per field, sown in the first week of Aries; the weedy half is weeds until cleared).
  function fieldNow(f, day) {
    var h = H(), C = h.CROPS[f.crop], yd = h.yearDay(day), nextC = f.next && h.CROPS[f.next] ? h.CROPS[f.next].name : "";
    var line;
    if (!C) line = f.readyDay ? "Weeds, being cleared" : (f.id === "weedy" && f.cleared ? "Cleared, waiting for spring" : "Weeds");
    else if (yd >= C.at + 7) line = "Stubble until spring";
    else line = C.name + (C.at === 170 ? ", up in late Virgo" : ", cut in early Scorpio");
    if (nextC) line += " · next spring: " + nextC;
    if (f.size < 1 && C) line += " (thin soil)";
    return line;
  }

  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog");
    dlg.id = "holdingsPanel";
    dlg.setAttribute("aria-label", "Holdings");
    dlg.addEventListener("click", function (ev) {
      var t = ev.target;
      if (t === dlg || (t.getAttribute && t.getAttribute("data-act") === "close")) { close(); return; }
      var b = t.closest ? t.closest("[data-tab]") : null;
      if (b) { tab = b.getAttribute("data-tab"); paint(); }
    });
    dlg.addEventListener("close", function () { if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { } } lastFocus = null; });
    document.body.appendChild(dlg);
  }

  // The animals, in a plain line ("12 hens, a milk cow, 6 sheep").
  function stockLine(st) {
    var K = st.stock || {}, out = [];
    out.push(st.hens + " hens");
    if (K.geese) out.push(K.geese + " geese");
    if (K.cow) out.push("a milk cow");
    if (K.ox) out.push("an ox");
    if (K.sheep) out.push(K.sheep + (K.sheep === 1 ? " ewe" : " ewes"));
    if (K.pigs) out.push(K.pigs + (K.pigs === 1 ? " pig" : " pigs"));
    else if (K.sty) out.push("an empty sty");
    return out.join(", ");
  }

  // Who works the farm, against what it needs ("Needs 3 hands · You have 13: Merel 8, a farmhand 4, a shepherd boy 1 · 10 to spare"). A hand is a measure of work, not a person.
  function workLine(st) {
    var h = H(), L = h.labourCover ? h.labourCover(st) : null, Hh = st.hands || {};
    if (!L) return "";
    var r = function (n) { return Math.round(n * 10) / 10; }, fh = Hh.farmhand || 0;
    var who = ["Merel " + r(L.merel)];
    if (fh) who.push((fh === 1 ? "a farmhand " : fh + " farmhands ") + r(L.farmhand));
    if (Hh.shepherd) who.push("a shepherd boy " + r(L.shepherd));
    var t = "Needs " + r(L.need) + " hands · You have " + r(L.cover) + ": " + who.join(", ");
    if (L.ratio < 1) t += " · short: everything yields " + Math.round(L.ratio * 100) + " percent";
    else if (L.cover - L.need >= 1) t += " · " + r(L.cover - L.need) + " to spare";
    return t;
  }
  // The buildings, plantings and rights ("a barn, an orchard (bearing), three hives, a share in the mill, the grazing lease").
  function buildLine(st, today, s) {
    var out = [];
    if (s && (s.pf_cottage === true || s.pf_cottage === "true")) out.push("your cottage"); else if (s && Number(s.pf_cottage_ready_day) > 0) out.push("your cottage, being built");
    if (st.barn === 1) out.push("a barn"); else if (st.barn > 1) out.push("a barn, being built");
    if (st.orchard && st.orchard.planted) out.push(today - st.orchard.planted >= 300 ? "an orchard (bearing)" : "a young orchard");
    if (st.bees) out.push("three hives");
    if (st.mill) out.push("a share in the mill");
    if (st.lease) out.push("the grazing lease");
    return out.join(", ");
  }

  function farmTab(id, s) {
    var h = H(), def = h.HOLDINGS[id], st = h.state(s, id) || { held: 0, taxPut: 0, total: 0, hens: 0, store: { grain: 0 }, weeks: [] };
    var today = Number(s.campaign_day) || 0;
    var fields = st.fields || [];
    var out = "<div class=\"hp-grid\">" +
      fields.map(function (f) { return "<div><span class=\"hp-label\">" + esc(f.name + (f.leased ? " (leased)" : "")) + "</span>" + esc(fieldNow(f, today)) + "</div>"; }).join("") +
      "<div><span class=\"hp-label\">Stock</span>" + esc(stockLine(st)) + "</div>" +
      "<div><span class=\"hp-label\">Work</span>" + esc(workLine(st)) + "</div>" +
      (buildLine(st, today, s) ? "<div><span class=\"hp-label\">Buildings and rights</span>" + esc(buildLine(st, today, s)) + "</div>" : "") +
      "<div><span class=\"hp-label\">In the store</span>" + esc(Math.floor(st.store && st.store.grain || 0)) + " of " + (st.barn === 1 ? 120 : 40) + " bushels of grain" +
        (st.hay >= 1 ? "<br>" + esc(Math.floor(st.hay)) + " bushels' worth of hay" : "") +
        (st.holdPot > 0 ? "<br>" + esc(h.coinText(st.holdPot)) + " held for the winter market" : "") + "</div>" +
      "<div><span class=\"hp-label\">The harvest</span>" + (st.holdOn ? "Part held for the winter market" : "Sold at harvest") + "</div>" +
      "<div><span class=\"hp-label\">Waiting with Merel</span><b class=\"hp-coin\">" + esc(h.coinText(st.held)) + "</b></div>" +
      "<div><span class=\"hp-label\">Put by for the land tax</span>" + esc(h.coinText(st.taxPut)) + (st.lastTax ? "<br>Last year's due: " + esc(h.coinText(st.lastTax)) : "") + "</div>" +
      "<div><span class=\"hp-label\">Your share so far</span>" + esc(h.coinText(st.total)) + "</div>" +
      "</div>";
    out += "<p class=\"hp-sub\">The last twelve weeks</p>";
    if (!st.weeks || !st.weeks.length) {
      out += "<p class=\"hp-empty\">No full week has passed yet.</p>";
    } else {
      out += "<table class=\"hp-weeks\"><thead><tr><th>When</th><th>Eggs</th><th>Sold</th><th>Costs</th><th>Your half</th><th>Notes</th></tr></thead><tbody>";
      st.weeks.slice().reverse().forEach(function (w) {
        var ago = Math.max(0, Math.round((today - (w.d + 7)) / 7));
        var when = ago === 0 ? "This week" : (ago === 1 ? "A week ago" : ago + " weeks ago");
        var notes = (w.notes || []).map(function (n) { return NOTE[n] || ""; }).filter(Boolean).join(", ");
        out += "<tr" + (notes ? " class=\"hp-noted\"" : "") + "><td>" + esc(when) + "</td><td>" + esc(w.eggs) + "</td><td>" + esc(short(w.sold)) + "</td><td>" + esc(short(w.cost)) +
          "</td><td>" + esc(short(w.share)) + "</td><td class=\"hp-note\">" + esc(notes) + "</td></tr>";
      });
      out += "</tbody></table>";
    }
    return out;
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

  function paint() {
    var s = statsNow(), h = H(), ids = owned(s), more = extras(s), all = ids.concat(more);
    if (!h || !all.length) { close(); return; }
    if (tab !== "summary" && all.indexOf(tab) < 0) tab = all[0];
    var TITLE = { lantern: "No. 7 Lantern Lane", mounts: "Mounts" };
    var head = "<div class=\"hp-head\"><h2>Holdings</h2><button type=\"button\" class=\"hp-close\" data-act=\"close\" aria-label=\"Close holdings\">×</button></div>";
    var tabs = "<div class=\"hp-tabs\" role=\"tablist\">" + ids.map(function (id) {
      return "<button type=\"button\" role=\"tab\" data-tab=\"" + esc(id) + "\" aria-selected=\"" + (tab === id) + "\"" + (tab === id ? " class=\"on\"" : "") + ">" + esc(h.HOLDINGS[id].name) + "</button>";
    }).join("") + more.map(function (id) {
      return "<button type=\"button\" role=\"tab\" data-tab=\"" + id + "\" aria-selected=\"" + (tab === id) + "\"" + (tab === id ? " class=\"on\"" : "") + ">" + TITLE[id] + "</button>";
    }).join("") + "<button type=\"button\" role=\"tab\" data-tab=\"summary\" aria-selected=\"" + (tab === "summary") + "\"" + (tab === "summary" ? " class=\"on\"" : "") + ">Summary</button></div>";
    var body = tab === "summary" ? summaryTab(ids, s) : tab === "lantern" ? lanternTab(s) : tab === "mounts" ? mountsTab(s) : farmTab(tab, s);
    dlg.innerHTML = head + tabs + "<div class=\"hp-body\">" + body + "</div>";
  }

  function open() {
    var s = statsNow(), h = H();
    if (!h) return;
    var ids = owned(s);
    if (!ids.length && !extras(s).length) return;
    ids.forEach(function (id) { h.settle(s, id); });   // bring every holding up to today first (safe to repeat)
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

  window.HoldingsPanel = { open: open, close: close, toggle: toggle, available: available, alerts: alerts };
})();
