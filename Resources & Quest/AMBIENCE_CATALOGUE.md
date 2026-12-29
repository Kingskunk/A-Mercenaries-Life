# Generated scenery ambience

Search this list before commissioning another recording. The names are stems in `ambience/`. A loop uses `.ogg` directly. Each one-shot has four alternative takes, `_1.ogg` through `_4.ogg`. Play a single take at a time.

These descriptions give the intended source and reuse context. Only explicit listening notes describe player feedback. Audition all four takes before assigning a new meaning, especially if the sound could imply an unseen character, danger or player action. For older backgrounds, weather and travel loops see `SOUND` and `OVERLAY` in `web/mygame/ambience.js`. Combat has its own [guide](COMBAT_AUDIO.md).

## Camp

| Stem | Use |
|---|---|
| `camp_fire` | Loop of a small outdoor fire. Only while lit. Lower for a banked fire. Use hall_hearth for occasional pops. |
| `camp_horse_breath` | Resting mount exhaling. **Listening note** ? can sound like a person breathing. Only use with an established horse. Avoid for player exertion, sleepers or as the sole clue that a horse is nearby. |
| `camp_horse_graze` | Horse feeding on grass. Requires a horse and dry, mild conditions. |
| `camp_bedding` | Bedroll shifting. Requires camp kit. |
| `camp_canvas` | Shelter fabric moving. Requires camp kit. |

## Outdoor loops

| Stem | Use |
|---|---|
| `hill_breeze_grass` | Wind over grassy uplands and moors. |
| `hill_breeze_stone` | Exposed stone and quarry settlements. |
| `shore_pilings` | Water at timber supports. Prefer built waterfronts. |
| `shore_tide` | Tidal water along the shore. |
| `wood_edge` | Sparse brush, breaking twigs and wings over the woodland road or settlement. The location supplies its own background. |
| `wood_holt` | Denser overhead foliage in deep woods or logging country. |
| `wild_verge` | Roadside vegetation in open country or on a riverbank. |
| `wild_meadow` | Open grassland and plains. |
| `wild_ridge` | Wind on exposed rocky heights. |
| `wild_ravine` | Scree and grit with short, panned rock echoes. Keep the mountain road behind these at 34% by day. |

## Outdoor one-shots

| Stem | Use |
|---|---|
| `farm_cart` | Passing rural cart on a lane. |
| `farm_cow` | Cattle lowing near pasture. |
| `farm_dog` | Distant domestic barking around inhabited farms, including at night. |
| `farm_hens` | Daytime poultry in a yard. |
| `farm_horse` | Horse activity near stables or remount yards. Independent of player ownership. |
| `farm_quarry` | Stoneworking at an active quarry. |
| `farm_sheep` | Bleating over grazing land, including the moors. |
| `shore_ducks` | Waterfowl on sheltered water, rivers or marshes. |
| `shore_gull` | Gull calls at the coast. |
| `shore_mooring` | Strain and movement of moored boats at a landing. |
| `shore_nets` | Fishing gear being handled at a working shore. |
| `town_patrol` | Passing watch, including night rounds. |
| `town_smith` | Distant metalwork near an active smithy. |
| `town_steps` | Passing pedestrians. Avoid syncing to player travel. |
| `town_trade` | Trading activity on a busy street. |
| `town_wagon` | Wagon traffic on town streets. |
| `wood_axe` | Chopping at a working timber site. |
| `wood_bird` | Daytime woodland bird call, also used on forest roads. |
| `wood_branch` | Branch movement, suitable after dark. |
| `wood_fall` | A tree coming down. Rare, restricted to active logging. |
| `wood_saw` | Sawing during timber work. Respect work breaks. |
| `wild_brush` | Underbrush rustling. Leaves the source unidentified. |
| `wild_frogs` | Night calls at marshes and riverbanks. Skip in cold weather. |
| `wild_lark` | Daytime birdsong over open fields. |
| `wild_owl` | Nocturnal woodland call. |
| `wild_raven` | Daytime calls above rocky ground. |
| `wild_reeds` | Waterside vegetation rustling, including cold nights. |
| `wild_scree` | Loose stones shifting on steep slopes. |
| `wild_wings` | Brief wingbeats across multiple habitats. |
| `wild_woodpecker` | Daytime drumming in wooded terrain. |

## Inns

Each pair gives a common-room loop and its muffled guest-room counterpart. Choose the same establishment upstairs and downstairs.

| Hall | Upstairs | Setting |
|---|---|---|
| `inn_rural` | `inn_rural_upstairs` | Village inn |
| `inn_coaching` | `inn_coaching_upstairs` | Roadside stop or town inn |
| `inn_merchant` | `inn_merchant_upstairs` | Merchant clientele, including Hartwell |
| `inn_rough` | `inn_rough_upstairs` | Rougher taverns and working districts |

