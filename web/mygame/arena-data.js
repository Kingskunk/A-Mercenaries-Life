/*
 * ARENA TOURNAMENT ENGINE (ARENA_TOURNAMENT_ENGINE_PLAN.md; piece C1, 2026-12-18)
 *
 * A seeded bracket and match simulator, built like NameGen (names-data.js): the same seed and the same player results give the same
 * tournament on every browser and every refresh. A scene saves only the seed and the player's own results so far, never the bracket.
 *
 *   ArenaTourney.run(arena, seed, opts, results)
 *     arena    an ARENAS key ("harwick") or a settings object of the same shape
 *     seed     the tournament's seed (a whole number)
 *     opts     { level: the player's character_level, nemesis: { name, seed } or null (a fighter who beat the player last season) }
 *     results  the player's match results so far, a string of "W" and "L" (one letter per round the player fought; "" before round one)
 *   returns a tournament object: field, rounds (each with its matches), round (the round now waiting on the player, 0 when none),
 *   playerOut, done, champion, runnerUp, semiLosers. ArenaTourney.playerMatch(t) and ArenaTourney.fighterStats(f, level) give a scene what it
 *   needs to set up the player's fight; ArenaTourney.label(t, id) gives a fighter's name or label.
 *
 * Rules carried here (plan sections 2 to 4):
 *   - The field: entrants rolled from the arena's range (the player is one). Fewer than the field size: house fighters fill the gaps.
 *     More: the lowest-rated fight off-screen 1 vs 1 qualifiers until the field is full (the player never has to qualify).
 *   - Ratings 1 to 10 from the fighter's kind. The top quarter of the field (at most 8) is named by NameGen; the rest go by their kind's label.
 *     The top seed is the season's rival, always named. A returning nemesis takes the rival's place at rating 10.
 *   - Halves: the field is split into two halves of equal strength, the player in one and the rival in the other. Matches stay inside a half
 *     while each half still holds at least one whole match; after that the remaining fighters meet together.
 *   - Teams are redrawn every round from the fighters still in, snake-drafted by rating so the teams in a half are even. The winning team
 *     moves on whole. In the one-match round before the final, the player and the rival are put on the same team if both are still in,
 *     so the final (the winning team's two members, 1 vs 1) is where they meet.
 *   - An off-screen match is one weighted roll: each side's strength is the sum of its ratings cubed, so the stronger side usually wins but upsets happen.
 */
