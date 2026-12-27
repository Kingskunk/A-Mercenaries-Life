/*
 * RP KNOWLEDGE: REDVEIN. The mining village's people and places, as its own people know them. Facts from lorebook-data.js;
 * the Eastcut entry follows the public endings of the Old South Tunnel quest (rv_st_*). A character whose knowledge.home is "redvein" reaches
 * this pool at learned (rp.js knowledgeReach). Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }

  RPKnowledge.pool("redvein", {
    title: "Redvein",
    entries: [
      {
        id: "gather_house", title: "The Gather House", aliases: ["Gather House", "Mara Venn", "Mara"], see: "mara_venn",
        common: function (s) {
          var t = "Redvein's public house of stove, benches, spare lamps and blankets, where notices are posted and help is collected for any household that needs it. Mara Venn, a sturdy woman with a thin scar across her cheek, keeps its notice rail, hauling lists and collection box.";
          if (truthy(s.rv_st_mara_exposed) || s.rv_st_ending === "exposed_to_mara") t += " A marker stone beside its step now names the five miners sealed in the Old South Tunnel six winters ago.";
          return t;
        }
      },
      {
        id: "red_lantern", title: "The Red Lantern", aliases: ["Red Lantern"], see: "ilyra_fen",
        common: "Redvein's roadside inn beside the Gather House, with a stove-warmed public room, beds upstairs and a walled stable yard, kept by Ilyra Fen, a tall woman with a scarred, clouded left eye."
      },
      {
        id: "eastcut", title: "The Eastcut", aliases: ["Eastcut", "the Eastcut Market", "the mine", "the mines", "the mine yard", "Taskmaster Berek", "Berek", "the taskmaster", "the Old South Tunnel"], see: "overseer_berek",
        common: function (s) {
          var t = "The working yard before Redvein's timbered mine mouths, where ore is sorted, weighed at the scale platform and sold from trestle stalls, and Scales road wardens guard the strongbox and the loaded wagons. The mine taskmaster answers to Alderford's Factor's Hall.";
          var exposed = truthy(s.rv_st_mara_exposed) || s.rv_st_ending === "exposed_to_mara";
          if (exposed) t += " It came out that six winters ago, when rain flooded the Old South Tunnel, Taskmaster Berek had its support wall spiked shut on five trapped miners and told their widows they had walked off to the Ironcrags.";
          if (truthy(s.rv_st_berek_dead)) t += " Berek is dead, killed in a fight behind the sorting shed.";
          else if (s.rv_st_ending === "exposed_to_mara") t += " The Scales guards bound him and took him down to Alderford.";
          if (exposed) t += " Alderford has sent up a new, careful taskmaster.";
          return t;
        }
      }
    ]
  });
})();
