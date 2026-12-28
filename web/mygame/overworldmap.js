/*
 * OVERWORLD MAP (2026-10-07) -- the point-and-click travel map shown on the overworld page.
 *
 * The map owns picking; the scene owns the trip. While the player is on the overworld (stats.ow_on) and the page carries the one Travel option of scenes/overworld/overworld.txt
 * ("Travel to the tile you picked on the map."), this file hides the plain choice list and draws the whole map from overworld-data.js (window.Overworld): drag to pan, wheel or +/-
 * to zoom, click a tile to read its card. Travel (or a double-click on a tile) writes the picked tile into stats.ow_dest and presses that one real option, the way the trade panel writes
 * its cart and presses its hidden settle option. ow_travel then checks the tile against the same data and decides everything (route, clock, hunger, fatigue), so nothing here can grant a
 * trip the data does not allow. The page lists no tiles, so the map can hold fifty tiles or four hundred without the scene changing.
 *
 * It stores nothing: tiles come from the data file, where the player stands from stats.ow_pos, colours from overworldmap.css (one per tile kind), and the "you will be hungry" lines from
 * the game's own meal and rest thresholds, the weather's extra wear (stats.ow_exposure_pct) and the trail rations carried. On a tile that is not a town the card also offers the camp, which
 * presses the scene's "Make camp for the night" option. Moving between tiles should not feel like loading a page, so while the map is up it turns the engine's half-second page-turn animation off
 * (and gives the player's own animation setting back the moment the map goes away), and it redraws in the same frame the new page arrives. A tile may carry an `image` in the data, drawn inside its circle in place of the plain colour. The Map button on the rail and the M key bring
 * the view back to the player. Without this file the overworld page offers only the single Travel option, so a scripted test sets ow_dest by hand.
 */
