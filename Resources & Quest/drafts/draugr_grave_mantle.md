# The Draugr's Grave-Mantle · Playable Draft (2026-12-15, built the same day: `grave_mantle`, `combat.txt player_fortitude_check`, `deep_ashstone_barrow.txt dab_r5_take_mantle`)

Play this from the Story Boards server (`/draft#file=drafts/draugr_grave_mantle.md`). The draugr in Room 5 of the Deep Ashstone Barrow (`dab_r5`) now wears a burial mantle. When he falls, the player can take it off him. Worn, it gives the player the draugr's own Undead Fortitude once a day. This takes the place of the magic item the chest was meant to hold. The chest keeps its coin and the two empty Soul Gems.

## The item

| Field | Value |
| --- | --- |
| id | `grave_mantle` |
| Title | Draugr's Grave-Mantle |
| Name in prose | grave-mantle |
| Slot | cloak (`kind: "cloak"`, `magic: true`) |
| Weight | 4.5 (the same as the wool cloak) |
| Weather | `cold: 60, wet: 25, heat: -15`, the same as the wool cloak: old and heavy, but no winter cloak |
| Price | retail 1000, pawn 35, the same as the Sustaining Belt, until the gear pricing review settles magic items |
| Hint | Once a day, when a blow drops you to 0 HP: a CON save (DC 5 + the damage) leaves you standing at 1 HP |
| Blurb | A long burial mantle of heavy dark wool, worn thin at the hem, fastened with a clasp of black iron. A fine white frost lies along every fold and never melts. |
| Dossier line | Dark burial mantle, frost along the folds; once a day it holds you up when a blow should drop you |
| Icon | needs its own picture: the prompt is at the end |

## The rule

- **When:** a blow, a spell or any damage would drop the player to 0 HP in a fight, while he wears the mantle and hasn't used it today (`grave_mantle_day` is not today's `campaign_day`).
- **The save:** a Constitution save against 5 + the damage taken. A success leaves him standing at 1 HP. A failure lets him drop, as he would have anyway.
- **Beaten by:** radiant damage, or a critical hit against him. Then it doesn't roll at all, and it isn't used up.
- **Used up:** once it has rolled, pass or fail, until the next day.
- **Every source counts:** an enemy's attack or spell, bleeding, burning, a burning web and an enemy's Armor of Agathys. Those are the five places the player loses HP (`resolve_enemy_attack`, `combat_player_bleed_tick`, `combat_player_burn_tick`, `foe_web_burn_check`, `enemy_agathys_bite`).
- **Non-lethal fights:** it doesn't work. Losing a brawl isn't dying, and he goes down as usual.
- **Fights where he can't die (he's rescued instead):** it works there too. A success keeps him in the fight at 1 HP, so the rescue check (which fires at 1 HP or less) has to skip the page the mantle held him up.

## Engine plan

- **A shared check:** `player_fortitude_check dmg type crit` in `combat.txt`, the player's twin of `enemy_fortitude_check`. Each of the five damage sites calls it right after the HP write and before its own "dropped" test, and adds the line it gives back to that site's damage banner.
- **Stored per page:** the result is kept with the page id, so a refresh shows the same roll and doesn't roll again.
- **New variables:** `grave_mantle_day` and the page lock, in `startup_parts` and `mygame.js`.
- **Gear:**
  - the catalog entry goes in `tools/gear_catalog.json`, then run `gen_gear.js`
  - the icon goes in `gen_item_icons.js`, then run it
  - add an `ID_ICON` entry in `inventory.js`
- **The barrow:**
  - **Intro line:** the draugr's line gains the mantle.
  - **Room menu:** a new button on `dab_r5_menu`, "Take the mantle off the draugr. [~5 min]", once he's dead (`dab_r5_mantle`).
  - **Remove:** the "a magic item is still to be chosen" note.
- **Play scripts:**
  - taking the mantle
  - the save holding him up against an enemy's blow, and again against a burn tick
  - a failed save
  - a critical hit beating it
  - the once-a-day limit
  - a non-lethal fight where it does nothing

## Choices made here, for the designer to change

- **He has to take it off the body.** It's a button, like the chest and the gem, not handed over the moment the fight ends.
- **A radiant blow or a critical hit doesn't use it up**, since nothing happened.
- **It does nothing in a brawl.**
- **The draugr's own save and the mantle's are the same rule**, so the fight teaches the player what the mantle will do before he ever wears it.

