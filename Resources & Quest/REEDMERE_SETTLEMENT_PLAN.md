# Reedmere: settlement plan

Approved by the designer on 2026-12-24. The hub and the Clay Landing are built, with their pictures (2026-12-24).

Tile `rm`, prefix `rm_`, scenes in `web/mygame/scenes/dunmow/reedmere/`, variables in `startup_parts/98_reedmere.txt`.

## The idea

A flax and clay village of 800 on the northeast shore of Azure Lake, seven miles from Dunmow and held by the Countess herself. It is the largest village in the game and the last one before Meridian. Count Renald burned it to starve an invading army, and Dunmow rebuilt it at twice the size.

**The village has two halves, and both were on the winning side.**

- **The old families** came home to ashes. They own the flax fields and live on the high side.
- **The veterans' families** were given houses and the clay pits, because every field went back to its owner. They live by the water.

They have married each other for thirty years, and most days it doesn't matter who is who. It matters now because the easy clay is running out, and the best of what's left is under the flax. Digging a field up gives good clay for a few years. After that it floods and never grows anything again.

Both sides have a fair case, and nobody is cheating anybody. Broadmead is about who has the right to the land. Here, everyone agrees who owns the fields. The question is what the village will live on in twenty years.

## History

The war's dates come from the lorebook (`broken_crown_war`, `grey_rising`). The rest is new.

1. **Before the war.** About 300 people, living on flax and fish. The old imperial road to Meridian ran through the village.
2. **397 IR.** Count Renald refuses the Emperor's oath, so he knows the legions will come. Reedmere lies between Meridian and Dunmow. He rides out and tells the village himself: he has to burn it, so that the legions find no food and no roofs. He promises to pay for every house and barn, and to build it all again. Its people, animals and grain go inside Dunmow's wall. Ysanne Rushby lights the first house herself, and he burns the rest with fire cast from his own hands.
3. **That winter.** The legions camp on open ground, cold and hungry. Reedmere's people are the count's guests. He lodges them with families across Dunmow at his own cost, and feeds them from his own stores. Ysanne has rooms in his castle and a seat at his council, because the village's grain and people are now part of the city's defense.
4. **Early 398 IR.** Gault, Karr and Port Valen beat the legions on the grass northeast of Reedmere. Emperor Cassivar dies there. Renald dies of his wounds soon afterward.
5. **The pursuit.** Gault's riders hunt the survivors north for days, and very few get home. At the border they break the bridges on the old road and turn back. With the count dead, his heir still young, and Karr and Port Valen with no wish to conquer anything, nobody goes further.
6. **The rebuilding.** Renald's court honors his promise. Every family gets a house, the price of what it lost, and its own fields back. Dunmow also builds as many houses again for its veterans, so that the next army to come that way meets people who can fight. With all the fields returned to their owners, the veterans get the clay pits, and Dunmow buys all they can dig. It's a good living for twenty years.
7. **Now, 428 IR.** No army has come. The veterans are old or dead, and their children dig clay. The old road north runs into the grass and stops.

## Through the year

It changes with `current_season`. The game starts on the 14th of Scorpio, so most players will first see it in autumn, when the smell is at its worst.

| Season | Fields | Clay and water | Village |
| --- | --- | --- | --- |
| Spring | Sowing | Pits pumped dry, the winter's clay loaded for Dunmow | Everyone outdoors, short tempers over pumps and carts |
| Summer | Blue flowers for a few weeks, then the flax is pulled up by the roots | Digging, low water | The busiest and best-looking season |
| Autumn | Bare fields | Flax soaking in the ponds until the stalks rot. **The smell reaches the player before the village does** | Buyers in, the inn full |
| Winter | Frost | Clay heaped outside for the frost to break up | Everyone indoors, beating and combing flax |

Oatcroft empties in winter. Reedmere is as busy then as in summer, only indoors.

## Places

| Place | What it is |
| --- | --- |
| **Hub** (`reedmere.txt`) | One long street of brick houses, all built in the same few years, running down from the flax fields to the lake. Older villages are a jumble. This one is straight. |
| **The Flax Hall** (`flax_hall.txt`) | The village head's hall, and the long brick barn where flax is beaten in winter. Benches down both sides, a drying loft overhead, the notice board (`rm`) by the door. Ysanne works at a bench with everybody else and has no desk. |
| **The Dry Step** (`dry_step.txt`) | The inn. It stands on the highest ground, and its doorstep is the only one in the village the lake has never reached. Beds, meals, a stable yard with the shared stalls. |
| **The Clay Landing** (`clay_landing.txt`) | The outdoor place: flooded old pits, the working pit, a pier, and barges loading for Dunmow. The soaking ponds are at the far end. Fishing from the pier. |
| **Market** (`reedmere_market.txt`) | Stalls on the wide middle of the street. Flax and clay cheap, fish fair, everything else brought in. |

