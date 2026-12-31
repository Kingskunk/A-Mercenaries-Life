/*
 * RP KNOWLEDGE: ALDERFORD. The weir town's people and places, as its own people know them. Facts from
 * lorebook-data.js and alderford/*.txt. A character whose knowledge.home is "alderford" reaches this pool at learned;
 * a character whose home runs a caravan to Alderford reaches its common texts (rp.js knowledgeReach).
 * Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }

  RPKnowledge.pool("alderford", {
    title: "Alderford",
    entries: [
      {
        id: "af_lower_wharf", title: "The Lower Wharf Market", aliases: ["Lower Wharf", "the wharf market", "the beam scale", "Pell's Stores", "Nessa Pell", "the river transport"], see: "alderford",
        common: "The cobbled trading ground between the curing lofts and Alderford's barge landing, with a covered beam scale at the uphill gate, a wooden crane over the quay, bulk sheds for saltfish, wax, hides, grain and iron, and the river transport berth down to Port Valen. Nessa Pell, a compact, square-shouldered woman in wire spectacles, runs Pell's Stores under an awning beside the grain house for rope, oil, lanterns and road goods."
      },
      {
        id: "af_curing_lofts", title: "Parker's Curing Loft", aliases: ["the curing lofts", "the brine lofts", "Talia", "Talia Parker", "Maren"], see: "talia",
        common: "Four timber brine-curing sheds and an alder smokehouse at the water-side corner of Alderford's lower wharf, under the old F.P. lintel cut by Franklin Parker. His daughter Talia holds them now as one of the last independent salters on the river, turning out cured river fish, wax cakes and waterproofing tallow grease alongside her senior cutter Maren and about half a dozen local cutters and shed hands."
      },
      {
        id: "af_drowned_oar", title: "The Drowned Oar", aliases: ["Drowned Oar", "Maura", "the taphouse"], see: "maura",
        common: function (s) {
          var t = "The long timber taphouse raised on cedar piles against Alderford's wharf wall below the curing lofts, serving mutton pottage, smoked herring, spiced cider and dry beds upstairs. Maura, a lean former Iron Bull mercenary in her early forties with a slight limp and a bleached wolf-skin vest, keeps the floor quiet and the grate hot.";
          if (truthy(s.maura_cellar_cleared)) return t + " Word among the carters is that whatever nested in the old flooded imperial drain under her cellar is dead and the vault is quiet again.";
          return t;
        }
      },
      {
        id: "af_factors_hall", title: "The Alderford Factor's Hall", aliases: ["Alderford Factor's Hall", "Factor's Hall", "Factor Morzan", "Morzan", "Chief Clerk Orlov", "Orlov"], see: "morzan",
        common: "The Gilded Scales' customs house on Alderford's slip, handling river tolls, bonded stores, Letters of Credit, official weights and the contract board. Factor Morzan, a heavy-set merchant lord of House Ostrand's cadet line, holds the factor's chair behind the side door while gaunt, spectacled Chief Clerk Orlov runs the public counter and the district books.",
        learned: "The Gilded Scales' customs house on Alderford's slip, overseeing river tolls, bonded stores, Letters of Credit, official weights and outward contracts for Alderford, Whitefold and Redvein. Factor Morzan, head of House Morzan (a cadet line of House Ostrand on Port Valen's Council of Factors), sits behind the side door while Chief Clerk Orlov, bound to the Scales since youth on his father's debt, keeps the public counter and the books."
      },
      {
        id: "af_rennick", title: "Tollreeve Rennick", aliases: ["Rennick", "Master Rennick", "Osric Rennick", "the tollreeve"], see: "rennick",
        common: function (s) {
          if (s.nc_morvath_head === "osric") {
            return "The Gilded Scales' former wharf tollreeve in Alderford, a sallow, narrow-shouldered man with a pencil mustache and a brass-tipped cane who used to walk the slips with two mace-carrying dock guards leaning on independent sheds. Word on the docks says his given name was Osric, he came into his uncle's Valen merchant house, House Morvath, and left his Alderford toll post behind.";
          }
          var t = "The Gilded Scales' wharf tollreeve in Alderford, a sallow, narrow-shouldered man with a pencil mustache, a pewter scale badge and a brass-tipped cane who walks the slips with two mace-carrying dock guards collecting dues and leaning on independent sheds.";
          if (truthy(s.rennick_reported)) t += " Factor Morzan fined him four crowns and moved him off the curing sheds to the barge-berth toll booth after word reached the Hall that his weights ran light.";
          return t;
        }
      },
      {
        id: "af_timber_smithy", title: "Torvald's Timber Forge", aliases: ["the Timber Smithy", "Torvald", "Master Torvald", "Janna", "the mill-race forge"], see: "torvald",
        common: "The timber-and-granite smithy over Alderford's mill-race upstream of the weir, turning out barge hardware, mooring pins, tools and weapons by water-driven trip-hammer. Master Torvald, a one-eyed Crag Dwarf from the Ironcrags, owns the shop, while his tall journeyman Janna keeps the hammer, racks and deadlines running."
      },
      {
        id: "af_upper_weir_granary", title: "The Upper Weir Granary", aliases: ["Upper Weir Granary", "the granary", "Granary Master Bran", "Bran"], see: "bran",
        common: "The pale-boarded grain storehouse above the weir where rye and barley are held under Scales seal before loading onto Port Valen barges. Granary Master Bran, a big-jointed former barge master in his early fifties with a bad back and chalk behind his ear, watches every sack from bin to weighbridge so the weights stay honest."
      },
      {
        id: "af_chapel_althea", title: "The Chapel of Saint Althea", aliases: ["Chapel of Saint Althea", "the chapel", "Deacon Corbel", "Corbel"], see: "corbel",
        common: "The weathered stone sanctuary on the ridge above Alderford's weir, offering healing, shelter for border refugees who spin wool and mend sacks, and one strict rule: leave quarrels outside. Elderly Deacon Corbel, stooped and gentle behind wire spectacles, tends the flock and pays the Factor's Hall a quarterly wool commutation to keep collectors off his doors."
      },
      {
        id: "af_shuttle_and_bolt", title: "The Shuttle & Bolt", aliases: ["Shuttle & Bolt", "Tobias Selby", "Tobias", "the draper"], see: "alderford",
        common: "Alderford's wool-draper and road clothier above the weir, stocked with russet wool, unbleached linen, proofed canvas, storm hoods and oiled coats. Tobias Selby, a neat, square-shouldered halfling in his late fifties with brass shears on a lanyard, runs the cutting table."
      }
    ]
  });
})();