```play
let name = Rowan

# start
[b]THE DRAUGR'S GRAVE-MANTLE · PLAY DRAFT[/b]

- Climb the bridge to the standing stones -> intro
- Skip to the fight, with the mantle on -> fight_menu

# intro
[b]◈ THE STANDING STONES[/b]

The bridge rises in short, wet steps, and spray from the waterfalls drifts across it. At the top, the rock is flat and pale, and the roar of the water fills your ears.

You're halfway to the chest when the stone cracks straight across. A hand comes up through the crack, then an arm, and something pushes the broken halves apart and sits up. It's a dead man in rusted mail under a long, dark mantle, his skin dried tight and brown over the bones, and his eyes burn a cold blue. Frost glitters along the folds of the mantle as he moves. He reaches down beside him, comes up with a long, notched sword, and steps out to meet you.

- (The fight plays out) -> won

# won
The blue light goes out of the draugr's eyes, and this time he stays down.

Every bone of the skeleton warriors he called crumbles into grey dust.

- Take the mantle off the draugr. [~5 min] -> mantle
- Open the wooden chest. [~5 min] -> chest

# chest
The wood has gone soft with the damp, and the lid comes up with a creak. Inside there's a heap of old coins, dark with age, and a bundle of rag that falls apart as you lift it.

(The chest goes on as it is now: the coin and the two empty Soul Gems.)

- Take the mantle off the draugr. [~5 min] -> mantle

# mantle
The draugr lies on his back beside the broken slab, with the mantle spread under him. It's heavy, dark wool, worn thin at the hem, and fastened at the throat with a clasp of black iron.

You have to roll him onto his side to work it free. He's lighter than he looks, like a bundle of sticks in a sack.

You shake it out, and the frost along the folds stays where it is. You brush at it with your hand. The cloth underneath is dry, and it's no colder than any old wool, but the frost is still there when you take your hand away.

You swing it round your shoulders, and it settles as if it was cut for you. For a moment you feel what sat him up out of that slab. It isn't strength. It's something much more stubborn than that.

[b][🧥 Found: Draugr's Grave-Mantle][/b]

- Later, in a fight, with the mantle on -> fight_menu

# fight_menu
A bandit's axe is coming down, and you've only got a few hit points left. How does it land?

- An ordinary blow for 9, and the mantle holds (DC 14) -> save_ok
- An ordinary blow for 9, and the mantle fails (DC 14) -> save_fail
- A critical hit -> crit
- The same blow, the next time that day -> spent

# save_ok
The axe bites deep into your shoulder.

[b][🩸 Bandit Hits: 9 damage | HP: 0 / 24][/b] [b][🧥 Grave-Mantle: you make a Constitution save (DC 14, total 17) and keep standing with 1 HP][/b]

By rights that should have put you down. Instead the cold in the mantle closes round you like a fist, and you're still on your feet.

- Again -> fight_menu

# save_fail
The axe bites deep into your shoulder.

[b][🩸 Bandit Hits: 9 damage | HP: 0 / 24][/b] [b][🧥 Grave-Mantle: you fail a Constitution save (DC 14, total 8)][/b]

(He drops, as he would have without it: death in a fight he can die in, rescue in one where he can't.)

- Again -> fight_menu

# crit
The axe comes down clean, and nothing could stand up to a blow like that.

[b][🩸 Bandit Hits (Critical): 15 damage | HP: 0 / 24][/b] [b][🧥 The Grave-Mantle can't hold you up against that blow][/b]

(He drops. The mantle wasn't used, so it still works later that day.)

- Again -> fight_menu

# spent
[b][🩸 Bandit Hits: 9 damage | HP: 0 / 24][/b]

(The mantle already held him up today, so nothing happens and he drops.)

- Again -> fight_menu
```

## Icon prompt

> A long burial mantle of heavy, dark charcoal wool, loosely folded, its hem worn thin and frayed, fastened at the top with a round clasp of black, pitted iron. A fine white frost lies along every fold and glints faintly cold blue. Painted fantasy game inventory icon, the item centred on its own, soft painterly style, dark plain background, no text, no border, no person.

Save it as `ICONS/Generic/Grave_Mantle.png`, or tell me the name you use.