(function (root) {
  "use strict";

  // Each arena's settings (plan section 1 and 6). Money is in copper (10 copper = 1 silver mark, 100 = 1 gold crown).
  var ARENAS = {
    harwick: {
      title: "Harwick's old arena",
      size: 32,
      teams: [4, 4, 2, 2, 1],
      entrants: [30, 40],
      // What the entrants are built from: a library type, the label an unnamed one goes by, its rating range, and how common it is.
      kinds: [
        { kind: "recruit", type: "spearman", label: "Levy recruit", rating: [1, 3], weight: 34 },
        { kind: "sellsword", type: "swordsman", label: "Sellsword", rating: [3, 6], weight: 30 },
        { kind: "bow", type: "archer", label: "Hired bow", rating: [3, 5], weight: 14 },
        { kind: "veteran", type: "axeman", label: "Veteran sellsword", rating: [5, 8], weight: 14 },
        { kind: "mace", type: "maceman", label: "Brawler", rating: [2, 4], weight: 8 }
      ],
      house: { kind: "house", type: "guard", label: "House fighter", rating: [2, 4] },
      rivalKind: "veteran",
      fee: 40,
      purse: { win: 320, second: 100, semi: 40 },
      betting: true,
      restBefore: 4,
      nameSetting: "village"
    }
  };

  // The same mixer as NameGen: a small integer hash, the same number for the same inputs everywhere.
  function mix(seed, salt) {
    var h = Math.imul((seed | 0) ^ Math.imul(salt + 1, 0x9E3779B1), 0x85EBCA6B);
    h ^= h >>> 13;
    h = Math.imul(h, 0xC2B2AE35);
    h ^= h >>> 16;
    return h >>> 0;
  }
  // A roll in [0, 1) from the seed and a list of salts.
  function roll(seed) {
    var h = seed | 0;
    for (var i = 1; i < arguments.length; i++) h = mix(h, arguments[i]);
    return h / 4294967296;
  }
  function between(r, lo, hi) { return lo + Math.floor(r * (hi - lo + 1)); }

  function settingsOf(arena) {
    var a = (typeof arena === "string") ? ARENAS[arena] : arena;
    if (!a) throw new Error("ArenaTourney: unknown arena \"" + arena + "\"");
    return a;
  }

  // Checks an arena's numbers: the field halves cleanly, every round splits into whole matches of two teams, and the last round is 1 vs 1.
  function validate(arena) {
    var a = settingsOf(arena), n = a.size, errs = [];
    if ([8, 16, 32, 64].indexOf(n) < 0) errs.push("size must be 8, 16, 32 or 64");
    for (var r = 0; r < a.teams.length; r++) {
      var k = a.teams[r];
      if (n % (2 * k) !== 0) errs.push("round " + (r + 1) + ": " + n + " fighters do not split into matches of " + k + " vs " + k);
      n = n / 2;
    }
    if (n !== 1) errs.push("the rounds end with " + n + " fighters, not one champion");
    if (a.teams[a.teams.length - 1] !== 1) errs.push("the last round must be 1 vs 1");
    return errs;
  }

  function pickKind(a, r) {
    var total = 0, i;
    for (i = 0; i < a.kinds.length; i++) total += a.kinds[i].weight;
    var t = r * total;
    for (i = 0; i < a.kinds.length; i++) { t -= a.kinds[i].weight; if (t < 0) return a.kinds[i]; }
    return a.kinds[a.kinds.length - 1];
  }
  function kindByName(a, name) {
    for (var i = 0; i < a.kinds.length; i++) if (a.kinds[i].kind === name) return a.kinds[i];
    return a.kinds[0];
  }

  // Strongest first; the id breaks ties so the order never depends on the sort's stability.
  function byRating(F) { return function (x, y) { return (F[y].rating - F[x].rating) || (x - y); }; }

  // ── THE FIELD ──
  function buildField(a, seed, opts) {
    var F = [], i, e, kd;
    // The player is fighter 0. Their rating is only used to keep the teams in their half even.
    F.push({ id: 0, player: true, kind: "player", type: "", label: "You", name: "", rating: 5 });
    var entrants = between(roll(seed, 1), a.entrants[0], a.entrants[1]);
    for (i = 1; i < entrants; i++) {
      kd = pickKind(a, roll(seed, 2, i));
      F.push({ id: i, kind: kd.kind, type: kd.type, label: kd.label, name: "", rating: between(roll(seed, 3, i), kd.rating[0], kd.rating[1]) });
    }
    var info = { entrants: entrants, house: 0, qualifiers: [] };
    // Fewer than the field: house fighters fill the gaps.
    for (i = entrants; i < a.size; i++) {
      e = a.house;
      F.push({ id: i, kind: e.kind, type: e.type, label: e.label, name: "", rating: between(roll(seed, 4, i), e.rating[0], e.rating[1]) });
      info.house++;
    }
    var alive = F.map(function (f) { return f.id; });
    // More than the field: the lowest-rated (never the player) fight off-screen 1 vs 1 qualifiers, the loser of each going out.
    var extra = alive.length - a.size;
    if (extra > 0) {
      var low = alive.filter(function (id) { return id !== 0; }).sort(byRating(F)).reverse().slice(0, extra * 2);
      for (i = 0; i < extra; i++) {
        var p = low[i * 2], q = low[i * 2 + 1];
        var sp = Math.pow(F[p].rating, 1.5), sq = Math.pow(F[q].rating, 1.5);
        var loser = (roll(seed, 5, i) < sp / (sp + sq)) ? q : p;
        info.qualifiers.push({ a: p, b: q, out: loser });
        alive.splice(alive.indexOf(loser), 1);
      }
    }
    // The rival: the top seed, a veteran raised to 9; a returning nemesis takes their place at 10.
    var seeds = alive.filter(function (id) { return id !== 0; }).sort(byRating(F));
    var rival = seeds[0];
    var rk = kindByName(a, a.rivalKind);
    F[rival].kind = rk.kind; F[rival].type = rk.type; F[rival].label = rk.label; F[rival].rating = 9; F[rival].rival = true;
    if (opts.nemesis && opts.nemesis.name) { F[rival].rating = 10; F[rival].nemesis = true; F[rival].name = String(opts.nemesis.name); }
    seeds = alive.filter(function (id) { return id !== 0; }).sort(byRating(F));
    // Names: the top quarter of the field, at most 8, from NameGen with the tournament's seed; no two alike.
    var named = Math.min(8, a.size / 4), used = {}, G = root.NameGen;
    if (F[rival].name) used[F[rival].name] = true;
    for (i = 0; i < named && i < seeds.length; i++) {
      var f = F[seeds[i]];
      f.named = true;
      if (f.name) continue;
      for (var tries = 0; tries < 20; tries++) {
        var s = mix(seed, 1000 + i * 31 + tries);
        var m = G ? G.make(G.pickRace(s, a.nameSetting), "any", "any", s) : { full: "Fighter " + f.id };
        if (!used[m.full]) { f.name = m.full; f.gender = m.gender; used[m.full] = true; break; }
      }
    }
    return { F: F, alive: alive, rival: rival, info: info };
  }

  // Two halves of even strength, snake-drafted from the top seed down, then the player moved into half A and the rival into half B,
  // each swapped with the nearest-rated fighter from the other half.
  function splitHalves(F, alive, rival) {
    var order = alive.filter(function (id) { return id !== 0; }).sort(byRating(F));
    order.splice(Math.floor(order.length / 2), 0, 0);   // the player drafts mid-field
    var half = {};
    order.forEach(function (id, i) { half[id] = ((i % 4) === 0 || (i % 4) === 3) ? "A" : "B"; });
    function swapInto(id, want) {
      if (half[id] === want) return;
      var best = null;
      order.forEach(function (o) {
        if (o === 0 || o === rival || half[o] !== want) return;
        if (best === null || Math.abs(F[o].rating - F[id].rating) < Math.abs(F[best].rating - F[id].rating)) best = o;
      });
      half[best] = half[id]; half[id] = want;
    }
    swapInto(0, "A");
    swapInto(rival, "B");
    return half;
  }

  // Teams for one group of fighters: snake-drafted by rating into teams of k, then the teams paired by a seeded shuffle.
  function drawTeams(F, ids, k, seed, round, salt) {
    var order = ids.slice().sort(byRating(F)), T = order.length / k, teams = [], i;
    for (i = 0; i < T; i++) teams.push([]);
    order.forEach(function (id, n) {
      var lap = Math.floor(n / T), pos = n % T;
      teams[(lap % 2) ? (T - 1 - pos) : pos].push(id);
    });
    for (i = teams.length - 1; i > 0; i--) {
      var j = Math.floor(roll(seed, 6, round, salt, i) * (i + 1));
      var t = teams[i]; teams[i] = teams[j]; teams[j] = t;
    }
    var matches = [];
    for (i = 0; i < teams.length; i += 2) matches.push({ a: teams[i], b: teams[i + 1], winner: null });
    return matches;
  }

  function strength(F, team) {
    var s = 0;
    team.forEach(function (id) { s += F[id].rating; });
    return Math.pow(s, 3);
  }

  // ── THE TOURNAMENT ──
  function run(arena, seed, opts, results) {
    var a = settingsOf(arena);
    var errs = validate(a);
    if (errs.length) throw new Error("ArenaTourney: " + errs.join("; "));
    seed = Math.floor(Number(seed)) || 0;
    opts = opts || {};
    results = String(results || "");
    var built = buildField(a, seed, opts), F = built.F, rival = built.rival;
    var half = splitHalves(F, built.alive, rival);
    var alive = built.alive.slice(), rounds = [], played = 0;
    var t = { arena: a, seed: seed, field: F, info: built.info, rival: rival, half: half, rounds: rounds,
      round: 0, playerOut: false, done: false, champion: null, runnerUp: null, semiLosers: [], finalists: [] };
    for (var r = 1; r <= a.teams.length; r++) {
      var k = a.teams[r - 1], matches = [];
      if (k === 1) {
        // The final: the two members of the last round's winning team, 1 vs 1.
        matches.push({ a: [alive[0]], b: [alive[1]], winner: null });
      } else {
        var perHalf = alive.filter(function (id) { return half[id] === "A"; });
        var splitOK = (perHalf.length === alive.length / 2) && (perHalf.length % (2 * k) === 0);
        if (splitOK) {
          matches = drawTeams(F, perHalf, k, seed, r, 1).concat(drawTeams(F, alive.filter(function (id) { return half[id] === "B"; }), k, seed, r, 2));
        } else if (alive.length === 2 * k && k === 2 && alive.indexOf(0) >= 0 && alive.indexOf(rival) >= 0) {
          // The round before the final, both still in: the player and the rival fight side by side, so they meet in the final.
          var others = alive.filter(function (id) { return id !== 0 && id !== rival; });
          matches.push({ a: [0, rival], b: others, winner: null });
        } else {
          matches = drawTeams(F, alive, k, seed, r, 3);
        }
      }
      var waiting = false;
      matches.forEach(function (m, i) {
        var playerSide = m.a.indexOf(0) >= 0 ? "a" : (m.b.indexOf(0) >= 0 ? "b" : "");
        if (playerSide) {
          m.player = playerSide;
          if (played < results.length) {
            var won = results.charAt(played) === "W";
            m.winner = won ? playerSide : (playerSide === "a" ? "b" : "a");
            played++;
          } else {
            waiting = true;
          }
        } else {
          var sa = strength(F, m.a), sb = strength(F, m.b);
          m.winner = (roll(seed, 7, r, i) < sa / (sa + sb)) ? "a" : "b";
        }
      });
      rounds.push({ round: r, teamSize: k, fighters: alive.length, matches: matches });
      if (waiting) { t.round = r; return t; }
      var next = [];
      matches.forEach(function (m) {
        var w = m[m.winner], l = m[m.winner === "a" ? "b" : "a"];
        next = next.concat(w);
        if (l.indexOf(0) >= 0) t.playerOut = r;
        if (r === a.teams.length) { t.champion = w[0]; t.runnerUp = l[0]; }
        if (r === a.teams.length - 1) { t.semiLosers = l.slice(); t.finalists = w.slice(); }
      });
      alive = next;
    }
    t.done = true;
    return t;
  }

  // A fighter's name, or their kind's label for an unnamed one; "You" for the player.
  function label(t, id) {
    var f = t.field[id];
    if (f.player) return "You";
    return f.named ? f.name : f.label;
  }

  // The player's match this round, with fight-ready entries for teammates and foes. Unnamed fighters who share a label in one match are
  // numbered ("Sellsword 1", "Sellsword 2"), as the Marlcross brawl tells its two carters apart.
  function playerMatch(t, level) {
    if (!t.round) return null;
    var R = t.rounds[t.round - 1], m = null;
    R.matches.forEach(function (x) { if (x.player) m = x; });
    var mine = m[m.player].filter(function (id) { return id !== 0; }), theirs = m[m.player === "a" ? "b" : "a"];
    var all = mine.concat(theirs), count = {}, seen = {};
    all.forEach(function (id) { var n = label(t, id); count[n] = (count[n] || 0) + 1; });
    function entry(id) {
      var n = label(t, id), f = t.field[id];
      if (count[n] > 1) { seen[n] = (seen[n] || 0) + 1; n = n + " " + seen[n]; }
      var s = fighterStats(f, level);
      return { id: id, name: n, named: !!f.named, rival: !!f.rival, type: f.type, label: f.label, gender: f.gender || "", rating: f.rating, hp: s.hp, ac: s.ac, atk: s.atk };
    }
    return { round: t.round, teamSize: R.teamSize, fighters: R.fighters, rest: t.round === t.arena.restBefore, teammates: mine.map(entry), foes: theirs.map(entry) };
  }

  // A fighter's numbers when the player meets them, from their rating and the player's level (the same scale as the everyday bouts:
  // rating 2 is about an easy bout, 5 a fair one, 7 a hard one).
  function fighterStats(f, level) {
    var L = Math.max(1, Math.floor(Number(level)) || 1), r = f.rating;
    return {
      hp: 4 + r + (3 + Math.floor(r / 3)) * L,
      ac: 10 + Math.min(4, Math.ceil(r / 3)),
      atk: 1 + Math.floor(r / 3) + Math.floor((L + 1) / 2)
    };
  }

  // The named fighters still in after the rounds played so far (for the board), strongest first, and how many others are still in.
  function standing(t) {
    var last = t.rounds[t.rounds.length - 1], ids = [];
    if (t.done) ids = [t.champion];
    else last.matches.forEach(function (m) { ids = ids.concat(m.a, m.b); });
    var named = ids.filter(function (id) { return t.field[id].named || id === 0; }).sort(byRating(t.field));
    return { named: named.map(function (id) { return label(t, id); }), others: ids.length - named.length, total: ids.length };
  }

  root.ArenaTourney = { ARENAS: ARENAS, run: run, validate: validate, label: label, playerMatch: playerMatch, fighterStats: fighterStats, standing: standing, roll: roll };
})(typeof window !== "undefined" ? window : this);
