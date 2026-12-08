/*
 * mount-data.js: the kinds of mount, one row each (MECHANIC_IDEAS.md, "Mount roster", piece A, 2026-12-08).
 *
 * The engine reads a mount's numbers from its row; a new kind of animal is a new row, plus code only for a rule no other kind has. The horse is the
 * only kind so far. The mount being ridden is the `horse_*` stats (the code name stays "horse" for every kind); its kind is `horse_kind`.
 *
 *   MountKinds.of(stats)   ->  the row for stats.horse_kind, or the horse's row if it is unset or unknown
 *   MountKinds.kinds       ->  every row, by id
 *
 * ChoiceScript can't read this file in quicktest, so the two pace numbers calendar.txt travel_step needs are stats too: `horse_pace` and
 * `horse_pace_trusted`, created in startup_parts/23_lorebook_unlock_triggers.txt with the horse's values. tools/check_mount_kinds.js fails if those
 * defaults and the horse's row disagree.
 *
 * Numbers:
 *   pace, trustedPace  a mile's minutes as a percent of walking it (overworld-data.js MINUTES_PER_MILE 24, dusk 30, dark 48), rounded. The horse:
 *                      50 (12 / 15 / 24) and, once trusted (bond 6+, no loose shoe), 42 (10 / 13 / 20).
 *   bags               the saddlebags' capacity in pounds, before the rider's own weight comes off it (inventory.js containerOf).
 *   board              copper a day at a stable: { village, town } (calendar.txt horse_rate_here, overworld-data.js horseFee).
 *   alone              multiplier on the odds of a night left alone (overworld-data.js nightOdds, HORSE_ODDS 2/5/10/20%).
 *   whistleReach       how far, in map units, a bonded mount hears the whistle from, beyond a tile next door (overworld-data.js inWhistleRange).
 * Words (for piece B, where the scenes' horse words become prose variables; nothing reads them yet):
 *   noun, male, female, kept (where it is boarded), tied, eats, carries, body.
 */
(function (root) {
  "use strict";
  var KINDS = {
    horse: {
      id: "horse",
      pace: 50, trustedPace: 42,
      bags: 480,
      board: { village: 1, town: 2 },
      alone: 1,
      whistleReach: 0.8,
      words: { noun: "horse", male: "gelding", female: "mare", kept: "stable", tied: "tethered", eats: "crops the grass", carries: "saddlebags", body: "hooves" }
    }
  };
  function of(s) { var k = s && s.horse_kind != null ? String(s.horse_kind) : ""; return KINDS[k] || KINDS.horse; }
  root.MountKinds = { kinds: KINDS, of: of };
})(typeof window !== "undefined" ? window : global);
