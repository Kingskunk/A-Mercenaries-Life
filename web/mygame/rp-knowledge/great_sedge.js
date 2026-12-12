/*
 * RP KNOWLEDGE: THE GREAT SEDGE. What the fen people know of the warlord and the bog.
 * Facts from lorebook-data.js (skell, great_sedge). Format: rp-knowledge/registry.js.
 */
RPKnowledge.pool("great_sedge", {
  title: "The Great Sedge",
  entries: [
    {
      id: "skell", title: "Warlord Skell", aliases: ["Skell", "the warlord"], see: "skell",
      common: "The warlord who holds the Sedge from Gryke, the old legion fort sinking into the fen. Skell takes tribute in peat, eels and spearmen, since the fen has no coin.",
      learned: "The warlord who holds the Sedge from Gryke, the old legion fort sinking into the fen. Skell takes tribute in peat, eels and spearmen, since the fen has no coin. Said to have been a sergeant in the legion garrison at Gryke, which dissolved where it stood thirty years ago; Skell took command of the ruins. Skell's people alone know the brushwood tracks across the Sedge."
    },
    {
      id: "sedge_rum", title: "Rum", aliases: ["fen rum", "Sedge rum"], see: "great_sedge",
      common: "The fen towns make rum and pay part of their tribute to Skell in casks.",
      learned: "The fen towns make rum and pay part of their tribute to Skell in casks. The Black Oath smuggles the rum into Port Valen through the Silt-Gates."
    }
  ]
});