### Decisions for each place

| | Flax Hall | Dry Step | Clay Landing | Market |
| --- | --- | --- | --- | --- |
| Open | Morning through Afternoon, shut on the rest day | Always | Always (work stops at dusk) | Morning through Afternoon, shut on the rest day |
| Dangerous weather | Shut | Open: this is the village's shelter | Shut | Shut |
| Indoors | Yes | Yes | No | No |
| Wait here | Yes | Yes | Yes | No |
| Fresh water | No | Yes | No, the ponds foul it | Yes, the street pump |
| Cooking | No | Not at first (no quest opens it yet) | No | No |
| Sidebar travel | Yes (notice board) | Yes (inn) | No | No |

**Suggested prices:** a room 6 copper, or 8 in autumn when the buyers are in. Dorrit's fish stew 2 copper.

## The people

Seven people have names. **Five are in the first build:** Ysanne, Emeric, Tobiah, Dorrit and Perpetua. Bertrand and Halvard wait for a quest. Everyone else stays unnamed.

None of them is the witty one, because that's the player's job. None has an old injury, because the Vale has enough of those. Ysanne is the game's first elf village head, and Dorrit its youngest innkeeper. The Vale's other tiefling innkeeper, Renata Dray in Hartwell, is cool and composed, so Dorrit should never read that way.

### Ysanne Rushby, village head

- **Looks:** an elf who could pass for forty-five and is several times that. Tall and rangy, with weathered brown skin, a long narrow face, dark eyes, and black hair going silver, cropped close to her head. She wears a plain undyed linen shirt, a leather belt and thigh-high digger's boots.
- **The first thing the player notices:** she is working at a bench in the middle of the room, and everyone who wants her has to talk over the noise.
- **Background:** born in Reedmere. She was already village head when the war came. Count Renald came to tell her himself. She didn't argue, because he was right. She asked for a torch and lit her own house first, so that nobody could say a soldier had done it to them. She spent that winter in his castle, on his council, deciding how the village's grain would feed the city. She and Renald agreed there how Reedmere would be rebuilt, veterans included. When he died, she held his court to every word of it. She has known the Countess since Avelina was a girl.
- **Personality:** brisk, practical and sure of herself. She decides fast and seldom goes back on it. She hates being thanked. She forgets how quickly humans age, so she still speaks to men of sixty as if they were boys, and she is caught off guard when one of them dies.
- **Her fault:** she has been right for so long that she has stopped explaining herself. The old families remember that she agreed to the veterans at the count's table and told them afterward. The veterans' families see that she's from an old family herself. Each half thinks she favors the other, and she finds that insulting, so she won't deny it.
- **What she wants:** for the village to settle the clay question without her, because she won't always be asked.
- **How she talks:** short sentences and plain orders, with no softening. She asks a question once and waits.
  - *"You've got hands. Hold this."*
  - *"I've heard it. I heard it from his father, too."*
- **With the player:** she judges people by whether they're useful, and says so.
- **Three topics:** the straight street and why every house is the same age (place); why she has no desk (personal); how long she has been head (personal).

### Emeric Maddern, flax grower

- **Looks:** a human of sixty-eight, tall, thin and upright, with pale, lined skin, a high forehead, light blue eyes and a neatly trimmed white beard. His coat is good blue linen, brushed and buttoned to the neck.
- **Background:** the Madderns have grown flax here longer than anyone can remember. He was thirty-seven when the village burned, with a new barn his father had just finished. His father was well looked after in Dunmow that winter, but he was old, and he died there without seeing home again. The count's court paid for the barn in full. Emeric built it again, and has the best fields in the village.
- **Personality:** courteous, careful and stiff. He's generous in private: he lends his cart and his seed to anyone who asks, from either half. He never mentions it, and then he's hurt that nobody else does either.
- **His fault:** pride. He was paid fairly and he knows it, so he feels he has no right to complain. But the village he grew up in never came back. A bigger one was built where it stood, and half of it was strangers. He has never told a single one of them how he feels, and it comes out as coldness.
- **What he wants:** to hand the fields on whole. His daughter married a digger's son, and he doesn't know what she'll do with them.
- **How he talks:** complete, formal sentences. He uses people's titles and surnames, even when he's angry. The angrier he is, the more polite he gets.
  - *"Master Loomis is entitled to his opinion. I would ask him to hold it somewhere other than my field."*
