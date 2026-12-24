/*
 * SPELLBOOK PANEL (2026-11-04) -- the player's spells as an open book, opened from the rail or the B key.
 *
 * WHAT IT READS: nothing of its own. The spells come from window.SPELL_SLOTS (spell-data.js, whose leveled half is generated from
 * tools/spell_book.json) read against window.stats, exactly as the sidebar's Spellbook section does, plus the spells an Eldritch
 * Invocation grants at will. A spell appears the moment it is in a slot, whatever put it there -- a class pick, a racial grant, or a
 * worn item -- so an item that teaches a spell needs no wiring here, and a character with no magic never sees the button.
 *
 * WHAT IT WRITES: nothing of its own. Cast is handed to the dossier's one-shot labels through window.OpenDossierAt, the same route the sidebar's Cast
 * button takes; carrying, copying and learning run a one-shot label through window.GameQuietRun. So every rule stays in ChoiceScript.
 *
 * STATE: which level tab is showing and which spell is being read, in module scope. They are deliberately NOT in the save: a book
 * left open at Cantrips is not a fact about the character. The panel is rebuilt from the live stats every time it opens.
 *
 * LEARNING (2026-12-24): a class or a level gives PICKS (cantrip_picks_left, spell_picks_left: spell_picks_refresh in character_progression.txt), and this book is
 * the only place they are spent, at any time outside a fight. What is on offer is SPELL_OFFERS (spell-data.js, generated) less what is known: see offers. Each
 * Learn runs codex_learn_now (choicescript_stats.txt), which checks the pick again before it writes. ChoiceScript sets spell_book_open when picks are given, and
 * the book opens by itself once for it (answerCall). The rail button counts the picks waiting. A warlock's Eldritch Invocations are picks of a third kind
 * (invocation_picks_left), on a page of their own: WARLOCK_INVOCATIONS (spell-data.js, generated), read as entries whose level is PACT.
 *
 * PREPARATION is not built. When it is, the left page keeps the known list and the right page becomes the prepared set; the rule
 * layer belongs in ChoiceScript (a prepared_<id> flag family beside held_ and known_), not here. See tools/spell_book.json.
 */
