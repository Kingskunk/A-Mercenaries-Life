# Roleplay system

How an AI roleplay session works in this game, and the rules for adding or changing one. Read this before touching `web/mygame/rp.js`, `web/mygame/rp-data.js`, `web/mygame/rp-characters/*.js`, a scene that holds an `[RP_SESSION:…]` marker, or the Mempalace server's roleplay routes.

| Part | Where |
| --- | --- |
| The engine: console, prompts, knowledge, memory calls | `web/mygame/rp.js` |
| Characters and scenes | `web/mygame/rp-characters/*.js` (registered via `web/mygame/rp-data.js` into `RP_CHARACTERS`, `RP_DATA`) |
| World knowledge | `web/mygame/rp-knowledge/*.js` (`window.RPKnowledge`), format in `rp-knowledge/registry.js`, plan in `RP_KNOWLEDGE_PLAN.md`. The lorebook is the player's; the AI never reads it. |
| The server | `C:\Users\Kwesey\Desktop\Mempalace\server.py`: a separate repo with its own uncommitted work, so read before you edit |
| Offline and live checks | `tools/rp_prompt_preview.js`, `tools/rp_knowledge_check.js`, `tools/rp_knowledge_search.js`, `tools/rp_memory_test.js`, `tools/rp_tab_check.js`, `tools/rp_exchange_check.js`, `tools/rp_characters_load.js` |

## 1. A session in a scene file

- A page becomes a roleplay page when it prints a paragraph that is exactly `[RP_SESSION:${rp_active_scene}]`. rp.js watches the page, finds the marker and mounts its console in its place.
- Set `rp_active_scene` to the `RP_DATA` key in the choice that leads there. Offer a written version beside the `[Roleplay]` one, with `rp_active_scene "none"`, so the game plays without the server (see `lina_verner.txt` `lv_menu`).
- Follow the marker with `*page_break <label>…`. The console hides that button until the scene ends, either when the AI writes `[ACT_COMPLETE]` or when the player ends it.
- **Model picker** (rp.js `MODEL PICKER`):
  - The header chip shows the model, its cost per 100 turns and its context length. It opens a panel of cards: price per 1M tokens (in, out, cache), cost per 100 turns for this scene's prompt as it stands, context, maximum reply, release date, and the Thinking, Batch and ban badges.
  - Each card also shows the player's own record, kept in `Mempalace/model_stats.json` (server.py `MODEL RECORD`): turns, average seconds, average cost, share cached, failures.
  - **Best deal** (server.py `BEST DEAL`):
    - OpenRouter's listed price for a model is one provider's price, often the maker's, not the cheapest. A paid card uses the provider the router tries first instead (`ranked_endpoints`: up providers first, then cheapest input, cheapest output and cheapest cache read). The card says "via <provider>" and shows the input price range across providers.
    - "Providers (N)" lists every provider in that order, with uptime over the last 30 minutes.
    - The $0.50 budget cap uses the best deal too.
    - The server reads the provider lists for paid models listed at up to $2 per million tokens, 12 at a time. They're cached for an hour, and a failed read is retried after 5 minutes. The first load takes about 7 seconds.
  - **Refusals:** server.py `looks_like_refusal` counts a reply that reads as the model declining the scene. It takes quoted dialogue out first, then looks for phrasing like "I can't continue", "as an AI" or "content policy". A moderation 403 also counts. The card shows "refused N of M", and a Refuses badge once refusals reach 20% of turns. It's a guide, not exact.
  - **Moderated:** the badge comes from OpenRouter's `is_moderated`, meaning OpenRouter screens the prompt and refuses flagged ones. The "Hide moderated" checkbox hides these models.
  - The panel has search, filters (all, free, paid, starred) and a sort. Starred models stay at the top. Stars and the last filter and sort are kept per browser.
  - The hidden `.rp-model-select` still holds the value the rest of rp.js reads.