- **With the player:** he's a good host to strangers and answers everything properly. He warms to anyone who asks about the flax itself.
- **Three topics:** what flax does to a field and why it can't share one with a pit (place); his coat, woven from his own flax (personal); his daughter (personal).

### Tobiah Loomis, who speaks for the diggers

- **Looks:** a human of twenty-nine, of middle height and thickset, with dark brown skin, a shaved head, a short black beard and a wide, open face. His voice is bigger than he is. He wears a sleeveless leather jerkin in most weathers.
- **Background:** born in Reedmere the year after the war. His father was one of Dunmow's foot soldiers, and was promised a house and a living. He got both: the clay paid well for twenty years. His father dug until he died, four years ago, and by then the good pits were nearly empty. Tobiah has two small sons.
- **Personality:** warm, quick and impatient. He knows everyone's name and everyone's children. He says what he feels the moment he feels it, and apologizes just as fast.
- **His fault:** he makes promises to the other diggers before he knows whether he can deliver them.
- **What he wants:** ten more years of clay, so that his boys can grow up here instead of leaving for Dunmow.
- **How he talks:** he runs on, breaks off and starts again, and he uses his hands. He calls everybody by first name, Emeric included, which Emeric can't stand.
  - *"No, listen. Listen. That pit's got two summers in it. Two. And then what, we dig up the street?"*
- **With the player:** friendly at once, and trying to win them over within a minute.
- **Three topics:** why the old pits are part of the lake now (place); his father, and what the clay used to pay (personal); his sons (personal).

### Dorrit Pottle, innkeeper of the Dry Step

- **Looks:** a tiefling of twenty-four, taller and broader in the shoulder than most of her guests, with dusky violet skin, a round, open face, wide golden eyes, and small horns that curl close to her head. Her thick black braid reaches her waist. Her voice is so soft that people lean in to hear it. She wears a yellow dress with the sleeves pushed up, and an apron.
- **Background:** her father was a veteran who dug clay, and her mother was a cook at the inn. A fever took them both when she was six. Perpetua had no children, and simply never sent her home. She has cooked since she could reach the table. Perpetua handed her the inn last spring.
- **Personality:** anxious, kind and exact. She plans for things that never happen, and remembers what every guest ate and whether they finished it. She doesn't know how good her cooking is, and thinks that people are being polite.
- **Her fault:** she can't say no. She has given her own bed to a guest twice this autumn.
- **What she wants:** to change one thing about the inn without asking permission. She hasn't decided which.
- **How she talks:** quietly and quickly. She apologizes before anything has gone wrong, and ends her sentences with a question.
  - *"It's only stew, I'm sorry. There's bread as well. Is the bread all right?"*
- **With the player:** nervous of him at first, and steadier each visit. A real compliment stops her talking altogether.
- **Three topics:** the doorstep that has never flooded (place); how long she has had the inn (personal); the old woman by the fire correcting her (personal).

### Perpetua Pottle, who says she has retired

- **Looks:** a halfling of seventy-nine, tiny and round, with rosy, deeply wrinkled skin, bright black eyes and a cloud of white curls. She sits in a cushioned chair by the hearth in a red shawl, with her feet on a stool.
- **Background:** innkeeper for forty-six years. When the village was emptied she loaded her pots onto a cart before her clothes. She couldn't bear being a guest, so within a week she was cooking in the count's own kitchens, for the village and half the garrison. His cook never forgave her. The Dry Step was the first building to go back up. She served the first meal in it before it had a roof.
- **Personality:** loud, loving and certain. She has an opinion on everyone's marriage. She feeds people whether they're hungry or not, and she's proud of Dorrit past all reason, but only tells other people.
- **Her fault:** she can't stop running the place. She corrects Dorrit in front of guests and thinks that she's helping.
- **What she wants:** to see Dorrit manage without her, and also to be needed.
- **How she talks:** loudly, in statements. She calls everyone "love", answers questions that were put to somebody else, and starts stories in the middle.
  - *"More salt, Dorrit! Sit down, love, you're thin. She makes a better stew than I ever did, don't tell her."*
- **With the player:** he's fed, questioned and told what he's doing wrong with his life.
- **Three topics:** the first meal in the new inn, before it had a roof (place); the winter she took over the count's kitchens (personal); how she came to raise Dorrit (personal).