(function () {
  "use strict";

  var OW = window.Overworld;
  if (!OW) return;

  var PANEL_ID = "overworldMap";
  var KIND_NAME = { city: "City", town: "Town", village: "Village", fort: "Fort", road: "Road", woodroad: "Wooded road", hills: "Hills", forest: "Forest", marsh: "Marsh", plains: "Plains", ruin: "Ruin", cave: "Cave" };
  // The two wild-site marks (2026-12-03): a ruin is a broken wall (a square whose top has fallen in on the right), a cave an arch with a dark mouth, so neither
  // reads as a settlement's round token or a fort's square even before its colour does. Same box as a round token of radius big. null for every other kind.
  function wildShape(kind, x, y, b) {
    var p = function (pts) { return "M" + pts.map(function (q) { return (x + q[0] * b).toFixed(1) + "," + (y + q[1] * b).toFixed(1); }).join(" L") + " Z"; };
    if (kind === "ruin") return p([[-1, 1], [-1, -1], [-0.45, -1], [-0.45, -0.6], [0.05, -0.6], [0.05, -0.85], [0.4, -0.85], [0.55, -0.35], [1, -0.15], [1, 1]]);
    if (kind === "cave") return "M" + (x - b) + "," + (y + b * 0.8) + " L" + (x - b) + "," + y + " A" + b + "," + b + " 0 0 1 " + (x + b) + "," + y + " L" + (x + b) + "," + (y + b * 0.8) + " Z";
    return null;
  }
  function caveMouth(x, y, b) { var m = b * 0.42; return "M" + (x - m) + "," + (y + b * 0.8) + " L" + (x - m) + "," + (y + b * 0.15) + " A" + m + "," + m + " 0 0 1 " + (x + m) + "," + (y + b * 0.15) + " L" + (x + m) + "," + (y + b * 0.8) + " Z"; }
  var FEATURE_KIND = { range: "Mountain range" };
  var SCALE = 130;          // SVG units per map unit
  var MIN_W = 450;          // closest zoom: this many SVG units across. Not nearer, because the drawn terrain is a picture (OVERWORLD_RASTER, 1.5 px per unit): at 450 across a panel of
                            // ~1000 px it is stretched about 1.5 times, which still looks like ink; at the old 220 it was over four times, and blurred
  var NAME_PX = [5, 55, 110];   // the size on screen of the letters of a name on the land: hidden under the first, fading from the second, gone at the third
  var MAX_TILES = 40;       // at most this many squares of the terrain at once (4 MB of memory each): past it the small whole picture is drawn, even if a little soft
  var FAR_W = 1500;         // past this width the names of tiles you are not on or selecting are hidden
  var selected = null;      // the tile whose card is showing (null: the tile the player stands on)
  var selectedFeature = null;   // the drawn feature (a mountain range) whose card is showing, instead of a tile's; null for none
  var cardTab = "place";    // "place" (default: geography & known places) "trade" (what the player knows of its market) or "contracts" (deliveries/turn-ins), on the current tile
  var expanded = false;     // full-viewport expanded map mode (toggled by the corner Expand button; Escape closes)
  var lastPos = null;       // where the player stood when the view was last placed: a move to a new tile clears the selection and recentres
  var lastSig = "";
  var lastMapSig = "";      // the part of lastSig the drawn map depends on: when only the selection or the card tab changed, scan() patches the map instead of redrawing it
  var pressed = false;      // Travel was pressed and the old page has not gone yet
  var view = null;          // { cx, cy, w }: the middle of the picture and how many SVG units wide it shows
  var drag = null;          // an unfinished drag or click
  var rot = 0;              // quarter turns the player has turned the map, clockwise (0 to 3), kept between visits
  try { rot = (Number(window.localStorage.getItem("owMapRot2")) || 0) % 4; } catch (e) { rot = 0; }
  var terrainOn = true;     // mountains, lakes, the other drawn art (overworld-art.js), AND the textured parchment paper (applyPaper(), below): all of it GPU-heavy on a weak tablet, all of it
                             // one switch -- off, the map falls back to nodes, roads and mile labels over the paper's own flat colour
  var milesOn = true;       // the "N mi" text along each road: a clutter toggle more than a performance one, though skipping it also skips the label-placement search (svg(), below) that runs it
  try { milesOn = window.localStorage.getItem("owMapMiles") !== "0"; } catch (e) { milesOn = true; }
  var tradeOn = true;       // the price tags over the towns whose prices the player remembers (tradeTags, below)
  try { tradeOn = window.localStorage.getItem("owMapTrade") !== "0"; } catch (e) { tradeOn = true; }
  try { terrainOn = window.localStorage.getItem("owMapTerrain") !== "0"; } catch (e) { terrainOn = true; }
  var userAnimate = null;   // the player's own page-turn animation setting, kept while the map has it switched off (null: not switched off)

  function truthy(v) { return v === true || v === "true"; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function statsNow() { return window.stats || {}; }
  // Can the walker keep going after dark? A lit lantern or torch does it, and so does seeing in the dark (race darkvision, Devil's Sight, the Gloom Stalker's Umbral Sight or the Night-Eye Ring). The worn rings are read here, not
  // from sees_in_dark, because the inventory panel swaps rings without running any ChoiceScript. The scene's trip script (overworld.txt ow_travel) must say the same thing. Poor visibility still halts everyone.
  function nightLight(s) { return (truthy(s.has_hooded_lantern) && truthy(s.has_lamp_oil)) || (truthy(s.has_pitch_torch) && truthy(s.has_tinderbox)) || truthy(s.race_darkvision) || truthy(s.inv_devils_sight) || truthy(s.feature_dread_ambusher) || s.equipped_ring1_id === "night_eye_ring" || s.equipped_ring2_id === "night_eye_ring"; }
  function clockText(m) { m = ((Math.floor(m) % 1440) + 1440) % 1440; return (m < 600 ? "0" : "") + Math.floor(m / 60) + ":" + (m % 60 < 10 ? "0" : "") + (m % 60); }
  function suffix(d) { return (d % 10 === 1 && d !== 11) ? "st" : (d % 10 === 2 && d !== 12) ? "nd" : (d % 10 === 3 && d !== 13) ? "rd" : "th"; }
  function arrivalDate(s, plusDays) {
    var names = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
    var lengths = [30, 31, 32, 31, 31, 31, 31, 30, 30, 28, 30, 30];
    var d = num(s.calendar_day), m = num(s.calendar_month_num);
    for (var i = 0; i < plusDays; i++) { d++; if (d > lengths[m - 1]) { d = 1; m++; if (m > 12) m = 1; } }
    return d + suffix(d) + " of " + names[m - 1];
  }
  // the ridden mount's words (mount-data.js), for the card's lines about it
  function mountWords(s) { return (window.MountKinds ? window.MountKinds.of(s).words : { noun: "horse", kept: "stable", bags: "saddlebags" }); }
  function travelPlan(from, to) {
    var s = statsNow(), now = num(s.clock_hour) * 60 + num(s.clock_minute);
    var towing = !!(OW.bountyHeld && OW.bountyHeld(s, "tow").length);
    var leading = (String(s.sts_stage) === "ready" && truthy(s.sts_beast)) || towing;
    var mounted = truthy(s.has_horse) && !leading;
    var bonded = mounted && num(s.horse_bond) >= 6 && !truthy(s.horse_loose_shoe);
    // the pack read live (the player may have dropped something since the tile page ran calc_load), the same numbers overworld.txt ow_travel reads
    var IP = window.InventoryPanel, ld = IP && IP.loadOf ? IP.loadOf(s) : null;
    var plan = OW.travelPlan(from, to, now, nightLight(s), String(s.weather_visibility) === "poor", mounted, bonded, ld ? ld.extraPct : 0);
    plan.loadPct = ld ? ld.extraPct : 0;
    plan.stuck = !!(ld && ld.stuck);
    plan.load = ld;
    plan.leadingStock = leading && !towing;
    plan.towing = towing;
    return plan;
  }
  // Counts active/ready radiant contracts pointing to tile `id`, for the map-node pin and remote-tile card line.
  // The pitched camp stands on this tile: the same test as overworld.txt ow_here (more than 10 days with nobody there and it has fallen apart).
  // The camp stash (camp.txt): what is in it, and how many more days the camp stands untended (it falls apart once campaign_day passes camp_day + 10, overworld.txt ow_here).
  function campStash(s) {
    var P = window.InventoryPanel, r = (s.camp_tile && P && P.containerSummary) ? P.containerSummary("camp", s, 5) : { n: 0, list: "" };
    return { n: r.n, list: r.list, left: num(s.camp_day) + 10 - num(s.campaign_day) };
  }
  function campLeftText(d) { return d <= 0 ? "until the end of today" : d === 1 ? "one more day" : d + " more days"; }
  function horseHere(s, id) { return !!s.horse_where && String(s.horse_where) === id; }
  // every mount owned, each as stats to read (mount-data.js MountRoster.views; C3): the pins, card lines and warnings run once for each
  function mountViews(s) { return window.MountRoster ? window.MountRoster.views(s) : [s]; }
  function holdWarnOf(v) { return v.horse_state === "stable" && (v.horse_known === true || v.horse_known === "true") && OW.horseHoldLeft(v) <= 2; }
  // The card line for the tile the player believes the horse is on (horse_where): tethered, on the camp's picket line, loose nearby, or in the stable.
  function horseLine(s, id) {
    var w = (window.MountKinds ? window.MountKinds.of(s).words : { noun: "horse", kept: "stable", bags: "saddlebags" });
    var nm = esc(String(s.horse_name || "Your " + w.noun)), known = s.horse_known === true || s.horse_known === "true";
    if (known && s.horse_state === "bolted") return nm + " is loose somewhere near here.";
    // C7: a mount on the road to this tile, led by a groom
    if (s.horse_state === "sent") { var dl = Math.max(0, num(s.horse_arrive_day) - num(s.campaign_day)); return nm + " is on the road here with a groom, due " + (dl <= 0 ? "tonight." : dl === 1 ? "tomorrow." : "in " + dl + " days."); }
    // C6: a mount at one of the player's homes is never sold
    if (known && s.horse_state === "stable" && s.horse_stable_why === "home") return nm + " is stalled in " + esc((OW.homeAt(s, String(s.horse_at)) || { name: "your home" }).name) + ".";
    // C5: a boarded mount says how many days are paid for; once they run out it reads like any held mount
    if (known && s.horse_state === "stable" && s.horse_stable_why === "boarded" && OW.boardLeft(s) > 0) { var bl = OW.boardLeft(s); return nm + " is boarded in the " + w.kept + " here, paid up for " + bl + (bl === 1 ? " more day." : " more days."); }
    if (known && s.horse_state === "stable") { var hl = OW.horseHoldLeft(s); return nm + " is in the " + w.kept + " here. Unclaimed, the " + w.kept + " sells " + esc(String(s.horse_obj || "it")) + (hl <= 0 ? " after today." : hl === 1 ? " after tomorrow." : " in " + hl + " days."); }
    return nm + (campHere(s, id) ? " is on your camp's picket line." : " is tethered here.");
  }
  function campHere(s, id) { return !!s.camp_tile && String(s.camp_tile) === id && num(s.campaign_day) <= num(s.camp_day) + 10; }
  function tileContractCount(s, id) {
    if (!id) return 0;
    var day = num(s.campaign_day), count = 0;
    for (var i = 1; i <= 3; i++) {
      if (truthy(s["crs" + i + "_on"]) && String(s["crs" + i + "_to"]) === id && day <= num(s["crs" + i + "_until"])) count++;
    }
    if (s.rds_stage === "active" && String(s.rds_to) === id && day <= num(s.rds_until)) count++;
    if (s.rds_stage === "ready" && String(s.rds_origin) === id && day <= num(s.rds_until)) count++;
    if (s.sus_stage === "active" && String(s.sus_origin) === id && day <= num(s.sus_until)) {
      var have = OW.supplyHave ? OW.supplyHave(s, s.sus_item) : num(s.su_have);
      if (have >= num(s.sus_qty)) count++;
    }
    if (s.wrs_stage === "active" && String(s.wrs_to) === id && day <= num(s.wrs_until)) count++;
    if (s.wrs_stage === "ready" && String(s.wrs_origin) === id && day <= num(s.wrs_until)) count++;
    if (s.sts_stage === "active" && String(s.sts_to) === id && day <= num(s.sts_until)) count++;
    if (s.sts_stage === "ready" && String(s.sts_origin) === id && day <= num(s.sts_until)) count++;
    if (s.rj_pest_stage === "active" && String(s.rj_pest_origin || "pv") === id && day <= num(s.rj_pest_until)) count++;
    if (s.rj_perf_stage === "active" && String(s.rj_perf_origin || "pv") === id && day <= num(s.rj_perf_until)) count++;
    return count;
  }

  // Where a tile is drawn: its map position turned by the quarter turns the player chose. Only positions turn; names and numbers stay upright.
  function P(n) {
    var x = n.x, y = n.y, t;
    for (var i = 0; i < rot; i++) { t = x; x = -y; y = t; }
    return { x: x * SCALE, y: y * SCALE };
  }

  // The names written across the land in the Overworld tab (window.OVERWORLD_NAMES, tools/gen_overworld_art.js): each on a line of its own, straight or part of a circle. When the
  // map is turned, a straight level name stays upright and any other turns with the land it lies along, the other way up if it would be upside down (that is line e).
  // The paper-coloured edge is written first and the ink over it, or each letter's edge would cut into the one before.
  function mapNames() {
    return (window.OVERWORLD_NAMES || []).map(function (n, i) {
      var p = P({ x: n.x / 130, y: n.y / 130 }), a = n.r, over = false, id = "owMapName" + i;
      if (rot && (n.r || n.e)) { a = ((a + 90 * rot) % 360 + 540) % 360 - 180; over = a > 91 || a < -90; if (over) a += a > 0 ? -180 : 180; }
      var line = "<textPath href=\"#" + id + "\" startOffset=\"" + (over && n.e ? n.p : n.o) + "\">" + esc(n.t) + "</textPath></text>";
      return "<g class=\"ow-mapname ow-ink-" + esc(n.k) + "\" data-ow-letters=\"" + n.s * SCALE / 130 + "\" transform=\"translate(" + p.x + " " + p.y + ") rotate(" + a + ") scale(" + SCALE / 130 + ")\" style=\"font-size:" + n.s + "px;letter-spacing:" + n.g + "px;fill-opacity:" + n.i + ";stroke-opacity:" + n.i + "\">" +
        "<path id=\"" + id + "\" d=\"" + (over && n.e ? n.e : n.d) + "\"/><text class=\"ow-edge-ink\" style=\"stroke-width:" + Math.min(6, n.s * 0.18) + "px\">" + line + "<text>" + line + "</g>";
    }).join("");
  }

  // The options the scene may offer on the newest page: the one Travel option, a standard settlement entrance, known-place shortcuts, and the camp. Only the newest form: while ChoiceScript fades a page
  // out, the old one is still in the document, after the new one, each with its own #main (getElementById gives the new one).
  function scanOptions() {
    var forms = (document.getElementById("main") || document).querySelectorAll("form");
    var labels = forms.length ? forms[forms.length - 1].querySelectorAll(".choice label") : [];
    var travel = null, enter = null, direct = [], camp = null, dawn = null, deliver = [];
    for (var i = 0; i < labels.length; i++) {
      var radio = labels[i].querySelector("input[type=radio]");
      if (!radio || radio.disabled) continue;
      var text = (labels[i].textContent || "").replace(/\s+/g, " ").trim();
      if (/^Travel to the tile you picked/.test(text)) travel = radio;
      else if (/^Make camp/.test(text)) camp = radio;
      else if (/^(Enter\b|Go (in|into|back)\b)/.test(text)) enter = { radio: radio, text: text };
      else if (/^(Deliver |Road contract: |Turn in road contract |Serve writ: |Turn in writ |Lost & strayed: |Turn in recovered |Bounty: |Play evening booking: )/.test(text)) deliver.push({ radio: radio, text: text });   // courier deliveries, road-job, writ, village-search, bounty and evening performance actions/turn-ins on this tile
      else direct.push({ radio: radio, text: text });
    }
    return travel ? { travel: travel, enter: enter, direct: direct, camp: camp, dawn: dawn, deliver: deliver } : null;
  }

  function available() { return truthy(statsNow().ow_on) && !!scanOptions(); }

  // What the walk will do to you, from the game's own numbers (calendar.txt): hunger and fatigue clocks run faster in bad weather and cold (ow_exposure_pct, what the weather and the gear
  // add right now, a percent), hungry past 18 hours since a meal, starving past 36; exhausted past 20 hours since rest, collapsing past 40; and food is eaten for you only when the
  // meal clock reaches 36 hours, to stop starvation (advance_time): a whole ration first, then the smaller foods. The weather can change on a long walk, so this is the weather of the moment, not a promise.
  // GEN:BEGIN food_items -- generated by tools/gen_gear.js from tools/gear_catalog.json; edit the catalog, not this block
  var FOOD = [{"id":"trail_rations","mins":2160,"after":"","one":"a trail ration","many":"trail rations"},{"id":"barley_loaf","mins":720,"after":"","one":"a loaf of bread","many":"loaves of bread"},{"id":"cheese","mins":720,"after":"","one":"a wedge of cheese","many":"wedges of cheese"},{"id":"honeycomb","mins":540,"after":"lsf_bear_healed","one":"a piece of honeycomb","many":"pieces of honeycomb"},{"id":"orchard_apple","mins":360,"after":"","one":"an orchard apple","many":"orchard apples"},{"id":"grapes","mins":300,"after":"","one":"a bunch of grapes","many":"bunches of grapes"},{"id":"olives","mins":250,"after":"","one":"a pot of olives","many":"pots of olives"}];
  window.FOOD_ITEMS = FOOD;   // the sidebar's hunger card lists the foods too (index.html paintCondCard)
  // GEN:END food_items
  // The Sustaining Belt (2026-12-07) slows the hunger clock: starving after 36 hours plus a day per point of CON modifier (at least one), the same rule as calendar.txt advance_time.
  function mealBurn(s, burn) { if (s.equipped_waist_id !== "sustaining_belt") return burn; var d = Math.max(1, num(s.con_mod)); return Math.round(burn * 2160 / (2160 + 1440 * d)); }
  function outlook(minutes, livePct) {
    var s = statsNow(), pct = num(s.ow_exposure_pct), loadPct = livePct === undefined ? num(s.load_over_pct) : num(livePct), burn = Math.round(minutes * (100 + pct) / 100), meal = num(s.minutes_since_meal), rest = num(s.minutes_since_rest) + Math.round(minutes * (100 + pct + loadPct) / 100);
    var eatenList = [], foods = [], i, eaten = 0, lines = [];
    if (truthy(s.vane_independent_operative)) {
      // the same rule as calendar.txt advance_time (2026-10-18): the game eats only to stop starvation, when the meal clock reaches 36 hours; a whole ration first, then the smaller foods, and a quest food only once its flag is true
      FOOD.forEach(function (f) {
        var n = truthy(s["has_" + f.id]) ? 1 + num(s["spare_" + f.id]) : 0;
        if (n > 0 && (!f.after || truthy(s[f.after]))) foods.push({ f: f, n: n, ate: 0 });
      });
      var left = mealBurn(s, burn), guard = 0;
      while (guard++ < 60) {
        var wait = meal < 2160 ? 2160 - meal : 0, pick = null;
        for (i = 0; i < foods.length; i++) if (foods[i].n > 0) { pick = foods[i]; break; }
        if (!pick || left < wait) break;
        left -= wait; meal = Math.max(0, meal + wait - pick.f.mins); pick.n--; pick.ate++; eaten++;
      }
      meal += left;
      foods.forEach(function (x) { if (x.ate) eatenList.push(x.ate === 1 ? x.f.one : x.ate + " " + x.f.many); });
    } else meal += mealBurn(s, burn);
    var parts = [];
    if (meal > 2160) parts.push("starving"); else if (meal > 1080) parts.push("hungry");
    if (rest > 2400) parts.push("collapsing"); else if (rest > 1200) parts.push("exhausted");
    if (parts.length) lines.push("You'll arrive " + parts.join(" and ") + ".");
    if (eaten > 0) lines.push("You'll eat " + eatenList.join(" and ") + ".");
    if (pct > 0) lines.push("Weather: hunger and fatigue +" + pct + "%.");
    return lines;
  }

  /* ---------------------------------------------------------------- the view: pan and zoom */

  function shownIds() { return Object.keys(OW.nodes).filter(OW.isShown); }   // a hiddenUntil tile is not on the map yet
  function bounds() {
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    shownIds().forEach(function (id) {
      var n = OW.nodes[id];
      var p = P(n);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    });
    // a drawn feature (a mountain range) stays in view with the tiles: the corners of its art's box, in map units, turned like a tile -- skipped with terrain off, so Fit/centre read just the nodes
    if (terrainOn) featureList().forEach(function (f) {
      var art = (window.OVERWORLD_ART || {})[f.art];
      if (!art) return;
      [[art.bbox[0], art.bbox[1]], [art.bbox[2], art.bbox[1]], [art.bbox[0], art.bbox[3]], [art.bbox[2], art.bbox[3]]].forEach(function (c) {
        var p = P({ x: c[0] / art.unit, y: c[1] / art.unit });
        minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
        minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
      });
    });
    // and the whole of the drawn picture, which reaches past those features where land or water was drawn in the Overworld tool
    var rs = terrainOn && window.OVERWORLD_RASTER;
    if (rs) [[rs.x, rs.y], [rs.x + rs.w, rs.y + rs.h]].forEach(function (c) {
      var p = P({ x: c[0] / rs.unit, y: c[1] / rs.unit });
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    });
    return { minX: minX, maxX: maxX, minY: minY, maxY: maxY };
  }

  // el is the SVG (for hit tests, pointer capture and its classes), layer the sheet it sits in with the paper (moved by a CSS transform while a pan or zoom is under way),
  // frame the window onto it. w and h are the FRAME's: the layer is larger than the frame (OVERSCAN, below), so the svg's own size is not what the player sees.
  function box() {
    var el = document.getElementById(PANEL_ID), s = el && el.querySelector(".ow-svg"), f = el && el.querySelector(".ow-mapbox"), l = el && el.querySelector(".ow-layer");
    return (s && f && l) ? { el: s, layer: l, frame: f, w: f.clientWidth || 600, h: f.clientHeight || 300 } : null;
  }

  // The whole map in view, or at most a comfortable stretch of it for a big one.
  function fit() {
    var b = bounds(), bx = box(), aspect = bx ? bx.h / bx.w : 0.5;
    var w = Math.max(b.maxX - b.minX + 200, (b.maxY - b.minY + 200) / aspect, 420);
    view = { cx: (b.minX + b.maxX) / 2, cy: (b.minY + b.maxY) / 2, w: w };
  }

  // A small map shows whole; a big one opens on the player at a comfortable zoom.
  function centerOnMe() {
    var n = OW.nodes[statsNow().ow_pos];
    if (!n) return;
    var b = bounds(), full = Math.max(b.maxX - b.minX + 200, 420);
    if (full <= 1000) { fit(); return; }
    var pn = P(n);
    view = { cx: pn.x, cy: pn.y, w: 760 };
  }

  // THE PAPER the map is drawn on (overworldmap.css .ow-paper). It fills the frame and repeats a seamless tile, and the grain is pinned to the WORLD, not to the screen:
  // the tile is PAPER_TILE drawn units across whatever the zoom, and its origin is the world's origin, so the paper travels and scales with the roads exactly as a sheet
  // under them would. It is done with background-size and background-position rather than a sheet of a fixed size because the world will grow many times over: a single
  // stretched picture would distort as the world got longer than it is tall, go blurry as it covered more ground, and run out at the edge. A tile does none of those.
  // It is not turned when the map is turned: parchment grain has no direction, so nothing gives it away.
  var PAPER_TILE = 900;    // drawn units across one repeat of the grain: about the span between two tiles, so the texture reads as paper and not as a pattern
  var PAPER_TILE2 = 1456;  // the second layer, PAPER_TILE x 1.618: a ratio that does not come back into step, so the two grids never agree twice in one view
  var PAPER_SKEW = [337, 211];   // and the second layer starts offset by this much, so its repeats do not sit on the first layer's
  function applyPaper(bx, h) {
    var el = document.getElementById(PANEL_ID), paper = el && el.querySelector(".ow-paper");
    if (!paper || !view) return;
    // Terrain off: skip the textured, blended paper too, and fall back to .ow-paper's own flat colour. Two tiled layers blended with background-blend-mode
    // cost a per-pixel blend across the whole panel on EVERY call here (every pan/zoom frame), same as the drawn terrain art costs per-frame GPU work --
    // this is the other half of that same cost, not a separate one.
    if (!terrainOn) { paper.style.backgroundImage = "none"; return; }
    paper.style.backgroundImage = "";   // back on: drop the inline override so the CSS rule's var(--art-parchment...) shows again
    var k = bx.w / view.w;                                 // screen pixels to one drawn unit
    var vx = view.cx - view.w * (0.5 + OVERSCAN), vy = view.cy - h * (0.5 + OVERSCAN);   // the corner of the paper's sheet (the layer, overscan and all), in drawn units
    var t = PAPER_TILE * k, t2 = PAPER_TILE2 * k;
    var x = -vx * k, y = -vy * k;
    paper.style.backgroundSize = t2 + "px " + t2 + "px, " + t + "px " + t + "px";
    paper.style.backgroundPosition = (x + PAPER_SKEW[0] * k) + "px " + (y + PAPER_SKEW[1] * k) + "px, " + x + "px " + y + "px";
  }

  // PANNING BY MOVING A PICTURE (2026-12-11). Writing the viewBox makes the browser repaint the whole SVG, and the terrain in it was one 7106 x 4628 picture
  // (OVERWORLD_RASTER), resampled on every repaint: that was the lag on a drag or a wheel zoom. So a drag or a wheel zoom (live) does not touch the viewBox: the
  // layer holding the svg and the paper (.ow-layer, will-change: transform, its own GPU layer) is moved and scaled by a CSS transform, which moves the picture
  // already painted. When the gesture ends the view is COMMITTED: the viewBox is written once for where the player ended up, and the transform is cleared.
  // The layer is larger than the frame by OVERSCAN of the frame on every side, drawn too, so a drag has ground to show before it runs out. A gesture that
  // would show past the layer's edge, or zoom in past 3x (the painted picture would go soft), commits there and then and carries on from the new drawing.
  // The labels scale with the picture until the commit, which is the one thing a player could notice.
  var OVERSCAN = 0.5;
  function applyView(live) {
    var bx = box();
    if (!bx || !view) return;
    var d = bx.layer.owDrawn;
    if (live && d && d.bw === bx.w && d.bh === bx.h) {
      var s = d.w / view.w, ppu = bx.w / d.w;
      var tx = -(view.cx - d.cx) * ppu * s, ty = -(view.cy - d.cy) * ppu * s, half = (1 + 2 * OVERSCAN) * s / 2;
      if (s <= 3 && Math.abs(tx) + bx.w / 2 <= half * bx.w && Math.abs(ty) + bx.h / 2 <= half * bx.h) {
        bx.layer.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + s + ")";
        return;
      }
    }
    var h = view.w * (bx.h / bx.w), fw = view.w * (1 + 2 * OVERSCAN), fh = h * (1 + 2 * OVERSCAN);
    bx.el.setAttribute("viewBox", (view.cx - fw / 2) + " " + (view.cy - fh / 2) + " " + fw + " " + fh);
    bx.layer.style.transform = "";
    bx.layer.owDrawn = { cx: view.cx, cy: view.cy, w: view.w, bw: bx.w, bh: bx.h };
    applyPaper(bx, h);
    drawTerrain(bx, fw, fh);
    var far = view.w > FAR_W;
    if (bx.el.classList.contains("ow-far") !== far) bx.el.classList.toggle("ow-far", far);
    // the price tags stay readable however far out the map is: past a point they stop shrinking with it (overworldmap.css .ow-tag)
    var ts = Math.max(1, 0.72 * view.w / bx.w).toFixed(2);
    if (bx.el.style.getPropertyValue("--ow-tag-scale") !== ts) bx.el.style.setProperty("--ow-tag-scale", ts);
    // a name written across the land gives way as you come close to it, when its letters would fill the view, and is left out from so far off that nobody could read it
    [].forEach.call(bx.el.querySelectorAll("[data-ow-letters]"), function (g) {
      var px = Number(g.getAttribute("data-ow-letters")) * bx.w / view.w, show = px < NAME_PX[0] ? 0 : Math.max(0, Math.min(1, (NAME_PX[2] - px) / (NAME_PX[2] - NAME_PX[1])));
      g.style.display = show ? "" : "none"; g.style.opacity = show;
    });
  }

  function zoomAt(factor, px, py, live) {
    var bx = box();
    if (!bx || !view) return;
    var b = bounds(), maxW = Math.max((b.maxX - b.minX + 200) * 1.6, (b.maxY - b.minY + 200) / (bx.h / bx.w) * 1.1, 1200);   // a tall map fits top to bottom, too
    var nw = Math.min(maxW, Math.max(MIN_W, view.w * factor)), h = view.w * (bx.h / bx.w);
    // keep the point under the cursor where it is: (px, py) are 0..1 across the picture
    var wx = view.cx - view.w / 2 + px * view.w, wy = view.cy - h / 2 + py * h;
    var nh = nw * (bx.h / bx.w);
    view = { cx: wx - px * nw + nw / 2, cy: wy - py * nh + nh / 2, w: nw };
    applyView(live);
  }

  // THE FEATURES ON THE MAP are not listed anywhere by hand. Each one is a named layer or group in an SVG under overworld-art/, and tools/gen_overworld_art.js writes
  // its name, kind and card text into window.OVERWORLD_ART beside its paths, all taken from Inkscape's Object Properties. So drawing a new wood, range
  // or coast needs no code at all: draw it, name the layer, fill in Title and Description, run the tool. overworld-data.js FEATURES stays as an override for the rare
  // case where a field has to be set from the game rather than the drawing; anything it names by the same key wins.
  function featureList() {
    var art = window.OVERWORLD_ART || {}, over = {}, out = [];
    var hand = OW.features || [];
    hand.forEach(function (h) { over[h.art || h.id] = h; });
    Object.keys(art).forEach(function (key) {
      var a = art[key] || {}, f = over[key] || {};
      out.push({
        id: f.id || key, art: key,
        name: f.name || a.name || key,
        kind: f.kind || a.kind || "area",
        info: f.info || a.info || "",
        line: f.line || a.line || "",
        width: f.width || a.width || null,
        noclick: a.noclick === true,
        decor: a.decor === true && !over[key]
      });
    });
    return out;
  }

  /* ---------------------------------------------------------------- drawing */

  // THE TERRAIN IN SQUARES (2026-12-26). It used to be one <image> of the whole map, and the browser unpacked all of it (250 MB, two seconds) to show one corner, again on most openings.
  // So the art comes cut into squares, and only those the drawn layer touches are in the page. When the map is zoomed out past what the small whole picture (far) can show crisply,
  // that is drawn instead. Called at each commit of the view (applyView); a picture already there and still wanted is left alone, so a drag never makes it blink.
  // decoding=sync: the new view waits for its squares and appears whole.
  function drawTerrain(bx, fw, fh) {
    var g = bx.el.querySelector(".ow-raster"), rs = window.OVERWORLD_RASTER;
    if (!g || !rs) return;
    var want = {}, sharp = bx.w / view.w * SCALE / rs.unit * (window.devicePixelRatio || 1);   // screen pixels to one unit of the art
    if (rs.wash) want.wash = rs;
    if (sharp <= rs.farScale) want.far = rs;
    else {
      // the drawn layer's rectangle, turned back out of the player's quarter turns and into the art's units
      var c = [[view.cx - fw / 2, view.cy - fh / 2], [view.cx + fw / 2, view.cy + fh / 2]].map(function (p) {
        var x = p[0], y = p[1]; for (var i = 0; i < rot; i++) { var t = x; x = y; y = -t; }
        return [x * rs.unit / SCALE, y * rs.unit / SCALE];
      });
      var x0 = Math.min(c[0][0], c[1][0]), x1 = Math.max(c[0][0], c[1][0]), y0 = Math.min(c[0][1], c[1][1]), y1 = Math.max(c[0][1], c[1][1]);
      var cols = Math.ceil(rs.pw / rs.tile), ux = rs.w / rs.pw, uy = rs.h / rs.ph;
      rs.tiles.forEach(function (src, i) {
        if (!src) return;
        var px = (i % cols) * rs.tile, py = Math.floor(i / cols) * rs.tile;
        var q = { x: rs.x + px * ux, y: rs.y + py * uy, w: Math.min(rs.tile, rs.pw - px) * ux, h: Math.min(rs.tile, rs.ph - py) * uy };
        if (q.x < x1 && q.x + q.w > x0 && q.y < y1 && q.y + q.h > y0) want[i] = q;
      });
      if (Object.keys(want).length > MAX_TILES + 1) { want = { far: rs }; if (rs.wash) want.wash = rs; }
    }
    // Going from the squares to the whole picture or back, the old stays until all of the new has loaded, then they change places in one step: otherwise the land vanishes for a moment.
    var olds = [].filter.call(g.childNodes, function (im) { return !want[im.getAttribute("data-k")]; }), far = !!want.far;
    var swap = olds.some(function (im) { return !im.owWaits && (im.getAttribute("data-k") === "far") !== far; });
    var settle = function () {
      g.owReady = null;
      [].slice.call(g.childNodes).forEach(function (im) { if (olds.indexOf(im) >= 0) g.removeChild(im); else { im.owWaits = false; im.style.visibility = ""; } });
    };
    g.owReady = swap ? function () { if ([].every.call(g.childNodes, function (im) { return im.owLoaded || olds.indexOf(im) >= 0; })) settle(); } : null;
    [].forEach.call(g.childNodes, function (im) { delete want[im.getAttribute("data-k")]; });
    if (!swap) settle();
    Object.keys(want).forEach(function (k) {
      var im = document.createElementNS("http://www.w3.org/2000/svg", "image"), q = want[k];
      im.setAttribute("data-k", k); im.setAttribute("decoding", "sync"); im.setAttribute("preserveAspectRatio", "none");
      ["x", "y"].forEach(function (a) { im.setAttribute(a, q[a]); }); im.setAttribute("width", q.w); im.setAttribute("height", q.h);
      if (swap) { im.owWaits = true; im.style.visibility = "hidden"; }
      im.onload = im.onerror = function () { im.owLoaded = true; if (g.owReady) g.owReady(); };
      im.setAttribute("href", artUrl(rs, k));
      g.insertBefore(im, k === "wash" ? g.firstChild : null);   // the tint lies under the rest
    });
    if (g.owReady) g.owReady();
  }
  // A picture's address, made once each: a blob: URL is a short string the browser can look up in its image cache, where a data: URI would be parsed again each time.
  // If a blob cannot be made the data: URI itself is used, which is slower but identical to look at. k is "wash" (the tint of the ocean), "far" or the number of a square.
  var artUrls = {};
  function artUrl(rs, k) { return artUrls[k] || (artUrls[k] = blobUrl(rs[k] || rs.tiles[k])); }
  function blobUrl(src) {
    try {
      var bin = window.atob(src.slice(src.indexOf(",") + 1)), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return window.URL.createObjectURL(new window.Blob([bytes], { type: "image/webp" }));
    } catch (e) { return src; }
  }

  function tokenSize(n) { return n.kind === "city" ? 26 : (n.kind === "town" ? 22 : ((n.kind === "village" || n.kind === "fort") ? 18 : 15)); }
  function svg(here, sel) {
    var ids = shownIds(), onRoute = {}, defs = "";
    if (sel && sel !== here) {
      var r = OW.route(here, sel);
      for (var i = 0; i < r.path.length - 1; i++) { onRoute[r.path[i] + ">" + r.path[i + 1]] = true; onRoute[r.path[i + 1] + ">" + r.path[i]] = true; }
    }
    var out = "";
    // Features first, so the roads and tiles sit on top of them. The art is drawn in its own units (130 to a map unit), so the group scales it to the panel and turns it with the map (a quarter turn
    // is rotate(90), the same turn P() gives a tile); the paths come straight from the SVG file (tools/gen_overworld_art.js). The Terrain button (controls(),
    // below) skips this whole block: the drawn art is the heaviest thing the map paints, so switching it off is the one lever that can tell GPU-bound jank apart from everything else.
    // THE RASTER (2026-11-19). Every feature that is scenery or "Click: off" is drawn into ONE transparent WebP by tools/gen_overworld_art.js, from the same paths and the same
    // CSS the loop below used to apply live, and laid here as pictures: the GPU moves a picture on a pan or zoom instead of re-rasterising ~1.4 MB of path data every
    // frame (about a third of the frame time in a headless comparison). Such a feature has art.baked and no paths. The names over it come from mapNames(). A clickable feature
    // would keep its paths and be drawn as before, on top of the picture.
    if (terrainOn && window.OVERWORLD_RASTER) {
      var rs = window.OVERWORLD_RASTER;
      out += "<g class=\"ow-decor ow-raster\" aria-hidden=\"true\" transform=\"rotate(" + (90 * rot) + ") scale(" + (SCALE / rs.unit) + ")\"></g>";   // drawTerrain() fills it, once the view is known
    }
    if (terrainOn) featureList().forEach(function (f) {
      var art = (window.OVERWORLD_ART || {})[f.art];
      if (!art) return;
      if (art.baked) return;
            // scenery, and a feature with "Click: off" in its Description, take no part in any of it: no data-ow-feature for the click handler to find, no tabindex to tab onto,
      // no aria-label to read out, and the CSS takes its pointer away as well, so it cannot even swallow a hover meant for the map underneath it.
      var inert = f.decor || f.noclick;
      var open = inert
        ? "<g class=\"ow-feature ow-decor ow-f-" + esc(f.kind) + "\" aria-hidden=\"true\" transform=\"rotate(" + (90 * rot) + ") scale(" + (SCALE / art.unit) + ")\">"
        : "<g class=\"ow-feature ow-f-" + esc(f.kind) + (selectedFeature === f.id ? " ow-feature-sel" : "") + "\" data-ow-feature=\"" + esc(f.id) + "\" tabindex=\"0\" role=\"button\" aria-label=\"" + esc(f.name) + "\" transform=\"rotate(" + (90 * rot) + ") scale(" + (SCALE / art.unit) + ")\">";
      var drawPath = function (p) {
        // "Width: n" in the feature's Description overrides the kind's own stroke-width (overworldmap.css .ow-f-coast and so on) for its plain paths only --
        // the wash (never stroked) and ridge lines (always thinner than the feature they sit on) keep their own fixed look regardless.
        var sw = (f.width && !p.c) ? " style=\"stroke-width:" + f.width + "px\"" : "";
        return "<path d=\"" + esc(p.d) + "\"" + (p.c ? " class=\"" + esc(p.c) + "\"" : "") + (p.t ? " transform=\"" + esc(p.t) + "\"" : "") + sw + "/>";
      };
      var plain = [], special = [];
      art.paths.forEach(function (p) { (p.c ? special : plain).push(p); });
      out += open;
      // Two or three plain paths of the same feature (three traced peaks, a wood drawn as separate stands) often overlap at their edges, and each one now carries
      // its own fill-opacity (overworldmap.css .ow-fillgrp path, 2026-11-13) rather than the group as a whole: an overlap darkens a little where paths meet,
      // traded on purpose for not forcing the browser to render the group to its own offscreen surface on every repaint (a real, per-frame GPU cost).
      if (plain.length) out += "<g class=\"ow-fillgrp\">" + plain.map(drawPath).join("") + "</g>";
      out += special.map(drawPath).join("") + "</g>";
    });
    if (terrainOn) out += mapNames();
    // Rectangles the "10 mi" labels must keep clear of: every town circle and every name (as drawn below), then the labels already placed. None of this runs
    // with the Miles button off: nothing it computes is used for anything but placing that text, so the whole search (it runs once per edge, against every
    // rectangle already placed, so cost grows with both) is skipped along with the text itself.
    var taken = [], tags = tradeTags();
    if (milesOn) Object.keys(tags).forEach(function (id) { var n = OW.nodes[id], pp = P(n), big = tokenSize(n), w = tagWidth(tags[id]) / 2; taken.push([pp.x - w, pp.y - big - 33, pp.x + w, pp.y - big - 11]); });
    if (milesOn) ids.forEach(function (id) {
      var n = OW.nodes[id], pp = P(n), big = n.kind === "city" ? 26 : (n.kind === "town" ? 22 : ((n.kind === "village" || n.kind === "fort") ? 18 : 15)), half = String(n.name).length * 4.6 + 6;
      taken.push([pp.x - big - 9, pp.y - big - 9, pp.x + big + 9, pp.y + big + 9]);
      taken.push([pp.x - half, pp.y + big + 4, pp.x + half, pp.y + big + 28]);
    });
    function hits(r) { return taken.some(function (t) { return r[0] < t[2] && r[2] > t[0] && r[1] < t[3] && r[3] > t[1]; }); }
    OW.edges.forEach(function (e) {
      if (!OW.isShown(e[0]) || !OW.isShown(e[1])) return;
      var lockedEdge = (!OW.isOpen(e[0]) || !OW.isOpen(e[1]));
      var a = OW.nodes[e[0]], b = OW.nodes[e[1]], hot = onRoute[e[0] + ">" + e[1]];
      var pa = P(a), pb = P(b), terrain = e[3] || "road";
      out += "<line class=\"ow-edge" + (terrain !== "road" ? " ow-edge-" + terrain : "") + (lockedEdge ? " ow-edge-locked" : "") + (hot ? " ow-edge-route" : "") + "\" data-ow-e=\"" + esc(e[0] + ">" + e[1]) + "\" x1=\"" + pa.x + "\" y1=\"" + pa.y + "\" x2=\"" + pb.x + "\" y2=\"" + pb.y + "\"/>";
      if (lockedEdge) return;
      if (!milesOn) return;
      // Try the middle of the leg first, then other spots along it, above the line and then below. A near-vertical leg can have no clear vertical position at all, so its last candidates move out to either side of the line.
      var label = String(e[2]) + " mi", w = label.length * 4.2 + 4, pick = null;
      [0.5, 0.4, 0.6, 0.3, 0.7, 0.25, 0.75].some(function (t) {
        return [-14, 22].some(function (dy) {
          var mx = pa.x + (pb.x - pa.x) * t, my = pa.y + (pb.y - pa.y) * t + dy, r = [mx - w, my - 13, mx + w, my + 4];
          if (hits(r)) return false;
          pick = { x: mx, y: my, r: r };
          return true;
        });
      });
      if (!pick) {
        var vx = pb.x - pa.x, vy = pb.y - pa.y, len = Math.sqrt(vx * vx + vy * vy);
        if (len) {
          [0.5, 0.6, 0.7, 0.4, 0.3].some(function (t) {
            return [-24, 24, -38, 38].some(function (side) {
              var mx = pa.x + vx * t - vy * side / len, my = pa.y + vy * t + vx * side / len, r = [mx - w, my - 13, mx + w, my + 4];
              if (hits(r)) return false;
              pick = { x: mx, y: my, r: r };
              return true;
            });
          });
        }
      }
      if (!pick) { var fx = (pa.x + pb.x) / 2, fy = (pa.y + pb.y) / 2 - 14; pick = { x: fx, y: fy, r: [fx - w, fy - 13, fx + w, fy + 4] }; }
      taken.push(pick.r);
      out += "<text class=\"ow-miles\" x=\"" + pick.x + "\" y=\"" + pick.y + "\" text-anchor=\"middle\">" + label + "</text>";
    });
    ids.forEach(function (id, k) {
      var n = OW.nodes[id], pp = P(n), x = pp.x, y = pp.y, big = n.kind === "city" ? 26 : (n.kind === "town" ? 22 : ((n.kind === "village" || n.kind === "fort") ? 18 : 15));
      out += "<g class=\"ow-node ow-k-" + esc(n.kind) + (!OW.isOpen(id) ? " ow-locked" : "") + (id === here ? " ow-here" : "") + (id === sel ? " ow-sel" : "") + "\" data-ow-tile=\"" + esc(id) + "\" tabindex=\"0\" role=\"button\" aria-label=\"" + esc(n.name) + "\">";
      if (id === here) out += "<circle class=\"ow-ring\" cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + (big + 9) + "\"/>";
      if (id !== here) out += "<circle class=\"ow-selring\" cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + (big + 7) + "\"/>";
      var isFort = n.kind === "fort", wild = wildShape(n.kind, x, y, big);
      if (isFort) out += "<rect class=\"ow-dot\" x=\"" + (x - big) + "\" y=\"" + (y - big) + "\" width=\"" + (big * 2) + "\" height=\"" + (big * 2) + "\" rx=\"4\"/>";
      else if (wild) out += "<path class=\"ow-dot\" d=\"" + wild + "\"/>" + (n.kind === "cave" ? "<path class=\"ow-mouth\" d=\"" + caveMouth(x, y, big) + "\"/>" : "");
      else out += "<circle class=\"ow-dot\" cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + big + "\"/>";
      if (n.also && KIND_NAME[n.also]) out += "<circle class=\"ow-alsoring ow-a-" + esc(n.also) + "\" cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + (big + 4) + "\"/>";
      if (n.image) {
        // a picture cropped to the token's shape (round, or square for a fort/castle), over the colour (which stays as the edge and the fallback)
        if (isFort) defs += "<clipPath id=\"ow-clip-" + k + "\"><rect x=\"" + (x - big + 1.5) + "\" y=\"" + (y - big + 1.5) + "\" width=\"" + (big * 2 - 3) + "\" height=\"" + (big * 2 - 3) + "\" rx=\"3\"/></clipPath>";
        else if (wild) defs += "<clipPath id=\"ow-clip-" + k + "\"><path d=\"" + wildShape(n.kind, x, y, big - 1.5) + "\"/></clipPath>";
        else defs += "<clipPath id=\"ow-clip-" + k + "\"><circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"" + (big - 1.5) + "\"/></clipPath>";
        out += "<image class=\"ow-img\" href=\"" + esc(n.image) + "\" x=\"" + (x - big) + "\" y=\"" + (y - big) + "\" width=\"" + big * 2 + "\" height=\"" + big * 2 + "\" preserveAspectRatio=\"xMidYMid slice\" clip-path=\"url(#ow-clip-" + k + ")\"/>";
      }
      var cCount = tileContractCount(statsNow(), id);
      if (cCount > 0) {
        var px = x + big * 0.78, py = y - big * 0.78;
        out += "<g class=\"ow-quest-pin\" aria-label=\"" + cCount + " active contract" + (cCount === 1 ? "" : "s") + "\"><polygon points=\"" + px + "," + (py - 8) + " " + (px + 8) + "," + py + " " + px + "," + (py + 8) + " " + (px - 8) + "," + py + "\"/></g>";
      }
      // The player's pitched camp (PRISONER_CAMP_PLAN.md, Phase A): a tent at the token's lower left, until it is struck or falls apart.
      if (campHere(statsNow(), id)) out += "<text class=\"ow-camp-pin\" x=\"" + (x - big * 0.85) + "\" y=\"" + (y + big * 0.95) + "\" text-anchor=\"middle\" aria-label=\"Your camp\">⛺</text>";
      // The horse left on this tile (calendar.txt horse_leave): a horse at the token's lower right, until the player comes back for it.
      var pinV = mountViews(statsNow()).filter(function (v) { return horseHere(v, id); })[0];
      if (pinV) out += "<text class=\"ow-camp-pin\" x=\"" + (x + big * 0.85) + "\" y=\"" + (y + big * 0.95) + "\" text-anchor=\"middle\" aria-label=\"Your " + esc(mountWords(pinV).noun) + "\">\uD83D\uDC0E</text>";
      out += "<text class=\"ow-name\" x=\"" + x + "\" y=\"" + (y + big + 20) + "\" text-anchor=\"middle\">" + esc(n.name) + "</text></g>";
    });
    // the price tags last, so no name or token covers one
    Object.keys(tags).forEach(function (id) {
      var t = tags[id], n = OW.nodes[id], pp = P(n), w = tagWidth(t), top = pp.y - tokenSize(n) - 33;
      out += "<g class=\"ow-tag " + t.cls + (t.heard ? " ow-tag-heard" : "") + "\" opacity=\"" + t.fade.toFixed(2) + "\"><rect x=\"" + (pp.x - w / 2) + "\" y=\"" + top + "\" width=\"" + w + "\" height=\"22\" rx=\"4\"/><text x=\"" + pp.x + "\" y=\"" + (top + 16) + "\" text-anchor=\"middle\">" + (t.word ? "<tspan class=\"ow-tag-word\">!</tspan>" + (t.text ? " " : "") : "") + esc(t.text) + "</text></g>";
    });
    return "<svg class=\"ow-svg\" role=\"img\" aria-label=\"Map of the road\"><defs>" + defs + "</defs>" + out + "</svg>";
  }

  // The card for a drawn feature: what it is, and the one line that says what it means for travel. No travel button: nothing routes through one.
  function featureCard(f) {
    var html = "<div class=\"ow-card\">";
    html += "<div class=\"ow-card-head\"><i class=\"ow-key ow-f-" + esc(f.kind) + "-key\"></i><b>" + esc(f.name) + "</b></div>";
    html += "<div class=\"ow-card-sub\">" + esc(FEATURE_KIND[f.kind] || f.kind) + "</div>";
    if (f.info) html += "<p>" + esc(f.info) + "</p>";
    if (f.line) html += "<div class=\"ow-card-warn\">" + esc(f.line) + "</div>";
    html += "<button type=\"button\" class=\"ow-btn\" data-ow-act=\"unpick\">Back to where I stand</button>";
    return html + "</div>";
  }
  function featureById(id) { var r = null; featureList().forEach(function (f) { if (f.id === id) r = f; }); return r; }

  // What the player remembers of the prices at a tile they are weighing a trip to (trade.js townNews): how old the news is, what their cargo fetched there, and what was cheap
  // there that another market they know of pays more for. Nothing for a tile whose market they have no word of.
  // THE PRICE TAGS (2026-12-23). One tag over each tile the player has price news of: the profit on the goods worth selling there (never a loss: nobody has to sell), or, with nothing to gain,
  // how old the news is. A tag fades as its news ages, and has a broken edge when the prices were only heard. Two markets on one tile: the better.
  function tradeTags() {
    var all = (tradeOn && window.TradePanel && window.TradePanel.mapNews) ? window.TradePanel.mapNews() : {}, out = {};
    var word = tradeOn ? tradeWord() : {};
    Object.keys(all).forEach(function (id) {
      if (!OW.nodes[id] || !all[id].length) return;
      var m = all[id].slice().sort(function (a, b) { return b.profit - a.profit || a.age - b.age; })[0];
      out[id] = { text: m.profit > 0 ? m.profitText : (m.age === 0 ? "today" : m.age + "d ago"), cls: m.profit > 0 ? "ow-tag-up" : "ow-tag-age", heard: m.heard, age: m.age, fade: Math.max(0.5, 1 - m.age / 40) };
    });
    // news of a town puts a "!" in its tag, or stands alone when its prices have been forgotten
    Object.keys(word).forEach(function (id) {
      if (!OW.nodes[id]) return;
      if (!out[id]) out[id] = { text: "", cls: "ow-tag-age", heard: true, age: word[id][0].age, fade: Math.max(0.5, 1 - word[id][0].age / 40) };
      out[id].word = true;
    });
    return out;
  }
  function tradeWord() { return (window.TradePanel && window.TradePanel.mapWord) ? window.TradePanel.mapWord() : {}; }
  function tagWidth(t) { return (t.text.length + (t.word ? (t.text ? 2 : 1) : 0)) * 7.6 + 14; }

  // THE TRADE TAB (2026-12-23) on the card of a market tile, the one they stand on or one they might travel to: what they bought that is worth selling there, what is worth buying there, and what else of theirs it buys
  // (trade.js townNews). The tab is there only for a tile they have news of.
  var tradeTab = false, SELL_ROWS = 8, HAUL_ROWS = 8, ALSO_ROWS = 6;
  function tradeNews(id) { return (window.TradePanel && window.TradePanel.townNews) ? window.TradePanel.townNews(id) : []; }
  function ago(d) { return d === 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; }
  function tradeLines(news, word) {
    function row(name, val) { return "<div class=\"ow-card-line ow-trade-row\"><span>" + name + "</span><span>" + val + "</span></div>"; }
    function sub(text) { return "<div class=\"ow-card-line ow-trade-sub\">" + text + "</div>"; }
    function part(title, list, max, fn, none) {
      if (!list.length && !none) return "";
      return "<div class=\"ow-card-line ow-known-title\">" + title + "</div>" + (list.length ? list.slice(0, max).map(fn).join("") + (list.length > max ? sub("and " + (list.length - max) + " more") : "") : sub(none));
    }
    return (word.length ? "<div class=\"ow-trade\"><div class=\"ow-card-line ow-known-title\">Word on the street</div>" + word.map(function (w) { return "<div class=\"ow-card-line\">" + esc(w.text) + " <i>heard " + ago(w.age) + "</i></div>"; }).join("") + "</div>" : "") + news.map(function (m) {
      return "<div class=\"ow-trade\">" + sub((news.length > 1 ? esc(m.place) + ": prices " : "Prices ") + (m.heard ? "heard " : "seen ") + ago(m.age)) +
        part("Worth selling", m.sells, SELL_ROWS, function (c) { return row(esc(c.title) + " &times;" + c.n + (c.n < c.have ? " of " + c.have : ""), "<i>" + c.bid + " each</i> <b class=\"ow-up\">" + c.gain + "</b>"); }, "Nothing you bought.") +
        part("Worth buying", m.hauls, HAUL_ROWS, function (x) { return row(esc(x.title) + " <b>" + x.ask + "</b>", "<b class=\"ow-up\">" + x.bid + "</b> <i>at " + esc(x.place) + "</i>"); }, "Nothing you know a better price for.") +
        part("Also buys", m.also, ALSO_ROWS, function (c) { return row(esc(c.title) + (c.q > 1 ? " &times;" + c.q : ""), "<b>" + c.bid + "</b>"); }) + "</div>";
    }).join("");
  }
  // The one line the Place tab gives it: the best of the tile's markets.
  function tradeSummary(news, word) {
    if (!news.length) return "<div class=\"ow-card-line\"><b>Trade:</b> word heard " + (word[0].age === 0 ? "today" : word[0].age + "d ago") + ".</div>";
    var m = news.slice().sort(function (a, b) { return b.profit - a.profit || a.age - b.age; })[0];
    return "<div class=\"ow-card-line\"><b>Trade:</b> " + (m.profit > 0 ? "about " + m.profitText + ", " : "prices ") + (m.heard ? "heard " : "seen ") + (m.age === 0 ? "today" : m.age + "d ago") + ".</div>";
  }

  function card(here, sel, opts) {
    var show = sel || here, n = OW.nodes[show], html = "<div class=\"ow-card\">";
    // The card's actions are numbered in the order they are drawn: 1-9 press them and Space presses the first (cardActions and the keydown handler below read the same buttons).
    var hkN = 0;
    function hk() { hkN++; return hkN <= 9 ? "<span class=\"ow-hk\" aria-hidden=\"true\">" + hkN + "</span>" : ""; }
    var delivers = (show === here && opts.deliver && opts.deliver.length) ? opts.deliver : [];
    // Trade: on the tile the player stands on, and on one they can travel to, when they have news of its market. Where they stand the card opens on Place each time (cardTab), so its numbered
    // actions are there on arrival; on other tiles the Trade tab stays picked (tradeTab), so towns can be compared.
    var news = (show === here || (OW.isOpen(show) && OW.route(here, show).ok)) ? tradeNews(show) : null;
    var word = news ? (tradeWord()[show] || []) : [], trades = !!news && news.length + word.length > 0;
    var tab = "place";
    if (show === here) { if ((cardTab === "contracts" && delivers.length) || (cardTab === "trade" && trades)) tab = cardTab; }
    else if (trades && tradeTab) tab = "trade";
    html += "<div class=\"ow-card-head\"><i class=\"ow-key ow-k-" + esc(n.kind) + "\"></i><b>" + esc(n.name) + "</b></div>";
    html += "<div class=\"ow-card-sub\">" + esc((KIND_NAME[n.kind] || n.kind) + (n.also && KIND_NAME[n.also] ? " and " + KIND_NAME[n.also].toLowerCase() : "")) + " &middot; " + esc((OW.territories[n.territory] || {}).name || "") + "</div>";
    var tabs = [["place", "Place"]];
    if (trades) tabs.push(["trade", "Trade"]);
    if (delivers.length) tabs.push(["contracts", "Contracts <span class=\"ow-tab-badge\">" + delivers.length + "</span>"]);
    if (tabs.length > 1) {
      html += "<div class=\"ow-tabs\" role=\"tablist\">" + tabs.map(function (b) {
        return "<button type=\"button\" role=\"tab\" class=\"ow-tab ow-tab-" + b[0] + (tab === b[0] ? " active" : "") + "\" aria-selected=\"" + (tab === b[0]) + "\" data-ow-act=\"tab-" + b[0] + "\">" + b[1] + "</button>";
      }).join("") + "</div>";
    }
    if (show === here && tab === "contracts") {
      html += "<div class=\"ow-card-line ow-known-title\">Active contracts here</div>";
      delivers.forEach(function (d, i) {
        html += "<button type=\"button\" class=\"ow-btn ow-deliver\" data-ow-act=\"deliver\" data-ow-i=\"" + i + "\">" + hk() + esc(d.text.replace(/\.$/, "")) + "</button>";
      });
      return html + "</div>";
    }
    if (show === here && tab === "trade") return html + tradeLines(news, word) + "</div>";
    var head = html;   // the Trade tab carries only this, the distance, the prices and the Travel button
    html += "<p>" + esc((!OW.isOpen(show) && n.lockedInfo) ? n.lockedInfo : n.info) + "</p>";
    var cs = campStash(statsNow());
    if (campHere(statsNow(), show)) html += "<div class=\"ow-card-line\">Your camp is pitched here." + (cs.n > 0 ? " Its stash holds " + esc(cs.list) + "." : "") + "</div>" + (cs.n > 0 ? "<div class=\"" + (cs.left <= 2 ? "ow-card-warn" : "ow-card-line") + "\">Left alone, it stands " + campLeftText(cs.left) + ".</div>" : "");
    else if (show === here && cs.n > 0 && cs.left <= 2) html += "<div class=\"ow-card-warn\">Your camp at " + esc((OW.nodes[statsNow().camp_tile] || {}).name || "") + " stands " + campLeftText(cs.left) + ", with its stash.</div>";
    mountViews(statsNow()).forEach(function (hs) {
      var holdWarn = holdWarnOf(hs);
      if (horseHere(hs, show)) html += "<div class=\"" + (holdWarn ? "ow-card-warn" : "ow-card-line") + "\">" + horseLine(hs, show) + "</div>";
      else if (show === here && holdWarn) html += "<div class=\"ow-card-warn\">The " + esc(mountWords(hs).kept) + " at " + esc((OW.nodes[hs.horse_at] || {}).name || "") + " sells " + esc(String(hs.horse_name || "your " + mountWords(hs).noun)) + (OW.horseHoldLeft(hs) <= 0 ? " after today." : " after tomorrow.") + "</div>";
    });
    if (n.water) html += "<div class=\"ow-card-line\">Fresh water here: " + esc(n.water) + ".</div>";
    if (show === here) {
      html += "<div class=\"ow-card-line\">You are here.</div>";
      if (opts.enter) html += "<button type=\"button\" class=\"ow-btn\" data-ow-act=\"enter\">" + hk() + esc(opts.enter.text.replace(/\.$/, "")) + "</button>";
      // The tile's other options: the places to go in to under "Known places", and the ones about the player's mounts (collect, board, lead, send for,
      // search, whistle: each names one of them, or says "mount") under "Your mounts". data-ow-i stays the option's own index.
      if (opts.direct && opts.direct.length) {
        var mnames = mountViews(statsNow()).map(function (v) { return String(v.horse_name || ""); }).filter(function (x) { return x; });
        var isMount = function (d) { return /\bmounts?\b/i.test(d.text) || mnames.some(function (nm) { return d.text.indexOf(nm) >= 0; }); };
        var groups = [["Known places", false], ["Your mounts", true]];
        groups.forEach(function (g) {
          var rows = opts.direct.map(function (d, i) { return { d: d, i: i }; }).filter(function (x) { return isMount(x.d) === g[1]; });
          if (!rows.length) return;
          html += "<div class=\"ow-card-line ow-known-title\">" + g[0] + "</div>";
          rows.forEach(function (x) { html += "<button type=\"button\" class=\"ow-btn ow-direct\" data-ow-act=\"direct\" data-ow-i=\"" + x.i + "\">" + hk() + esc(x.d.text) + "</button>"; });
        });
      }
      if (opts.camp) html += "<div class=\"ow-card-line\">Make camp here to sleep, rest, eat or drill.</div><button type=\"button\" class=\"ow-btn\" data-ow-act=\"camp\">" + hk() + "Make camp</button>";
      if (opts.dawn) html += "<button type=\"button\" class=\"ow-btn\" data-ow-act=\"dawn\">" + hk() + esc(opts.dawn.text.replace(/^Make camp and /, "").replace(/\.\s*(\[~?)/, " $1").replace(/^s/, "S")) + "</button>";
    } else {
      var remoteContracts = tileContractCount(statsNow(), show);
      if (remoteContracts > 0) {
        html += "<div class=\"ow-card-pending\">Active here: <b>" + remoteContracts + " contract" + (remoteContracts === 1 ? "" : "s") + "</b>.</div>";
      }
      if (!OW.isOpen(show)) {
        html += "<div class=\"ow-card-warn\">" + esc(n.lockedText || ("The way to " + n.name + " is not open to you yet.")) + "</div>";
        return html + "</div>";
      }
      var r = OW.route(here, show);
      if (r.ok) {
        var plan = travelPlan(here, show);
        var modeNote = plan.mounted ? ", riding" : (plan.leadingStock || plan.towing ? ", on foot" : "");
        var goButton;   // the foot of both tabs
        if (plan.stuck) goButton = "<div class=\"ow-card-warn\">You carry more than twice what you can bear (" + esc(window.InventoryPanel.fmtLoad(plan.load.total)) + " of " + esc(window.InventoryPanel.fmtLoad(plan.load.capacity)) + "). Drop, stow or sell some of it before you set out.</div>";
        else goButton = "<button type=\"button\" class=\"ow-btn ow-go\" data-ow-act=\"go\">Travel to " + esc(n.name) + "</button>";
        var distance = "<div class=\"ow-card-line\"><b>" + r.miles + " miles</b>, " + esc(OW.duration(plan.minutes).replace("a day and a half", "1.5 days").replace(" and a half days", ".5 days")) + modeNote + ".</div>";
        if (tab === "trade") return head + distance + tradeLines(news, word) + goButton + "</div>";
        html += distance;
        // ground that is not road, by terrain: how far it runs and how much slower it is (a mile of it takes this many road miles' time)
        var rough = {};
        r.legs.forEach(function (l) { if (l.terrain && l.terrain !== "road") rough[l.terrain] = (rough[l.terrain] || 0) + l.miles; });
        Object.keys(rough).forEach(function (t) {
          var T = (OW.terrains || {})[t] || { name: t, pace: 100 };
          html += "<div class=\"ow-card-warn\">" + rough[t] + " mile" + (rough[t] === 1 ? "" : "s") + " of " + esc(T.name) + ": " + (T.pace === 200 ? "twice as slow as a road" : (T.pace === 100 ? "walked at road pace" : (T.pace + "% of a road mile's time"))) + ".</div>";
        });
        // the toll at Fellgate or Stonewatch on a horse the player owns, once a day (overworld-data.js TOLLS; overworld.txt ow_travel charges it)
        var ts = statsNow(), toll = truthy(ts.has_horse) ? OW.tollOn(here, show) : null;
        if (toll && num(ts[toll.day]) === num(ts.campaign_day)) toll = null;
        if (toll) {
          var purse = num(ts.gold) * 100 + num(ts.silver) * 10 + num(ts.copper);
          html += purse >= toll.fee ? "<div class=\"ow-card-line\">Toll at " + esc(toll.gate) + ": " + toll.fee + "c for the " + esc(mountWords(ts).noun) + ".</div>"
            : "<div class=\"ow-card-warn\">Toll at " + esc(toll.gate) + ": " + toll.fee + "c for the " + esc(mountWords(ts).noun) + ", more than you have. The gate will turn you back.</div>";
        }
        html += "<div class=\"ow-card-line\"><b>Arrive:</b> " + esc(arrivalDate(statsNow(), plan.arrivalDayOffset) + ", " + clockText(plan.arrivalMinute)) + ".</div>";
        if (trades) html += tradeSummary(news, word);
        if (plan.duskMiles) html += "<div class=\"ow-card-warn\">" + plan.duskMiles + " mile" + (plan.duskMiles === 1 ? "" : "s") + " at dusk: slower pace.</div>";
        if (plan.nightMiles) html += "<div class=\"ow-card-warn\">" + plan.nightMiles + " mile" + (plan.nightMiles === 1 ? "" : "s") + " in darkness: slow night pace.</div>";
        if (plan.nightStops) html += "<div class=\"ow-card-warn\">" + (nightLight(statsNow()) ? "Poor visibility: halt until daylight." : "No light: you'll halt until daylight.") + "</div>";
        if (plan.loadPct > 0 && !plan.stuck) html += "<div class=\"ow-card-warn\">Overloaded: " + plan.loadPct + "% longer, more tiring.</div>";
        outlook(plan.minutes, plan.loadPct).forEach(function (w) { html += "<div class=\"ow-card-warn\">" + esc(w) + "</div>"; });
        html += goButton;
      } else {
        html += "<div class=\"ow-card-warn\">There is no road from here to " + esc(n.name) + ".</div>";
      }
    }
    return html + "</div>";
  }

  function legend() {
    return "<div class=\"ow-legend\">" + Object.keys(KIND_NAME).map(function (k) { return "<span><i class=\"ow-key ow-k-" + k + "\"></i> " + KIND_NAME[k] + "</span>"; }).join("") +
      "<span class=\"ow-spacer\"></span><span class=\"ow-hint\">Drag to move, scroll to zoom, click a tile and press Space to travel.</span></div>";
  }

  // A compass in the corner: the needle points to north, from the map's own bearing (Overworld.north) and the quarter turns the player has made.
  function compass() {
    var a = ((Number(OW.north) || 0) + rot * 90) % 360;
    return "<div class=\"ow-compass\" title=\"North\" aria-label=\"Compass, north is marked N\"><svg viewBox=\"-36 -36 72 72\" width=\"58\" height=\"58\"><circle r=\"25\" class=\"ow-comp-ring\"/><g transform=\"rotate(" + a + ")\"><polygon points=\"0,-21 6,2 0,-3 -6,2\" class=\"ow-comp-n\"/><polygon points=\"0,21 5,2 0,5 -5,2\" class=\"ow-comp-s\"/><text class=\"ow-comp-t\" text-anchor=\"middle\" dominant-baseline=\"central\" transform=\"translate(0,-31) rotate(" + (-a) + ")\">N</text></g></svg></div>";
  }

  function controls() {
    return "<div class=\"ow-ctl\"><button type=\"button\" data-ow-act=\"expand\" aria-pressed=\"" + expanded + "\" title=\"" + (expanded ? "Return map to story frame (Esc)" : "Expand map to full width") + "\" aria-label=\"" + (expanded ? "Collapse map" : "Expand map") + "\">" + (expanded ? "&#x2921;" : "&#x2922;") + "</button>" +
      "<button type=\"button\" data-ow-act=\"zoomin\" title=\"Zoom in\" aria-label=\"Zoom in\">+</button><button type=\"button\" data-ow-act=\"zoomout\" title=\"Zoom out\" aria-label=\"Zoom out\">&minus;</button>" +
      "<button type=\"button\" data-ow-act=\"rotate\" title=\"Turn the map a quarter turn\" aria-label=\"Turn the map\">&#8635;</button><button type=\"button\" data-ow-act=\"center\" title=\"Back to you (M)\" aria-label=\"Centre on you\">Me</button><button type=\"button\" data-ow-act=\"fit\" title=\"Show the whole map\" aria-label=\"Show the whole map\">All</button>" +
      "<button type=\"button\" data-ow-act=\"terrain\" aria-pressed=\"" + terrainOn + "\" title=\"Show or hide the drawn terrain and the parchment texture, for a plainer, lighter map\" aria-label=\"Art\">Art</button>" +
      "<button type=\"button\" data-ow-act=\"miles\" aria-pressed=\"" + milesOn + "\" title=\"Show or hide the mile labels along the roads\" aria-label=\"Miles\">Mi</button>" +
      "<button type=\"button\" data-ow-act=\"trade\" aria-pressed=\"" + tradeOn + "\" title=\"Show or hide what your load should make at each market you have prices for\" aria-label=\"Trade\">Tr</button></div>";
  }

  function build(opts) {
    var here = statsNow().ow_pos;
    if (!OW.nodes[here]) return "";
    var sel = selected && OW.nodes[selected] ? selected : null;
    var feat = selectedFeature ? featureById(selectedFeature) : null;
    return "<div class=\"ow-main\"><div class=\"ow-mapbox\"><div class=\"ow-layer\"><div class=\"ow-paper\"></div>" + svg(here, sel) + "</div>" + compass() + controls() + "</div>" + (feat ? featureCard(feat) : card(here, sel, opts)) + "</div>" + legend();
  }

  // A CLICK THAT ONLY PICKS (2026-12-11). Picking a tile or a feature, or changing the card's tab, changes nothing about the drawn map but which tile is ringed, which roads
  // are the route and which feature is lit. So scan() keeps the svg and calls this to move those marks and redraw the card alone: rewriting the whole map (the terrain
  // picture, every road, the mileage placement) on every click was the slow part of a click. Everything else that changes goes through build() as before.
  function patchSelection(svgEl, opts) {
    var here = statsNow().ow_pos, sel = selected && OW.nodes[selected] ? selected : null, onRoute = {};
    if (sel && sel !== here) {
      var r = OW.route(here, sel);
      for (var i = 0; i < r.path.length - 1; i++) { onRoute[r.path[i] + ">" + r.path[i + 1]] = true; onRoute[r.path[i + 1] + ">" + r.path[i]] = true; }
    }
    [].forEach.call(svgEl.querySelectorAll("[data-ow-e]"), function (l) { l.classList.toggle("ow-edge-route", !!onRoute[l.getAttribute("data-ow-e")]); });
    [].forEach.call(svgEl.querySelectorAll("[data-ow-tile]"), function (g) { g.classList.toggle("ow-sel", g.getAttribute("data-ow-tile") === sel); });
    [].forEach.call(svgEl.querySelectorAll("[data-ow-feature]"), function (g) { g.classList.toggle("ow-feature-sel", g.getAttribute("data-ow-feature") === selectedFeature); });
    var feat = selectedFeature ? featureById(selectedFeature) : null;
    return feat ? featureCard(feat) : card(here, sel, opts);
  }

  /* ---------------------------------------------------------------- no page-turn while travelling */

  // The engine cross-fades each page for half a second (ui.js, window.animateEnabled). On the overworld that reads as loading a page for every move, so it is off from the first Travel press
  // until the player leaves the map, and then the player's own setting is put back. Pressing "go into town" restores it first, so that page-turn plays as normal.
  function quiet(on) {
    if (on) {
      if (userAnimate === null) userAnimate = window.animateEnabled;
      window.animateEnabled = false;
    } else if (userAnimate !== null) {
      window.animateEnabled = userAnimate;
      userAnimate = null;
    }
  }

  /* ---------------------------------------------------------------- pressing the real option */

  function press(radio) {
    if (!radio || pressed || !radio.form || !document.documentElement.contains(radio)) return;
    pressed = true;
    radio.checked = true;
    if (typeof radio.form.onsubmit === "function") radio.form.onsubmit();
  }

  // Writes the picked tile where the scene reads it, then presses the one Travel option. The scene checks the tile against the data and refuses anything it does not allow.
  function travel(id) {
    var o = scanOptions();
    if (!o || !OW.nodes[id] || id === statsNow().ow_pos) return;
    statsNow().ow_dest = id;
    quiet(true);
    press(o.travel);
  }

  /* ---------------------------------------------------------------- page wiring */

  function remove() {
    var el = document.getElementById(PANEL_ID);
    if (el && el.parentNode) el.parentNode.removeChild(el);
    document.body.classList.remove("owMapOn");
    document.body.classList.remove("owMapExpanded");
    lastSig = ""; lastMapSig = "";
  }

  function scan() {
    var s = statsNow(), opts = truthy(s.ow_on) ? scanOptions() : null;
    if (!opts) {
      remove();
      // Between two overworld pages the new form has not arrived yet for a moment: that is not leaving the map, so the animation stays off. Only ow_on turning false gives it back.
      if (!truthy(s.ow_on)) { selected = null; selectedFeature = null; cardTab = "place"; expanded = false; lastPos = null; view = null; quiet(false); }
      return;
    }
    var moved = s.ow_pos !== lastPos;
    if (moved) {
      // a move clears the selection; the view stays where the player had it (zoom and all) unless the new tile would be off the edge of it
      // an interrupted trip (a road event stopped it) keeps its goal picked, so continuing is one click
      var goal = String(s.ow_goal || "none");
      selected = (goal !== "none" && goal !== s.ow_pos && OW.nodes[goal]) ? goal : null; selectedFeature = null; cardTab = "place"; lastPos = s.ow_pos;
      var np = OW.nodes[s.ow_pos], bx0 = box();
      if (!view || !np || !bx0) view = null;
      else {
        var h0 = view.w * (bx0.h / bx0.w), pnp = P(np), mx = pnp.x, my = pnp.y;
        if (mx < view.cx - view.w / 2 + 60 || mx > view.cx + view.w / 2 - 60 || my < view.cy - h0 / 2 + 60 || my > view.cy + h0 / 2 - 60) { view.cx = mx; view.cy = my; }
      }
    }
    if (cardTab === "contracts" && !(opts.deliver && opts.deliver.length)) cardTab = "place";
    var sigA = [s.ow_pos, String(s.camp_tile) + ":" + num(s.camp_day), String(s.horse_where) + ":" + String(s.horse_state) + ":" + String(s.horse_known) + ":" + String(s.mount_roster || ""), selected, selectedFeature, cardTab, expanded, opts.enter ? opts.enter.text : "", (opts.direct || []).map(function (d) { return d.text; }).join("|"), (opts.deliver || []).map(function (d) { return d.text; }).join("|"), num(s.minutes_since_meal), num(s.minutes_since_rest), rot, terrainOn, milesOn, num(s.ow_exposure_pct), truthy(s.has_trail_rations) ? 1 + num(s.spare_trail_rations) : 0, opts.camp ? "camp" : "", opts.dawn ? opts.dawn.text : "", Object.keys(OW.nodes).length, s.rds_stage, s.rds_to, s.sus_stage, s.wrs_stage, s.wrs_to, s.sts_stage, s.sts_to, s.rj_pest_stage, s.rj_pest_origin, s.rj_perf_stage, s.rj_perf_origin, s.crs1_on, s.crs2_on, s.crs3_on];
    sigA.push(JSON.stringify(tradeTags()), shownIds().length);
    // the trade lines are only in the card, so they count toward a redraw of the card and never of the map
    var sig = sigA.join("|") + "|" + tradeTab + tradeLines(tradeNews(selected || s.ow_pos), tradeWord()[selected || s.ow_pos] || []), mapSig = sigA.filter(function (x, k) { return k < 3 || k > 5; }).join("|");   // 3-5 are selected, selectedFeature and cardTab
    var el = document.getElementById(PANEL_ID);
    if (el && sig === lastSig) return;
    if (sig !== lastSig) pressed = false; // a new page of options: the old press is over
    var fresh = false;
    if (!el) {
      fresh = true;
      warm();
      el = document.createElement("div");
      el.id = PANEL_ID;
      var forms = (document.getElementById("main") || document).querySelectorAll("form"), f = forms.length ? forms[forms.length - 1] : null;
      if (!f || !f.parentNode) return;
      f.parentNode.insertBefore(el, f);
    }
    var oldSvg = fresh ? null : el.querySelector(".ow-svg"), oldCard = fresh ? null : el.querySelector(".ow-main > .ow-card");
    if (oldSvg && oldCard && mapSig === lastMapSig) {   // only the pick changed: move the marks, redraw the card (patchSelection, above)
      var tmp = document.createElement("div");
      tmp.innerHTML = patchSelection(oldSvg, opts);
      oldCard.parentNode.replaceChild(tmp.firstChild, oldCard);
      lastSig = sig;
      return;
    }
    el.innerHTML = build(opts);
    lastMapSig = mapSig;
    el.classList.toggle("ow-expanded", expanded);
    document.body.classList.add("owMapOn");
    document.body.classList.toggle("owMapExpanded", expanded);
    lastSig = sig;
    if (!view) centerOnMe();
    applyView();
    if (fresh) bringIntoView();
  }

  // A new overworld page opens scrolled to the top, with the place and weather text above the map, so the lower half of the map is off screen. Once per new page (never on a tile click, zoom or pan, which
  // only redraw the same panel), scroll so the map's top edge sits just under the top of the visible area; the text above is one scroll up. The page scrolls inside #main, not the window, so the visible area
  // is that of the nearest scrolling ancestor. Waits a moment because the page change itself resets the scroll position.
  function scroller(el) {
    for (var e = el.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var oy = window.getComputedStyle(e).overflowY;
      if ((oy === "auto" || oy === "scroll") && e.scrollHeight > e.clientHeight + 2) return e;
    }
    return null;
  }
  function bringIntoView() {
    setTimeout(function () {
      var el = document.getElementById(PANEL_ID);
      if (!el) return;
      var sc = scroller(el), r = el.getBoundingClientRect();
      var top = sc ? sc.getBoundingClientRect().top : 0, bottom = sc ? sc.getBoundingClientRect().bottom : (window.innerHeight || document.documentElement.clientHeight);
      if (r.top >= top && r.bottom <= bottom) return;   // already all in view
      if (sc) sc.scrollTop = Math.max(0, sc.scrollTop + (r.top - top) - 12);
      else window.scrollTo(0, Math.max(0, (window.pageYOffset || document.documentElement.scrollTop || 0) + r.top - 12));
    }, 250);
  }

  function toggle() { centerOnMe(); applyView(); }

  function tileOf(el) { return el && el.closest ? el.closest("[data-ow-tile]") : null; }
  function featureOf(el) { return el && el.closest ? el.closest("[data-ow-feature]") : null; }
  function inPanel(el) { var p = document.getElementById(PANEL_ID); return !!(p && el && p.contains(el)); }

  // Drag to pan: a pointer that goes down on the picture and moves more than a few pixels is a drag; one that does not is a click, on the tile it went down on.
  document.addEventListener("pointerdown", function (ev) {
    if (ev.button !== 0 || !inPanel(ev.target)) return;
    var bx = box();
    if (!bx || !bx.el.contains(ev.target) || ev.target.closest("[data-ow-act]")) return;
    drag = { x: ev.clientX, y: ev.clientY, cx: view.cx, cy: view.cy, tile: tileOf(ev.target), feature: tileOf(ev.target) ? null : featureOf(ev.target), moved: false, id: ev.pointerId };
    try { bx.el.setPointerCapture(ev.pointerId); } catch (e) {}
  });
  // A touch or a fast mouse can report more pointermove events than there are frames to paint them in; writing the viewBox on every one of them makes the
  // browser lay out and repaint the whole map that many times a frame instead of once. Keeping the math (cheap) on every event but only calling applyView()
  // (the DOM write) once per animation frame fixes that without changing where the map ends up -- the last position before each paint is still exact.
  var panFrame = null;
  document.addEventListener("pointermove", function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var bx = box();
    if (!bx || !view) return;
    var dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
    drag.moved = true;
    bx.el.classList.add("dragging");
    var k = view.w / bx.w;
    view.cx = drag.cx - dx * k; view.cy = drag.cy - dy * k;
    if (panFrame === null) panFrame = requestAnimationFrame(function () { panFrame = null; applyView(true); });
  });
  function endDrag(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var d = drag, bx = box();
    drag = null;
    if (bx) { bx.el.classList.remove("dragging"); try { bx.el.releasePointerCapture(ev.pointerId); } catch (e) {} }
    if (d.moved) applyView();   // the drag is over: draw the map where it ended (applyView, above)
    if (!d.moved && d.tile) { selected = d.tile.getAttribute("data-ow-tile"); selectedFeature = null; scan(); }
    else if (!d.moved && d.feature) { selectedFeature = d.feature.getAttribute("data-ow-feature"); selected = null; scan(); }
    else if (!d.moved && selectedFeature) { selectedFeature = null; scan(); }   // a click on bare map puts the feature's card away
  }
  document.addEventListener("pointerup", endDrag);
  document.addEventListener("pointercancel", endDrag);

  // Same coalescing as pointermove above: a fast trackpad fling can fire several wheel events before the next paint. Multiple factors queued for the same
  // frame are multiplied together so a fling still zooms by the right total amount, just applied once.
  var wheelFrame = null, wheelQueued = null, wheelIdle = null;
  document.addEventListener("wheel", function (ev) {
    var bx = box();
    if (!bx || !inPanel(ev.target) || !bx.el.contains(ev.target)) return;
    ev.preventDefault();
    var r = bx.frame.getBoundingClientRect();   // the frame, not the svg: the svg is larger than the frame, and moved while a zoom is under way
    var factor = ev.deltaY > 0 ? 1.18 : 1 / 1.18, px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
    wheelQueued = { factor: wheelQueued ? wheelQueued.factor * factor : factor, px: px, py: py };
    if (wheelFrame === null) wheelFrame = requestAnimationFrame(function () {
      wheelFrame = null;
      var q = wheelQueued; wheelQueued = null;
      if (q) zoomAt(q.factor, q.px, q.py, true);
    });
    // the wheel has been still for a moment: draw the map at the zoom it settled on
    if (wheelIdle) clearTimeout(wheelIdle);
    wheelIdle = setTimeout(function () { wheelIdle = null; applyView(); }, 180);
  }, { passive: false });

  document.addEventListener("click", function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest("[data-ow-act]") : null;
    if (!t || !inPanel(t)) return;
    var act = t.getAttribute("data-ow-act"), o = scanOptions();
    if (act === "go") { var sel = selected && OW.nodes[selected] ? selected : null; if (sel) travel(sel); }
    else if (act === "enter") { if (o && o.enter) { quiet(false); press(o.enter.radio); } }
    else if (act === "direct") { var xi = Number(t.getAttribute("data-ow-i")); if (o && o.direct && o.direct[xi]) { quiet(false); press(o.direct[xi].radio); } }
    else if (act === "camp") { if (o && o.camp) { quiet(true); press(o.camp); } }
    else if (act === "deliver") { var di = Number(t.getAttribute("data-ow-i")); if (o && o.deliver && o.deliver[di]) { quiet(true); press(o.deliver[di].radio); } }
    else if (act === "tab-place" || act === "tab-trade") {
      if (selected && selected !== statsNow().ow_pos) tradeTab = act === "tab-trade"; else cardTab = act.slice(4);
      scan();
    }
    else if (act === "tab-contracts") { cardTab = "contracts"; scan(); }
    else if (act === "expand") { expanded = !expanded; scan(); applyView(); }
    else if (act === "dawn") { if (o && o.dawn) { quiet(true); press(o.dawn.radio); } }
    else if (act === "zoomin") zoomAt(1 / 1.4, 0.5, 0.5);
    else if (act === "zoomout") zoomAt(1.4, 0.5, 0.5);
    else if (act === "rotate") { rot = (rot + 1) % 4; try { window.localStorage.setItem("owMapRot2", String(rot)); } catch (e2) {} view = null; lastSig = ""; lastMapSig = ""; scan(); }
    else if (act === "terrain") { terrainOn = !terrainOn; if (!terrainOn) selectedFeature = null; try { window.localStorage.setItem("owMapTerrain", terrainOn ? "1" : "0"); } catch (e2) {} lastSig = ""; lastMapSig = ""; scan(); }
    else if (act === "trade") { tradeOn = !tradeOn; try { window.localStorage.setItem("owMapTrade", tradeOn ? "1" : "0"); } catch (e2) {} lastSig = ""; lastMapSig = ""; scan(); }
    else if (act === "miles") { milesOn = !milesOn; try { window.localStorage.setItem("owMapMiles", milesOn ? "1" : "0"); } catch (e2) {} lastSig = ""; lastMapSig = ""; scan(); }
    else if (act === "center") toggle();
    else if (act === "unpick") { selectedFeature = null; selected = null; scan(); }
    else if (act === "fit") { fit(); applyView(); }
  });
  document.addEventListener("dblclick", function (ev) {
    var tile = tileOf(ev.target);
    if (tile && inPanel(tile)) travel(tile.getAttribute("data-ow-tile"));
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select" || (ev.target && ev.target.isContentEditable)) return;
    if (document.querySelector("dialog[open]")) return;
    if ((ev.key === "Enter" || ev.key === " ") && tileOf(ev.target) && inPanel(ev.target)) {
      ev.preventDefault(); selected = tileOf(ev.target).getAttribute("data-ow-tile"); selectedFeature = null; scan(); return;
    }
    if ((ev.key === "Enter" || ev.key === " ") && !tileOf(ev.target) && featureOf(ev.target) && inPanel(ev.target)) {
      ev.preventDefault(); selectedFeature = featureOf(ev.target).getAttribute("data-ow-feature"); selected = null; scan(); return;
    }
    if (ev.key === "Escape" && expanded && available()) { ev.preventDefault(); expanded = false; scan(); applyView(); return; }
    if ((ev.key === "m" || ev.key === "M") && available()) { ev.preventDefault(); toggle(); }
  });
  // Space is Travel while the map is up: pick a tile, tap Space. It runs in the capture phase so ui.js's own Space ("press the checked option, then Next") never sees the key. With no tile
  // picked, or the tile you stand on, Space presses the card's first numbered action (Enter where there is a place to enter, otherwise Make camp), and 1-9 press the numbered actions
  // (2026-12-05, the user): ui.js's own 1-9 would only tick an option hidden under the map. A focused button keeps its own Space, so +/-/Me/All still work.
  function cardActions() {
    var panel = document.getElementById(PANEL_ID);
    return panel ? Array.prototype.slice.call(panel.querySelectorAll(".ow-card .ow-btn[data-ow-act=enter], .ow-card .ow-btn[data-ow-act=direct], .ow-card .ow-btn[data-ow-act=camp], .ow-card .ow-btn[data-ow-act=dawn], .ow-card .ow-btn[data-ow-act=deliver]")) : [];
  }
  document.addEventListener("keydown", function (ev) {
    var digit = /^[1-9]$/.test(ev.key);
    if ((ev.key !== " " && !digit) || ev.ctrlKey || ev.metaKey || ev.altKey || ev.shiftKey) return;
    if (!document.getElementById(PANEL_ID) || !document.body.classList.contains("owMapOn")) return;
    var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
    if ((tag === "input" && ev.target.type !== "radio") || tag === "textarea" || tag === "select" || (!digit && (tag === "button" || tag === "a")) || (ev.target && ev.target.isContentEditable)) return;
    if (document.querySelector("dialog[open]")) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (ev.repeat) return; // holding a key must not set off a second trip or page
    if (digit) { var pick = cardActions()[Number(ev.key) - 1]; if (pick) pick.click(); return; }
    var tile = tileOf(ev.target), sel = selected && OW.nodes[selected] ? selected : null, here = String(statsNow().ow_pos || "");
    if (tile && inPanel(tile) && tile.getAttribute("data-ow-tile") !== sel) { selected = tile.getAttribute("data-ow-tile"); scan(); return; }
    if (sel && sel !== here) { travel(sel); return; }
    if (!selectedFeature) { var first = cardActions()[0]; if (first) first.click(); }
  }, true);
  window.addEventListener("resize", function () { applyView(); });

  // THE ZOOMED-OUT PICTURES, READY BEFORE THEY ARE NEEDED (2026-12-26). The whole map small and the ocean's tint are unpacked once, quietly, a moment after the game loads, and kept.
  // The squares (drawTerrain) are not: the few in view take a moment only when the map opens.
  var warmed = [];
  function warm() {
    var rs = window.OVERWORLD_RASTER;
    if (!rs || !terrainOn) return;
    if (!warmed.length) warmed = ["wash", "far"].filter(function (k) { return rs[k]; }).map(function (k) { var im = new Image(); im.src = artUrl(rs, k); return im; });
    warmed.forEach(function (im) { if (im.decode) im.decode().catch(function () {}); });
  }
  if (window.requestIdleCallback) window.requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 1500);

  window.OverworldMap = { available: available, toggle: toggle, scan: scan };

  function start() {
    // Not queued to the next frame: a mutation observer's callback runs before the browser paints, so the new page's map is drawn in the same frame the new page appears.
    if (window.MutationObserver) new MutationObserver(function () { scan(); }).observe(document.body, { childList: true, subtree: true });
    window.setInterval(scan, 500);
    scan();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
