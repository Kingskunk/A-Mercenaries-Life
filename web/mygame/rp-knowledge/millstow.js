/*
 * RP KNOWLEDGE: MILLSTOW. The lakeside milling village's people and places, as its own people and neighbors know them.
 * Facts from lorebook-hartwell.js and Tar & Teeth (64_millstow_cove.txt). Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }

  RPKnowledge.pool("millstow", {
    title: "Millstow",
    entries: [
      {
        id: "willem_halstead", title: "Willem Halstead", aliases: ["Willem", "Halstead", "The Turning Sail", "Turning Sail"], see: "willem_halstead",
        common: "The tall, easygoing innkeeper of The Turning Sail in Millstow, in his late thirties with a flour-smudged apron. His wife handles the morning baking while he serves lake-perch stew and crisp apple cider in the flagstone common room.",
        learned: "Willem Halstead, a Hartwell baker's son who married a Millstow miller's daughter and took over The Turning Sail eight years ago. He watches the mix of Hartwell grain wagons, Dunmow riders and flat-bottomed skiffs putting in from Reedmere and Oatcroft."
      },
      {
        id: "merrit_appleby", title: "Merrit Appleby", aliases: ["Merrit", "Appleby", "the village head", "Millstow Gathering Hall"], see: "merrit_appleby",
        common: "Millstow's village head, a sturdy halfling woman in her early fifties with brass spectacles and a brisk manner. She keeps the grain-measure and shore-mooring books at the Gathering Hall and posts Hartwell road notices on the rack."
      },
      {
        id: "orik", title: "Orik", aliases: ["the boatwright", "Lake Landing", "the boat-shed"], see: "orik",
        common: "The half-orc boatwright at Millstow's Lake Landing, broad-shouldered with pitch-stained forearms and blunted tusks. He builds and patches flat-bottomed oak skiffs for Millstow, Oatcroft and Reedmere.",
        learned: "Orik, a half-orc in his mid-forties who spent ten years hanging ribs on salt-water merchant hulls in Port Valen's shipyards before settling on Azure Lake twelve years ago to build oak skiffs at Millstow's landing."
      },
      {
        id: "millstow_cove", title: "Millstow's southern cove", aliases: ["southern cove", "Lake Jaw", "hooded lanterns", "Sabine Kess", "smugglers"],
        common: function (s) {
          if (truthy(s.ml_tt_beast_dead)) {
            if (s.ml_tt_ending === "village_clean" || s.ml_tt_ending === "double_cross_blood") {
              return "The reedy southern cove below Millstow where a huge lakeside predator was tearing up fishing skiffs until a traveler killed it and drove off lake smugglers who had been hiding out in the old boathouse.";
            }
            return "The reedy southern cove below Millstow where a huge lakeside predator was tearing up fishing skiffs until a traveler finally killed it; the fishing boats work the reeds safely again.";
          }
          return "The reedy southern cove below Millstow along Azure Lake. Fishermen have been coming back with slashed nets and gouged skiff hulls, and late boatmen swear they have seen hooded lanterns moving low along the water after dark.";
        }
      }
    ]
  });
})();