| One-shot | Use |
|---|---|
| `hall_bench` | Wooden seating shifting. |
| `hall_dice` | Dice rolling at a table. |
| `hall_dishes` | Crockery during meal service. |
| `hall_door` | Door movement in a public room. |
| `hall_hearth` | Short fire detail. Also used over a lit campfire. |
| `hall_laugh` | Occasional laughter among patrons. Avoid solemn scenes. |
| `hall_steps` | Indoor footsteps, including late at night. |
| `hall_tankard` | Drinking vessels at a table or bar. |

## Shops and trades

Use the active counter ID and resolved interior together. Several offices and outdoor stalls share shop artwork. Leave those alone. The script controls opening hours. These sounds imply ongoing work, so never use them to signal a successful purchase.

| Stem | Use |
|---|---|
| `shop_room` | Sparse board and beam sounds. Staffed counters add their own work sounds after 1.5 to 4.5 seconds, then every 8.5 to 20.5 seconds. Forges keep their own timing and hammering. |
| `shop_parcel` | Wrapping paper folded round goods on a counter. |
| `shop_drawer` | Small wooden drawer sliding and closing. Also suitable for a staffed office. |
| `shop_glass_vials` | Small apothecary bottles touching on a bench. |
| `shop_mortar` | Pestle grinding dried herbs in a stone bowl. |
| `shop_cloth` | Wool unfolding across a tailor's table. |
| `shop_shears` | Tailoring scissors cutting fabric. |
| `shop_bellows` | A forge bellows pushing air into coals. |
| `shop_quench` | Hot iron briefly hissing in a water trough. Reserve for active forges. |

## Port Valen Council Hall

The concourse mixes `ambience_background_chatter` with `interior_city` and `interior_street`. Voices peak at midday, thin out in the afternoon and rise when people shelter from storms. Mix `sacred_steps` for the limestone floor with `hall_bench` and `office_papers`. The upstairs gallery keeps voices and street noise lower, with occasional seating and paper sounds. Public activity stops at dusk and on Hallowday. The court, tax windows and hiring hall keep separate workroom profiles.

## Village gathering halls

The shared gathering hall backdrop and the Barolo and Broadmead halls use the `village_hall` profile. Layer `home_room` timbers with `interior_village` and `interior_street` in daylight, even when the village belongs to a city district. Use `office_papers` and `hall_bench` for occupied daytime business. Check the entry scene's opening flag when one exists. Only the Cross Hall adds `home_hearth` during severe weather, when its description explicitly lights the fire.

## Whitefold Fleecefold

Use `openSided: true` with `indoor: true` to blend rain from the yard with roof patter while sheltering the listener from wind. The Fleecefold plays the unfiltered village at 32% in full daylight and 8% during severe weather or on empty streets.

The open-sided barn uses Whitefold's `generic_village` and sparse `home_room` timbers. Mix `farm_sheep` from the pens with `shop_cloth` for fleece handling and `office_papers` for Common Room notices. Leave only the sheep active when the staff are away. Storms quiet the village and bring roof rain while the sheep shelter. Work and pen cues stop at dusk.

## Working interiors

Ashrun Holt uses woodland activity, benches and cloth at the loom, with a hearth in bad weather. Brinewick mixes the village and tide behind notices and benches. Haylofts carry the farmyard by day and countryside at night. No jar handling in the Palmcote stealth scene.

Langston, Hartwell and Harwick use a staffed municipal counter with street noise and low chatter. Ysolde's workroom has a scribe and stove. Halda's workshop keeps the hammering ahead of the city background. Town inn rooms mix their upstairs recording with sparse timber and the street. Silt Conduits storage rooms keep the local water and cave sounds under timber.

## Offices, watch rooms and warehouses

Offices and guardrooms use `shop_room` with separate work sounds and daytime street activity. Match the specific room because chapels and other public buildings share the civic background. Office work stops after hours. The watch keeps a night shift. The Black Pike Steward's office shares the Muster Hall's `interior_village` street, a little softer, with faint `ambience_background_chatter` from the people waiting next door.

