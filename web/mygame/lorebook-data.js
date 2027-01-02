/*
 * LOREBOOK DATA -- every codex entry for A Mercenary's Path lives here.
 *
 * Adding an entry = adding one object to `entries`. Nothing else needs to change:
 * search, filters, the NEW badge and the discovered count all pick it up.
 *
 * Fields
 *   id        unique slug; other entries link to it with [[id|label]] inside body text
 *   category  one of the ids in `categories`
 *   title     shown in the list and as the entry heading
 *   sub       one line under the title in the list (role, or what it is)
 *   role      optional line under the heading in the reader (defaults to sub)
 *   tags      short labels; clicking one filters the list. Also searched.
 *   aliases   extra search words that are not in the text ("Free City", "Oath")
 *   link      exact phrases in the story text that become clickable links to this entry (only
 *             once the entry is unlocked, and only the first mention on each page). Keep these
 *             specific: a full proper name (Port Watch, Gilded Scales), never a common word
 *             ("captain", "tolls", "watch", "oath") and never a phrase that starts with "the",
 *             since "the" is not always capitalised. Generic words could point at the wrong
 *             town once there is more than one.
 *   unlock    game variable name, or an array (any of them), or function(stats) -> bool.
 *             Omit for an entry that is known from the start. Locked entries are invisible.
 *   meter     { stat, label } draws a 0-100 bar from a game variable (a faction rep, a bond).
 *             May also be function(stats) -> that object, or null for no bar.
 *   body      HTML string, array of strings (one paragraph each) or function(stats) -> either.
 *             Inline HTML allowed (<b>, <i>). {{stat_name}} inserts a game variable.
 *   see       ids of related entries; only unlocked ones are shown
 *   within    id of the town, village or city district this place of interest is in (lorebook.js core.children). It gets
 *             no page of its own: once unlocked, its body shows inside the parent's entry under its title in bold, its
 *             link phrases, title and aliases lead to the parent, and a see or [[id|...]] naming it opens the parent.
 *
 * Text rules still apply: names are only revealed once the player has met them, and prose
 * follows narrative_guidelines.md. This file is loaded before lorebook.js.
 *
 * WRITING AN ENTRY (read before adding or editing one)
 *
 *   Canon first. An entry may only say what the scenes say. Before writing, grep
 *   web/mygame/scenes for the name and check the spelling, numbers, and who says what. Anything
 *   invented for the codex (a rumor, a backstory) must be written as rumor, never as fact, and
 *   should be added to a scene too if it is meant to be true. Fix a contradiction in the scene
 *   and the entry together, never in only one of them.
 *
 *   Shape. One line saying who or what it is. Then two to four sentences of what the player has
 *   seen or been told, with hearsay labelled as hearsay. Then one short line to recognise a person
 *   or place by, not a reprint of the scene's description. Base text about 60-150 words.
 *   For people, choose lasting features, usual clothing, and established habits. Keep flour on
 *   sleeves or ink on fingers in the scene where it appears. If an injury matters later,
 *   describe when it happened. See “Writing lore” in Resources & Quest/CONTENT_WORKFLOW.md.
 *
 *   Growth. Anything the player learns later goes in its own gated paragraph (a function body
 *   checking the flag that scene sets), one fact per flag, about 60 words each. Write the
 *   outcome, not the menu option: "The commutation was never in the charter", not "Ask him about
 *   the commutation". Do not retell the scene or quote its dialogue.
 *
 *   One home per fact. If another entry already covers it (a speech, a rule, a secret), link with
 *   [[id|label]] or `see` instead of restating it.
 *
 *   Names. Unlock an entry at the moment the player learns the name, and check that the base text
 *   does not name anyone the player may not have met on that route. Give a person's role or
 *   route-dependent detail (a person's whereabouts) its own branch instead of naming every route.
 *
 *   Voice. Plain words a 20-25 year old knows: no trade or period jargon (dubbin, hogshead,
 *   windlass, ashlar, barbel) unless the scene already taught it. No verdict adjectives (grasping,
 *   paranoid, brutal, corrupt) and no inner states; say what the person did and let the player
 *   decide. Do not state the government of Port Valen; the entries show it through details.
 *
 *   Tics to avoid. Repeating the same pet words across entries (arithmetic, stamped, sealed,
 *   ledger), "X, not Y" sentence patterns, heavy em dash use, and "the kind of..." shorthand.
 *
 *   One topic per entry, so no "A & B" titles. People go under People even when they lead a faction.
 */