- **Auto reply** (a console checkbox, kept per browser in `settings.autoReply`):
  - Unchecked, Send and the prompt chips post the player's turn without a reply, so the player can have the last word before `/end`.
  - "Get reply", or Send with an empty box, asks for a reply. The last posted turn is the action, as with a regenerate.
- Clear `rp_active_scene` to `"none"` (and `rp_escalated` to `false`) on the page after the roleplay, never on the roleplay page itself. Opening Stats replays the page, and a value cleared there breaks the replay. The memory is saved when rp.js sees a normal page with `rp_active_scene` set to `"none"`.
- **Nothing written follows a roleplay (2026-12-13).** A roleplay can end anyhow and anywhere, so the pages after it have no dialogue, place, pose, clothes or mood: only the time, the boon, and stay or go. One-time written scenes with that character must come before her first roleplay, and never play after it. Elsewhere in the world a lover is presence only. `lyra_evenings.txt` does it with `le_rp_eve`.
- A graded scene (kind `intimate`) writes its grade to `rp_encounter_rating` (0 to 20) when the player accepts the card. Set the variable to 0 before the marker and read it on the next page (`lv_tryst_after`). A companion's `formatBoon(rating)` in rp-data.js must use the same sum as the scene file.
- **Talk ↔ Intimate bridge (`escalate` & `pillowTalk`):**
  - A `talk` scene may declare `escalate: { target, allowed(s), buttonLabel, promptTitle, confirmLabel, dividerText, nextBtnLabel, transitionNote, subplace, reasonNotNow(s) }`. When `allowed(s)` is true, the narrator may emit `[ESCALATE_INTIMATE]` (showing a 1-click inline confirmation bar) and the player also gets a subtle console button and `/intimate` command. Confirming switches the live console to `target` in the same transcript, sets `rp_escalated = true`, keeps clothing until undressed in prose, starts a fresh cache `session_id`, and grades only the intimate portion (`escalatedAtTurn` onward). On exit, the scene's `*_after` label checks `*if (rp_escalated)`, stamps the same cooldown/time as a direct tryst, and jumps into `*_tryst_after` so there is no double-dipping.
  - An `intimate` scene may declare `pillowTalk: { target, buttonLabel, dividerText, settingNote }`. On the post-scene evaluation card, clicking `Accept Grade & Pillow Talk` locks `rp_encounter_rating` permanently (no re-grading), switches the live console to an afterglow `talk` session, and preserves the locked rating on exit (and across Stats round-trips).
- **House menu (2026-12-04):** a talk scene with `menu` lists it in the system prompt, and each turn's context gives the player's tab and what they have left to spend. A reply that serves an item ends with `[SOLD: <id>]`; rp.js takes the tag out and works the bill out from the turns (each AI turn keeps what it sold, so deleting or regenerating a reply takes its sales with it). A sale the purse cannot cover is not billed, the status line says so, and the next turn tells the AI. The bill goes to the game as `rp_tab_cost`, `rp_tab_food` and `rp_tab_drink` (the last of each, by id) and `rp_tab_summary`. Reset them on the roleplay page, and on the page after it call `*gosub_scene economy rp_settle_tab`: it checks the purse again, takes the coin, applies each item's effect by id (`economy tavern_menu_item`, which must match the place's own menu) and prints the receipt. Ilyra (`ilyra_fen_talk`, `old_debt.txt rv_od_rp_talk`) is the first. Her openings pour nothing and her talk has no free drink (designer, 2026-12-04): an opening that sets a drink in front of the player reads as free, so a scene that sells should not pour one.
- **End-of-scene outcomes & item exchange (2026-12-14):** nothing for meals, drinks, sleep (`hospitality: { meal, drink, sleep }`), or gifts/provisions (`exchange: { cooldownVar, cooldownDays, favorVar, favorCap, note, takes, gives }`) is parsed or applied live during chat, so deleting, editing, or regenerating turns never desyncs state. During a `talk` scene with `exchange`, `buildTurnContext` tells the narrator what matching catalog items the player carries (`window.TRADE_DATA`, excluding worn gear with 0 spares and keep-tagged items via `window.Discard`) and what the companion can spare today, and the console shows an `Offer:` chip row when carrying matching items. When the player clicks exit, one end-of-scene outcome check inspects the final transcript alongside Visit Memory Review and renders an editable **Scene Outcomes** strip (`Ate meal`, `Had drink`, `Stayed the night (slept)`, `Gave to …`, `Received from …`) strictly validated against ownership, `cooldownDays` on `cooldownVar`, and `favorVar` copper credit for `earned` rewards. Confirmed values are written to `rp_ate_meal`, `rp_had_drink`, `rp_slept`, `rp_took_id`, `rp_took_qty`, `rp_gave_id`, `rp_gave_qty`, and `rp_gave_earned` only when leaving the page. Call `*gosub_scene equipment rp_reset_exchange` on the roleplay page, and `*gosub_scene equipment rp_settle_exchange "<cooldownVar>" "<favorVar>" <favorCap>` on the `*_after` page (`lina_supper` in `rp-characters/lina_verner.js` and `lina_verner.txt lv_supper_after` is the first).
- The game variables are `rp_active_scene`, `rp_encounter_rating`, `rp_escalated`, `rp_ate_meal`, `rp_had_drink`, `rp_slept`, `rp_took_*`, `rp_gave_*` and `rp_world_id`, in `startup_parts/41_gear_shop_and_companion_state.txt`. `rp_world_id` is set once per playthrough and keeps each save's memories apart.

