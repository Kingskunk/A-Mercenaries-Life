# Story Board Format

Story boards live in `Resources & Quest/boards/<name>.json` and are viewed/edited at `/boards` (`run-planning-tools.bat`, powered by `tools/story_boards.html`).

## Top-level JSON

```json
{
  "title": "Quest Name · Settlement",
  "cards": [],
  "threads": [],
  "frames": []
}
```

Positions (`x`, `y`, `w`, `h`) are page pixels at zoom `1`.

## Cards (`cards[]`)

```json
{
  "id": "unique_snake_case_id",
  "x": 560,
  "y": 80,
  "w": 330,
  "title": "Beat 1 · Short Beat Title",
  "status": "planned",
  "color": "#d8a93b",
  "full": true,
  "text": "Concise summary of the beat. Supports **bold**, *italic*, and `- ` bullet lines.",
  "links": [
    { "type": "scene", "file": "region/place/scene.txt", "label": "scene_label" },
    { "type": "flag", "name": "flag_name", "value": "true" },
    { "type": "map", "map": "map_id", "node": "node_id" },
    { "type": "draft", "file": "drafts/board_name.md", "section": "section_id" }
  ]
}
```

- **`status`** (optional): `"idea"` (blue `#8aa4c8`), `"planned"` (brass `#d8a93b`), `"built"` (green `#7bbf5e`), `"question"` (orange `#e0703d`), `"cut"` (grey `#6b6152`, strikethrough).
- **`color`** (optional): overrides the status stripe colour. Palette swatches: `""` (use status colour), `"#d8a93b"`, `"#e0533d"`, `"#7bbf5e"`, `"#6fb3d2"`, `"#b48ce0"`, `"#e08fb8"`, `"#c8c0b0"`.
- **`w`**: card width in pixels (`140`–`640`, step `10`; `300`–`340` is standard).
- **`full`**: set `true` so long notes show without clipping.
- **`links`**:
  - `scene`: `file` relative to `web/mygame/scenes/`, `label` is the `*label` name.
  - `flag`: `name` of the startup variable, optional `value`.
  - `map`: dungeon plotter `map` id and `node` id.
  - `draft`: `file` relative to `Resources & Quest/`, `section` is the `# section` id inside a ` ```play ` block.

### Card text

- **Name people the way the prose does.** A card describes someone with the words the draft uses for them, not a role the player has no way to know ("a taproom keeper from Langston", "the young driver", not "the innkeeper", "the carter", "the road-boss").
- **Backticks hold code names only:** flags, scene labels, fight-library enemy ids (`maceman`, `slinger`). Words outside backticks are read as prose.
- **Keep the board and its draft in step.** When the draft's wording or a beat changes, change the matching card text and thread labels in the same pass.

### Planning cards

Three kinds of card catch the mistakes that are hardest to see page by page:

- **Who knows what.** One card, with one line per name or fact the story uses after the opening: where the player learns it (a page or flag) and which pages use it. For example: "Kestner's first name: Odalie (`ba_fm_kestner_named`). Used: barn." A page that uses a name on a route with no source is a leak.
- **Stage card.** One per set-piece room: its exits, who stands where, the props in view, how each person carries their weapon, and the head count. Every page in that room uses these.
- **Incoming routes.** A card reached by more than one thread lists, in its text, the routes into it and what differs on each (where the player is standing, what was already said, who is still there). Each difference becomes a gated line in the draft.
- **Fight & battlefield spec.** Every fight card (or a dedicated `Fight slots` card) must spell out the full combat setup so nothing is left to guesswork at build time:
  - Every enemy and ally slot: library type (`swordsman`, `guard`, etc.), exact HP and AC overrides (kept at believable RAW-scale numbers—never HP sponges—balancing headcount against ally count instead), weapon/abilities, morale or wave arrival round, and special flags (`combat_leader_slot`, `combat_nonlethal_slot`, `combat_player_can_die`, `combat_no_flee`, `combat_open_sky`).
  - A tag line for every enemy and ally slot, so no one reaches the build untagged: `Enemy 1 · Everard Marchmont · spell_knight · gender: m · boss (combat_boss_slot 1)`.
    - **Gender** is `m` or `f` for every person, unnamed fighters and reinforcements included, and `none` for a creature. It picks their cries and the grunts behind the fight, so it must match the words the prose uses for them. At build time it goes in `voices` or `sceneVoices` in `web/mygame/combat-audio.js`.
    - **Boss** is `boss` or `not a boss`. Use `combat_leader_slot` when the boss's fall ends the fight and `combat_boss_slot` when it does not. Heroic Surge's control spells are weaker against either. A fight without one says "No boss".
  - A `Fight sound` line for every kind of creature, so it is not left with a generic growl: its background sound, its main attack, any special move, its cry of pain and its death. Check the profiles in `Resources & Quest/COMBAT_AUDIO.md` first, and mark each part `reuse: <name>` or `new: <what it should sound like>`. For example: `Fight sound · leucrotta · new: raspy growls with long silences, bone jaws clapping shut, back kick, rasping scream`.
    - A fight of people needs no line. The gender and weapon in the tags choose their sounds.
    - List only the fighters. The scenery's own background already plays under the fight, so add no wind, fire, bells or crowd, and no voices from people outside the fight.
  - Exact starting lane positions (`pos 0–6`, with the player at `pos 3`, melee allies at `pos 3`, ranged allies at `pos 1` or explicit `start_band`, and enemies at `3 + range` for each approach).
  - Exact fixed terrain layout (`combat_terrain_layout "fixed"`): every terrain slot's position, type (`cover`, `high_ground`, `difficult_terrain`, `chokepoint`, `fire`), and capacity, plus any per-approach changes.

Also list on a card everyone held, sent away or left behind, and say in each ending card what became of them.

## Threads (`threads[]`)

```json
{
  "id": "t_from_to",
  "from": "source_card_id",
  "to": "target_card_id",
  "label": "Choice or move label",
  "color": "#d8a93b",
  "dashed": false,
  "dir": "to"
}
```

- **`dir`**: `"to"` (arrow at target, default), `"both"`, or `"none"`.
- **`dashed`**: `true` for optional, conditional, or fallback links; omit or `false` for main path.
- **`color`**: optional hex from the palette above.

## Frames (`frames[]`)

```json
{
  "id": "frame_act_1",
  "x": 20,
  "y": 20,
  "w": 920,
  "h": 620,
  "title": "Act I · The Hook",
  "color": "#d8a93b"
}
```

Frames group related cards visually (acts, branches, optional prep, endings). Leave ~40–60 px of padding around the cards inside a frame, and ~80–120 px of vertical/horizontal gap between adjacent cards so threads and labels stay readable without overlapping.

## Playable drafts: pitfalls

The draft syntax is listed in `GAMEPLAY_MECHANICS_RULES.md` (search "Draft preview"). These are the mistakes that make `/draft` show broken pages or false warnings:

- **Every line that starts with `- ` or `* ` is a button.** Enemy lists, terrain, stat lines and other designer detail go in a `*( … )*` note instead, on one line. Leave out `)*` inside the note, because the note ends at the first one. A note that depends on a flag is `? flag: *( … )*`.
- **Use `===` for page breaks and opening fights — never to hide a 1-option skill check.** A `===` line renders as a single ChoiceScript-style `*page_break` button instead of a radio list, and supports optional conditions and targets/fight outcomes (`=== Wait for dusk… -> pasture`, `=== Fight him… -> Win: good | Lose: bad`, `=== if ros_down_one: Get back on your feet… -> next`). When every `- if ...:` choice in a block is hidden on a route, the page falls through to a `===` page break below it. The checker warns if a `===` carries a DC or `pass`/`fail` skill check, and warns whenever a `- ` choice block shows only 1 option on any reachable route (except `Start again.` at an ending).
- **A `? flag:` line shows prose only.** `? flag: set other_flag` prints the words "set other_flag" on the page. To set a flag on one branch, give that branch its own section with a plain `set` line, or write `*(Sets other_flag in the live scene.)*`.
- **Every flag the draft reads must be set in the draft or exist in `startup.txt`.** A stand-in for something the game tracks another way (time of day, a spell still running, a boon) would warn. List stand-ins in a header line inside the play block, `let stand_ins = late_afternoon, swa_active`, so they stop warning, and name the real check for each in the draft's header note (for example `clock_hour`, `speak_with_animals_minutes_left`).
- **Prose must not assume worn gear.** "Your coat" or "your belt" warns as an equipment assumption. Write "your clothes", "tuck it away", or use the prose variables.
- **The repetition check counts prose only.** It skips `*( … )*` notes and backtick spans, so mechanics detail belongs there rather than in plain lines.
- **Names are checked route by route.** The checker plays every route and warns when a name appears outside quotes before the player can know it. It tracks a name when the draft has a flag for it: `met_first_last` (first name only, since surnames are often house names) or `something_name_named`. A name counts as known once that flag is on, or once someone says it inside quotes on that route. So give each new person a `met_` flag, and a `_named` flag where the player hears of them before meeting them.
  - Every RESERVED name from `names-data.js` that the draft uses is tracked too, flag or not.
  - A quote on a line where you say, ask, call or tell is the player speaking. A name in it must already be known, and saying it teaches the player nothing.
  - People every route already knows from an earlier part go in a header line inside the play block: `let known_names = Margot, Giles, Stroud`. They are not tracked.
- **Shared pages are checked too.** When a page is reached from two ways in, and a flag the story sets is always on from one and always off from the other, the checker warns if the page never reads that flag. A hub and its errands don't count, nor do flags nothing later reads. The warning is a prompt to look, not always an error.
- **Endings are checked for loose ends.** An ending is a page whose only way on is back to the start. The checker lists each flag the story sets that is on along some routes into the ending and off along others, however far back the split, when neither the ending nor its lead-in page (a reward page before a bonus choice) reads it. Someone held, a fight already fought, a refused offer: each ending should say what became of it. Knowledge flags (`met_`, `_named`, `knows_`, `know_`, `saw_`, `used_`, `prep_`) are skipped. A header line `let ending_ignores = enemy_adv` silences a flag on purpose.
- **The Ways in panel** in `/draft` shows, for the open page, the pages that lead to it and every story flag that is on along some routes in and off along others, however far back. A tick means the page reads it; a cross means it never does. Use it while writing a shared page.
- **A quest can be turned down before it starts, unless events force it.** The player can decline or put off a quest before accepting it, when the story leaves room for that, so a new one never derails what they're already doing. Once it's accepted, it doesn't need a way out. The narrative comes first: if events force the quest (an attack on your home, say), the player has to act, and it needs no way to refuse or wait. The next page carries out only what its button said.
- **A shared page needs a line for each way in.** If one route arrives from a cellar and another from the doorway, or one already heard a line the other didn't, gate the lines that differ.
- **A person is described, not titled, until the player learns who they are.** Use the description the page gave ("the man on the wall") rather than a role ("the slinger"), and give a name only once someone says it in the player's hearing.
