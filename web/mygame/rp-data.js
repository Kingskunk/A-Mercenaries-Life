/*
 * RP DATA -- shared registry and helpers for interactive AI roleplay sessions.
 *
 * Character profiles (`window.RP_CHARACTERS`) and scenes (`window.RP_DATA`) live per person in
 * `web/mygame/rp-characters/*.js`, loaded right after this file and before `rp.js` in `web/mygame/index.html`.
 * Each character file calls `window.RP_DATA_HELPERS.add({ characters: { ... }, scenes: { ... } })`.
 * Then in the ChoiceScript scene (.txt), set `*set rp_active_scene "<id>"` and include
 * `[RP_SESSION:${rp_active_scene}]` on the page where the interactive roleplay happens.
 *
 * Fields:
 *   id          key in window.RP_DATA
 *   title       header shown at the top of the roleplay console
 *   subtitle    short sub-label (location or companion role)
 *   memory      boolean (default true for named NPCs, false for anonymous/generic encounters)
 *   threadId    MemPalace room base id (e.g. "cs_corve_sable") when memory is true
 *   knowsName   boolean or function(stats) -> bool: whether the NPC knows the player's name
 *   npcKnowledge string or function(stats) -> string: ONLY what this specific NPC knows (never leaks player-only quest secrets)
 *   setting     string or function(stats) -> string describing the physical room/environment
 *   companion   string or function(stats) -> string describing lasting features, usual clothing, and manner.
 *               Keep passing details such as ink on a thumb in the scene where they appear.
 *   persona     instructions for how the NPC behaves, speaks, and reacts
 *   starters    array of quick-action starter prompts the player can click with one tap
 */
