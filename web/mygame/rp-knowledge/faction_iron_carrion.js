/*
 * RP KNOWLEDGE: THE IRON CARRION. The company, its officers and its last campaign (2026-12-13).
 * common: what people in Port Valen say. learned: what anybody who served in the ranks knows. What an officer told the
 * player alone (Kestrel's childhood, Odessa's burned shop, Ysolde's quarrel with her house) is not here: the ranks never heard it.
 * Facts from lorebook-data.js, prologue/*.txt, port_valen/port_valen.txt and varren_quests/varren_errand.txt.
 * Format: rp-knowledge/registry.js. No text names Nell or Pip: entries are sent in the loft scenes too.
 */
(function () {
  "use strict";
  var T = function (v) { return v === true || String(v) === "true"; };
  var N = function (s) { return s.name || "the player"; };

  RPKnowledge.pool("faction.iron_carrion", {
    title: "The Iron Carrion",
    entries: [
      {
        id: "iron_carrion", title: "The Iron Carrion", aliases: ["the Carrion", "the company", "Carrion Company", "mercenaries", "sellswords", "soldiering", "the army", "the old crew", "the Vanguard", "the Scouts", "Scout Company", "the Cadre"], see: "iron_carrion",
        common: "The four-hundred-strong mercenary company that fights for Port Valen when the city needs more than the Watch. Captain Vane leads it, under a black raven banner, from a walled compound near the Iron Wharves.",
        learned: function (s) {
          var sq = { vanguard: "the Vanguard, under Sergeant Varren, the same squad as Lyra", scouts: "the Scout Company, under Kestrel", cadre: "the Cadre, under Ysolde" }[s.squad];
          return "About four hundred mercenaries, old soldiers, runaways and people out of luck, under a black raven banner. Captain Joshua Vane founded it thirty years ago, after the Broken Crown War. For eight years Port Valen's Council has paid it to fight for the city, and Vane decides how. Three squads do the fighting: the Vanguard, shields and the front line, under Sergeant Varren; the Scout Company under Kestrel; and the Cadre, the ones who work magic, under Ysolde Ostrand. Surgeon Odessa runs the healing wagon and old Rorik looks after the weapons. Signing on is called taking the shilling." +
            (sq ? " " + N(s) + " served in " + sq + "." : "") + (T(s.vane_independent_operative) ? " Vane has since let " + N(s) + " work on his own." : "");
        }
      },
      {
        id: "captain_vane", title: "Captain Joshua Vane", aliases: ["Vane", "Captain Vane", "the captain", "Joshua Vane"], see: "vane",
        common: "The old captain who founded the Iron Carrion and still leads it.",
        learned: "Founder and captain of the Iron Carrion: a tall, lean man in his early sixties, black hair gone white at the temples, clean-shaven, with cold grey eyes. Always neat, in a black officer's coat with a silver raven pin. He commands from horseback and says little. He raised the company out of broken soldiers and deserters after the Broken Crown War. The veterans all tell a different story about who he was before that, and he never settles it. The pay is usually a fortnight late."
      },
      {
        id: "sergeant_varren", title: "Sergeant Varren", aliases: ["Varren", "the sergeant", "the drillmaster", "one-eyed sergeant", "one eye", "one-eyed", "shouted at us", "roll call", "roll-call", "drill"], see: "varren",
        common: "The big one-eyed sergeant who drills the Carrion's front line.",
        learned: "Sergeant of the Vanguard and the company's drillmaster: a huge man in his early fifties, the left side of his face cut up by old siege scars, the left eye blind and white, his nose broken twice. He shouts, he spits, and he checks every strap himself. His whole teaching is to stay in line, stay out of the mud, look after your iron and watch the man beside you. Praise from him is a grunt. He lost the eye in a siege before he joined Vane. In Port Valen he drills the Vanguard in the mornings and mends gear in the armory shed after."
      },
      {
        id: "kestrel", title: "Kestrel", aliases: ["the scout commander", "the head scout"], see: "kestrel",
        common: "The half-elf who leads the Carrion's scouts.",
        learned: "Leader of the Scout Company: a half-elf past sixty who looks thirty, cropped black hair, pale green eyes, a bow on her back. Very quiet. She watches everything and everybody, and can tell from a boot print who made it and when. She has no rank and doesn't want one; the scouts do what she says anyway. In the compound she keeps to the top of the watchtower. Kestrel is a name soldiers gave her, and nobody in the ranks knows the real one."
      },
      {
        id: "ysolde", title: "Ysolde Ostrand", aliases: ["Ysolde", "Ostrand", "the Cadre's handler", "tiefling", "horns"], see: "ysolde",
        common: "The horned scholar who looks after the Carrion's magic users.",
        learned: "She runs the Cadre: a tiefling in her mid-fifties with blue-grey skin, small black horns and iron-grey braids, very upright, always in a spotless coat, with silver spectacles for her charts. She comes from a rich merchant house in the city. She knows the Grey River better than any bargeman, and counts every spell and every candle the Cadre uses. Dry, strict, and careful with her people's lives. In Port Valen she has a workroom full of river charts."
      },
      {
        id: "surgeon_odessa", title: "Surgeon Odessa", aliases: ["Odessa", "the surgeon", "the healing wagon"], see: "odessa",
        common: "The Carrion's surgeon.",
        learned: "The company surgeon, a severe, hollow-cheeked woman in her late forties with black hair going silver, pinned up with a bone pin. She sews people up by lantern light and her hands never shake. She has been with Vane for ten years. She says dirty water kills more soldiers than steel, and hands out tins of camphor fat for wet feet."
      },
      {
        id: "rorik", title: "Rorik", aliases: ["Veteran Rorik", "the armorer", "the dice table", "dice"], see: "rorik",
        common: "The Carrion's old armorer.",
        learned: "The company armorer, a barrel-chested Highlander in his mid-fifties with a reddish-grey beard, a notched ear, burned forearms and a clay pipe of foul-smelling weed. He looks after everybody's blades, and he will talk anyone out of their coin at the dice table. He's old friends with Torvald, the smith at Alderford. There is another one to watch at dice, a huge grey-green half-orc with iron rings in his ears; nobody who plays him twice thinks his dice are honest."
      },
      {
        id: "carrion_compound", title: "The Carrion compound", aliases: ["the compound", "the barracks", "the Iron Wharves", "wharf duty", "harbor detail"], see: "carrion_compound",
        common: "The Carrion's walled yard near the Iron Wharves in Port Valen.",
        learned: "The company's walled yard behind the seawall in Port Valen: long wooden barracks, forges, a drill square, a watchtower and a mess serving plain food. Forty to a room, everybody snoring, and Varren's roll call before dawn. After the campaign the Vanguard was put on harbor detail, helping the Port Watch patrol the wharves by day and back by dusk. Lyra had the end cot by the door in the Vanguard barracks."
      },
      {
        id: "eastern_patrols", title: "The eastern campaign", aliases: ["the campaign", "the eastern road", "bandits", "highwaymen", "the palisade", "bog-hounds", "the march"], see: "black_sinks",
        common: "The Carrion spent the season clearing bandits off the road east of the marsh.",
        learned: function (s) {
          return "The season's work before the Black Sinks: the company marched out through Marlcross and the Limestone Cut, and spent weeks hunting highwaymen and bog-hounds. That part sat easily enough with Lyra, since the bandits shot first. " + N(s) + "'s patrol burned out a bandit palisade in the Splitjaw Ravines, and she heard about it before she ever spoke to him. While they were out east, the Aruaca took the gatehouse behind them.";
        }
      },
      {
        id: "aruaca", title: "The Aruaca", aliases: ["Aruaca", "the First People", "the mountain people", "the marsh people"], see: "first_people",
        common: "A people from the mountains and the marshes who were there long before anybody else. They raid forts and villages, and they hate the toll roads.",
        learned: "One of the clans of the First People, who lived in the marshes and mountains for thousands of years before settlers came. They see a toll at a crossing their families always used as an insult. Some of them took the Black Sinks gatehouse, and the company was paid to drive them out. A woman with them, a shaman, called out the names of the dead where they fell so their families could find them."
      },
      {
        id: "gate_battle", title: "The fight at the Black Sinks gate", aliases: ["the gatehouse", "the gate", "the battle", "the Black Sinks", "the Sinks", "the causeway", "the shaman", "the Aruaca woman", "the guardroom"], see: "black_sinks",
        common: "The Carrion took the Black Sinks gatehouse back this autumn, and the toll road opened again.",
        learned: function (s) {
          var t = "The company stormed the gatehouse along one narrow strip of stone with deep bog on both sides, under arrows, at the end of an eight-mile march in the wet. The Gilded Scales had paid Vane extra to do it on the way home. They slept that night in the ruined guardhouse. An arrow grazed Lyra's jaw. She has never liked what it was for: people driven off a crossing so a clerk could sit there again.";
          if (s.squad === "vanguard") t += " She and " + N(s) + " went in together with the Vanguard.";
          else if (s.squad === "scouts") t += " She went in with the Vanguard; " + N(s) + " came through the marsh with Kestrel's scouts.";
          else if (s.squad === "cadre") t += " She went in with the Vanguard; " + N(s) + " was with Ysolde and the Cadre.";
          if (s.squad === "vanguard") {
            if (s.gate_woman_fate === "killed") t += " At the end " + N(s) + " killed the shaman when she was cornered. Lyra looked away.";
            else if (s.gate_woman_fate === "prisoner") t += " At the end " + N(s) + " took the shaman alive and handed her to the sergeants. Lyra never did work out what to think of that.";
            else if (T(s.spared_gate_squatter)) t += " At the end " + N(s) + " had the shaman cornered and let her go. Lyra told him she didn't think he had it in him.";
          }
          return t;
        }
      },
      {
        id: "city_killings", title: "The city killings", aliases: ["Captain Trent", "Trent", "Bronner Trent", "the killings", "the murders", "the slasher", "Ulrich"], see: "bronner_trent",
        when: function (s) { return s.slasher_resolution === "arrested"; },
        common: function (s) { return "Seven people were murdered in Port Valen before it came out that the killer was Captain Bronner Trent of the city militia. He was arrested."; },
        learned: function (s) {
          return "Seven people were murdered in Port Valen. Sergeant Varren asked " + N(s) + " to look into it, and the killer turned out to be Captain Bronner Trent of the city militia, who had been trying to put the blame on a lord called Ulrich of Avir. Trent was arrested. Lyra knows it the way the whole city does.";
        }
      },
      {
        id: "stolen_raven", title: "Penrose's deserters", aliases: ["Penrose", "Dunstan Penrose", "deserters", "Splitjaw", "Ros Hay", "strongbox"], see: "dunstan_penrose",
        when: function (s) { return s.sr_ending === "taken"; },
        common: "A Carrion sergeant named Dunstan Penrose turned on a Gilded Scales toll convoy at Limestone Cut and fled into the Splitjaw Ravines with eighteen men. He was brought back in ropes and hanged in the Carrion yard.",
        learned: function (s) {
          return "Sergeant Dunstan Penrose and eighteen of his detachment robbed a Scales toll wagon at Limestone Cut while still wearing the raven. Vane sent " + N(s) + " with Corporal Ros Hay and three soldiers to bring him back from the old palisade in the Splitjaw Ravines. Penrose yielded and was hanged in the compound yard; the waverers who gave up were flogged and kept on the roll, and the strongbox went back to the Scales.";
        }
      }
    ]
  });
})();
