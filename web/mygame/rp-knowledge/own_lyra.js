/*
 * RP KNOWLEDGE: LYRA'S OWN PAST WITH THE PLAYER, in detail (2026-12-13). Her notes (rp-data.js lyra npcKnowledge) hold the outline
 * and go out every time; these go out only when the talk turns to them, so she can answer a question about any part of it.
 * Only she is linked to this pool. Facts from prologue/*.txt, port_valen/lyra_quests/*.txt and alderford/rennick.txt, each
 * following the flags those scenes set. What she was never told is said plainly, so the AI does not fill it in.
 * No text names Nell or Pip: entries are sent in the loft scenes too. Format: rp-knowledge/registry.js.
 */
(function () {
  "use strict";
  var T = function (v) { return v === true || String(v) === "true"; };
  var N = function (s) { return s.name || "the player"; };
  var court = function (s) { return s.tc_ending === "court" || s.tc_ending === "court_weak"; };

  RPKnowledge.pool("own.lyra", {
    title: "Lyra and the player",
    entries: [
      {
        id: "ly_alderford", title: "The night at Alderford", aliases: ["Alderford", "the Drowned Oar", "the taphouse", "chestnuts", "the barges"],
        learned: function (s) {
          var t = "After the gate the company walked fourteen miles in freezing rain to Alderford, the river town, camped in a wet meadow, and then went down the river to Port Valen on four barges.";
          if (T(s.visited_lyra_taphouse)) {
            t += " That night Lyra had a table by the fire in the taphouse, the Drowned Oar, and " + N(s) + " came and sat with her over cider and hot chestnuts.";
            if (T(s.discussed_lyra_valen)) t += " He asked her what Port Valen was like, and she warned him about Dredge-End and the Black Oath.";
            if (T(s.discussed_lyra_archery)) t += " He asked how she came to use a bow, and she told him about shooting rats in the granary.";
            if (T(s.discussed_lyra_pact)) t += " They drank to having kept each other alive at the gate.";
            if (T(s.lyra_pay_generous)) t += " She told him what her pay was for: her family, and boots that didn't split.";
            else if (T(s.discussed_lyra_pay)) t += " He asked about her pay, and she only told him about new boots and something strong to drink.";
          } else t += " She sat by the fire in the taphouse, the Drowned Oar. " + N(s) + " didn't join her.";
          return t;
        }
      },
      {
        id: "ly_camp_fire", title: "The night before the battle", aliases: ["the supply cart", "plum liquor", "the flask", "the pact", "the night before"],
        learned: function (s) {
          return "The rain, the cold and the cook-tents the night before the Black Sinks. " + (T(s.visited_lyra)
            ? N(s) + " sat down at her little fire beside the supply cart. She told him she didn't like the job, and that her gran used to say the Aruaca crossed there before there was a road. She had rough plum liquor in a pewter flask. She wouldn't say where she came from, only 'downriver'." + (T(s.prep_lyra_pact) ? " They said they'd watch each other's backs." : "")
            : "They had only just swapped names at the supply cart. He didn't come to her fire.");
        }
      },
      {
        id: "ly_five_silver", title: "The five silver", aliases: ["five silver", "five marks", "silver marks", "the loan", "paid you back", "paid me back", "back rent"],
        learned: function (s) {
          return "Cobb told her on the landing that Anneth was dead and five silver marks were owing by the end of the month. " + N(s) + " had heard, and offered to find the money. " +
            "He brought it to her cot in the barracks, all five, where nobody would see. She had been working out who would buy the stolen ring off her." + (T(s.lyra_repaid) ? " About two weeks after that, the morning the pay-chest opened, she gave him all five back. She says paying him was the second thing she did; the first was eat." : "") +
            " Later it came out that three of the five were a debt Grell had made up" + (T(s.tc_proof_book) ? ", and Cobb gave her those three back." : ", but with the page gone she never saw that money again.");
        }
      },
      {
        id: "ly_anneth_death", title: "How Anneth died", aliases: ["Anneth", "your aunt", "my aunt", "the workbox", "the morning she died", "smothered"],
        learned: function (s) {
          return "Lyra was away with the company and heard of it four months late. In the morning Anneth was cold in her bed: no blood, nothing broken. Her workbox was by the loom with the lid up, empty, before the morning horn. " +
            "The steward said she was behind on the rent, and Anneth always paid early in case she forgot. Joss Grell had let himself in with his own key, smothered her in her sleep, and taken whatever thread was in the workbox. The Port Watch never sent anybody." +
            (T(s.tc_finished) ? " The scissors and needles were found in Grell's room afterwards and are back in the box by the loom." : "");
        }
      },
      {
        id: "ly_thread", title: "The grey thread", aliases: ["the thread", "grey cord", "the spool", "ground bone", "bone thread", "who the thread was for"],
        learned: function (s) {
          return "A half-wound spool of stiff grey cord that smelled of resin and cold ash, under a loose floorboard by the loom. Angel said it was flax treated with resin and ground bone, spun with an odd reverse twist, and that she had seen finished work like it twice in five years, among old families up on the Avenue. Simeon tested a piece and said it was a very old way of working, from the First Dynasty, long before the Empire, and not any guild's. Somebody paid Anneth to spin it in small batches and told her nothing. A letter in Severin Morvath's case said the thread was for a rite, so it was for some cult, and Anneth never knew. Lyra doesn't know which cult or what the rite is, and doesn't want to. She left the spool with Simeon and has made her peace with it." +
            (T(s.sp_card) ? " Nell found a card in with Anneth's needles: a list of sizes in somebody else's neat handwriting, ticked off all but the last, with 'curtains?' written underneath by Anneth. Lyra gave it to " + N(s) + " to take to Simeon, so that she wouldn't start asking about it. She hasn't been told what the sizes were for." : "");
        }
      },
      {
        id: "ly_simeon", title: "Simeon Penn and the attack on his shop", aliases: ["Simeon", "Simeon Penn", "the appraiser", "the mage", "Simeon's shop"],
        learned: function (s) {
          var how = {
            flank: N(s) + " got in quietly by the back window while Lyra shot through the broken front one, and they caught all three by surprise.",
            jump_flank: N(s) + " jumped clean up to the back window while Lyra shot through the broken front one, and they caught all three by surprise.",
            lure_flank: N(s) + " made a false noise of Watchmen at the front, then came in by the back window while Lyra shot through the broken front one.",
            disguise_bluff: N(s) + " walked in looking like a Watchman, by magic, and one of them ran for it before the fight even started.",
            flames_breach: N(s) + " made the mage's own flame flare up in his face, and they went in through the front while the room was dark.",
            alerted: N(s) + " tried the back window and was heard, so Lyra came in through the front and they fought all three head on.",
            breach: "They went straight in through the front door together."
          }[s.nine_court_rescue_approach] || "";
          return "Simeon was a customs clerk until he refused to fake a shipping record, and they threw him out twenty years ago. Angel kept him in work. He has a small shop off Lantern Lane in the Middle Ward, thick spectacles and a dry tongue. He asked at the customs tower about the thread, and somebody talked. When Lyra and " + N(s) + " came back for his answer, a mage in a grey coat and two men with blades were in there, about to burn his papers. " + how +
            " Simeon came out of it with a cut arm. They hid him in the cellar under Angel's shop" + (Number(s.sp_home_day) ? " until Severin Morvath was dead, and now he's back in his own shop, with new glass and a new lock." : ", and he has worked there since.") + (s.tc_ending === "court" ? " He swore to Morvath's accounts in front of the magistrate, shaking like a leaf." : "") + " She worries about him.";
        }
      },
      {
        id: "ly_open_hand_room", title: "Her room over the Open Hand", aliases: ["the Open Hand", "Angel", "the cellar", "the pawnshop", "over the shop"],
        learned: function (s) {
          return "Angel has known Lyra since Lyra was stealing: she bought clean goods from her for years and asked no questions. When they began asking about the thread, Angel gave her the small loft room over the shop, so she could get out of the barracks and away from Varren's roll call. All the planning was done up there or in the cellar, with Simeon at the table." +
            (T(s.tc_finished) ? " When Lyra moved home she took Angel's second-best pillow with her. Now she works there every morning, and has told Angel that two of the gold rings are brass." : "");
        }
      },
      {
        id: "ly_manifest", title: "The customs manifest", aliases: ["the manifest", "customs tower", "the shipments"],
        learned: function (s) { return "The paper Simeon nearly died for, which he had hidden in his coat. It showed the resin and bone shard coming into the city for House Morvath, cleared at Alderford under the seal of the toll collector there, a man called Rennick. That is why " + N(s) + " went upriver. Lyra stayed, because of her family, and dug around in the city with Angel."; }
      },
      {
        id: "ly_rennick", title: "Osric Rennick", aliases: ["Rennick", "the tollreeve", "the toll collector", "Severin's nephew", "Morvath's nephew"],
        learned: function (s) {
          var t = "The toll collector at Alderford. His seal was on every load of resin and bone that came down the river for House Morvath. ";
          if (T(s.nc_osric_told) || T(s.nc_cori_met)) t += N(s) + " found out that he is Severin Morvath's nephew and signed whatever his uncle sent. ";
          t += s.nc_morvath_head === "osric" ? "He has Severin's ring now and is head of the house. Lyra would rather he was in a cell." : "As far as Lyra knows he is still taking tolls, and nothing ever happened to him. She would rather he was in a cell.";
          return t + " She has never dealt with him herself.";
        }
      },
      {
        id: "ly_severin", title: "Severin Morvath", aliases: ["Severin", "Morvath", "House Morvath", "the tomb", "the barrow", "Ashstone Barrow", "the letter case", "the accounts", "the spinner matter", "the signet", "the Morvath ring"],
        learned: function (s) {
          var t = "Head of House Morvath, a merchant family in Port Valen. He paid Grell three gold crowns to kill Anneth, because she had become a problem, and Grell never asked him why. He hired a crew to dig into an old tomb called the Ashstone Barrow, and died in there. " + N(s) + " brought back his leather letter case with the accounts in it. Lyra found the line herself: 'Grell, the spinner matter, settled. 3 crowns.' Her hands shook. Lyra never met Severin. How he died, and what he wanted in there, she knows only as far as " + N(s) + " has told her. ";
          if (s.nc_morvath_head === "osric") t += "His gold ring, which makes whoever holds it head of the house, went to his nephew Osric Rennick. Lyra was not pleased.";
          else if (s.nc_morvath_head === "corisande") t += "His gold ring, which makes whoever holds it head of the house, went to his daughter Corisande.";
          else if (s.nc_morvath_head === "sold") t += N(s) + " sold his gold ring, which makes whoever holds it head of the house, to Angel for six crowns. Lyra didn't like it.";
          else if (T(s.has_morvath_signet)) t += N(s) + " still has his gold ring, which makes whoever holds it head of the house. Lyra hopes it drives the family mad.";
          return t;
        }
      },
      {
        id: "ly_corisande", title: "Corisande Morvath", aliases: ["Corisande", "Severin's daughter", "Morvath's daughter"],
        when: function (s) { return T(s.nc_cori_met); },
        learned: function (s) {
          return "Severin Morvath's daughter, who did the family's accounts. Lyra has never met her. " + N(s) + " has." + (s.nc_morvath_head === "corisande" ? " She runs the house now. " + N(s) + " told Lyra that she had wanted Severin dead as much as anyone, and never said she knew about Anneth. Lyra's answer was that she'd better not have known." : " He says she told him about the tomb her father never came back from.");
        }
      },
      {
        id: "ly_black_wax", title: "The letter with the black wax", aliases: ["black wax", "the knot", "the unsigned letter", "the letter"],
        learned: "An unsigned letter that was in Severin's case, sealed in black wax with a knot twisted the wrong way round, like the thread. It said the old source was spent, and that there must be bone and gum for the thread, and thread enough for the rite. Simeon is trying to find out who sent it. That's his business now. Lyra told him she is finished with it, and she meant it."
      },
      {
        id: "ly_grell", title: "Joss Grell", aliases: ["Grell", "the Black Lantern", "the man who killed her", "the killer", "the murderer"],
        learned: function (s) {
          var t = "About fifty, slim, grey hair combed flat, a clean collar, lovely manners. He cleared dead people's rooms for the rent office and had a key to every one. At night he lost at cards in the Black Lantern, a dice cellar on Lamp Stair, where Angel found him. He would write a false debt against somebody in the rent book a few days before he killed them, so that everybody talked about the rent. " + (T(s.tc_proof_book) ? "Cobb found four more like it in the book, going back years. " : "");
          if (T(s.tc_has_key)) t += N(s) + " sat down to cards with him and stole Ede's key off his ring, and left him an old one out of Angel's jar. ";
          else if (T(s.tc_tried_lantern)) t += N(s) + " sat down to cards with him one night while Lyra waited in the street and hated it. ";
          return t + (s.tc_ending === "court" ? "He is at hard labour for life." : s.tc_ending === "court_weak" ? "He got fifteen years' hard labour. She'll still know his face when he comes out." : "He is dead.");
        }
      },
      {
        id: "ly_rent_book", title: "Cobb and the rent book", aliases: ["Cobb", "the rent book", "the page", "the steward", "the rent office", "the false debt"],
        learned: function (s) {
          return "Cobb does his rounds on the gangways at dusk with a fat black rent book. " +
            (T(s.tc_proof_book) ? "He let them look in it. The debt against Anneth was in somebody else's writing, dated six days before she died, and it matched Grell's receipt. On the newest page was another, against Ede. He cut Anneth's page out and gave it to Lyra."
              : T(s.tc_tried_cobb) ? "They asked to see it and he shut it on them, and then said he'd go and ask Grell about it, which is how Grell heard." + " By the time anybody looked, Anneth's page had been cut out."
                : "They never got to see it before Grell was caught, and by then Anneth's page had been cut out.") +
            " He had asked the office to go easy on the family, and been refused. He checks every line now, and says he's ashamed he never asked whose writing it was.";
        }
      },
      {
        id: "ly_ede_saw", title: "What Ede saw", aliases: ["Ede", "Ede Marrick", "the net-mender"],
        learned: function (s) {
          return "Ede is up before everybody. The morning Anneth died she looked out and saw a man leave with a bundle under his arm and lock the door with his own key. She was too frightened to say so. Then a kind, clean, grey-haired man came about her rent, and she made him tea and told him all of it. It was Grell. " +
            (T(s.tc_ede_told) ? N(s) + " got it out of her, where Lyra couldn't. " : T(s.tc_ede_hurt) ? "She wouldn't tell them when they asked, and threw them both out. " : "") +
            (T(s.tc_ede_hurt) ? "Grell broke her arm. She ran the whole building from her pillow while it healed." : "She lent them her bed to catch him in, and told them they'd be buying new nets if he bled on hers.");
        }
      },
      {
        id: "ly_night_grell", title: "The night they caught Grell", aliases: ["Grell", "the trap", "the night we caught", "caught him", "the rooftops"],
        when: function (s) { return !!s.tc_ending && s.tc_ending !== "none"; },
        learned: function (s) {
          var t = T(s.tc_late)
            ? "They had asked three people and got nowhere, and Grell came for Ede early. Lyra and " + N(s) + " were sitting on the top step outside when they heard, ran in, and saw him go out of the window. "
            : "Angel put it about that Ede was going to the Watch in the morning. Ede was safe at the Open Hand, and Lyra and " + N(s) + " waited in her dark room for him. " + (T(s.tc_warned) ? "He knew somebody was asking about him, and brought a big man with a club. " : "He came alone. ");
          var how = {
            locked: "They let him walk in and locked him in" + (T(s.tc_has_key) ? " with his own key" : T(s.tc_used_padlock) ? " with a padlock" : "") + ", and Lyra had an arrow on him through the window until he sat down. There was no fight.",
            bed: "Lyra was in the bed with the blanket over her hair. He plumped up a pillow and leaned over, and she kicked him in the chest. " + N(s) + " was in front of the door, and Grell gave up without a fight.",
            chase: "He ran for it along the walkways, and they went after him over the roofs, cornered him and fought him.",
            fight: "It came to a fight, " + (T(s.tc_outside) ? "out on the walkway." : "there in Ede's room, in among the nets.")
          }[s.tc_catch];
          if (how) t += how;
          if (T(s.tc_fled)) return t + " " + N(s) + " ran in the middle of it. Lyra finished Grell alone, with her arm cut open.";
          if (T(s.tc_lyra_down)) t += " Lyra was knocked down and hurt her ribs.";
          t += " She slapped Grell for saying she had Anneth's hair.";
          return t + (s.tc_ending === "killed" ? " Then she killed him with her dagger, quickly, and told the night patrol he had broken in to kill Ede." : " Then they walked him all the way up to Civic Heights, and he said good evening to everybody they passed.");
        }
      },
      {
        id: "ly_hearing", title: "Grell's hearing", aliases: ["the hearing", "the magistrate", "the trial", "the court", "in court", "the Watch", "hard labour", "prison", "lock him up", "locked up", "lock up"],
        when: court,
        learned: function (s) {
          return s.tc_ending === "court"
            ? "The sentry at the Watch gatehouse read Anneth's page by lantern light and asked Lyra how to spell her name. At the hearing Simeon swore to Morvath's accounts, and the magistrate read the whole page out, with Anneth's name and the date. Hard labour for life, for her and for Ede."
            : "The sentry could hold Grell for Ede, but they had nothing on paper for Anneth, and Grell said he had only confessed because he was frightened. At the hearing the rent office said the page was never there. Fifteen years' hard labour, for Ede. " + N(s) + " told Lyra that they would say Anneth's name, if nobody else would.";
        }
      },
      {
        id: "ly_ring", title: "The ring she stole", aliases: ["the ring", "Slipknife", "dark ring", "the spoon"],
        learned: function (s) {
          return "Broad, plain, dark metal, warm to the touch. The man she stole for wore it, and people said you couldn't put a knife in him. She took it off him while he slept in his chair. He told everybody he'd dropped it down a drain, because he'd sooner look careless than robbed, and sent one man after her on the quiet. Both of them are dead, and as far as anybody knows it's still down the drain. She hid it behind a peg inside the loom." +
            (T(s.has_slipknife_ring) ? " " + N(s) + " has it now. She tested it by throwing a spoon at his head." : "");
        }
      },
      {
        id: "ly_repairs", title: "Mending the rooms", aliases: ["the repairs", "the shutter", "the new lock", "the iron arm", "the washroom", "the dye room", "the ferry", "fleece", "shingles", "Vael", "the key you gave"],
        when: function (s) { return T(s.tc_fix_loom); },
        learned: function (s) {
          return "Nine jobs over the weeks after, and " + N(s) + " helped with all of them. The shutter, because there had always been a wind in there. A black iron lock from Vael's in the Middle Ward; she dropped the old one in the canal and gave him a key. A worktable made from an old door, and the iron arm that swings the pot off the fire, after months of her burning everything. A bed out of planks Angel wouldn't explain. The loft roof, which the rent office had promised to mend four years ago. Her own bed, carried up the ladder in pieces, with fleece packed behind the boards. Half a wine barrel for a bath in Anneth's old dye room, where the floor is still blue. A bench off a broken-up ferry for a settle, which he carried the heavy end of. And last the big loom, strung and working again.";
        }
      },
      {
        id: "ly_oath_years", title: "Her years with the Black Oath", aliases: ["the Black Oath", "the Oath", "thief", "thieving", "stealing"],
        learned: "She stole for them for three winters and was good at it: roofs, window catches, sleeping houses, nothing broken. She ran just before the company marched. The people who run the Oath now came up after she left; she has heard there are new ones and doesn't know their names or faces. Nobody has come looking for her since she came back, and she takes that to mean nobody will."
      }
    ]
  });
})();
