# The End of the Lane (Pellam farm, Phase 1): quest plan

Status: **built 2026-11-30** (`timbermouth/barleycross/pellam_farm_deal.txt`, `pellam_farm.txt`, `startup_parts/67_pellam_farm.txt`; 22 `pf_*` play scripts in `story/timbermouth/`). Parent plan: `Resources & Quest/FARM_PLAN.md`, Phase 1. The scenes are the source of truth; this file keeps the design.

**Changed in the build (the designer's answers, 2026-11-30):** no name beat (Merel already knows the player's name); the work option is patching the worst gap in the hedge, not sowing a row, so the first visit reads right in any season; the farm is a sidebar Town card route ("The Pellam farm", shown once owned); the deadline is 30 days, the sister stays unnamed, the farm has its own backdrop pair (`Wallpaper/Pellam_Farm_Day.png` / `_Night.png`, key `pellam_farm`, gen-image 2026-11-30; the loft uses `generic_farm_hayloft`, the Hall signing `generic_village_gathering_hall`); no roleplay pass (the designer reviews the built text).

## 1. Summary

After *Word of Aldis Pellam*, Merel puts the farm up for sale. A land buyer from Timbermouth has offered a low price for all of it. The player can buy a half share instead, so Merel and Linnet stay and Merel runs the farm. The deal is witnessed by Wenna Hart at the Gathering Hall. If the player does nothing before the buyer returns, the farm is sold and Merel leaves.

- **Quest id:** `pellam_farm_deal`. Sidebar title: *The End of the Lane*.
- **Counts toward the level-up pool:** yes, on `pf_owned`.
- **Reward:** the half share, a straw bed in the loft over the byre, and the farm as a place. No coin.

## 2. Money (consistent with FARM_PLAN §14)

- The whole farm is worth about **45 gold**. The Timbermouth buyer offers **30 gold** for all of it, and Merel knows it is low.
- Merel owes Wenna Hart **5 gold** for seed and the funeral.
- **Half share = 20 gold, plus clearing the 5 gold debt = 25 gold.**
- With `bc_wenna_goodwill` (the pouch returned), Wenna lets the debt go: **20 gold**.
- Paid once, at the Gathering Hall, through `economy currency_add`, behind the once-only guard.

## 3. Discovery (no NPC singles the player out)

- **The notice:** from **14 days** after `peddler_stage = "resolved"` until the quest ends, the Barleycross notice post carries:

  [i]"FOR SALE. The Pellam farm at the end of the Lane: house and byre under one roof, the strip of field behind it, and grazing on the common. Ask at the house. M. Pellam."[/i]

- **The lane:** in the same window, the lane gets a plain option, *"Walk down to the Pellam farm at the end of the lane."* It is there whether or not the player has read the notice, since the player already knows the house.

## 4. The spine

### Beat 1: the farm gate (first visit after the notice, ~10 min walk)

[b]◈ THE PELLAM FARM[/b]

Place layer (fixed, reused for the farm place later):

> A small farm closes off the far end of the lane: a low farmhouse with a byre under the same roof, a strip of field running back behind it to a gapped hedge, and a yard with a handcart and a stack of hurdles. Wooden drying frames lean against the house wall, hung with wisps of fern and pale root, and a bench by the door is worn smooth by sitting.

The first time only (by day):

> A man in a good town coat is walking the edge of the field with a knotted cord, counting the knots under his breath as he goes. Merel Pellam stands at the corner of the house with her arms folded and watches him do it. When he reaches the gate he rolls up the cord, touches his hat to her, and says, "End of the month, Mistress Pellam. The offer won't go up." He nods to you on his way past and walks off up the lane.
>
> Merel looks at you for a moment. "You again," she says. Her voice is warmer than the words.

(By night the buyer is absent: Merel answers the door and the beat starts at "You again".)

Then her talk menu. Topics, each used once:

1. **"I saw the notice on the common."** (always first, unlocks the rest)
   > "Then you know how it ends." She nods at the field. "Half of it's sown. I can't plough, sow and reap a strip on my own with a girl at my skirts, and I owe Wenna Hart for the seed in the barn and the coffin we didn't need. My sister has a bed for us, down the river."
2. **"Who was the man with the cord?"**
   > "He buys land for a man in Timbermouth who has half the strips south of the common already. Thirty gold for all of it." Her mouth goes thin. "It's worth half again, and he knows I know. He'll take the field and pull the house down for the stone."
3. **"What would the farm need to keep going?"**
   > "Hands at harvest. A plough of our own, so I'm not begging a neighbour's. The hedge mended before someone's cow finds the gap. And coin to see us to harvest." She shrugs. "A man, Aldis would have said. A man and a bit of luck."
