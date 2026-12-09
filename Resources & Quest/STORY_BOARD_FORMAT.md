# Story Board Format

Story boards live in `Resources & Quest/boards/<name>.json` and are viewed/edited at `/boards` (`run-story-boards.bat`, powered by `tools/story_boards.html`).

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
