---
trigger: always_on
---

# Project guide

A ChoiceScript game: an open-world, fantasy life simulator with D&D-style fights. The game is in `web/mygame/` (scenes in `web/mygame/scenes/`), the tools are in `tools/`, and the design documents are in `Resources & Quest/`.

This file only says where to look. The rules are in the files it names. Read the one for your task before you write anything.

## Read first

| Task | File |
| --- | --- |
| Any prose the player reads | `Resources & Quest/NARRATIVE_GUIDELINES.md` |
| A quest, a place, a shop, a named character | `Resources & Quest/QUEST_DESIGN_RULES.md`. For quest pitches, outlines, boards and drafts follow `Resources & Quest/prompts/quest_design_prompt.md`. `Resources & Quest/QUESTS.md` is the index of every quest: add a row for a new one. Longer write-ups are in `Resources & Quest/quests/`. |
| Adding a place, a settlement, a quest, a named character, a shop, an item, or an enemy or fight | `Resources & Quest/CONTENT_WORKFLOW.md`: for each, what to decide, the files to touch, the tools to run and the checks |
| Scene code, items, the interface, dungeons, the overworld, the test tools | `Resources & Quest/GAMEPLAY_MECHANICS_RULES.md`. It is far too large to read whole: list its `## ` headings, then search inside the one section you need. |
| The fight system: spells, enemies, conditions, subclasses, feats | `Resources & Quest/COMBAT_ENGINE_PLAN.md` |
| What already exists: gear, spells, recipes | The `*_REFERENCE.md` files in `Resources & Quest/` |
| A quest or region that has its own plan | The matching `*_PLAN.md` in `Resources & Quest/` |

## Rules for every task

- Edit `web/mygame/scenes/startup_parts/`, never the built `startup.txt`. Rebuild with `node tools/build_startup.js`.
- A `.generated.` file, or a generated block inside a scene file, comes from a `tools/gen_*.js` tool. Change the source data and run the tool. Never edit the output by hand.
- Old saves need no support. Write no migration code.
- At the end of every task that changes game files, run `node tools/build_app.js` (which compiles `play_game.html` via `node compile.js play_game.html` and rebuilds `dist/`) to confirm there are no compile or packaging errors.

## Checks before work is called done

```
node tools/lint_all.js <scene file or folder>
node tools/quicktest_parallel.js <edited scenes...>
node tools/play_all.js <part of a script name>
```

Pass the edited scene names (or `--changed=HEAD`) to `quicktest_parallel.js` when only individual scenes changed. Use `--since-pass` or `--changed` only when `startup_parts/` or shared labels/params changed (otherwise unpushed `startup.txt` commits trigger a full 200+ scene run).

A new page that changes coin, items, health or a flag needs a play script in `tools/play_scripts/` with `"refresh": true`. Read the printed page as a player would before reporting it done. Say plainly what you did not run.
