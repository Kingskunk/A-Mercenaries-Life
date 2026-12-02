# Sable and Brinna: Backstories (draft for approval)

Sable and Brinna are the two named women at Widow Corve's on Lamp Stair in Dredge-End (`port_valen/port_valen_dredge_end.txt`, `rp-data.js` `sable` and `brinna`). The AI has one parent line and one opinion for each, taken from the two talk options downstairs (`sable_talk_1/2`, `brinna_talk_1/2`). This gives them the same three layers as Clara and Vera.

**What already exists, and is kept:**
- **Sable:** her mother worked the grain-loft drying racks in Civic Heights. Sable learned her balance running the rafters, and she prefers Dredge-End's honest wage to the Patrician Quarter's "legal writs".
- **Brinna:** her father was a smith in the highland foothills, and she grew up on the bellows. She loves the music and the quiet hours by the hearth.
- **Widow Corve** is never seen and never named. Both women keep it that way.

## The trust counter (new, needs your call)

Neither woman has a nights counter, and there is no mood roll, since it's a paid house. I propose `sable_visits` and `brinna_visits`. Each goes up by one when the player goes upstairs with her (the private chamber or the whole night, written or roleplay), **at most once per week**, using the same week sum as Clara's `cm_week`.

The private layer opens at **4**, the same as Clara and Vera. That means a regular who has come back over a month or more. With a daily count, a player could buy it in four days for four silver.

## Sable

### Layer 1: Open (she says it freely, in few words)
- **Where she's from.** She was born in Civic Heights, in the grain lofts. Her mother, Elowen, still works the drying racks there. Sable worked them too, from about age ten.
- **Her age.** She's older than she looks and won't say by how much. "Old enough to stop counting, young enough to be asked."
- **What she wants.** A leasehold of her own: a narrow house where she sets the terms and nobody sees her face unless she wants them to. She admires the Widow precisely because nobody knows who she is. She is saving.

### Layer 2: Shared when asked (her past)
- **The Patrician Quarter.** At twenty-odd she went into service as a lady's maid in a merchant house there. The merchant's son took a garnet brooch to pay a dice debt. When it was missed, the house dismissed Sable by writ, without her wages and without a hearing, and the son was never questioned. That's the "legal writ" she means. She came down the hill to Dredge-End the same week.

### Layer 3: Private (`sable_visits >= 4`)
- **What her mother believes.** Elowen thinks Sable keeps the tally books for a chandler on Lamp Stair.
- **The rest days.** Every rest day, Sable climbs the hill in a plain grey dress, carries her mother's flour sacks, and lies about the chandler. She has done it for years. It's the only lie she tells, and the only one she can't stand being caught in.
- **How it comes out.** She says it quietly, as if it costs nothing, and watches to see whether the player laughs.

### Opinions and habits
- **Brinna:** too loud and too kind, and Sable would cut anyone who hurt her.
- **The bard:** plays better drunk.
- **The lightermen:** honest drinkers and dishonest gamblers.
- **The Patrician Quarter:** thieves with stationery.
- **Habits:**
  - She sits with her back to a wall and counts the doors.
  - She never drinks the spiced wine she serves.
  - She walks along the top of the seawall rail when no one is watching.

## Brinna

### Layer 1: Open (she says it freely, laughing)
- **Where she's from.** A forge hamlet in the Coldspine foothills, a day's walk below Redvein's iron. Her father, Tolan, a human smith, raised her at the bellows. Her mother, Urza, came down from the high passes, stayed four winters, and went back up when Brinna was three. Brinna doesn't remember her face, only that she was bigger than the door.
- **How she came south.** At eighteen she came down with the ore wagons. She hauled cargo as a porter on the Port Valen quays, then kept the peace at a dice cellar, then came to Corve's. "Pouring wine beats breathing coal smoke," as she already says.
- **What she wants.** A small taproom of her own with a good hearth, a bard who's paid on time, and no knives at the tables: the quiet hours, made permanent. She is saving.

### Layer 2: Shared when asked (her past)
- **Why she left home.** Her father remarried when she was fifteen. His new wife and the hamlet treated a half-orc girl as hired muscle: useful for the sledge, never asked to the harvest dance. Her father is a good man who didn't argue with them, and she has forgiven him for most of it.

### Layer 3: Private (`brinna_visits >= 4`)
- **The quays.** On the quays, a porter boss named Dace was dragging a young girl off toward the warehouses. Brinna hit him once, and he never got up. The lightermen swore it was a fall from a crane chain, and the watch took their word. She knows otherwise.
- **Why she's careful.** It's why she's careful with her strength even when she forgets herself, and why her grip sometimes loosens all at once. Part of why she's so warm with people is that she's still paying for it.
- **How it comes out.** She tells it without crying and without excuses, then asks the player outright whether they think less of her.

### Opinions and habits
- **Sable:** the cleverest woman in Dredge-End, who needs someone to make her laugh once a day, so Brinna does.
- **The bard:** she'd marry his lute.
- **The Gilded Scales' dock clerks:** they weigh cargo honestly and porters' lives cheaply.
- **Redvein:** good iron and a bad place to be a girl alone.
- **Habits:**
  - She hums along with the lute, flat.
  - She tests chairs before she sits.
  - She reads a lamp flame the way she reads hot iron.

## Profiles
Both already have a full profile, rough edge included, so neither changes. Brinna's "Heavy-Handed & Intense" now has a reason behind it, from her Layer 3.

## Changes when approved
1. Add `sable_visits`, `brinna_visits`, `sable_visit_week` and `brinna_visit_week` to `startup_parts/41_gear_shop_and_companion_state.txt`.
2. Count them on the eight upstairs buttons in `port_valen_dredge_end.txt`, at most once a week.
3. In `rp-data.js`, add the three layers to each woman's `npcKnowledge`, with Layer 3 gated on her counter.
4. Update the Corve play scripts if any of them check variables. Then run lint, quicktest, the Corve play scripts, and the offline prompt previews.