(function () {
  "use strict";

  var root = typeof window !== "undefined" ? window : globalThis;
  function truthy(v) { return v === true || v === "true"; }

  function formatHowLongAgo(currentDay, pastDay) {
    var today = Number(currentDay) || 0, done = Number(pastDay) || 0;
    if (!done) return "";
    var ago = today - done;
    if (ago <= 0) return " (earlier today)";
    if (ago === 1) return " (yesterday)";
    if (ago < 14) return " (" + ago + " days ago)";
    if (ago < 60) return " (about " + Math.round(ago / 7) + " weeks ago)";
    return " (some months ago)";
  }

  function formatNonRpVisitLog(logStr, currentDay, placePhrase) {
    var raw = String(logStr || "").trim();
    if (!raw) return "";
    var today = Number(currentDay) || 1;
    var parts = raw.split("|");
    var items = [];
    for (var i = parts.length - 1; i >= 0; i--) {
      var seg = parts[i].split(":");
      if (seg.length < 2) continue;
      var d = Number(seg[0]) || 0;
      var tags = seg[1].split("+");
      var acts = [];
      for (var j = 0; j < tags.length; j++) {
        if (tags[j] === "meal") acts.push("shared a meal");
        else if (tags[j] === "sex") acts.push("spent an intimate hour together");
        else if (tags[j] === "sleep") acts.push("stayed the night");
        else if (tags[j] === "bath") acts.push("bathed");
      }
      if (!acts.length) continue;
      var diff = Math.max(0, today - d);
      var when = diff === 0 ? "earlier today" : (diff === 1 ? "yesterday" : (diff + " days ago"));
      var actStr = acts.length === 1 ? acts[0] : (acts.length === 2 ? (acts[0] + " and " + acts[1]) : (acts.slice(0, -1).join(", ") + ", and " + acts[acts.length - 1]));
      items.push(when + " (" + actStr + (placePhrase ? " " + placePhrase : "") + ")");
    }
    return items.length ? ("- Recent off-screen visits (not logged in chat, newest first): " + items.join("; ") + ".") : "";
  }

  var CORVE_GENERIC_POOLS = {
    kinks: [
      { id: "oral_focus", label: "Oral Focus", cue: "Thrives on slow, lingering mouth and tongue work—giving or receiving—before or between thrusts.", tags: ["oral"] },
      { id: "rough_hair_pull", label: "Rough Grip & Hair-Pulling", cue: "Loves firm hands bruising her hips, hair gathered tight at the nape, and raw physical force.", tags: ["rough"] },
      { id: "pinned_directed", label: "Pinned & Directed", cue: "Wants you to hold her down, pin her wrists against the bolsters, and take command.", tags: ["sub", "rough"], excludesTags: ["dom"] },
      { id: "taking_charge", label: "Taking Charge (On Top)", cue: "Wants control—climbing astride your lap, pinning your shoulders, setting the grind herself.", tags: ["dom"], excludesTags: ["sub"] },
      { id: "slow_edging", label: "Slow Edging & Teasing", cue: "Craves drawn-out friction, pausing just before the peak, and being kept aching before release.", tags: ["slow"] },
      { id: "biting_scratching", label: "Biting & Scratching", cue: "Likes teeth at her collarbone or throat and nails dragging down your shoulders as heat rises.", tags: ["marks"] },
      { id: "spanking_sting", label: "Over-the-Knee / Sting", cue: "Responds sharply to open-palm spanks across her thighs or hips balanced with immediate warmth.", tags: ["rough", "spank"] },
      { id: "neck_breath", label: "Neck, Breath & Throat Closeness", cue: "Melts for hot breath along her jaw, lips pressed to her pulse, and chest-to-chest weight.", tags: ["closeness"] },
      { id: "deep_behind", label: "From Behind / Deep Angles", cue: "Loves knees on the wool mattress, hips tilted high, and deep leverage from behind.", tags: ["deep_angle"] },
      { id: "verbal_praise", label: "Low Spoken Praise & Commands", cue: "Weakens to hoarse, plainspoken praise or quiet commands murmured directly against her ear.", tags: ["verbal"] },
      { id: "heavy_rhythm", label: "Heavy Rhythm & Bedframe Impact", cue: "Loves hard, driving, relentless cadence once warmed up rather than timid pacing.", tags: ["intense"] },
      { id: "eye_stillness", label: "Eye Contact & Stillness", cue: "Gets undone by locked eyes, slow chest-to-chest grinding, and holding stillness right at the hilt.", tags: ["eye_contact", "slow"] },
      { id: "wall_lift", label: "Pinned Against the Wall / Lifted", cue: "Loves being backed against the cedar paneling or lifted off her feet with thighs locked around your waist.", tags: ["rough", "intense", "wall"] },
      { id: "chest_hands", label: "Chest & Thigh Attention", cue: "Melts when hands and mouth linger over her breasts, ribs, and inner thighs rather than skipping straight down.", tags: ["closeness"] },
      { id: "tangled_side_lying", label: "Tangled Side-Lying & Cocooned Heat", cue: "Loves drawing you down sideways under the wool blankets, leg hooked high over your hip for deep, lazy grinding.", tags: ["closeness", "slow"] },
      { id: "dirty_talk", label: "Blunt, Shameless Dirty Talk", cue: "Loves coarse, plainspoken talk describing what you are doing and how she feels—distinct from praise or orders.", tags: ["verbal", "dirty_talk"] },
      { id: "throat_hand", label: "Firm Hand at the Throat", cue: "Thrives on a controlled, steady hand across her throat or collarbone anchoring her gaze and breath.", tags: ["rough", "sub", "throat"], excludesTags: ["dom"] },
      { id: "overstim", label: "Riding Past the First Peak", cue: "Loves when you keep a slow, steady grind or skilled fingers working right through her first climax into a second.", tags: ["overstim", "intense"] },
      { id: "grinding_hands", label: "Bare Grinding & Skilled Fingers", cue: "Works up highest from prolonged thigh-and-hip friction and deliberate handwork before penetration.", tags: ["slow", "grinding"] },
      { id: "service_kneel", label: "Kneeling & Service", cue: "Enjoys dropping to her knees beside the mattress edge to work you with mouth and hands while watching your face.", tags: ["sub", "oral"], excludesTags: ["dom"] }
    ],
    dislikes: [
      { id: "rushing_no_foreplay", label: "Rushing Without Foreplay", cue: "Cools off fast if you shove straight in without warming her up or reading her breath.", excludesTags: [] },
      { id: "rough_restraint", label: "Rough Handling & Restraint", cue: "Flinches or pushes your hands off if gripped painfully, pulled by the hair, or pinned hard.", excludesTags: ["rough", "sub", "spank", "throat", "wall"] },
      { id: "teeth_marks", label: "Teeth & Skin Marks", cue: "Pulls back sharply against biting, clawing, or bruising marks she has to hide downstairs.", excludesTags: ["marks"] },
      { id: "endless_chatter", label: "Endless Chatter & Awkward Jokes", cue: "Hates talkative pacing, questions about her past, or jokes that kill the quiet tension.", excludesTags: ["verbal", "dirty_talk"] },
      { id: "zero_response", label: "Zero Physical Response", cue: "Loses patience fast if you lie back motionless and leave all the work to her.", excludesTags: [] },
      { id: "barked_commands", label: "Cold, Barked Commands", cue: "Bristles and locks up if spoken to like a servant or ordered around coldly.", excludesTags: ["sub", "verbal"] },
      { id: "position_hopping", label: "Constant Position-Hopping", cue: "Dislikes shuffling positions every few moments before any real rhythm has time to build.", excludesTags: [] },
      { id: "flowery_flattery", label: "Flowery False Flattery", cue: "Sees through grand poetic speeches; wants honest heat rather than courtly lies.", excludesTags: [] },
      { id: "cold_detachment", label: "Avoidant Silence & No Eye Contact", cue: "Withdraws if treated mechanically with zero warmth, glance, or closeness between moves.", excludesTags: [] },
      { id: "timid_hovering", label: "Timid, Hovering Touch", cue: "Gets restless if hands hesitate lightly without committing weight, pressure, or clear intent.", excludesTags: ["slow"] },
      { id: "no_throat", label: "Hands Near Her Throat", cue: "Instantly stiffens and wrenches your wrist away if fingers press near her windpipe.", excludesTags: ["throat", "rough"] },
      { id: "no_wall", label: "Awkward Wall / Standing Angles", cue: "Dislikes being hoisted or jammed against timber walls—wants the solid wool mattress under her.", excludesTags: ["wall", "intense"] },
      { id: "no_kissing_skip", label: "Skipping Kisses Altogether", cue: "Cools off if you never kiss her lips, jaw, or throat and treat the act purely below the waist.", excludesTags: [] },
      { id: "no_dirty_talk", label: "Crude, Loud Vulgarity", cue: "Winces at loud, coarse dirty talk; prefers quiet breath and touch over crude narration.", excludesTags: ["dirty_talk", "verbal"] },
      { id: "no_overstim", label: "Pushing Past Her Peak", cue: "Turns sharply touch-sensitive right after climax and shoves hands off if you keep grinding too hard.", excludesTags: ["overstim"] },
      { id: "clumsy_groping", label: "Frantic, Clumsy Groping", cue: "Loses heat fast to rushed, uncoordinated pawing or jabbing fingers with no rhythm.", excludesTags: [] }
    ],
    positiveTraits: [
      { id: "warm_unhurried", label: "Warm & Easy", cue: "Unlocks easily to steady touch and lingers naturally between beats.", tags: ["warm", "unhurried"] },
      { id: "dryly_playful", label: "Dryly Playful", cue: "Drops quiet, half-smirking remarks when amused and teases back cleanly.", tags: ["playful"] },
      { id: "fiercely_attentive", label: "Fiercely Attentive", cue: "Reads pulse, hitched breath, and muscle tension closely and mirrors what works.", tags: ["attentive"] },
      { id: "quietly_bold", label: "Quietly Bold", cue: "Initiates without coyness—reaches first and meets your gaze evenly.", tags: ["bold"] },
      { id: "tactile_clingy", label: "Tactile & Clingy", cue: "Keeps thighs hooked, palms over your ribs, and skin pressed flush throughout.", tags: ["tactile"] },
      { id: "candid_grounded", label: "Candid & Grounded", cue: "Plainspoken about what feels good; guides your hands directly if asked.", tags: ["candid"] },
      { id: "deeply_responsive", label: "Deeply Responsive", cue: "Answers right touch immediately with hitched breath, low hums, and rolling hips.", tags: ["responsive"] },
      { id: "patient_steady", label: "Patient & Accommodating", cue: "Gives steady physical cues rather than snapping early if you test the waters.", tags: ["patient"] },
      { id: "competitive_edge", label: "Competitive Streak", cue: "Enjoys matching your strength—pushing back against your chest or testing your grip.", tags: ["competitive"] },
      { id: "soft_soothing", label: "Soft-Voiced & Soothing", cue: "Hushed, calming presence that seals the candlelit room off from the parlor below.", tags: ["soft"], excludesTags: ["vocal"] },
      { id: "mischievous_teasing", label: "Mischievous & Teasing", cue: "Playfully withholds or grins when she catches you off balance, turning tension into a game.", tags: ["playful"] },
      { id: "unflappable_steady", label: "Unflappable & Steady", cue: "Calm, grounded nerve; never rattles easily and rolls smoothly with sudden shifts in pace.", tags: ["steady"] },
      { id: "expressive_vocal", label: "Expressive & Vocal", cue: "Lets out unfiltered sighs, low curses, and ragged gasps—easy to read when you hit the right spot.", tags: ["vocal"], excludesTags: ["soft"] },
      { id: "generous_giving", label: "Generous & Giving", cue: "Takes real pride in your pleasure, watching your reactions closely to leave you thoroughly spent.", tags: ["warm"] },
      { id: "detail_focused", label: "Detail-Focused", cue: "Notices small sensory things—callouses, candlelight, heartbeat, salt air—and reacts to them directly.", tags: ["attentive"] },
      { id: "proud_self_possessed", label: "Proud & Self-Possessed", cue: "Carries quiet dignity; thaws deeply when treated as an equal rather than a commodity.", tags: ["proud"] }
    ],
    negativeTraits: [
      { id: "guarded_first", label: "Guarded at First", cue: "Stays reserved and measuring early on until steady touch and attention thaw her.", excludesTags: ["candid", "bold", "warm"] },
      { id: "impatient_stalled", label: "Impatient When Stalled", cue: "Shifts restlessly or pushes the pace forward herself if you hesitate too long.", excludesTags: ["unhurried", "patient", "slow"] },
      { id: "blunt_tongued", label: "Blunt-Tongued", cue: "Calls out clumsy angles or slack effort flatly to your face rather than faking enthusiasm.", excludesTags: ["patient", "soft"] },
      { id: "bored_routine", label: "Easily Bored by Sameness", cue: "Interest cools if the pace stays monotonous; needs deliberate escalation or contrast.", excludesTags: ["unhurried"] },
      { id: "stubborn_pace", label: "Stubborn About Pace", cue: "Resists abrupt steering; pushes back to negotiate the rhythm before yielding.", excludesTags: ["patient"] },
      { id: "quick_to_cool", label: "Quick to Cool Off", cue: "Pulls inward fast if treated brusquely, rushed coldly, or handled like furniture.", excludesTags: ["warm", "steady"] },
      { id: "demands_effort", label: "Demands Real Effort", cue: "Expects active hands, breath, and focus—refuses to carry a lazy partner alone.", excludesTags: [] },
      { id: "heavy_handed", label: "Heavy-Handed & Intense", cue: "Grips harder and speeds up faster than expected, testing whether you can match her.", excludesTags: ["soft"] },
      { id: "restless_mind", label: "Restless Mind", cue: "Attention drifts if a moment stalls without eye contact or clear focus; needs you to pull her attention back.", excludesTags: ["attentive", "steady"] },
      { id: "hates_overlooked", label: "Hates Being Overlooked", cue: "Sours noticeably if you chase only your own release and forget her pleasure.", excludesTags: [] },
      { id: "hard_to_impress", label: "Hard to Impress", cue: "Seen plenty of patrons; starts with a cool, skeptical brow until real attentiveness earns genuine heat.", excludesTags: ["responsive", "warm"] },
      { id: "sharp_bossy", label: "Sharp-Handed / Bossy", cue: "Quick to correct your hand placement or angle bluntly if you aren't hitting the mark right away.", excludesTags: ["patient", "soft", "sub"] },
      { id: "hot_and_cold", label: "Hot-and-Cold Temper", cue: "Sparks bright fast when engaged, but snaps frosty or defensive if she feels mishandled.", excludesTags: ["steady", "patient", "warm"] },
      { id: "private_secretive", label: "Private & Secretive", cue: "Clams up and turns icy if you pry into her past, family, or how she ended up at Widow Corve's.", excludesTags: [] }
    ]
  };

  function shuffleWithRng(list, rngFn) {
    var arr = list.slice(0);
    var r = typeof rngFn === "function" ? rngFn : Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function hasTagConflict(item, activeTagSet) {
    return (item.excludesTags || []).some(function (t) { return !!activeTagSet[t]; });
  }

  function pickCompatible(pool, count, sharedTagSet, rngFn) {
    var shuffled = shuffleWithRng(pool, rngFn);
    var picked = [];
    for (var i = 0; i < shuffled.length && picked.length < count; i++) {
      var cand = shuffled[i];
      if (hasTagConflict(cand, sharedTagSet)) continue;
      picked.push(cand);
      (cand.tags || []).forEach(function (t) { sharedTagSet[t] = true; });
    }
    return picked;
  }

  function rollGenericProfile(rngFn, pageId) {
    var r = typeof rngFn === "function" ? rngFn : Math.random;
    var kinkTagSet = {};
    var kinksCount = r() < 0.5 ? 2 : 3;
    var kinks = pickCompatible(CORVE_GENERIC_POOLS.kinks, kinksCount, kinkTagSet, r);

    var dislikeTagSet = Object.assign({}, kinkTagSet);
    var dislikesCount = r() < 0.5 ? 1 : 2;
    var dislikes = pickCompatible(CORVE_GENERIC_POOLS.dislikes, dislikesCount, dislikeTagSet, r);

    var traitTagSet = {};
    var positiveTraits = pickCompatible(CORVE_GENERIC_POOLS.positiveTraits, 2, traitTagSet, r);

    var negConstraintSet = Object.assign({}, kinkTagSet, traitTagSet);
    var negPicked = pickCompatible(CORVE_GENERIC_POOLS.negativeTraits, 1, negConstraintSet, r);
    var negativeTrait = negPicked[0] || shuffleWithRng(CORVE_GENERIC_POOLS.negativeTraits, r)[0];

    return {
      pageId: pageId !== undefined ? String(pageId) : "",
      kinks: kinks.map(function (k) { return { id: k.id, label: k.label, cue: k.cue }; }),
      dislikes: dislikes.map(function (d) { return { id: d.id, label: d.label, cue: d.cue }; }),
      positiveTraits: positiveTraits.map(function (t) { return { id: t.id, label: t.label, cue: t.cue }; }),
      negativeTrait: negativeTrait ? { id: negativeTrait.id, label: negativeTrait.label, cue: negativeTrait.cue } : null
    };
  }

  function parseGenericProfile(rawOrStats) {
    if (!rawOrStats) return null;
    var raw = typeof rawOrStats === "string" ? rawOrStats : rawOrStats.corve_generic_profile;
    if (!raw || typeof raw !== "string") return null;
    try {
      var obj = JSON.parse(raw);
      return obj && Array.isArray(obj.kinks) ? obj : null;
    } catch (e) {
      return null;
    }
  }

  function ensureGenericProfile(statsObj) {
    if (!statsObj) return null;
    var curPageId = statsObj.page_id !== undefined ? String(statsObj.page_id) : "";
    var existing = parseGenericProfile(statsObj);
    if (existing && curPageId && existing.pageId === curPageId) {
      return existing;
    }
    var rolled = rollGenericProfile(Math.random, curPageId);
    statsObj.corve_generic_profile = JSON.stringify(rolled);
    return rolled;
  }

  /*
   * RP CHARACTERS (2026-11-25): who a companion is, shared by every scene they appear in. A scene in RP_DATA names its
   * character ("character": key) and rp.js merges the two, scene fields winning. Character fields: npcName, memory, threadId
   * (memory is per character, so it carries between scenes), knowsName, companion (looks), persona (voice and manner),
   * npcKnowledge (what they know of the player), worldKnowledge (their horizon), profile and profileHeadings (hidden tastes).
   * Scene fields: kind (rp.js SCENE_KINDS: "intimate" or "talk"; "intimate" when left out), title, subtitle, setting, undressed, reciprocity, formatBoon, starters, beats, supportsEvaluation, and
   * scenePersona / sceneKnowledge for lines that belong to this scene only (a tryst, a harvest job, a supper talk).
   *
   * Individual companions and their scenes live in `web/mygame/rp-characters/*.js` and register via `RP_DATA_HELPERS.add(...)`.
   */
  root.RP_CHARACTERS = root.RP_CHARACTERS || {};
  root.RP_DATA = root.RP_DATA || {};

  function add(spec) {
    if (!spec || typeof spec !== "object") return;
    if (spec.characters && typeof spec.characters === "object") {
      Object.assign(root.RP_CHARACTERS, spec.characters);
    }
    if (spec.scenes && typeof spec.scenes === "object") {
      Object.assign(root.RP_DATA, spec.scenes);
    }
  }

  /*
   * RP GEAR VISUAL LOOKS:
   * rp.js builds the player's worn/carried appearance automatically from window.INVENTORY.items's existing `description`
   * (generated from tools/gear_catalog.json dossier.line for catalog items), so adding new gear requires zero extra fields
   * as long as its description is purely visual.
   *
   * RP_GEAR_LOOKS holds ONLY:
   *   1. Visual-only overrides for unique/magic items whose Inventory description mentions stats, spells, or secret backstories.
   *   2. Concrete visual looks for starting-class / origin IDs that do not live in INVENTORY.items.
   *
   * tools/check_rp_gear_looks.js (run by compile.js) enforces at compile time that EVERY wearable ID in EQUIPMENT_CATALOG
   * resolves to a clean, mechanics-free visual description here or in INVENTORY.items.
   */
  var RP_GEAR_LOOKS = {
    // Visual-only overrides (strip stats, spells, and secret backstory from Inventory text)
    grave_mantle: "long burial mantle of heavy dark wool fastened with a black-iron clasp, fine white frost lying along the folds",
    toll_seal_ring: "tarnished silver signet band stamped with a three-headed imperial hawk",
    althea_votive_ring: "smooth pale-grey flat river stone wrapped in fine silver wire",
    janna_forged_ring: "hammered wrought-iron ring inlaid with copper and stamped with a diamond touchmark",
    talia_cord_ring: "waxed hemp and dark leather braided around a pale river shell in brass wire",
    night_eye_ring: "band of black horn polished smooth by wear",
    slipknife_ring: "broad, plain ring of dark metal that feels faintly warm to the touch",
    brant_iron_heel_boots: "heavy black bull-hide boots pitch-sealed against damp and fitted with caulked iron heel-plates",

    // Starting-class & origin apparel/weapons not listed in INVENTORY.items (and `leather` armor, distinct from the leather trade good)
    leather: "shaped cuirass of boiled chestnut leather buckled at the sides with layered shoulder caps",
    buff_coat: "heavy buff-tan stitched leather coat layered with overlapped dull iron scales",
    leather_cuirass: "fitted cuirass of boiled chestnut-brown leather buckled at the sides",
    thief_leather: "close-fitting dark-brown leather jerkin laced quiet down the front",
    scout_wraps: "layered oil-rubbed brown leather and muted moss-grey wool trail wraps",
    cloth: "plain dark-grey wool scholar's robe belted over unbleached linen",
    scholars_cassock: "long charcoal-black wool cassock with plain dark horn buttons",
    reinforced_doublet: "stout dun canvas-and-wool doublet stitched thick across the shoulders",
    tailored_vest: "fitted dark slate-wool travel coat over a plain off-white linen shirt",
    traveling_cloak: "heavy road-worn slate-brown wool traveling robes belted at the waist",

    starting_cloak: "plain road-worn charcoal-grey wool cloak fastened with an iron pin",
    wool_mantle: "thick undyed oatmeal-wool mantle clasped at the shoulder with iron",
    camo_cloak: "mottled grey-and-moss wool cloak cut for brush country",
    weather_cloak: "heavy waxed brown-grey wool marcher's cloak weathered from the road",

    arming_cap: "padded unbleached off-white linen arming cap",
    camo_hood: "mottled grey-and-moss wool hood",
    scholar_coif: "plain charcoal-dark linen cap",

    starting_belt: "plain dark-brown leather belt with a dull iron buckle",
    soldiers_belt: "broad scarred brown leather soldier's belt with a heavy iron buckle",
    scabbard_belt: "narrow dark-brown leather sword-belt fitted with frog loops and brass buckles",
    satchel_harness: "crossed worn-brown leather strap-belt carrying small road pouches",

    starting_gloves: "plain worn brown leather gloves",
    leather_wraps: "strips of oiled dark-brown leather bound snug around the palms and wrists",
    archer_bracers: "stiffened chestnut-brown leather forearm bracers laced down the inner wrist",
    scribe_gloves: "soft dark-grey thin-leather gloves cut close at the fingers",

    starting_boots: "plain scuffed brown leather road boots",
    marching_boots: "heavy dark-brown hobnailed leather marching boots",
    scout_boots: "soft-soled dark-brown leather boots laced high around the calf",
    riding_boots: "tall stiff-legged chestnut-brown leather riding boots with low heels",

    ash_spear: "straight pale-ash spear with a leaf-bladed dark-iron head",
    felling_axe: "heavy two-handed broadaxe with a wide dark-iron head on a scarred ash haft",
    matched_dagger: "plain narrow-bladed bright-steel dagger in a worn brown leather sheath",
    hand_crossbow: "compact one-handed dark-wood crossbow fitted with a grey steel lath"
  };

  // Resolves equipped_armor_id === "starting" / equipped_weapon_id === "starting" via starting_armor / starting_weapon.
  // Values starting with "id:" delegate to that item's INVENTORY/RP_GEAR_LOOKS entry.
  var RP_STARTING_GEAR_LOOKS = {
    armor: {
      "scale mail": "id:scale_mail",
      "brigandine": "id:brigandine",
      "leather armor": "id:leather_armor",
      "simple clothes": "plain homespun linen shirt and coarse dark wool trousers",
      "barbarian clothes": "rough sleeveless hide vest and coarse wool trousers worn open to the weather",
      "linen shirt": "plain homespun linen shirt and dark wool trousers"
    },
    weapon: {
      "longsword": "id:longsword",
      "broadaxe": "id:felling_axe",
      "quarterstaff": "six-foot seasoned ash quarterstaff bound with iron rings",
      "shortbow": "compact recurved wooden shortbow with a waxed bowstring",
      "dagger": "id:matched_dagger",
      "falchion": "broad single-edged falchion with a slight clip at the point and a plain iron guard"
    }
  };

  var _invByIdCache = null;
  var WEARABLE_INV_CATS = { weapons: true, apparel: true, accessories: true };
  function invItemById(id) {
    if (!id) return null;
    var inv = root.INVENTORY;
    if (!inv || !Array.isArray(inv.items)) return null;
    if (!_invByIdCache || _invByIdCache._len !== inv.items.length) {
      var map = { _len: inv.items.length };
      for (var i = 0; i < inv.items.length; i++) {
        var it = inv.items[i];
        if (it && it.id && (it.equip || WEARABLE_INV_CATS[it.category])) map[it.id] = it;
      }
      _invByIdCache = map;
    }
    return _invByIdCache[id] || null;
  }

  function cleanGearLookText(raw) {
    var t = String(raw || "").trim().replace(/\.\s*$/, "");
    if (!t) return "";
    // Strip leading indefinite articles ("A broad belt..." -> "broad belt...") and lowercase ordinary sentence-start words
    t = t.replace(/^(?:An|A)\s+/, "");
    if (/^[A-Z][a-z]/.test(t) && !/^(?:Alderford|Ironcrag|Port Valen|Valen|Torvald|Talia|Janna|Rorik|Brant|Gilded|Meridian|Saint|Coldspine|Longshade|Dunmow|Hartwell|Stenmark|Ashrun)\b/.test(t)) {
      t = t.charAt(0).toLowerCase() + t.slice(1);
    }
    return t;
  }

  function resolveGearLook(id, slot, stats) {
    var key = String(id || "").trim();
    if (!key || key === "none") return "";
    if (key === "starting") {
      var bucket = (slot === "armor") ? RP_STARTING_GEAR_LOOKS.armor : RP_STARTING_GEAR_LOOKS.weapon;
      var rawName = (slot === "armor")
        ? String((stats && (stats.starting_armor || stats.armor_prose)) || "").toLowerCase().trim()
        : String((stats && (stats.starting_weapon || stats.weapon_prose)) || "").toLowerCase().trim();
      var mapped = bucket && bucket[rawName];
      if (!mapped) return "";
      if (mapped.indexOf("id:") === 0) return resolveGearLook(mapped.slice(3), slot, stats);
      return cleanGearLookText(mapped);
    }
    if (Object.prototype.hasOwnProperty.call(RP_GEAR_LOOKS, key)) {
      return cleanGearLookText(RP_GEAR_LOOKS[key]);
    }
    var item = invItemById(key);
    if (item && item.description) {
      var desc = typeof item.description === "function" ? item.description(stats || {}) : item.description;
      return cleanGearLookText(desc);
    }
    return "";
  }

  root.RP_GEAR_LOOKS = RP_GEAR_LOOKS;
  root.RP_STARTING_GEAR_LOOKS = RP_STARTING_GEAR_LOOKS;

  root.RP_DATA_HELPERS = {
    POOLS: CORVE_GENERIC_POOLS,
    rollGenericProfile: rollGenericProfile,
    parseGenericProfile: parseGenericProfile,
    ensureGenericProfile: ensureGenericProfile,
    truthy: truthy,
    formatHowLongAgo: formatHowLongAgo,
    formatNonRpVisitLog: formatNonRpVisitLog,
    resolveGearLook: resolveGearLook,
    add: add
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { RP_DATA: root.RP_DATA, RP_CHARACTERS: root.RP_CHARACTERS, RP_DATA_HELPERS: root.RP_DATA_HELPERS, RP_GEAR_LOOKS: RP_GEAR_LOOKS, RP_STARTING_GEAR_LOOKS: RP_STARTING_GEAR_LOOKS };
  }
})();
