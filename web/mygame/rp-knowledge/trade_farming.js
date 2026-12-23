/*
 * RP KNOWLEDGE: TRADE, FARMING. What working farm folk know of the land and its work, wherever they live.
 * Kept general: a place's own crops and customs go in its local pool. Format: rp-knowledge/registry.js.
 */
RPKnowledge.pool("trade.farming", {
  title: "Farming",
  entries: [
    {
      id: "tenant_rent", title: "Rent and leases", aliases: ["rent", "the lease", "tenant", "debt note", "the landlord"],
      common: "Most farm folk rent their land from an estate on a lease. Rent is paid in a share of the crop, weighed at the estate's scale, and a bad year means a debt note to the landlord. Lose the lease and the family loses its living.",
      learned: "Estates let land on written leases and take rent as a share of the crop, weighed at their own scale. Shortfalls become debt notes, and a landlord who holds enough of them can take the lease back."
    },
    {
      id: "grain_work", title: "Grain and milling", aliases: ["grain", "rye", "barley", "wheat", "the harvest", "the mill", "milling", "threshing"],
      common: "Grain is cut at harvest, bound in sheaves, threshed and winnowed, and the sacks go to be weighed and then to the mill or the store. A wet harvest can spoil a year's grain on the floor, so the whole village turns out while the weather holds. Millers take a share of the flour for the grinding."
    },
    {
      id: "terraces", title: "Terraces and walls", aliases: ["terrace", "drystone wall", "the walls"],
      common: "Hillside fields are held up by drystone walls in steps. A fallen wall loses a season's earth, so keeping them up is everyone's work, and quarrels over them go to the village head."
    }
  ]
});
