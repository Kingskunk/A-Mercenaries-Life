/*
 * HOLDINGS PANEL (2026-11-30; Resources & Quest/quests/pellam_farm_phase2.md §5): the books of everything the player owns that earns while they are away, opened from the
 * rail's Holdings button (shell.js shows it only once a holding is owned). One tab per holding and a Summary tab. Built in the quest journal's frame (questjournal.css's look).
 *
 * It reads web/mygame/holdings.js: opening the panel first settles every owned holding up to today (safe to repeat), so the numbers are always current. It shows state only:
 * no instructions (the no-UI-prose rule). Coin is collected in person at the holding, never here (the designer's pick).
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
  function available() { return owned(statsNow()).length > 0; }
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
    var h = H(), waiting = 0, total = 0, recent = 0;
    var rows = ids.map(function (id) {
      var st = h.state(s, id) || { held: 0, total: 0, weeks: [] };
      var last4 = (st.weeks || []).slice(-4).reduce(function (a, w) { return a + (Number(w.share) || 0); }, 0);
      waiting += st.held; total += st.total; recent += last4;
      return "<tr><td>" + esc(h.HOLDINGS[id].name) + "</td><td>" + esc(short(last4)) + "</td><td>" + esc(short(st.held)) + "</td><td>" + esc(short(st.total)) + "</td></tr>";
    }).join("");
    return "<table class=\"hp-weeks hp-sum\"><thead><tr><th>Holding</th><th>Last four weeks</th><th>Waiting</th><th>Your share so far</th></tr></thead><tbody>" + rows +
      (ids.length > 1 ? "<tr class=\"hp-total\"><td>All holdings</td><td>" + esc(short(recent)) + "</td><td>" + esc(short(waiting)) + "</td><td>" + esc(short(total)) + "</td></tr>" : "") +
      "</tbody></table>";
  }

  function paint() {
    var s = statsNow(), h = H(), ids = owned(s);
    if (!h || !ids.length) { close(); return; }
    if (tab !== "summary" && ids.indexOf(tab) < 0) tab = ids[0];
    var head = "<div class=\"hp-head\"><h2>Holdings</h2><button type=\"button\" class=\"hp-close\" data-act=\"close\" aria-label=\"Close holdings\">×</button></div>";
    var tabs = "<div class=\"hp-tabs\" role=\"tablist\">" + ids.map(function (id) {
      return "<button type=\"button\" role=\"tab\" data-tab=\"" + esc(id) + "\" aria-selected=\"" + (tab === id) + "\"" + (tab === id ? " class=\"on\"" : "") + ">" + esc(h.HOLDINGS[id].name) + "</button>";
    }).join("") + "<button type=\"button\" role=\"tab\" data-tab=\"summary\" aria-selected=\"" + (tab === "summary") + "\"" + (tab === "summary" ? " class=\"on\"" : "") + ">Summary</button></div>";
    var body = tab === "summary" ? summaryTab(ids, s) : farmTab(tab, s);
    dlg.innerHTML = head + tabs + "<div class=\"hp-body\">" + body + "</div>";
  }

  function open() {
    var s = statsNow(), h = H();
    if (!h) return;
    var ids = owned(s);
    if (!ids.length) return;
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

  window.HoldingsPanel = { open: open, close: close, toggle: toggle, available: available };
})();