### Bertrand Hythe, who buys flax for Dunmow's weavers *(saved for a quest)*

- **Looks:** a human of forty-four, slight and narrow-shouldered, with olive skin, a long nose, thinning brown hair combed flat, and very clean hands. He wears a fitted dark green coat and carries a scented handkerchief.
- **Background:** a weaver's son from Dunmow who turned out to have a better eye for flax than for weaving. He has taken the same room at the Dry Step for twelve autumns. He lives alone in the city.
- **Personality:** precise, fussy and honest. He complains about the smell, the damp and the bed. He has never once asked for a different room.
- **His fault:** he's lonely and won't admit it, because he thinks of himself as a man who puts up with Reedmere for his work.
- **How he talks:** in lists of complaints, exactly worded, in a dry and serious voice. He doesn't know when he's being funny.
  - *"The window sticks, the pillow is damp, and I believe the smell is worse than last year. I'll have the same table, please."*

### Halvard Kestle, a regular *(saved for a quest)*

- **Looks:** a human of sixty-one, big and slow-moving, with ruddy skin, pale grey eyes, long grey hair tied back, and a full beard. He wears an old riding coat with the badge taken off.
- **Background:** one of Gault's riders, given a house by the water after the war. He digs less than he used to and drinks a little more. Everyone knows he rode in the pursuit, and the village is proud of it.
- **Personality:** gentle, patient and hard to draw out. He mends children's toys. He leaves the room when anyone tells the story of the pursuit.
- **How he talks:** a few words at a time, after a pause. He would rather ask about the player than answer.
  - *"Long ride? ... Sit by the fire, then. I've had my turn."*
- **Writer's secret, not to be hinted at in any scene until its quest is designed:** he killed men who had thrown down their weapons, and he has never told anyone.

## First visit to the Flax Hall

Emeric and Tobiah are on either side of Ysanne's bench, arguing over her head about one field. Neither can hear the other properly over the beating. Ysanne doesn't judge it. She hands each of them a bundle of flax and tells them to work while they talk, and the argument slows down. The player can say what he thinks or stay out of it.

Nothing is settled and no quest starts. It shows the player both sides and how she runs the place. Oatcroft's village head decides a complaint on the first visit, so this one shouldn't.

## Pictures

Reedmere needs its own art now that its lore is written. Wanted, each by day and by night from the same view: the hub and map tile (`Reedmere_Day/_Night`, **done 2026-12-24** and used by the map tile) and the Clay Landing (`Reedmere_Landing_Day/_Night`, **done 2026-12-24**, used by its scene). The old flooded pits hardly show in the landing's picture, so the scene says that they are under the lake now. One picture of the Flax Hall's inside would be worth having, since no shared hall looks like a working barn. The inn can use the shared village inn, and the stable the shared village stable.

One picture serves every season, so the fields shouldn't be in flower and the ground should be dry (`BACKDROP_ART_WORKFLOW.md`).

## Lore to change when this is built

- **The war's route and battlefield** go into the lorebook's Grey Rising entry: down the old road past Reedmere, and beaten on the grass northeast of it. The entry doesn't say today.
- **The Western Vale entry** has Harwick in the north and Hartwell in the south. On the map it's the other way round. This is wrong whether or not Reedmere is built.
- **"Two northern marcher castles"** (the Western Vale and House Gault entries): Carrowmark is on the Vale's eastern edge and Dennholt is in the south.
- **What the player can learn:** everyone in the village knows that the count burned it and who lit the first house. The lorebook entries for Reedmere and its people should wait until the player has been told.

## Build order

1. Pictures for the hub and the landing (done)
2. Hub and Clay Landing, from the draft `drafts/reedmere_street_and_landing.md` (done 2026-12-24)
   - The hub's menu lists only what exists. Each new place adds its button in `reedmere.txt` `rm_menu`, its shut version, and its own line back to the street.
   - The Flax Hall also adds the Town card (`tools/gen_city_settlements.js`; it needs a notice board, so it couldn't come with the inn), the notice board's `rm` entry in `contracts-data.js`, and the map's shortcut buttons in `overworld.txt`.
   - The Flax Hall's first visit needs lines for a player who has already met Tobiah at the landing (`met_tobiah`)
3. **Done (2026-12-24).** The Dry Step (`dry_step.txt`), from the approved draft `drafts/dry_step.md`, with its map shortcut
4. The Flax Hall, from an approved draft
5. Market
6. A first quest, designed afterward

## Decided

- No paid day's work in the first build.
- One worn milestone is left on the old north road, in the grass past the last house. It has no story attached.
