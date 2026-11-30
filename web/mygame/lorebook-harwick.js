/*
 * LOREBOOK: HARWICK & ESTHORPE -- the villages and towns under the Viscounty of Harwick (House Reyner) and the people who run their halls, inns, and lodges.
 *
 * Same entry format as lorebook-data.js. This file appends to window.LOREBOOK, so it loads after lorebook-data.js.
 * Every entry unlocks when the player reaches the place or learns the person's name, and reveals later facts only when their matching scene flags are set.
 *
 * Places: Esthorpe (incorporating The Gathering Hall, The Bent Bow, Esthorpe Market, and The Archery Lodge).
 * People: Hugh Carver, Petra Larkin, and Orla Finch.
 */
(function () {
  "use strict";

  var L = window.LOREBOOK;
  if (!L || !L.entries) return;
  function truthy(v) { return v === true || v === "true"; }

  Array.prototype.push.apply(L.entries, [

    /* ------------------------------------------------------------------ PLACES */

    {
      id: "esthorpe", category: "places", title: "Esthorpe",
      sub: "A farming and archery hamlet on open grassland under Harwick",
      tags: ["Esthorpe", "Harwick", "Western Vale", "Trade", "Lodging"],
      aliases: [
        "Esthorpe", "The Gathering Hall", "Gathering Hall", "Muster Roll",
        "The Bent Bow", "Bent Bow", "Esthorpe Market",
        "The Archery Lodge", "Archery Lodge", "Target Banks", "Champions' Board"
      ],
      link: ["Esthorpe", "Bent Bow", "Esthorpe Market", "Archery Lodge"],
      unlock: function (s) { return truthy(s.eth_seen) || truthy(s.eth_arrival_seen); },
      body: function (s) {
        var out = [
          "A small, unwalled hamlet on open grassland under the Viscounty of Harwick, six miles east of Harwick and six miles west of [[oxworth|Oxworth]], with the grey hills and Dennholt lying seven miles to the south. Plain cottages of fieldstone and dark timber ring a broad grass green and a roofed stone well, backed by fenced hen-runs, wicker poultry coops, and grey geese.",
          "Esthorpe raises laying birds, eggs, and geese for the road and neighboring garrisons, and holds a long tradition of supplying archers and scouts under House Reyner's banner."
        ];
        if (truthy(s.eth_hall_seen)) {
          if (truthy(s.met_es_head)) {
            out.push("The Gathering Hall sits on the west edge of the green behind a wide porch. Inside, village head [[hugh_carver|Hugh Carver]] handles hamlet business beneath a long parchment Muster Roll listing three generations of local bowmen, while Harwick road postings and village errands hang on the back notice rack.");
          } else {
            out.push("The Gathering Hall sits on the west edge of the green behind a wide porch, holding two heavy trestle tables, a weathered parchment Muster Roll of local names, and a slatted wooden notice rack.");
          }
        }
        if (truthy(s.eth_bb_seen)) {
          if (truthy(s.met_petra)) {
            out.push("The Bent Bow is Esthorpe's low stone inn across from the well, run by [[petra_larkin|Petra Larkin]]. Its flagstone common room serves roast chicken and barley broth, downs barley ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          } else {
            out.push("The Bent Bow is Esthorpe's low stone inn across from the well, serving hot chicken broth, downs barley ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          }
        }
        if (truthy(s.eth_market_seen)) {
          out.push("Esthorpe Market fills a gravel yard beside the hedged paddocks and road bend under patched canvas awnings, where sellers weigh eggs, wrapped poultry, goose feathers, and passing road goods around an iron beam-scale.");
        }
        if (truthy(s.eth_lodge_seen)) {
          if (truthy(s.met_orla)) {
            out.push("The Archery Lodge sits along the northern edge of the green, opening out onto three grass-mounded straw target banks. Inside, bowyer [[orla_finch|Orla Finch]] works a bench stacked with bows, ash staves, and grey goose feathers, and oversees Esthorpe's seasonal bow matches from spring through autumn.");
          } else {
            out.push("The Archery Lodge sits along the northern edge of the green, opening onto three grass-mounded straw target banks where seasonal bow matches are held from spring through autumn.");
          }
          if (Number(s.eth_tourney_wins) > 0) {
            out.push("Your name stands carved into the Lodge's cedar Champions' Board with " + Number(s.eth_tourney_wins) + (Number(s.eth_tourney_wins) === 1 ? " seasonal tourney win." : " seasonal tourney wins."));
          }
        }
        return out;
      },
      see: ["western_vale", "oxworth", "hugh_carver", "petra_larkin", "orla_finch"]
    },

    /* ------------------------------------------------------------------ PEOPLE */

    {
      id: "hugh_carver", category: "people", title: "Hugh Carver",
      sub: "Village head of Esthorpe",
      role: "Village Head, The Gathering Hall (Esthorpe)",
      tags: ["Esthorpe", "Harwick"],
      aliases: ["Hugh", "Carver", "village head", "Muster Roll"],
      link: ["Hugh Carver"],
      unlock: "met_es_head",
      body: function (s) {
        var out = [
          "The village head of [[esthorpe|Esthorpe]], a spare, straight-backed human man in his early sixties with a sun-lined face, cropped iron-grey hair, and a pale scar pulling across the joint of his left thumb. Wearing a mended dark-green wool vest with a brass Reyner service clasp pinned at his collar, he works from the front trestle table in the Gathering Hall beneath Esthorpe's parchment Muster Roll."
        ];
        if (truthy(s.eth_gh_asked_village)) {
          out.push("He describes Esthorpe as a plain, proud hamlet under Viscount Baldric Reyner of Harwick: raising eggs, poultry, and goose feathers for the road while answering Harwick's summons by name off the family Muster Roll rather than like strangers.");
        }
        if (truthy(s.eth_gh_asked_service)) {
          out.push("He marched twenty-two seasons as a bowman and ridge scout under Harwick's banner until a damp bowstring snapped in frost at full draw and tore his left thumb stiff, ending his years on the line.");
        }
        if (truthy(s.eth_gh_asked_post)) {
          out.push("When his thumb retired him from war bows, Esthorpe's households put him in the village head's chair because he knew every family on the Muster Roll by face and voice and would hold Harwick's muster clerks and passing Dennholt riders to proper form.");
        }
        return out;
      },
      see: ["esthorpe", "petra_larkin", "orla_finch"]
    },

    {
      id: "petra_larkin", category: "people", title: "Petra Larkin",
      sub: "Innkeeper of The Bent Bow",
      role: "Innkeeper, The Bent Bow (Esthorpe)",
      tags: ["Esthorpe", "Harwick", "Lodging"],
      aliases: ["Petra", "Larkin", "innkeeper", "Bent Bow"],
      link: ["Petra Larkin", "Petra"],
      unlock: "met_petra",
      body: function (s) {
        var out = [
          "The sturdy, warm-mannered human innkeeper of The [[esthorpe|Bent Bow]] in her late forties, with ruddy cheeks, keen dark eyes, thick chestnut-and-grey hair braided tight under a clean kerchief, and a worn oak cudgel hooked neatly beneath her plank sideboard."
        ];
        if (truthy(s.eth_bb_asked_village)) {
          out.push("She sees a steady stream of Oxworth cattle drovers, Harwick wool wagons, and Dennholt limestone carters rolling past the green, alongside visiting bowmen during the seasonal shoots and Oxworth's retired former village head who moved down the lane.");
        }
        if (truthy(s.eth_bb_asked_self)) {
          out.push("Raised in Esthorpe tending geese and laying hens, she bought the corner stone house twelve years ago using her own egg savings and her late husband's muster pay after he failed to return from a wet autumn scout watch for House Reyner.");
        }
        if (truthy(s.eth_bb_asked_cudgel)) {
          out.push("She refuses to allow drawn steel over her flagstones, noting that one solid rap of her oak cudgel against the counter ends most quarrels between Harwick levy men and Dennholt quarry guards before a stool even tips.");
        }
        return out;
      },
      see: ["esthorpe", "hugh_carver", "orla_finch", "bram_tallow"]
    },

    {
      id: "orla_finch", category: "people", title: "Orla Finch",
      sub: "Bowyer and fletcher of The Archery Lodge",
      role: "Bowyer & Fletcher, The Archery Lodge (Esthorpe)",
      tags: ["Esthorpe", "Harwick", "Trade"],
      aliases: ["Orla", "Finch", "bowyer", "fletcher", "Archery Lodge"],
      link: ["Orla Finch", "Orla"],
      unlock: "met_orla",
      body: function (s) {
        var out = [
          "The wiry, blunt-spoken halfling bowyer and fletcher running The [[esthorpe|Archery Lodge]] in her late thirties, with wind-tanned skin, sharp grey-green eyes, short-cropped dark hair clear of a bowstring, resin- and dye-stained fingers, and a stiff leather shooting tab looped at her belt. She trades hunting bows, shortbows, and longbows from her bench and presides over Esthorpe's seasonal bow matches."
        ];
        if (truthy(s.eth_lg_asked_lodge)) {
          out.push("She credits Esthorpe's lodge to goose wings and local pride: stiff grey pinion feathers from the village coops, straight ash staves from Harwick and Caldby's wood-edge, and three generations of Reyner bowmen who built a dry bench beside the target banks.");
        }
        if (truthy(s.eth_lg_asked_self)) {
          out.push("Trained under a bowyer in Harwick, she spent eight seasons riding scout and repairing bows for Viscount Reyner's companies before taking over Esthorpe's bench from its aging fletcher ten years ago.");
        }
        if (truthy(s.eth_lg_asked_craft)) {
          out.push("She judges bowmen by whether they read the grass for downs wind instead of fighting the gust, and bars parlor magic from her chalk shooting line.");
        }
        if (Number(s.eth_tourney_wins) > 0) {
          out.push("She has carved your name onto the top column of the Lodge's cedar Champions' Board after your seasonal match victory.");
        }
        return out;
      },
      see: ["esthorpe", "hugh_carver", "petra_larkin"]
    }

  ]);
})();
