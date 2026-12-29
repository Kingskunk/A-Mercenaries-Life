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
        { kind: "recruit", type: "spearman", label: "Spearman", rating: [1, 3], weight: 34 },
        { kind: "sellsword", type: "swordsman", label: "Swordsman", rating: [3, 6], weight: 30 },
        { kind: "bow", type: "archer", label: "Archer", rating: [3, 5], weight: 14 },
        { kind: "veteran", type: "axeman", label: "Veteran", rating: [5, 8], weight: 14 },
        { kind: "mace", type: "maceman", label: "Brawler", rating: [2, 4], weight: 8 },
        { kind: "mage", type: "hedge_mage", label: "Hedge mage", rating: [3, 6], weight: 10, lists: ["wizard", "bard"], variant: { kind: "warlock", chance: 1 / 3 } },
        // Drawn only as the mage's variant (weight 0), so adding it left every other draw where it was: a third of the casters, half as many as hedge mages.
        { kind: "warlock", type: "warlock", label: "Warlock", rating: [3, 6], weight: 0, lists: ["warlock"], cantrip: "eldritch_blast", precast: ["armor_of_agathys"], allyType: "hedge_mage" }
      ],
      house: { kind: "house", type: "guard", label: "House fighter", rating: [2, 4] },
      // The everyday bouts (2026-12-20, setBout): easy, fair and hard each draw their foe from the tournament's kinds, by weight, at one rating.
      // Easy and fair use the kinds whose rating range holds the bout's rating, with the tournament's weights; hard is mostly veterans, with the
      // best of the archers and hedge mages (a third of them warlocks, the mage's variant) as the odd draw.
      bouts: [
        { rating: 2, kinds: [["recruit", 34], ["mace", 8]] },
        { rating: 5, kinds: [["sellsword", 30], ["bow", 14], ["mage", 10]] },
        { rating: 7, kinds: [["veteran", 28], ["bow", 7], ["mage", 7]] }
      ],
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

  // A kind's variant (2026-12-19): the warlock is drawn as a mage that rolls under its chance, on a roll of its own (salt 8), so the other draws
  // stay as they were. vr is that roll; without one, no variant.
  function pickKind(a, r, vr) {
    var total = 0, i, k = null;
    for (i = 0; i < a.kinds.length; i++) total += a.kinds[i].weight;
    var t = r * total;
    for (i = 0; i < a.kinds.length && !k; i++) { t -= a.kinds[i].weight; if (t < 0) k = a.kinds[i]; }
    if (!k) for (i = a.kinds.length - 1; i >= 0 && !k; i--) if (a.kinds[i].weight > 0) k = a.kinds[i];
    if (k.variant && vr !== undefined && vr < k.variant.chance) k = kindByName(a, k.variant.kind);
    return k;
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
    if (opts.spectator) {
      // Watching, not fighting: slot 0 is an ordinary entrant like the rest.
      var k0 = pickKind(a, roll(seed, 2, 0), roll(seed, 8, 0));
      F.push({ id: 0, kind: k0.kind, type: k0.type, label: k0.label, name: "", rating: between(roll(seed, 3, 0), k0.rating[0], k0.rating[1]) });
    } else {
      F.push({ id: 0, player: true, kind: "player", type: "", label: "You", name: "", rating: 5 });
    }
    var entrants = between(roll(seed, 1), a.entrants[0], a.entrants[1]);
    for (i = 1; i < entrants; i++) {
      kd = pickKind(a, roll(seed, 2, i), roll(seed, 8, i));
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
    var t = { arena: a, seed: seed, spectator: !!opts.spectator, field: F, info: built.info, rival: rival, half: half, rounds: rounds,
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
        var playerSide = t.spectator ? "" : (m.a.indexOf(0) >= 0 ? "a" : (m.b.indexOf(0) >= 0 ? "b" : ""));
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
        if (!t.spectator && l.indexOf(0) >= 0) t.playerOut = r;
        if (r === a.teams.length) { t.champion = w[0]; t.runnerUp = l[0]; }
        if (r === a.teams.length - 1) { t.semiLosers = l.slice(); t.finalists = w.slice(); }
      });
      alive = next;
    }
    t.done = true;
    // The winner gives Bellamy a name for the oak. Keep .named as the original
    // seeded status so a win never adds a fighter to the betting slate.
    var winner = F[t.champion];
    if (!winner.player && !winner.name) {
      var identity = championIdentity(a, seed, F.map(function (f) { return f.name; }).concat(opts.playerName));
      winner.name = identity.full;
      winner.gender = identity.gender;
    }
    return t;
  }

  // A separate, repeatable draw for the season, independent of the bracket rolls.
  function championIdentity(a, seed, used) {
    var G = root.NameGen;
    for (var i = 0; i < 100; i++) {
      var s = mix(seed, 2000 + i);
      var person = G.make(G.pickRace(s, a.nameSetting), "any", "any", s);
      if (used.indexOf(person.full) < 0) return person;
    }
    throw new Error("ArenaTourney: no unused champion name");
  }

  // Older saves recorded an article and a role. Only repair that exact form.
  // Use the saved slate, since the rival can change after the purse is paid.
  function repairChampion(stats, p, arena) {
    var old = stats[p + "champ_name"];
    if (!old || stats[p + "champ_player"] === true || stats[p + "champ_player"] === "true") return;
    var a = settingsOf(arena);
    if (!a.kinds.concat(a.house).some(function (k) { return old === article(lower(k.label)); })) return;
    var used = [stats.name];
    for (var i = 1; i <= 9; i++) used.push(stats[p + "bname_" + i]);
    var full = championIdentity(a, Number(stats[p + "seed"]), used).full;
    stats[p + "champ_name"] = full;
    if (stats[p + "champ"] === old) stats[p + "champ"] = full;
  }

  // A fighter's name, or their kind's label for an unnamed one; "You" for the player.
  function label(t, id) {
    var f = t.field[id];
    if (f.player) return "You";
    return f.name || f.label;
  }

  // The player's match this round, with fight-ready entries for teammates and foes. Unnamed fighters who share a label in one match are
  // numbered ("Swordsman 1", "Swordsman 2"), as the Marlcross brawl tells its two carters apart.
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
      return { id: id, name: n, named: !!f.named, rival: !!f.rival, kind: f.kind, type: f.type, label: f.label, gender: f.gender || "", rating: f.rating, hp: s.hp, ac: s.ac, atk: s.atk };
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
    var named = ids.filter(function (id) { return t.field[id].name || t.field[id].player; }).sort(byRating(t.field));
    return { named: named.map(function (id) { return label(t, id); }), others: ids.length - named.length, total: ids.length };
  }

  // ── FOR THE SCENE (piece C2) ──
  // A scene keeps its tournament in a handful of saved variables under one prefix (Harwick: "hk_at_"):
  //   <p>seed, <p>level (the player's level when they signed up), <p>nem_name (a returning nemesis, "" for none), <p>res (the W/L string).
  // toStats rebuilds the tournament from those and writes what the pages print into <p>* variables (all created in startup);
  // setFight writes the player's waiting match into the fight library's slots; record adds one result, once per round, so a refresh
  // cannot add it twice. None of them reads anything else, so every page that calls them gives the same text on every replay.
  var NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
    "sixteen", "seventeen", "eighteen", "nineteen"];
  var TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  var ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth"];
  function numWord(n) {
    if (n < 20) return NUM[n];
    if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? "-" + NUM[n % 10] : "");
    return String(n);
  }
  function lower(s) { return String(s).charAt(0).toLowerCase() + String(s).slice(1); }
  // "spearman" → "spearmen", "archer" → "archers".
  function plural(s) { return /man$/.test(s) ? s.replace(/man$/, "men") : s + "s"; }
  function article(s) { return /^[aeiou]/i.test(s) ? "an " + s : "a " + s; }
  function joinList(parts) {
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0];
    return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
  }
  // Named fighters by name, strongest first, then the rest grouped by label: "Bardryn Loderr, a swordsman and two spearmen".
  function describe(t, ids) {
    var F = t.field, named = [], counts = {}, order = [];
    ids.slice().sort(byRating(F)).forEach(function (id) {
      var f = F[id];
      if (f.player) return;
      if (f.name) { named.push(f.name); return; }
      var l = lower(f.label);
      if (!counts[l]) { counts[l] = 0; order.push(l); }
      counts[l]++;
    });
    return joinList(named.concat(order.map(function (l) { return counts[l] === 1 ? article(l) : numWord(counts[l]) + " " + plural(l); })));
  }
  function roundName(t, r) {
    var n = t.arena.teams.length;
    if (r === n) return "the final";
    if (r === n - 1) return "the semi-final";
    return "the " + ORD[r] + " round";
  }
  function playerMatchOf(t, r) {
    var R = t.rounds[r - 1], m = null;
    if (R) R.matches.forEach(function (x) { if (x.player) m = x; });
    return m;
  }
  function sides(t, m) {
    var mine = m[m.player], theirs = m[m.player === "a" ? "b" : "a"];
    return { mates: mine.filter(function (id) { return id !== 0; }), foes: theirs };
  }

  function toStats(stats, p, arena) {
    var a = settingsOf(arena), nem = String(stats[p + "nem_name"] || "");
    var res = String(stats[p + "res"] || "").replace(/[^WL]/g, "");
    var spec = stats[p + "spectator"] === true || stats[p + "spectator"] === "true";
    var t = run(a, Number(stats[p + "seed"]), { playerName: stats.name, level: Number(stats[p + "level"]) || 1, nemesis: nem ? { name: nem } : null, spectator: spec }, res);
    var F = t.field, n = a.teams.length, rv = t.rival, i;
    stats[p + "rounds"] = n;
    stats[p + "round"] = t.round;
    stats[p + "out"] = t.playerOut || 0;
    stats[p + "done"] = !!t.done;
    stats[p + "entrants"] = t.info.entrants;
    stats[p + "house"] = t.info.house;
    stats[p + "quals"] = t.info.qualifiers.length;
    stats[p + "entrants_w"] = numWord(t.info.entrants);
    stats[p + "house_w"] = numWord(t.info.house);
    stats[p + "quals_w"] = numWord(t.info.qualifiers.length);
    stats[p + "rival"] = label(t, rv);
    stats[p + "rival_nem"] = !!F[rv].nemesis;
    stats[p + "rname"] = t.round ? roundName(t, t.round) : "";
    stats[p + "final"] = t.round === n;
    stats[p + "rest_due"] = t.round === a.restBefore;
    // The waiting round: who is still in, and the player's side and the other side.
    stats[p + "left"] = 0; stats[p + "left_w"] = ""; stats[p + "named"] = ""; stats[p + "others"] = 0;
    stats[p + "mates"] = ""; stats[p + "foes"] = ""; stats[p + "nmates"] = 0; stats[p + "nfoes"] = 0;
    stats[p + "vs_rival"] = false; stats[p + "with_rival"] = false; stats[p + "rival_in"] = false;
    if (t.round) {
      var R = t.rounds[t.round - 1], still = [];
      R.matches.forEach(function (m) { still = still.concat(m.a, m.b); });
      var nm = still.filter(function (id) { return id !== 0 && F[id].named; });
      stats[p + "left"] = R.fighters;
      stats[p + "left_w"] = numWord(R.fighters);
      stats[p + "named"] = joinList(nm.sort(byRating(F)).map(function (id) { return F[id].name; }));
      stats[p + "others"] = still.length - nm.length - 1;
      stats[p + "rival_in"] = still.indexOf(rv) >= 0;
      var s = sides(t, playerMatchOf(t, t.round));
      stats[p + "mates"] = describe(t, s.mates);
      stats[p + "foes"] = describe(t, s.foes);
      stats[p + "nmates"] = s.mates.length;
      stats[p + "nfoes"] = s.foes.length;
      stats[p + "vs_rival"] = s.foes.indexOf(rv) >= 0;
      stats[p + "with_rival"] = s.mates.indexOf(rv) >= 0;
    }
    // The last match the player fought.
    var last = res.length, lm = last ? playerMatchOf(t, last) : null;
    stats[p + "last"] = last ? res.charAt(last - 1) : "";
    stats[p + "last_rname"] = last ? roundName(t, last) : "";
    stats[p + "last_foes"] = lm ? describe(t, sides(t, lm).foes) : "";
    stats[p + "last_vs_rival"] = lm ? sides(t, lm).foes.indexOf(rv) >= 0 : false;
    // Whether the player ever beat the rival face to face, and whether the rival's side knocked them out.
    var beat = false, lostTo = false;
    for (i = 1; i <= last; i++) {
      var pm = playerMatchOf(t, i), vs = sides(t, pm).foes.indexOf(rv) >= 0;
      if (vs && res.charAt(i - 1) === "W") beat = true;
      if (vs && res.charAt(i - 1) === "L") lostTo = true;
    }
    stats[p + "beat_rival"] = beat;
    stats[p + "lost_to_rival"] = lostTo;
    // Time: twenty minutes a match. <p>last_mins covers the round just fought; <p>mins_after the rounds left once the player is out,
    // with the hour's break if it had not come yet.
    stats[p + "last_mins"] = last ? t.rounds[last - 1].matches.length * 20 : 0;
    var after = 0;
    if (t.playerOut) {
      for (i = t.playerOut; i < t.rounds.length; i++) after += t.rounds[i].matches.length * 20;
      if (t.playerOut < a.restBefore) after += 60;
    }
    if (t.spectator) {
      for (i = 0; i < t.rounds.length; i++) after += t.rounds[i].matches.length * 20;
      after += 60;
    }
    stats[p + "mins_after"] = after;
    // The end: the champion, the runner-up and where the player finished.
    stats[p + "champ"] = ""; stats[p + "runner"] = ""; stats[p + "champ_player"] = false; stats[p + "place"] = "";
    if (t.done) {
      var runner = F[t.runnerUp];
      stats[p + "champ"] = F[t.champion].name;
      stats[p + "runner"] = runner.player ? "" : (runner.name || article(lower(runner.label)));
      stats[p + "champ_player"] = !t.spectator && t.champion === 0;
      stats[p + "place"] = t.spectator ? "watched" : (t.champion === 0 ? "champion" : (t.runnerUp === 0 ? "second" : (t.semiLosers.indexOf(0) >= 0 ? "semi" : "out")));
    }
    // Betting (piece D): the fighters a bet can be placed on, with their multipliers, in <p>bname_N, <p>bmult_N, <p>bfid_N (N from 1),
    // and the bet already placed (<p>bet_fid, <p>bet_stake, <p>bet_mult) in words and whether it won.
    var B = odds(t);
    stats[p + "bet_n"] = B.length;
    for (i = 1; i <= 9; i++) {
      var b = B[i - 1];
      stats[p + "bname_" + i] = b ? b.name : "";
      stats[p + "bmult_" + i] = b ? b.mult : 0;
      stats[p + "bfid_" + i] = b ? b.id : 999;
    }
    var stake = Number(stats[p + "bet_stake"]) || 0, mult = Number(stats[p + "bet_mult"]) || 0, fid = Number(stats[p + "bet_fid"]);
    stats[p + "bet_stake_w"] = stake ? money(stake) : "";
    stats[p + "bet_win_w"] = stake ? money(stake * mult) : "";
    stats[p + "bet_stake_p"] = stake ? moneyWords(stake) : "";
    stats[p + "bet_win_p"] = stake ? moneyWords(stake * mult) : "";
    stats[p + "bet_won"] = !!(t.done && stake > 0 && t.champion === fid);
    return t;
  }

  // Who a bet can go on (plan section 5): the named fighters, and the player if they are fighting. The multiplier runs from 2 for the
  // favourite to the number of rounds plus one for the longest shot, by rating, nudged by the seed so two of a rating can differ.
  function odds(t) {
    var F = t.field, ids = [], i;
    for (i = 0; i < F.length; i++) if (F[i].named || F[i].player) ids.push(i);
    ids.sort(byRating(F));
    var top = t.arena.teams.length + 1, n = ids.length;
    return ids.map(function (id, rank) {
      var base = 2 + (n > 1 ? rank / (n - 1) : 0) * (top - 2);
      var m = Math.round(base + roll(t.seed, 8, id) - 0.5);
      return { id: id, name: F[id].player ? "yourself" : F[id].name, mult: Math.max(2, Math.min(top, m)) };
    });
  }
  // An amount in copper as coins: "3 Gold Crowns, 2 Silver Marks", "5 Copper Bits".
  function money(c) {
    var g = Math.floor(c / 100), sv = Math.floor((c % 100) / 10), cp = c % 10, out = [];
    if (g) out.push(g + (g === 1 ? " Gold Crown" : " Gold Crowns"));
    if (sv) out.push(sv + (sv === 1 ? " Silver Mark" : " Silver Marks"));
    if (cp) out.push(cp + (cp === 1 ? " Copper Bit" : " Copper Bits"));
    return out.join(", ") || "nothing";
  }
  // The same amount for prose: "one gold crown and two silver marks", "five copper bits".
  function moneyWords(c) {
    var g = Math.floor(c / 100), sv = Math.floor((c % 100) / 10), cp = c % 10, out = [];
    if (g) out.push(numWord(g) + (g === 1 ? " gold crown" : " gold crowns"));
    if (sv) out.push(numWord(sv) + (sv === 1 ? " silver mark" : " silver marks"));
    if (cp) out.push(numWord(cp) + (cp === 1 ? " copper bit" : " copper bits"));
    return joinList(out) || "nothing";
  }

  // The player's waiting match as a fight: foes in combat_lib_1.. (slot 1's overrides are combat_enemy_*, the others combat_enemyN_*),
  // teammates in combat_ally_lib_1.. as archers or guards, or as the allyType their kind names. Unused slots are cleared.
  // ── PIECE E: CASTERS AND STARTING PLACES (2026-12-18) ──
  // Nothing here names a spell or an arena. The spells come from SPELL_FACTS (spell-data.js, generated from tools/spell_book.json): every spell
  // with enemy lines (combat.npc_lines) is in the pool, so a spell given enemy lines later joins it with no change here. A fighter's kind of body
  // comes from ENEMY_CATALOG (enemy-catalog.generated.js): weapon_type "ranged" shoots, profile "caster" casts. An arena may set, all optional:
  //   place: { melee: [lo, hi], ranged: [lo, hi] }   the opening range bands for the other side (default 1-2 and 2-3)
  //   rangeMode: "expanded6"                          a wider field (the engine's ranges 0-5 instead of 0-3)
  //   and on a kind: allyType (the ally library type it fights as on the player's side), caster: true (casts though its body type does not),
  //   lists (the spell classes its casters draw from, spell-data.js SPELL_FACTS lists; none: every spell with enemy lines), cantrip (its at-will
  //   cantrip, always the same one, in place of a rolled one), and precast (spells a foe of that kind has up before the fight, one use each, each
  //   taking one of the three cast places: combat_spells.txt enemy_precast_buffs).
  function catalogOf(type) {
    var C = root.ENEMY_CATALOG, list = (C && C.enemies) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === type) return list[i];
    return null;
  }
  function isCaster(e) { var c = catalogOf(e.type); return !!(e.caster || (c && c.profile === "caster")); }
  function isRanged(e) { var c = catalogOf(e.type); return !!(c ? c.weapon_type === "ranged" : /archer|slinger/.test(e.type)); }
  function kindOf(arena, name) {
    for (var i = 0; i < arena.kinds.length; i++) if (arena.kinds[i].kind === name) return arena.kinds[i];
    return arena.house && arena.house.kind === name ? arena.house : null;
  }
  // The spells an enemy may be given, from the data: at-will attack cantrips (an attack roll, or a save for damage) and leveled spells.
  // lists (optional, 2026-12-19): only spells on one of those classes' lists, so a warlock draws warlock spells and a hedge mage wizard and bard ones.
  function spellPool(lists) {
    var S = root.SPELL_FACTS || {}, cantrips = [], leveled = [];
    Object.keys(S).sort().forEach(function (id) {
      var f = S[id], c = f && f.combat;
      if (!c || c.npc_lines !== true) return;
      if (lists && lists.length && !(f.lists || []).some(function (l) { return lists.indexOf(l) >= 0; })) return;
      if (Number(f.level) === 0) {
        if (c.resolution === "attack" || (c.resolution === "save" && c.damage_dice)) cantrips.push({ id: id, reach: f.reach || "" });
      } else leveled.push({ id: id, level: Number(f.level) });
    });
    return { cantrips: cantrips, leveled: leveled };
  }
  // A caster's spells, the same for the same seed: one cantrip to attack with at will, and one leveled spell (two from rating 5, three from 8),
  // no higher than 1st level below rating 5, 2nd below 8, 3rd above. A leveled spell has two uses at 1st level and one above.
  // keepBack: a caster that fights from range (every ally mage does) is never given a touch cantrip. kit (optional): its kind's lists (the spell
  // classes, spellPool), cantrip (a fixed at-will cantrip) and precast (buffs cast before the fight: each takes a cast place ahead of the rolled
  // spells, so fewer are rolled, and has one use, which the engine spends at the start).
  function loadout(seed, salt, rating, keepBack, kit) {
    kit = kit || {};
    var precast = kit.precast || [], P = spellPool(kit.lists), out = { cantrip: "", reach: "", spells: [] };
    var cants = keepBack ? P.cantrips.filter(function (c) { return c.reach !== "touch" && c.reach !== "close" && c.reach !== ""; }) : P.cantrips;
    var fixed = kit.cantrip ? cants.filter(function (c) { return c.id === kit.cantrip; }) : [];
    if (fixed.length) cants = fixed;
    if (cants.length) {
      var c = cants[Math.floor(roll(seed, 51, salt) * cants.length)];
      out.cantrip = c.id; out.reach = c.reach;
    }
    var maxLv = rating >= 8 ? 3 : (rating >= 5 ? 2 : 1), n = Math.min(rating >= 8 ? 3 : (rating >= 5 ? 2 : 1), 3 - precast.length);
    var pick = P.leveled.filter(function (s) { return s.level <= maxLv; });
    for (var k = 0; k < n && pick.length; k++) {
      var j = Math.floor(roll(seed, 52, salt, k) * pick.length), s = pick.splice(j, 1)[0];
      out.spells.push({ id: s.id, uses: s.level === 1 ? 2 : 1, chance: 60 + 10 * Math.floor(roll(seed, 53, salt, k) * 3) });
    }
    precast.forEach(function (id) { if (out.spells.length < 3) out.spells.push({ id: id, uses: 1, chance: 100 }); });
    return out;
  }
  // Ranged or melee for where it starts: a shooter is ranged; a caster is ranged unless its at-will cantrip is a touch.
  function startsBack(e, kit) {
    if (isRanged(e)) return true;
    if (kit) return !(kit.reach === "touch" || kit.reach === "close" || kit.reach === "");
    return false;
  }

  function setFight(stats, p, arena) {
    var t = toStats(stats, p, arena), m = playerMatch(t, Number(stats[p + "level"]) || 1), i;
    if (!m) return;
    var A = t.arena, seed = Number(stats[p + "seed"]) || 0, salt0 = 1000 * m.round;
    var wide = A.rangeMode === "expanded6", maxR = wide ? 5 : 3;
    var band = A.place || {}, melee = band.melee || (wide ? [1, 3] : [1, 2]), ranged = band.ranged || (wide ? [3, 5] : [2, 3]);
    stats.combat_range_mode = wide ? "expanded6" : "legacy4";
    function epithet(e) {
      if (e.named) return e.name.split(" ")[0];
      var mm = /^(.*) (\d+)$/.exec(e.name);
      return mm ? "the " + ORD[Number(mm[2])] + " " + lower(mm[1]) : "the " + lower(e.name);
    }
    for (i = 1; i <= 6; i++) stats["combat_lib_" + i] = "";
    for (i = 1; i <= 4; i++) stats["combat_ally_lib_" + i] = "";
    // The other side: each foe's band by its body and spells, a seeded spot in it; never all on one spot when there are several.
    var ranges = [];
    m.foes.forEach(function (e, k) {
      var s = k + 1, q = (s === 1) ? "combat_enemy_" : "combat_enemy" + s + "_";
      var kd = kindOf(A, e.kind) || {}, caster = isCaster({ type: e.type, caster: kd.caster });
      var kit = caster ? loadout(seed, salt0 + e.id, e.rating, false, kd) : null;
      var b = startsBack(e, kit) ? ranged : melee;
      var r = Math.min(maxR, between(roll(seed, 54, salt0 + e.id), b[0], b[1]));
      ranges.push(r);
      stats["combat_lib_" + s] = e.type;
      stats[q + "name_override"] = e.name;
      stats[q + "epithet_override"] = epithet(e);
      stats[q + "hp_override"] = e.hp;
      stats[q + "ac_override"] = e.ac;
      stats[q + "atk_override"] = e.atk;
      stats[q + "cantrip_override"] = kit ? kit.cantrip : "";
      for (var c = 1; c <= 3; c++) {
        var sp = kit && kit.spells[c - 1];
        stats[q + "cast_spell_" + c + "_override"] = sp ? sp.id : "";
        stats[q + "cast_uses_" + c + "_override"] = sp ? sp.uses : 0;
        stats[q + "cast_chance_" + c + "_override"] = sp ? sp.chance : 0;
      }
      stats[q + "range"] = r;
    });
    if (ranges.length > 1 && ranges.every(function (r) { return r === ranges[0]; })) {
      var last = ranges.length, lq = last === 1 ? "combat_enemy_" : "combat_enemy" + last + "_";
      var moved = ranges[0] < maxR ? ranges[0] + 1 : ranges[0] - 1;
      stats[lq + "range"] = moved; ranges[last - 1] = moved;
    }
    // Slot 1's range is what the player starts at; the engine reads it from combat_enemy_range.
    if (ranges.length) stats.combat_enemy_range = ranges[0];
    // The player's side: where each teammate opens is the engine's formation (combat_movement.txt combat_initialize_shared_lane,
    // 2026-12-19): a front-liner beside the player, a shooter at Back 2, a caster at Back 1. The range written here only says "not
    // already fighting the first foe".
    m.teammates.forEach(function (e, k) {
      var s = k + 1, q = "combat_ally" + s + "_", kd = kindOf(A, e.kind) || {};
      var caster = isCaster({ type: e.type, caster: kd.caster }), shooter = isRanged(e);
      var type = kd.allyType || (caster ? "hedge_mage" : (shooter ? "archer" : "guard"));
      // Swordsmen, spearmen and veterans share guard stats but keep their own special moves.
      stats[q + "ability_role"] = e.type;
      var template = catalogOf(e.type), moves = template && template.abilities || [];
      for (var place = 1; place <= 3; place++) {
        stats[q + "ability_" + place + "_override"] = moves[3 - place] || "none";
        stats[q + "ability_uses_" + place + "_override"] = 0;
      }
      stats["combat_ally_lib_" + s] = type;
      stats[q + "name_override"] = e.name;
      stats[q + "epithet_override"] = epithet(e);
      stats[q + "hp_override"] = e.hp;
      stats[q + "ac_override"] = e.ac;
      stats[q + "atk_override"] = e.atk;
      stats[q + "range"] = 1;
      // An ally caster's spells: slot 1 through the engine's combat_ally_cast_* overrides, the others through their own slot's. The cantrip
      // takes the last place with 99 uses, which the ally side reads as at will (combat_types.txt apply_allytype_hedge_mage).
      // No precast on the player's side: an ally has no buff before the fight (enemy_precast_buffs reads the foes only).
      var kit = caster ? loadout(seed, salt0 + e.id, e.rating, true, { lists: kd.lists, cantrip: kd.cantrip }) : null, op = s === 1 ? "combat_ally_" : q;
      var list = kit ? kit.spells.slice(0, 2).concat(kit.cantrip ? [{ id: kit.cantrip, uses: 99, chance: 100 }] : []) : [];
      for (var c2 = 1; c2 <= 3; c2++) {
        var sp2 = list[c2 - 1];
        stats[op + "cast_spell_" + c2 + "_override"] = sp2 ? sp2.id : "";
        stats[op + "cast_uses_" + c2 + "_override"] = sp2 ? sp2.uses : 0;
        stats[op + "cast_chance_" + c2 + "_override"] = sp2 ? sp2.chance : 0;
      }
    });
  }

  // ── EVERYDAY BOUTS (2026-12-20) ──
  // setBout(stats, p, arena, tier, seed): the day's 1 vs 1 foe for bout tier 1 (easy), 2 (fair) or 3 (hard), drawn from the arena's bouts list
  // with the scene's seed, so a refresh draws the same fighter. Writes combat_lib_1, the slot's spells (a caster gets a loadout at the bout's
  // rating, as in the tournament) and where it starts: a shooter, or a caster whose cantrip is not a touch, opens in the arena's ranged band;
  // everyone else face to face at range 1, as the bouts always did. For the page: <p>foe_kind, <p>foe_label (lower case, "hedge mage"),
  // <p>foe_a (with its article, "an archer"), <p>foe_back (true when it starts at range) and <p>foe_shoots (true for a shooter).
  // Hit points, armour and attack stay with the scene, by tier. Nothing else is set, so the rest of the fight is the scene's.
  function setBout(stats, p, arena, tier, seed) {
    var A = settingsOf(arena), B = A.bouts[Math.max(1, Math.min(A.bouts.length, Number(tier) || 1)) - 1], s = Number(seed) || 0;
    var total = 0, t, k = null, i;
    for (i = 0; i < B.kinds.length; i++) total += B.kinds[i][1];
    t = roll(s, 60) * total;
    for (i = 0; i < B.kinds.length && !k; i++) { t -= B.kinds[i][1]; if (t < 0) k = kindByName(A, B.kinds[i][0]); }
    if (!k) k = kindByName(A, B.kinds[B.kinds.length - 1][0]);
    if (k.variant && roll(s, 61) < k.variant.chance) k = kindByName(A, k.variant.kind);
    var caster = isCaster({ type: k.type, caster: k.caster }), kit = caster ? loadout(s, 9000 + Number(tier), B.rating, false, k) : null;
    var back = startsBack({ type: k.type }, kit);
    var wide = A.rangeMode === "expanded6", band = (A.place && A.place.ranged) || (wide ? [3, 5] : [2, 3]);
    var label = lower(k.label);
    stats[p + "foe_kind"] = k.kind;
    stats[p + "foe_label"] = label;
    stats[p + "foe_a"] = article(label);
    stats[p + "foe_back"] = back;
    stats[p + "foe_shoots"] = isRanged({ type: k.type });
    stats.combat_range_mode = wide ? "expanded6" : "legacy4";
    for (i = 1; i <= 6; i++) stats["combat_lib_" + i] = "";
    for (i = 1; i <= 4; i++) stats["combat_ally_lib_" + i] = "";
    stats.combat_lib_1 = k.type;
    stats.combat_enemy_cantrip_override = kit ? kit.cantrip : "";
    for (var c = 1; c <= 3; c++) {
      var sp = kit && kit.spells[c - 1];
      stats["combat_enemy_cast_spell_" + c + "_override"] = sp ? sp.id : "";
      stats["combat_enemy_cast_uses_" + c + "_override"] = sp ? sp.uses : 0;
      stats["combat_enemy_cast_chance_" + c + "_override"] = sp ? sp.chance : 0;
    }
    stats.combat_enemy_range = back ? between(roll(s, 62), band[0], band[1]) : 1;
    return k;
  }

  // Adds the result of round r ("W" or "L") unless that round already has one.
  function record(stats, p, r, won) {
    var res = String(stats[p + "res"] || "");
    if (res.length === r - 1) stats[p + "res"] = res + (won ? "W" : "L");
  }

  root.ArenaTourney = { ARENAS: ARENAS, run: run, validate: validate, label: label, playerMatch: playerMatch, fighterStats: fighterStats, standing: standing, roll: roll,
    repairChampion: repairChampion, toStats: toStats, setFight: setFight, setBout: setBout, loadout: loadout, spellPool: spellPool, record: record, describe: describe, roundName: roundName, odds: odds, money: money };
})(typeof window !== "undefined" ? window : global);