4. **"Offer to buy into the farm so she can stay."** → Beat 2. (Shown after topic 1.)
5. **"Wish her well and walk back up the lane."** (leaves; the offer stays open until the deadline)

The deadline starts on this first visit: `pf_offer_day = campaign_day`, **30 days**.

### Beat 2: the offer (talk, no time)

> "What if you didn't sell all of it?" you say. "Sell me half. You stay, you run it, and we split what it makes."
>
> Merel stares at you. Behind her, the girl has come to the doorway with a hen tucked under one arm, listening.
>
> "I never even asked your name," Merel says at last.
>
> "${name}."
>
> "${name}." She tries it out, then looks back at the field. "Half is twenty gold. Wenna's five on top of that for the seed, so twenty-five." *(With `bc_wenna_goodwill`: "Wenna came by after you brought the pouch. She says the seed's forgotten. So twenty.")* "And hear this part. I don't work for you. I work the land, you put in coin and come round when you come round, and we split what's left after the hands are paid. Half each."

**The obstacle: earning her trust in the deal** (one try, three approaches plus a plain yes). The result sets `pf_trust`, which the later lover gates read (FARM_PLAN §11). Every route ends in the partnership; the roll decides how warily she enters it.

| Option | Check | Success | Failure |
| --- | --- | --- | --- |
| "Tell her plainly what you'd want and what you wouldn't." | Persuasion (CHA) DC 12 | `pf_trust 2`. She agrees and offers her hand. | `pf_trust 0`. She agrees, but wants it all in Wenna's book, word for word, and her hand stays at her side. |
| "Ask her what she'd lose if she left." | Insight (WIS) DC 12 | `pf_trust 2`. She talks about the field Aldis cleared, then agrees. | `pf_trust 0`. She hears it as prying and answers shortly. |
| "Take off your ${cloak_prose} and help her finish the row she was sowing." [~1 hour] | Athletics (STR) DC 12 | `pf_trust 2`. A row done properly; she watches the furrow, not you, then agrees. | `pf_trust 0`. The row wanders; she re-sows it behind you without a word and agrees anyway. |
| "Agree to her terms as they stand." | none | `pf_trust 1`. | — |

> *(Cloak line uses `${cloak_prose}` per the worn-item rule, or a neutral "roll up your sleeves" if the player wears none. To check at build.)*

Then she names what happens next:

> "Bring the coin to the Hall when you have it, and Wenna writes it in the village book. The man with the cord comes back at the end of the month." *(If the player already holds enough coin, the menu offers going to the Hall now.)*

`pf_stage = "agreed"`.

### Beat 3: the Gathering Hall (by day, ~30 min)

Reached from the farm ("Walk up to the Hall with Merel to settle it") or from the Hall itself while `pf_stage = "agreed"`. Needs Wenna on her bench (Morning to Afternoon) and the coin.

> Wenna Hart hears the two of you out on the bench, pipe between her teeth, and then takes you inside to the board. She finds the Pellam line among the household papers, wets her pen, and writes beneath it in a small round hand. Merel signs with her name; you sign beside it.
>
> *(Goodwill:)* "The seed's forgotten," Wenna says without looking up. "I said so and I meant it."
>
> You count the coin onto the trestle. Wenna checks it, slides it to Merel, and blows on the ink.
>
> "There," she says. "Half a farm. Don't let her do all the work."

[b][💰 Paid: 25 Gold Crowns][/b] (or 20)

`pf_stage = "owned"`, `pf_owned = true`, quest resolved.

### Beat 4: back at the farm (same day, the first visit as partner)

