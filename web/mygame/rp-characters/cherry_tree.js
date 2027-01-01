/*
 * RP CHARACTER: Cherry Tree House (Dunmow, Kilnshore) — Anonymous parlor companion
 * Loaded after rp-data.js and before rp.js (see web/mygame/index.html).
 */
(function () {
  "use strict";
  var root = typeof window !== "undefined" ? window : globalThis;
  var H = root.RP_DATA_HELPERS;
  var truthy = H.truthy;

  H.add({
    scenes: {
      cherry_tree_generic: {
        voiceGender: "female", bedFrame: true,
        id: "cherry_tree_generic",
        kind: "intimate",
        supportsEvaluation: true,
        title: "Private Chamber — Cherry Tree House",
        subtitle: function (s) {
          return truthy(s.dm_ct_stay_overnight)
            ? "Upstairs in Kilnshore · Full Night"
            : "Upstairs in Kilnshore · Private Hour";
        },
        // Anonymous encounter ("whichever woman is free"): no cross-visit memory sharing
        // between different unnamed women, and she does not know the player's name.
        memory: false,
        knowsName: false,
        knowledge: {
          home: "dunmow",
          pools: { grey_marches: "common", western_vale: "learned" },
          skip: ["maude_harker"],
          max: 3
        },
        setting: function (s) {
          var temp = s.temperature_band || "temperate";
          var weatherLine = "The room is quiet and sheltered from the lake air behind the thick timber walls and the city rampart outside.";
          if (temp === "freezing" || temp === "cold") {
            weatherLine = "A clay brazier of glowing kiln charcoal sits by the hearthstone, throwing steady dry heat across the floorboards.";
          } else if (temp === "warm" || temp === "hot") {
            weatherLine = "The wooden shutter above the courtyard cherry tree is propped open a finger's width, letting a cool breeze off Azure Lake drift across the bed.";
          }
          return [
            "Upstairs private chamber at Cherry Tree House, a quiet unmarked timber parlor house tucked behind a high plank fence and an old cherry tree along Kilnshore's wall lane in Dunmow.",
            "The room is low-raftered and dim in tallow candlelight, smelling faintly of dried herbs, beeswax, and clean wool. A ceramic pitcher of fresh water, a basin, a mild herb-scented soap cake, two soft linen washcloths, and two folded dry linen towels sit on a washstand beside an oak bed piled with thick wool blankets and bolsters.",
            weatherLine,
            "The wooden bolt is slid shut across the doorframe."
          ].join(" ");
        },
        companion: function (s) {
          var desc = s.dm_ct_generic_desc || "a quiet kiln-ward woman darning a cuff near the stove";
          return "She works at Maude Harker's parlor house by the cherry tree in Kilnshore. Across the parlor benches she appeared as " + desc + ", and joined the player with an easy, unhurried nod. Neither offered or asked for a name; the arrangement is plain, discreet, and grounded.";
        },
        npcKnowledge: "She works at Cherry Tree House in Kilnshore, Dunmow, beneath the shadow of the city wall near Azure Lake. She knows only what she can see in this room: the player's build, skin, and the gear the player just took off. Not the player's name, past quests, or private dealings.",
        persona: [
          "She is tactile, grounded in a gritty low-fantasy world, and reacts authentically to her specific personality traits, desires, and boundaries.",
          "She does not know the player's name and never invents one for the player.",
          "She does not chatter excessively or use modern slang; her dialogue is sparse and natural, letting physical touch, breath, grip, and small gestures carry the intimacy.",
          "Express her tastes strictly through natural body language, tone, and physical reaction—never name stats, lists, traits, or game mechanics aloud."
        ].join(" "),
        starters: [
          "Let her take the lead and draw you down onto the wool mattress.",
          "Catch her by the waist, pull her flush against your chest, and kiss her throat.",
          "Guide her onto the bed's edge and trace her jaw and shoulders.",
          "Step close, test her warmth, and murmur quietly to ask how she wants tonight."
        ],
        beats: [
          { label: "▸ Let her lead", prompt: "Continue the moment naturally, letting her take the lead." },
          { label: "Read her cues", prompt: "Pause close against her skin, gauging her breath and murmuring softly to feel out what she wants." },
          { label: "Slow & lingering", prompt: "Slow the rhythm down, drawing out the touch and taking your time with her." },
          { label: "Rougher & urgent", prompt: "Tighten your grip and quicken the pace with raw, urgent intensity." },
          { label: "Shift position", prompt: "Shift position on the mattress, guiding her body into a new angle." },
          { label: "Pull her close", prompt: "Draw her flush against your chest, feeling her breath and warmth against your skin." }
        ]
      }
    }
  });
})();
