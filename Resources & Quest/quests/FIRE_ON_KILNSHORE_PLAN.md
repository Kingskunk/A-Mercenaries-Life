# Fire on Kilnshore

**Step 2 · Outline and self-audit · Synchronized with the [revised storyboard](../boards/fire_on_kilnshore.json)**

[Original Dunmow pitch](../Random%20Quest%20Ideas.md#fire-on-kilnshore) · [Design prompt](../prompts/quest_design_prompt.md)

Standalone rescue in Dunmow, Western Vale. Any level, including level 1. No combat. One continuous emergency, two obstacles and a final rescue. Allow **12–15 pages on a playthrough**, roughly **32–38 authored pages** including variants, refusal and aftermath.

## The story

For years, two families on Kilnshore have passed laundry between their upstairs windows. A pair of little wooden wheels lets them send a basket back and forth over the alley. When fire cuts off the stairs, Tansy calls down for help. Seeing the line between the windows gives Clemency the idea to bridge the gap with her workbench top.

Upstairs, the same line can bring a much heavier rope across the gap. The father has spent years hauling loaded boats against the pier. He shows you how to give him a handhold so he can pull himself across.

The fire is already burning when you arrive. Its cause is unknown. The watch and neighbors act as groups. Keep attention on Clemency, Tansy and Perkin, with Sergeant Warin Holbeck taking responsibility for the street and the report.

## Trigger and commitment

- On the first ordinary entry at `dunmow/kilnshore.txt → kilnshore`, record `campaign_day` alongside the existing `dm_kilnshore_seen` introduction. Let the player visit the shops and leave as usual. Add one short detail about the laundry wheels to the fixed introduction.
- Only on a subsequent district arrival with `dm_kilnshore_seen = true`, `campaign_day > dm_kf_first_day`, `9 <= clock_hour < 16` and `dm_kf_state = "unseen"`, start the incident after the district header and before routine street activity. All seasons, weekdays and weather qualify. This window puts the residents awake and leaves daylight for the response. Check eligibility before setting the first-visit fields. On a qualifying arrival, store `dm_kf_incident_day = campaign_day` and set `dm_kf_state` to `offered` before K0. No random roll, prior quest, faction, reputation or equipment gate.
- Use the destination reached through `loomgate.txt → dm_enter_ward`, including sidebar walks. Never start from `dm_ks_menu`, pawnshop or Cherry Tree House returns, waiting in place, a page redraw or reopening the dossier. A missed window leaves the incident available on a later arrival.
- **Contained loop.** Show the emergency and the decision on one page. Once the player helps, keep street travel, waiting, resting and shops unavailable until the watch takes over. No real-time countdown. Reading, checking gear and considering choices are free.

### K0 · Take the other end?

At the foot of Weaver’s Row you meet people running uphill. A drying shed is ablaze and fire is climbing the outside stairs of the house opposite. A grey-haired woman needs help with a handcart blocking the water line. A young woman with black plaits calls from the upper window.

> "Clemency! I can't get Father down!"
>
> "Stay where you are, Tansy! We'll get you out!"

You know their first names before deciding. No eyewitness account of the ignition, no payment offer and no introductions to the crowd.

- **Take the other end.** Discover the wedged wheel and ask Clemency how she intends to reach the upper room.
- **Leave for Weaver's Row.** Direct the approaching watch to the fire on the normal five-minute walk back. Permanent refusal.

## Dramatis personae

| Person | Appearance | What they want and what makes it difficult |
| --- | --- | --- |
| **Clemency Wickes** | Human woman, early sixties. Dark brown skin, close grey curls, amber eyes and a split through the left eyebrow. | A potter who lives in the adjoining house. She wants water at the eaves before her own roof catches. She has the key and knows the bench. Free her from passing buckets or go upstairs alone. |
| **Tansy Dallow** | Human woman, late twenties. Warm brown skin, black hair in two long plaits, dark hazel eyes and a gap between her front teeth. | A laundress who knows the line and both windows. She crosses only when her father has a secure seat and a handhold. She can help him shift his weight, but she cannot lift him over the sill alone. |
| **Perkin Dallow** | Human man, early seventies. Medium brown skin, white hair cut close behind the ears, hazel eyes and a shortened left leg that turns inward at the knee. | A retired boatman who walks with a stick and needs help on stairs. He wants Tansy across first. His hands are steady and he knows how to handle a line. Give him a task and he becomes an active partner in his rescue. |
| **Sergeant Warin Holbeck** | Human man in his forties. Tall, brown skin, dark eyes, short black hair greying at the temples. Blue watch surcoat. | Arrives after the cart attempt. Keeps the alley clear, orders a ladder, records the displaced household and files the rescue report. He stays below and relies on you for the upstairs account. |

Checked Warin and Holbeck against the name list and current game text. Reserve both alongside the residents’ names at implementation. The watch and crowd stay in the background. Niles Fisk and Maude Harker retain their existing later shop reactions.

## Where everyone stands

From the lake inland, the player crosses the pier approach, the cart tipped against the stone step on the gravel track, then the fronts of two houses against the wall. The shed is on the lake side of the track, offset from the pier approach. The pier shelter lies beyond the burning shed, accessible along the bank. Water comes from the open working end of the pier or filled yard tubs when the footing is poor.

| Set | Fixed geography and props |
| --- | --- |
| Track | One tipped handcart laden with bedding, one loose wheel, a clear strip behind the pier posts, two buckets and a stack of spares. Other residents leave toward Weaver's Row. Only the Dallows are trapped. |
| Clemency's house | Sound street stair, locked upper room, one side window facing the Dallows across a four-foot alley. Inside are a long stout workbench with a detachable plank top, a coil of hauling rope, a fixed iron ring beside the window and the receiving laundry wheel. The room is empty at the start. |
| Dallows' house | Blocked street stair, one front window for the initial shout, one side window opposite Clemency's, a chair, a folded bedcover and the sending wheel. A shutter hook projects from the jamb beside Perkin’s left heel at sill height. The floor fails from the stair side toward the alley. No rear exit through the city wall. |

Perkin’s stick leans against his chair. The empty basket hangs outside Clemency’s window. The washing line can carry a light object or draw a heavier line across. It never bears a person's weight. The two sills are level, four feet apart. The six-foot bench top bridges their right halves with a foot of overlap at either end. Leave the left half free for Perkin to sit beside it. The fixed iron ring is on the sound side. The house rope serves as a handhold, with no one tied to it. The player stays on the sound side of the alley throughout. No route requires a jump back from the collapsing floor.

## Middle

Use the existing `dice_engine roll_skill_check` for each listed skill. Each approach is a separate action with a visible purpose. Resolve one approach per obstacle. Set a benefit only on success. On a miss, show the cost before moving on. No retries.

### K1 · One way through

**Goal** — Get water to the house so Clemency can come upstairs with you.

Clemency points out the line between the windows. You ask about the bench and learn it took two people to carry it upstairs. The tipped cart blocks the bucket line. Make one attempt.

| Approach | Success and cart state |
| --- | --- |
| Athletics DC 11 | Lift the cart while Clemency pulls the wheel free. Store `lift`. |
| Investigation DC 11 | Pass buckets behind the posts. Leave the cart for cleanup. Store `detour`. |
| Persuasion DC 11 | Get the crowd to pull the bedding out together. Store `unload`. |
| Mage Hand | Open the catch and tip out the load. Store `magic`. No roll. |
| Control Flames | Quench the blanket so everyone can lift safely. Store `quench`. No roll. |

Store the method in `dm_kf_cart`. A successful route sets `dm_kf_helper`. Water reaches the eave early and Clemency can come. On a miss the axle jams, the bank crumbles or the blanket tears. Set the method to `blocked` and leave the helper flag false. Clemency passes buckets over the load. Smoke reaches the upper window. These are consequences of one check with one point of influence on the rescue.

### K2 · Holbeck arrives

You lose sight of Tansy until she answers from the side window. Holbeck introduces himself, clears the alley and sends uphill for a ladder. Tell him two are upstairs. Clemency calls Perkin by name and Tansy explains he needs support. Explain the plank to her. Clemency shows the key to her locked upstairs room.

- **Line moving.** Follow Clemency upstairs. She hands you the key at the top.
- **Cart still blocking the line.** When the line stalls, ask her to stay and take the key at the cart. Go up alone.

No second challenge or recruitment menu.

### K3 · The laundry basket

**Goal** — Bridge the alley from Clemency's upper room.

Unlock the room and open the shutters. Show the empty basket outside your window and the walking stick beside the chair opposite. Tansy points out the shutter hook beside her father’s bent leg. Perkin wants her to cross first. She settles him in the chair so she can catch the plank. Show the bedcover, the laundry wheels, the iron ring, the house rope and the overlap at both windows before the choice. Move the bench beside the window to keep the landing clear. Clemency helps if upstairs. Retrieve the basket after either guiding loop result. Leave names and trades for the shelter register.

| Approach | Result on success |
| --- | --- |
| Athletics DC 12 | Lift the bench top level and push it squarely into Tansy's hands. |
| Sleight of Hand DC 12 | Send a loop over on the laundry line so Tansy can guide the far end into place. |
| Investigation DC 12 | Match the underside braces to the two sills so the plank seats firmly. |

**Optional tool.** If `has_hemp_rope`, offer to use your own fifty-foot Hemp Rope as a second line around the near end. Reduce the chosen K3 DC to 10. Use it to lower the plank into position from your side, then unloop it and coil it again before K4 on either result. The room's coil remains available to everyone for K4. Never silently spend, equip or discard the player's rope.

**Success** sets `dm_kf_braced`. Both ends are secure. **Miss** leaves the far end rocking on the raised sill. Perkin tells Tansy to fold the bedcover and wedge it under the rocking corner while he stays seated. Both her hands are free again, but the cloth compresses under weight. No second attempt to brace the plank.

## K4 · The last crossing

**Goal** — Get both people out before the floor gives way.

Perkin asks for knots a handspan apart. Secure the house rope to the iron ring and send the knotted length across in the basket. Perkin tests a grip. Tansy helps him sit beside the plank on the broad sill with his feet inside. He braces against the jamb and insists she cross first. Before she crawls across, Tansy slides the stick down the plank to the player, who props it beside the near window. Show her safely inside before the final choice. When Perkin turns toward the plank, his left boot catches behind the shutter hook. He shows how he can pull himself along the rope if he can get his foot free.

Early water keeps the side window clear of smoke. Clemency, if upstairs, steadies the near end. A well-seated plank stays level. On a miss the cloth compresses as Tansy crosses and the plank shifts. The floor at the far end begins to sink.

**One decisive check.** Start at DC 13. Subtract one for `dm_kf_helper` and one for `dm_kf_braced`. Compute afresh on redraw. Clear air and help are a single benefit. Every combination leaves a chance to save Perkin.

| Choice | Check | What the player is trying to do |
| --- | --- | --- |
| Hold the plank still while Perkin lifts his heel. | Athletics | Keep the board steady under his supporting hand while he frees his foot. |
| Look at the hook and tell him which way to turn his boot. | Investigation | Spot the open side of the hook, so he can turn his heel past it. |
| Get him to swing both legs on your count. | Persuasion | Convince him to release the jamb and commit to the turn before the floor gives way. |

**Success** frees his boot. Perkin pulls himself along the knots. Tansy catches his sleeve and you draw him inside before the far sill breaks. **Failure** means the plank twists, he turns into the hook or he freezes on the count. The sill fails before he gets onto the plank. The rope slips through his fingers. Its fixed end stays at the wall. Neither rescuer holds his weight. The plank drops into the cleared alley on both routes. No retry or healing prompt.

## K5–K6 · The shore and the two endings

Descend with Tansy, supporting Perkin on success. Bring the stick and give it to Tansy. If upstairs, Clemency goes ahead for a stool on success or waits on the bottom step after a fall. Otherwise the watch takes over the buckets when you return. Give her back the key. Tell Holbeck who got out or where to search. Pass buckets, roll the tub clear of the ladder or lead families to the shelter. The watch handles the other jobs. No further roll.

Holbeck confirms Clemency’s house is sound, takes details for the register and recognizes Perkin’s former trade. Keep the watch and displaced families in the background. On the loss route Perkin is missing until recovery.

**Everyone Accounted For** · `all_safe`

The shed and part of the Dallows' house are lost. The watch confirms everyone is out. Under the pier shelter, Tansy puts the stick in her father's hand. He tries to give it back.

> "You'll want it for the walk."
>
> "You'll be walking with me," she says.

Clemency offers them her spare room. Tansy helps Perkin home by the street. He never has to cross the alley again.

**One Short** · `one_short`

The watch contains the fire and recovers Perkin's body once the floor is safe to approach. Tansy waits at the pier with his stick across her knees. She asks Clemency to come with her to identify him. The player sees them return together. Clemency takes Tansy home. The watch takes charge of the body with Tansy's consent. Nobody remains missing.

**Common closure.** The track is cleared according to the cart method. Neighbors take the remaining households in and the watch guards the ruins. The ladder leaves with the watch. No follow-up investigation.

### Refusal and return visits

Leaving at K0 declines the quest permanently. The watch and neighbors contain the fire and save Tansy but lose Perkin, the same physical outcome as One Short. The player sees none of the rescue. Store `declined` separately from quest completion and never present it as a failed roll. Keep only Clemency and Tansy’s first names. No medal, sidebar objective, personal thanks or unseen account of the death.

On an immediate return after refusal, the watch has cordoned off the damaged end of the track. Show the barrier and the watch from outside, with no second invitation or claim that flames still burn hours later. Keep the accessible shops and district exit usable. For simplicity keep the cordon through the incident day on refusal. Only describe confirmed damage on later days. An unnamed resident can tell the player that a woman survived and her father died. Only that conversation unlocks those facts on this route. Off page the watch handles recovery and lodging as in One Short. Do not describe the fate of the stick on refusal.

## Reward and lasting effects

- **Everyone Accounted For** earns 8 Silver Marks (80 copper), one Heroic Inspiration award and one success toward level progression.
- **One Short** earns 4 Silver Marks (40 copper) for saving Tansy and protecting the row. No success credit or Inspiration. This is payment for witnessed work already done. The failed final check earns nothing.
- After the household leaves, the officer takes your name for his report. On the loss route he first acknowledges Perkin’s death. He explains that the Hall pays for rescues and tells you to ask at the public counters on Castle Hill from the following day. No mention of payment during the emergency. Close the quest and grant earned progression and Inspiration at Kilnshore.
- **Collection** at `dunmow/dunmow_hall.txt → dm_hall_counters_menu` uses the normal closure guard (Morning through Afternoon, excluding Hallowday and `street_life = "empty"`). Require `campaign_day > dm_kf_incident_day`, `dm_kf_state` equal to `all_safe` or `one_short` and `dm_kf_paid` false. No same-day acknowledgment. No expiry, forced wait, registration or Insignia. Refusal never qualifies. A woman at the rail finds your name in the watch report. Recheck the guard at hand-in, credit 80 or 40 copper once, mark paid and return to the counters. Keep collection instructions in the resolved entry until paid.
- Both accepted outcomes earn lasting local goodwill. Use the resolution itself for recognition, without inventing a citywide reputation meter. Clemency thanks the player by the pier on the first later daytime visit with residents outside. Her line differs by survivor count. After that, an occasional nod or greeting can replace routine street activity.
- At the shelter register before either departure Clemency says she will tell the people at the pawnshop and the house by the cherry tree who helped. On a later day, Niles and Maude can each credit her account and description once, after their normal introductions. Neither knows the player's name from that description. Keep references to Perkin conditional on witnessed knowledge. No discounts or new services.
- Use the damaged street for the incident day and six following campaign days. From day seven show the ordinary view again, with a one-time line about new roof boards and a replacement laundry wheel. This is a visible repair to the street frontage. Avoid claiming the whole tenement was rebuilt in a week. If visits skip the damaged interval, go straight to the repaired view.

## Systems and content handoff

The implementation uses the `dm_kf_` prefix. The scene lives in Dunmow and the campaign clock governs the report and repairs.

| Area | Implementation intent |
| --- | --- |
| Scene and state | New `web/mygame/scenes/dunmow/fire_on_kilnshore.txt`, id `fire_on_kilnshore`. Register via `compile.js` and the normal startup parts workflow. Store `dm_kf_first_day`, `dm_kf_incident_day`, `dm_kf_state` (unseen, offered, active, declined, all_safe, one_short), `dm_kf_step`, `dm_kf_cart`, `dm_kf_helper`, `dm_kf_braced`, paid, won and one-shot aftermath flags. No migration or fallback flags. |
| Replay | Remember the offer page so redrawing K0 shows the same decision. Commit once on the selected button. Keep the selected approach and roll result stable on redraw, including the rope choice. Use page-aware aftermath lines, single payment guard and distinct time call ids. Never increment a rescue score on page render. |
| Travel and clock | One continuous set piece. Accrue 30 minutes for clearing the street, organizing water, crossing and returning downstairs, then 30 minutes for containment and shelter, or 45 for containment and recovery. Total 60 or 75 minutes. Charge the first block on descent and the second at resolution. Never pause the crisis for half an hour between pulls. Use `hours_to_pass`, `minutes_to_pass`, `time_advance_call_id` and `dunmow/loomgate dm_advance`. Apply `calendar calc_exposure` for outdoor minutes only (15 in the first block, full second block). Refresh `calendar update_hub_condition` after advances. Keep normal hunger, fatigue, food use, neglect and death handling. No free meal, rest, HP loss or healing from the quest itself. |
| Checks and spells | Use `dice_engine roll_skill_check` with ordinary sidebar Guidance and Heroic Inspiration behavior. For Mage Hand and Control Flames use `dungeon dg_spell_source` with `mage_hand` or `control_flames`, display name, 0 and `cantrip`. Cache `dg_ss_can` and `dg_ss_tag` separately, recheck before `dg_spell_cast` and honor casting restrictions. No raw class gate. No spell extinguishes the whole building. Ordinary water is supplied locally. |
| Rewards | At the Hall only, guard `currency_add_amount` and `economy currency_add` with `dm_kf_paid`. At Kilnshore use `dice_engine heroic_award "fire_on_kilnshore"` once on full rescue, respecting the cap. Add `count_finished_fire_on_kilnshore` to `character_progression refresh_quests_finished` and count only permanent `dm_kf_won`. |
| Unused systems | No combat, battlefield, combat allies, terrain slots, enemy library, initiative, market price changes, harvesting, crafting, wages, consumable costs or new inventory items. The stick, basket, key, plank and house rope are scene props. Healing cannot restore a collapsed floor or cure Perkin's longstanding disability. |
| Sidebar and lore | `quest-data.js` goals follow K1–K4 in order, then help the watch contain the fire. No rescue count before the shout and no names before discovery. Add the `QUESTS.md` row at implementation. Four profiles. At K0 set `dm_kf_clemency_named` and `dm_kf_tansy_named`. At K2 set `met_warin_holbeck` and `dm_kf_perkin_named` when spoken. Set `met_clemency_wickes`, `met_tansy_dallow` and `met_perkin_dallow` at the K6 register on accepted routes only. Record death only after recovery. Keep temporary details out of permanent appearance. |
| Return surfaces | Apply damaged and repaired state to normal Kilnshore entry, `dm_ks_return`, `dm_ks_return_cherry`, direct `dm_ks_menu` returns and wait refreshes. Suppress incompatible ordinary activity beside the ruined shed. Clear quest-only scenery before going indoors or changing districts. Confirm city travel is unavailable on K0–K6 until district control returns. |

### Art and sound

| Backdrop key | State and framing |
| --- | --- |
| `dunmow_kilnshore` | Existing Day/Night pair verified in `scenery-data.js`. Use before the incident and after frontage repairs. |
| `dunmow_kilnshore_fire` | New Day/Night pair. Match the existing shoreline, pier, troughs, shed and tenements. Frame the cart out of view so either route works. Use for K0–K2 and immediate containment. |
| `dunmow_kilnshore_upper_room` | New Day/Night pair. From inside Clemency's room toward the facing side window, laundry wheels, iron ring beside the near window and narrow alley. Keep movable props and people out of the fixed art. Use K3–K4. |
| `dunmow_kilnshore_aftermath` | New Day/Night pair. Blackened shed, collapsed upper bay and roped-off frontage. Pier access and shop approaches remain clear. No bodies, active flames or fixed weather. Use at handover and on damaged returns, including returns from the day after refusal. On the refusal day keep the ordinary shoreline view facing away from the damage, with the cordon described in text. |

Register the new scene in `scenery.js` with a scene-specific `scenery_subplace` rule. Give the hub its own damage override. Preserve Kilnshore's existing waterfront and `small_waves_river` layer. During the emergency replace casual street chatter with bucket calls, running feet and a building fire. Muffle the street upstairs. Let the wheels creak when the basket carries the rope. Restore ordinary waterfront sound after containment. New sound descriptions are asset requests, not verified catalogue keys.

## Step 2 self-audit

### Sources and player knowledge

| First page | Witness or evidence | Later use |
| --- | --- | --- |
| K0, both choices | You see the fire and blocked lane. The women call out to each other. | Clemency and Tansy are known by first name only. No cause is stated. |
| K1, accepted | Clemency explains the workbench and how heavy it is. | Ask her to help. The cart result decides her availability. |
| K2, accepted | Holbeck introduces himself. Clemency names Perkin and Tansy answers from the side window. | Use these names upstairs. The watch keeps the alley clear. |
| K3, all accepted paths | Tansy shows the shutter hook. The player sees the chair, ring, plank, rope and bedcover. | Use first names only. The visible hook supports the K4 Investigation choice. |
| K4–K6 | Tansy and the player witness the crossing. Clemency witnesses it only upstairs. Clemency gives the names and washing work at K6. The watchman recognizes Perkin’s former trade and she confirms it. The watch sees the return, hears the account and confirms survival or recovery. | The officer records your name after the rescue. The Hall learns through his report on a later day. Report the fall before confirming death. Shops learn through Clemency on later days. Refusal knows only K0 until a resident speaks. |

### Shared pages and continuity

- **K1 from acceptance.** At the cart with Clemency. Keep the crowd behind it.
- **K2 from success.** Water reaches the eave. Track whether the cart was moved or bypassed.
- **K2 from a miss.** Water goes over the cart and the eave catches.
- **K3 with help.** Clemency helps drag the bench and steadies the plank. She calls for the watch on a fall.
- **K3 alone.** Clemency stays at the cart. You move the bench and call for help yourself on a fall.
- **K4 with a firm plank.** Tansy has both hands free. Any personal rope is already recovered.
- **K4 with a rocking plank.** The folded cloth settles as Tansy crosses. Clemency steadies the near end only if present. The house rope is available regardless of gear.
- **K5 after success.** Three people come down, plus Clemency if she came upstairs. Tansy takes the stick and gives it to Perkin at K6.
- **K5 after failure.** Two people come down, plus Clemency if she came upstairs. Tansy keeps the stick. Only the watch recovers Perkin.
- **K6 after any containment job.** All three routes end at the pier shelter. Acknowledge the exact work performed before the shelter register. The officer asks your name for his report after the household leaves. Pay only on a later day at the Hall. The watch handles any remaining buckets, tub or escort duty.
- **District returns.** Accepted routes remember the witnessed rescue. Refusal sees only public aftermath. The shopkeepers never thank a player who walked away.

### Time, weather and closure

- Keep the fire visible under cover in rain or snow. In fog the cry leads you to the window. In storms the crowd comes from shelter. No active trade, weekday, particular fire cause or open ferry is required.
- No combat conflicts. Keep all methods available in all weather. Refresh conditions after each time charge. Treat ordinary district closures independently. The latest start plus 75 minutes stays on the same campaign day. Later dialogue uses elapsed days, never an assumed weekday or season.
- The decision to help or leave is explicit at K0. No subsequent bargain, investment, compulsory item donation or unexpected decision for the player. The final check follows the chosen action directly. Both endings clear the fire, account for all residents and close the job. No sequel flags.
- **Design choices for review.** The pitch left refusal, partial pay and advancement open. This outline assigns refusal the same loss of life without quest participation, pays four marks for the successful portion of a partial rescue and reserves progression credit for saving both. The rescue uses one adjoining room instead of a separate rooftop route. The report reaches the public counters from the following campaign day. The optional magic uses existing utility cantrips. No new water, cold or healing effect is assumed.

### Outcome check

| Clemency upstairs | Plank seated | Final DC |
| --- | --- | --- |
| Yes | Yes | 11 |
| Yes | No | 12 |
| No | Yes | 12 |
| No | No | 13 |

For each row, a final total equal to the DC saves Perkin. One point below loses him. The three skills use the same threshold. The helper is a person in the scene, so do not also award automatic advantage for the same benefit. The player's own rope affects K3 only.

### Checks for the eventual build

Exercise first visit, same-day reentry, later eligible arrival, hours just outside the window, both district travel methods, shop returns, Hallowday, severe weather, refusal and immediate return. Cover all four preparation combinations against both final results, each spell with and without casting access, rope ownership and recovery, all three closing actions, a full Inspiration pool and a dossier redraw at every paid, timed or rolled page. Verify elapsed time, food and exposure, repeated progression refresh, discovery order, both shops, the seventh-day art change and a player who skips the entire repair period. Provide dev-hub presets and scripted engine runs when built.

**Status.** Implemented in Dunmow. Three custom day and night pairs cover the fire, the upstairs window and the aftermath. The emergency uses existing crowd, fire, room and waterfront recordings.