| Stem | Use |
|---|---|
| `office_quill` | A pen scratching out a few lines on parchment. Use at active clerks' desks and public counters. |
| `office_ledger` | A thick account book page turning. Also suits quiet private offices. |
| `office_papers` | A stack of documents tapped square on a desk. |
| `guard_keys` | Iron keys shifting on a guard's belt. Avoid using as confirmation that a lock opened. |
| `guard_mail` | Chainmail rings and leather shifting as a guard moves. Avoid empty posts and outdoor notice boards. |
| `warehouse_room` | Retired from the mixer. Warehouse lofts and Cargo Quay use sparse `home_room` timbers with a separate `warehouse_beam` cue. Add street sounds for town lofts or `shore_pilings` at Cargo Quay. |
| `warehouse_beam` | Occasional timber creak as a building settles. Use sparingly overhead in stores and lofts. Keep out of underground and pre-reveal rooms where noises could hint at danger. |

The indoor layers use existing cues and filtered excerpts of outdoor recordings. Rebuild them with `python tools/make_interior_ambience.py` followed by `node tools/make_ambience.js --manifest-only`. The old room MP3s are retired. Keep the silent gaps when mixing.

## Homes and private rooms

Choose a profile in `homes` by the room the story actually shows. Retain local details such as Talia's river and Janna's waterwheel. Private bedrooms stay quiet and rented inn rooms keep their own upstairs mix. The manor layers the existing distant household recording at low volume.

| Stem | Use |
|---|---|
| `home_room` | Three soft timber sounds over 97 seconds. Long silent gaps are intentional. No occupants or fire implied. |
| `interior_street` | Occasional muffled footsteps and wagons through closed walls. Only for rooms facing a populated street in daylight and mild weather. |
| `interior_city`, `interior_town`, `interior_village` | Continuous 96-second street recordings with a crossfade at the loop point. Only individual carts and footsteps have scheduled gaps. Street-facing shops retain the outside sound during conversations. Keep it lower in private rooms and on Hallowday. |
| `interior_canvas` | Sparse canvas movements inside a tent. |
| `home_hearth` | Loop of low embers in a domestic fireplace or warm stove. Use only with evidence of a fire. Greybank has cold ash, Rennick's grate is cold and a fitted grate at Lantern Lane alone does not imply a lit fire. |
| `home_floorboard` | One board settling. Sparse structural creak, including at night. Avoid earthen floors and scenes where an unexplained sound could signal danger. |
| `home_crockery` | A single earthenware cup set on a table. Daytime detail for inhabited rooms, quieter than tavern dishes. |
| `home_chair` | A wooden kitchen chair shifting across the floor. Use around occupied tables only. |

## Stable yards

Town yards use city day and night backgrounds. Village yards use village backgrounds. Both remain outdoors in rain. Horses can belong to other guests. Reserve camp_horse sounds for the player's own mount.

| Stem | Use |
|---|---|
| `stable_stalls` | Short movements of bedding, leather and wood, quieter at night. The open yard and animal cues are separate. |
| `stable_hooves` | Stationary horse shifting weight on cobbles. Town yards only. Avoid for riding or walking travel. |
| `stable_tack` | Hanging bridle leather and a small buckle moving. Suitable for town and village stalls. Reuse farm_horse for daytime horse activity. |

## Cathedral and chapels

Rebuild the following layers and the revised fort, stable, woodland and ravine recordings with `python tools/make_ambient_layers.py`, then `node tools/make_ambience.js --manifest-only`. Leave the silent gaps intact.

| Stem | Use |
|---|---|
| `stone_hush` | Four soft movements of stone and grit with short reflections in 101 seconds. Replaces the tonal indoor recording in shrines, tombs and temple rooms. Only the True Sun library adds soft timber. |
| `marsh_insects` | Irregular excerpts from the cricket track. Layer over quiet night nature in open marshes. |
| `gaming_tables` | Coin handling and dice at intervals. Use on the Black Lantern floor only. |
| `curtain_chatter` | Filtered conversation behind the Black Lantern curtain. Add soft whispers and a rare bench shift. |
| `pavilion_camp` | Camp activity softened by canvas. Use with cloth and paper sounds in the Cadre medical pavilion. |

Port Valen's side chapel carries a little of the nave through the arch. Alderford's smaller chapel adds the muffled river instead. Keep the True Sun temple and Ashstone Barrow on their intentionally quiet backgrounds.

| Stem | Use |
|---|---|
| `sacred_nave` | Spacious, hushed stone interior with distant movement. Strongest during Hallowday services, subdued overnight. |
| `sacred_steps` | Distant shoes echoing on stone in the occupied cathedral. Avoid for player movement. |
| `sacred_pew` | A wooden pew shifting under a worshipper. Keep out of sleeping areas, overnight vigils and empty ruins. |

## Fort yards and watches