(function () {
  "use strict";

  var SB = window.SpellBook = window.SpellBook || {};
  // The level tabs: cantrips plus every spell level the game actually has entries for, and never fewer than four, so the row keeps a
  // stable shape today and grows by itself the day 2nd-level spells (or a level-20 wizard's 9th) are added. Nothing here needs editing
  // for that; spell-data.js carrying one entry at the new level is enough.
  function tabLevels() {
    var top = 4;
    (window.SPELL_DATA || []).forEach(function (sp) { if (sp.level > top) top = sp.level; });
    var out = [];
    for (var i = 0; i <= top; i++) out.push(i);
    if (String(statsNow().character_class || "") === "warlock") out.push(PACT);
    return out;
  }
  // ELDRITCH INVOCATIONS stand in the book beside the spells, as entries whose level is PACT, so they get a tab and nothing takes them for a spell level.
  var PACT = "pact", gifts = null;
  function giftMeta(id) {
    if (!gifts) {
      gifts = {};
      (window.WARLOCK_INVOCATIONS || []).forEach(function (v) {
        gifts[v.id] = { id: v.id, name: v.name, level: PACT, text: v.text, needs: v.needs || "", needsName: v.needsName || "" };
      });
    }
    return gifts[id] || null;
  }
  function metaOf(id) { return giftMeta(id) || (window.spellById && window.spellById(id)); }
  function heldGifts() {
    var s = statsNow(), out = [], i, id;
    for (i = 1; i <= 5; i++) { id = String(s["warlock_invocation_" + i] || "none"); if (id !== "none") out.push(id); }
    return out;
  }
  // The three kinds of pick, and how many of each an offer holds.
  function kindOf(id) { var l = metaOf(id).level; return l === PACT ? "invocations" : l === 0 ? "cantrips" : "leveled"; }
  function kindOfTab(t) { return t === PACT ? "invocations" : t === 0 ? "cantrips" : "leveled"; }
  function totalOf(o) { return o.cantrips + o.leveled + o.invocations; }
  var dlg = null, tab = 0, picked = null;
  // THE SPREAD IS ALWAYS TWO PAGES (the user, 2026-11-04: they do not play on a phone). There was a one-page-at-a-time mode for narrow
  // screens, with a back arrow and state tracking which leaf was showing; it is gone, and the book is simply the spread.
  // The right page has two jobs for a preparing class: the entry it is reading, and the set carried today. mode says which, and it
  // resets to the reading each time the book is opened. pending is true while a one-shot is in flight, so a double click cannot
  // run two of them; toast is the one-line answer ChoiceScript sent back.
  var mode = "read", pending = false, toast = "", toastSide = "right";

  // THE FILTERS on the left page: what a spell is for (its kinds in spell-data.js), and what casting it costs. Choices in the same row widen the list, the two rows
  // narrow each other. They show only on a page long enough to need them, and are cleared each time the book is opened.
  var FILTER_ROWS = [
    [["damage", "Damage"], ["control", "Control"], ["defence", "Defence"], ["healing", "Healing"], ["utility", "Utility"]],
    [["concentration", "Concentration"], ["reaction", "Reaction"], ["bonus", "Bonus action"]]
  ];
  var FILTER_FROM = 6, filters = {};
  function hasTrait(sp, key) {
    var m = sp.meta;
    if (key === "concentration") return !!(window.SPELL_CONCENTRATION || {})[m.id] || /^Concentration/.test(m.duration || "");
    if (key === "reaction") return /^Reaction/.test(m.time || "");
    if (key === "bonus") return /^Bonus action/.test(m.time || "");
    return (m.kinds || []).indexOf(key) >= 0;
  }
  function passesRow(sp, row) {
    var on = row.filter(function (f) { return filters[f[0]]; });
    return !on.length || on.some(function (f) { return hasTrait(sp, f[0]); });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function truthy(v) { return v === true || v === "true"; }
  function statsNow() { return window.stats || {}; }

  // Spells an Eldritch Invocation lets the warlock cast at will. They sit in no slot, so they are read off the inv_ flags
  // character_progression.txt sets. Kept in step with the same list in index.html's sidebar section.
  var INVOCATION_SPELLS = [
    { flag: "inv_armor_of_shadows", id: "mage_armor", desc: "Armor of Shadows: you can cast Mage Armor on yourself at will, without a spell slot. While you wear no armor, your base Armor Class is 13 + your Dexterity modifier." },
    { flag: "inv_fiendish_vigor", id: "false_life", desc: "Fiendish Vigor: you can cast False Life on yourself at will, without a spell slot." },
    { flag: "inv_mask_of_many_faces", id: "disguise_self", desc: "Mask of Many Faces: you can cast Disguise Self at will, without a spell slot." },
    { flag: "inv_otherworldly_leap", id: "jump", desc: "Otherworldly Leap: you can cast Jump on yourself without expending a spell slot." },
    // Fiend Spells (the Fiend warlock, level 3): granted by the patron, not chosen, so they sit in no slot either.
    { flag: "feature_fiend_spells", id: "burning_hands", desc: "Fiend Spells: your patron grants you Burning Hands. It is always known and takes no place among your chosen spells." },
    { flag: "feature_fiend_spells", id: "scorching_ray", desc: "Fiend Spells: your patron grants you Scorching Ray. It is always known and takes no place among your chosen spells." },
    { flag: "feature_fiend_spells", id: "command", desc: "Fiend Spells: your patron grants you Command. It is always known and takes no place among your chosen spells." },
    // Capture Soul (2026-12-15): innate, taken from the standing stones in the Deep Ashstone Barrow; in no slot.
    { flag: "knows_capture_soul", id: "capture_soul", desc: "Capture Soul: you took this whole from the standing stones in the Deep Ashstone Barrow. It needs no slot, no words and nothing in your hands.", origin: "Innate, from the standing stones in the Deep Ashstone Barrow." },
    // Animal Speaker (the Wild Heart barbarian, level 3): a ritual, granted, in no slot.
    { flag: "feature_animal_speaker", id: "speak_with_animals", desc: "Animal Speaker: you can cast Speak with Animals as a ritual, with no spell slot." },
    // Gloom Stalker Spells (the Gloom Stalker ranger, level 3): always prepared, in no slot, but cast with a ranger spell slot (origin overrides the pact line).
    { flag: "feature_dread_ambusher", id: "disguise_self", desc: "Gloom Stalker Spells: Disguise Self is always prepared and takes no place among your chosen spells.", origin: "Granted by the Gloom Stalker's path. It is always prepared." },
    // Fey-Touched and Shadow-Touched (the feats, 2026-12-09): Misty Step or Invisibility, and the spell chosen with the feat (idStat names the stat holding its id).
    { flag: "feat_fey_touched", id: "misty_step", desc: "Fey-Touched: you know Misty Step, and the feat gave you a slot to cast it with.", origin: "Granted by the Fey-Touched feat." },
    { flag: "feat_fey_touched", idStat: "feat_fey_spell", desc: "Fey-Touched: you know this spell, and the feat gave you a slot to cast it with.", origin: "Granted by the Fey-Touched feat." },
    { flag: "feat_shadow_touched", id: "invisibility", desc: "Shadow-Touched: you know Invisibility, and the feat gave you a slot to cast it with.", origin: "Granted by the Shadow-Touched feat." },
    { flag: "feat_shadow_touched", idStat: "feat_shadow_spell", desc: "Shadow-Touched: you know this spell, and the feat gave you a slot to cast it with.", origin: "Granted by the Shadow-Touched feat." }
  ];

  // Spells that can be cast outside a fight, and the dossier label that does it (choicescript_stats.txt).
  var CASTABLE_OUT_OF_COMBAT = { mage_armor: "codex_cast_now_mage_armor", false_life: "codex_cast_now_false_life", guidance: "codex_cast_now_guidance",
    // Cast-ahead boons and lasting spells (2026-11-29): Thaumaturgy waits for the next Intimidation or Performance check; Detect Magic and Speak with Animals run ten minutes.
    thaumaturgy: "codex_cast_now_thaumaturgy", detect_magic: "codex_cast_now_detect_magic", speak_with_animals: "codex_cast_now_speak_with_animals" };

  function known() {
    var s = statsNow(), slots = window.SPELL_SLOTS || [], out = [], seen = {}, i;
    for (i = 0; i < slots.length; i++) {
      var id = String(s[slots[i]] || "");
      if (!id || id === "none" || seen[id]) continue;
      var meta = window.spellById && window.spellById(id);
      if (!meta) continue;                                  // no spell-data entry: not ours to show
      seen[id] = true;
      // Where it came from. An ITEM's spell is not the character's own working -- it is a slip clipped into the book, and the
      // panel marks it so, because it goes away with the item. (The Officer's Signet Ring's Guidance is the first of these.)
      out.push({ id: id, meta: meta, desc: String(s[slots[i] + "_desc"] || "").trim(),
        source: slots[i] === "item_cantrip" ? "item" : "own", prepared: truthy(s["prepared_" + id]) });
    }
    INVOCATION_SPELLS.forEach(function (g) {
      var gid = g.idStat ? String(s[g.idStat] || "") : g.id;
      if (!gid || !truthy(s[g.flag]) || seen[gid]) return;
      var meta = window.spellById && window.spellById(gid);
      if (!meta) return;
      seen[gid] = true;
      out.push({ id: gid, meta: meta, desc: g.desc, source: "pact", origin: g.origin });
    });
    heldGifts().forEach(function (id) { if (giftMeta(id)) out.push({ id: id, meta: giftMeta(id), desc: "", source: "gift" }); });
    return out;
  }

  // WHAT CAN BE LEARNED NOW, or null: { spells, cantrips, leveled, invocations }. The spells are this class's own, in reach and not yet known; the other three are how many of
  // each kind may still be chosen. Display only: learn_now checks the pick, the list and the level again.
  function offers() {
    var s = statsNow(), cls = String(s.character_class || ""), top = Number(s.spell_pick_level) || 1, race = String(s.race || ""), have = {}, out = [];
    var cantrips = Number(s.cantrip_picks_left) || 0, leveled = Math.min(Number(s.spell_picks_left) || 0, bookRoom());
    var pact = cls === "warlock" ? Number(s.invocation_picks_left) || 0 : 0, mine = heldGifts(), pactOut = [];
    if ((cantrips < 1 && leveled < 1 && pact < 1) || truthy(s.combat_engaged)) return null;
    [cls + "_cantrip", cls + "_cantrip_2", cls + "_cantrip_3", cls + "_cantrip_4", "race_cantrip", "race_cantrip_2"].forEach(function (k) { have[String(s[k] || "")] = true; });
    (window.SPELL_DATA || []).forEach(function (meta) {
      var o = (window.SPELL_OFFERS || {})[meta.id];
      if (!o || o.lists.indexOf(cls) < 0 || (o.not && o.not.indexOf(race) >= 0)) return;
      if (o.level === 0 ? cantrips < 1 || have[meta.id] : leveled < 1 || o.level > top || truthy(s["held_" + meta.id])) return;
      out.push({ id: meta.id, meta: meta, desc: "", source: "learn", pitch: o.pitch + (o.hint && truthy(s.show_stat_hints) ? " [" + o.hint + "]" : "") });
    });
    var small = out.filter(function (sp) { return sp.meta.level === 0; }).length, big = out.length - small;
    // An invocation that builds on a cantrip or spell is listed with what it lacks (needs), so it can be ticked together with it.
    if (pact > 0) (window.WARLOCK_INVOCATIONS || []).forEach(function (v) {
      if (mine.indexOf(v.id) >= 0 || v.level > (Number(s.character_level) || 1)) return;
      var from = (window.SPELL_OFFERS || {})[v.needs] || {};
      var ready = !v.needs || have[v.needs] || truthy(s["held_" + v.needs]) || (from.not || []).indexOf(race) >= 0;
      pactOut.push({ id: v.id, meta: giftMeta(v.id), desc: "", source: "learn", needs: ready ? "" : v.needs });
    });
    out = out.concat(pactOut);
    if (!out.length) return null;
    out.sort(function (a, b) { return a.meta.name < b.meta.name ? -1 : 1; });
    return { spells: out, cantrips: Math.max(0, Math.min(cantrips, small)), leveled: Math.max(0, Math.min(leveled, big)), invocations: Math.min(pact, pactOut.length) };
  }
  // "2 cantrips, 1 spell and 1 invocation"
  function countWords(small, big, pact) {
    var parts = [[small, "cantrip"], [big, "spell"], [pact, "invocation"]].filter(function (p) { return p[0]; }).map(function (p) { return p[0] + " " + p[1] + (p[0] === 1 ? "" : "s"); });
    return parts.length > 2 ? parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1] : parts.join(" and ");
  }
  // What an offered invocation still lacks: nothing, once the cantrip or spell it builds on is known or ticked beside it.
  function lacks(sp) { return sp.needs && chosen.indexOf(sp.needs) < 0 ? sp.meta.needsName : ""; }
  function dropBarred(o) {
    chosen = chosen.filter(function (id) { return o.spells.some(function (sp) { return sp.id === id && !lacks(sp); }); });
  }

  // The button and the B key are offered only to a character who has some magic, so a fighter never meets an empty book.
  SB.available = function () { return known().length > 0 || !!offers(); };
  // How many picks can be spent now, for the rail button's badge.
  SB.waiting = function () { var o = offers(); return o ? totalOf(o) : 0; };

  function art(id, cls) {
    var uri = window.SPELL_ICONS && window.SPELL_ICONS[id];
    if (uri) return "<img class=\"" + cls + "\" src=\"" + uri + "\" alt=\"\">";
    var meta = metaOf(id);
    var nm = (meta ? meta.name : id).replace(/[^A-Za-z ]/g, "");
    var ini = nm.split(/\s+/).filter(function (w) { return !/^(of|the)$/i.test(w); }).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
    return "<span class=\"sb-ini\" aria-hidden=\"true\">" + esc(ini || "?") + "</span>";
  }
  function levelWord(lvl) { return lvl === PACT ? "Invocations" : lvl === 0 ? "Cantrips" : "Level " + lvl; }

  // A spell the fight knows gets its range from the fight: tools/spell_book.json owns reach, gen_spells.js writes it to
  // window.SPELL_REACH, and this turns that class into the range tiers the combat log already calls them. Only a spell with no
  // combat reach (Self, Touch, an out-of-fight working) falls back to its own `range` in spell-data.js, so the book and the
  // battlefield can never disagree about how far a spell throws.
  var REACH_WORD = { touch: "Engaged only", short: "Close range", medium: "Mid-range", long: "Long range" };
  function rangeOf(meta) {
    var cls = (window.SPELL_REACH || {})[meta.id];
    return (cls && REACH_WORD[cls]) || meta.range || "";
  }

  // A class that prepares chooses a set each morning; every other class simply knows its spells, and the book never shows a box for them.
  // Cantrips are never carried: they are always ready, so they stay off the carried page entirely.
  function prepares() { return truthy(statsNow().class_prepares); }
  function carryMax() { return Number(statsNow().prepared_max) || 0; }
  function carriable(sp) { return sp.meta.level > 0 && sp.source === "own"; }

  // Ask ChoiceScript to carry a spell or put it back. Every rule lives in prepare_set; this only asks, and re-reads the answer.
  // quietRun runs the one-shot without turning the page behind the open book (the same route Craft, Use and the trade panel take).
  function setCarried(id, on) {
    if (pending || !prepares()) return;
    if (!window.GameQuietRun) { toast = "Preparation needs the game page open."; render(); return; }
    var s = statsNow();
    s.prepare_target_id = id;
    s.prepare_target_on = !!on;
    pending = true; toast = ""; toastSide = "right"; render();
    window.GameQuietRun("codex_prepare_now", function () {
      var st = statsNow();
      toast = String(st.spell_cast_toast || "");
      st.spell_cast_toast = "";
      pending = false;
      render();
    });
  }

  // THE LOOSE LEAVES: scrolls in the pack whose spell could be written into this character's book. An item is owned when has_<id> is
  // true (spare_<id> counts the rest), which is the game's own convention, so this needs nothing from inventory.js.
  // Everything here is DISPLAY: copy_spell re-checks the class list, the room in the book and the training banked before writing.
  function looseLeaves() {
    var s = statsNow(), scrolls = window.SPELL_SCROLLS || {}, lists = window.SPELL_LISTS || {}, levels = window.SPELL_LEVELS || {};
    if (!truthy(s.class_copies)) return [];
    var cls = String(s.character_class || ""), budget = Number(s.training_budget_left) || 0, out = [];
    Object.keys(scrolls).forEach(function (id) {
      if (!truthy(s["has_" + scrolls[id]])) return;                       // not carrying that scroll
      if ((lists[id] || []).indexOf(cls) < 0) return;                     // not a working this class can learn
      var meta = window.spellById && window.spellById(id);
      if (!meta) return;
      var cost = (levels[id] || 1) * (window.COPY_COST_PER_LEVEL || 10);
      var why = "";
      if (truthy(s["held_" + id])) why = "Already in your book";
      else if ((Number(s.book_room_left) || 0) < 1 && bookFull()) why = "Your book is full";
      else if (budget < cost) why = "Needs " + cost + " training, you have " + budget;
      out.push({ id: id, meta: meta, cost: cost, why: why });
    });
    return out;
  }
  // The book is full when every slot of this class holds something. book_room_left is only refreshed by the copying check, so the
  // panel works it out from the slots it can already see rather than trusting a stale number.
  function bookFull() { return bookRoom() < 1; }
  function bookRoom() {
    var s = statsNow(), cls = String(s.character_class || ""), free = 0;
    (window.BOOK_SLOTS || []).forEach(function (f) {
      if (f.indexOf(cls + "_spell") !== 0) return;
      var v = String(s[f] || "");
      if (!v || v === "none") free++;
    });
    return free;
  }

  function copyLeaf(id) {
    if (pending) return;
    if (!window.GameQuietRun) { toast = "Copying needs the game page open."; toastSide = "left"; render(); return; }
    statsNow().copy_target_id = id;
    pending = true; toast = ""; toastSide = "left"; render();
    window.GameQuietRun("codex_copy_now", function () {
      var st = statsNow();
      toast = String(st.spell_cast_toast || "");
      st.spell_cast_toast = "";
      pending = false;
      render();
    });
  }

  function canOpenDossier() {
    var s = statsNow();
    if (s.scene && s.scene.secondaryMode === "stats") return false;
    return !truthy(s.combat_engaged) && typeof window.Scene === "function" && typeof window.clearScreen === "function" && !!window.nav;
  }

  /* ------------------------------------------------------------------ drawing */

  function render() {
    if (!dlg) return;
    // While what was chosen is being written in, the page stays as it was when Learn was pressed.
    var s = statsNow(), learn = writing || offers(), learning = !!learn && mode === "learn", all = learning ? learn.spells : known();
    if (learning) dropBarred(learn);
    // More than one pick: a checkbox beside each row, and one Learn button at the foot. Cantrips, spells and invocations are counted apart.
    var many = learning && totalOf(learn) > 1;
    var byLevel = {}, i;
    tabLevels().forEach(function (l) { byLevel[l] = all.filter(function (sp) { return sp.meta.level === l; }); });
    // A tab that has nothing is dimmed, never hidden: the row keeps one shape, so it does not reflow as spells are learned.
    if (!byLevel[tab] || !byLevel[tab].length) {
      var lv = tabLevels();
      // Learning opens on the cantrips if any are owed, else on the strongest spells in reach; reading, on the first page with anything on it.
      if (learning) lv = [0].concat(lv.filter(function (l) { return l > 0; }).reverse(), [PACT]);
      for (i = 0; i < lv.length; i++) if ((byLevel[lv[i]] || []).length) { tab = lv[i]; break; }
    }
    var kind = kindOfTab(tab), room = many ? learn[kind] : 1, taken = many ? chosenOf(kind).length : 0;
    var page = byLevel[tab] || [], filterable = page.length >= FILTER_FROM && tab !== PACT;
    var shown = !filterable ? page : page.filter(function (sp) { return FILTER_ROWS.every(function (row) { return passesRow(sp, row); }); });
    // A filter that would leave nothing, given the other row, is dimmed; one already on can always be taken off.
    var filterHtml = !filterable ? "" : "<div class=\"sb-filters\">" + FILTER_ROWS.map(function (row, r) {
      var others = page.filter(function (sp) { return passesRow(sp, FILTER_ROWS[1 - r]); });
      return "<div class=\"sb-filterrow\">" + row.map(function (f) {
        var on = !!filters[f[0]], any = others.some(function (sp) { return hasTrait(sp, f[0]); });
        return "<button type=\"button\" class=\"sb-filter\" data-filter=\"" + f[0] + "\" aria-pressed=\"" + on + "\"" + (on || any ? "" : " disabled") + ">" + f[1] + "</button>";
      }).join("") + "</div>";
    }).join("") + "</div>";
    if (picked && shown.every(function (sp) { return sp.id !== picked; })) picked = null;
    if (!picked && shown.length) picked = shown[0].id;
    var pick = null;
    for (i = 0; i < shown.length; i++) if (shown[i].id === picked) pick = shown[i];

    var orbs = window.SPELL_TAB_ORBS || {};
    var tabs = tabLevels().map(function (l) {
      var orb = orbs[l] ? "<img src=\"" + orbs[l] + "\" alt=\"\">" : "<span class=\"sb-tabword\">" + (l === 0 ? "C" : l) + "</span>";
      return "<button type=\"button\" class=\"sb-tab" + (byLevel[l].length ? "" : " sb-tabEmpty") + (many && byLevel[l].some(function (sp) { return chosen.indexOf(sp.id) >= 0; }) ? " sb-tabPicked" : "") + "\" data-tab=\"" + l + "\"" +
             " aria-pressed=\"" + (l === tab) + "\" title=\"" + esc(levelWord(l)) + "\" aria-label=\"" + esc(levelWord(l)) + "\">" +
             (l === 0 ? "<span class=\"sb-tabword\">Cant</span>" : l === PACT ? "<span class=\"sb-tabword\">Pact</span>" : orb) + "</button>";
    }).join("");

    var rows = shown.map(function (sp) {
      var drag = (prepares() && carriable(sp)) ? " draggable=\"true\" data-drag=\"" + esc(sp.id) + "\"" : "";
      var carryCls = (prepares() && carriable(sp)) ? (sp.prepared ? " sb-carried" : " sb-inbook") : "";
      // Several picks: a checkbox beside each row. The row itself still only opens the entry.
      var isIn = many && chosen.indexOf(sp.id) >= 0;
      var tick = !many ? "" : "<button type=\"button\" class=\"sb-tick\" role=\"checkbox\" data-choose=\"" + esc(sp.id) + "\" aria-checked=\"" + isIn + "\" aria-label=\"" + esc(sp.meta.name) + "\"" +
                 (pending || (!isIn && (taken >= room || lacks(sp))) ? " disabled" : "") + "></button>";
      return (many ? "<div class=\"sb-pickrow" + (isIn ? " sb-chosen" : "") + "\">" + tick : "") + "<button type=\"button\" class=\"sb-row" + (sp.source === "item" ? " sb-clipped" : "") + carryCls + "\" data-spell=\"" + esc(sp.id) + "\"" + drag + " aria-pressed=\"" + (sp.id === picked) + "\">" +
             art(sp.id, "sb-rowart") +
             "<span class=\"sb-name\">" + esc(sp.meta.name) + "</span>" +
             "<span class=\"sb-leader\" aria-hidden=\"true\"></span>" +
             (sp.meta.schools ? "<span class=\"sb-school\">" + esc(sp.meta.schools) + "</span>" : "") +
             "</button>" + (many ? "</div>" : "");
    }).join("");
    // The loose leaves sit under the written spells, on the left page: slips you carry, which you could write in.
    var leaves = learning ? [] : looseLeaves();
    var leafHtml = "";
    if (leaves.length) {
      leafHtml = "<div class=\"sb-leaves\"><h4 class=\"sb-leafhead\">Loose leaves</h4>" +
        leaves.map(function (lf) {
          return "<div class=\"sb-leaf" + (lf.why ? " barred" : "") + "\">" +
                   art(lf.id, "sb-leafart") +
                   "<span class=\"sb-leafname\">" + esc(lf.meta.name) + "</span>" +
                   (lf.why
                     ? "<span class=\"sb-leafwhy\">" + esc(lf.why) + "</span>"
                     : "<button type=\"button\" class=\"sb-leafbtn\" data-copy=\"" + esc(lf.id) + "\"" + (pending ? " disabled" : "") +
                       ">Copy in \u00b7 " + lf.cost + "</button>") +
                 "</div>";
        }).join("") + "</div>";
    }

    // The heading and the filters stand above the sheet, so they stay put while the list scrolls.
    var leftHead = "<div class=\"sb-pagehead\"><h3 class=\"sb-pagetitle\">" + esc(levelWord(tab)) + "</h3>" + filterHtml + "</div>";
    var left = (all.length === 0 ? "<div class=\"sb-empty\">This book is empty. You know no workings yet.</div>"
                : shown.length ? "<div class=\"sb-list\">" + rows + "</div>"
                : page.length ? "<div class=\"sb-empty\">Nothing of that kind on this page.</div>"
                : tab === PACT ? "<div class=\"sb-empty\">Your pact has taught you nothing yet.</div>"
                : "<div class=\"sb-empty\">Nothing written at " + esc(levelWord(tab).toLowerCase()) + " yet.</div>") + leafHtml;

    // THE CARRIED PAGE: one box per spell that may be carried today, which is what prepared_max means, so the limit is seen rather than
    // explained. A spell is dragged from the facing page into a box, or clicked; a carried one is clicked to put it back.
    var right;
    if (mode === "carry" && prepares()) {
      var max = carryMax(), held = all.filter(carriable), carried = held.filter(function (sp) { return sp.prepared; });
      var boxes = "", bi;
      for (bi = 0; bi < max; bi++) {
        var inBox = carried[bi];
        boxes += inBox
          ? "<button type=\"button\" class=\"sb-box full\" data-uncarry=\"" + esc(inBox.id) + "\"" + (pending ? " disabled" : "") +
              " title=\"Put " + esc(inBox.meta.name) + " back in the book\">" + art(inBox.id, "sb-boxart") +
              "<span class=\"sb-boxname\">" + esc(inBox.meta.name) + "</span></button>"
          : "<div class=\"sb-box empty\" data-drop=\"1\"><span class=\"sb-boxhint\">empty</span></div>";
      }
      if (!max) boxes = "<div class=\"sb-empty\">You can carry nothing today.</div>";
      var spare = held.filter(function (sp) { return !sp.prepared; });
      right = "<h3 class=\"sb-pagetitle\">Carried today</h3>" +
              "<div class=\"sb-carrycount\">" + carried.length + " of " + max + "</div>" +
              "<div class=\"sb-boxes\">" + boxes + "</div>" +
              (spare.length
                ? "<div class=\"sb-carryhint\">Still in the book: " +
                    spare.map(function (sp) {
                      return "<button type=\"button\" class=\"sb-spare\" data-carry=\"" + esc(sp.id) + "\"" + (pending ? " disabled" : "") +
                             ">" + esc(sp.meta.name) + "</button>";
                    }).join(" ") + "</div>"
                : "<div class=\"sb-carryhint\">Everything in your book is with you.</div>");
    } else if (!pick) {
      right = "<div class=\"sb-empty\">Choose a working from the facing page to read it.</div>";
    } else {
      // Many of the game's _desc fields already open with the spell's own name, so repeating it as a heading would read twice.
      // Many of the game's _desc fields open with the spell's own name, which the heading already says. Some are only the name plus
      // a parenthetical tag ("Disguise Self (Innate Hag Illusion)"); stripping the name leaves bare brackets, so unwrap those too.
      var body = pick.desc || pick.meta.name;
      if (body.indexOf(pick.meta.name) === 0) body = body.slice(pick.meta.name.length).replace(/^[\s.—:-]+/, "");
      if (/^\([^()]*\)$/.test(body)) body = body.slice(1, -1);
      // "Thaumaturgy -- small, innate parlor tricks..." loses its capital when the name comes off, so the sentence gets one back.
      if (body) body = body.charAt(0).toUpperCase() + body.slice(1);
      var castLabel = CASTABLE_OUT_OF_COMBAT[pick.id], castBtn = "";
      if (many) {
        castBtn = "";                                       // the ticks and the one Learn button at the foot do it
      } else if (learning) {
        castBtn = "<div class=\"sb-learnrow\"><button type=\"button\" class=\"sb-cast\" data-learn=\"" + esc(pick.id) + "\"" + (pending || lacks(pick) ? " disabled" : "") + ">Learn " + esc(pick.meta.name) + "</button></div>";
      } else if (castLabel) {
        var can = canOpenDossier();
        castBtn = "<div class=\"sb-learnrow\"><button type=\"button\" class=\"sb-cast\" data-cast=\"" + esc(castLabel) + "\"" + (can ? "" : " disabled") + ">" +
                  (can ? "Cast…" : (truthy(s.combat_engaged) ? "Not from here, in a fight" : "Close the dossier to cast")) + "</button></div>";
      }
      // The reference block. Each line is dropped when the entry has nothing for it, so a spell that has not been written up yet
      // reads as a shorter entry rather than a row of blanks.
      var facts = [["Casting", pick.meta.time], ["Range", rangeOf(pick.meta)], ["Components", pick.meta.components], ["Duration", pick.meta.duration]];
      var block = facts.filter(function (f) { return f[1]; }).map(function (f) {
        return "<div class=\"sb-fact\"><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
      }).join("");
      // The written entry is preferred over the one-line _desc stat: it is the one that fills a page.
      var prose = pick.meta.text || body || pick.meta.name;
      // A damage cantrip's dice grow with character level (cantrip_scale in tools/spell_book.json): the entry names the level-1 dice, so
      // the page shows the dice for the reader's level in their place.
      var pf = (window.SPELL_FACTS || {})[pick.id], pc = pf && pf.combat;
      if (pc && pc.damage_dice && pc.cantrip_scale) {
        var plvl = Number(s.character_level) || 1, pdice = pc.damage_dice;
        Object.keys(pc.cantrip_scale).map(Number).sort(function (a, b) { return a - b; }).forEach(function (t) {
          if (plvl >= t && pc.cantrip_scale[t].damage_dice) pdice = pc.cantrip_scale[t].damage_dice;
        });
        if (pdice !== pc.damage_dice) prose = prose.replace(pc.damage_dice, pdice);
      }
      // A spell that is not the character's own says so, under the entry: it is the item's, and it leaves with the item.
      var origin = learning && lacks(pick) ? "<div class=\"sb-origin\">Needs " + esc(lacks(pick)) + ".</div>"
                 : pick.source === "item" ? "<div class=\"sb-origin sb-clipped\">Clipped in, not written: this working is the item's, and goes with it.</div>"
                 : pick.source === "pact" ? "<div class=\"sb-origin\">" + esc(pick.origin || "Granted by your pact. It costs you no spell slot.") + "</div>" : "";
      right = "<div class=\"sb-read" + (pick.source === "item" ? " sb-readClipped" : "") + "\">" + ((window.SPELL_ICONS || {})[pick.id] ? art(pick.id, "sb-art") : "") +
                "<h3>" + esc(pick.meta.name) + "</h3>" +
                "<div class=\"sb-meta\">" + esc(pick.meta.level === PACT ? "Eldritch Invocation" : levelWord(pick.meta.level)) + (pick.meta.schools ? " · " + esc(pick.meta.schools) : "") + "</div>" +
                (pick.pitch ? "<div class=\"sb-pitch\">" + esc(pick.pitch) + "</div>" : "") +
                (block ? "<dl class=\"sb-facts\">" + block + "</dl>" : "") +
                "<div class=\"sb-body\">" + esc(prose) + "</div>" + origin + castBtn +
              "</div>";
    }
    if (all.length && !learning && truthy(s.spells_blocked)) {
      right += "<div class=\"sb-note sb-blocked\">" + esc(String(s.spells_blocked_why || "")) + " Scrolls and what an item grants still work.</div>";
    }

    var who = [s.name, s.class_name].filter(Boolean).join(" · ");

    // PAGE FURNITURE. The foot of each leaf, outside the scrolling sheet so it stays put while the page is read: the left
    // carries the running head (whose book this is, and how much is in it), the right the folio line (which leaf of which
    // level is open), with the wax seal closing the outer corner. It is the bottom third of the spread, which was bare.
    var owner = String(s.name || "").trim();
    var leftFoot = "<div class=\"sb-foot\"><span class=\"sb-runhead\">" +
                     esc(owner ? owner + "'s book" : "A book of workings") + "</span>" +
                     "<span class=\"sb-folio\">" + (many ? taken + " of " + room + " chosen" : all.length + (learning ? " to choose from" : all.length === 1 ? " working" : " workings")) + "</span></div>";
    // The folio line says where you are on whichever page the right leaf is showing: an entry within a level, or the carried set.
    var place = pick ? (shown.indexOf(pick) + 1) : 0;
    var carryMode = mode === "carry" && prepares();
    var footHead = carryMode ? "Carried today" : levelWord(tab);
    var footFolio = carryMode
      ? (all.filter(function (sp) { return carriable(sp) && sp.prepared; }).length + " of " + carryMax())
      : (place ? place + " of " + shown.length : "");
    var rightFoot = "<div class=\"sb-foot\"><span class=\"sb-runhead\">" + esc(footHead) + "</span>" +
                      (footFolio ? "<span class=\"sb-folio\">" + esc(footFolio) + "</span>" : "") +
                    "</div><div class=\"sb-seal\" aria-hidden=\"true\"></div>";

    // The ribbon turns the book between what can be learned, what is written in it, and (for a class that prepares) what is carried today. With only one of
    // those there is no ribbon.
    var ribs = [];
    if (learn) ribs.push(["learn", "Learn (" + totalOf(learn) + ")"]);
    if (learn || prepares()) ribs.push(["read", learn ? "In your book (" + known().length + ")" : "The entry"]);
    if (prepares()) ribs.push(["carry", "Carried (" + known().filter(function (sp) { return carriable(sp) && sp.prepared; }).length + "/" + carryMax() + ")"]);
    var now = learning || carryMode ? mode : "read";
    var ribbon = !ribs.length ? "" : "<div class=\"sb-ribbon\">" + ribs.map(function (r) {
      return "<button type=\"button\" class=\"sb-rib\" data-mode=\"" + r[0] + "\" aria-pressed=\"" + (r[0] === now) + "\">" + r[1] + "</button>";
    }).join("") + "</div>";
    // The one button for several picks stands at the foot of the right page, whatever entry is open above it.
    var tray = "";
    if (many) {
      var one = chosen.length === 1 ? metaOf(chosen[0]).name : countWords(chosenOf("cantrips").length, chosenOf("leveled").length, chosenOf("invocations").length);
      tray = "<div class=\"sb-tray\"><div class=\"sb-learnrow\">" +
               "<button type=\"button\" class=\"sb-cast\" data-learnall=\"1\"" + (pending || !chosen.length ? " disabled" : "") + ">Learn" + (one ? " " + esc(one) : "") + "</button></div></div>";
    }
    if (toast) {
      if (toastSide === "left") left += "<div class=\"sb-toast\">" + esc(toast) + "</div>";
      else right += "<div class=\"sb-toast\">" + esc(toast) + "</div>";
    }

    // The list stays where it was scrolled to while its own page is redrawn (a click on a row low down must not jump it back to the top).
    var listKey = (learning ? "learn" : "own") + tab + Object.keys(filters).filter(function (k) { return filters[k]; }).join(), oldSheet = dlg.querySelector(".sb-page.left .sb-sheet");
    var keepTop = oldSheet && dlg.getAttribute("data-list") === listKey ? oldSheet.scrollTop : 0;
    dlg.setAttribute("data-list", listKey);
    dlg.innerHTML =
      "<div class=\"sb-head\"><h2>" + (many ? "Learn " + countWords(learn.cantrips, learn.leveled, learn.invocations) : learning ? "Learn " + (learn.cantrips ? "a cantrip" : learn.leveled ? "a spell" : "an invocation") : "Spellbook") + "</h2><span class=\"sb-who\">" + esc(who) + "</span>" +
        "<span class=\"sb-spacer\"></span><button type=\"button\" class=\"sb-close\" data-close=\"1\" title=\"Close (Esc)\">×</button></div>" +
      "<div class=\"sb-board\"><div class=\"sb-book\">" +
        "<div class=\"sb-page left\"><div class=\"sb-side\">" + leftHead + "<div class=\"sb-sheet\">" + left + "</div></div>" + leftFoot + "</div>" +
        "<div class=\"sb-page right\"><div class=\"sb-sheet\">" + ribbon + right + "</div>" + tray + rightFoot + "</div>" +
        "<div class=\"sb-tabs\">" + tabs + "</div>" +
      "</div></div>";
    // The entry scrolls above the Learn button.
    fitTray();
    if (keepTop) dlg.querySelector(".sb-page.left .sb-sheet").scrollTop = keepTop;
  }

  // Measured, so it is run again once the book is on screen: before that everything is 0 high.
  function fitTray() {
    var t = dlg.querySelector(".sb-tray");
    if (t) dlg.querySelector(".sb-page.right .sb-sheet").style.bottom = (84 + t.offsetHeight) + "px";
  }

  /* ------------------------------------------------------------------ the panel */

  function build() {
    dlg = document.createElement("dialog");
    dlg.id = "spellBook";
    document.body.appendChild(dlg);
    // Delegated, because render() replaces everything inside on every click.
    dlg.addEventListener("click", function (ev) {
      var el = ev.target && ev.target.closest
        ? ev.target.closest("[data-tab],[data-spell],[data-cast],[data-close],[data-mode],[data-carry],[data-uncarry],[data-copy],[data-learn],[data-filter],[data-choose],[data-learnall]") : null;
      if (!el) return;
      if (el.getAttribute("data-close")) { close(); return; }
      if (el.hasAttribute("data-tab")) { tab = el.getAttribute("data-tab"); if (tab !== PACT) tab = Number(tab); picked = null; render(); return; }
      if (el.hasAttribute("data-filter")) { var fk = el.getAttribute("data-filter"); filters[fk] = !filters[fk]; render(); return; }
      if (el.hasAttribute("data-choose")) { toggleChosen(el.getAttribute("data-choose")); return; }
      if (el.hasAttribute("data-learnall")) { learnNow(chosen); return; }
      if (el.hasAttribute("data-learn")) { learnNow([el.getAttribute("data-learn")]); return; }
      if (el.hasAttribute("data-mode")) { mode = el.getAttribute("data-mode"); toast = ""; render(); return; }
      if (el.hasAttribute("data-copy")) { copyLeaf(el.getAttribute("data-copy")); return; }
      if (el.hasAttribute("data-carry")) { setCarried(el.getAttribute("data-carry"), true); return; }
      if (el.hasAttribute("data-uncarry")) { setCarried(el.getAttribute("data-uncarry"), false); return; }
      if (el.hasAttribute("data-spell")) {
        // While the carried page is open a click on the book carries that spell, which is the no-drag way to do it.
        if (mode === "carry" && prepares()) { setCarried(el.getAttribute("data-spell"), true); return; }
        picked = el.getAttribute("data-spell"); render(); return;
      }
      if (el.hasAttribute("data-cast")) {
        var label = el.getAttribute("data-cast");
        close();
        if (window.OpenDossierAt) window.OpenDossierAt(label);
      }
    });
    dlg.addEventListener("close", function () { mode = "read"; toast = ""; refreshBehind(); });

    // DRAG AND DROP a spell from the book into a box for the day. Click does the same thing everywhere (a box puts its spell back, a
    // row carries it), because dragging is no good on a touch screen or from a keyboard -- this is the quicker way, not the only way.
    dlg.addEventListener("dragstart", function (ev) {
      var row = ev.target && ev.target.closest ? ev.target.closest("[data-drag]") : null;
      if (!row) return;
      try { ev.dataTransfer.setData("text/plain", row.getAttribute("data-drag")); ev.dataTransfer.effectAllowed = "copy"; } catch (e) {}
    });
    dlg.addEventListener("dragover", function (ev) {
      var box = ev.target && ev.target.closest ? ev.target.closest("[data-drop]") : null;
      if (!box) return;
      ev.preventDefault();
      try { ev.dataTransfer.dropEffect = "copy"; } catch (e) {}
      box.classList.add("over");
    });
    dlg.addEventListener("dragleave", function (ev) {
      var box = ev.target && ev.target.closest ? ev.target.closest("[data-drop]") : null;
      if (box) box.classList.remove("over");
    });
    dlg.addEventListener("drop", function (ev) {
      var box = ev.target && ev.target.closest ? ev.target.closest("[data-drop]") : null;
      if (!box) return;
      ev.preventDefault();
      box.classList.remove("over");
      var id = "";
      try { id = ev.dataTransfer.getData("text/plain"); } catch (e) {}
      if (id) setCarried(id, true);
    });
  }

  function open() {
    if (!SB.available()) return;
    if (!dlg) build();
    mode = "read";
    if (offers()) { mode = "learn"; tab = -1; }
    toast = ""; filters = {};
    if (!pending) chosen = [];
    render();
    if (!dlg.showModal) { window.alert("This browser is too old to show the spellbook."); return; }
    if (!dlg.open) { dlg.showModal(); fitTray(); }
  }
  function close() { if (dlg && dlg.open) dlg.close(); }
  function toggle() { if (dlg && dlg.open) close(); else open(); }

  // LEARNING. chosen is what is ticked. Learn runs the one-shot once for each, in turn; the first refusal stops it and says why. writing holds the offers as they
  // stood, so the list does not shrink under the player while that runs. The book closes when nothing is left to learn, and stays for the rest otherwise.
  var chosen = [], writing = null, learned = false;
  function chosenOf(kind) { return chosen.filter(function (id) { return kindOf(id) === kind; }); }
  function toggleChosen(id) {
    var o = offers(), at = chosen.indexOf(id);
    if (!o || pending) return;
    if (at >= 0) chosen.splice(at, 1);
    else if (chosenOf(kindOf(id)).length < o[kindOf(id)]) chosen.push(id);
    picked = id;                                            // the entry follows the tick
    render();
  }
  function learnNow(ids) {
    // Invocations last: one may build on a cantrip or spell learned in the same go.
    var queue = ids.filter(function (id) { return kindOf(id) !== "invocations"; }).concat(ids.filter(function (id) { return kindOf(id) === "invocations"; }));
    if (pending || !queue.length) return;
    toast = ""; toastSide = "right";
    if (!window.GameQuietRun) { toast = "Learning needs the game page open."; render(); return; }
    writing = offers(); pending = true; render();
    (function next() {
      if (!queue.length || toast) { doneLearning(); return; }
      statsNow().learn_target_id = queue.shift();
      window.GameQuietRun("codex_learn_now", function (ok) {
        var st = statsNow();
        toast = String(st.spell_cast_toast || "") || (ok ? "" : "That did not finish. Try again.");
        st.spell_cast_toast = "";
        if (!toast) learned = true;
        next();
      });
    })();
  }
  function doneLearning() {
    pending = false; writing = null; chosen = [];
    if (!dlg.open) { refreshBehind(); return; }
    if (offers()) { picked = null; render(); return; }
    if (toast) { mode = "read"; render(); return; }
    close();
  }
  // The page behind may turn on what is known (a cantrip that opens an option), so it is drawn again, once, when the book closes. The dossier is left as it is.
  function refreshBehind() {
    var sc = statsNow().scene;
    if (!learned || pending) return;
    learned = false;
    if (sc && sc.secondaryMode !== "stats" && typeof window.returnFromStats === "function") window.returnFromStats();
  }
  // Picks were just given (spell_book_open, set by spell_book_call): the book opens by itself, once. The flag is cleared in the save too, or leaving the dossier would bring it back.
  function answerCall() {
    var s = statsNow(), sc = s.scene;
    if (!truthy(s.spell_book_open) || truthy(s.combat_engaged) || document.querySelector("dialog[open]") || document.getElementById("container2")) return;
    if (!document.querySelector("#main form, #main button")) return;       // no page is up yet
    s.spell_book_open = false;
    if (window.tempStatWrites && "spell_book_open" in window.tempStatWrites) window.tempStatWrites.spell_book_open = false;
    if (sc && typeof sc.refreshSavedProgress === "function") { try { sc.refreshSavedProgress(); } catch (e) { /* the next page saves it */ } }
    if (offers()) open();
  }
  window.setInterval(answerCall, 250);

  SB.open = open; SB.close = close; SB.toggle = toggle;
  SB.known = known;              // the browser probes read these
  SB.offers = offers;
  SB.chosen = function () { return chosen.slice(); };

  // B opens the book, the way L opens the lorebook. It never steals a keystroke from text entry, another open panel, or a fight.
  document.addEventListener("keydown", function (ev) {
    if ((ev.key !== "b" && ev.key !== "B") || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
    var t = ev.target, tag = t && t.tagName ? t.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (t && t.isContentEditable)) return;
    if (document.querySelector("dialog[open]")) return;
    if (!SB.available()) return;
    ev.preventDefault();
    open();
  });
})();