(function () {
  "use strict";

  function truthy(v) { return v === true || v === "true"; }

  window.LOREBOOK = {
    categories: [
      { id: "people", label: "People" },
      { id: "factions", label: "Factions" },
      { id: "places", label: "Places" },
      { id: "history", label: "History & Law" },
      { id: "lore", label: "Faith & Folklore" }
    ],

    entries: [

      /* ------------------------------------------------------------------ PEOPLE */

      {
        id: "vane", category: "people", title: "Captain Joshua Vane",
        link: ["Captain Joshua Vane", "Captain Vane", "Joshua Vane", "Vane", "Joshua"],
        sub: "Founding Captain of the Iron Carrion",
        role: "Iron Carrion — Company Commander",
        tags: ["Iron Carrion"], aliases: ["Vane", "Joshua Vane", "captain", "commander", "founding captain"],
        body: function (s) {
          if (!truthy(s.met_vane)) {
            return ["The Iron Carrion's commander. You have only seen his black raven pavilion from afar."];
          }
          var out = [
            "The Iron Carrion's founding captain: a tall, lean human in his early sixties with slate-black hair brushed back from frost-white temples, an austere, clean-shaven aquiline jaw, and piercing, cold gunmetal-grey eyes. He dresses with severe military neatness in a high-collared charcoal-black officer's coat pinned with a muted silver raven brooch, a signet ring on his writing hand.",
            "In camp he receives reports at a trestle desk below the raven banner; on campaign he directs the company from horseback. He accepted Valen's standing war charter, but he sets the company's field orders and its internal rules. Veterans say he raised the company thirty years ago from the wreckage of the Broken Crown War, gathering broken soldiers and deserters behind the raven banner. They disagree about who he was before, and he does not settle it."
          ];
          if (truthy(s.met_odessa)) {
            out[1] += " Surgeon Odessa has served under him for ten years.";
          }
          return out;
        },
        see: ["iron_carrion", "carrion_founding", "meridian_empire", "gilded_scales", "varren", "kestrel", "ysolde", "odessa", "port_valen", "carrion_compound"]
      },
      {
        id: "varren", category: "people", title: "Sergeant Varren",
        link: ["Sergeant Varren", "Varren"],
        sub: "Vanguard Drillmaster & Frontline Veteran",
        role: "Iron Carrion — Vanguard Drillmaster & Frontline Veteran",
        tags: ["Iron Carrion"], aliases: ["Varren", "drillmaster"],
        unlock: "met_varren",
        body: function (s) {
          var out = [
            "The Iron Carrion's Vanguard drillmaster and a frontline sergeant. A massive human veteran in his early fifties with the heavy, rolling stride of an old foot-soldier, he keeps the practice post, checks recruits' harness, and expects the line to hold together.",
            "Crisscrossed along the left half of his face by jagged siege-scars from the two sieges he fought before he joined the Carrion, he is marked by a blunt twice-broken nose, a blind milky left eye, and a dark steel-grey right eye that burns with harsh drillmaster scrutiny beneath cropped grizzled iron hair. He wears a battered iron-plated brigandine coat over dark wool and chainmail, with studded leather vambraces and iron-capped boots."
          ];
          if (truthy(s.prep_varren_drill)) {
            out.push("His doctrine, drilled into every file: keep your files tight, keep your feet dry, do not get flanked in the reeds, and keep grease on your iron. He ran the Vanguard line himself before a fight, checking straps and grips.");
          }
          if (s.squad === "vanguard") {
            out.push("Those who stood in his file knew the terms: front line, shield to shield, first to bleed and first to get paid for it. His praise ran to a single grunt or a nod, and remember that stance tomorrow was as warm as it ever got.");
          }
          if (truthy(s.varren_advice_told)) {
            out.push("In the armory shed he mends straps at a bench by the grindstone. His advice to a recruit who wants to live is four things: keep your feet dry, keep your iron clean and learn to mend it yourself, keep your file tight, and don't be caught on the open side. Everything else he knows, he says, is those four things said slower.");
          }
          if (truthy(s.varren_redfort_told)) {
            out.push("He took a file of forty into the trenches at Redfort for the winter siege and brought out eleven. He won't give the names. He drills the next file harder instead.");
          }
          return out;
        },
        see: ["iron_carrion", "vane", "carrion_founding", "lyra", "odessa", "port_valen"]
      },
      {
        id: "kestrel", category: "people", title: "Kestrel",
        link: ["Kestrel"],
        sub: "Scout Company Commander",
        role: "Iron Carrion — Scout Company Commander",
        tags: ["Iron Carrion"], aliases: ["scouts", "Scout Company"],
        unlock: "met_kestrel",
        body: function (s) {
          var out = [
            "Commander of the Iron Carrion's scout company. A half-elven woman past sixty winters who appears in her lean, weather-beaten early thirties, she holds the still, watchful poise of a perched hunting hawk and claims no formal rank beyond finding a road, reading ground, and bringing her skirmishers back alive.",
            "Cropped raven-black hair sits snug beneath a greased boiled-leather coif, revealing slightly tapered half-elven ears and piercing, unblinking pale moss-green eyes that catalog terrain and movement in an instant. She wears a mottled stone-grey and moss-green leather brigandine, supple boots, a fingerless shooting glove, a plain iron skinning knife at her hip, and a recurve shortbow across her back."
          ];
          if (truthy(s.kestrel_advice_told)) {
            out.push("From the shutter of the watchtower's top room she watches the compound and the inland road. Her advice is to keep watching the whole time, since everyone shows you what they are about to do before they do it and you can never know which moment matters. She admits it is exhausting and that she is terrible company.");
          }
          if (truthy(s.kestrel_watch_leverage)) {
            out.push("She holds the names of the night sergeants who are paid to walk the far bank of the Silt-Gates, and she means to keep them where they are, owing her, and not to have them broken.");
          }
          if (truthy(s.kestrel_origin_told)) {
            out.push("She was born in a fen town on piles, east of the causeway. Her mother poled an eel boat, and her father was an elf who came through with a survey party the Empire sent out, and left her mother before she knew she was with child. At fifteen she became a guide for the legion at Gryke, and the legion's soldiers named her Kestrel for the way she would watch a stretch of water before she set foot on it. She keeps her fen name to herself.");
          }
          return out;
        },
        see: ["iron_carrion"]
      },
      {
        id: "ysolde", category: "people", title: "Ysolde Ostrand",
        link: ["Ysolde Ostrand", "Ysolde"],
        sub: "Cadre Handler",
        role: "Iron Carrion — Cadre Handler",
        tags: ["Iron Carrion"], aliases: ["Ysolde", "Ostrand", "Cadre", "handler"],
        unlock: "met_ysolde",
        body: function (s) {
          var out = [
            "The Cadre's handler and a patrician scholar of House Ostrand. A tiefling woman in her mid-fifties of tall, upright carriage and aristocratic discipline, she is responsible for the company's gifted practitioners, keeping their work, spells, and supplies under strict count.",
            "She has dusty indigo-slate skin, high cheekbones, and small curved obsidian horns sweeping tight over her temples. Intricate iron-grey braids are pinned severe at her crown, framing calm mercury-silver eyes that take in everything behind round silver-rimmed reading spectacles. She wears an immaculate charcoal-and-plum high-collared coat lined with dark silk, carrying an oiled leather satchel crammed with brass-capped vials, rolled charts, and wax seals."
          ];
          if (s.squad === "cadre") {
            out.push("Those who marched under her hand knew the terms: worth more alive than heroic, and told so plainly. She rationed the Cadre's spells because they cost the caster: a spell worked under arrow fire runs through the caster's own nerves, fingers seize if it's held too long, and a heart can quit in the mud. Her praise was a dry nod or an errand of trust. Her discipline was a hand keeping you out of the arrow-hail until the line truly broke.");
          }
          if (truthy(s.alder_river_chain_cleared)) {
            out.push("At Alderford she spread the river charts flat and showed you the blank stretch below the weir: an imperial boom, four barges too deep, thirty years of guesswork and a flooded chamber. She staked the barges on her depth readings and one person in the dark until the gorge was clear. Her silver spectacles only ever came out over chart tables.");
          }
          if (truthy(s.visited_bivouac_ysolde)) {
            out.push("By the bivouac lantern she sorted sulfur and marsh-salts by hand and signed supply chits with a swift flourish. Disciplined and reliable earned her ink. Clumsy thumbs earned a firm gesture back and an order to leave the crate alone.");
          }
          if (truthy(s.pv_workroom_seen)) {
            out.push("In Port Valen she keeps a workroom at the back of the timber headquarters, with the Grey River charted on both walls from the weir to the bay and a shelf of notebooks, one for each year since she began drawing the river.");
          }
          if (truthy(s.ysolde_waterways_told)) {
            out.push("She drew the river below the weir from a small boat in the Empire's waterways service, three summers with a weighted line. She was twenty-four when the garrison left, and she watched a cart of its plans go down the causeway. The oldest charts on her wall are copies she made of the Empire's before the garrison left. The rest are hers.");
          }
          if (truthy(s.ysolde_ostrand_told)) {
            out.push("She is of [[pq_house_ostrand|House Ostrand]], a Merchant Lord house that belongs to the Gilded Scales. For eight years after the Empire left it set its prices from the river charts she drew. She wanted the charts posted where any skipper could read them, and the house kept them locked away. She took Captain Vane's written terms instead, and keeps the family signet face-down on her table.");
          }
          return out;
        },
        see: ["iron_carrion", "vane", "carrion_founding", "kestrel", "odessa", "port_valen", "pq_house_ostrand"]
      },
      {
        id: "lyra", category: "people", title: "Lyra",
        link: ["Lyra"],
        sub: function (s) { return truthy(s.tc_finished) ? "At the Open Hand, Lamp Stair" : "Vanguard Scout & Recurve Archer, Rookie Cohort"; },
        role: function (s) { return truthy(s.tc_finished) ? "Angel's assistant at the Open Hand; once a scout in the Iron Carrion" : "Iron Carrion — Vanguard Scout & Recurve Archer, Rookie Cohort"; },
        tags: ["Iron Carrion"], aliases: ["archer", "rookie"],
        unlock: "met_lyra",
        meter: { stat: "lyra_bond", label: "Comradeship with Lyra" },
        body: function (s) {
          var out = [];
          out.push("A fellow rookie archer barely twenty-one who claimed her recurve shortbow beside you at the munitions cart. Built lean with feline agility, olive skin, and guarded amber-hazel eyes, she is determined to survive her first campaign under the Carrion.");
          // The appearance line carries "quiet scars along both forearms that she's never once
          // explained" UNTIL lyra_scars_told, at which point that sentence is no longer true and
          // the explained version replaces it. Both must not print at once, so this is an if/else
          // and not two unconditional pushes.
          if (truthy(s.lyra_scars_told)) {
            out.push("<i>\"Lean and sharp-featured, barely twenty-one, with unruly raven-black hair tied back in a fraying leather cord and quick, watchful amber-hazel eyes that catch every movement in a room before settling on you. Pale scars run along both forearms, and she has told you where they came from. A downriver survivor in a scuffed boiled-leather jerkin who took the iron shilling to outrun starvation—guarded, lethal with a shortbow, and watching your back whether you asked her to or not.\"</i>");
          } else {
            out.push("<i>\"Lean and sharp-featured, barely twenty-one, with unruly raven-black hair tied back in a fraying leather cord and quick, watchful amber-hazel eyes that catch every movement in a room before settling on you. Quiet scars along both forearms that she's never once explained. A downriver survivor in a scuffed boiled-leather jerkin who took the iron shilling to outrun starvation—guarded, lethal with a shortbow, and watching your back whether you asked her to or not.\"</i>");
          }
          // Two separate moments, and they must not be read as one.
          //
          // (a) What Lyra SAID at Alderford, believing her aunt was still alive. She had no way to
          //     know — she left three winters back (alderford.txt:2096) and left no address on the
          //     lease, so no word reached her. This is her errand as she meant it.
          if (truthy(s.lyra_pay_generous)) {
            out.push("<i>\"First thing? Buy a pair of lined leather boots that don't split at the welt. Then track down my aunt in the lower tenements, see how she's doing since I've been gone.\"</i>");
          }
          // (b) What she knows once the steward has told her. This is the quest's reward and it is
          //     not gated on bond: anyone who takes the errand has heard all of it.
          if ((s.lyra_quest_stage === "active") || (s.lyra_quest_stage === "resolved")) {
            out.push("Her aunt held an apartment in Dredge-End until she died, leaving her two younger cousins with back rent owing and a lease in a dead woman's name. She had left no address, so no word reached Lyra until the block steward found her. The law would not let the children be put out while the term ran, but the term ends at the month, and the owner wants five Silver Marks in due rent for the apartment.");
          }
          // Where the errand stands.
          if (s.lyra_quest_stage === "active") {
            out.push("The block steward wants five Silver Marks for the two rooms, and Lyra has told you she is five short of everything. She asked for nothing and said so out loud, which is why you are involved at all.");
          }
          if (s.lyra_resolution === "paid") {
            out.push("You paid it. She counted the silver over once and promised to pay it back in coin.");
          }
          if (s.lyra_resolution === "unpaid") {
            out.push("You did not get the money to her in time. She found it herself and never mentioned it twice.");
          }
          // The payoff. The appearance line above carries "she's never once explained" UNTIL this
          // flag; the two must not print at once, hence the if/else up there.
          if (truthy(s.lyra_scars_told)) {
            out.push("<i>\"Three winters back I was working for the Black Oath, as a thief. Six months ago, just before the company left Port Valen, I broke their oath. They started collecting. They never finished, and I never told them where I put what I carried out.\"</i>");
            out.push("She told you because you never asked. She has said it to no one else in the company." + (truthy(s.tc_finished) ? "" : " There has been a change at the head of the Oath, and after clearing her debt to you she means to return to Dredge-End long enough to learn what the new leadership wants."));
          }
          // Three Crowns (port_valen/lyra_quests/three_crowns.txt)
          if (s.tc_stage && s.tc_stage !== "unstarted" && !truthy(s.tc_finished)) {
            out.push("Her aunt Anneth was murdered. Severin Morvath paid a man called Joss Grell three crowns to do it, and Lyra is going after him.");
          }
          if (truthy(s.tc_finished)) {
            if (s.tc_ending === "court") out.push("You helped her catch Joss Grell, the man who was paid three crowns to kill her aunt Anneth, and she handed him to the Port Watch with Anneth's page from the rent book. The magistrate read it out, and sentenced him to hard labour for life.");
            else if (s.tc_ending === "court_weak") out.push("You helped her catch Joss Grell, the man who was paid three crowns to kill her aunt Anneth, and she handed him to the Port Watch. He got fifteen years for what he tried to do to Ede Marrick. The office says the page with Anneth's name on it was never there.");
            else if (truthy(s.tc_fled)) out.push("Joss Grell, the man who was paid three crowns to kill her aunt Anneth, is dead. You ran, and she finished it by herself. She hasn't forgotten.");
            else out.push("You helped her catch Joss Grell, the man who was paid three crowns to kill her aunt Anneth, and she killed him with her dagger.");
            out.push("She has left the company. She lives in Anneth's rooms on the Upper Gangways with her cousins, Nell, who is nine, and Pip, who is six, and she works for Angel at the Open Hand until the afternoon.");
            out.push("The thing she stole from the Black Oath was a ring, and she gave it to you.");
            // Lyra's evenings (port_valen/lyra_quests/lyra_evenings.txt)
            if (s.le_stage === "lovers") out.push("You spend the night in her loft now and then. She isn't looking for a husband, and all she asks is that you don't lie to her. Her free evenings are Tideday and Greyday, when Nell and Pip sleep over at Ede's.");
            else if (s.le_stage === "asked" || s.le_stage === "kissed") out.push("She's asked you to spend an evening with her. She's free on Tideday and Greyday, when Nell and Pip sleep over at Ede's.");
          }
          return out;
        },
        see: ["iron_carrion", "black_oath", "angel", "nell", "pip", "ede_marrick", "joss_grell"]
      },
      {
        id: "odessa", category: "people", title: "Surgeon Odessa",
        link: ["Surgeon Odessa", "Odessa"],
        sub: "Company Surgeon & Field Medic",
        role: "Iron Carrion — Company Surgeon & Field Medic, Logistics & Baggage Train",
        tags: ["Iron Carrion"], aliases: ["Odessa", "surgeon", "medic", "healer"],
        unlock: "met_odessa",
        body: function (s) {
          var out = [
            "The Iron Carrion's field surgeon. A severe, hollow-chested human woman in her late forties who works from a triage wagon on the march and from whatever clear ground the line leaves behind, she tends wounds with boiled linen, curved bone needles, and waxed thread.",
            "Sallow and sharp-featured with deep tired hollows beneath her assessing dark brown eyes, her jet-black hair is streaked with silver and pinned tight in a utilitarian knot with a carved bone bodkin. Her steady, scarred hands never tremble as she works in a heavy cowhide apron, with tins of camphor and sulfur salve at her belt."
          ];
          if (truthy(s.codex_odessa)) {
            out.push("What she told you at the Black Sinks, knotting thread with her teeth: ten years under Captain Vane. Before that she kept an apothecary in the high city until a tax-collector burned it for unpaid levies. Vane offered forty silver marks a season and one promise — no lord, factor, or council clerk would tell her who she could or could not treat.");
          }
          if (truthy(s.prep_odessa_salve)) {
            out.push("The tin she pressed into your hands at the triage cart: camphor fat, rubbed into the joints to seal out the damp and boot-chafe on a long march, and to ward off marsh sickness. Dirty water, she told you, kills more soldiers than steel.");
          }
          return out;
        },
        see: ["iron_carrion", "vane", "alderford", "port_valen"]
      },
      {
        id: "rorik", category: "people", title: "Veteran Rorik",
        link: ["Veteran Rorik", "Rorik"],
        sub: "Munitions Armorer & Sapper Veteran",
        role: "Iron Carrion — Munitions Armorer & Sapper Veteran, Munitions Train",
        tags: ["Iron Carrion"], aliases: ["Rorik", "armorer", "smith", "sapper"],
        unlock: "met_rorik",
        body: [
          "The company's munitions armorer: a barrel-chested Highland human in his mid-fifties with grizzled russet hair fading to ash, a wire-stiff reddish-grey beard cropped close to spare it forge sparks, and moss-green eyes. His left ear is notched like a branded calf, heavy burn scars run across his corded forearms and knuckles, and he is seldom without the clay pipe he uses to smoke bitter peatweed.",
          "<i>\"A barrel-chested Highland smith with grizzled russet hair, burn-scarred forearms, a notched ear, and a clay pipe. Having swung sledge for Master Torvald back in the Ironcrags, and helped him frame his mill at Alderford before taking the mercenary shilling, he methodically hones company blades and shares hard-earned forgecraft with recruits who respect the steel.\"</i>"
        ],
        see: ["iron_carrion", "torvald", "alderford"]
      },
      /* ------------------------------------------------------ PEOPLE: ALDERFORD */

      {
        id: "talia", category: "people", title: "Talia",
        sub: "Brine-loft holder, Alderford waterfront",
        role: "Brine-loft holder & salter, the riverfront curing bays",
        link: ["Talia"],
        tags: ["Alderford"], aliases: ["salter", "curing loft", "brine", "waterfront"],
        unlock: "met_talia",
        body: function (s) {
          var out = [
            "A wiry, sun-freckled human woman in her early thirties, with thick copper-auburn hair tied back in a coarse linen headcloth, clear sea-glass green eyes, and high cheekbones. She wears a split-leather apron over rolled homespun sleeves with a curved scaling knife at her hip, holding the four brine-curing lofts on Alderford's waterfront as one of the last independent salters left on the wharf. Carts bring curing salt up the High Grey Road from Valen; Talia's crews turn it, river fish, smoke, and time into firkins for the downriver trade. She makes the tallow-and-oil grease the river trade rubs into its leather, runs the curing rooms and drying racks with veteran cutters like Maren and a crew of local women, and has no intention of selling to anyone."
          ];
          if (truthy(s.visited_talia_loft)) {
            var fatherInfo = "The lofts were her father's. Franklin Parker, Master Salter, felled the timber and drove the foundation piles thirty winters ago, when Alderford was three timber sheds and a ferry rope.";
            if (truthy(s.discussed_talia_craft)) {
              fatherInfo += " He breathed the salt-steam for twenty winters and it hardened his lungs. His branding hammer hangs above her hearth.";
            }
            if (truthy(s.discussed_talia_exemption)) {
              fatherInfo += " Pinned beside it hangs a curled strip of parchment with a cracked provincial seal: an imperial free-wharf exemption, the paper that keeps her slips her own.";
            }
            out.push(fatherInfo);
          }
          if (truthy(s.discussed_talia_exemption)) {
            out.push("The Scales want those slips. They are the only deep-water berths above the gorge locks, and whoever holds them can make every grain barge, timber raft, and supply boat bound for Port Valen pay a private toll or wait at the weir. Without them she would be another tenant working someone else's tubs. 'Rennick wasn't only after my drying tax tonight,' she says. 'The Scales want to choke out every independent salter on the wharf.'");
          }
          return out;
        },
        see: ["maren", "alderford", "rennick", "morzan", "gilded_scales", "meridian_empire", "grey_river"]
      },
      {
        id: "maren", category: "people", title: "Maren",
        sub: "Senior salt-cutter, Alderford curing lofts",
        role: "Senior salt-cutter & journeywoman, the riverfront curing bays",
        link: ["Maren"],
        tags: ["Alderford"], aliases: ["cutter", "salt-cutter", "journeywoman", "elder cutter"],
        unlock: "met_maren",
        body: [
          "A wiry, sinewy human woman in her late fifties with bowed shoulders from decades at the cutting vats, wearing a heavy apron of oiled split leather over a coarse grey wool smock. Her leathery skin is pickled by brine spray and river gales, with deep squint-lines around flinty pale slate-blue eyes, a sharp hooked nose, and a tight, grim mouth.",
          "Coarse steel-grey hair is bundled under a salt-bleached linen kerchief, and rolled sleeves reveal forearms scarred by old knife nicks and salt burns. She cut fish beside Talia's father, Franklin Parker, for twenty winters, and knows these vats better than anyone on the river. Gravel-voiced and fiercely protective of the lofts, she runs the cutting floor with a curved horn-handled gutting knife, knowing every water gate, drying rack, and salt ratio on the lower wharf while refusing to be short-weighed by Gilded Scales weigh-masters."
        ],
        see: ["talia", "alderford", "rennick", "gilded_scales"]
      },
      {
        id: "janna", category: "people", title: "Janna",
        sub: "Journeyman smith, Torvald's forge",
        role: "Journeyman smith & striker, Torvald's Timber Forge & River Ironworks",
        link: ["Janna"],
        tags: ["Alderford"], aliases: ["smith", "journeyman", "striker", "anvil", "forge"],
        unlock: "met_janna",
        body: function (s) {
          var out = [
            "Journeyman smith & striker at Torvald's Timber Forge & River Ironworks, the timber-and-granite workshop over the mill-race upstream of the weir. A tall, athletic human woman in her mid-twenties with broad shoulders, powerful arms, and warm olive skin, she works the trip-hammer and waterwheel gears by furnace light, with hands as calloused as the anvil's face.",
            "Her thick dark brown hair is tied in a heavy low knot with a rawhide cord to keep it from the heat, framing a strong square jaw, a faint spark burn across her right collarbone, and keen copper-brown eyes that gauge glowing metal temperatures by eye. She works in a split-cowhide smith's apron over a sleeveless unbleached linen shift with rawhide arm wraps, keeping the shop running while the old dwarf drinks: the racks, the orders, and the deadlines the factor sets."
          ];
          if (truthy(s.discussed_janna_temper)) {
            out[1] += " Torvald's temper, she says, is like furnace slag: loud, hot, and full of sparks, with honest craft underneath once you skim it.";
          }
          if (truthy(s.discussed_janna_cadence)) {
            out.push("She grew up in the northern foothills under the Ironcrags, sneaking into the foundry pits to watch the dwarven furnaces run white-hot. The Forge-Elders would not give a human girl an apprentice oath. Torvald, fresh from a falling-out with their council over uncertified intake engineering, took her west on one condition: swing a fourteen-pound sledge for ten hours without weeping, and he would teach her the three-beat Crag cadence. The apprentice hammer she keeps on the rack is stamped with a dwarf's mountain anvil beside a lowlander's mark.");
          }
          if (truthy(s.discussed_janna_pride)) {
            out.push("Highland elders like their stamped parchment, she says. The river does not care about paper. A mooring pin either holds against a twenty-ton grain barge in a flash surge or it snaps in half, and hers hold.");
          }
          return out;
        },
        see: ["alderford", "torvald", "rorik", "gilded_scales", "grey_river"]
      },
      {
        id: "torvald", category: "people", title: "Torvald",
        sub: "Master smith & millwright of Alderford",
        role: "Master smith & millwright, Torvald's Timber Forge & River Ironworks",
        link: ["Torvald", "Master Torvald"],
        tags: ["Alderford"], aliases: ["Master Torvald", "Crag Dwarf", "dwarf", "millwright", "forge", "smith"],
        unlock: "met_torvald",
        body: function (s) {
          var out = [
            "A Crag Dwarf master smith and millwright in his late sixties who runs the timber forge over Alderford's mill-race. Broad as an iron stove and standing barely five feet tall, he has arms as thick as cured timber, a rolling bow-legged stance, and rugged bronze skin pitted with furnace slag.",
            "A scarred leather patch covers his missing left eye socket, while a single piercing steel-grey right eye glints fiercely under heavy bushy brows. Shaggy iron-grey hair is tied behind his neck, and a bristling grey beard is braided in highland knots. Wearing a scorched oxhide smith's apron scarred by slag over a leather tunic and hobnailed boots, he crafts river hardware, tools, and weapons alongside his journeyman, Janna."
          ];
          if (truthy(s.knows_torvald_sluice_trick)) {
            out.push("Veteran Rorik, who swung sledge for him back in the Ironcrags, tells how the two of them framed the timber mill over the Alderford weir. Torvald swore he would drown before wading into freezing muck every time driftwood jammed the wheel, so he hid a bypass under the intake casing. Trip the catch and a counterweight backs the gear teeth off, and the river flushes the jam itself. He calls it 'preventative drainage' so the guild inspectors cannot fine him. His rule in the old shops was two taps to set the angle and one blow to draw the metal, kept to an exact three-count, or you caught hot tongs across your shins.");
          }
          if (truthy(s.discussed_smiths_past)) {
            out.push("He left the Ironcrags after the tax-collectors came with the baron's writs and thirty mounted men-at-arms, taxing three marks on every hundredweight of refined steel. The highland shops could no longer buy coal, feed their hammer-men, or pay the ore carters. He took his tools down to the river, by his own account, where the water runs free and no baron owns the current. Rorik had no coin to buy a weir of his own and took the Carrion's silver shilling instead. These days the two old highlanders close out most evenings side by side at the Drowned Oar's hearth over river ale and bone dice.");
          }
          return out;
        },
        see: ["janna", "rorik", "maura", "alderford", "gilded_scales", "grey_river", "iron_carrion", "iron_bailiffs", "broken_crags"]
      },
      {
        id: "maura", category: "people", title: "Maura",
        sub: "Keeper of the Drowned Oar",
        role: "Barkeep & keeper of the Drowned Oar Taphouse",
        link: ["Maura"],
        tags: ["Alderford"], aliases: ["barkeep", "barmaid", "Drowned Oar", "taphouse keeper", "wolf-skin vest"],
        unlock: "met_maura",
        body: function (s) {
          var out = [
            "A lean, sinewy human woman in her early forties with a veteran mercenary's poise and a slight limp in her left knee from an old bolt wound, she keeps the Drowned Oar—the long timber taphouse on cedar piles against the wharf wall. She has weather-tanned skin, a straight calm mouth with a wry half-smirk, a faint white scar along her cheekbone, and a faded Iron Bull mercenary brand blurred into the left side of her throat.",
            "Dusky ash-brown hair streaked with pale grey is tied loosely at her neck with an eel-skin thong, framing sharp, observant grey-green eyes that take in exits and road-weary gear before faces. Wearing a bleached wolf-skin vest over a clean dark wool tunic and homespun linen apron, with an oak bung-mallet and iron keys at her belt, her voice is calm and smoky, and her grate never goes cold: mutton-and-marrow pottage, peat-smoked herring, spiced cider, and mountain bitters."
          ];
          if (truthy(s.discussed_maura_past)) {
            out.push("The faded brand on her throat is the Iron Bull's. She did five campaign seasons with the Iron Bull Free Company in the border marches, she says, thumbing the blurred ink with a dry smirk, until a crossbow bolt through her left knee told her to find dry floorboards. She bought the timber house from an old barge-carpenter ten years ago. The river is quieter than the shield wall, she says, and nobody shoots at you over the counter, most nights anyway.");
          }
          if (truthy(s.discussed_alderford_life)) {
            out.push("Her read on Alderford comes like a briefing. 'It's loud, damp, and smells of green cedar timber and pickled herring. If your back is broad and your knuckles aren't afraid of blisters, you eat. If you go soft, the river swallows you.' A hard town, she calls it, but an honest one if you stay clear of the Factor's Hall.");
          }
          if (truthy(s.visited_maura_cellar)) {
            out.push("The Drowned Oar sits on the old stonework of a Meridian flood drain. When three feet of imperial brick collapsed inward under the autumn damp, the wall opened into the flooded drain beneath the town, and something lives in the dark water: a wet, clicking rasp and two yellow eyes behind a collapsed gate. Maura will not bring the Gilded Scales' inspectors into her vault. They would call the drain a taxable Scales waterway and seize half her barrels. Vane will not spare swords to kill a cellar rat. So she pays bounty silver from her own till and keeps the business hers. The crane winch over the vault hatch is there for barrels, but it has hauled a bounty-taker out of the silt too, and her verdict on the deal is that taking a bounty is one thing and throwing your life away is another.");
            out.push(truthy(s.maura_cellar_cleared)
              ? "The thing that nested down there is dead. The cellar is quiet for the first time in weeks, and word is already spreading among the carters."
              : "Whatever it is still scratches at the mortar below. Her advice to the half-hearted has not changed: come back when you mean it.");
          }
          return out;
        },
        see: ["alderford", "torvald", "rorik", "rennick", "gilded_scales", "grey_river", "silt_lurkers"]
      },
      {
        id: "rennick", category: "people", title: "Rennick",
        sub: "Gilded Scales wharf tollreeve",
        role: "Tollreeve of the Gilded Scales, Alderford wharf district",
        link: ["Rennick", "Master Rennick"],
        tags: ["Alderford"], aliases: ["Master Rennick", "tollreeve", "toll-collector", "dock-guards"],
        unlock: "met_rennick",
        body: function (s) {
          var out = [
            "The Gilded Scales' tollreeve on the Alderford wharf: a narrow-shouldered human man in his late thirties with sallow skin, beady dark eyes, and a thin dark pencil mustache over a sneering lip. He parts his black hair down the middle and wears an official pewter balance-scale badge on the lapel of his fur-collared coat. Leaning on a brass-tipped cane, he arrives with two mace-bearing dock-guards and a brass-cornered tax ledger to collect tolls from the curing sheds and weighing slips.",
            "He reads arrears aloud where the workers can hear, shaking down the independent salters for invented fees."
          ];
          if (truthy(s.rennick_reported)) {
            out.push("Report his light scales to Factor Morzan and the answer comes back without surprise. Morzan already knew, and means to have a word with him. Rennick's power ends where the Factor's signature begins, and the office he struts through exists at Morzan's pleasure.");
          }
          if (truthy(s.visited_talia_loft)) {
            out.push("Talia sees the false debts as a tool. Squeeze the independent lofts until they sell or drown, and the Scales take the wharf.");
          }
          if (truthy(s.nc_osric_told)) {
            out.push("His given name is Osric, and his mother was a Morvath. He clears cargo through the Alderford berths for his uncle [[severin_morvath|Severin]], the head of the house, and says he never asks what is in the sacks. He lives in a narrow house with a green door on the mill bank.");
          }
          if (s.nc_morvath_head === "osric") out.push("He has his uncle's signet ring now, and with it House Morvath.");
          return out;
        },
        see: ["gilded_scales", "morzan", "alderford", "talia", "severin_morvath", "corisande_morvath"]
      },
      {
        id: "corisande_morvath", category: "people", title: "Corisande Morvath",
        sub: "Severin Morvath's daughter",
        role: "Bookkeeper of House Morvath, customs quay, Port Valen",
        link: ["Corisande Morvath", "Corisande"],
        tags: ["Port Valen"], aliases: ["Corisande", "bay eleven"],
        unlock: "nc_cori_met",
        body: function (s) {
          var out = [
            "A woman of about thirty with a long face, a thin, straight mouth and black hair pinned up tight. She works from bay eleven, a warehouse under the customs tower in Port Valen.",
            "Her father [[severin_morvath|Severin]] never married her mother, so she has no place in the line of House Morvath. She has written up its accounts since she was fifteen. Her cousin is [[rennick|Osric Rennick]]."
          ];
          if (s.nc_morvath_head === "corisande") out.push("She has her father's signet ring now, and runs the house.");
          return out;
        },
        see: ["severin_morvath", "rennick", "port_valen"]
      },
      {
        id: "severin_morvath", category: "people", title: "Severin Morvath",
        sub: "Head of House Morvath",
        role: "Merchant, head of House Morvath",
        link: ["Severin Morvath", "Severin"],
        tags: ["Port Valen"], aliases: ["House Morvath", "Morvath"],
        unlock: ["nc_cori_met", "nc_osric_told", "nc_debriefed"],
        body: function (s) {
          var out = [
            "The head of House Morvath, a lesser Valen merchant house without a seat on the Council. Cargo in the house's name comes down the river under [[rennick|Rennick]]'s stamp."
          ];
          if (truthy(s.nc_cori_met)) {
            out.push("His daughter [[corisande_morvath|Corisande]] says the house breaks the law where others bend it, and that he is the worst of them.");
            out.push("He hired a sellsword called Rook and his crew, and went with them into the [[ashstone_barrow|Ashstone Barrow]], an old tomb in a rocky hill off the forest road toward the salt marsh.");
          } else {
            out.push("He hired a crew to dig his way into the [[ashstone_barrow|Ashstone Barrow]].");
          }
          if (truthy(s.ab_sev_looted)) out.push("He died in the barrow. His gold signet carries the house crest" + (truthy(s.nc_cori_met) ? ", and whoever holds it decides who comes next." : "."));
          return out;
        },
        see: ["corisande_morvath", "rennick", "ashstone_barrow"]
      },
      {
        id: "morzan", category: "people", title: "Factor Morzan",
        sub: "Merchant lord and Factor of Alderford",
        role: "Merchant Lord of House Morzan; Gilded Scales factor, Alderford Factor's Hall",
        link: ["Morzan", "Factor Morzan", "Merchant Lord Morzan", "House Morzan"],
        tags: ["Alderford", "Gilded Scales", "Trade"], aliases: ["Factor Morzan", "Merchant Lord Morzan", "Morzan", "House Morzan", "Morzan house", "Ostrand cadet house", "cadet house", "Factor's Hall", "factor", "merchant lord"],
        unlock: "met_morzan",
        body: function (s) {
          var out = [
            "The Gilded Scales' factor and merchant lord in Alderford: a broad-girthed, heavyset human in his mid-fifties of House Ostrand's cadet line. He has dark chestnut hair oiled flat over a receding crown, hooded dark amber eyes, and a pointed spade-beard shot with silver threads that frames a heavy double chin. He wears an expensive beaver-fur mantle draped over a dark plum doublet, with a gold signet ring on his pinky and the Scales' balance-pendant around his neck.",
            "He heads House Morzan, a recognized cadet branch of [[pq_house_ostrand|House Ostrand]] seated at Alderford and one of the nine Lesser Council Houses governing alongside the three Charter Houses of Port Valen. The house's position grew from cargo bonds, letters of credit, insured freight and the contract traffic that meets the Grey at Alderford before moving downriver.",
            "The collective Council of Factors appointed him to Alderford's factor's chair. The Ostrand connection and his house give him rank and powerful backing, but the office is a Council charge rather than a private grant, and another Council appointment can replace him.",
            "He controls the Scales' administration in Alderford and its customs district: contracts, official weights, tolls, bonded stores and payments that pass through the town. Whitefold and Redvein keep their own local councils, but their outward contracts and disputed trade agreements reach his Hall.",
            "His office is at the back of Alderford's Factor's Hall on the customs slip. Chief Clerk Orlov runs the public counter."
          ];
          if (truthy(s.rennick_reported)) {
            out.push("Report Rennick's skimming and the Factor answers: 'So you're the one. Word reached me a Carrion recruit walked into my own toll district's dispute and settled it without breaking a crate, and had the nerve to invoke my name doing it. A little bird already told me my tollreeve's scales run light. Good instinct, chasing that up. I'll be having a word with Rennick myself.'");
          }
          if (truthy(s.knows_granary_problem)) {
            out.push("His audit reaches the grain too. Uncertified sacks are written off as dock spoilage, and a request for two spearmen against the granary rats would cost two silver marks in stamp fees. See [[bran|Granary Master Bran]].");
          }
          if (truthy(s.visited_talia_loft)) {
            out.push("Talia's reading of him is the sharpest: if he buys or drowns her lofts, the Scales hold every deep-water berth above the gorge locks. The curing-shed shakedown and the granary red tape are one hand tightening around the river's throat. See [[talia|Talia]].");
          }
          return out;
        },
        see: ["pq_house_ostrand", "gilded_scales", "valen_reach", "rennick", "talia", "bran", "orlov", "alderford", "letters_of_credit"]
      },
      {
        id: "orlov", category: "people", title: "Chief Clerk Orlov",
        sub: "Chief clerk of the Alderford Factor's Hall",
        role: "Chief Clerk, Gilded Scales Factor's Hall, Alderford customs slip",
        link: ["Orlov", "Chief Clerk Orlov"],
        tags: ["Alderford"], aliases: ["Chief Clerk Orlov", "Orlov", "clerk"],
        unlock: "met_orlov",
        body: function (s) {
          var out = [
            "Chief clerk of the Gilded Scales' Alderford Factor's Hall: a gaunt, narrow-shouldered human in his late fifties with wispy cobweb-pale strands combed across a parchment-dry skull, brass wire spectacles pushed up on his brow, and a goose quill tucked behind one ear. His face is sharp and bird-like, with sunken cheeks and washed-out milky-slate eyes that size up every stranger by their boots. His fingertips are calloused. He greets a Carrion hand on charter business with the news that the guild's board is open to you like any other contractor's.",
            "Everything on the wharf that is weighed, sealed, taxed, or owed passes through his quill: the district parish register, the bounty board by the door, the vault floor with its rows of lead weights. The Factor signs behind the side door, but Orlov writes the wharf's business."
          ];
          if (truthy(s.asked_ch_commutation)) {
            out.push("Asked about the chapel's taxes, he reads from the parish register: 'Saint Althea's parish labor commutation. Quarterly assessment for twenty registered refugee spinners. Four Silver Marks assessed against their wool sales, paid in full to the guild treasury.' As long as the deacon's wool silver reaches the Factor's Hall, the Scales' enforcers leave the chapel cloister alone." + (truthy(s.found_customs_vellum) ? " The Sinks toll register says the commutation was never owed." : ""));
          }
          if (truthy(s.turned_in_customs_vellum)) {
            out.push("He gave the Grey Waterway Toll Register a closer look than anything else that crosses his desk. A junior clerk brought a jeweler's loupe and a black touchstone, the three-headed hawk was held to the lamplight, and the wax seal's edge was tested against the stone before Orlov rapped twice on the side door: 'Factor! The Black Sinks contract, the customs vellum's come in!' The Scales had wanted that register out of the flooded ruin for three seasons. 'Efficient work,' the Factor said, and the silver was counted onto the counter without further comment.");
          }
          if (truthy(s.discussed_orlov_past)) {
            out.push("His debt bond was signed at the Gilded Scales head house on Port Valen's Civic Heights against his father's debts before his beard came in, and it is renewed every quarter-day. The tavern story says the same books hold the debtor crews in the channel off the Iron Wharves. The Factor's Hall does not need chains for men whose names live in a book. 'Morzan is the third factor I have served in this room. The first died of marsh fever with the ledgers balanced to the copper. The second was recalled upward to the head house, which is how the Scales put a man somewhere he cannot spend money. Factors rotate. Clerks stay. Somebody has to remember which seals are real.'");
          }
          if (truthy(s.discussed_orlov_quills)) {
            out.push("Asked about the second quill scratching behind the Factor's door, he lays his pen down with exaggerated care. 'The Factor keeps his own accounts, as factors do. A chief clerk who counts what crosses the counter keeps his post to a comfortable old age. A chief clerk who wonders about the door wonders his way onto a river barge.' Unprompted, he adds that the head house sends auditors down from Civic Heights every quarter, and every quarter the books agree to the copper. He says it flat and exact, like a man reading a tide table.");
          }
          return out;
        },
        see: ["morzan", "gilded_scales", "saint_althea", "corbel", "debtor_crews", "alderford"]
      },
      {
        id: "corbel", category: "people", title: "Deacon Corbel",
        sub: "Deacon of Saint Althea the Mender",
        role: "Deacon, Chapel of Saint Althea the Mender, Alderford upper ridge",
        link: ["Corbel", "Deacon Corbel"],
        tags: ["Alderford"], aliases: ["Deacon Corbel", "Corbel", "deacon", "priest", "cleric"],
        unlock: "met_corbel",
        body: function (s) {
          var out = [
            "The elderly deacon of Saint Althea's chapel on the ridge above the weir: a frail, gently stooped human in his early seventies with a sun-spotted bald crown ringed by a soft fringe of dandelion-white hair. His serene, sun-creased face carries kind cornflower-blue eyes behind round wire spectacles tied with hemp cord. He wears a coarse undyed oat-grey wool habit tied with a flax rope and a carved limestone spindle-cross resting against his chest.",
            "Corbel offers healing and a blessing for the road. His sanctuary keeps one rule: leave quarrels outside."
          ];
          if (truthy(s.discussed_chapel_deity)) {
            out.push("He teaches his flock to pray to Saint Althea, while the bishops in Port Valen's grand cathedral sing of her father, the Sun-Father. See [[saint_althea|Saint Althea]]. In a marches town where no one can buy a master surgeon, he says her grace is all that stands between a gangrenous wound and a shallow grave.");
          }
          if (truthy(s.discussed_chapel_sanctuary)) {
            out.push("Displaced folk who shelter here register for parish labor: spinning wool, mending sacks, keeping up the weir road. The Scales hold the river trade, the sawmills, and the toll posts, and to them refugees from the border estates look like cheap labor for the brine sumps and barge slips. Corbel pays the commutation to keep collectors like Rennick from dragging indebted families into the debt-dredges. An uneasy compromise, he calls it, but it keeps the peace.");
          }
          if (truthy(s.corbel_charter_argument)) {
            out.push("A clause from a flooded ruin then came up the ridge steps: consecrated ground owes no tolls, so the commutation was never owed. Corbel tested it slowly, with his eyes closed, and made the only practical choice an old deacon with sixty mouths to feed can make. The chapel keeps paying. The clause is copied fair into the parish charter roll and kept where the Factor's Hall cannot hear of it, a wall against the day the Scales reach for more than the commutation.");
          }
          return out;
        },
        see: ["saint_althea", "orlov", "alderford"]
      },
      {
        id: "bran", category: "people", title: "Granary Master Bran",
        sub: "Keeper of the Upper Weir Granary",
        role: "Granary master, the Upper Weir Granary",
        link: ["Bran", "Granary Master Bran"],
        tags: ["Alderford"], aliases: ["Granary Master Bran", "Bran", "granary", "keeper", "grain"],
        unlock: "met_bran",
        body: function (s) {
          var out = [
            "Master of the Upper Weir Granary: a tall, big-jointed human in his early fifties who holds an aching lower back with stiff, lumbering care. He has coarse, horsehair-black locks heavily grizzled with steel-grey along the ears, rough-hewn dark stubble along a blunt square chin, and dark peat-brown eyes narrowed from decades of river glare. A heavy split-leather apron hangs over his coarse grey linen tunic, and a stub of chalk sits behind his ear. He gives newcomers a cautious look that lingers on their gear."
          ];
          if (truthy(s.discussed_granary_rations)) {
            out.push("Nothing in the loft is for sale. Every bin is river freight bound for Port Valen, weighed at the loading dock. If he cracks a seal to sell five pounds of meal to a soldier, the difference comes out of his month's wage at Chief Clerk Orlov's quill. He tells a hungry squad so without anger: for hot bread, go see Maura at the Drowned Oar or try the company kettles.");
          }
          if (truthy(s.knows_granary_problem)) {
            out.push("His trouble is the undercroft. Black mire-rats, driven up out of the riverbank mud by the autumn high water and fat as badgers on swamp carrion, are tearing through the winter flour sacks below the bins. If they chew through to the lower rye, the whole loft spoils before the first freeze. He went to the Gilded Scales for help and was laughed at: the garrison guards toll-sledges and the customs wharf, and a two-silver filing fee buys the privilege of having a request read. So he posted a notice and offered fifteen copper from his own pouch to anyone with the stomach for foul work in the dark.");
          }
          if (truthy(s.discussed_bran_past)) {
            out.push("For twenty-two years he was master of the Patient Heron, a grain barge on the Grey. He loaded at the weir, ran the gorge, and tied up at the Port Valen quays with the hold dry and the count true. Two autumns ago a swell in the gorge shifted a wheat cargo and spoiled the hold from the keel boards up. The Scales' weigh-masters condemned the share, and every seal they stamped was true. Spoiled grain is bonded grain, and bonded grain that fails takes the boat with it. He signed his last paper as a boat owner and his first as a hired floor-keeper in the same season. He keeps his chalk honest now because it is the one thing on the loft floor that is still entirely his.");
          }
          if (truthy(s.quest_chapel_flour_offered)) {
            out.push("Sacks with torn weave or rodent sign count as uncertified. Factor Morzan marks them dock spoilage, and by morning the clerks sweep them into the silt chute. For seasons Bran has carried those condemned sweepings up the cliff stairs to the weavers at the Old Chapel, ahead of the morning count. Their families are boiling nettle broth and need sound rye more than the silt chute does. The Scales would ask questions if they caught him, and he no longer trusts his spine to carry the argument. So the favor he offers you is a thirty-pound sack of sound rye and a warning to move quietly.");
          }
          return out;
        },
        see: ["morzan", "orlov", "corbel", "alderford"]
      },
      {
        id: "edda_cale", category: "people", title: "Edda Cale",
        sub: "Commonwarden of Whitefold",
        role: "Commonwarden, Whitefold Common",
        link: ["Edda Cale", "Commonwarden Cale", "Edda"],
        tags: ["Alderford", "Whitefold"], aliases: ["Edda", "Cale", "Commonwarden", "Whitefold Common"],
        unlock: "wf_common_seen",
        body: function (s) {
          var out = [
            "Commonwarden of Whitefold: a broad-shouldered, stocky human woman in her late fifties with a dignified matriarchal presence and steady, unhurried movements. Her ruddy complexion is heavily lined and wind-burned from sixty highland winters, with a firm square chin, calm mouth, and shrewd, patient storm-grey eyes that miss nothing.",
            "A thick, heavy iron-and-silver grey braid coils over one shoulder, and she wears a long, thick charcoal-and-moss wool coat neatly mended with waxed thread at the cuffs, over a checked wool shawl fastened with a carved bone clasp. She holds the Commonwarden's chair in the meeting room beside Whitefold's shared Fleecefold, with a polished ash shepherd's crook resting beside her seat."
          ];
          if (truthy(s.wf_common_asked_rule)) {
            out.push("Whitefold's Common has four seats: the upper folds, the lower folds, the quarry and kilns, and the houses that live by the road. When a seat falls vacant, its people choose another voice. The four choose one of themselves as Commonwarden. The chair carries the Common's word, keeps the meeting moving, and breaks a tied vote.");
          }
          if (truthy(s.weight_road_resolved) && s.weight_road_accounting === "full") {
            out.push("After the Cut road wall fell she had her own part in it, the stone she let go to the lambing shelter, entered in the Common's book.");
          }
          if (truthy(s.wf_common_asked_alderford)) {
            out.push("The Common decides its pasture, wells, walls and lanes. Contracts, weights and payments that leave the village pass through Alderford's Factor's Hall. A killing, a broken road agreement, or any dispute Whitefold cannot contain goes down to Alderford.");
          }
          return out;
        },
        see: ["whitefold", "alderford", "gilded_scales", "nerin_bale", "hessa_vail", "perrin_holt"]
      },
      {
        id: "nerin_bale", category: "people", title: "Nerin Bale",
        sub: "Wool grader at the Fleecefold",
        role: "Weighs and grades wool at Whitefold's Fleecefold",
        link: ["Nerin Bale", "Nerin"],
        tags: ["Whitefold", "Trade"], aliases: ["Nerin", "Bale", "Fleecefold", "wool grader", "weighing floor"],
        unlock: "wf_fold_seen",
        body: function (s) {
          var out = [
            "A lean, wiry human wool grader in his early thirties who works at the Fleecefold's brass beam scale. He has a sun-tanned highland complexion, high narrow cheekbones, and sandy-blonde hair cropped short against upland gales, with watchful clear hazel eyes.",
            "A pale, jagged burn scar runs from his right wrist across the back of his hand. He wears a coarse dark brown wool vest over a homespun linen shirt. Sturdy sheepskin trousers and gaitered boots brace him as he weighs each fleece on the scale and notes the weight with a lead-weighted tally pencil before looking up."
          ];
          if (truthy(s.wf_fold_asked_wool)) {
            out.push("Nerin separates the clip by length, grease, weather damage and burrs. His rule is that a buyer should pay for what is in the sack, so the next cart has reason to return.");
          }
          if (truthy(s.wf_fold_asked_weather)) {
            out.push("He treats bad weather as work that must be met early: shut the gate, mend the fence, and get a late lamb under cover. In his view, most losses begin when someone leaves a task for morning.");
          }
          if (truthy(s.weight_road_nerin_evidence)) {
            out.push("His upper flocks walked the Cut road all season because the quarry's spoil had closed the high sheep track. The sheep's legs and the drain's packed mouth, full of their mud and wool, showed it.");
          } else if (truthy(s.weight_road_nerin_reviewed)) {
            out.push("He admits the upper flocks have come down the Cut road since the quarry closed the high sheep track.");
          }
          if (truthy(s.weight_road_resolved)) {
            if (s.weight_road_resolution === "pasture_bypass") out.push("The cart track across the lower grazing took ground from the folds.");
            if (s.weight_road_accounting === "full") out.push("His name is on the notice rail as the folds' person for clearing the high track and the road drain.");
          }
          return out;
        },
        see: ["whitefold", "edda_cale"]
      },
      {
        id: "hessa_vail", category: "people", title: "Hessa Vail",
        sub: "Weighkeeper at the Quarry Yard",
        role: "Weighs and records the loads at Whitefold's Quarry Yard",
        link: ["Hessa Vail", "Hessa"],
        tags: ["Whitefold", "Trade"], aliases: ["Hessa", "Vail", "Quarry Yard", "quarry", "weigh platform", "stone"],
        unlock: "wf_yard_seen",
        body: function (s) {
          var out = [
            "Weighkeeper at Whitefold's Quarry Yard: a solid, stout human woman in her late forties built for bracing against heavy masonry carts. She has a broad jaw, a weathered face, and a pale seam scar splitting her left eyebrow.",
            "Dark russet-brown hair streaked with ash-white is tied in a tight bun under an oiled cap, and sharp, calculating amber-brown eyes estimate stone tonnage at a glance. She wears a heavy split-cowhide yard vest over an unbleached wool smock and dark leather gloves, keeping a brass-cornered quarry ledger at her hip and a stick of blue marking chalk in hand."
          ];
          if (truthy(s.wf_yard_asked_stone)) {
            out.push("Whitefold sends cut blocks and lime down the road when the carts can carry them. Hessa leaves the wool to the folds, satisfied that the two trades share a road.");
          }
          if (truthy(s.wf_yard_asked_road)) {
            out.push("She knows the quarry road does not make a pass through the Coldspine. Beyond the working face lie goat ground, scree and drops; Stonewatch is the route through the range.");
          }
          if (truthy(s.weight_road_hessa_evidence)) {
            out.push("Her notebook carried one block more than the dispatch tally on cart after cart, in the weeks the Cut road wall stood open. She knew the wall was open.");
          } else if (truthy(s.weight_road_hessa_reviewed)) {
            out.push("She says the loads on the Cut road varied, and that the Common is the one to answer for a wall left open since the thaw.");
          }
          if (truthy(s.weight_road_resolved)) {
            var hr = s.weight_road_resolution;
            if (hr === "road_rebuilt") out.push("The best of her stack went into the wall at the bend, and the weir order went short.");
            else if (hr === "pasture_bypass") out.push("The weir order stayed whole, and the yard's carts run over the track across the lower grazing.");
            else if (hr === "fund_stabilized") out.push("The weir order stayed whole, and the yard's carts run over the patched wall.");
            else out.push("With the freight road lost, the yard's blocks wait behind a fence with nowhere to go.");
            if (s.weight_road_accounting === "full") out.push("Her name is on the notice rail as the yard's person for clearing the high track and the road drain.");
          }
          return out;
        },
        see: ["whitefold", "edda_cale"]
      },
      {
        id: "perrin_holt", category: "people", title: "Perrin Holt",
        sub: "Keeper of the White Ram",
        role: "Innkeeper, the White Ram in Whitefold",
        link: ["Perrin Holt", "Perrin"],
        tags: ["Whitefold"], aliases: ["Perrin", "Holt", "innkeeper", "White Ram", "rooms", "stable yard"],
        unlock: "wf_ram_seen",
        body: function (s) {
          var out = [
            "The broad-shouldered, barrel-chested keeper of the White Ram in his early fifties, with thick forearms from kneading bread and hauling hearth-logs. He has a ruddy complexion, a flattened boxer's nose that healed crooked, receding slate-grey hair cut close, and a trimmed salt-and-pepper beard along a square jaw.",
            "His warm, steady dark brown eyes take in travelers with calm welcome. Wearing a dark charcoal woollen shirt with rolled sleeves and a heavy brown split-hide apron, he keeps a heavy brass ring of room keys at his belt and offers stew, fresh bread, a warm bed, and a dry stall without ceremony."
          ];
          if (truthy(s.weight_road_perrin_reviewed)) {
            out.push("Carters and shepherds talk while they eat at his tables. He saw a handcart of the road crew's stacked stone go up the lane toward the lambing shelter before Edda came in wanting stew for the crew, and he cannot say who agreed to it.");
          }
          if (truthy(s.wf_ram_kitchen_unlocked)) {
            out.push("Once the freight road was carrying carts again and the Common had met, he opened his kitchen and oven to the person who carried the account through, at any hour the stove is lit.");
          }
          return out;
        },
        see: ["whitefold"]
      },
      {
        id: "mara_venn", category: "people", title: "Mara Venn",
        sub: "Keeper of Redvein's Gather House",
        role: "Keeps the notices and relief stores at Redvein's Gather House",
        link: ["Mara Venn", "Mara"],
        tags: ["Redvein"], aliases: ["Mara", "Venn", "Gather House", "notices", "collection box"],
        unlock: "rv_hall_seen",
        body: [
          "A sturdy, broad-shouldered human woman in her late forties at the Gather House table: dark hair streaked with white at the temples beneath a knit wool cap, warm hazel-gold eyes, and a thin pale scar crossing her left cheek. Her heavy wool sleeves are rolled to the elbows. She keeps the notice rail, hauling lists, and collection box within reach.",
          "Mara directs anyone who needs a name posted or shelter from the weather to speak before helping themselves. The Gather House keeps a stove, benches, spare lamps and folded blankets for the village."
        ],
        see: ["redvein", "ilyra_fen"]
      },
      {
        id: "ilyra_fen", category: "people", title: "Ilyra Fen",
        sub: "Keeper of the Red Lantern",
        role: "Innkeeper, the Red Lantern in Redvein",
        link: ["Ilyra Fen", "Ilyra"],
        tags: ["Redvein"], aliases: ["Ilyra", "Fen", "innkeeper", "Red Lantern", "rooms", "stable yard"],
        unlock: "rv_lantern_seen",
        body: function (s) {
          var out = [
            "The lean, tall keeper of the Red Lantern in her mid-forties, moving with quiet capability and grounded posture. She has weather-cured pale olive skin, a narrow angular face, and jet-black hair streaked with white at the temples pinned in a practical high coil with a carved darkwood skewer.",
            "One scarred cloudy grey left eye is paired with a sharp, piercing dark charcoal right eye, and small pale scars mark the backs of her strong hands. Wearing a deep burgundy-and-charcoal wool tunic with rolled cuffs, a dark linen service apron, and a brass key ring at her belt, Ilyra tells travellers to warm themselves by the stove before deciding whether they need a bed, keeping the counter and keys within easy reach."
          ];
          if (truthy(s.rv_lantern_kitchen_unlocked) && !truthy(s.rv_lantern_barred)) {
            out.push("After you brought Malkin's five brass shift tags back to the surface, she cut your room rate to a single copper and opened her stove and kitchen pot to you whenever your road climbs the Eastcut.");
          }
          if (truthy(s.rv_ilyra_spark)) {
            out.push("Over free stew and dark ale she hinted at a harder past behind her scarred eye.");
          }
          if (truthy(s.met_soren)) {
            out.push("Ten years ago she was smuggling silver over the mountains out of [[stenmark|Stenmark]] with her husband Haldor and their partner Soren. [[baron_karr|Baron Karr]]'s own miners held it back from him, a handful at a time. Then Soren sold them out to Karr's riders. Haldor was killed, and Ilyra lost her left eye.");
          }
          if (s.rv_od_ending === "soren_dead") {
            out.push("You climbed to the Stone Lookout beside her to watch her blind flank, put Soren down, and split Haldor's buried silver evenly.");
          } else if (s.rv_od_ending === "betrayed") {
            out.push("You pinned her knife arm from her blind side for twelve silver marks from Soren. She swore to put a knife in you if you ever cross The Red Lantern's threshold again.");
          }
          return out;
        },
        see: ["redvein", "mara_venn", "overseer_berek"]
      },
      {
        id: "overseer_berek", category: "people", title: "Taskmaster Berek",
        sub: "Gilded Scales mine taskmaster, Redvein",
        role: "Mine taskmaster, The Eastcut Market (Redvein)",
        link: ["Taskmaster Berek", "Berek"],
        tags: ["Redvein", "Gilded Scales"], aliases: ["Berek", "taskmaster", "mine boss"],
        unlock: "met_overseer_berek",
        body: function (s) {
          var out = [
            "A thick-shouldered human mine taskmaster in his early fifties wearing a heavy leather vest, running ore quotas at [[redvein|Redvein]]'s Eastcut for Alderford's Factor's Hall."
          ];
          if (truthy(s.rv_st_has_berek_seal)) {
            out.push("Six winters ago, when rain flooded the Old South Tunnel, he ordered the oak support wall spiked shut from the outside on five trapped miners led by Malkin and told their widows the men had walked off to the Ironcrags.");
          }
          if (truthy(s.rv_st_berek_dead)) {
            out.push("He died fighting behind the Eastcut sorting shed after trying to silence you with hired yard thugs.");
          } else if (s.rv_st_ending === "exposed_to_mara") {
            out.push("After you laid the five shift tags and his brass wall mark on [[mara_venn|Mara Venn]]'s table, the Scales guards bound him and hauled him down to Alderford before the miners tore the yard apart.");
          } else if (s.rv_st_ending === "blackmail_greedy") {
            out.push("He paid fourteen silver marks to buy back his brass wall mark and keep the five dead miners buried.");
          } else if (s.rv_st_ending === "blackmail_widows") {
            out.push("Forced under threat of exposure, he paid your fee and dropped six unmarked silver marks into the Gather House collection box for the five widows.");
          }
          return out;
        },
        see: ["redvein", "mara_venn", "ilyra_fen", "gilded_scales"]
      },

      /* ------------------------------------------------------------ PEOPLE: KARR */

      {
        id: "baron_karr", category: "people", title: "Baron Aldous Karr",
        link: ["Baron Aldous Karr", "Baron Karr", "Aldous Karr", "Aldous"],
        sub: "Feudal lord of Karr's Keep",
        tags: ["Karr", "Highlands"], aliases: ["Karr", "the Baron", "Baron of Stenmark"],
        unlock: "codex_baron_karr",
        body: function (s) {
          var out = [
            "Feudal lord of Karr's Keep in the Ironcrags: a broad, barrel-chested human patriarch in his late fifties with an imposing military bearing. He has a hard, granite-jawed face, thick iron-grey mustache, cold pale-blue eyes beneath bushy brows, and silver hair cropped square at the collar. He wears a burnished steel gorget over a dark wool tunic edged in silver thread, with a heavy wolf-pelt mantle draped across his shoulders. His tax collectors seize grain from his highland tenants by force, and Karr's riders burned Ashbrook during one such collection. Notices bearing his seal offer standing rewards for runaway conscripts and deserters from his estates."
          ];
          out.push("His title is Baron of [[stenmark|Stenmark]], the land between the [[broken_crags|Ironcrags]] and the Coldspine. Like most titles in the Marches, it rests on an imperial patent that nobody has renewed since the legions left. He keeps it with soldiers and riders loyal to his house. Karr's guards hold the gates on both roads out, and his tax collectors take the tenants' grain in autumn and refined steel by the hundredweight all year.");
          if (truthy(s.codex_warlord_skell)) {
            out.push("He has been at war with [[skell|Warlord Skell]] since the legions left. When his people complain about the dues, his answer is that Skell would be in Brandreth by spring if he let them off for one winter.");
          }
          return out;
        },
        see: ["stenmark", "karrs_keep", "iron_bailiffs", "ashbrook", "broken_crags", "house_gault", "skell"]
      },
      {
        id: "skell", category: "people", title: "Warlord Skell",
        link: ["Warlord Skell", "Skell"],
        sub: "Master of the Great Sedge",
        role: "Warlord of the Great Sedge, holder of Gryke",
        tags: ["Sedge"], aliases: ["Skell", "warlord", "Gryke", "Sinking Keep", "fen lord"],
        unlock: "codex_warlord_skell",
        body: function (s) {
          var out = [
            "The warlord who holds the [[great_sedge|Great Sedge]] from Gryke, an old legion fort in the fen that is slowly sinking into it. A huge, heavy-boned orc in his late fifties, he has weathered grey-green skin, long yellowed lower tusks, pale grey-green eyes, and iron-grey hair bound back with reed cord. Faded blue fen-ash tattoos cross his throat, and he wears a patched boiled-leather cuirass over rusted chainmail. The legion garrison there dissolved where it stood thirty years ago. Skell, said to have been a sergeant in it, took command of the ruins.",
            "Skell takes tribute in peat, eels and spearmen, since the fen has no coin to give. Outsiders cross the Sedge by brushwood tracks that only Skell's people can find, and the Black Sinks causeway runs along the edge of it."
          ];
          out.push("He has been at war with [[baron_karr|Baron Karr]] since the legions left. Most of his army comes from the orc tribes of the Sedge, and the rest are the spearmen that the fen towns send him. In a hard winter the bog freezes, and they can walk across it to attack the three forts on [[stenmark|Stenmark]]'s eastern border. In thirty years they haven't broken through.");
          if (s.silt_gate_resolution === "leverage" || truthy(s.has_silt_gate_payout_slip)) {
            out.push("The fen towns pay part of their tribute to Skell in casks of rum. The Black Oath carries the same rum into Port Valen through the Silt-Gates.");
          }
          return out;
        },
        see: ["great_sedge", "baron_karr", "stenmark", "black_sinks", "silt_gates", "black_oath", "grey_marches", "meridian_empire"]
      },
      {
        id: "agnes_fenwick", category: "people", title: "Agnes Fenwick",
        link: ["Agnes Fenwick", "Agnes"],
        sub: "Riverside cottager below Greybank Rise",
        role: "Cottager, Grey River bank below Greybank Rise",
        tags: ["Valen Reach"], aliases: ["Agnes", "Fenwick", "cottager", "Greybank Rise", "frying pan", "skillet"],
        unlock: "met_agnes_fenwick",
        body: function (s) {
          var out = [
            "An elderly human woman in her late sixties who has lived for forty years in a low riverside cottage tucked below the shoulder of Greybank Rise along the [[grey_river|Grey River]]. Silver hair is braided neatly around a weathered, sharp-featured face with clear hazel eyes, and she wears a faded russet wool shawl over a plain homespun dress and deep-pocketed apron.",
            "Locked out of her own home after a polite wet traveler barred her door from within and a second man in a dark coat climbed through the shuttered window, she waited in the shingle yard clutching a wooden spoon and asked you to recover her only decent iron skillet."
          ];
          if (truthy(s.gbp_finished)) {
            out.push("When you brought her skillet back scoured down to bare metal and warned her of the murdered courier inside, she gave you an orchard apple and a barley loaf for the road before heading up to the highway to hail a [[gilded_scales|Gilded Scales]] wagon patrol.");
          }
          return out;
        },
        see: ["valen_reach", "grey_river", "gilded_scales", "alderford"]
      },

      /* ---------------------------------------------------------------- FACTIONS */

      {
        id: "iron_carrion", category: "factions", title: "The Iron Carrion",
        link: ["Iron Carrion", "Carrion Company"],
        sub: "Valen's chartered free company",
        tags: ["Iron Carrion", "Port Valen"], aliases: ["Carrion", "company", "chain of command", "the 400", "war charter", "standing retainer"],
        body: function (s) {
          var out = [
            "<i>\"Crows feast where lords bleed.\"</i>",
            "Founded thirty years ago in the ashes of the Broken Crown War, the Iron Carrion is a four-hundred-strong free company of veteran sellswords, runaway conscripts, and disgraced soldiers. They answer to no crown, hold no land, and keep their own ranks, discipline, and field command.",
            "Eight years ago the Council of Factors placed the company on Valen's war charter: a standing retainer for border campaigns, dangerous roads, convoy protection, and field defence when the city needs more than guards or a local levy. The Council funds the charter and the Gilded Scales keep its books, but Captain Vane decides how the Carrion fights.",
            "Port Valen is the company's chartered home base. Its fortified compound near the Iron Wharves holds recruits, stores, workshops, and the four hundred's pay records between calls. It is headquarters, not a fief; the company owns no land and the city retains the lease."
          ];
          if (s.sr_ending === "taken") {
            out.push("When Sergeant Dunstan Penrose turned an eighteen-man escort on a Scales toll convoy at Limestone Cut while still wearing the raven, Vane had him dragged back from the Splitjaw Ravines in ropes and hanged in the compound yard before the whole company.");
          }
          return out;
        },
        see: ["vane", "carrion_founding", "varren", "kestrel", "ysolde", "odessa", "lyra", "rorik", "port_valen", "carrion_compound"]
      },
      {
        id: "gilded_scales", category: "factions", title: "The Gilded Scales",
        link: ["Gilded Scales"],
        sub: "Ruling merchant league of Port Valen",
        tags: ["Port Valen", "Valen Reach", "Trade"], aliases: ["Scales", "Factor", "First Factor", "Council of Factors", "merchant league", "league", "cartel", "factors", "merchant lord", "free city", "Free City", "plutocracy"],
        body: [
          "A merchant league of river traders and guild-masters based in Port Valen, with its head house on Civic Heights beside the Council Hall and its merchant houses' estates in the Patrician Quarter. They hold the timber trade, the grain barges, and the river toll-gates throughout the [[valen_reach|Valen Reach]]. Through the Council, they fund Valen's war charter; their clerks book the Carrion's stores, pay, and road costs, but cannot give the company field orders.",
          "A <b>Factor</b> is a merchant lord, typically a very wealthy merchant within the Gilded Scales or the head of an established merchant family in the league. The league is led by a <b>First Factor</b>, who speaks for the Scales on war, treaty, and city policy. The First Factor answers to the Council of Factors, the ruling council of Port Valen, made up of three Charter Houses (Halloran, Vantry and Ostrand) and nine Lesser Council Houses, among them Avir, Morzan and Thorley, with lesser and appointed houses holding local or upriver chairs below them without a permanent Council seat. A cadet branch of a great house can win a Council seat of its own, as House Morzan has. Below them, appointed officers run records, taxes, courts, and the Port Watch. Port Valen holds the old imperial title of a free city, and no crown rules it.",
          "Between the [[western_vale|Western Vale]] and [[stenmark|Stenmark]], the Scales act as the sole trade channel neither rival will open directly. [[house_gault|House Gault]] needs Stenmark's iron and Baron Karr needs the Vale's grain, yet thirty years of border disputes mean neither lord buys straight from the other. Moving what each side cannot sell or grow itself makes the league too useful for either house to ruin, and gives the Factors every reason to profit from the tension rather than see it settled. A trade treaty with the Baron gives the league sole use of Iron Gap, the pass between the two, and only Scales wagons are allowed through from either side."
        ],
        see: ["valen_reach", "port_valen", "letters_of_credit", "alderford", "upper_wharves", "debtor_crews", "house_gault", "stenmark"]
      },
      {
        id: "black_oath", category: "factions", title: "The Black Oath",
        link: ["Black Oath"],
        sub: "Dredge-End's sworn brotherhood",
        tags: ["Port Valen", "Underworld", "Dredge-End"], aliases: ["Oath", "Dredge-End", "brotherhood", "oath-breakers", "smugglers", "Hask"],
        body: function (s) {
          // The base text is what anyone who unlocks this hears (Lyra in the prologue, the quay taverns, Vane):
          // hearsay about the water-streets. What Hask says waits on his quest flags (port_valen_dredge_end.txt hask_associate_offer).
          var out = [
            "A sworn brotherhood in Port Valen's Dredge-End. By the talk on the road and the quays, it is the Black Oath, not the Gilded Scales, that collects the coin in the water-streets: the eel-traps, the night barges and every cellar flophouse along the marsh cut."
          ];
          if (truthy(s.hask_associate_offer_seen)) {
            out.push("Hask named the Black Oath as the source of the parcels he paid you to carry, but did not explain how they are organized or who gives their orders.");
          }
          if (truthy(s.pv_tavern_rumor_1)) {
            out.push("Their men work the upper walkways and the lane corners with bare knives and no Watch badge, reading the faces that come past. The advice along the quays is simple: do not flash silver past dark in that quarter, unless you mean to donate it.");
          }
          if (s.silt_gate_resolution === "leverage" || truthy(s.has_silt_gate_payout_slip)) {
            out.push("Their smuggling lines penetrate the city's seawall through the storm flap-valves at the Silt-Gates, moving untaxed steel and rum right under the quays by paying off Harbor Watch sergeants six silver marks a week.");
          }
          if (s.black_oath_status === "contact") {
            out.push("Someone in their outer network has begun accepting your work, though nobody has yet named the brotherhood to you as your employer.");
          }
          if (s.black_oath_status === "associate") {
            out.push("Hask has put his name behind yours as an associate of the Black Oath. You may be offered paid work, but you are not sworn and have no claim on the brotherhood's burial purse.");
          }
          if (s.black_oath_status === "sworn") {
            out.push("You have sworn the three lines before the Table inside The Blind Arch, dropped your silver mark into the burial fund, and put your single name into Edra's book. Street crews in Dredge-End wave you past after dark, and the seawall hall off Lamp Stair opens to your knock.");
          }
          if (truthy(s.met_yara) || truthy(s.met_cade)) {
            out.push("The brotherhood is run by a four-seat Table: First Chair [[yara|Yara]] holds the burial fund and settles disputes, while three Pillar Chairs divide the work, [[edra|Edra]] over the books and dues, [[korrigan_vale|Korrigan]] over the enforcers and lookouts, and [[cade|Cade]] over the smuggling boats. Becoming Sworn requires two Pillar Chairs in favor and no active objection from the third.");
          }
          if (truthy(s.black_oath_keeper_met) && !truthy(s.black_oath_edra_named)) {
            out.push("Above the Duckboard Market rope-and-oil house, you met a woman who handles work in that room. She gave you no name and no explanation beyond the job in front of you.");
          }
          return out;
        },
        see: ["port_valen", "dredge_end", "gilded_scales", "hask", "edra", "korrigan_vale", "yara", "cade"]
      },
      {
        id: "iron_bailiffs", category: "factions", title: "House Karr",
        link: ["House Karr", "Baron Karr's forces", "Karr's soldiers", "Karr's guards", "Karr's riders", "Karr's tax collectors"],
        sub: "Barons of Stenmark",
        tags: ["Karr", "Highlands"], aliases: ["House Karr", "Karr", "soldiers", "guards", "riders", "tax collectors", "Karr's forces", "Drossgate", "Red Wardens"],
        body: function (s) {
          var out = [
            "The noble house, headed by [[baron_karr|Baron Aldous Karr]], that rules [[stenmark|Stenmark]] from [[karrs_keep|Karr's Keep]] below the Ironcrags. Native Marches lords forced under [[house_gault|House Gault]] during the Empire, House Karr won its independence during the [[grey_rising|Grey Rising]] and has disputed the mineral border around Iron Gap with Gault ever since.",
            "House Karr governs through soldiers, guards, mounted riders, and armed tax collectors who seize tenant harvests, enforce steel dues, and pursue runaway conscripts with fire and the noose. On Stenmark's eastern border, the house fields the Red Wardens from three forts against [[skell|Warlord Skell]].",
            "Two gates guard the approaches into Stenmark, and Karr's soldiers man both: Black Pike Gate on the south road, and Drossgate at the Stenmark end of Iron Gap, built to stop [[house_gault|House Gault]]'s raids. Only [[gilded_scales|Gilded Scales]] wagons are let through Iron Gap. Karr's riders and Gault's patrols fight along the Gap all year, though it hardly ever turns into open war."
          ];
          return out;
        },
        see: ["baron_karr", "stenmark", "karrs_keep", "house_gault", "gilded_scales", "ashbrook", "torvald", "grey_rising"]
      },
      {
        id: "house_gault", category: "factions", title: "House Gault",
        link: ["House Gault", "Gault"],
        sub: "Lords of the Western Vale",
        tags: ["Western Vale"], aliases: ["Gault", "Avelina Gault", "Countess Avelina Gault", "Dunmow", "lord of Dunmow", "riders", "cavalry", "Western Vale"],
        body: function (s) {
          var out = [
            "The noble house, headed by Countess Avelina Gault, that holds the [[western_vale|Western Vale]] from its walled seat at Dunmow, built on the shore of Azure Lake. Its arms show a golden horse on a deep-blue field. When the legions left, Gault kept its storehouses shut and its gates manned, and it has held Dunmow ever since. It fields mounted riders and archers, who are at home on the open grasslands and far less so in forest or bog. Coombe Gap, the road that takes the vale's wagons east toward the river, is Gault's.",
            "Gault keeps no harbor and no fleet, so its hemp, wool and wine reach the sea on Scales barges or not at all. Its grassland holds plenty of ordinary building stone, but no ore worth the digging, so what iron it needs comes down from Stenmark or in off the Scales' wagons.",
            "House Gault still presses an old claim over the mineral-rich border ground [[baron_karr|Baron Karr]] rules in [[stenmark|Stenmark]], a boundary dispute left unsettled since the [[grey_rising|Grey Rising]]. The frontier sees regular skirmishes and raids around Iron Gap, which is why Gault holds the marcher castles of [[carrowmark|Carrowmark]], at the mouth of the Gap, and [[dennholt|Dennholt]], in the hills to the south, yet neither house lets it break into full war. Gault needs Karr's iron and Karr needs Gault's grain, so the [[gilded_scales|Gilded Scales]] broker the trade between them while the border stays hot."
          ];
          out.push("The worst of it was the Battle of Iron Gap in 416 IR, the one time the raids turned into a real battle." + (truthy(s.wol_mayor_history_wrong) ? " Gault's riders crossed into Stenmark first, trying to take the mining ground Gault claims there, and Karr's soldiers counterattacked from the pass." : "") + " Neither house has let it go that far since.");
          if (truthy(s.lg_hall_seen)) {
            out.push("Its arms hang over the doors of Langston Hall, which a newer tablet calls the Countess's hall. The mayor of Langston hears disputes there, and the clerks list the people hired in the Vale.");
          }
          return out;
        },
        see: ["western_vale", "carrowmark", "dennholt", "stenmark", "baron_karr", "gilded_scales", "grey_marches", "meridian_empire", "grey_rising"]
      },

      /* ------------------------------------------------------------------ PLACES */

      {
        id: "caldren", category: "places", title: "Caldren",
        link: ["Caldren"],
        sub: "The continent and its five regions",
        tags: ["Geography"], aliases: ["continent", "Meridian", "Brannor", "Ormere", "Serevan"],
        body: [
          "Caldren has five regions. The [[grey_marches|Grey Marches]] occupy its southern edge, where the Coldspine mountains cross the land above [[port_valen|Port Valen]], the continent's southernmost city.",
          "<b>[[meridian|Meridian]]</b> lies in the center of Caldren, north of the Grey Marches. It was the heartland of the [[meridian_empire|Meridian Empire]].",
          "<b>[[brannor|Brannor]]</b> occupies the north, a country of lake valleys and mountain passes. <b>[[ormere|Ormere]]</b> follows the western coast, where towns overlook deep bays. <b>[[serevan|Serevan]]</b> reaches the eastern coast from an interior of dry grasslands and river valleys.",
          "<b>What still binds the regions</b>",
          "Merchants across Caldren still date contracts by the [[imperial_reckoning|Imperial Reckoning]]. Coins vary from port to port, but familiar imperial weights and measures let traders agree on quantities of silver and cargo.",
          "Old charters, land grants, and toll exemptions still carry weight. An imperial seal can show what rights the Crown granted, and each local court decides whether those rights still apply.",
          "Ormere's ships carry goods along the coast, Serevan's grain moves downriver to its eastern ports, and Brannor's passes carry trade through the north. Where Meridian's bridges and roads lie broken, merchants depend on the ports and crossings that stayed open.",
          "<b>Relations thirty years after the war</b>",
          "<b>The [[grey_marches|Grey Marches]].</b> Port Valen ships the Vale's wool, hemp, and wine to Ormere, buys grain from Serevan in lean years, and supplies Meridian's southern counties. Valen and Ormere compete for freight and fees. The Marches remember the Grey Rising and are wary when Meridian lords invoke old imperial claims.",
          "<b>[[ormere|Ormere]].</b> Ormere's ships carry goods for the Marches and sell Serevan grain in western markets. Some ports also trade inland with Meridian. The councils share patrols and compete with each other and Port Valen for cargo. They welcome trade with Meridian's lords and distrust talk of restoring an imperial fleet.",
          "<b>[[brannor|Brannor]].</b> The valleys sell timber and wool to Ormere and trade through the passes with Meridian's northern counties. Meridian merchants want steady tolls and reliable crossings. The Valley Assembly guards its right to settle disputes over the passes, whose forts once answered to the Crown.",
          "<b>[[serevan|Serevan]].</b> Serevan sells grain to Ormere, Port Valen, and parts of Meridian where canals still lie broken. In dry years, coastal merchants want to keep exports moving and inland towns want to keep grain at home. The league is wary of Meridian lords invoking old grants to claim a share of its water.",
          "<b>[[meridian|Meridian]].</b> Surviving duchies and counties trade with whichever neighbors their roads still reach. The hardest-hit lowlands buy grain and tools from outside the region. Some lords see reopening the old roads as a way to rebuild. Others cite imperial grants to claim tolls or land, and neighboring rulers dispute those claims."
        ],
        see: ["grey_marches", "meridian", "brannor", "ormere", "serevan", "meridian_empire", "port_valen", "imperial_reckoning"]
      },
      {
        id: "meridian", category: "places", title: "Meridian",
        sub: "The old imperial heartland",
        tags: ["Geography", "Empire"], aliases: ["imperial heartland", "duchies", "counties", "Crown counties"],
        body: [
          "Meridian lies in central [[caldren|Caldren]], north of the [[grey_marches|Grey Marches]]. Under the Empire, dukes held their duchies from the Crown, and counts governed the counties within them. In the central lowlands, some counts answered directly to the Crown.",
          "As the provinces rose against the Crown in the [[broken_crown_war|Broken Crown War]], fighting spread into those lowlands. Armies took the grain and fought for the river crossings. Siege magic shattered bridges and river gates. Floods drowned some farms, while broken canals left others dry. Stretches of the old imperial roads still end at ruined crossings.",
          "Thirty years on, some dukes still collect rents and call up troops across several counties. Elsewhere, counts govern on their own and dispute old boundaries. Border counties took in families fleeing the lowlands, and markets grew along the roads that stayed open. In the ruined Crown counties, returning families and new settlers still argue over who owns the land."
        ],
        see: ["caldren", "grey_marches", "meridian_empire", "broken_crown_war", "noble_blood"]
      },
      {
        id: "ormere", category: "places", title: "Ormere",
        link: ["Ormere"],
        sub: "The chartered ports of the western coast",
        tags: ["Geography", "Trade"], aliases: ["western coast", "chartered ports", "harbor charters"],
        body: [
          "Ormere lies along [[caldren|Caldren]]'s western coast. Under the [[meridian_empire|Meridian Empire]], the Crown granted its major ports written charters. The port councils could run their own harbor courts and collect dock fees. In return they maintained the quays and sent the Crown a share of their customs revenue.",
          "Ormere's councils broke with the Crown during the [[harbor_refusal|Harbor Refusal]]. They kept trade moving by sea and agreed to share the cost of patrols and admit ships driven into a neighboring harbor by storms or raiders.",
          "The councils still keep those agreements and set their own dock fees. Some want closer trade with [[port_valen|Port Valen]], a free city with an old imperial charter of its own. Others worry their warehouses will sit empty if Valen's factors win the routes their towns depend on."
        ],
        see: ["caldren", "port_valen", "meridian_empire", "broken_crown_war", "harbor_refusal"]
      },
      {
        id: "brannor", category: "places", title: "Brannor",
        link: ["Brannor"],
        sub: "The confederation of the northern valleys",
        tags: ["Geography"], aliases: ["Valley Assembly", "northern valleys", "pass wardens"],
        body: [
          "Brannor occupies northern [[caldren|Caldren]], where mountain passes link lake towns and valleys. Each valley governs itself. Some answer to hereditary houses. Others elect a reeve or are governed from a lake town. Every valley sends a representative to the Valley Assembly.",
          "The settlement that ended the [[war_of_the_passes|War of the Passes]] placed each pass under the joint control of the valleys it connects. Those valleys choose a warden together for a three-year term. Tolls pay for the road, the fort, and the crews who keep the crossing open in winter. A warden can close the pass in an emergency. If either valley contests the closure, the Valley Assembly hears the case."
        ],
        see: ["caldren", "war_of_the_passes", "broken_crown_war", "meridian_empire"]
      },
      {
        id: "serevan", category: "places", title: "Serevan",
        link: ["Serevan"],
        sub: "The eastern league of river towns and coastal cities",
        tags: ["Geography", "Trade"], aliases: ["League Council", "Water Court", "eastern river towns"],
        body: [
          "Serevan stretches from the dry grasslands and river valleys of eastern [[caldren|Caldren]] to the coast. After the [[canal_revolt|Canal Revolt]], the river towns and coastal cities formed a league. Each governs itself and sends representatives to the League Council. The council makes trade agreements and pays for works that serve more than one town. Coastal cities help fund the canals because their granaries depend on inland harvests.",
          "The Water Court sets the irrigation schedule and settles disputes over water. Water rights belong to the communities that draw from the river. Local crews work the gates under the court's orders. The court can order a gate reopened and can reduce a town's share in a dry year, even when the upstream landowners object."
        ],
        see: ["caldren", "canal_revolt", "broken_crown_war", "meridian_empire"]
      },
      {
        id: "grey_marches", category: "places", title: "The Grey Marches",
        link: ["Grey Marches"],
        sub: "The frontier borderland",
        tags: ["Regional", "Trade"], aliases: ["Marches", "frontier", "borderland", "map", "regions", "economy", "trade", "goods", "powers"],
        body: function (s) {
          var out = [
            "A frontier region on the southern edge of [[caldren|Caldren]], between the coast and the northern highlands. Highland valleys lie north of the Grey River, downland and farms west of it, and peat bogs and reed flats east of it. The river runs south through the [[valen_reach|Valen Reach]] to Port Valen."
          ];
          var held = [];
          held.push("In the north, Baron Karr holds the high valleys and passes of [[stenmark|Stenmark]], and with them the iron.");
          held.push("West of the river, [[house_gault|House Gault]] holds the [[western_vale|Western Vale]] from Dunmow, with its hemp fields, vineyards and horse pastures.");
          if (truthy(s.codex_warlord_skell)) {
            held.push("East of the causeway, [[skell|Warlord Skell]] holds the [[great_sedge|Great Sedge]] from the sinking fort at Gryke, and with it the fuel and the paths through the bog.");
          } else {
            held.push("East of the causeway, a warlord holds the bog country of the [[great_sedge|Great Sedge]].");
          }
          if (held.length) { out.push(held.join(" ")); }
          if (held.length === 3) {
            out.push("Each of the three holds something the other two need: the iron, the grain, and the fuel. Each also needs something the others hold, so none of them can close a road without going short.");
          }
          return out;
        },
        see: ["valen_reach", "port_valen", "alderford", "black_sinks", "broken_crags", "stenmark", "karrs_keep", "ashbrook", "house_gault", "western_vale", "skell", "great_sedge", "grey_river", "grey_rising"]
      },
      {
        id: "valen_reach", category: "places", title: "The Valen Reach",
        link: ["Valen Reach"],
        sub: "The coastal and inland territory governed from Port Valen",
        tags: ["Regional", "Port Valen", "Gilded Scales", "Trade"], aliases: ["Reach", "Valen territory", "Valen hinterland", "the province", "Scales territory", "Free City of Port Valen and the Valen Reach"],
        body: [
          "The coastal and inland territory governed from [[port_valen|Port Valen]], reaching from the tidal salt flats at [[brinewick|Brinewick]] and the eastern grainlands around [[marlcross|Marlcross]] up along the [[grey_river|Grey River]] and the Ashrun into the interior. Its anchor towns are [[alderford|Alderford]], the weir and barge port at the head of the Grey, and [[timbermouth|Timbermouth]], the sawmill town at the edge of the Longshade forest. Beyond them lie farming and timber villages such as [[barleycross|Barleycross]] and [[ashrun_holt|Ashrun Holt]], and the quarry and mining villages of [[whitefold|Whitefold]] and [[redvein|Redvein]] in the southern Coldspine foothills. River barges, toll posts, the High Grey Road, and the Crossfield Road funnel the Reach's salt, grain, timber, river fish, limestone, and ore down to Port Valen's wharves.",
          "The [[gilded_scales|Gilded Scales]] administer the Reach through factors, customs houses, toll collectors, courts, and local officials recognized by the Council of Factors. Port Valen retains the old imperial title of a free city, but its authority reaches far beyond its walls. The Reach has no king or hereditary ruler; charters, contracts, and merchant power hold it together. Formal documents style the polity <i>the Free City of Port Valen and the Valen Reach</i>.",
          "The Reach keeps no standing army. Local watchmen and town militias handle alarms and day-to-day order, while for road clearing, toll enforcement, and border defence the Council calls chartered sellsword companies such as the [[iron_carrion|Iron Carrion]] under the city's standing war charter."
        ],
        see: ["grey_marches", "port_valen", "gilded_scales", "iron_carrion", "alderford", "timbermouth", "barleycross", "ashrun_holt", "marlcross", "brinewick", "whitefold", "redvein", "grey_river", "alyndra", "agnes_fenwick"]
      },
      {
        id: "port_valen", category: "places", title: "Port Valen",
        link: ["Port Valen", "Port Valen Watch", "Port Watch", "Council of Factors", "Council Hall", "Free City of Port Valen"],
        sub: "A free port where the Grey River meets the sea",
        tags: ["Port Valen", "Valen Reach", "Civic Heights", "Gilded Scales", "Law"], aliases: ["Port Valen", "Dredge-End", "Patrician Quarter", "free city", "Free City", "Council", "council of factors", "council hall", "plutocracy", "tax hall", "capital", "Port Valen Watch", "Port Watch", "city guard", "watchmen"],
        unlock: function (s) {
          return truthy(s.codex_port_valen) || truthy(s.port_valen_hub_seen) || truthy(s.port_valen_harbor_seen) ||
            truthy(s.dredge_end_seen) || truthy(s.mw_seen) || truthy(s.civic_heights_seen) || truthy(s.upper_wharves_seen) ||
            truthy(s.cath_seen) || truthy(s.ch_hall_seen) || truthy(s.ch_court_seen) || truthy(s.ch_records_seen) ||
            truthy(s.pw_seen) || truthy(s.ch_head_seen) || truthy(s.pv_tavern_seen) || truthy(s.pv_quays_seen) ||
            truthy(s.pv_drydock_seen) || truthy(s.pv_pier_seen) || truthy(s.pv_slip_seen) || truthy(s.cut_seen_market) ||
            truthy(s.cut_seen_gangways) || truthy(s.cut_seen_sheds) || truthy(s.cut_seen_landing) ||
            truthy(s.cut_seen_lamp_stair) || truthy(s.cut_seen_shrine) || truthy(s.cut_seen_lower_steps) ||
            truthy(s.mw_lantern_seen) || truthy(s.mw_smiths_seen) || truthy(s.mw_lodgings_seen) ||
            truthy(s.mw_wash_seen) || truthy(s.mw_river_gate_seen) || truthy(s.mw_charter_gate_seen) ||
            truthy(s.es_yard_seen) || truthy(s.pq_gate_seen) || truthy(s.pq_inside_seen) || truthy(s.pq_walk_seen) ||
            truthy(s.pq_tailor_seen) || truthy(s.pq_estates_seen);
        },
        body: function (s) {
          var out = [
            "A port city built where the Grey River comes down out of its limestone gorge and spreads into the estuary. The river reaches it from a fork in the north, where its two arms meet: the Grey itself, running up to Alderford, and the Ashrun, a smaller stream from the western forest. The city climbs the slope behind the harbor in terraces of slate roofs and grey stone. It calls itself a free city, and has since the Old Charter of Meridian gave it the road and the right to keep its own gate. From here, its Council and factors administer the [[valen_reach|Valen Reach]]. The doors on the plaza of the Heights all carry the same three-masted seal.",
            "The city runs down in layers: the Heights with their council hall and bronze scale, the workshops and wagon yards of the Middle Ward, the wharves along the water, and at the canal's edge Dredge-End, a cramped warren of leaning terraces and broken lanes, older and poorer than the rest. The Greybridge crosses the river just above its tidal reach, tying the city to the west-bank road. The landward wall has two gates. The River Gate in the west opens on the Grey River road, which follows the river cuttings north to the fork. There the road to Timbermouth climbs the west arm into the uplands, thirty-two miles from the city. The Charter Gate in the east opens on the old imperial road; its north-east branch, the High Grey Road, crosses the high ground above the Grey to the weir town, twenty-four miles away.",
            "<b>The Port Valen Watch.</b> The city guard, charged with keeping the peace, patrolling the harbor quays, and manning the stone water-gates. They wear boiled leather jerkins stamped with the city's three-masted seal, carry swords, spears, and crossbows, and walk the beat between foreign crews, dockside brawlers, and Dredge-End cutpurses.",
            "Sworn to the City Council and the public order, the Watch is under-strength and underpaid, pulled between the Gilded Scales, who expect immediate protection for merchant cargo, and a crowded port full of refugees and armed sellswords. Arrests, custody, and day-to-day peacekeeping remain the Watch's work. Valen keeps no standing army: its militia is a local levy for alarms and emergencies, and for border war, road clearing, and field defence, the Council calls the Iron Carrion under the city's standing war charter."
          ];
          if (truthy(s.pv_tavern_rumor_2)) {
            out.push("Carrion details now reinforce the Watch's patrol rosters from the Iron Wharves to the lower landing-stairs while the rest of the company remains at its compound. The Watch captain's terms are clear: no private collections, no unsanctioned arrests, and no settling old debts under city colors. The porters recite them like a litany neither of them quite believes will hold.");
          }
          out.push("<b>The Council of Port Valen.</b> Port Valen's ruling council sits in the Council Hall on Civic Heights.");
          if (truthy(s.civic_heights_seen)) {
            out.push("The hall stands under a bronze balance-scale and the carved words <i>The Free City of Port Valen</i>. Each door on the plaza bears the city's three-masted seal.");
            out.push("Two lines run at the tax windows in the east wing. The long one winds out the door and down the steps. The other is a side window with no line at all, where clerks in river-serpent colors hand in leather cases and take out stamped receipts.");
          }
          if (truthy(s.ch_hall_seen)) {
            out.push("The Council Hall is the one grand civic building on the plaza. Inside its bronze-banded doors a limestone concourse runs the width of the building, with the Hiring Hall through the arch at the east end, an iron-gated arch at the west end, and a stair to an upper floor behind a red cord. It is open from Seventh Bell until the evening horn, and shut on Hallowday.");
          }
          if (truthy(s.ch_court_seen)) {
            out.push("The west arch opens on the magistrates' court, which sits from Seventh Bell until noon; in the afternoon the iron gate across the arch is drawn shut.");
          }
          if (truthy(s.ch_gal_board_seen)) {
            out.push("The Council sits every tenth day, from Noon until the evening horn, and on the next day if the tenth falls on Hallowday. A board at the foot of the stair gives the next sitting, and petitions for a sitting must be filed at the Hiring Hall ten days before it.");
            out.push("Twelve houses sit on the Council of Factors, each by its Factor and a deputy, in two ranks: the three Charter Houses of the Avenue of Estates, among whom the Chair passes each year and whose assent is required for any charter, treaty, war, or choice of First Factor; and nine Council Houses from the estates behind them, House Avir, House Morzan and House Thorley among them, who vote on tariffs, licences, and city business. Below the Council sit lesser and appointed houses that trade within the league or hold upriver chairs without a permanent seat in the chamber. The First Factor answers to the Council.");
          }
          if (truthy(s.ch_gal_seen)) {
            out.push("A public gallery of dark oak runs around three sides of the round-ended chamber, over a horseshoe of high-backed chairs painted with the crests of the great houses, a long table on a dais, and a great carved balance-scale. A plain chair with no crest stands at the foot of the dais, where a person in a black coat with river-serpent cuffs sits apart from the rest. The public may sit and watch but not speak. Each petitioner at the rail gets a sand-glass, and a person in a heavy chain in the central chair answers with a word, often \"Heard.\"");
          }
          return out;
        },
        see: ["valen_reach", "gilded_scales", "port_watch_hq", "black_oath", "alderford", "iron_carrion", "harbor_quayside", "dredge_end", "middle_ward", "upper_wharves", "civic_heights", "trade_licence", "grey_marches", "ormere"]
      },
      {
        id: "alderford", category: "places", title: "Alderford",
        link: ["Alderford"],
        sub: "The frontier's river weir town & barge port",
        tags: ["Alderford", "Valen Reach", "Grey River", "Trade"], aliases: ["Alderford", "weir", "waystation", "salt lofts", "brine", "river town", "logging slips",
          "general store", "provision shop", "road goods", "supplies", "Pell's", "Shuttle & Bolt", "draper", "carters' lot", "carters lot", "wagon lot", "carriers' lot"],
        // Places of interest live here as gated paragraphs, not entries of their own (designer, 2026-11-29): Pell's Stores, the Shuttle & Bolt, the Carters' Lot.
        unlock: ["codex_alderford", "af_store_seen", "af_draper_seen", "af_lot_seen"],
        body: function (s) {
          var out = [
            "A river town built around an old imperial limestone weir, where the highland road down from Stenmark reaches the head of the Grey and the river drops away toward the gorge. Sawmills crowd the bank above the falls. Below them stand warehouses, curing lofts, and muddy wharves where the barges tie up to load for the downriver run. The brine trade is the town's spine: carts bring salt up the High Grey Road from Valen, and the river catch is split, cured, dried, and packed into firkins for the run downriver.",
            "North of town, the Coldspine runs east and west across the whole of the north as a broken mountain barrier, with few passes fit for wagons or an army and a fort in each. Its southern foothills supply stone, wool and ore. In the east its last low spur comes down toward the Black Sinks, and the only practical freight way east uses the narrow ground between that spur and the marsh, which is why the old gatehouse there matters to every loaded wagon."
          ];
          if (truthy(s.af_store_seen)) {
            out.push("Pell's Stores is a low provision shop between the grain house and the curing sheds, open to the Lower Wharf Market beneath a deep plank awning. Its shelves carry rope, light, tinder, blankets, waxed cloth, soap, basic tools and cloth-wrapped food. [[nessa_pell|Nessa Pell]] prices it by the piece, the length or the weight: the sheds around it deal in cargo lots, and her counter is for what one person can carry away.");
          }
          if (truthy(s.af_draper_seen)) {
            out.push("The Shuttle & Bolt sits on the upper street above the weir, stacked floor to ceiling with river-fulled wool, summer linen, and waxed rain gear. [[tobias_selby|Tobias Selby]] buys bolts straight from Alderford's fulling mills and cuts honest road-clothes for bargemen, carters, and travelers.");
          }
          if (truthy(s.af_lot_seen)) {
            out.push("The Carters' Lot is a trodden lot of rails and lean-tos beside the uphill gate of the Lower Wharf Market, where wagons stand nose to tail loaded with cured fish, sawn boards and grain for the city. Caravans are made up there with a wagon master, a slate and a handful of hired hands. The notice for the work is pinned on the contracts column of the board at the Factor's Hall, and the wagon master pays only those who are in the column when it rolls.");
            out.push("The Port Valen line goes up the steep street and out by the palisade gate, then down the High Grey Road over Greybank Rise, two days to the city's carters' yards. On another day a line goes west instead, over the Crossfield Road with a night at Barleycross, to Timbermouth.");
          }
          return out;
        },
        see: ["valen_reach", "port_valen", "grey_river", "gilded_scales", "imperial_booms", "meridian_empire", "saint_althea", "iron_carrion", "grey_marches", "nessa_pell", "wagon_yard", "whitefold", "redvein"]
      },
      {
        id: "whitefold", category: "places", title: "Whitefold",
        sub: "A limestone and sheep village in the Coldspine foothills",
        tags: ["Alderford", "Valen Reach", "Coldspine", "Trade"], aliases: ["Coldspine foothills", "Limestone Cut", "Fleecefold", "Quarry Yard", "White Ram", "lime kilns", "sheep village"],
        link: ["Whitefold"],
        unlock: "wf_seen",
        body: function (s) {
          var out = [
            "A spread of low stone steadings, fold yards and barns on the hard pale ground at the southern foot of the Coldspine. The common is where the cart road through Limestone Cut meets the narrower foothill road toward Redvein, and where Whitefold trades while the yards are working.",
            "The village's work is divided between the flocks and the quarry: sheep pens and lambing sheds climb the lower slopes, while the western end holds the cutting beds, lime kilns and waiting carts beneath the pale quarry face."
          ];
          if (truthy(s.wf_fold_seen)) {
            out.push("The Fleecefold is Whitefold's shared weighing and baling barn. Its Common Room holds the notice rail and the long table where the Common meets.");
          }
          if (truthy(s.wf_yard_seen)) {
            out.push("The Quarry Yard sorts cut stone under open sheds and loads it from the weigh platform. Its gate leads toward the stepped quarry, not a route through the mountain.");
          }
          if (truthy(s.wf_ram_seen)) {
            out.push("The White Ram is the inn beside the common, with a stove-warmed public room, beds upstairs and a small walled stable yard.");
          }
          if (truthy(s.weight_road_resolved)) {
            var wr = s.weight_road_resolution;
            if (wr === "road_rebuilt") out.push("The wall at the bend of the Cut road was rebuilt in the Coldspine's own cut stone after it collapsed, at the price of the best of the yard's weir order.");
            else if (wr === "pasture_bypass") out.push("After the Cut road wall collapsed, carts were sent over a fenced track across the lower grazing, and the old road stands closed.");
            else if (wr === "fund_stabilized") out.push("The Cut road wall was patched in rough mixed stone, paid for out of the Common's reserve, and is checked every few days.");
            else out.push("When the Cut road wall collapsed the freight road was lost. It stays fenced above the bend, and only walkers and pack animals use the track around the slope.");
            if (s.weight_road_accounting === "full") out.push("The Common wrote the whole chain of the collapse into its book. Every coin taken from its box is now written down, the quarry's loads are held until the road is signed sound, and the yard and the folds each name a person to clear the high track and the road drain.");
            else out.push("The Common recorded the collapse as everyone's fault, in few words.");
          }
          return out;
        },
        see: ["valen_reach", "alderford", "edda_cale", "nerin_bale", "hessa_vail", "perrin_holt"]
      },
      {
        id: "redvein", category: "places", title: "Redvein",
        sub: "A mining village in the Coldspine foothills",
        tags: ["Alderford", "Valen Reach", "Coldspine", "Trade"], aliases: ["Eastcut", "Eastcut Market", "Eastcut Road", "Gather House", "Red Lantern", "iron ore", "mining village"],
        link: ["Redvein"],
        unlock: "rv_seen",
        body: function (s) {
          var out = [
            "A mining village in a fold of the Coldspine's southern foothills, where rough grey stone cottages stand below red spoil heaps and the Eastcut Road bends south toward Alderford. Fresh-cut ore gives the village its sharp iron smell, mixed with cold stone, damp earth and smoke.",
            "The upper side of the village is a working yard before the timbered mine mouths. Ore is sorted there, loaded onto wagons at the scale platform and traded at the market stalls along its edge."
          ];
          if (truthy(s.rv_hall_seen)) {
            out.push("The Gather House faces the open space near the cottages. It is Redvein's place for notices, public business, warmth and the supplies collected when a household needs help.");
          }
          if (truthy(s.rv_lantern_seen)) {
            out.push("The Red Lantern is the roadside inn beside the Gather House, with a stove-warmed public room, upstairs beds and a walled stable yard.");
          }
          if (truthy(s.rv_eastcut_seen)) {
            out.push("The Eastcut Market occupies the mine-gate yard, where ore tables, trestle stalls and the scale platform share the ground. Scales road wardens guard the strongbox and loaded wagons while trade is underway.");
          }
          if (truthy(s.rv_st_mara_exposed)) {
            out.push("A small marker stone beside the Gather House step now records the five miners sealed inside the Old South Tunnel six winters ago, and Alderford sent up a cautious new taskmaster for the Eastcut.");
          } else if (s.rv_st_ending === "blackmail_widows") {
            out.push("Six unmarked silver marks left at the Gather House door saw the five widows of Malkin's old shift through the winter.");
          }
          return out;
        },
        see: ["valen_reach", "alderford", "mara_venn", "ilyra_fen", "overseer_berek"]
      },
      {
        id: "arvid_lindgren", category: "people", title: "Arvid Lindgren",
        sub: "Steward of Black Pike",
        role: "Steward of Black Pike",
        tags: ["Black Pike", "Karr"], aliases: ["Arvid", "Lindgren", "Steward Lindgren", "Steward of Black Pike"],
        link: ["Arvid Lindgren", "Steward Lindgren", "Arvid"],
        unlock: "met_arvid",
        body: function (s) {
          var out = ["Arvid runs [[black_pike|Black Pike]] for the Baron, from an office at the back of the Muster Hall. He's a lean, stooped human man somewhere past fifty, with a short grey beard and two fingers missing from his left hand. He writes down the name of everybody he meets, so he'll get it right the next time."];
          if (truthy(s.bp_mh_asked_names)) out.push("The names on the board in his office are the people from the town who are serving in the Baron's forts. Arvid paints them up himself every autumn. Those who come home in spring scrub their own names off. When somebody dies, he sends word to the family and takes the name off the same day. He has had to do that ninety-four times.");
          if (truthy(s.bp_mh_asked_hand)) out.push("He lost the fingers to frostbite in the winter of 413, when he was a rider at the gate. The town was starving, and the old Steward sent him to Karr's Keep to ask if the storehouse could be opened. The Baron said yes at once, but sixty-one people had died by the time Arvid got home. Offered silver for it, he asked for the Steward to be able to open the storehouse without asking anybody. The Baron agreed, and gave him the post.");
          if (truthy(s.bp_mh_asked_tree)) out.push("His family are farmers in Haverdale. He grew the pear tree in his office from a carter's leftover core, and he drags it from window to window to follow the sun. The pears are terrible. He has promised you one.");
          if (truthy(s.bp_mh_asked_sign)) out.push("He won't sign an Insignia for small jobs. He wants to see you stop something that's killing people, and that his guards couldn't stop themselves.");
          return out;
        },
        see: ["black_pike"]
      },
      {
        id: "nettie_pennycook", category: "people", title: "Nettie Pennycook",
        sub: "Owner of Pennycook's General Store",
        role: "Shopkeeper, Pennycook's General Store (Black Pike)",
        tags: ["Black Pike", "Trade"], aliases: ["Nettie", "Pennycook", "Pennycook's General Store", "general store"],
        link: ["Nettie Pennycook", "Nettie"],
        unlock: "met_nettie",
        body: function (s) {
          var out = ["Nettie runs Pennycook's General Store on Tanner's Steps in [[black_pike|Black Pike]]. She's a halfling woman past seventy, small and round, with white curls, thick spectacles and a different knitted shawl every day. She has fourteen grandchildren, and she calls all of them by the wrong name to see who's paying attention. She tried it on you too."];
          if (truthy(s.bp_gs_asked_owed)) out.push("She lets people pay her later, and she never writes it down. In 409 a family from the bottom landing was conscripted, and eleven copper of what they owed was in her book. She burned the book that night. She remembers what everybody owes her, and tells anyone who asks that she can't.");
          if (truthy(s.bp_gs_asked_bench)) out.push("She and the woman across the landing have been dragging the same bench back and forth between their doors since 417. The winter her neighbor was sick in bed, Nettie moved it both ways herself, as loudly as she could. Don't ever tell the neighbor that.");
          if (truthy(s.bp_gs_asked_shawl)) out.push("Her husband learned to knit the winter he broke his leg, and made her a shawl every winter after that, thirty-one in all. He died in 421. She wears them in turn, and the first one is nearly all holes. If she's shivering, that's the one she's got on.");
          return out;
        },
        see: ["black_pike"]
      },
      {
        id: "gudrun", category: "people", title: "Gudrun",
        sub: "Winter-wife of Black Pike",
        role: "Healer, the Healer's House (Black Pike)",
        tags: ["Black Pike", "Healer"], aliases: ["Gudrun", "the Healer's House", "winter-wife", "healer"],
        link: ["Gudrun"],
        unlock: "met_gudrun",
        body: function (s) {
          var out = ["Gudrun is a winter-wife, one of [[stenmark_gods|Yrsa]]'s healers, and she sees people in her own kitchen at the bottom of Tanner's Steps in [[black_pike|Black Pike]]. She's a very large woman in her sixties with a broken nose and a long white braid, and she has the gentlest hands in town. She treats wounds for five copper, once a day, and sells a few remedies off her shelf. She never tells anybody that they'll get better."];
          if (truthy(s.bp_hh_asked_nose)) out.push("She used to fight for money in a ring at the tannery yards. She was hurt so often that the old winter-wife taught her to patch herself up. Then one night she had to set a boy's broken arm, because the old woman's hands were shaking too much, and she never went back to the ring.");
          if (truthy(s.bp_hh_asked_promise)) out.push("About twenty years ago she told a woman that her little girl would be fine in the morning, and sent her home to sleep. The girl died before it got light. Gudrun hasn't promised anybody anything since.");
          if (truthy(s.bp_hh_asked_letter)) out.push("A man in [[wetherfell|Wetherfell]] writes to her every month, about his sheep. She nursed his wife until she died. In his last letter he told her that he's mended the roof and put a second chair by the fire.");
          if (truthy(s.wt_an_asked_answer)) {
            if (s.bp_hh_letter_advice === "here") out.push("She asked him to bring the chair down to her, and he did. [[anders_rask|Anders Rask]] stays with her for a few days every month, and she gives him things to hold.");
            else if (s.bp_hh_letter_advice === "go") out.push("She went up to Wetherfell for a night, ate the supper that [[anders_rask|Anders Rask]] had cooked for her, and fell asleep in the chair. She's going again.");
            else out.push("She wrote [[anders_rask|Anders Rask]] two pages about the sheep's foot. At the bottom she told him that she's still thinking about the chair, and not to give it to anybody else.");
          }
          return out;
        },
        see: ["black_pike", "stenmark_gods"]
      },
      {
        id: "marit_holmgren", category: "people", title: "Marit Holmgren",
        sub: "Innkeeper of the Bread Cart Inn",
        role: "Innkeeper, the Bread Cart Inn (Black Pike)",
        tags: ["Black Pike", "Lodging"], aliases: ["Marit", "Holmgren", "The Bread Cart Inn", "Bread Cart Inn"],
        link: ["Marit Holmgren", "Marit"],
        unlock: "met_marit",
        body: function (s) {
          var out = ["Marit runs the Bread Cart Inn in [[black_pike|Black Pike]]. She's a tall human woman in her twenties, with fair hair cropped short and a chipped front tooth. She broke it biting a coin to see if it was real silver, and it was. She asks everybody who comes in about the road, and her uncle sits by the fire and tells her who it is by their footsteps."];
          if (truthy(s.bp_in_asked_road)) out.push("She drove a grain cart between Stonewatch and Brandreth from the age of seventeen. Five years ago her uncle's eyes got bad, and she came home to help him for a week and stayed.");
          if (truthy(s.bp_in_asked_fiddle)) out.push("She's teaching herself to play a fiddle that a guest left to pay his bill. She only plays when the inn is full, so that nobody will leave. She has one song nearly right, and wants to know if you can tell which one it is.");
          return out;
        },
        see: ["black_pike"]
      },
      {
        id: "sten_nygaard", category: "people", title: "Sten Nygaard",
        sub: "Innkeeper of the Spare Bed Inn",
        role: "Innkeeper, the Spare Bed Inn (Wetherfell)",
        tags: ["Wetherfell", "Lodging"], aliases: ["Sten", "Nygaard", "Ebba", "Signe", "The Spare Bed Inn", "Spare Bed Inn"],
        link: ["Sten Nygaard", "Sten"],
        unlock: "met_sten",
        body: function (s) {
          var out = ["Sten runs the Spare Bed Inn in [[wetherfell|Wetherfell]]. He's an enormous human man in his thirties with a fair beard, he's a very good cook, and talking to strangers turns him bright red. His little daughter Ebba does the talking for him. She tells people a lot of things he'd rather she didn't."];
          if (truthy(s.wt_in_asked_doors)) out.push("The inn used to be three houses. Nobody in the village ever turned a drover away, and it got so crowded that Sten's father had to sleep with the sheep. So the village joined three empty huts together and asked him to look after it. The broth is free because everybody puts something in the pot. One man always brings turnips, and Sten cuts them up very small.");
          if (truthy(s.wt_in_asked_fort)) out.push("His wife Signe is a Red Warden. She enlisted, and she lives at her fort. Sten met her at Harrock, when it was his turn to serve there and they'd made him the cook. She came back every night for more dumplings, so that she could talk to him. In the end she had to ask him to marry her. He said yes on the first try.");
          if (truthy(s.wt_in_asked_stuck)) out.push("He's got stuck on words since he was small, and people always finish them for him. It doesn't happen with Signe or with Ebba. He worries that Ebba ought to be outside playing with the other children." + (truthy(s.wt_in_sten_hello) ? " You told him to say the next hello himself. It took him a while, and he said it." : ""));
          return out;
        },
        see: ["wetherfell"]
      },
      {
        id: "dilly_hayward", category: "people", title: "Dilly Hayward",
        sub: "Overseer of Wetherfell",
        role: "Overseer of Wetherfell",
        tags: ["Wetherfell", "Karr"], aliases: ["Dilly", "Hayward", "Overseer Hayward", "Overseer of Wetherfell"],
        link: ["Dilly Hayward", "Overseer Hayward", "Dilly"],
        unlock: "met_dilly",
        body: function (s) {
          var out = ["Dilly runs [[wetherfell|Wetherfell]] for the Baron, and looks after her own sheep as well. She's a halfling woman in her forties with a brown, lined face, a pencil behind one ear and wet boots. She's in the Overseer's Hall in the morning, and she's the only person on the hill who asks questions."];
          if (truthy(s.wt_oh_asked_job)) out.push("After a spring blizzard killed eleven people and two sheep out of every three, somebody had to ask the Baron to lend the village money for a new flock. Nobody at the meeting said a word for an hour, so Dilly said she'd go. She got the money. Then she got the job of making sure it's paid back.");
          if (truthy(s.wt_oh_asked_cups)) out.push("Nobody here will ever tell her that anything is wrong. She visits every house once a month and looks at the cups. If they've got the good ones out for her, they're hiding something. If she can't see what it is, she asks for more tea until they give in.");
          if (truthy(s.wt_oh_asked_singing)) out.push("She sings to her sheep at the top of the hill, where she thinks nobody can hear her. Everybody can, and they come out of their houses to listen." + (truthy(s.wt_oh_told_singing) ? " You told her so, and now she wants to know which songs they like." : " You didn't tell her."));
          return out;
        },
        see: ["wetherfell"]
      },
      {
        id: "anders_rask", category: "people", title: "Anders Rask",
        sub: "Shepherd in Wetherfell",
        role: "Shepherd, Wetherfell",
        tags: ["Wetherfell"], aliases: ["Anders", "Rask", "Inge"],
        link: ["Anders Rask", "Anders"],
        unlock: "met_anders",
        body: function (s) {
          var out = ["Anders is the man who writes to [[gudrun|Gudrun]] about his sheep. He's a tall, thin human man close to seventy, with white hair and big, slow hands, and he lives in the last house on the hill in [[wetherfell|Wetherfell]]. He's got thirty-one sheep, and he doesn't talk when he's got nothing to say."];
          if (truthy(s.wt_an_asked_writing)) out.push("His wife Inge was the village's winter-wife. When she was dying she taught him to read and write, so that he could write down everything she knew for the girl who'd be doing it after her. It took them the whole winter. The first word he learned was \"vinegar\", and there's a page in the book about him.");
          if (truthy(s.wt_an_asked_ewe)) out.push("The sheep he named after Gudrun is a very big ewe with a torn ear. One winter she stood in front of a lame one every day until it had finished eating. She butts strangers.");
          return out;
        },
        see: ["wetherfell", "gudrun"]
      },
      {
        id: "ragna_aune", category: "people", title: "Ragna Aune",
        sub: "Innkeeper of the False Alarm Inn",
        role: "Innkeeper, the False Alarm Inn (Hawkrigg)",
        tags: ["Hawkrigg", "Lodging"], aliases: ["Ragna", "Aune", "Torsten", "The False Alarm Inn", "False Alarm Inn"],
        link: ["Ragna Aune", "Ragna"],
        unlock: "met_ragna",
        body: function (s) {
          var out = ["Ragna runs the False Alarm Inn in [[hawkrigg|Hawkrigg]]. She's a short, wide human woman in her fifties with a round red face, and she pins up her grey hair with a wooden spoon. She's deaf in her left ear, so stay on her right. She asks a question and answers it herself."];
          if (truthy(s.hg_in_asked_name)) out.push("The inn is named after her great-grandfather, a few greats back. The Empire paid him to watch the beacon, and he set it off by burning a mattress full of fleas next to it. Two hundred soldiers marched all night to get there. They wanted breakfast, and her family has been feeding people ever since.");
          if (truthy(s.hg_in_asked_lips)) out.push("A fever took the hearing in her left ear when she was seven, and she learned to read lips. She can follow a conversation from across the room. That's how she found out that her mother was dying, when her family thought she couldn't hear them.");
          if (truthy(s.hg_in_asked_bowls)) out.push("She's been engaged to Torsten, two doors down, for most of her life. They have supper together every night, and neither of them will give up their own house." + (s.hg_in_wed === "there" ? " You told her to move in with him." : s.hg_in_wed === "here" ? " You told her to move him in with her." : s.hg_in_wed === "same" ? " You told her not to change a thing." : ""));
          if (truthy(s.hg_names_done)) out.push("She told [[kaspar_wendel|the Overseer]] that her name was Berta. After you told her it had gone on long enough, she gave him the right one, in front of everybody.");
          else if (truthy(s.hg_in_asked_berta)) out.push("She told [[kaspar_wendel|the Overseer]] that her name is Berta. Most of the village has given him a wrong name. It's because of the note he wrote about Halvard Strand. Her sister's boy was one of the people taken for the forts that autumn. He came home, and a lot of them didn't.");
          return out;
        },
        see: ["hawkrigg"]
      },
      {
        id: "kaspar_wendel", category: "people", title: "Kaspar Wendel",
        sub: "Overseer of Hawkrigg",
        role: "Overseer of Hawkrigg",
        tags: ["Hawkrigg", "Karr"], aliases: ["Kaspar", "Wendel", "Overseer Wendel", "Overseer of Hawkrigg", "Halvard Strand"],
        link: ["Kaspar Wendel", "Overseer Wendel", "Kaspar"],
        unlock: "met_kaspar",
        body: function (s) {
          var out = ["Kaspar runs [[hawkrigg|Hawkrigg]] for the Baron. He's a thin human man in his thirties with a long serious face and a dark coat that's always been brushed. He's in the Overseer's Hall from morning to afternoon, and he has his supper at the inn. He's very polite, and he'll offer you a chair more than once."];
          if (truthy(s.hg_oh_asked_quiet)) out.push("He used to check the village lists in Brandreth. He saw that Hawkrigg's number never changed, took it for a copying mistake, and wrote a note about it. The last Overseer, Halvard Strand, had been leaving names off the list so that fewer people had to serve at the forts. Halvard was painted red, the village had to make up six years at once, and Kaspar was given his job. He told everybody himself, on his first night. Nobody has heard from Halvard.");
          if (truthy(s.hg_oh_asked_wall)) out.push("He's been afraid of heights since his brother left him up on a roof. He asked for a flat village, and they gave him one on the edge of a quarry. He gets to the inn by keeping one hand on the wall and counting the doors.");
          if (truthy(s.hg_names_done)) out.push("The village gave him wrong names for a long time. Now [[ragna_aune|Ragna]] and Olle have told him their real ones, and people have started to sit down in his hall." + (truthy(s.hg_told_kaspar) ? " He'd known all of them since before he came. You haven't told anybody." : " He'd known all of them the whole time. They were on the back of his list."));
          else if (truthy(s.hg_told_kaspar)) out.push("Most of the village has given him a wrong name, and he knows it. He's got all the right ones on the back of his list. He's waiting for them to tell him themselves, and he asked you not to say anything.");
          else if (truthy(s.hg_oh_asked_list)) out.push("He's trying to learn the name of everybody in the village, and he practices his list every night. According to the list, the innkeeper is called Berta.");
          return out;
        },
        see: ["hawkrigg"]
      },
      {
        id: "hjalmar_toft", category: "people", title: "Hjalmar Toft",
        sub: "Innkeeper of the Latecomer Inn",
        role: "Innkeeper, the Latecomer Inn (Thursby)",
        tags: ["Thursby", "Lodging"], aliases: ["Hjalmar", "Toft", "Lieutenant", "The Latecomer Inn", "Latecomer Inn"],
        link: ["Hjalmar Toft", "Hjalmar"],
        unlock: "met_hjalmar",
        body: function (s) {
          var out = ["Hjalmar runs the Latecomer Inn in [[thursby|Thursby]]. He's a tall, stooped human man in his fifties with a long jaw and big ears, and he tells people what he thinks of them. He's got an old grey dog called Lieutenant."];
          if (truthy(s.ts_in_asked_inn)) out.push("The inn is named after anybody who turns up after dark. The village lets them in first, and somebody sits up with them until they know who they are. His grandmother was the one who started to feed them.");
          if (truthy(s.ts_in_asked_cook)) out.push("He learned to cook in a lord's house near Brandreth. A maid was about to be thrown out for stealing the silver, and he told the lord, at dinner and in front of twenty guests, that it was his own son. The maid stayed. Hjalmar didn't.");
          if (truthy(s.ts_oath_done)) out.push("He once swore on the Oath Stone that he'd never say another word to his sister, [[borghild_toft|Borghild]], and he talked to the dog instead. She's let him off it. The first thing he said to her was that she looked terrible.");
          else if (truthy(s.ts_in_asked_dog)) out.push("He swore on the Oath Stone that he'd never say another word to his sister, [[borghild_toft|Borghild]], if she joined the Red Wardens. She joined the next morning. He was sorry in about a week, but she's the only one who can let him off it, and he won't have her pushed into it. So he talks to the dog, and she answers." + (s.ts_siblings === "notes" ? " You pointed out that he never swore not to write to her." : s.ts_siblings === "talk" ? " You've told her that he wants to be let off." : ""));
          else if (truthy(s.ts_in_heard_dog)) out.push("In the morning he calls the dog to breakfast, and " + (truthy(s.met_borghild) ? "[[borghild_toft|Borghild]]" : "a half-orc woman with grey hair") + " sits down and eats it.");
          return out;
        },
        see: ["thursby"]
      },
      {
        id: "borghild_toft", category: "people", title: "Borghild Toft",
        sub: "Overseer of Thursby",
        role: "Overseer of Thursby",
        tags: ["Thursby", "Karr"], aliases: ["Borghild", "Toft", "Overseer Toft", "Overseer of Thursby"],
        link: ["Borghild Toft", "Overseer Toft", "Borghild"],
        unlock: "met_borghild",
        body: function (s) {
          var out = ["Borghild runs [[thursby|Thursby]] for the Baron. She's a broad half-orc woman in her late fifties with cropped grey hair, a stiff left knee and a chip out of one tusk, and she talks so quietly that you have to go right up to her. She's in the Overseer's Hall from midday to dusk." + (truthy(s.met_hjalmar) ? " [[hjalmar_toft|Hjalmar]] is her brother. They had the same mother." : "")];
          if (truthy(s.ts_oh_asked_turns)) out.push("She was a Red Warden at Fenward the night something came out of the [[vermilion_weald|Vermilion Weald]] and took twenty houses. She could see the fire from the fort, and she wasn't allowed to go. The last Overseer died that night, and the Baron gave her the job.");
          if (truthy(s.ts_oh_asked_house)) out.push("She slept in a room with thirty other people for most of her life, and she can't get used to a quiet house. She's bought one thing for it, a blue jug, and she hasn't decided what to put in it.");
          if (truthy(s.ts_oath_done)) out.push("Her brother swore he'd never speak to her if she joined the Red Wardens. She took him out to the Oath Stone and let him off it, with the whole village watching.");
          else if (truthy(s.ts_oh_asked_brother)) out.push("Her brother swore he'd never speak to her if she joined the Red Wardens. She could let him off it, but she's afraid that he still wouldn't talk to her, and that he'd stop talking to the dog as well." + (s.ts_siblings === "talk" ? " You've told her that he's been sorry since the first week. She asked you to come and have breakfast at the inn." : s.ts_siblings === "notes" ? " He writes to her now, and she reads the best bits out loud." : ""));
          return out;
        },
        see: ["thursby"]
      },
      {
        id: "thyra", category: "people", title: "Thyra",
        sub: "Innkeeper of the White Bear",
        role: "Innkeeper, the White Bear (Keldrow)",
        tags: ["Keldrow", "Lodging"], aliases: ["Thyra", "The White Bear", "White Bear"],
        link: ["Thyra"],
        unlock: "met_thyra",
        body: function (s) {
          var out = ["Thyra runs the White Bear in [[keldrow|Keldrow]]. She's a thin, freckled human woman of about thirty with long brown hair tied up in a scarf, and she wants to know where everybody has come from."];
          if (truthy(s.kd_in_asked_bear)) out.push("Her grandfather painted the bear on the door. It's [[stenmark_gods|Yrsa]], the Winter Mother, and people touch its nose on their way out in the snow, so that she'll see them home.");
          if (truthy(s.kd_in_asked_box)) out.push("A drover once left a letter under his pillow, asking a woman in [[hawkrigg|Hawkrigg]] to marry him. He'd written at the end that he was never going to send it, so Thyra sent it for him. They got married, and his wife still doesn't know.");
          if (truthy(s.kd_in_asked_world)) out.push("She was born upstairs at the inn, and the farthest she's ever been is [[wetherfell|Wetherfell]], for a wedding. She collects what other people have seen." + (truthy(s.kd_in_flirted) ? " You offered to take her to see it for herself." : ""));
          return out;
        },
        see: ["keldrow"]
      },
      {
        id: "ivar_dahl", category: "people", title: "Ivar Dahl",
        sub: "Overseer of Keldrow",
        role: "Overseer of Keldrow",
        tags: ["Keldrow", "Karr"], aliases: ["Ivar", "Dahl", "Overseer Dahl", "Overseer of Keldrow"],
        link: ["Ivar Dahl", "Overseer Dahl", "Ivar"],
        unlock: "met_ivar",
        body: function (s) {
          var out = ["Ivar runs [[keldrow|Keldrow]] and its salt for the Baron. He's a heavy human man of about fifty with a shaved head, small white burn scars up his arms, and an iron key on a chain around his neck. If you talk to him while he's counting, he has to start again. He's at the salt house in the morning, and in the Overseer's Hall from midday to dusk."];
          if (truthy(s.kd_oh_asked_salt)) out.push("The forts get their salt first, because the soldiers live on salted meat all winter, and the Baron sells the rest. Fresh water is leaking into the spring and there's less salt in it every year, but the village still owes eighty sacks a month. He had to write down the names of the families who couldn't keep up, and they were sent to the mine at Stainbeck. He asks the Baron every autumn to come and taste the water.");
          if (truthy(s.kd_oh_asked_key)) out.push("He lost the key once, the night before a salt wagon came. The whole village got into the spring to look for it, and it was in his other coat.");
          if (truthy(s.kd_oh_asked_lunch)) out.push("He stood over the pans for so many years that he can't smell or taste anything. He's never told his wife, who's proud of her cooking. You told him what to say about the pie.");
          return out;
        },
        see: ["keldrow"]
      },
      {
        id: "brokk_rustad", category: "people", title: "Brokk Rustad",
        sub: "Innkeeper of the Red Boot",
        role: "Innkeeper, the Red Boot Inn (Stainbeck)",
        tags: ["Stainbeck", "Lodging"], aliases: ["Brokk", "Rustad", "The Red Boot Inn", "Red Boot"],
        link: ["Brokk Rustad", "Brokk"],
        unlock: "met_brokk",
        body: function (s) {
          var out = ["Brokk runs the Red Boot Inn in [[stainbeck|Stainbeck]]. He's a short, square dwarf with a bald head and a neat black beard. He's very polite, and nobody gets past him with their boots on."];
          if (truthy(s.sn_in_asked_socks)) out.push("He knits grey socks for his guests, and for anybody in the village who's got holes in theirs. He gave the first pair he made to his father, who wore one of them as a hat.");
          if (truthy(s.sn_in_asked_turid)) out.push("[[turid|Turid]] is his wife. She's human, and they both looked about twenty-five when they got married. He expects to live for another hundred years, and he tries not to count them.");
          if (truthy(s.sn_in_asked_pair)) out.push("Somebody left a pair of boots behind in his first winter at the inn, during a blizzard, and never came back for them. Brokk still greases them every autumn." + (s.sn_in_pair === "carried" ? " You told him that a friend must have carried the man home." : s.sn_in_pair === "running" ? " You told him that the man was running away from somebody." : s.sn_in_pair === "stayed" ? " You told him that the man might never have left." : ""));
          return out;
        },
        see: ["stainbeck"]
      },
      {
        id: "turid", category: "people", title: "Turid",
        sub: "Runs the dice at the Red Boot",
        role: "Dice player (Stainbeck)",
        tags: ["Stainbeck"], aliases: ["Turid", "dice"],
        link: ["Turid"],
        unlock: "met_turid",
        body: function (s) {
          var out = ["Turid is at the Red Boot Inn in [[stainbeck|Stainbeck]]. She's a small, white-haired human woman, well over seventy. She sleeps beside the fire all day, and after dark she takes the soldiers' money at dice."];
          if (truthy(s.sn_in_asked_turid)) out.push("She's married to [[brokk_rustad|Brokk]], the innkeeper. She's worried that he'll be lonely one day, and she's started picking out widows for him.");
          return out;
        },
        see: ["stainbeck", "brokk_rustad"]
      },
      {
        id: "halla_vik", category: "people", title: "Halla Vik",
        sub: "Overseer of Stainbeck",
        role: "Overseer of Stainbeck",
        tags: ["Stainbeck", "Karr"], aliases: ["Halla", "Vik", "Overseer Vik", "Overseer of Stainbeck"],
        link: ["Halla Vik", "Overseer Vik", "Halla"],
        unlock: "met_halla",
        body: function (s) {
          var out = ["Halla runs [[stainbeck|Stainbeck]] for the Baron. She's a tall human woman of about forty-five with a crooked nose, short fair hair, one brown eye and one bright blue one, and she's very loud. She's in the Overseer's Hall until the afternoon, and then she's up at the mine until dark."];
          if (truthy(s.sn_oh_asked_wall)) out.push("She asked the Baron for a wall around the village, and he built one around the mine and the wagon yard. The village is building the rest of it out of waste stone. Gault's men came over the hills for the ore one night, before she was the Overseer, and nine people were killed.");
          if (truthy(s.sn_oh_asked_eye)) out.push("The blue eye is glass. She lost the real one in the mine when she was nineteen. She ordered a brown one from Port Valen and they sent her the wrong color, and she kept it because nobody else in her family has anything like it.");
          if (truthy(s.sn_oh_asked_early)) out.push("There are eleven people in her house, and they all talk at the same time. She comes to the hall before any of them are awake, so that she can sit by herself for an hour.");
          return out;
        },
        see: ["stainbeck"]
      },
      {
        id: "oddny", category: "people", title: "Oddny",
        sub: "Breaks ore in Stainbeck",
        role: "Ore breaker (Stainbeck)",
        tags: ["Stainbeck"], aliases: ["Oddny", "Sigrid"],
        link: ["Oddny"],
        unlock: "met_oddny",
        body: function (s) {
          var out = ["Oddny breaks ore with a hammer at the long bench in the wagon yard in [[stainbeck|Stainbeck]]. She's a tall, broad-shouldered human woman in her late thirties with thick pale eyebrows, and she works with her baby, Sigrid, tied to her back."];
          if (truthy(s.sn_od_asked_jar)) out.push("She's " + (truthy(s.met_bjarne) ? "[[bjarne_foss|Bjarne Foss]]'s daughter. He keeps bees in [[keldrow|Keldrow]]" : "the daughter of Bjarne Foss, who keeps bees in Keldrow") + ". She can't write and he can't read, so when he sends her honey, she sends the jar back with something small in it. Her family got behind with what they owed, and the Baron sent them here to work it off.");
          if (truthy(s.sn_od_asked_hair)) out.push("The baby's hair looks orange, but it's really yellow. The water in Stainbeck does that to everybody who washes in it.");
          if (truthy(s.sn_od_asked_boys)) out.push("She has two boys as well, who are six and eight. They live behind a green door, in the last row of houses, outside the wall." + (truthy(s.sn_bj_told) && s.sn_od_message === "house" ? "" : " Her father doesn't know that."));
          if (truthy(s.sn_od_asked_message)) out.push(s.sn_od_message === "house" ? (truthy(s.sn_bj_told) ? "You told her father about the baby and about the wall." : "She asked you to tell her father about the baby, and about the wall.") : (truthy(s.sn_bj_told) ? "You told her father about the baby." : "She asked you to tell her father about the baby, and nothing about the wall."));
          return out;
        },
        see: ["stainbeck"]
      },
      {
        id: "bjarne_foss", category: "people", title: "Bjarne Foss",
        sub: "Beekeeper in Keldrow",
        role: "Beekeeper (Keldrow)",
        tags: ["Keldrow", "Trade"], aliases: ["Bjarne", "Foss", "honey", "bees"],
        link: ["Bjarne Foss", "Bjarne"],
        unlock: "met_bjarne",
        body: function (s) {
          var out = ["Bjarne sells honey from the second window at Keldrow Market, in [[keldrow|Keldrow]]. He's a very big, very old human man, bald, with thick white eyebrows and three plain rings on one finger. He whispers, even when there isn't a bee anywhere near him."];
          if (truthy(s.kd_bj_asked_bees)) out.push("He goes up to the hives every evening and tells the bees the news, so that they won't be offended and fly away." + (truthy(s.kd_bj_heard_bees) ? " He's told them about you, and he's told you what they said." : " He's going to tell them about you."));
          if (truthy(s.kd_bj_asked_daughter)) out.push("His daughter's family fell behind with what they owed, and the Baron sent them to the mine at Stainbeck. None of them can write. He sends her a jar of honey with the salt wagon every month, and she sends the jar back with something in it.");
          if (truthy(s.sn_bj_told)) out.push("You told him that the new baby is a girl, that [[oddny|Oddny]] named her after his wife, and that her hair isn't red." + (s.sn_od_message === "house" ? " You also told him that Oddny's house is outside the wall." : ""));
          if (truthy(s.kd_bj_asked_rings)) out.push("He's had three weddings and two wives. The first one, Sigrid, was also the last. She's buried behind the hives, and he tells her the news as well.");
          return out;
        },
        see: ["keldrow"]
      },
      {
        id: "nessa_pell", category: "people", title: "Nessa Pell",
        sub: "Provisioner at Pell's Stores",
        role: "General-goods merchant, the Lower Wharf Market",
        link: ["Nessa Pell", "Nessa", "Pell"],
        tags: ["Alderford", "Trade"], aliases: ["provisioner", "storekeeper", "general goods"],
        unlock: "af_store_seen",
        body: [
          "A compact, square-shouldered human woman in her late forties with a blunt steel-streaked dark braid hanging over one shoulder, a heavy square jaw, and watchful dark brown eyes behind small round wire spectacles. Wearing a durable dark canvas merchant's apron over a sturdy homespun gown, she measures rope against a notched wooden yard-stick and runs Pell's Stores from the Lower Wharf Market.",
          "Nessa deals in the ordinary things travelers, caravan hands, and barge crews tend to need too late: food for the road, light, rope, weatherproofing, bedding, and practical tools."
        ],
        see: ["alderford"]
      },
      {
        id: "tobias_selby", category: "people", title: "Tobias Selby",
        sub: "Draper of The Shuttle & Bolt",
        role: "Wool-draper & clothier, Alderford upper street",
        link: ["Tobias Selby", "Tobias"],
        tags: ["Alderford", "Trade"], aliases: ["Selby", "Shuttle & Bolt", "draper", "clothier"],
        unlock: "met_tobias",
        body: function (s) {
          var out = [
            "A short, square-shouldered halfling draper in his late fifties running The Shuttle & Bolt on [[alderford|Alderford]]'s upper street, with neat iron-grey curls, shrewd hazel eyes, a chalk-dusted wool waistcoat, and brass tailor's shears hung on a leather lanyard at his hip."
          ];
          if (truthy(s.af_dr_asked_cloth)) {
            out.push("He buys bolts straight from three Alderford mill families who wash and full Whitefold and Redvein fleece in the weir water, cutting river-fulled wool cloaks, coats, and summer linen for travelers.");
          }
          if (truthy(s.af_dr_asked_self)) {
            out.push("He spent twenty years working upriver fulling troughs and dye-vats before his knees gave out on the wet ladders, plus one brief year as a journeyman cutter in Port Valen's Patrician Quarter.");
          }
          if (truthy(s.af_dr_asked_valen)) {
            out.push("He left the Patrician Quarter because he could not stand basting silk linings for magistrates who never walked a wet mile, preferring bargemen and carters who tell him plainly whether a seam held in a gale.");
          }
          return out;
        },
        see: ["alderford", "nessa_pell"]
      },
      {
        id: "grey_river", category: "places", title: "The Grey River",
        link: ["Grey River"],
        sub: "Alderford to Port Valen by water",
        tags: ["Grey River", "Valen Reach"], aliases: ["Grey River", "river gorge", "downriver", "waterway", "downriver run"],
        body: [
          "A wide navigable river running between limestone bluffs from Alderford to Port Valen. Above the weir there is road but no barge water. The current carries loaded boats south; crews work far harder to bring them back. Cold spray, river damp and old imperial works make the gorge a waterman's road."
        ],
        see: ["valen_reach", "alderford", "port_valen", "imperial_booms", "grey_marches", "alyndra"]
      },
      {
        id: "first_people", category: "factions", title: "The First People",
        sub: "The oldest human culture", tags: ["Clans", "First People"], aliases: ["First People", "Aruaca", "The Aruaca", "Grey Marshes"],
        body: function (s) {
          var out = [
            "The clans of the First People belong to the oldest known human culture in the world. In the Grey Marshes their history reaches back thousands of years before the first foreign settlers.",
            "<b>The Aruaca.</b> Many smaller tribes across the Grey Marshes make up the Aruaca clan. Their ancestors held the marshes for thousands of years before settlers came, and they regard the settlers and their descendants as usurpers. A toll exacted at an ancestral crossing is a particular grievance.",
            "Aruaca war parties descend from the mountains to raid forts and villages, and occasionally test the defenses of a town."
          ];
          if (truthy(s.codex_black_sinks)) {
            out.push("Among the tribes that took the Black Sinks Gatehouse, a shaman speaks the names of the dead at the place they fell, so their kin can find them.");
          }
          return out;
        },
        see: ["black_sinks", "grey_marches"]
      },
      {
        id: "black_sinks", category: "places", title: "The Black Sinks Causeway",
        link: ["Black Sinks", "imperial dike-road"],
        sub: "An imperial road gone to rot",
        tags: ["Grey River", "Empire"], aliases: ["Black Sinks", "causeway", "gatehouse", "toll road", "dike-road", "dike road", "imperial causeway"],
        body: function (s) {
          var out = [
            "An old imperial dike-road across the Sinks. Its raised center is the only ground that still carries wheels between the bog and the range, with a squat gatehouse at the eastern end."
          ];
          if (truthy(s.codex_marsh_squatters)) {
            out.push("After the Carrion's assault, the Gilded Scales took the gatehouse back into their own hands. Their militia hold it now and check cargo, toll papers and wagons at the toll-house, and the surviving Aruaca withdrew into the reeds.");
          } else if (truthy(s.codex_black_sinks)) {
            out.push("This autumn the gatehouse is held by an Aruaca war party that came down from the mountains to reclaim the crossing. The Gilded Scales hold the debt-paper on the road, and the Council has put its reopening under Valen's war charter.");
          }
          return out;
        },
        see: ["first_people", "gilded_scales", "valen_reach", "meridian_empire", "iron_carrion", "grey_river", "alderford", "grey_marches", "great_sedge", "stenmark"]
      },
      {
        id: "broken_crags", category: "places", title: "The Ironcrags",
        link: ["Ironcrags"],
        sub: "The mountains north of Stenmark",
        tags: ["Karr", "Highlands"], aliases: ["Crags", "the Crags", "Crag dwarves", "mountains", "mines"],
        body: function (s) {
          var out = [
            "The range of steep granite mountains along the northern edge of [[stenmark|Stenmark]]. Most of the barony's iron comes out of them, and dwarven smiths have worked furnaces there for generations."
          ];
          out.push("The ravines are narrow, the tracks break wagon axles, and heavy morning fog makes it good ground for an ambush. Karr's guards watch the roads and passes.");
          return out;
        },
        see: ["baron_karr", "stenmark", "iron_bailiffs", "torvald"]
      },
      {
        id: "black_pike", category: "places", title: "Black Pike",
        link: ["Black Pike", "Tanner's Steps", "Bread Cart Inn"],
        sub: "Stenmark's southern gate town",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Black Pike", "Tanner's Steps", "Bread Cart Inn", "Black Pike Muster Hall", "Black Pike Market", "storehouse", "tanneries"],
        unlock: function (s) { return truthy(s.bp_seen); },
        body: function (s) {
          var out = [
            "The town at the southern end of [[stenmark|Stenmark]], seven miles north of Stonewatch, squeezed in between a black peak and a ravine. The only way past it is through its gate, where the guards search every cart. The Bread Cart Inn and Black Pike Muster Hall are both on the main street.",
            "The big storehouse inside the gate holds grain for the forts. In the winter of 413 snow closed the road for nine weeks and it stayed locked, because nobody would open it without the Baron's word. Sixty-one people starved. Every house in town still leaves a loaf on the storehouse steps on the first night of heavy snow."
          ];
          if (truthy(s.met_marit)) out.push("[[marit_holmgren|Marit Holmgren]] runs the Bread Cart Inn, the building with the timber porch just past the storehouse. It has mutton stew, black ale, rooms upstairs and a stable yard at the back, and it never closes.");
          if (truthy(s.bp_in_asked_name)) out.push("The inn is named after the cartload of bread that bought the town's gate. In 398 the imperial soldiers guarding it hadn't been paid for months, and they opened it to House Karr's men in exchange for the bread.");
          if (truthy(s.bp_market_seen)) out.push("Black Pike Market is a row of carts at the foot of the storehouse steps, and the traders sell straight off the back of them. It's open from morning to dusk, every day, except in dangerous weather. The town makes a little leather of its own, and the tanneries buy hides.");
          if (truthy(s.bp_hall_seen)) out.push("Black Pike Muster Hall is the town hall, where the cart road bends. People go there to pay their dues, get cart passes stamped and settle arguments over houses and fields. A Contractor's Insignia can be bought there or registered with House Karr. The notice board is by the door, and the Steward's office is at the back. It's open from morning to dusk, every day." + (truthy(s.met_arvid) ? " [[arvid_lindgren|Arvid Lindgren]] is the Steward." : ""));
          if (truthy(s.bp_mh_asked_hand)) out.push("Since the winter of 413, the Steward has been allowed to open the storehouse in a bad winter without asking the Baron first.");
          if (truthy(s.bp_steps_seen)) out.push("Tanner's Steps are a long stone stair going down from the main street. Pennycook's General Store is on the top landing and the healer is on the bottom one, with houses in between. The bridge past them only goes to the tannery yards.");
          if (truthy(s.met_nettie)) out.push("[[nettie_pennycook|Nettie Pennycook]] runs the general store. It's open from morning to dusk, except in dangerous weather, and she shuts it one day a week to have her family over for dinner.");
          if (truthy(s.met_gudrun)) out.push("[[gudrun|Gudrun]] is the healer. Her door is open from morning to dusk in any weather, unless she's out at a birth.");
          return out;
        }
      },
      {
        id: "wetherfell", category: "places", title: "Wetherfell",
        link: ["Wetherfell"],
        sub: "A sheep village in Stenmark",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Wetherfell", "Spare Bed Inn", "Wetherfell Market", "The Overseer's Hall", "sheepfold", "sheep village", "wool"],
        unlock: function (s) { return truthy(s.wt_seen); },
        body: function (s) {
          var out = [
            "A village of about three hundred humans and halflings in [[stenmark|Stenmark]], six miles from [[black_pike|Black Pike]], right under the Coldspine. It has no street. The houses are scattered over a mile of hillside, and ropes run from door to door. People here are shy, and they never refuse anybody a bowl and a place by the fire."
          ];
          if (truthy(s.met_sten)) out.push("The Spare Bed Inn is the first house up the path, with three front doors. Only the middle one opens. [[sten_nygaard|Sten Nygaard]] runs it. Everybody gets one free bowl of broth a day, and there are dumplings, ale and a room to pay for. It never closes.");
          if (truthy(s.wt_market_seen)) out.push("Wetherfell Market is held inside the round stone sheepfold beside the road, out of the wind. The village sells wool, and a little cheese, butter and fat. It's open from morning to dusk, every day, except in dangerous weather.");
          if (truthy(s.wt_hall_seen)) out.push("The Overseer's Hall is the one slate roof on the hill. The notice board is inside, and the door is never locked." + (truthy(s.met_dilly) ? " [[dilly_hayward|Dilly Hayward]] is the Overseer. She's there in the morning, and all day in dangerous weather. Nobody can buy a Contractor's Insignia here." : ""));
          if (truthy(s.met_anders)) out.push("[[anders_rask|Anders Rask]] lives in the last house before the mountain.");
          return out;
        },
        see: ["stenmark", "black_pike"]
      },
      {
        id: "hawkrigg", category: "places", title: "Hawkrigg",
        link: ["Hawkrigg"],
        sub: "A quarry village in Stenmark",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Hawkrigg", "False Alarm Inn", "Hawkrigg Market", "The Overseer's Hall", "Beacon Tower", "stone yard", "quarry", "limestone"],
        unlock: function (s) { return truthy(s.hg_seen); },
        body: function (s) {
          var out = [
            "A village of about three hundred and fifty people in [[stenmark|Stenmark]], nearly all of them human, on a high ridge seven miles from [[black_pike|Black Pike]]. It's one long row of stone houses with their backs to the wind, and the quarry starts a few steps from the front doors. It cuts limestone for buildings and furnaces all over the barony."
          ];
          if (truthy(s.met_ragna)) out.push("The False Alarm Inn is the last house in the row, under the old tower. [[ragna_aune|Ragna Aune]] runs it. There's pea soup with ham, ale and a room upstairs, and it never closes.");
          if (truthy(s.hg_market_seen)) out.push("Hawkrigg Market is held in the stone yard, on top of the blocks that are waiting for the wagons. The village sells limestone. It's open from morning to dusk, every day, except in dangerous weather.");
          if (truthy(s.hg_hall_seen)) out.push("The Overseer's Hall is halfway along the row. The notice board is inside, and the door is never locked." + (truthy(s.met_kaspar) ? " [[kaspar_wendel|Kaspar Wendel]] is the Overseer. He's there from morning to afternoon. Nobody can buy a Contractor's Insignia here." : ""));
          if (truthy(s.hg_tower_seen)) out.push("The Beacon Tower has lost its top, but the stairs still go most of the way up. On a clear day you can see Black Pike, the fort at Harrock and the edge of the [[vermilion_weald|Vermilion Weald]]. It isn't safe in a storm.");
          return out;
        },
        see: ["stenmark", "black_pike"]
      },
      {
        id: "thursby", category: "places", title: "Thursby",
        link: ["Thursby"],
        sub: "A timber village in Stenmark",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Thursby", "Latecomer Inn", "Thursby Market", "The Overseer's Hall", "Oath Stone", "the Wall", "timber"],
        unlock: function (s) { return truthy(s.ts_seen); },
        body: function (s) {
          var out = [
            "A village of about four hundred people in [[stenmark|Stenmark]], human and half-orc, six miles from [[black_pike|Black Pike]] and close to the [[vermilion_weald|Vermilion Weald]]. The log houses are packed together inside a timber wall with one gate. The gate is shut at dusk, but they'll let you in whatever time it is."
          ];
          if (truthy(s.met_hjalmar)) out.push("The Latecomer Inn is built against the wall, beside the gate. [[hjalmar_toft|Hjalmar Toft]] runs it. There's fried pork and onions, ale, a stable and a room upstairs, and it never closes. After dark there's a dice game.");
          if (truthy(s.ts_market_seen)) out.push("Thursby Market is held on the old paving in the middle of the village. It sells timber, with a little pork, raw hide, furs and charcoal. It's open from morning to dusk, every day, except in dangerous weather.");
          if (truthy(s.ts_hall_seen)) out.push("The Overseer's Hall faces the paving. The notice board is inside, and the door is never locked." + (truthy(s.met_borghild) ? " [[borghild_toft|Borghild Toft]] is the Overseer. She's there from midday to dusk. Nobody can buy a Contractor's Insignia here." : ""));
          if (truthy(s.ts_stone_seen)) out.push("The Oath Stone stands at the far end of the paving. People swear on it, for weddings, debts and land, and they put a left hand in the hollow to do it." + (truthy(s.ts_in_asked_dog) || truthy(s.ts_oh_asked_brother) ? " The only person who can let you off an oath is the one you swore it to." : ""));
          if (truthy(s.ts_wall_seen)) out.push("Everybody over fourteen takes a turn on the wall at night, and they'll let you take one too. It's an hour, and there's a plate for you at the inn afterward.");
          return out;
        },
        see: ["stenmark", "black_pike"]
      },
      {
        id: "stainbeck", category: "places", title: "Stainbeck",
        link: ["Stainbeck"],
        sub: "An iron village in Stenmark",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Stainbeck", "The Red Boot Inn", "Red Boot", "Stainbeck Market", "The Overseer's Hall", "iron ore", "iron mine"],
        unlock: function (s) { return truthy(s.sn_seen); },
        body: function (s) {
          var out = [
            "A village of about six hundred people in [[stenmark|Stenmark]], close to the border with House Gault. The iron mine above it belongs to the Baron, and his soldiers have a barracks beside it. The stream through the middle is rust-brown, and the mud turns everything red."
          ];
          if (truthy(s.met_brokk)) out.push("The Red Boot Inn is beside the stream, and everybody takes their boots off at the door. [[brokk_rustad|Brokk Rustad]] runs it. There's mutton stew, ale, a room upstairs and a stable. It never closes, and in a blizzard a room costs one copper bit." + (truthy(s.met_turid) ? " After dark there's a dice game with [[turid|Turid]]." : ""));
          if (truthy(s.sn_market_seen)) out.push("Stainbeck Market is six stalls along one side of the wagon yard, over the bridge. Five of them sell iron ore. It's open from morning to dusk, every day, except in dangerous weather." + (truthy(s.met_oddny) ? " [[oddny|Oddny]] breaks ore at the bench on the other side of the yard." : ""));
          if (truthy(s.sn_hall_seen)) out.push("The Overseer's Hall is next to the inn, with a heap of stones beside the door. The notice board is inside. It's open from morning to dusk, and locked at night." + (truthy(s.met_halla) ? " [[halla_vik|Halla Vik]] is the Overseer. She's there until the afternoon, and then she goes up to the mine. Nobody can buy a Contractor's Insignia here." : ""));
          return out;
        },
        see: ["stenmark", "keldrow"]
      },
      {
        id: "keldrow", category: "places", title: "Keldrow",
        link: ["Keldrow"],
        sub: "A salt village in Stenmark",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["Keldrow", "The White Bear", "White Bear", "Keldrow Market", "The Overseer's Hall", "The Salt House", "salt"],
        unlock: function (s) { return truthy(s.kd_seen); },
        body: function (s) {
          var out = [
            "A village of about a hundred and fifty people in [[stenmark|Stenmark]], under the mountains, fourteen miles from [[wetherfell|Wetherfell]]. Half of its sixty stone houses are empty. The water in the spring is warm and salty. When it isn't storming, a soldier looks through your pack on the way out, in case you've got any salt without a stamp."
          ];
          if (truthy(s.met_thyra)) out.push("The White Bear is beside the spring, with a white bear painted on the door. [[thyra|Thyra]] runs it. There's salt beef, ale, a room upstairs and a stable. It never closes, and after dark there's a dice game.");
          if (truthy(s.kd_salt_seen)) out.push("The Salt House is the next building up. The water from the spring is boiled away in four iron pans, and the fires are never let out. There's a pool outside where you can wash for nothing.");
          if (truthy(s.kd_market_seen)) out.push("Keldrow Market is in two of the empty houses, and the sellers sell through the windows. There's salt, and a little honey" + (truthy(s.met_bjarne) ? " from [[bjarne_foss|Bjarne Foss]]" : "") + ". It's open from morning to dusk, every day, except in dangerous weather.");
          if (truthy(s.kd_hall_seen)) out.push("The Overseer's Hall is across the lane, with a soldier on the door and the salt in the loft. The notice board is inside. It's open from morning to dusk, and padlocked at night." + (truthy(s.met_ivar) ? " [[ivar_dahl|Ivar Dahl]] is the Overseer. He's there from midday. Nobody can buy a Contractor's Insignia here." : ""));
          return out;
        },
        see: ["stenmark", "wetherfell"]
      },
      {
        id: "stenmark", category: "places", title: "Stenmark",
        link: ["Stenmark", "Red Wardens", "Red Warden"],
        sub: "Baron Karr's barony below the Ironcrags",
        tags: ["Karr", "Highlands", "Trade"], aliases: ["barony", "Barony of Stenmark", "highland estates", "Karr's lands", "Brandreth", "Black Pike Gate", "Iron Gap", "iron", "steel", "coal", "Forge-Elders", "Red Wardens", "penal companies", "painted red", "conscripts", "Wolfscar", "Harrock", "Fenward"],
        body: function (s) {
          var out = [
            "Baron Karr's barony, a stretch of high, open country between the [[broken_crags|Ironcrags]] in the north and the Coldspine in the south. Its market town is Brandreth, and [[karrs_keep|Karr's Keep]] stands twelve miles north of it by road. Karr's guards hold the roads south through Black Pike Gate and west through Iron Gap.",
            "Rich in iron, steel, and coal, Stenmark is short on farmland and people. House Karr were native lords of the Marches before the Empire placed them under [[house_gault|House Gault]], and won their independence during the [[grey_rising|Grey Rising]]. Because no imperial court survived to settle the boundary, Gault still disputes the mineral ground along Iron Gap, and [[gilded_scales|Gilded Scales]] merchants move the grain-for-iron trade that neither house will conduct openly with its rival. Their treaty with the Baron gives them sole use of the Gap, and no other wagons are allowed through from either side.",
            "The Red Wardens guard the barony's eastern border from three forts, Wolfscar, Harrock and Fenward, and they see fighting all year. They're named for the red-brown bark of the [[vermilion_weald|Vermilion Weald]], the forest the forts face. The regulars are volunteers, well trained and paid in silver. The penal companies are made up of people in debt, thieves and murderers, along with some of the Baron's political enemies. They're sent in first, and most of them die there. In Stenmark, someone who volunteers has \"donned the red\", and someone sentenced to it has been \"painted red\".",
            "People in Stenmark worship [[stenmark_gods|three older gods]], not the [[sun_father|Sun-Father]], who has no temples there. They don't share a rest day either, so each shopkeeper picks their own day to close."
          ];
          if (truthy(s.codex_warlord_skell)) {
            out.push("The worst of the fighting comes in winter, when the bog freezes and [[skell|Warlord Skell]]'s army can cross it. The Baron wants the dues paid and his soldiers at the forts before the ice.");
          }
          if (truthy(s.discussed_smiths_past)) {
            out.push("The steel tax has emptied some of the highland shops. [[torvald|Torvald]] left over it: by his own account, the shops could no longer buy coal, feed their hammer-men or pay the ore carters.");
          }
          return out;
        },
        see: ["baron_karr", "karrs_keep", "iron_bailiffs", "broken_crags", "ashbrook", "torvald", "house_gault", "gilded_scales", "grey_rising", "vermilion_weald", "great_sedge", "black_sinks", "grey_marches"]
      },
      {
        id: "vermilion_weald", category: "places", title: "The Vermilion Weald",
        link: ["Vermilion Weald"],
        sub: "The forest on Stenmark's eastern border",
        tags: ["Karr", "Highlands"], aliases: ["Weald", "red forest", "red bark", "fey", "monsters", "Wolfscar", "Harrock", "Fenward"],
        body: function (s) {
          var out = [
            "A forest more than thirty miles long, between the eastern edge of [[stenmark|Stenmark]] and the sea. It's named for its trees, which have reddish-brown bark. The western side is thick woodland. Farther in, the ground turns to bog, and dead trees stand in the water.",
            "Monsters, beasts and fey live in the Weald, and they often come out of it. The Red Wardens, [[baron_karr|Baron Karr]]'s border troops, hold three forts along its western edge to stop them."
          ];
          if (truthy(s.codex_warlord_skell)) {
            out.push("[[skell|Warlord Skell]]'s fighters attack Stenmark from this side too, and the same forts have to hold them off.");
          }
          return out;
        },
        see: ["stenmark", "baron_karr", "skell", "great_sedge"]
      },
      {
        id: "karrs_keep", category: "places", title: "Karr's Keep",
        link: ["Karr's Keep"],
        sub: "Seat of Baron Karr's rule",
        tags: ["Karr", "Highlands"], aliases: ["Keep", "fortress"],
        body: function (s) {
          var out = [
            "A granite fortress at the foot of the [[broken_crags|Ironcrags]], the seat of Baron Aldous Karr's rule."
          ];
          out.push("It stands twelve miles north of Brandreth by road, in the barony of [[stenmark|Stenmark]].");
          return out;
        },
        see: ["baron_karr", "stenmark", "broken_crags"]
      },
      {
        id: "ashbrook", category: "places", title: "Ashbrook",
        link: ["Ashbrook"],
        sub: "A destroyed tenant-farming village",
        tags: ["Karr", "Highlands"], aliases: ["burning of Ashbrook"],
        unlock: "codex_ashbrook",
        body: [
          "A poor tenant-farming village in the high valley foothills. Karr's riders burned it while his tax collectors seized the grain tax by force, communal salting cellars and all."
        ],
        see: ["baron_karr", "iron_bailiffs", "stenmark"]
      },

      /* --------------------------------------------- PLACES: THE VALE AND THE SEDGE */

      {
        id: "western_vale", category: "places", title: "The Western Vale",
        link: ["Western Vale"],
        sub: "The farm country west of the river",
        tags: ["Western Vale", "Trade"], aliases: ["Vale", "the vale", "Dunmow", "Fallowfield", "Coombe Gap", "grasslands", "low chalk rises", "farm country", "hemp", "vineyards", "grapes", "wine", "wool", "canvas", "horses", "Avelina Gault", "Harwick", "Hartwell", "Carrowmark", "Dennholt", "Reyner", "House Reyner", "Falwick", "House Falwick", "Ashdown", "House Ashdown", "Hollis", "House Hollis", "Penn", "House Penn", "Thorne", "House Thorne", "Ferrand", "House Ferrand", "Rourke", "House Rourke", "Veyre", "House Veyre"],
        body: function (s) {
          var karr = truthy(s.codex_baron_karr) ? "Baron Karr's" : "the highland lord's";
          var out = [
            "Open grassland and mostly level, river-fed farm country west of the Grey, broken only by low chalk rises and old forest along its southern edge. [[house_gault|House Gault]] rules it from Dunmow, a walled city on the shore of Azure Lake, with a wood of its own running along the lake's southwest side. Fallowfield and smaller market towns sit among mixed farms, fibre hemp and vineyards, while sheep and horses graze the broad pasture. Coombe Gap leads east to the river; Iron Gap climbs east into Stenmark and " + karr + " lands."
          ];
          if (truthy(s.langston_seen) || truthy(s.langston_arrival_seen)) {
            out.push("[[langston|Langston]] is one of its market towns, a walled town on the Vale's wagon road.");
          }
          out.push(
            "<b>Rule and Levies.</b> Countess Avelina Gault holds Dunmow, its neighboring villages, and [[langston|Langston]] directly through appointed officers. The rest of the Vale is divided between two viscounties, Harwick in the west and Hartwell in the east, while two marcher castles, [[carrowmark|Carrowmark]] on the eastern edge of the Vale and [[dennholt|Dennholt]] in the south, answer straight to the Countess. Those border castles keep a standing core of Gault household men in deep blue and gold, rotated with seasonal levies from the Vale's vassal houses who serve under Gault officers while wearing their own lord's arms on tabards or shoulder badges. The levy is called in spring and again in autumn, and those who are sent serve six months.",
            "<b>House Reyner (Viscounty of Harwick).</b> Headed by Viscount Baldric Reyner at [[harwick|Harwick]], governing the western side of the Vale and the villages of Caldby, Esthorpe, and [[addercombe|Addercombe]]. Their arms are a silver hawk on a crimson field. Three generations of border service have given the viscounty a martial cast, and its musters supply much of the manpower that rotates through the marcher castles.",
            "<b>House Falwick (Viscounty of Hartwell).</b> Headed by Viscountess Odile Falwick from Hartwell Keep inside the walled town of [[hartwell|Hartwell]], governing the eastern villages of Millstow, Oxworth, and [[palmcote|Palmcote]]. Their arms are a gold stag on a forest-green field. Shrewd and commercially minded, House Falwick runs its viscounty on cattle, grain, and olive-oil trade.",
            "<b>House Ashdown ([[carrowmark|Carrowmark]]).</b> Headed by Lord Corin Ashdown, marcher castellan of [[carrowmark|Carrowmark]] at the mouth of Iron Gap, sworn directly to Countess Avelina Gault. Their arms are a white tower on a rust-red field. Carrowmark watches the single mountain pass between the Vale and [[stenmark|Stenmark]], placing House Ashdown squarely over the frontier road and its regular skirmishes.",
            "<b>House Hollis (Dennholt).</b> Headed by Lady Perrin Hollis, marcher castellan of [[dennholt|Dennholt]] on the eastern downs, also sworn directly to the Countess. Their arms are a black heron on an ash-grey field. Dennholt guards the rougher highland edge east of Carrowmark, ground crossed by shepherds and smugglers rather than armies.",
            "<b>House Penn (Harwick Castle).</b> Headed by Lord Aldric Penn, castellan of Harwick Castle and bannerman to Viscount Baldric Reyner. Their arms are three silver keys on a dark teal field. House Penn holds the castle garrison and oversees Harwick's seasonal levy musters.",
            "<b>House Thorne (Addercombe).</b> Headed by Sir Gervase Thorne, holding [[addercombe|Addercombe]] as a manor from House Reyner by knight-service rather than coin. Their arms are a white thorn branch on a black field. Unlike estate-holding nobles elsewhere in the Vale, the knight of Thorne Hall holds his own manor court over the village and fields a small household of men-at-arms; the line is also known for teaching sword and spellwork together.",
            "<b>House Ferrand ([[palmcote|Palmcote]]).</b> A minor house sworn to House Falwick, seated in Hartwell and owning the olive estate and pressing house above [[palmcote|Palmcote]]. Their arms are a green olive tree with three branches beneath a green bar on an ivory field. Raised into minor nobility two generations ago on trade wealth, they hold no public court over the village and run the estate through a steward and bailiff.",
            "<b>House Rourke (Hartwell).</b> A minor house sworn to House Falwick, seated at Rourke House on Stonehouse Lane in [[hartwell|Hartwell]]. Their arms are a black boar on an ochre field. Holding no village estate, Lady Fenella Rourke runs heavy private haulage, bonded storage, and collateral vaults under an old sealed-carriage charter.",
            "<b>House Veyre ([[barolo|Barolo]]).</b> An old landed house sworn to House Gault inside Langston's direct demesne, holding the stone manor and vineyards above [[barolo|Barolo]]. Their arms are a gold cluster of grapes on a purple field. Headed by Lady Maelin Veyre, the house holds no public court over the village but guards its name and ancient privileges closely."
          );
          return out;
        },
        see: ["house_gault", "stenmark", "grey_river", "grey_marches", "port_valen", "harwick", "hartwell", "carrowmark", "dennholt", "addercombe", "palmcote", "barolo"]
      },
      {
        id: "great_sedge", category: "places", title: "The Great Sedge",
        link: ["Great Sedge"],
        sub: "The bog country east of the causeway",
        tags: ["Sedge", "Trade"], aliases: ["Sedge", "Gryke", "Sedgefleet", "Wulverston", "bog", "fen", "peat", "eels", "reeds", "bog-iron", "rum"],
        body: function (s) {
          var warlord = truthy(s.codex_warlord_skell) ? "[[skell|Warlord Skell]]" : "A warlord";
          var out = [
            "A country of peat bog, reed beds and black meres, broken by slow channels and small islands of firm ground. " + warlord + " holds it from Gryke, an old fort sinking into the fen. Its towns stand on piles, and its few dry paths are brushwood tracks known to the fen people."
          ];
          if (s.silt_gate_resolution === "leverage" || truthy(s.has_silt_gate_payout_slip)) {
            out.push("The fen towns also make rum. The Black Oath brings it into Port Valen through the Silt-Gates to avoid the duty on the quays.");
          }
          return out;
        },
        see: ["skell", "black_sinks", "silt_gates", "grey_marches", "port_valen"]
      },

      /* --------------------------------------------------------- HISTORY & LAW */

      {
        id: "meridian_empire", category: "history", title: "The Meridian Empire",
        link: ["Meridian Empire"],
        sub: "The Fall of an Empire",
        tags: ["Empire"], aliases: ["Meridian", "empire", "imperial"],
        body: [
          "Long before its collapse, the Meridian Empire was already failing, worn down by centuries of bureaucratic rot, warring client kingdoms, regional rebellions, and border wars. The huge stone causeways, fortified weirs, and river booms across the Marches are what it left behind. Its legions withdrew thirty years ago, and its center went silent without ever formally giving up its frontier holdings.",
          "The Empire took its name from [[meridian|Meridian]], its heartland on the continent of [[caldren|Caldren]]. Its former holdings are now divided among successor states, free cities, and local lords.",
          "Historians divide its long span into the Ancient Empire, the Old Empire, and the final imperial age, yet all three were one continuous realm. Its laws and doctrines shifted with the centuries while its court and [[noble_blood|bloodlines]] carried on, until the [[broken_crown_war|Broken Crown War]] ended it for good. No empire exists today.",
          "<b>[[meridian|Meridian]].</b> In the imperial heartland, dukes held their lands from the Crown, and counts governed the counties within them. Some lowland counties answered directly to the emperor. These lands supplied the treasury with taxes, the imperial granaries with grain, and the armies with recruits. In return, the Crown recognized titles and inheritances, settled disputes between great houses, and maintained the main roads, bridges, and canals.",
          "<b>The [[grey_marches|Grey Marches]].</b> The Crown governed through local powers. House Gault held the Western Vale under an imperial grant, with House Karr owing fealty to Gault. The houses owed taxes and troops. Port Valen paid customs under its own charter, which gave the city control of its gate and road. Imperial garrisons guarded key crossings, and provincial charters set out who could collect tolls and which wharves and church grounds were exempt.",
          "<b>[[ormere|Ormere]].</b> The Crown granted charters to the major western ports. Their councils ran their own harbor courts, set dock fees, and maintained the quays. They sent the Crown a share of customs revenue, and the imperial fleet protected merchant shipping. When the Crown needed money or ships, it dealt with the councils that controlled the harbors.",
          "<b>[[brannor|Brannor]].</b> The northern valleys kept their own rulers and customs, while an imperial governor commanded the forts on the main passes. The valleys supplied recruits and provisions and helped maintain the pass roads. In return, the Crown paid the garrisons, kept the crossings guarded, and provided an authority the valleys could appeal to when one tried to close a road the others needed.",
          "<b>[[serevan|Serevan]].</b> The Crown ruled through river lords who owed grain, taxes, and troops. Imperial grants confirmed their lands and gave some of them charge of the main irrigation gates. The Crown recognized longstanding agreements over when each community could draw water and helped maintain canals that served several towns. Local water judges heard disputes, but their rulings depended on the lords who held the gates."
        ],
        see: ["first_dynasty", "noble_blood", "meridian", "broken_crown_war", "imperial_booms", "baron_karr", "house_gault", "skell", "carrion_founding", "imperial_reckoning"]
      },
      {
        id: "first_dynasty", category: "history", title: "The First Dynasty",
        link: ["First Dynasty", "First Imperial Dynasty"],
        sub: "The emperors who wielded the Voice",
        tags: ["Empire"], aliases: ["First Emperor", "the Voice", "dawn era", "First Imperial Dynasty"],
        body: [
          "Legend says the First Emperor was summoned to [[caldren|Caldren]] from another world beyond the heavens. The oldest stories say that with his voice alone he could split mountains, part seas, and command storms. His subjects worshiped him as a god walking among them.",
          "The Voice drew on a separate pool of power that no ordinary mage, noble or common, could ever touch. It passed down the ruling line and weakened over the generations. The family arranged marriages between close relatives in the belief that keeping the bloodline pure would preserve the gift. It continued to fade. When the last emperor who could wield the Voice died, the First Dynasty ended. No later emperor could wield it. The later court counted the year of his death as Year 1 of the [[imperial_reckoning|Imperial Reckoning]].",
          "In the centuries that followed, the emperors gave their patronage to the [[church_true_sun|Church of the True Sun]]. They swore their oaths under the [[sun_father|Sun-Father]], and the Church crowned them in his name. The Empire endured for almost four more centuries before the [[broken_crown_war|Broken Crown War]]."
        ],
        see: ["imperial_reckoning", "meridian_empire", "noble_blood", "church_true_sun", "sun_father", "broken_crown_war"]
      },
      {
        id: "noble_blood", category: "history", title: "Noble Bloodlines",
        sub: "Magic in the blood of Caldren's ruling houses",
        tags: ["Empire", "Magic"], aliases: ["nobility", "noble magic", "imperial blood", "bloodline", "casters"],
        body: [
          "Across [[caldren|Caldren]], every noble house carries magic in its blood. The [[meridian_empire|Meridian Empire]] lasted long enough for imperial blood to marry down into lesser lines again and again. Those branch families split off and became the lords, houses, and local rulers of every territory.",
          "This inherited gift is the same magic that any bard, wizard or other spellcaster uses. Most nobles can manage a cantrip or two, and those who train can go much further. It has nothing to do with the [[first_dynasty|First Dynasty]]'s Voice, which drew on a separate power and died with the last emperor who could speak it. Common folk can still learn magic through study, craft, or pact, though noble houses treat the gift as a birthright.",
          "Nowhere is that pride stronger than in [[meridian|Meridian]]. Its old houses guarded their pedigrees closely and treat those outside the nobility as lesser, pointing to the magic in their blood as proof that birth sets them apart."
        ],
        see: ["meridian_empire", "first_dynasty", "meridian", "caldren"]
      },
      {
        // The "IR" after every date (calendar.txt calendar_date). Open from the start: the player reads a date on the first page.
        id: "imperial_reckoning", category: "history", title: "The Imperial Reckoning",
        link: ["Imperial Reckoning"],
        sub: "How the year is counted",
        tags: ["Empire"], aliases: ["IR", "the year", "calendar", "months", "weekdays", "Year 1"],
        body: [
          "Years in the Marches are still counted in the Imperial Reckoning, the Meridian Empire's own count, written IR after a date: the 17th of Scorpio, 428 IR. The legions left thirty years ago, but no lord since has been strong enough to start a count of their own, and most people simply say \"this year\".",
          "Year 1 marks the death of the last emperor who could wield the Voice and the end of the [[first_dynasty|First Dynasty]]. A later imperial court adopted the Reckoning and counted back to the year of his death.",
          "The twelve months carry the old star-sign names, three to a season: Aries, Taurus and Gemini in spring; Cancer, Leo and Virgo in summer; Libra, Scorpio and Sagittarius in autumn; Capricorn, Aquarius and Pisces in winter. Each runs about thirty days.",
          "The week has seven days: Ironday, Tideday, Marketday, Hearthday, Forgeday, Greyday and Hallowday, the rest day, when work stops and most halls and shops close."
        ],
        see: ["first_dynasty", "meridian_empire"]
      },
      {
        id: "broken_crown_war", category: "history", title: "The Broken Crown War",
        link: ["Broken Crown War"],
        sub: "The revolts that ended imperial rule",
        tags: ["Empire"], aliases: ["war of independence", "independence revolts", "provincial rebellions", "Broken Crown"],
        body: [
          "The Broken Crown War (397–398 IR) was the series of overlapping wars for independence that ended the Empire. The Crown faced revolts in every territory it governed beyond its heartland. Provincial lords and chartered cities fought for control of their own lands, roads, and revenues, each under its own leaders.",
          "<b>395–396 IR.</b> Years of unrest had left the Crown short of coin and its garrisons short of pay. The war for the throne ended when Cassivar murdered his brother, Emperor Tiberan, and took the crown. He inherited a depleted army and treasury.",
          "<b>397 IR.</b> Cassivar raised taxes and demanded more troops. Count Renald Gault refused the imperial oath, allied with House Karr and Port Valen, and began the [[grey_rising|Grey Rising]]. Cassivar marched into the Grey Marches.",
          "<b>Early 398 IR.</b> Cassivar died in the battle that broke his field army. Renald died of his wounds soon afterward. Scattered imperial garrisons went without pay or orders, and Cassivar's death reopened the struggle for the throne.",
          "<b>Later in 398 IR.</b> The [[harbor_refusal|Harbor Refusal]], the [[war_of_the_passes|War of the Passes]], and the [[canal_revolt|Canal Revolt]] overlapped. Rival claimants and their backers hunted down members of the imperial dynasty. Fighting reached the lowlands of [[meridian|Meridian]], and the imperial court went silent.",
          "<b>399 IR onward.</b> The former territories answered to their own rulers. Ormere continued its shared patrols, Brannor's valleys divided responsibility for the passes, and Serevan formed its league. House Karr gained independence from Gault, and the two houses were left with a disputed border."
        ],
        see: ["grey_rising", "harbor_refusal", "war_of_the_passes", "canal_revolt", "meridian", "meridian_empire", "carrion_founding"]
      },
      {
        id: "grey_rising", category: "history", title: "The Grey Rising",
        link: ["Grey Rising"],
        sub: "How the Grey Marches broke with the Empire",
        tags: ["Empire", "Western Vale"], aliases: ["Grey Marches rebellion", "Count Renald Gault", "Emperor Tiberan", "Emperor Cassivar"],
        body: [
          "The [[grey_marches|Grey Marches]] won their independence in the Grey Rising, an early revolt of the [[broken_crown_war|Broken Crown War]]. Cassivar took the throne after murdering his brother, Emperor Tiberan, at the end of a costly war for the crown. To rebuild his army, Emperor Cassivar raised taxes and demanded more troops from his provinces. Count Renald Gault of Dunmow, Avelina's father, refused the oath of allegiance. He asked the lords of the Marches to defend their own people and lands.",
          "Cassivar led his field legions south into the Marches to force Gault to submit. They came down the old imperial road from Meridian, past the village of Reedmere, toward Dunmow. House Karr, native Marches nobility who had been forced into vassalage under House Gault centuries earlier, were Gault's strongest and most resentful vassals. Judging that only a united Marches could hold, Count Renald promised Karr full independence in exchange for their unreserved strength, and [[port_valen|Port Valen]]'s Council of Factors sent coin, barges, and provisions to defend the city's charter and trade. Cassivar died in the battle that broke his field army, on the open grass northeast of Reedmere, and Renald died of his wounds soon after while his heir Avelina was still young. Gault's court accepted Karr's independence, but disputed how much of the mineral-rich border ground Renald's promise covered. With no imperial authority left to rule on either claim, both houses have been arguing to an empty chair for thirty years, and official Gault history treats the border as settled rather than a debt.",
          "Word of the victory encouraged other territories to rise. In Meridian, Cassivar's death reopened the struggle for the throne. Rival claimants and their backers hunted down people with a claim, including children. The killings nearly wiped out the recognized branches of the imperial dynasty."
        ],
        see: ["broken_crown_war", "grey_marches", "house_gault", "baron_karr", "stenmark", "port_valen", "meridian_empire", "carrion_founding"]
      },
      {
        id: "harbor_refusal", category: "history", title: "The Harbor Refusal",
        link: ["Harbor Refusal"],
        sub: "How Ormere's ports broke with the Empire",
        tags: ["Empire", "Trade"], aliases: ["Ormere rebellion", "Ivara Deyne"],
        body: [
          "News of Cassivar's death in the [[grey_rising|Grey Rising]] reached [[ormere|Ormere]] while inland roads were already failing. The commander of the Crown's western fleet demanded the next customs payment in advance and ordered merchant ships turned over for naval service. The port councils chose Ivara Deyne, a harbor magistrate, to speak for them. At her urging they issued a joint refusal. They would keep their harbors open to trade, withhold the Crown's share of customs, and refuse to surrender their ships.",
          "When imperial crews seized two grain ships off one of the harbors, neighboring councils sent grain to keep its market open. As pay and provisions ran short, some imperial crews deserted and others joined the councils. The remaining Crown ships withdrew. Ormere's councils shared the cost of sea patrols and promised shelter to each other's ships in distress. Each kept its own harbor court and dock fees after the [[broken_crown_war|Broken Crown War]]."
        ],
        see: ["ormere", "broken_crown_war", "grey_rising", "meridian_empire"]
      },
      {
        id: "war_of_the_passes", category: "history", title: "The War of the Passes",
        link: ["War of the Passes"],
        sub: "How the northern valleys took the imperial forts",
        tags: ["Empire", "Brannor"], aliases: ["Brannor rebellion", "Captain Runa Halvern", "Runa Halvern"],
        body: [
          "After Cassivar died in the [[grey_rising|Grey Rising]], the imperial governor of [[brannor|Brannor]] ordered the northern garrisons south to back a claimant. Captain Runa Halvern, a Brannor native, refused. She turned her fort over to the two valleys it connected and persuaded their leaders to offer the other garrisons pay and provisions if they stayed to serve the valleys. Several forts changed hands on those terms.",
          "Halvern commanded the allied valleys during the [[broken_crown_war|Broken Crown War]]. The governor held one of the main crossings into winter, then surrendered the fort in exchange for safe passage south for his remaining troops. After the settlement, Halvern gave up her wartime command and the valleys took joint responsibility for their passes."
        ],
        see: ["brannor", "broken_crown_war", "grey_rising", "meridian_empire"]
      },
      {
        id: "canal_revolt", category: "history", title: "The Canal Revolt",
        link: ["Canal Revolt"],
        sub: "How Serevan won control of its waters",
        tags: ["Empire", "Serevan"], aliases: ["Serevan rebellion", "Salia Varo", "Lord Marrec Sorn", "Marrec Sorn"],
        body: [
          "After Cassivar died in the [[grey_rising|Grey Rising]], Lord Marrec Sorn promised grain to a claimant who would recognize his title. His estates held the main diversion gates in [[serevan|Serevan]]. He diverted water to his own fields to meet the promised shipments, and crops began to dry out downstream.",
          "Salia Varo, a water judge from a downstream market town, ruled that Sorn had broken the old water agreement. When he ignored her ruling, canal crews reopened the gates and restored the agreed schedule. Sorn sent his retainers to take the gates back. The downstream towns defended the crews, and the eastern ports backed them to protect their grain supply.",
          "When some of Sorn's upstream neighbors joined Varo, he agreed to terms. He kept his estates and surrendered control of the water schedule. The settlements that joined the revolt formed the league that governs Serevan, and the Water Court took charge of irrigation after the [[broken_crown_war|Broken Crown War]]."
        ],
        see: ["serevan", "broken_crown_war", "grey_rising", "meridian_empire"]
      },
      {
        id: "carrion_founding", category: "history", title: "The Founding of the Iron Carrion",
        sub: "How the company was raised from a broken empire",
        tags: ["Iron Carrion", "Empire"], aliases: ["founding", "Carrion founding", "free company origins"],
        body: [
          "The Iron Carrion was raised thirty years ago, while the Meridian Empire's death was still becoming a fact rather than a rumor. The legions that had garrisoned the Grey Marches dissolved where they stood instead of marching home: pay in arrears, orders that never came, officers with nothing left to give them. The provinces they abandoned fell to feuding client lords and frontier barons, and onto the roads went the men the war had finished with: deserters, runaway conscripts, and soldiers whose colors no longer existed.",
          "The company that took them in was the work of [[vane|Captain Vane]]. He offered terms: a written contract, honest weight of coin, and a discipline harsher than any feudal levy enforced. Where he came from is a tale the veterans tell in different ways. The motto painted under the raven standard is a soldier's joke about the trade: <i>\"Crows feast where lords bleed.\"</i>",
          "For twenty-two years the Carrion sold its service from campaign to campaign. Eight years ago the Council of Factors put it on Valen's standing war charter, giving it a permanent base and a continuing civic client without turning it into a city regiment. The Carrion still raises, pays, and replaces its people by written contract; Vane, not the Council, commands it in the field. Its veterans measure the company by the only two things it has ever promised: coin weighed honestly, and a contract kept to the letter."
        ],
        see: ["vane", "iron_carrion", "meridian_empire", "broken_crown_war"]
      },
      {
        id: "imperial_booms", category: "history", title: "The Anti-Galley Booms",
        link: ["anti-galley booms"],
        sub: "Iron chains in the riverbed",
        tags: ["Empire", "Grey River"], aliases: ["booms", "anti-galley", "winches", "hydraulics", "imperial hydraulics"],
        unlock: "codex_imperial_booms",
        body: [
          "Centuries ago, legion engineers stretched heavy iron chains across the Grey River's narrow points to rip the keels out of invading warships. Counterweight winches in dry stone vaults beneath the weir foundations raise and drop them. When the imperial garrisons withdrew thirty years ago they took the plans with them, and the chains stayed in the riverbed. Small local skiffs pass over them unnoticed, but they can catch a heavy barge that sits five feet deep in the water."
        ],
        see: ["grey_river", "meridian_empire"]
      },
      {
        id: "letters_of_credit", category: "history", title: "Letters of Credit",
        link: ["Letters of Credit", "Letter of Credit"],
        sub: "How the Scales move money",
        tags: ["Trade", "Law"], aliases: ["credit", "banking", "counting house", "vault", "tariff", "tolls"],
        body: [
          "The Gilded Scales' banking system, built so river trade can move without iron-bound coin chests on roads full of bandits. Merchants and mercenary companies leave silver at a regional counting house and receive a wax-sealed parchment draft. Any allied vault in the Valen Reach pays it out in full, minus a fee."
        ],
        see: ["gilded_scales", "valen_reach"]
      },
      {
        id: "contractors_insignia", category: "history", title: "Contractor's Insignia",
        link: ["Contractor's Insignia"],
        sub: "Soul-bound contract disc",
        tags: ["Law", "Trade"], aliases: ["insignia", "contractor", "seals window", "open", "bonded", "sealed", "named", "listed", "proven", "vouched", "commissioned"],
        body: function (s) {
          var mat = s.insignia_material || "brass";
          var shape = s.insignia_shape || "disc";
          var out = [
            "An enchanted credential used across most of the civilized world to track hired hands and independent contractors. In the Valen Reach and the Western Vale, halls issue them as palm-sized brass discs for a single Silver Mark, though other realms craft them from different materials and designs. Because the object binds to the signature of its bearer's soul, it cannot be forged even by magic that alters a face or body."
          ];
          out.push("An Insignia carries its holder's name, their standing with each realm or institution that has registered them, and the terms of any open contract. The bearer can choose which record to display. Because it runs on arcane energy, officials and employers wake, read, or sign it with a gold or gemstone focus, from a noble's signet ring or a clerk's gold-tipped stylus to a quartz reading stone or a simple gold-plated bead. Mages and the magically inclined need no focus at all and can channel arcane energy into it by will alone. A soft chime answers when a record wakes or a signature takes.");
          if (truthy(s.has_hall_insignia) && (mat !== "brass" || shape !== "disc")) {
            out.push("Your own Insignia is a " + mat + " " + shape + ".");
          }
          return out;
        },
        see: ["gilded_scales", "port_valen", "house_gault"]
      },

      /* ------------------------------------------------------ FAITH & FOLKLORE */

      {
        id: "church_true_sun", category: "lore", title: "The Church of the True Sun",
        link: ["Church of the True Sun"],
        sub: "Valen's church of the gods and saints",
        tags: ["Faith", "Port Valen"], aliases: ["True Sun", "Sun Church", "church", "high prelate", "prelate"],
        body: function (s) {
          var out = [
            "The <b>Church of the True Sun</b> is the recognized religious body of Port Valen and the surrounding parishes. It honors many gods and saints, but gives the Sun-Father the high altar, its oaths, and its highest offices. Its cathedral above the Council Hall is the church's chief seat in the city; smaller chapels and roadside shrines keep their own devotions. It has no temples in [[stenmark|Stenmark]], where the Empire forced the faith on people who already had [[stenmark_gods|gods of their own]]."
          ];
          if (truthy(s.cath_vey_prelate_talk)) {
            out.push("High Prelate Odran Marrow speaks for the church before the Council, the merchant houses, and visiting lords. Deacons keep its local records and rites; its sisters and friars tend the practical work of its chapels.");
          }
          return out;
        },
        see: ["sun_father", "saint_althea", "veyra_dawn_warden", "cathedral"]
      },
      {
        id: "saint_althea", category: "lore", title: "Saint Althea the Mender",
        link: ["Saint Althea", "Althea"],
        sub: "The frontier's folk saint",
        tags: ["Faith"], aliases: ["Althea", "Saint Althea of the Shroud", "prayer"],
        body: [
          "Across the cold mud of the frontier marches, common folk, weavers, and watermen pray to <b>Saint Althea of the Shroud</b>, the daughter of the Sun-Father and a saint of the Church of the True Sun. She is the patroness of needle, loom, herb, and bandage, the saint of those who mend what violence tears apart. Rivermen leave river pebbles polished smooth by the current at her altar before they cast off on the downriver run, and trust her for safe passage."
        ],
        see: ["church_true_sun", "sun_father", "veyra_dawn_warden", "corbel", "alley_shrine"]
      },
      {
        id: "sun_father", category: "lore", title: "The Sun-Father",
        link: ["Sun-Father"],
        sub: "The chief god of oaths and high justice",
        tags: ["Faith"], aliases: ["Sun-Father", "pantheon", "bishops", "cathedral"],
        body: [
          "In the great limestone cathedral of Port Valen, the Church of the True Sun sings choral litanies to the <b>Sun-Father</b> in his golden plate. The church honors many gods and saints, but holds him highest in matters of oaths, rulers, and high justice. Out in the marches, common folk often pray first to his daughter, Saint Althea."
        ],
        see: ["church_true_sun", "saint_althea", "veyra_dawn_warden"]
      },
      {
        id: "stenmark_gods", category: "lore", title: "The Old Gods of Stenmark",
        link: ["Haldr One-Hand", "Varn the Deep Smith", "Yrsa the Winter Mother", "Haldr", "Varn", "Yrsa", "winter-wife", "winter-wives"],
        sub: "Haldr, Varn and Yrsa",
        tags: ["Faith", "Karr", "Highlands"], aliases: ["old gods", "Stenmark gods", "god of war", "god of the forge", "goddess of winter", "healer", "white bear"],
        body: [
          "[[stenmark|Stenmark]] worships three gods who are older than the [[meridian_empire|Empire]]. The Empire put the [[sun_father|Sun-Father]] over them by force. After the [[grey_rising|Grey Rising]], people pulled his temples down or stored grain in them. The old gods never had temples or priests. People pray at a standing stone, a forge fire or their own doorstep.",
          "<b>Haldr One-Hand</b> is the god of oaths, duty and war. He held a gate shut against a great beast until his people were safe, and it took his right hand. The Red Wardens swear to him with the left.",
          "<b>Varn the Deep Smith</b> is the god of iron, mines and craft. A rockfall lamed him, so he learned to forge sitting down. Miners leave him the first good lump from a new seam, and smiths never let his fire go out completely. Humans and dwarves both say he was theirs first.",
          "<b>Yrsa the Winter Mother</b> is the goddess of winter, healing, childbirth and the dead. She walks as a white bear and decides who lives until spring. Her healers are women, and people call them winter-wives. They ask her to leave the sick a while longer, and never promise that she will. A family she spares puts out a bowl for her on the first night of snow, every year. Runaways pray to her too, because snow covers their tracks."
        ],
        see: ["stenmark", "sun_father", "saint_althea", "baron_karr", "broken_crags", "grey_rising"]
      },
      {
        id: "veyra_dawn_warden", category: "lore", title: "Veyra the Dawn-Warden",
        link: ["Veyra the Dawn-Warden", "Veyra's seal", "Veyra's sworn keepers", "Veyra"],
        sub: "Lesser goddess of burial and sacred boundaries",
        tags: ["Faith"], aliases: ["Dawn-Warden", "burial", "graves", "dead", "Order of Radiant Light"],
        unlock: function (s) {
          return truthy(s.wol_solaine_hymn_wrong) || truthy(s.wol_ch5_tapestry_lore) || truthy(s.wol_ch5_asked_temple);
        },
        body: [
          "Within the Church of the True Sun, <b>Veyra the Dawn-Warden</b> is the lesser goddess who guards the boundary between the living and the dead. Her sign is a closed dark doorway before a rising golden sun. Burial prayers ask her to guide the dead beyond the last threshold and hold it shut against their return.",
          "The Order of Radiant Light maintains old wards in her name. At Langston, its temple stands over land once ruled by the dead. Its rites are meant to keep the graves still while one of Veyra's sworn caretakers remains at the temple."
        ],
        see: ["church_true_sun", "sun_father", "saint_althea"]
      },
      {
        id: "silt_lurkers", category: "lore", title: "Silt Lurkers of the Culvert",
        link: ["silt lurkers", "Silt Lurkers", "silt lurker"],
        sub: "Something in the drains under the weirs",
        tags: ["Bestiary", "Grey River"], aliases: ["silt lurkers", "lurkers", "creatures", "culvert", "drain", "amphibious"],
        unlock: "codex_silt_lurkers",
        body: function (s) {
          var out = [
            "Something nests in the flooded brick drains under Alderford's old weir works. Its sign is a wet, clicking rasp like claws dragging over stone, and a pair of yellow eyes that open in the dark. Maura found one in the drain beneath the Drowned Oar."
          ];
          if (truthy(s.maura_cellar_cleared)) {
            out.push("The one under the Drowned Oar is dead.");
          }
          return out;
        },
        see: ["imperial_booms", "maura"]
      }

    ]
  };

})();