> Merel walks you back down the lane and round the side of the house to the byre. A ladder goes up through a square hole into the loft, where the hay smells sweet and dry under the thatch.
>
> "Your bed, when you're here," she says. "It's straw, but it doesn't leak."
>
> The girl has followed you in. She looks you up and down with her father's grey-blue eyes. "Are you going to go in the forest and die too?"
>
> "Linnet," Merel says.
>
> *(Player's answer, one short choice: a promise, a joke, or the truth, "I can't promise that." Each gets one line back from Linnet. No stat effect; flavor only.)*
>
> Linnet considers that, then goes back out to the hens.

`met_linnet = true`.

### The losing ending: the farm is sold

If `campaign_day >= pf_offer_day + 30` and the farm is not owned:

- `pf_stage = "sold"`, quest closed as failed.
- The lane: the Pellam farm option is gone. One rotating lane line (by day): *"At the end of the lane, a work crew is pulling the thatch off the old Pellam house, and a new hedge line has been staked across its field."* After 30 more days: *"The end of the lane is all one long field now, ploughed straight through to the next farm's hedge."*
- Wenna, once, if the player visits the Hall: *"Merel went down the river to her sister's. She asked me to say she was glad of the pouch."* (pouch variant) / *"...She said to tell you she was grateful for the word about Aldis."*
- The notice post: the sale notice is gone.

## 5. The farm as a place (Phase 1 portion)

New file `timbermouth/barleycross/pellam_farm.txt`, reached from the lane when `pf_owned`.

- **Layers:** place (Beat 1 paragraph), sky (outdoors, full weather and ground memory), yard life by hour: a rotating pool of 4 to 6 vignettes of Merel and Linnet at work (by day) or the house shut up (by night). Described, never quoted.
- **Menu (Phase 1):**
  - *Climb to your bed in the loft over the byre.* Sleep and train, as the lane's hayloft, but free and permanent. Shared-bunk rules (no basin).
  - *Draw water at the yard well.* `fresh_water_page`.
  - *Walk back up the lane.*
  - Phase 2 adds Merel's report, collecting the share, and the Holdings panel.
- **Waiting:** allowed. **Cooking:** not in Phase 1 (the farmhouse hearth could be a later unlock).

## 6. Variables (`startup_parts/67_pellam_farm.txt`)

| Var | Use |
| --- | --- |
| `pf_stage` | `"none"` → `"offered"` (first farm visit) → `"agreed"` → `"owned"`, or `"sold"` |
| `pf_offer_day` | Day of the first visit; the deadline is +30 |
| `pf_owned` | Success flag, set once, never cleared (level-up pool) |
| `pf_trust` | 0 to 2 at the deal; later beats add to it |
| `pf_asked_notice`, `pf_asked_buyer`, `pf_asked_needs` | Talk topics used up |
| `pf_buyer_seen` | The buyer beat has played |
| `pf_farm_seen` | First visit to the farm as a place |
| `met_linnet` | Linnet introduced |
| `pf_sold_wenna_told` | Wenna's one line after a sale |

## 7. Registration (CONTENT_WORKFLOW §1.4, §3.3)

- `compile.js`: `verifyFileName` for `pellam_farm_deal.txt` and `pellam_farm.txt`.
- `quest-data.js`: the quest entry, spoiler-free, place and goal by stage.
- `QUESTS.md`: a row.
- `character_progression.txt`: `count_finished_pellam_farm` in `refresh_quests_finished`.
- `notice_board.txt`: the sale notice (`nb_farm_sale_open`).
- `lane.txt`: the farm option (both before and after the deal), and the sold lines.
- `green.txt`: the Hall option while `pf_stage = "agreed"`, and Wenna's one line after a sale.
- Lorebook: Merel's entry gains stage paragraphs; a new **Linnet Pellam** people entry (unlocked by `met_linnet`); the Barleycross entry gets a gated paragraph about the Pellam farm.
- `names-data.js` RESERVED: Linnet.
- Scenery: see open question 4. The loft uses the existing `generic_farm_hayloft`.
- `gen_city_settlements.js`: whether the farm gets a sidebar route (open question 5).
- `dev_hub.txt`: a setup option.
- `test_water_fill_locations.js`: the farm well.

## 8. Play scripts

1. Notice shows after 14 days; not before.
2. First farm visit by day (buyer beat) and by night (no buyer).
3. Each trust approach, success and failure (forced dice), plus the plain yes.
4. Pay at once at the Hall: 25 gold; with goodwill, 20 gold. A refresh never charges twice.
5. Short purse: agreed, then pay on a later visit.
6. Deadline passes: sold; lane, notice and Wenna lines.
7. Beat 4: each of Linnet's answers.
8. The farm place: loft sleep, water, way back.

## 9. Open questions for the designer

1. **The deadline:** 30 days from the first visit to the farm. Enough to raise 20 to 25 gold, or longer?
2. **The trust check:** fine as the deal's obstacle, with the plain "agree" as a no-roll route? Or should the deal itself be able to fail on a bad roll?
3. **Merel's sister** lives "down the river", unnamed. Name and place, or keep vague?
4. **Backdrop:** a new `pellam_farm` day/night pair with gen-image (the farm's own picture), or reuse `village_green` for now?
5. **Sidebar:** should the farm get a Town card route (like the inn) once owned, so the player can travel there from the sidebar?
6. **A roleplay pass** on Beats 1, 2 and 4 before code, as the workflow asks for dialogue choices: you play the player, I play Merel and Linnet. Want to do it?
