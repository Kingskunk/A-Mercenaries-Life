# Content Workflow

Checklists for adding content to the game. Each one lists what to decide, which files to touch, which tools to run, and which checks must pass before the work is done.

A checklist names the steps. The rules for how to write each step are in the files it points to. Rules are cited by heading name, so they stay findable when a file is renumbered.

Sections:

1. A new place in a settlement (village, town or city district)
2. A new settlement
3. A quest
4. A named character
5. A shop or market
6. An item
7. An enemy or a fight
8. [Writing lore](#8-writing-lore)

Three things apply to every section:

- **Ask before inventing a decision.** Each section starts with what to decide. Those are the designer's choices. Invent detail freely (a smell, a price, a face) and say what was invented.
- **Edit the source, then run the tool.** A `.generated.` file or a `GEN:BEGIN` block is never edited by hand.
- **Finish with `git status --short` and `git diff --numstat`**, and account for every deleted line.

`GAMEPLAY_MECHANICS_RULES.md` is too large to read whole. Where a section says "search for", search that file for the quoted words.

---

## 1. A new place in a settlement

A place is one stop on a settlement's menu: an inn, a hall, a market, a workshop, a yard. The steps are the same for a village, a town and a city district. What changes with size is in the table at the end.

The example throughout is the Village Head's Hall in Oxworth (`web/mygame/scenes/hartwell/oxworth/village_heads_hall.txt`). Read it next to this list.

### 1.1 Decide before writing

Answer these with the designer. Each answer becomes a line of code in 1.3 or 1.4. The test for every one is whether the player would plausibly be allowed to do it there.

- Can the player wait here?
- Is there fresh drinking water?
- Can the player cook here? Is there an oven? What has to be true first (an inn's kitchen opens only after its keeper's quest)?
- Is this a place the player will return to, so the sidebar should be able to take them there?
- When is it open? What shuts it: the hour, the rest day, severe weather? In Stenmark there is no shared rest day: never close a shop for Hallowday by default, and give each shopkeeper their own closing day (`STENMARK_PLAN.md`, "Faith and rest days").
- Who is here? Staff and passers-by stay unnamed. A keeper or village head gives their name once.
- Is it indoors or outdoors? An indoor place gets one muffled weather line; an outdoor place gets the full sky layer.

Read first:

- `Resources & Quest/NARRATIVE_GUIDELINES.md`, "Environmental & Repeatable Prose".
- `Resources & Quest/QUEST_DESIGN_RULES.md`, "Settlements Outside Port Valen: Scale, Template & Shelter" and "Choice Design & Hub Presentation".

### 1.2 Create the scene file

One file per place, in the settlement's folder under `web/mygame/scenes/`. A later shop or quest then never edits the hub. Give every label the settlement's prefix (`ox_`).

The file holds, in this order:

1. **Entry label.** It charges the walk through the hub's own walk routine (`ox_walk_time`), sets the place's `_seen` flag, and prints exactly one `[b]◈ NAME[/b]` heading. The page banner reads that heading.
2. **Menu label** (`ox_hall_menu`), placed after the description, right before the `*choice`. The choices, with one plain exit: an option whose only statements are an optional `*set shop_open ""` and a `*goto_scene` to the hub's return label (`ox_return`). The sidebar's Town card needs that plain exit. **Everything that comes back to the place comes back to the menu label, never to the entry label** (see "Returning to a menu" below).
3. **Closed label** (`ox_hall_closed`). The heading, a short description of the shut place, then straight back to the hub. It costs no time, sets no `_seen` flag and offers no choices.
4. **Layers.** Place (fixed, printed in full once), sky, street. No people in the sky layer.
5. **Talk labels**, if someone here speaks. Each person gets a talk menu of their own (§4.2); the place's menu has one "Talk to <name>" option, hidden once their topics are used up. A name is hidden behind a `met_` flag until it is given. A line that would repeat on a later visit is described, not quoted again.

On the menu page, from the answers in 1.1:

```
*set wait_ok_page page_id          waiting is allowed on this page
*set fresh_water_page page_id      there is drinking water on this page
*gosub_scene crafting cook_site_set "<site id>"      the player can cook here
```

A cooking place also needs one branch in `cook_site_eval` in `web/mygame/scenes/crafting.txt`. That branch is the only place the site's rule is written: what unlocks it, and whether it has an oven.

**Returning to a menu.** An answer, a look-around or a finished talk never ends in a `*choice` with one option ("Step back from the platform.") that only goes back. That is a dead click, and it usually goes back to the top of the place too, reprinting the description and charging the walk-in again. Write the text, a blank line, then `*goto` the menu label, so the menu appears under the text on the same page. `node tools/lint_back_choice.js` (part of `lint_all.js`) flags every one-option back choice as an ERROR to fix at once; a rare deliberate one carries `*comment back-choice: ok <why>` on the line above its `*choice`. A sub-place with its own `◈` title (a stable court, a stall) returns with one line of the player walking back and a `*goto` to the room's menu label, so the page never prints two titles; a shut-place notice prints no title of its own and flows into the hub.

**Blank returns stop compilation.** Run `node tools/lint_blank_landing.js --check` to check the game without rebuilding it. A silent jump from a choice or page break to a bare menu fails the build. For a return from a side street, write one line about walking back before jumping to the main menu. Use `node tools/lint_blank_landing.js` to review all findings, including advisory banner-only pages. The existing routes in `tools/blank_landing_baseline.json` are tracked individually. When you fix one, remove its matching row as printed by the check so a regression will fail again.

Wrong:

```
  # Ask Hessa what Whitefold sends down the road.
    ...her answer...
    *choice
      # Step back from the platform.
        *goto wf_stone_yard
```

Right (the place's menu sends the player to her talk menu, and each topic returns there):

```
  # Ask what Whitefold sends down the road.
    *set wf_yard_asked_stone true
    ...her answer...

    *goto wf_hessa_talk_menu
```

The worked examples are `alderford/whitefold/fleecefold.txt` (`wf_fold_menu`, Nerin's and Edda's talk menus) and `alderford/whitefold/stone_yard.txt` (`wf_yard_menu`, Hessa's). Keep a `*page_break` only when the page holds something to read on its own (a notice, a board), never for an answer that a menu can follow. The full rule for when to break is QUEST_DESIGN_RULES.md section 3, checked by `tools/lint_page_break.js`. When a Town card route in `tools/gen_city_settlements.js` takes a step on the place's page, the step names the menu label; `node tools/gen_city_data.js` then regenerates the hidden copies, and `node tools/check_city_settlements.js` confirms the route.

### 1.3 Wire it into the hub

In the settlement's hub file (`hartwell/oxworth/oxworth.txt`):

1. **Hours routine.** One small routine that sets `<prefix>_ok_<place>` and `<prefix>_<place>_closed_reason` from the clock, the day and the weather flags. Call it from the hub's enter routine.
2. **Two buttons on the hub menu.** Open: the bold name, what the place is, and the walk time. Shut: the same bold name and the reason, going to the closed label. A shut place never disappears from the menu.

Read the weather through the derived flags (`weather_severity`, `street_life`), never through weather names.

### 1.4 Register it

A place can pass every check and still be missing one of these, because no tool looks for something that was never added.

| What | Where | When |
| --- | --- | --- |
| New variables | A file in `web/mygame/scenes/startup_parts/`, then `node tools/build_startup.js` | Always |
| The scene file's name | A `verifyFileName("...")` line in `compile.js` | Always |
| Sidebar travel | `tools/gen_city_settlements.js`: add the file to the settlement's `files` list. If the place holds the notice board or is the inn, give it a service route with its `seen` flag. | Always in a town or village |
| Map button | `web/mygame/scenes/overworld/overworld.txt`: an option under the settlement's tile, shown once the place's `seen` flag is set, and its block under `*label ow_direct_entry`. Copy Oatcroft's `oc_hall`, `oc_inn` and `oc_market`. | For the hall, the inn and the market |
| Backdrop picture | `SCENE_PLACES` in `web/mygame/scenery.js`: the scene path and a picture key | Always |
| Sound | `ALIAS` in `web/mygame/ambience.js` | When the place should sound like another kind of place |
| Named people | `RESERVED` in `web/mygame/names-data.js`: first and last name of each. `node tools/check_reserved_names.js --fix` adds every Lorebook person's name for you | When someone is named |
| Lorebook | No entry of its own: a gated paragraph in its town's or village's entry (in a city, its district's entry), unlocked by the place's first-visit flag. See "Which lorebook entries to make" below. | Always |
| Roleplay knowledge | If its keeper or its business is common talk in the settlement, an entry in the settlement's local pool `web/mygame/rp-knowledge/<settlement id>.js` (see `ROLEPLAY_SYSTEM.md` section 5). |
| Notice board | The board's tile entry in `COURIER_TILES` in `web/mygame/contracts-data.js`. Not in Stenmark, where the job rules go by the territory (STENMARK_PLAN.md, "Job boards") | When the place holds the settlement's board |
| Water audit | The list of scenes in `tools/test_water_fill_locations.js` | When the place has water |

No fitting picture or icon: stop and ask the designer. Never reuse an item or action icon. Backdrops do have generic pictures meant for sharing (`generic_village_gathering_hall`, `generic_tavern_inn`, `generic_village_inn_room`).

**Background scenery & ambience workflow:**
1. **Check the picture before writing prose.** Open the backdrop image in `Wallpaper/` for any shared or dedicated key so the scene's fixtures (stair vs. ladder, private room vs. shared loft, shutters, tables) match what the player sees.
2. **Making a new backdrop.** Follow `Resources & Quest/BACKDROP_ART_WORKFLOW.md` (first-person POV camera, muted palette, dry packed-earth ground with no tyre tracks, candidate review, and saving to `Wallpaper/`). To generate the pictures, use the `gen-image.ps1` tool in its section 3.1. The tool runs ChatGPT in the designer's Chrome, makes a day picture and its matching night edit in one chat, and saves both to `Wallpaper/`.
3. **Picture keys are real names only.** A `scenery_subplace`, `scenery_combat_place` or `SCENE_PLACES` value must be a key that already exists in `web/mygame/scenery-data.js` (search it before writing one), or a new picture the plan lists under "New backdrops". Never invent a key that looks right (`barolo_villageheadhall` when the real one is `barolo_village_heads_hall`). When a place has its own picture, use it rather than a generic one: the Red Stave's scenes use `barolo_red_stave`, not the generic inn hall.
4. **Every distinct room gets a deliberate picture.** For each beat, ask what the player is looking at. An underground cellar, a barn interior or a night ambush is not the village square: name an existing picture that shows that kind of place, or add a new pair to the plan's "New backdrops" list with its key, its day and night prompts, and the beats that use it. Falling back to the scene's town picture for a room that looks nothing like it is a bug. A plan is not finished until every beat's picture is named.
5. **Register scenery and sound.** Add the key to `web/mygame/scenery-data.js` and `web/mygame/scenery.js` (and `scenery_subplace` rules if the scene has multiple rooms), hook up or verify its sound in `web/mygame/ambience.js` (`ALIAS`), and tell the user which ambience sound is used.

**Which lorebook entries to make** (designer, 2026-11-29; it keeps the lorebook free of entries nobody needs):
- **Common knowledge is open from the start** (designer, 2026-12-27). The player has lived in the Grey Marches all his life. History, religion, regions, large landmarks, public factions and customs that a commoner could know from news, travel or books get no `unlock`. Anything in the entry that takes a visit, a meeting or a quest to learn stays in its own gated paragraph. Settlements, city districts, shops, named people, secrets and quest lore still unlock as he finds them.
- **Town or village:** one entry. Its inn, hall, market, shops and other places of interest live inside it. Either write a gated paragraph in the town's body (`if (truthy(s.<place>_seen)) out.push(...)`, as Whitefold and Redvein do, moving the place's `link` phrases and `aliases` onto the town), or give the place its own small entry with `within: "<town id>"`. A `within` entry has no page of its own: lorebook.js shows its body inside the parent under its name in bold, and sends its links, search words and `see` references to the parent.
- **City:** one entry for the city and one for each district. A district's places of interest are gated paragraphs inside the district's entry. The Carrion Compound counts as a district.
- **Dungeon:** always an entry of its own, even when it lies inside a town or district (the Silt-Gates).
- **A place with its own map tile** (Roi's Grove, the Longshade): an entry of its own, as a settlement has.
- **Named person:** every uniquely named NPC has a people entry, unlocked by their `met_` flag.
- **Merging an old entry into its town or district:** add `within: "<parent id>"` to it (the engine moves its text, links, search words and references), or fold it by hand: move its facts into a gated paragraph, move its `link` phrases and `aliases`, and repoint every `see` and `[[id|…]]` that names it. Portraits are keyed by people ids only, so a merged place needs nothing there.

### 1.5 Run the generators

```
node tools/build_startup.js
node tools/gen_city_data.js
node tools/check_city_settlements.js --write
```

The second writes the hidden sidebar options into the scene files, inside `GEN:BEGIN` and `GEN:END` comments. Never edit those blocks by hand. The third walks each sidebar route through the real pages and saves the minutes it costs.

### 1.6 Write a play script

One script in `tools/play_scripts/story/<region>/` (the region folder the settlement's scenes sit under), named `<settlement>_<place>_visit.json`. Copy `story/hartwell/oxworth_village_hall_visit.json`. It must have:

- `"refresh": true` and `"requireNoDeadSpace": true`;
- `current_district` and the weather zone in `stats`;
- a step for every option on the place's menu, ending on a real stopping point;
- the place's flags and `clock_time` in `watch`.

A place that takes coin or gives an item needs a second script for that path.

### 1.7 Check

```
node tools/lint_all.js <the place file>
node tools/lint_all.js <the hub file>
node tools/quicktest_parallel.js <scene you edited> <another>
node tools/play_all.js <settlement name>
node tools/check_city_settlements.js
node tools/render_hub.js "" "" "" <scene> <entry label>
```

The last one prints the place for every weather, hour and day. Read some of that output as a player would, and look for these:

- daylight at night, or sun under fog;
- a crowd in a storm;
- a name printed before it was given;
- the closed page giving a different reason from the button;
- the same quoted line on a second visit.

Run `node tools/test_water_fill_locations.js` when a water flag was added.

Then `git status --short` and `git diff --numstat`, and account for every deleted line.

### 1.8 What changes with size

| | Village | Town | City district |
| --- | --- | --- | --- |
| Places | About three, one of them a gathering hall | A handful | Many, grouped in districts |
| Services | A shared bunk or hayloft. No bank, factor or insurance. | A few of each, small staff | Everything |
| Named people | The village head and the innkeeper | A keeper per shop | As the story needs |
| Sidebar | Town card: notice board, inn, way out (`gen_city_settlements.js`) | The same Town card | Places list with kinds: shops, food, healing, work, services (`gen_city_places.js`, checked by `check_city_places.js`) |
| Walking | One walk routine for the whole settlement | The same | Distance between districts, one number per district |
| Severe weather | Outdoor places shut; the hall and the inn stay open so a traveller is never stranded | The same | Each district reads the flags its own way |

The game has one city, Port Valen. Its district travel is written for that city alone. A second city is a design decision, not a copy.

---

## 2. A new settlement

A settlement is a map tile, a hub file, and its places. The example is Oxworth: the hub and market arrived in commit `46fc247f`, the hall in `1b016917`.

### 2.1 Decide before writing

- **Write a plan file first** (`<NAME>_SETTLEMENT_PLAN.md`, like `OXWORTH_SETTLEMENT_PLAN.md`). Nothing in it is canon until the designer approves it.
- Size: village, town or city. The table in 1.8 says what each has.
- Its tile id (two or three letters) and its label prefix (`ox_`). Both must be unused.
- Which territory it is in, and which weather zone.
- What it makes, if anything. That decides prices at every market on the map.
- Its three services. Every town and village must have a notice board, an inn or a stand-in for one, and a way out. The build fails without all three.

Read first: `QUEST_DESIGN_RULES.md`, "Settlements Outside Port Valen: Scale, Template & Shelter".

### 2.2 The map tile

1. Pick the spot with `node tools/map_place.js --region=reach|vale|all` (or `--around=<tile>`), `--try="Name=x,y@tile:kind ..."`. It saves a picture of the region with the art, every tile and road, a coordinate grid and your numbered pins, drawn at the map panel's own size, and reports each pin: BLOCKED (at sea, in water, on a mountain drawing), CHECK (on the coastline or a river line, or a spacing problem) or OK, with the ground it sits on and the nearest tiles in miles at the local scale. Spacing problems: a name or token covering a neighbour's, a road under its token, or its spur road too short to see, crossing a road, or crossing mountains or water. `--find` moves each pin to the nearest spot that passes. Keep names short, and put a site beside or above the tile its road runs to. Its header has the details.
2. Place the tile and its roads in the Overworld tab (`run-planning-tools.bat`; the designer can do it by hand) and press Save, or write the tile into `overworld-data.js` by hand at the spot `map_place.js` passed. The Inkscape "places" layer and `gen_overworld_places.js` are retired.
3. Before showing the designer, show the `map_place.js` picture with the new tile on it.
4. Fill in the tile's entry in `web/mygame/overworld-data.js`: `name`, `kind`, `territory`, `danger`, `climate`, `walk`, `info`, `here`.
5. Add the settlement to `DISTRICT_ZONE` in the same file when it is outside the default weather zone.
6. Give the tile its own map picture. Standing on a tile shows the picture named for the tile (its name in lower case with underscores), or failing that its `kind`; settlement kinds (city, town, village, fort) have no shared picture, so a new settlement tile is BLANK until it has one. Either add `Wallpaper/<Tile_Name>_Day.png` / `_Night.png`, or add a line to `ALIAS` in `web/mygame/scenery.js` pointing the tile at an existing key (`dennholt: "dennholt_gate"`), plus the same name in `ambience.js` `ALIAS` for its sound. The scene's own `SCENE_PLACES` picture does NOT cover the map tile. `node tools/check_tile_scenery.js` lists every blank tile.

Tile text describes land and buildings only. It names no people, politics or chain of command, and it avoids wording that depends on which roads exist today.

### 2.3 The door from the map

In `web/mygame/scenes/overworld/overworld.txt`, one option under `*if (ow_pos = "<tile>")`. It sets `ow_on false` and `climate_shift`, then goes to the hub's arrival label (`rn2_arrive`). The settlement's hall, inn and market each get a button of their own under it (see "Map button" in 1.4).

### 2.4 The hub file

Copy the shape of `hartwell/oxworth/oxworth.txt`. It has these labels:

| Label | Job |
| --- | --- |
| `<tile>_arrive` | Charges the walk in. Prints one line for a first arrival and a shorter one after, by time of day. |
| `<prefix>_enter` | Sets `current_district` and the `_seen` flag, calls `calendar update_hub_condition`, then each place's hours routine. |
| `<prefix>_header` | The one `[b]◈ NAME[/b]` heading. |
| `<prefix>_layers` | Place, sky, street. |
| `<prefix>_return` | Where every place sends the player back to. |
| `<prefix>_menu` | The wait and water flags, one button per place, and the way out (`*set ow_pos "<tile>"`, then `*goto_scene overworld/overworld ow_here`). |
| `<prefix>_walk_time` | Advances the clock, recalculates hunger and fatigue, and sends a character at 0 HP to the death screen. |

The street layer prints on every return, so it is a pool of variants by hour and state, never one fixed line.

### 2.5 The places

Build each one with section 1.

### 2.6 Register it

| What | Where |
| --- | --- |
| Sidebar Town card | A `SETTLEMENTS` entry in `tools/gen_city_settlements.js`: hub labels, place files, and the three services, each with a `seen` flag |
| Every scene file | A `verifyFileName("...")` line in `compile.js` |
| Variables | A file in `startup_parts/` |
| Backdrops | `SCENE_PLACES` in `web/mygame/scenery.js`, and a line in `ALIAS` there when the picture has another name |
| Sound | `ALIAS` in `web/mygame/ambience.js` |
| Who lives there | A `settlements` entry in `tools/market_defs.json`: name, population, and the phrase a rumour uses for it. A settlement with no market still eats. |
| What it makes | `commodity.makers` on the goods in `tools/gear_catalog.json`: tile id, then `major` or `minor` |
| A market | Search the mechanics rules for "Adding a settlement market" |
| Notice board | A `COURIER_TILES` entry in `contracts-data.js` (none for Stenmark: see "Job boards" in STENMARK_PLAN.md) |
| Wagon lines, if it has a yard | Search the mechanics rules for "To add a town" |
| Lorebook | One place entry in the region's `lorebook-*.js`; its inn, hall, shops and other places of interest are gated paragraphs inside it, never entries of their own |
| Roleplay knowledge | What the companions know of it. One entry in `web/mygame/rp-knowledge/grey_marches.js` (the realm pool) titled with the map tile's name, with `commonIn` naming its region and local pool; its people and places go in a local pool `rp-knowledge/<settlement id>.js` (loaded in `index.html` after `registry.js`). `node tools/rp_knowledge_check.js` fails until the map tile has an entry. Its wagon lines reach the companions on their own (rp.js reads `caravan-data.js`). See `ROLEPLAY_SYSTEM.md` section 5. |
| Water audit | `tools/test_water_fill_locations.js`, for the hub and any yard with water |

### 2.7 Run the generators

```
node tools/build_startup.js
node tools/gen_gear.js
node tools/gen_world.js
node tools/gen_markets.js
node tools/gen_city_data.js
node tools/check_city_settlements.js --write
```

`compile.js` does not run `gen_world.js` or `gen_markets.js`. After changing makers or `market_defs.json`, run both by hand and read the generated file to confirm the change landed.

### 2.8 Check

```
node tools/check_overworld_map.js
node tools/check_tile_scenery.js
node tools/check_city_settlements.js
node tools/check_market_loops.js
node tools/check_freight_routes.js
node tools/lint_all.js <the settlement's folder>
node tools/quicktest_parallel.js <scene you edited> <another>
node tools/render_hub.js "" "" "" <hub scene> <hub label>
node tools/play_all.js <settlement name>
```

Play scripts to write: arriving from the map tile, each of the three sidebar routes, and leaving. Run `check_escort_lines.js` when a wagon line was added.

---

## 3. A quest

The example is The Short Purse (`port_valen/black_oath/black_oath_short_purse.txt`, commit `24bce23a`).

### 3.1 Decide before writing

- How the player finds it. A quest giver never singles the player out unprompted.
- Existing NPCs and chapter flags. When tying into an earlier settlement or cast member, search existing scene flags (`met_`, disposition, prior outcomes) so you reuse them intentionally and avoid name collisions.
- The spine: three to five beats that every route passes through.
- The endings, including one where the player loses.
- What each failed roll costs. A failure never turns into the success it was chasing.
- The reward, measured against wages. Search `QUEST_DESIGN_RULES.md` for "Real-World Living Costs".
- How much time each beat costs.
- Whether a success counts toward the level-up pool.

For anything larger than a street task, write the prose and choices into a plan file and get it approved before building.

Plan it on a story board (`Resources & Quest/boards/<name>.json`, at `/boards` from `run-planning-tools.bat`): a card per beat, a thread per choice. To try the pages before building, put the prose and choices in a ` ```play ` block in the plan .md, or press "Start a draft from this board", and play it with the board's ▶ Play draft button. Search `GAMEPLAY_MECHANICS_RULES.md` for "Planning tools" for the format and what each button does.

Read first, in `QUEST_DESIGN_RULES.md`: "Organic Discovery & Table-Facing Delivery", "Choice Architecture: Branch-and-Bottleneck", and "Fights Are a Consequence of a Failed Roll, Not a Given"; and in `GAMEPLAY_MECHANICS_RULES.md`: "ChoiceScript Code Discipline & State Hygiene".

### 3.2 Build it

1. **Its own scene file**, in the folder of the place it starts in. The district or hub file holds only the short hook that sends the player there. Keep file names unique and not generic; ensure no file name shares another.
2. **Build standalone first, wire live last.** While writing beat-by-beat, keep the quest unwired from live hubs: store planned hub options as commented-out notes at the top of the quest file and test via `dev_hub.txt`. When ready to wire live, replace `Return to Dev Hub` exits with returns to the real district or shop hubs (keeping `dev_reset_<quest>` if `dev_hub.txt` calls it) and move the hooks into the live hubs.
3. **Its own file in `startup_parts/`**: a stage variable, a resolution variable, one flag per clue, and one success flag. Rebuild `startup.txt` with `node tools/build_startup.js` after every edit.
4. **NPC placement stays mutually exclusive.** If a quest moves an NPC between hubs or shares an NPC with an earlier quest, gate the origin hub button so it hides once the quest advances or the NPC moves, yield to earlier active beats, and place auto-triggering shop beats before the shopkeeper's normal greeting to avoid double-greetings.
5. **Rewards are guarded.** Outside a fight nothing protects a page from being replayed, so every grant of coin, items or standing sits behind a once-only flag. Coin goes through `economy currency_add`.
6. **Clocks and weather.** One clock advance per page (put a page break between two). For multi-day waits, check `campaign_day >= start_day + N` so the player is not trapped. Call `calendar ensure_navigable_weather` before outdoor street or ambush beats.
7. **Fights and pre-initiative spells.** Gate out-of-combat spell prep with `dungeon dg_spell_source` / `dg_spell_cast`. **Which spells get an option:** a spell option is offered only when the spell does something no skill option does (Minor Illusion's fake whistle, Mage Hand lifting the box). Never add one that only gives a check advantage or a bonus: Guidance and Thaumaturgy are cast ahead from the sidebar and reach every matching check by themselves (GAMEPLAY_MECHANICS_RULES §1, cast-ahead boons). To show Thaumaturgy at work, branch the Intimidation option's text on `roll_boon_used` (or `boon_preview` before the roll). A Detect Magic or Speak with Animals option needs an `"active"` cost line. When using `fight_library` with an ally, set `combat_ally1_range` and `combat_enemyN_range` explicitly so combatants do not stack on one tile, and set `combat_no_flee true` when fleeing does not fit.
8. **The world remembers.** One changed line in the place's prose, or one rumour per ending, is enough for a small quest.

For a menu that offers multiple spells, follow the shared spell gate in `GAMEPLAY_MECHANICS_RULES.md` §10 and recheck the selected spell immediately before casting. For options that spend a slot or scroll, use a scripted-play `expect.vars` assertion to verify the exact spend and enable `refresh: true` to catch a duplicate charge.

### 3.3 Register it

| What | Where |
| --- | --- |
| Sidebar | One object in `web/mygame/quest-data.js`. Keep `title`, `place`, `goal` and `clues` spoiler-free: never name hidden factions or endgame targets before the player learns them, and list only clues already found. |
| Index | One row in `Resources & Quest/QUESTS.md`, with the same id |
| Level-up pool | A `count_finished_<name>` label in the quest's file and one line in `refresh_quests_finished` in `character_progression.txt`. It counts a success flag that is set once and never cleared (for multi-part quests, use a dedicated boolean rather than a `stage` value that Part 2 will overwrite). Search the mechanics rules for "The Level-Up Pool Is Derived From Success Flags". |
| Scenery | `SCENE_PLACES` in `web/mygame/scenery.js` gives the scene one picture. A quest that moves between places (a yard, a cellar, the inn, a lane) sets `scenery_subplace` on each beat, and that does nothing until `scenery.js` has a rule line naming the scene, such as `function (s) { return s.sceneName === "Langston/barolo/sour_casks" && s.scenery_subplace ? s.scenery_subplace : undefined; }`. See the picture rules under "Background scenery & ambience workflow" in §1.4. |
| Lorebook | Every named person and faction the player learns of, unlocked at the moment they learn it. A place follows "Which lorebook entries to make" below. |
| The scene file | A `verifyFileName("...")` line in `compile.js` |
| Testing entry | An option in `dev_hub.txt` that sets up the state the quest needs (for **manual playtesting only** — do not point play scripts at it, since quest dev-hub entries are regularly retired) |
| Named people | Section 4 |

### 3.4 Play scripts

One script per ending, the losing one included. Use `"refresh": true` on every script, force the dice with `rand`, and put the reward variables in `watch`. A refresh must never pay twice. Start every play script directly in the real scene and label — never at a `dev_hub` quest jump (`dev_start_*`, `dev_*_setup`). When several scripts share a complex starting state, put the shared `stats` / `level` / `weather` / `time` in `tools/play_scripts/_fixtures/<name>.json` and reference it with `"extends": "_fixtures/<name>.json"`.

### 3.5 Check

```
node tools/lint_all.js <the quest file>
node tools/quicktest_parallel.js <scene you edited> <another>
node tools/play_all.js <quest name>
```

Read each ending as a player. Then confirm three things by hand: the sidebar entry appears and disappears at the right moments, no name appears before it is given, and the losing ending has its own closing prose.

If the quest has a board, link each built card to its `*label`, mark it Built, and read the board panel's Tests section after the `play_all` run: every built card should have a passing script, and no card should disagree with its scene.

---

## 4. A named character

The example is Bramwell Tallow in `hartwell/oxworth/village_heads_hall.txt`.

### 4.1 Decide before writing

- Does this person need a name? Guards, clerks and passers-by stay unnamed. A keeper or head gives their name once.
- Race, physical description, detailed enough to be worth a lore entry? Face, hair, skin color, guessed age, body shape, clothing and two or three things the player sees first.
- Background, a resonable background, these backgrounds may not always make it into the game, but in a plan it helps shape and reinforce personality and behavior.
- How they talk: sentence length, word choice, personality. 
- The name is unused. Check `RESERVED` in `web/mygame/names-data.js` and search the scenes.

Read first, in the narrative guidelines: "Character Introductions & Recognition" and "Natural Dialogue & Character Voice".

### 4.2 Build it

1. **A `met_<name>` flag** in `startup_parts/`.
2. **Appearance before name.** The first meeting describes what the player sees. The name arrives when the person gives it or someone else says it.
3. **Hide the name everywhere until then**: in prose, on choice buttons, in the hub's street layer, and in the sidebar's `giver` text. Buttons name the person by role or look.
4. **The player gives their name in return** when someone introduces themselves. After that the person says `${name}`.
5. **A talk menu of its own** (`<prefix>_talk_menu`). Every topic returns to it, never to the top of the place: the answer, a blank line, then `*goto <prefix>_talk_menu`, with no one-option `*choice` after it. The place's menu reaches it through one "Talk to <name>" option (a short line of the player approaching, then the `*goto`). Its leave option prints one short line of the player stepping away, a blank line, then `*goto` the place's menu label (a bare `*goto` would land on a page that shows only the menu). When every topic is used up, it prints one closing line and goes to the place's menu on the same page, and the "Talk to" option is hidden (§1.2, "Returning to a menu").
6. **Initial talk topics (store, inn, hall, and village NPCs).** Good practice is three initial topics: **1 topic about the place or settlement** (asking about the village, the shop, or the hall) and **2 personal questions about the NPC** (their background, their post, or a visible detail about them), each grounded in something the player can see or has just heard.
7. **A topic that is used up sets a flag and leaves the menu.**
8. **Return visits are described, not quoted again.**
9. **A blank line between paragraphs**, never `*line_break`.
10. **The player speaks or acts** in every branch before the reply, and those lines have a voice: reactions and opinions between questions, never a run of bare prompts ("And him?", "And then?") that only cue the NPC's information. See the narrative guidelines, "The Player Talks Like a Person, Not a Prompt"; read the player's lines alone in order before calling a conversation done.

### 4.3 Register it

| What | Where |
| --- | --- |
| The name | `RESERVED` in `web/mygame/names-data.js`, first and last name |
| Lorebook | A people entry unlocked by the `met_` flag. `link` includes the character's full proper name (plus any title forms) **and their first name** (and nickname, if any). If a first name is shared with another Lorebook person, `lorebook.js` automatically scopes it to the character's place (`linkPlaces` or `tags`); if a first name collides with an un-lorebooked NPC elsewhere, put it in `localLink` instead. Follow [Writing lore](#8-writing-lore) when adapting the first meeting into an entry. |
| Roleplay knowledge | If the town's own people would know them (a keeper, a village head, an official), an entry in the settlement's local pool `web/mygame/rp-knowledge/<settlement id>.js`, written as what locals know, story changes behind the quest's flags. A roleplay companion's `knowledge` needs `home` (see `ROLEPLAY_SYSTEM.md` section 5); `node tools/rp_knowledge_check.js` fails without it. |
| Portrait (optional) | `portraits/<id>.webp` (`512×768`). `web/mygame/lorebook.js` loads it automatically by entry `id`; `tools/build_app.js` copies `portraits/` into `dist/`. |

To generate Lorebook portraits through the free MemPalace ↔ Perchance bridge (`server.py` + open Perchance tab):
1. `node tools/gen_portraits.js --sync` — adds any new `people` entry to `tools/portrait_prompts.json`. Rewrite each new prompt to **visual-only chest-up looks and clothing** before generating:
   - **Keep:** age, skin, hair, eyes, scars, and upper-body clothing/collars.
   - **Strip:** backstory, waist-level gear (belts, aprons with tools, satchels, canes), small props (quills/chalk behind ears, pipes, knives), small faction insignia/badges/emblems/pendants, and surface splatters/particles (salt crystals, flour dust, sparks).
   - **Lighting:** use `"warm low-key amber lighting, dark moody background"` (never `"candlelight"`, which draws literal candles).
   - **Style wording:** use `"oil portrait style"` and `"rich oil brushwork"` — never the word `"painting"` (`"oil painting"`, `"master oil painting brushwork"`), which triggers faux artist signatures in the bottom corners.
2. `node tools/gen_portraits.js --batch 3` — generates up to 3 missing `.webp` portraits into `portraits/` (run `node tools/gen_portraits.js --list` to see what is missing).
3. Review the generated `.webp` files, delete any duds and re-run `--batch` (or `--ids <id> --force` to reroll one), then run `node tools/build_app.js` to pack them into `dist/`.

### 4.4 Check

Write a play script that meets the person, uses every topic, leaves and comes back. Read the second visit closely: that is where repeated lines and an early name show up.

---

## 5. A shop or market

Shops are data. `tools/gear_catalog.json` holds every shop and what it stocks, and `tools/gen_gear.js` writes the menus and the trade panel's rows.

### 5.1 Decide before writing

- What it sells and why this place would sell it.
- **Who buys each thing back.** Every item a shop sells needs somewhere to be sold. Prefer the seller buying its own stock at half price. A price is rounded down, so a 1-copper item cannot be sold back at 50%.
- Its hours and what shuts it.
- A shop with a counter, or an open market that trades every commodity.
- Its purse and how deep its shelves are, for a market.

A hub button never says what a shop sells. The player sees the goods and works it out.

### 5.2 Build it

1. **The place**, by section 1. Its exit option starts with `*set shop_open ""`.
2. **The catalog.** In `tools/gear_catalog.json`: a buy shop and a sell shop in `shops`, and one entry in `trades` naming the scene file, the label prefix and both shops. The file's own `_readme` lists every field.
3. **The scene's panel and settle labels.** Copy `timbermouth/market.txt` for a market.
4. **For a market**, search the mechanics rules for "Adding a settlement market": an entry in `tools/market_defs.json`, its key in `PILOT` in `web/mygame/trade.js`, and `*create market_<key> ""` in `startup_parts/48_market.txt`.
5. **For a counter shop on the trade panel**, search the mechanics rules for "To add a merchant".

### 5.3 Run the generators

```
node tools/gen_gear.js
node tools/gen_world.js
node tools/gen_markets.js
node tools/gen_gear.js
node tools/build_startup.js
```

`gen_gear.js` is listed twice because the recipe in the mechanics rules runs it again after the markets are rebuilt. That recipe also runs `node compile.js` between the two.

### 5.4 Check

```
node tools/gen_gear.js --check
node tools/check_market_loops.js
node tools/check_tradebook.js
node tools/lint_all.js <the shop file>
node tools/quicktest_parallel.js <scene you edited> <another>
node tools/play_all.js <shop name>
```

Play scripts to write: the panel opens, a purchase settles at the agreed cost, a sale settles at the agreed credit, and a short purse is refused. Copy the three `halda_market_*` scripts.

Any new hover in a panel is a themed card like the sidebar's. Add no `title` attributes and no animation to trade rows.

---

## 6. An item

Items are data. One entry in `tools/gear_catalog.json` replaces about ten hand edits.

### 6.1 Decide before writing

- **What it does.** An item needs a use, a role as an ingredient, or a quest that needs it. An item that exists only to be sold is not added.
- **Which existing system it moves**: exposure, load, hygiene, healing, a check. Do not invent a new mechanic to justify an item.
- **Its price**, worked out from days of skilled labour plus materials plus a small markup. Then test it: how many days would a common labourer work to afford it?
- **Who buys it back.**
- **Its weight** in pounds, in steps of 0.05.
- **Its icon.** Every item has its own. If nothing in `ICONS/` matches the item's description, stop and ask the designer for one. Leave the item without art meanwhile.
- **Its icon prompt**, when you ask the designer for new art. The icons are square, so write the prompt to fill the square:
  - Say "square 1:1, transparent background", and "fills the square from edge to edge".
  - Match the set: a realistic, detailed game inventory icon in soft studio light, with no text, no border and no person.
  - **Clothing** (cloaks, coats, robes, dresses): show it as if worn by an invisible person, in a three-quarter front view, with the hem or skirt flared out wide. Never ask for it folded, laid flat or hanging straight, which comes out as a tall, thin shape or a small bundle with empty space round it. The Greatcoat, Talia's Oiled Cloak and the Grave-Mantle in `ICONS/Generic/` are the models.
  - **Long, thin things** (spears, staffs, bows): lay them corner to corner across the square.

A bonus to an ability score is ordinary for equipment. A bonus to a d20 roll is rare. An item with a score bonus is unique: it cannot stack or be bought twice.

### 6.2 Build it

1. **The catalog entry.** The `_readme` at the top of `tools/gear_catalog.json` lists every field.
   - `title` is three words or fewer, with no treatment words (boiled, waxed, riveted). Those go in `blurb`.
   - `id` never changes once it exists. The ownership flag is always `has_<id>`.
2. **The shop that stocks it**, in the same file.
3. **The icon**: a line in `MAP` in `tools/gen_item_icons.js`. Check the path is used by no other entry there or in `tools/gen_action_icons.js`. Then add the id to `ID_ICON` in `web/mygame/inventory.js`, or the pack shows a stand-in in its place.
4. **A quest item** gets a `keep` tag in its catalog entry, with the reason shown to the player, so it cannot be thrown away. The header of `web/mygame/discard.js` gives the format.
5. **The reference file**: a line in `Resources & Quest/EQUIPMENT_AND_ITEMS_REFERENCE.md`.

### 6.3 Run the generators

```
node tools/gen_gear.js
node tools/gen_item_icons.js
node tools/gen_world.js       only for a trade good
node tools/gen_markets.js     only for a trade good
```

For a trade good, search the mechanics rules for "Adding a trade good".

`gen_gear.js` also puts every catalog item in the Dev Store (Developer Scene Select, or the dev fights menu: every item, free, in the trade panel), so a new item can be taken there for testing with no other edit.

### 6.4 Check

```
node tools/gen_gear.js --check
node tools/gen_item_icons.js --check
node tools/check_inventory_weights.js
node tools/audit_discardable.js
node tools/quicktest_parallel.js <scene you edited> <another>
```

Write a play script that buys the item, uses or wears it, and sells it back, with `"refresh": true`. Prose that mentions a worn piece uses its variable (`${cloak_prose}`), never the item's name.

---

## 7. An enemy or a fight

Read `Resources & Quest/COMBAT_ENGINE_PLAN.md` first. It holds the fight system's habits and its own check commands. This section is the short list.

### 7.1 Decide before writing

- A new enemy type, or an existing type renamed for one fight. A fight can rename a type and change its HP, AC and attack, so most fights need no new type.
- Its creature type, size, behaviour profile and morale.
- Whether the fight is lethal, whether the player can flee, and what a loss costs.
- Whether it is outdoors. An outdoor fight sets `combat_open_sky true` (a template: `"open_sky": true`; a scene calling `fight_library`: the line before the call), so the weather reaches it. Left out, it is under cover.
- What the fight is a consequence of. A quest reaches a fight through a failed roll or a choice, never straight from "accept".
- Spells belong to the fight, never to the enemy type. The Spell Knight is the one exception (2026-12-29): its cantrip, its Shield and its Expeditious Retreat are the type, so it carries them in the catalog's `cantrip` and `spells` fields. A fight still swaps or clears them (`combat_enemyN_cast_spell_1_override "none"` for the Shield, `_2_` for Expeditious Retreat; slot 1's fields have no number, `combat_enemy_cast_spell_2_override`).

### 7.2 A new enemy type

**Whatever is made for enemies is made for allies too (2026-12-29, the user).** A new type can fight for the player as soon as it is in the catalog, and the Custom Fight Builder lists it on both sides. A new spell, ability, reaction or way of fighting has to be written for both sides in the same piece of work, with a play script for each. Gameplay Mechanics, “Enemy & Ally Slots”, says how.

1. One entry in `tools/enemy_catalog.json`. Its `readme` lists every field.
2. Its prose in `web/mygame/scenes/combat_prose.txt`: a `*label flavor_type_<id>` and its line in `flavor_from_type`. The generator refuses a type without them.
3. The prose rules are strict because every player and every fight shares these lines. Read “Combat & Ability Prose” in Narrative Guidelines §7 and the label requirements in Gameplay Mechanics §6.

```
node tools/gen_enemies.js
node tools/test_enemy_catalog.js
node tools/check_enemy_creature_types.js
node tools/test_fight_builder.js
```

### 7.3 A fight

1. One template in `tools/encounter_catalog.json`. Its `_doc` lists every field: who is in it, where each starts, reinforcements, a leader, non-lethal, and up to three spells per enemy.
2. The story calls it in one line: `*gosub_scene combat fight_<id>`.
3. The place, the weather and the light are in the scene's own prose, never in the fight's.
4. Copy the board's tags into the game. Every person's gender goes in `web/mygame/combat-audio.js`, under their lower-case display name: `voices` for a unique name, `sceneVoices` for a role such as "Bridge Guard". An untagged person gets a voice picked from their name, which may not match the prose, and `lint_fighter_voices` (in `lint_all.js`) warns about them. A boss sets `combat_leader_slot` or `combat_boss_slot` beside `combat_lib_1`. `COMBAT_AUDIO.md`, "Human voices and other effects", has the details.
5. Build the board's `Fight sound` lines. A creature without a profile gets one in `profiles` and `byType` in `web/mygame/combat-audio.js`, or it falls back to a generic growl. New clips go through `Combat Sounds/` and `python tools/make_combat_audio.py`, with a line each in `CREATURE_AUDIO.txt`. Add no sounds of the place and no voices from outside the fight: the scenery's background already plays under it. `COMBAT_AUDIO.md`, "Creature profiles", has the steps. Then run `node tools/test_combat_audio.js`.

```
node tools/gen_encounters.js
node tools/test_encounters.js
```

The generator also adds the fight to the dev hub's test menu.

### 7.4 Check

```
node tools/gen_enemies.js --check
node tools/gen_encounters.js --check
node tools/play_all.js <fight name>
node quicktest.js mygame startup combat combat_spells combat_movement combat_dice combat_prose combat_ai dice_engine dev_hub equipment choicescript_stats dungeon character_stats
```

Write one play script that wins the fight and one that loses or flees it. A script with a seed and `"refresh": true` is the only kind that proves the dice replay the same.

After any write to `combat.txt`, count its `*label` lines and compare with the count before.

---

## 8. Writing lore

1. **Establish what the player can know.** Find the scene where the player learns the name, sees the detail, or hears the account. Check names, relationships, dates, and who supplied the information. Attribute a rumour to its source. If the player can learn more than one version, follow the route they took.
2. **Give each subject a home.** Check the existing entries before adding one. Follow “Which lorebook entries to make” in §1.4 for people and places. Open with who or what the subject is, then use a few plain sentences for what the player has seen or learned. Link to related entries when they already tell part of the story.
3. **Let the entry grow with discovery.** Read the base entry as it would appear on the first visit. Put a later revelation or quest outcome in its own paragraph behind the flag set by that event. Check the entry both before and after that flag changes.

### Character descriptions across visits

Choose details someone could recognise on another day, such as build, a scar, callused hands, a usual coat, or a habit established in the story. Describe the garment itself. Flour on an apron, ink on a thumb, or the smell of cider after a shift belongs in the scene where someone notices it. If a passing detail explains something worth remembering, write it as part of that event. For example, the lead rope blistered Myles's palms when Magpie bolted.

**Review a later visit.** Would the description still fit if the character had washed, changed clothes, and met the player somewhere else? Check the Lorebook entry and any portrait prompt, roleplay profile, personal notes, or shared knowledge entry that describes the same person. For roleplay, preview a later conversation and read the description the model actually receives. See [Roleplay System, Checks](ROLEPLAY_SYSTEM.md#8-checks).
