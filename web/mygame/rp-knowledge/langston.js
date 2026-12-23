/*
 * RP KNOWLEDGE: LANGSTON. The market town's people and places, as its own people know them. Facts from lorebook-langston.js;
 * the Wolves of Langston entries follow the story's flags. A character whose knowledge.home is "langston" reaches this pool
 * at learned; a character whose home runs a caravan to Langston reaches its common texts (rp.js knowledgeReach).
 * Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }
  function wolvesKnown(s) { return Number(s.wol_funeral_day) > 0 || truthy(s.wol_met_mayor) || truthy(s.wol_chapter_6_complete); }

  RPKnowledge.pool("langston", {
    title: "Langston",
    entries: [
      {
        id: "anathram", title: "Mayor Anathram", aliases: ["the mayor", "Tanya Anathram", "Anathram", "Buttercup"], see: "anathram",
        common: "Langston's mayor, a scarred, heavily muscled half-orc woman in her mid-forties with a silver-streaked queue and a tailored green coat. She hears petitions and disputes at the long table in Langston Hall with her great mastiff war-dog, Buttercup, beside her, and has no patience for small talk."
      },
      {
        id: "pickled_hen", title: "The Pickled Hen", aliases: ["Pickled Hen", "the Hen", "Harlan Vetch", "Harlan"], see: "harlan_vetch",
        common: "Langston's inn, off the market square. Harlan Vetch keeps it, a thickset, balding man in his late fifties whose eyes never leave the front door and his customers' hands."
      },
      {
        id: "cord_and_kettle", title: "The Cord & Kettle", aliases: ["Cord & Kettle", "Ansel Reed"], see: "ansel_reed",
        common: "The general store off Langston's market square, kept by Ansel Reed, a broad, plain-speaking man in half-moon spectacles who measures cord against the marks on his counter and tells you straight whether he has what you need."
      },
      {
        id: "sun_temple", title: "The Sun Temple", aliases: ["the temple", "True Sun Temple", "the Order of Radiant Light", "Order of Radiant Light", "the Radiant Light", "Veyra", "the Dawn-Warden"], see: "true_sun_temple",
        common: function (s) {
          var t = "A pale limestone temple with a sunburst spire on Langston's eastern edge, with an open-air altar in its courtyard and a cemetery behind. The Order of Radiant Light, clerics of the Church of the True Sun, raised it long ago in the name of Veyra the Dawn-Warden, who guards the threshold of the dead. Its door is open at any hour.";
          if (truthy(s.wol_chapter_6_complete)) t += " Since its cleric was taken away, the Order has sent a caretaker and two novices to serve the temple and the villages round it, and asked the town for patience.";
          return t;
        },
        learned: function (s) {
          var t = "A pale limestone temple with a sunburst spire on Langston's eastern edge, raised long ago by the Order of Radiant Light in the name of Veyra the Dawn-Warden. The town stands on ground once ruled by the dead, and the Order's sworn keepers renew the old rites that hold the graves still; once a whole community served there, but lately only one cleric.";
          if (truthy(s.wol_chapter_6_complete)) t += " Since that cleric was taken away, the Order has sent a caretaker and two novices to serve the temple and the villages round it, and can spare no more.";
          return t;
        }
      },
      {
        id: "maybelline_killing", title: "Maybelline's death", aliases: ["Maybelline", "the killing", "the murder", "the werewolf", "Solaine", "Tomlin"], see: "maybelline",
        when: wolvesKnown,
        common: function (s) {
          var t = "Maybelline, a gentle Langston girl of nineteen who was to marry Tomlin the herbalist, was killed, and the whole Vale was shaken. Her funeral was held at the Pickled Hen and she is buried behind the Sun Temple, where fresh flowers keep appearing on her grave.";
          if (!truthy(s.wol_chapter_6_complete)) return t + " Her killer has not been found, and the mayor wants them found.";
          t += " Her killer was named before the whole town in the market square: Solaine, the young cleric of the Sun Temple, who turned into a wolf in front of them and carried Tomlin off, badly torn, toward the temple.";
          if (truthy(s.wol_ch6_solaine_cured)) t += " The curse was broken beneath the temple.";
          return t + " The Hall found her guilty, and with the consent of Maybelline's parents the Order of Radiant Light took her away to serve a penance for life in one of its closed houses. Tomlin recovered at his cottage.";
        }
      },
      {
        id: "tomlin_herbalist", title: "Tomlin's herb garden", aliases: ["Tomlin", "the herbalist", "Tomlin's cottage"], see: "tomlin",
        common: "Tomlin, a handsome, bearded man in his late twenties, is Langston's herbalist. He lives at the western end of town beside a crowded herb garden and sells herbs, tonics and scents from his workroom."
      },
      {
        id: "roi_druid", title: "Roi Sunderhammer", aliases: ["Roi", "the druid", "Roi's Grove", "the grove"], see: "roi",
        common: "A stocky old mountain dwarf druid with a beard braided with river grass, sent to Langston by his circle. He lives in a grove of old trees south-west of town and comes to the market some days. Wolves came down from the hills last winter and took the road for a larder, and folk say he has been teaching them otherwise."
      }
    ]
  });
})();
