# Fire on Kilnshore

**Step 2 · Outline and self-audit · Awaiting review**

[Original Dunmow pitch](../Random%20Quest%20Ideas.md#fire-on-kilnshore) · [Design prompt](../prompts/quest_design_prompt.md)

Standalone rescue in Dunmow, Western Vale. Any level, including level 1. No combat. One continuous emergency, three obstacles and a final rescue. Allow **12–15 pages on a playthrough**, roughly **32–38 authored pages** including variants, refusal and aftermath.

## The story

For years, two families on Kilnshore have passed laundry between their upstairs windows. A pair of little wooden wheels lets them send a basket back and forth over the alley. When a fire takes out the stairs in one house, the woman at the window sends across the only thing she can think of that will bring someone running. Her father's walking stick comes rattling against the shutters of the empty room next door.

The player first hears that knocking from the street. Upstairs, the same line can bring a much heavier rope across the gap. The father has spent years hauling loaded boats against the pier. He can still tell you how to get him over, once he knows someone will take his daughter’s weight on the other side.

The fire starts when a hot coal rolls from a fire tender's shovel into dry flax stored under cover beside a pottery shed. A second worker tries to stamp it out and catches his shirt. Sparks reach the timber eaves across the track. The cause is mundane, witnessed and settled here. No hidden arsonist or investigation.

## Trigger and commitment

- On the first ordinary entry at `dunmow/kilnshore.txt → kilnshore`, record `campaign_day` alongside the existing `dm_kilnshore_seen` introduction. Let the player visit the shops and leave as usual. Add one short detail about the laundry wheels to the fixed introduction.
- Only on a subsequent district arrival with `dm_kilnshore_seen = true`, `campaign_day > dm_kf_first_day`, `9 <= clock_hour < 16` and `dm_kf_state = "unseen"`, start the incident after the district header and before routine street activity. All seasons, weekdays and weather qualify. This window puts the residents awake and leaves daylight for the response. Check eligibility before setting the first-visit fields. On a qualifying arrival, store `dm_kf_incident_day = campaign_day` and set `dm_kf_state` to `offered` before K0. No random roll, prior quest, faction, reputation or equipment gate.
- Use the destination reached through `loomgate.txt → dm_enter_ward`, including sidebar walks. Never start from `dm_ks_menu`, pawnshop or Cherry Tree House returns, waiting in place, a page redraw or reopening the dossier. A missed window leaves the incident available on a later arrival.
- **Contained loop.** Show the emergency and the decision on one page. Once the player helps, keep street travel, waiting, resting and shops unavailable until the watch takes over. No real-time countdown. Reading, checking gear and considering choices are free.

### K0 · The shirt

A man bursts out from behind the sheds with the back of his shirt smoking. He throws himself into a flax trough. A second man drops his shovel, pulls him upright and shouts that a coal came off the blade. Flame is already running along the underside of an eave. Two residents have overturned a handcart trying to get their things out. A wooden knocking starts somewhere overhead.

An older woman with a split left eyebrow points at the blocked track. Two people beside her have buckets. She calls to everyone within earshot.

> "Give us a hand with this cart! We can't get the water through."
>
> A woman at an upstairs window shouts, "The stairs are burning! My father's up here with me!"

The woman in the street wants a path to the house. She has no information about the upper rooms beyond what the player just heard. Nobody is concealing a bargain or offering payment.

- **Stay and help clear the way to the burning house.** Start the quest. The older woman sends one of the cart owners to fetch the watch. The other takes the injured worker to the pier shelter. The fire tender stays to help.
- **Leave for Weaver's Row while the road is still open.** Permanent refusal. Show the older woman sending for the watch as you go. Use the normal five-minute walk to Loomgate. No forced rescue, quest log entry, credit or reward. See the refusal branch below.

## Dramatis personae

| Person | Appearance | What they want and what makes it difficult |
| --- | --- | --- |
| **Clemency Wickes** | Human woman, early sixties. Dark brown skin, close grey curls, amber eyes and a split through the left eyebrow. | A potter who lives in the adjoining house. She wants water at the eaves before her own roof catches. The keys to her upper room are in her apron, but she needs both bucket carriers below. You have to organize relief or go up alone. |
| **Tansy Dallow** | Human woman, late twenties. Warm brown skin, black hair in two long plaits, dark hazel eyes and a gap between her front teeth. | A laundress who knows the line and both windows. She refuses to leave until someone can take her place beside her father. She can help him shift his weight, but she cannot lift him over the sill alone. |
| **Perkin Dallow** | Human man, early seventies. Medium brown skin, white hair cut close behind the ears, hazel eyes and a shortened left leg that turns inward at the knee. | A retired boatman who walks with a stick and needs help on stairs. He wants Tansy across first. His hands are steady and he knows how to handle a line. Give him a task and he becomes an active partner in his rescue. |

Checked the five distinct name components against `RESERVED` in `web/mygame/names-data.js` and the current Lorebook files. No matches. Reserve them at implementation. The shared surname is intentional.

The fire tender, injured worker, two cart owners, two bucket carriers and responding watch remain unnamed. Reuse **Niles Fisk** at Bent Penny Pawn and **Maude Harker** at Cherry Tree House for later recognition. Neither needs to be met or working when the fire starts.

## Where everyone stands

From the lake inland, the player crosses the pier approach, the overturned cart on the gravel track, then the fronts of two houses against the wall. The shed is on the lake side of the track, offset from the pier approach. The pier shelter lies beyond the burning shed, accessible along the bank. Water comes from the open working end of the pier or filled yard tubs when the footing is poor.

| Set | Fixed geography and props |
| --- | --- |
| Track | One tipped handcart laden with bedding, one loose wheel, a clear strip behind the pier posts, two buckets and a stack of spares. Other residents leave toward Weaver's Row. Only the Dallows are trapped. |
| Clemency's house | Sound street stair, locked upper room, one side window facing the Dallows across a four-foot alley. Inside are a long stout workbench with a detachable plank top, a coil of hauling rope, a low wall ring and the receiving laundry wheel. The room is empty at the start. |
| Dallows' house | Blocked street stair, one front window for the initial shout, one side window opposite Clemency's, a chair, a folded bedcover and the sending wheel. The raised wooden sill is the last obstacle. The floor fails from the stair side toward the alley. No rear exit through the city wall. |

The walking stick is already in the basket on Clemency's side. The washing line can carry a light object or draw a heavier line across. It never bears a person's weight. The bench top spans both sills with room to spare. The player stays on the sound side of the alley throughout. No route requires a jump back from the collapsing floor.

## Middle

Use the existing `dice_engine roll_skill_check` for each listed skill. Each approach is a separate action with a visible purpose. Resolve one approach per obstacle. Set a benefit only on success. On a miss, show the cost before moving on. No retries.

### K1 · A way through

**Goal visible on acceptance** — Get water from the pier to the houses.

The older woman gives her name as Clemency Wickes and says she lives next door. The fire tender points out the spare buckets and the full reserve tub beside them. The two carriers are stuck behind the cart.

| Approach | Result on success |
| --- | --- |
| Athletics DC 11 | Lift the cart clear while the tender rolls the loose wheel out of the lane. |
| Investigation DC 11 | Spot the strip behind the pier posts and mark a short route around the cart. |
| Persuasion DC 11 | Get the carriers to tip the bedding onto the bank and turn the empty cart together. |
| Mage Hand | Lift the light wooden catch on the far side of the tailboard so the bedding slides out. The tender turns the empty cart. No roll. |

**Success** sets `dm_kf_water`. The first buckets reach the eaves while the wood is still intact. **Miss** leaves the cart in place. The carriers have to pass buckets over the load one at a time. The eave catches and smoke later reaches the side window. The street still gets water, at a visibly slower rate.

### K2 · Who goes upstairs?

**Goal** — Organize the water line and find a way to the upstairs window.

Two watchmen and their officer arrive with the returning cart owner. One watchman takes charge at the pier. The other clears the downstairs rooms, reports them empty and keeps the alley clear. The officer stays at the foot of Clemency’s stair. A new tongue of flame catches on the outside edge of a street shutter next door. One carrier turns to douse it while the other passes water to the watch. Clemency points to her own staircase, takes out her key and calls across the alley. The woman answers from the side window. Clemency calls her Tansy and asks whether Perkin can stand. Tansy says he needs her shoulder. She tugs the laundry line so the stick knocks again. She calls down that it belongs to her father. Clemency explains that the two households share the line and tells you where to find her removable bench top.

| Approach | Result on success |
| --- | --- |
| Persuasion DC 12 | Put the returning cart owner in charge of handing out empty buckets and free a carrier to come upstairs. |
| Athletics DC 12 | Move the heavy reserve tub to the corner, shortening the chain by one person. |
| Perception DC 12 | Notice where full and empty buckets cross, then separate the two lines to free a pair of hands. |
| Control Flames | Extinguish the small patch burning on the neighboring shutter before it spreads. The carrier guarding that shutter can leave. No roll. This patch is separate from the main eave on either K1 route. |

On a mundane approach the first carrier douses the shutter while you reorganize the line. **Success** sets `dm_kf_helper`. One carrier accompanies you. **Miss** means both carriers must stay below. Clemency hands you the key either way and remains with the water line. The watch keeps the alley clear. Nobody leaves the burning house yet.

### K3 · The laundry basket

**Goal** — Bridge the alley from Clemency's upper room.

You unlock the door, open the shutters and bring in the basket. The knocking stops. Tansy and her father are at the opposite side window. She gives both their full names. He tells her to cross first. She answers that if she lets go, he will fall. She settles him in the chair beside the sill so she can catch the plank. You see the bedcover and the coil of rope. A carrier, if present, holds the near end steady.

| Approach | Result on success |
| --- | --- |
| Athletics DC 12 | Lift the bench top level and push it squarely into Tansy's hands. |
| Sleight of Hand DC 12 | Send a loop over on the laundry line so Tansy can guide the far end into place. |
| Investigation DC 12 | Match the underside braces to the two sills so the plank seats firmly. |

**Optional tool.** If `has_hemp_rope`, offer to use your own fifty-foot Hemp Rope as a second line around the near end. Reduce the chosen K3 DC to 10. Use it to lower the plank into position from your side, then unloop it and coil it again before K4 on either result. The room's coil remains available to everyone for K4. Never silently spend, equip or discard the player's rope.

**Success** sets `dm_kf_braced`. Both ends are secure. **Miss** leaves the far end rocking on the raised sill. Tansy pins it with her knee, losing the use of one hand. She can still cross under her own power. No second attempt to brace it.

## K4 · The last crossing

**Goal** — Get both people out before the floor gives way.

Tansy wraps the bedcover under her father's arms and around his back. You send the end of the room's hauling rope over on the laundry line. Perkin tells you he worked the boats, ties the rope to the wrap and tests the knot. Tansy helps him from the chair onto the sill. When he feels the boards sink, he insists she cross. This time the rope holds him upright. She crawls across and takes up the slack beside you. The player sees her reach the sound room **before** choosing the final action.

Show each earned advantage in the room. Early water keeps smoke out of your eyes. The carrier can take the strain. A seated plank lets Perkin push with both hands. On the loose route Tansy warns you as the plank shifts when she takes her knee off it.

**One decisive check.** Start at DC 14. Subtract one for each of water, helper and braced, for a final DC of 11–14. Compute from the flags afresh. Never decrement a stored DC on redraw. Every combination leaves a real chance to save Perkin.

| Choice | Check | What the player is trying to do |
| --- | --- | --- |
| Pull him across with Tansy. | Athletics | Get his hips over the raised sill in one sustained pull. |
| Run the line through the low ring and change the angle of the pull. | Investigation | Draw him along the plank without catching the wrap on the sill. |
| Give Perkin the count and have him push as you both pull. | Persuasion | Get him to look at you and work in time with Tansy despite the cracking floor. |

**Success** brings him within reach. Tansy catches his coat and the two of you pull him clear. **Failure** drops the far sill before his weight clears it. The falling frame cuts the taut line against the broken masonry. Perkin falls with the floor. No rescue menu, hidden reroll or later healing prompt. The near end of the plank tips into the alley on both routes. The watch has already cleared the ground below.

## K5–K6 · The shore and the two endings

You take the sound stairs down with Tansy and any helper. On success, you and Tansy support Perkin between you. Take the stick from the basket on both routes. Return Clemency's key and give her the account of the crossing within earshot of the watch. Hand the stick to Tansy. The watch directs the final effort at the adjoining roof. Let the player **pass buckets**, **move the reserve tub clear for the watch** or **lead the displaced residents to shelter**. Each gets its own action and acknowledgment. Containment is assured.

**Everyone Accounted For** · `all_safe`

The shed and part of the Dallows' house are lost. The watch confirms everyone is out. Under the pier shelter, Tansy puts the stick in her father's hand. He tries to give it back.

> "You'll want it for the walk."
>
> "You'll be walking with me," she says.

Clemency offers them her spare room. The watch checks that her house is safe before they move in. Tansy helps Perkin home by the street. He never has to cross the alley again.

**One Short** · `one_short`

The watch contains the fire and recovers Perkin's body once the floor is safe to approach. Tansy waits at the pier with his stick across her knees. She asks Clemency to come with her to identify him. The player sees them return together. Clemency takes Tansy home. The watch takes charge of the body with Tansy's consent. Nobody remains missing.

**Closure common to both.** The injured worker is alive, treated at the shelter and escorted home by the cart owner who took him to shelter. The tender identifies the coal and damaged shed to the watch. The bucket carriers and the cart owner who fetched the watch help clear the road, including the cart wherever it ended up. The alley watchman stays to guard the ruins. The other watchman stands down the water line and joins the officer at the shelter. Other displaced households are lodged with neighbors. There is no unresolved culprit or follow-up contract.

### Refusal and return visits

Leaving at K0 declines the quest permanently. The watch and neighbors contain the fire and save Tansy but lose Perkin, the same physical outcome as One Short. The player sees none of the rescue. Store `declined` separately from quest completion and never present it as a failed roll. No names, medal, sidebar objective, personal thanks or unseen account of the death.

On an immediate return after refusal, the watch has cordoned off the damaged end of the track. Show the barrier and the watch from outside, with no second invitation or claim that flames still burn hours later. Keep the accessible shops and district exit usable. For simplicity keep the cordon through the incident day on refusal. Only describe confirmed damage on later days. An unnamed resident can tell the player that a woman survived and her father died. Only that conversation unlocks those facts on this route. Off page the watch handles recovery, lodging and the injured worker as in One Short. Clemency keeps her key and returns the stick to Tansy herself.

## Reward and lasting effects

- **Everyone Accounted For** earns 8 Silver Marks (80 copper), one Heroic Inspiration award and one success toward level progression.
- **One Short** earns 4 Silver Marks (40 copper) for saving Tansy and protecting the row. No success credit or Inspiration. This is payment for witnessed work already done. The failed final check earns nothing.
- A watch officer pays on site from a proposed Dunmow Hall emergency purse and records the disbursement with Clemency and the watchman guarding the alley as witnesses. The officer saw the player enter Clemency's house, saw who came down and heard the account. Make the purse's purpose explicit in dialogue. This avoids a new trip to a closed Hall. At roughly six Silver Marks per month for a private soldier, eight is substantial public recognition for entering a threatened building and rescuing two people. The Dallows owe nothing.
- Both accepted outcomes earn lasting local goodwill. Use the resolution itself for recognition, without inventing a citywide reputation meter. Clemency thanks the player by the pier on the first later daytime visit with residents outside. Her line differs by survivor count. After that, an occasional nod or greeting can replace routine street activity.
- At the handover Clemency says she will tell the people at the pawnshop and the house by the cherry tree who helped. On a later day, Niles and Maude can each credit her account and description once, after their normal introductions. Neither knows the player's name from that description. Keep references to Perkin conditional on witnessed knowledge. No discounts or new services.
- Use the damaged street for the incident day and six following campaign days. From day seven show the ordinary view again, with a one-time line about new roof boards and a replacement laundry wheel. This is a visible repair to the street frontage. Avoid claiming the whole tenement was rebuilt in a week. If visits skip the damaged interval, go straight to the repaired view.

## Systems and content handoff

All identifiers prefixed `dm_kf_` below are proposed. This plan does not change runtime files.

| Area | Implementation intent |
| --- | --- |
| Scene and state | New `web/mygame/scenes/dunmow/fire_on_kilnshore.txt`, id `fire_on_kilnshore`. Register via `compile.js` and the normal startup parts workflow. Store `dm_kf_first_day`, `dm_kf_incident_day`, `dm_kf_state` (unseen, offered, active, declined, all_safe, one_short), `dm_kf_step`, water/helper/braced, paid, won and one-shot aftermath flags. No migration or fallback flags. |
| Replay | Remember the offer page so redrawing K0 shows the same decision. Commit once on the selected button. Keep the selected approach and roll result stable on redraw, including the rope choice. Use page-aware aftermath lines, single payment guard and distinct time call ids. Never increment a rescue score on page render. |
| Travel and clock | One continuous set piece. Accrue 30 minutes for clearing the street, organizing water, crossing and returning downstairs, then 30 minutes for containment and shelter, or 45 for containment and recovery. Total 60 or 75 minutes. Charge the first block on descent and the second at handover. Never pause the crisis for half an hour between pulls. Use `hours_to_pass`, `minutes_to_pass`, `time_advance_call_id` and `dunmow/loomgate dm_advance`. Apply `calendar calc_exposure` for outdoor minutes only (15 in the first block, full second block). Refresh `calendar update_hub_condition` after advances. Keep normal hunger, fatigue, food use, neglect and death handling. No free meal, rest, HP loss or healing from the quest itself. |
| Checks and spells | Use `dice_engine roll_skill_check` with ordinary sidebar Guidance and Heroic Inspiration behavior. For Mage Hand and Control Flames use `dungeon dg_spell_source` with `mage_hand` or `control_flames`, display name, 0 and `cantrip`. Cache `dg_ss_can` and `dg_ss_tag` separately, recheck before `dg_spell_cast` and honor casting restrictions. No raw class gate. No spell extinguishes the whole building. Ordinary water is supplied locally. |
| Rewards | Guard `currency_add_amount` and `economy currency_add` with `dm_kf_paid`. Use `dice_engine heroic_award "fire_on_kilnshore"` once on full rescue, respecting the cap. Add `count_finished_fire_on_kilnshore` to `character_progression refresh_quests_finished` and count only permanent `dm_kf_won`. |
| Unused systems | No combat, battlefield, combat allies, terrain slots, enemy library, initiative, market price changes, harvesting, crafting, wages, consumable costs or new inventory items. The stick, basket, key, plank and house rope are scene props. Healing cannot restore a collapsed floor or cure Perkin's longstanding disability. |
| Sidebar and lore | `quest-data.js` goals follow K1–K4 in order, then help the watch contain the fire. No rescue count before the shout and no names before discovery. Add the `QUESTS.md` row at implementation. New Lorebook entries for the three named residents. Set proposed `met_clemency_wickes` at K1 and separate knowledge flags for the Dallows' first names at K2. At K3 Tansy introduces herself and her father by full name. Set `met_tansy_dallow` and `met_perkin_dallow` there. Keep injury, fire and death in conditional history, separate from enduring appearance. |
| Return surfaces | Apply damaged and repaired state to normal Kilnshore entry, `dm_ks_return`, `dm_ks_return_cherry`, direct `dm_ks_menu` returns and wait refreshes. Suppress incompatible ordinary activity beside the ruined shed. Clear quest-only scenery before going indoors or changing districts. Confirm city travel is unavailable on K0–K6 until district control returns. |

### Art and sound

| Backdrop key | State and framing |
| --- | --- |
| `dunmow_kilnshore` | Existing Day/Night pair verified in `scenery-data.js`. Use before the incident and after frontage repairs. |
| `dunmow_kilnshore_fire` | New Day/Night pair. Match the existing shoreline, pier, troughs, shed and tenements. Frame the cart out of view so either route works. Use for K0–K2 and immediate containment. |
| `dunmow_kilnshore_upper_room` | New Day/Night pair. From inside Clemency's room toward the facing side window, laundry wheels, low ring and narrow alley. Keep movable props and people out of the fixed art. Use K3–K4. |
| `dunmow_kilnshore_aftermath` | New Day/Night pair. Blackened shed, collapsed upper bay and roped-off frontage. Pier access and shop approaches remain clear. No bodies, active flames or fixed weather. Use at handover and on damaged returns, including returns from the day after refusal. On the refusal day keep the ordinary shoreline view facing away from the damage, with the cordon described in text. |

Register the new scene in `scenery.js` with a scene-specific `scenery_subplace` rule. Give the hub its own damage override. Preserve Kilnshore's existing waterfront and `small_waves_river` layer. During the emergency replace casual street chatter with bucket calls, running feet and a building fire. Muffle the street upstairs, bring out the wooden wheel and stop its knock when the basket comes in. Restore ordinary waterfront sound after containment. New sound descriptions are asset requests, not verified catalogue keys.

## Step 2 self-audit

### Sources and player knowledge

| First page | Witness or evidence | Later use |
| --- | --- | --- |
| K0, both choices | The tender sees the coal fall from his own shovel and says so. The player sees the shirt, trough, cart, buckets and burning eave. Clemency sees the obstruction. The upstairs woman reports the stair and her father from inside. | The player can act on the blocked road and the pair upstairs. No one knows their names, the stick's owner or whether the lower rooms are clear from the opening alone. |
| K1, all accepted paths | Clemency gives her name and identifies her house. The tender indicates the buckets. The player sees the water route succeed or stall. | Use her name from here. Mention the shortcut, catch, bedding or loose wheel only on the matching approach. |
| K2, all accepted paths | The returning messenger brings the watch. The watchman reports the ground floor clear. Clemency calls both first names, shows the key and points to her stair. Tansy identifies the stick, her father's need for support and the bench. | The goal may name the pair and neighboring room. Only the player and those present know which carrier was freed. |
| K3, all accepted paths | Tansy gives both full names. The player sees the chair, basket, ring, plank, rope and bedcover. Perkin explains his boat work at K4 as he checks the line. | Unlock names and appearance at K3. Add his occupation only after he says it at K4. No claim that the player saw the original ignition. |
| K4–K6 | Tansy and the player witness the crossing. The carrier witnesses it only if present. The watch sees the return, hears the account and confirms survival or recovery. | Report the fall before confirming death. Shops learn through Clemency on later days. Refusal knows only K0 until a resident speaks. |

### Shared pages and continuity

- **K1 from acceptance.** At the cart with Clemency, the tender and carriers. The injured man is leaving with one owner. The other is fetching the watch. Refusal never enters this page.
- **K2 from lifting or unloading.** Cart off the route. Keep the loose wheel or dumped bedding specific to the action.
- **K2 from the pier detour.** Cart still blocks the track. Water goes around it.
- **K2 from a miss.** Cart still blocks the track. Water goes over it. The eave is alight.
- **K3 with help.** One carrier comes up the sound stair. One remains below.
- **K3 alone.** Both carriers stay below. No unseen hands steady the plank.
- **K4 with a firm plank.** Tansy has both hands free. Any personal rope is already recovered.
- **K4 with a rocking plank.** Tansy pins it until she crosses. The loose end shifts as she leaves it. Neither version assumes the player's rope.
- **K5 after success.** Three people come down, plus the optional carrier. Perkin receives the stick through Tansy.
- **K5 after failure.** Two people come down, plus the optional carrier. Tansy keeps the stick. Only the watch recovers Perkin.
- **K6 after any containment job.** All three routes end at the pier shelter. Acknowledge the exact work performed before payment. The watch handles any remaining buckets, tub or escort duty.
- **District returns.** Accepted routes remember the witnessed rescue. Refusal sees only public aftermath. The shopkeepers never thank a player who walked away.

### Time, weather and closure

- The fire begins under cover in dry stored material. The submerged flax in the troughs never catches. For rain, sleet or snow, show fire under the roof and smoke escaping between boards. In fog use the near shout and knocking. In a storm workers come from shelter and residents come from the houses. On Hallowday the tender is tending a kiln and the cart belongs to residents. No busy market, open shops, active ferry or operating pottery shift required.
- No combat conflicts. Keep all methods available in all weather. Refresh conditions after each time charge. Treat ordinary district closures independently. The latest start plus 75 minutes stays on the same campaign day. Later dialogue uses elapsed days, never an assumed weekday or season.
- The decision to help or leave is explicit at K0. No subsequent bargain, investment, compulsory item donation or unexpected decision for the player. The final check follows the chosen action directly. Both endings clear the fire, account for all residents and close the job. No sequel flags.
- **Design choices for review.** The pitch left refusal, partial pay and advancement open. This outline assigns refusal the same loss of life without quest participation, pays four marks for the successful portion of a partial rescue and reserves progression credit for saving both. The rescue uses one adjoining room instead of a separate rooftop route. The Hall purse is new local detail. The optional magic uses existing utility cantrips. No new water, cold or healing effect is assumed.

### Outcome check

| Water reaches eaves | Extra carrier | Plank seated | Final DC |
| --- | --- | --- | --- |
| Yes | Yes | Yes | 11 |
| Yes | Yes | No | 12 |
| Yes | No | Yes | 12 |
| No | Yes | Yes | 12 |
| Yes | No | No | 13 |
| No | Yes | No | 13 |
| No | No | Yes | 13 |
| No | No | No | 14 |

For each row, a final total equal to the DC saves Perkin. One point below loses him. The three skills use the same threshold. The helper is a person in the scene, so do not also award automatic advantage for the same benefit. The player's own rope affects K3 only.

### Checks for the eventual build

Exercise first visit, same-day reentry, later eligible arrival, hours just outside the window, both district travel methods, shop returns, Hallowday, severe weather, refusal and immediate return. Cover all eight preparation combinations against both final results, each spell with and without casting access, rope ownership and recovery, all three closing actions, a full Inspiration pool and a dossier redraw at every paid, timed or rolled page. Verify elapsed time, food and exposure, repeated progression refresh, discovery order, both shops, the seventh-day art change and a player who skips the entire repair period. Provide dev-hub presets and scripted engine runs when built.

**Review stop.** No storyboard, playable draft, assets or runtime changes at this step.
