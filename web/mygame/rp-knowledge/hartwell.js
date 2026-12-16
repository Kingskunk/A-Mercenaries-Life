/*
 * RP KNOWLEDGE: HARTWELL. What people of the viscounty town and the villages under it know of Hartwell's places and people,
 * past the realm pool's entries on Hartwell, Oxworth, Palmcote and Millstow. Facts from lorebook-hartwell.js.
 * Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }

  RPKnowledge.pool("hartwell", {
    title: "Hartwell",
    entries: [
      {
        id: "daven_marsh", title: "Daven Marsh", aliases: ["Daven", "the cattle buyer", "the tax collector"], see: "daven_marsh",
        common: function (s) {
          var t = "A loud, heavy-set cattle buyer and tax collector out of Hartwell who works Oxworth's pens with hired drovers.";
          if (truthy(s.ox_hh_daven_dead)) return t + " He died in a fight in the Yoke & Horn's cart yard; his widow Vera keeps the buying accounts now.";
          if (s.ox_hh_ending === "exposed_to_bram") return t + " His tax books were found crooked, charging Oxworth herders double, and he is sitting in Hartwell Keep's lockup waiting on the Viscountess's judge.";
          return t;
        }
      },
      {
        id: "renata_dray", title: "Renata Dray", aliases: ["Renata", "Dray", "The Golden Press", "Golden Press", "the inn"], see: "renata_dray",
        common: "The tiefling woman who keeps The Golden Press, Hartwell's main inn: composed, bronze-red skinned with swept-back dark horns and cool pale-grey eyes. Her kitchen serves olive-roasted mutton and spiced perry, and oil merchants fill the taproom.",
        learned: "Renata Dray, a composed tiefling in her mid-thirties who kept books for a Port Valen Middle Ward shipping house for ten years before buying the lease on The Golden Press six years ago. She runs the inn cleanly for Hartwell's oil merchants and road travelers, and describes House Falwick's rule as a counting-house with battlements."
      },
      {
        id: "harland_kemp", title: "Harland Kemp", aliases: ["Harland", "Kemp", "Hartwell Hall", "Town Steward", "the Steward", "Contract Board"], see: "harland_kemp",
        common: "Hartwell's Town Steward at Hartwell Hall, a lean, brisk man in his early fifties wearing House Falwick's brass clasp. He oversees the clerks' counters, oil-press weigh-rolls, road notices and the town Contract Board.",
        learned: "Harland Kemp, Town Steward of Hartwell for Viscountess Odile Falwick. He handles oil-press weigh-rolls, trade charters, road warrants and dispatches from Palmcote, Oxworth and Millstow, referring noble petitions up to Hartwell Keep. He speaks diplomatically about Hartwell's quiet rivalry with Langston over regional market standing."
      },
      {
        id: "tamsin_webb", title: "Tamsin Webb", aliases: ["Tamsin", "Webb", "Measure & Pack", "The Measure & Pack", "Tradesmen's Row"], see: "tamsin_webb",
        common: "The sharp-eyed outfitter running The Measure & Pack on Hartwell's Tradesmen's Row. She sells rope, hooded lanterns, lamp oil, waxed oilcloth and road gear to couriers and oil-wagon crews."
      },
      {
        id: "gavin_holt", title: "Gavin Holt", aliases: ["Gavin", "Holt", "Anvil & Bit", "The Anvil & Bit", "the smith", "blacksmith"], see: "gavin_holt",
        common: "The broad-shouldered blacksmith running The Anvil & Bit on Hartwell's Tradesmen's Row, forging practical blades, mail and harness iron for Vale travelers and town watchmen.",
        learned: "Gavin Holt, who spent twelve years shoeing chargers and riveting mail for House Falwick's riders before leasing The Anvil & Bit. Because House Gault has no local iron mines, every bar on his rack comes from Stenmark on Gilded Scales wagons, so he pays fair coin for sound scrap steel and second-hand weapons."
      },
      {
        id: "rowland_shaw", title: "Knight-Captain Rowland Shaw", aliases: ["Rowland", "Shaw", "Knight-Captain Shaw", "Captain Shaw", "Captain Rowland Shaw", "Hartwell Keep", "the Keep", "Gate Captain", "the garrison", "Milo Falwick", "Wren Falwick"], see: "rowland_shaw",
        common: function (s) {
          var t = "The Knight-Captain of the gate at Hartwell Keep above Stonehouse Lane, a lean, weathered soldier in House Falwick's forest-green and gold surcoat who commands the forty-man household company patrolling the Palmcote, Oxworth and Millstow roads.";
          if (s.ox_hh_ending === "exposed_to_bram" && !truthy(s.ox_hh_daven_dead)) return t + " His gatehouse cells are holding Daven Marsh while he awaits Viscountess Odile's magistrate.";
          return t;
        },
        learned: function (s) {
          var t = "Knight-Captain Rowland Shaw, Gate Captain of Hartwell Keep, overseeing House Falwick's forty-man household company of riders and halberdiers. He guards the press-house tax chests and answers directly to Viscountess Odile Falwick, her merchant-connected consort Milo Falwick, and their hard-riding heir Wren Falwick.";
          if (s.ox_hh_ending === "exposed_to_bram" && !truthy(s.ox_hh_daven_dead)) return t + " His gatehouse cells are currently holding Daven Marsh on crooked tax charges out of Oxworth.";
          return t;
        }
      },
      {
        id: "stonehouse_lane", title: "Stonehouse Lane", aliases: ["Ferrand House", "Rourke House", "the terrace"],
        common: "The quiet limestone lane climbing above Hartwell Market toward Hartwell Keep, lined with walled gardens and the townhouses of estate families and well-off merchants.",
        learned: "The quiet upper limestone lane beneath Hartwell Keep. House Ferrand keeps a townhouse there behind a wrought-iron olive-tree gate, dark-shuttered Rourke House sits further up the cobbles, and Vera Marsh's blue-shuttered house stands along the lane."
      }
    ]
  });
})();