| Stem | Use |
|---|---|
| `fort_courtyard` | Banner fabric, timber and passing wings. Keep the wall wind low and let the location schedule patrols and drills. |
| `fort_shield_drill` | A few soft practice blows on a wooden shield at a distance. Only during the militia drill at Fellgate or the men-at-arms drill at Carrowmark. Avoid night watches, maps and bounty boards. |

The four daytime yard descriptions rotate by hour. Keep `fortScenes` in sync with the fort scenes. The original `military_camp_ambience` has prominent sword clashes. Reserve it for active military settings such as the Carrion training compound. Overnight bivouacs use camp_fire with the local marsh or gatehouse wind. Hartwell Keep keeps its quieter ridge and distant town mix.

## Weather and shelter

| Loop | Sound and use |
| --- | --- |
| `rain_roof` | Muted patter on wooden shingles heard from inside. Use in above-ground rooms during rain, sleet and storms. Keep open yards and underground spaces free of roof noise. |
| `rain_canopy` | Fine rainfall across broad leaves with heavier drops. Strong in forests and woodland camps, lighter around wooded settlements. Mix with the open rain or storm loop. |

Each 36-second loop blends four takes. Open terrain retains weather_rain. Sleet shares the mix with weather_wind. Snow preserves the ridge and ravine layers, while blizzards take over. Storm thunder recedes under shelter and is the only weather heard below ground. Underwater scenes exclude all weather.

## Underground water

| Recording | Sound and use |
| --- | --- |
| `cave_stream` | 36-second loop of shallow fast water over rock in an enclosed passage. Follow the Weeping Cavern stream through Hallway 25 into the Emerald Artery. Use a quieter layer beneath the slab bridge in Deep Ashstone. |
| `cave_drip` | Four individual drops into a puddle with a short cave echo. Use intermittently in damp passages, by sheltered pools and in Redvein's south tunnel. Keep dry tombs, submerged scenes and loud waterfall rooms free of this cue. |

The existing `waterfall_ambience` supplies the roar at the source. Reduce it for distant falls and thin cascades. The hidden cave mouth already has flowing water in the ice recording. Avoid doubling its stream.

## Dry caves and crypts

| One-shot | Sound and use |
| --- | --- |
| `cave_draught` | Brief air through a fissure. Use at the Coffin Hall roof gap, Hallway 27, the Deep Ashstone back door and the lever hall only after the slab rises. |
| `cave_grit` | A small scattering of grit onto stone. Use near rubble, broken ledges and dry roots. Keep separate from scripted collapses and footsteps. |
| `crypt_stone_settle` | A distant settling stone with a hollow echo. Use in vaulted tombs, burial passages, Coffin Hall and Hall of Scales. Avoid implying an encounter. |

Dry cues first play after 24–39 seconds, then every 75–140 seconds regardless of daylight. The Forgotten Shrine and Gilded Reliquary retain their hush. Hallways 27 and 34 share artwork. Only 27 carries faint sound from the stream behind it.

## Silt-Gate Channels

| Loop | Sound and use |
| --- | --- |
| `silt_tide` | Water slapping stone steps inside brick channels. Four takes blended into a 20-second loop. Use at exposed channel edges, especially the Landing and Gate Hall at high tide. |
| `silt_tide_below` | The same water filtered through masonry. Use for the low Gate Hall basin and the high tide beneath dry floors. Keep the Vault silent of water at low tide. |

Match `dg_tide_check` in dungeon.txt. Night and Pre-Dawn mean high water. The 18 positions share one backdrop, so follow `dg_pos` in `siltRooms`. Use cave drips and small streams in wet passages, grit near rubble and draughts near shafts. The prologue sewer has its own mix.

## Cellars and the Singing Tunnel

| Recording | Sound and use |
| --- | --- |
| `cellar_overhead` | Replaces `cellar_room`. Five distant cart passes, filtered through stone, across 103 seconds with silence in between. Also used under the Palmcote pressing floor. Keep both Hartwell door states free of footsteps, nearby knocks and drops. Domestic cellars add floorboards, Barolo adds occasional timber movement and the flooded granary adds the spillway and drops. |
| `mine_pick_taps` | Four short sequences of three slow iron pick strikes, assembled from individual taps. Only in Redvein's Old South Tunnel during the investigation before the broken wall. Stop at the wall, gas explosion or combat. Leave only drips after clearance. Avoid generic mine use because this sound is a clue. |

## Adding or reusing sounds

Name the audible source before its action when ambiguous. Record the setting, prerequisites and listening concerns here. Reuse the existing stem across settings via the prefix selection in `tickAccent`. Check the scene profile and time pools before enabling it. After adding or renaming runtime files, run `node tools/make_ambience.js --manifest-only` and `node tools/test_farm_ambience.js`. Update any local listening pages that construct the old name.
