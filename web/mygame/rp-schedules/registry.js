/*
 * RP WEEKLY SCHEDULES (2026-11-28). Seven-day routines for roleplay companions, organized by region
 * (one file per region, matching rp-knowledge/). Only yesterday, today, and tomorrow are injected into
 * the system prompt by rp.js (plus any specific weekday the player names in conversation).
 *
 * Each region file calls RPSchedules.add(charId, { Ironday, Tideday, Marketday, Hearthday, Forgeday, Greyday, Hallowday }).
 * Any day entry may be a string or a function(stats) -> string so routines react to story state.
 * Keep entries concise (one grounded sentence per day, no invented surnames or new places, no em dashes).
 */
(function (root) {
  "use strict";
  var S = root.RPSchedules || (root.RPSchedules = { byChar: {}, order: [] });
  S.byChar = S.byChar || {};
  S.order = S.order || [];
  S.add = function (charId, days) {
    if (!charId || !days) return null;
    if (!S.byChar[charId]) S.order.push(charId);
    S.byChar[charId] = days;
    return days;
  };
})(typeof window !== "undefined" ? window : this);