## 2. Characters and scenes (`rp-characters/*.js` & `rp-data.js`)

A **character** (`RP_CHARACTERS`) is who the companion is in every scene. A **scene** (`RP_DATA`) is one kind of visit and names its character with `character:`. `resolveSceneConfig` merges the two, and scene fields win. `web/mygame/rp-data.js` holds the shared registry and helpers (`RP_DATA_HELPERS`); each companion has one file in `web/mygame/rp-characters/<name>.js` holding both their character sheet and their scenes (`RP_DATA_HELPERS.add({ characters, scenes })`), loaded by a `<script>` tag in `web/mygame/index.html` after `rp-data.js` and before `rp.js`.

Write the shared appearance for a return visit, using lasting traits, usual clothing, and established habits. Put a passing smell, stain, or fresh injury in the scene where it occurs. In personal or shared knowledge, tie such a detail to the event only when it matters to the account. See [Writing lore](CONTENT_WORKFLOW.md#8-writing-lore).

| Character field | Meaning |
| --- | --- |
| `npcName` | The companion's name in prompts and memories |
| `memory`, `threadId` | Whether visits are remembered, and the base of the memory room (`cs_lina_verner`, plus `_<rp_world_id>`). Memory belongs to the character, so it carries between scenes. |
| `knowsName` | true, or `function(s)`: whether she knows the player's name. Decides who-is-who (section 4). |
| `companion`, `persona` | Her looks, and her voice and manner |
| `npcKnowledge` | What **she** knows: of the player, the quest and her own life. Written in the third person with the player's name (or "the player"), never "you". It never holds what only the player knows. |
| `worldKnowledge` | The core of her horizon: a few lines that are always sent |
| `knowledge` | Which knowledge pools she reaches, at what standing (section 5) |
| `profile`, `profileHeadings` | Hidden tastes, used only by a graded kind |

| Scene field | Meaning |
| --- | --- |
| `kind` | `"intimate"` (graded) or `"talk"`. Leaving it out means `"intimate"`, so always set it. |
| `title`, `subtitle`, `setting` | Console header, and the room right now |
| `scenePersona`, `sceneKnowledge` | Lines for this scene only, added after the character's (for example, which supper talks she has already told) |
| `sceneScope` | Talk scenes: where the scene happens and how the game closes it, sent as `SCENE SCOPE` |
| `menu` | Talk scenes at an inn: `[{ id, name, type: "food"\|"drink", price, desc }]`, what she can sell (rp.js `HOUSE MENU`; see section 1) |
| `exchange` | Talk scenes (or character): curated `takes` and `gives` catalog items with cooldown and optional favor parity (rp.js `ITEM EXCHANGE`; see section 1) |
| `undressed` | Overrides the kind's default for what the player wears in the prompt |
| `starters`, `beats` | One-tap opening actions, and the moments the scene can move through |
| `reciprocity`, `formatBoon`, `supportsEvaluation` | Grading, for graded kinds only |

Use a value or a `function(s)` of the game's variables. Build the character's account from the shared facts they actually know. Read existing flags for genuine differences in knowledge or relationship history, including established alternate outcomes such as `kelmGone` in `lina_supper`. Keep private events with their witnesses. For a specific later recollection, record the fact where it happened (`pc_sw_hall_way`, `pc_sw_purse`, `pc_sw_done_day` in `59_palmcote_press.txt`). See [Quest Design](QUEST_DESIGN_RULES.md) §2 before expanding the state future scenes must support.

## 3. Scene kinds (rp.js SCENE_KINDS)

A kind sets the narrator's opening role and its extra rules, the helper's suggestion styles, the default for `undressed`, and the `grader`.

- `intimate`: a bedroom scene. It sends the hidden profile, has the reciprocity and dislike rules, and is graded afterwards.
- `talk`: a conversation. There is no profile, no grade, and she deflects sex in character.
  - The AI decides when a talk is over (2026-11-28). The scene's exit button stays hidden until the AI writes `[ACT_COMPLETE]` or the player types `/end`. On `[ACT_COMPLETE]` the composer is swapped for a "Keep talking" bar (`setSettled`), and the exit shows. A talk scene's `sceneScope` field tells the AI where the scene happens and how the game closes it (the exit label and the closing line), so the closing reply leaves her in place. Write one for every talk scene; the talk rules add it as `SCENE SCOPE`.
  - A talk scene is offered once a day: each companion has a `*_rp_talk_day` stamp (`lv_`, `vm_`, `if_`).

A new kind is a new key in `SCENE_KINDS` with every one of those fields. `resolveSceneProfile` returns null for any kind without a grader, so the profile is never sent or graded there.

## 4. The prompt, and what may go where

Prompt caching only reuses an identical start of the prompt, so the order is fixed.

**The system message** (`buildSystemPrompt(cfg, s)`, `buildAdvisorSystemPrompt(cfg, s)`) stays the same for the whole visit:
the voice rules, the kind's rules, then `buildContextBlocks`: companion, persona, wider world, hidden profile, what she knows, the calendar core (two lines), the player as she sees them, setting, NOW.

**The turn's context** (`buildTurnContext(cfg, s, memBlock, focusParts, semanticIds)`) goes in the user message, after the conversation and just before the player's action:
the knowledge matched this turn, the month and week detail or the coin line when someone mentions them (`CALENDAR_WORDS`, `COIN_WORDS`), and the memories fetched for this turn.

Rules:
- Anything that can change from one turn to the next goes in the turn's context, never in the system message. A system message that changes mid-visit stops the cache from working.
- **Who is who:** the prompt's sections call the player by name once she knows it (`playerRef`), otherwise "the player". The narrator still writes to the player as "you" (`whoIsWhoRule`). Never write "you" for the player in `npcKnowledge`, `sceneKnowledge` or the profile cues.
- Shared narrator rules name nobody. A rule that needs a name goes in that character's fields.
- `dispatchRpGenerate` sends a `session_id` for each scene and each job (narrator, helper, grader), so OpenRouter keeps routing to the provider that holds the cache. Never send `provider.order`: it turns that stickiness off.

## 5. Knowledge on demand

What a character knows of the world comes from **knowledge pools** (`web/mygame/rp-knowledge/`, one file per pool), written for the AI only. Plan and reasoning: `RP_KNOWLEDGE_PLAN.md`. Entry format: the header of `rp-knowledge/registry.js`.

- **Pools:**
  - The realm (`grey_marches`) holds every town and village in the Marches.
  - One pool per region (`western_vale`, `valen_reach`, `stenmark`, `great_sedge`) holds what its own people know beyond that: lords, Port Valen's quarters.
  - Local pools (`hartwell`, `palmcote`, `oxworth`, `millstow`, `dredge_end`, `fallowmere`, `barolo`, `timbermouth`, `langston`, `harwick`, `marlcross`, `redvein`) hold a place's people and its own business. A local pool's id is its place entry's id, so `home` and the wagon lines can find it.
  - Trade pools (`trade.farming`).
  - Faction pools (`faction.iron_carrion`: the company, its officers and the Black Sinks campaign; learned is what anybody in the ranks knows).
  - A character's own pool (`own.lyra`): her past with the player in detail, each entry following the quests' flags, sent only when it comes up. The always-sent outline stays in `npcKnowledge`. These reach the loft scenes too, so they never name the children.
- **Places:** a place entry with `commonIn` (its region and local pool) is common knowledge only there. Anyone else needs learned standing to know it. Port Valen and Dunmow have no `commonIn`, so everyone knows them. A character gets their own region's places at their standing in that region. Add faction pools (`faction.<name>`) and new realms the same way. Each pool file needs a `<script>` tag in `index.html`, after `registry.js` and before `rp-data.js`.
- **Home (2026-12-23):** every character's `knowledge` names `home`, the entry id of her own town or village (`null` for one with no home in the Marches, as Fluralainn). rp.js gives her that entry and its local pool (the pool with the same id, if there is one) at learned, whatever her `pools` say.
- **Wagon lines (2026-12-23):** rp.js reads the home's caravan lines from `caravan-data.js` (the yard is the overworld node named like the home entry). Each place a line runs to or from is known at least at common, with a sentence saying so ("Caravans run every week between Timbermouth and Langston, both ways, two days on the road."), and so are the common texts of that place's own local pool: what the carters bring home. A new line needs nothing here.
- **Coverage:** `tools/rp_knowledge_check.js` fails when a town, village, city, fort or ruin on the overworld map has no entry by title or alias, and when a roleplay scene has no `knowledge` or no `home`. It warns about lorebook places with no entry.
- **Entry texts:**
  - `common` is what an ordinary person knows or believes. An entry with no common text is unknown to common folk.
  - `learned` is what a lord, scholar or officer knows. Write it whole: it replaces the common text rather than adding to it.
  - `secret` is for insiders only.
  - Any text can be a function of the stats, so it follows the story. `when(s)` hides the whole entry until it is true.
- **Rumors:** a pool's `rumors` are what its folk say about an entry, sent beside it ("Folk here say: ..."), or alone as hearsay when the entry itself is out of reach.

A character's `knowledge`:

```js
knowledge: {
  home: "palmcote",                                 // her own town or village (an entry id), or null
  pools: { grey_marches: "common", western_vale: "common", palmcote: "learned" }, // standing: common, learned or insider
  rumors: { broken_crown_war: "her own version" }, // only where hers differs from the pool's
  skip: ["bailiff_kelm"],                           // never: an entry her notes already cover
  max: 3                                            // at most this many a turn (default 3)
}
```

- **Keywords** (`knowledgeMatches`, in the page, so they work with the server down): an entry in reach is sent when its title or an alias appears in the player's latest words, the last reply or the turn before, in that order of weight.
- **Meaning** (`fetchKnowledgeHits`): the server finds entries by meaning ("the old war").
  - It is only asked about lines that sound like talk (`KNOWLEDGE_TALK_WORDS`), with an 8 second timeout. A search takes under a second.
  - It keeps hits scoring at least `KNOWLEDGE_SEMANTIC_THRESHOLD` (0.45).
  - All pools share one room, so it is one search a turn. Hits pass through the character's reach and rank below every keyword match.
- **Sync:** `syncKnowledgeToServer` sends every entry once per page load when the version hash differs from the server's. After editing a pool, run `node tools/rp_knowledge_search.js --sync`.
- **Writing:** short plain facts, neutral, never one character's point of view, and no em dashes. Every character linked to the pool shares the text.

## 6. Memory

- **Save:** `commitSessionToMemPalace` runs when the session closes and `memory` is true and the player left "save to memory" on. Its id is `msg_<page_id>_day<campaign_day>_<scene id>`, so two visits on one day keep two files.
- **The writer:** always OpenRouter, using the model picked in the console (`memoryModel()` returns `settings.model`), even when the scene ran on Perchance. Never hardcode a model.
- **The summary:** server.py turns the transcript into a third-person memory that uses `player_name` when she knows it and never "he" or "she" for the player. If the summary fails, the server returns 502 and saves nothing. It never falls back to saving the raw transcript.
- **The memory's shape** (server.py `MEMORY WRITING`): up to three labelled lines.
  - `Summary:` 2-3 sentences, 3-4 from 6000 characters.
  - `Facts:` up to 6 durable facts, separated by semicolons. Sent with every visit's memory, in brackets after its Summary (the last 3 visits too, since 2026-12-23), and used by search. When the player and an adult companion were intimate, one plain entry names the sex acts and how each climaxed (oral, missionary, from behind, riding, anal...), with no blow-by-blow, so the narrator can follow what the player likes; the Summary keeps one sentence on tone and trust.
  - `Promises:` explicit promises, owed gifts and plans, left out when there is none. Only the last visit's are sent.
- **Which memories are sent:** the last 3 visits always, plus up to 3 older ones, each whole. Up to 6 visits that is all of them; past that the older ones are the best matches for what the player just said (server.py `get_npc_memories`).
- **Tense and lasting facts** (server.py `TENSE`, 2026-12-23): events of the visit are past tense, anchored to it; a lasting fact still true when it ended (a squeaky stair nobody has fixed, an old injury, who runs a shop, a standing invitation) is present tense, in Summary and in Facts; a fact the visit changed is written as its new state, in Summary too, so it replaces the old one. Short-lived visit-night states (the horse's stall, staying the night, a recovery under way) stay past tense. The part-by-part notes follow the same rule. `tools/rp_memory_samples/clara_standing_facts.json` is the live test for it.
- **Lasting facts** (server.py `LASTING FACTS`, 2026-12-23): each companion has one list of up to 12 present-tense facts of what is true now (her home and its standing problems, the player's name and scars, who runs what, likes and dislikes, standing invitations). After every saved, re-distilled or deleted memory, the server rebuilds it in the background from that visit on, one model call per visit, each from the list before it (OpenRouter, the visit's model). One version is kept per visit (`data/_transcripts/<room>/_lasting_facts.dat`), so loading an earlier save gets the list as it stood then. `/get_npc_memories` returns it as `lasting` (and `lasting_visit`), and `formatMemoryBlock` sends it first as WHAT IS TRUE NOW, which wins over an older memory.
- **A failed save:** the memory review card already shows a failed save and keeps the draft. A save made in the background when the scene closes some other way (`commitSessionToMemPalace`) now shows a notice in the corner, with the reason and Try again (`showMemorySaveNotice`).
- **Rewriting old memories:** `node tools/rp_redistill.js --list` lists playthroughs and companion rooms. `node tools/rp_redistill.js <room> --model <id>` shows each memory old and new and saves nothing; add `--write` to save them (oldest first, from each visit's saved transcript) and rebuild the lasting facts once, `--ids` for some, `--world <id>` for every companion in a playthrough, `--lasting-only` to only build the list (for rooms saved before lasting facts existed). A memory with no saved transcript is left as it is.
- **Continuity:** the writer is given the memory of the visit before (the highest visit number below this one). It notes a follow-up, carries unsettled threads over, and drops the settled ones.
- **Long scenes:** `memoryTranscript` sends up to 80000 characters. Past 16000 (`MEMORY_CHUNK_OVER`), the server notes the transcript in parts of about 10000 characters, cut between turns, three at a time. It then writes the memory from the notes. If any part fails, it sends the start and end of the transcript, 24000 characters. Perchance is used only for an unchunked scene. A chunked memory takes about 2-3 minutes; the save runs in the background.
- **How memories are framed in the prompt:** `buildTurnContext` lists them under WHAT <COMPANION> REMEMBERS ABOUT <PLAYER> FROM PAST VISITS. The heading says what was done then is past and the night's logistics are over, but lasting facts still hold unless this scene or a later memory changed them, and the later day wins where two memories disagree.
- **Load:** `fetchMemories` asks `/get_npc_memories` with `max_visit` = `page_id`, so loading an earlier save hides memories from later in that playthrough. Only the last visit's promises are sent. They are cut from every memory and listed last as "UNRESOLVED PROMISES & PLANS" (`formatMemoryBlock`, which the test tool uses too).
- No migration code for old memory rooms or old saves.

## 7. The server (Mempalace server.py)

| Route | Use |
| --- | --- |
| `/rp_generate` | A reply, with `mode` `"openrouter"` or `"perchance"`. It passes `session_id` through (`universal_core`). |
| `/append_memory`, `/get_npc_memories`, `/delete_npc_memory`, `/redistill_memory` | Save, load, delete and rewrite memories |
| `/rebuild_lasting_facts` | Rebuild a companion's lasting facts (`from_order`, `wait`) |
| `/sync_knowledge`, `/search_knowledge` | The knowledge room `thread_cs_knowledge`, with its version in `data/cs_knowledge_version.txt`. The old lore room (`cs_lore`) is no longer used. Searches go through `Mempalace/search_worker.py`, which the server starts once and keeps loaded: under a second each. If it fails, the server falls back to the `mempalace` command (6 to 14 s, past the 8 s the game waits). |
| `/get_free_models`, `/perchance_bridge/status` | The console's model list and Perchance status |
| `/aistudio_bridge/poll`, `/result`, `/status` | The Google AI Studio bridge (below) |

- **AI Studio bridge (2026-12-04):** the console's "Google AI Studio (browser)" mode sends `/rp_generate` and memory jobs with `mode: "aistudio"`. The Tampermonkey script `tools/aistudio_bridge.user.js` runs in one saved chat only, chosen by clicking its badge in that chat (other AI Studio tabs and new chats never take jobs). It takes each job, deletes the chat's old turns, pastes the job, clicks Run and posts the reply back, so one chat is reused and history does not pile up. Its own queue (3 waiting), 240 s for a turn, 200 s for a memory, and up to 900 s for a job sent with `"long": true` (a draft review from `tools/build_planning_bundle.js --review ... --send`; script 1.6). A memory gets the whole transcript (up to 120,000 characters, no part-by-part notes) and falls back to OpenRouter if the tab is closed or fails. The tab must be on the Google account with the model's plan (`/u/1/`). A hidden page stalls AI Studio, so: keep the bridge chat in its own Chrome window (not minimized; a tab behind the game is always hidden), start Chrome with `--disable-backgrounding-occluded-windows` on the shortcut actually used (the taskbar one; check `chrome://version`), and set the policy `IntensiveWakeUpThrottlingEnabled` to 0 (`HKLM\SOFTWARE\Policies\Google\Chrome`, admin; check `chrome://policy`). The page selectors in the script date from 2026-12-04; when Google changes the page, fix its `SEL` block.
- **Perchance bridge limits:** at most 3 jobs queued (beyond that it returns 429 `PERCHANCE_BUSY`), one job at a time with a 2 second gap, and a job left waiting 120 seconds expires. Perchance is never used to write memories.
- **Provider routing** (server.py `CHEAPEST INPUT, THEN OUTPUT, THEN CACHE`, 2026-11-27), for paid models only:
  - Every turn, roleplay and memory calls alike, sends the model's providers ranked by input price, then output price, then cache-read price, with any provider down over the last 30 minutes last. Fallbacks are on, so a provider that fails passes the turn to the next one.
  - Nothing is pinned: talk and intimate scenes are too short for a cache to pay for itself, so each turn goes back to the cheapest provider.
  - `:free` models keep OpenRouter's default routing.
  - The server log shows who served each turn as `[Route]`, with "(fallback; cheapest is X)" when it was not the first choice.
- **Bans:** a model that keeps failing is banned in `Mempalace/blacklist.json` (`auto_banned`). Remove its entry to lift the ban.
- The server holds the OpenRouter key. Never search for keys.

## 8. Checks

1. **Offline first, always:** `node tools/rp_prompt_preview.js <scene id> --script <play script>`, with `--say "<line>"` to see the knowledge pulled, `--kind`, `--memory`, `--hits`, `--advisor` or `--eval` as needed. Read the system message and the turn's context as the AI will. Look for "undefined", empty sections, "you" for the player, and knowledge that doesn't match the ending.
2. **House menu & end-of-scene outcomes:** `node tools/rp_tab_check.js` checks the sale tags, the bill, refusals and the menu lines of the prompt offline. `node tools/rp_exchange_check.js` checks end-of-scene outcome prompting, JSON parsing, worn/keep protection, cooldowns, favor unlocking for `earned` items, sleep/meal gating, and prompt/turn-context lines offline. The paying, exchange, and sleep steps have play scripts (`redvein_ilyra_talk_tab_paid`, `redvein_ilyra_talk_tab_unpaid`, `lina_place_roleplay_supper_exchange_*`, `lina_place_roleplay_supper_slept`).
3. **Knowledge:**
   - `node tools/rp_knowledge_check.js` checks every pool and character.
   - `node tools/rp_knowledge_check.js <character> [--set flag=value] [--say "<line>"]` lists what that character can reach and what a line would send.
   - `node tools/rp_knowledge_search.js "<line>" --scene <id>` tests search by meaning. It runs locally and calls no model, but run one query at a time.
   - Test that a character receives the right knowledge offline only. Whether a model then uses it is the model's business, not something to test live.
4. **Live memory:** `node tools/rp_memory_test.js tools/rp_memory_samples/<character>.json --model <OpenRouter id>`. **Run one live test, read it, then decide whether to run another.** Several runs back to back get a free model rate-limited and banned. `lina_verner_long_talk.json` is a long talk full of small topics followed by a visit that settles two of its threads. Add `--chunk-over 4000` to send it through the long-scene path.
5. The scene file has the usual checks (`lint_all`, `quicktest_parallel <scene>` on the edited scenes by name, never `--changed`, `play_all`), plus a play script for each roleplay entry point and its written twin.
6. Say plainly which live checks were not run (caching, stickiness, the in-browser knowledge sync, a full session). They are the designer's to do in the browser.

## 9. Adding a roleplay companion or scene

1. **Character & scene file:** create (or reuse) `web/mygame/rp-characters/<name>.js`, calling `RP_DATA_HELPERS.add({ characters: { ... }, scenes: { ... } })`, and add its `<script src="rp-characters/<name>.js"></script>` tag in `web/mygame/index.html` after `rp-data.js` and before `rp.js`. Give the character `npcName`, `memory`/`threadId`, `knowsName`, `companion`, `persona`, `npcKnowledge` (third person, branched on quest flags), `worldKnowledge` (the few facts sent every turn) and `knowledge` (pools and standing), plus `profile` only if a graded scene uses it.
2. **Scenes:** in the same file's `scenes`, add each `RP_DATA` entry with `kind`, `character`, `title`, `subtitle`, `setting`, `starters` and `beats`, plus `scenePersona`/`sceneKnowledge` for this visit's own facts.
3. **Knowledge:** set `home` and link her pools and standing. Write a local pool for her place if none exists, and put entries her notes already cover in `skip`. Run `node tools/rp_knowledge_check.js <character>`.
4. **Scene file:** the `[Roleplay]` choice and its written twin, the marker page with its `*page_break`, and the page afterwards that clears `rp_active_scene` (and reads `rp_encounter_rating` if the scene is graded).
5. **Flags:** any fact she must remember from a quest needs a flag recorded where the quest decides it.
6. **Checks:** section 8, offline first. For memory tests, add a sample in `tools/rp_memory_samples/`.
