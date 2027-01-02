/*
 * AMBIENCE -- the page's background sound follows where the player is, the hour and the weather (2026-10-14).
 *
 * LAYER 1, the place bed: web/mygame/scenery.js works out where the player is (placeNames: an inn, a shop, a dungeon, an overworld tile, a district); SOUND below says which loops each
 *   place plays. A place has a day loop and/or a night loop (the day one fading in through the dawn and out through the dusk, the night one the other way, on the same curve as the
 *   backdrop) or one loop for every hour ("all"). A side with no loop is quiet at that hour.
 * LAYER 2, the weather on top: weather_rain (wet), weather_storm (a storm; the rain loop if there is none), weather_thunder (a storm, over the rain), weather_wind (snow) and
 *   weather_blizzard (a blizzard; the wind loop if there is none). Rain changes under leaves and roofs.
 *   Below ground only distant thunder carries through. A missing surface recording falls back to open rain.
 * LAYER 3, travel: on the overworld, on open ground, horseback_travel (hooves) plays for a player who has a horse and a softer footsteps loop for one on foot. Weather plays over it.
 * Roads: wildernessView distinguishes woodland tracks, open grassland and hills. A tile with a stream or river
 *   (ashrun_mouth, greybank_rise, upper_longshade, west_longshade, deep_longshade) lays river_current_stream softly over it through OVERLAY, so the water is a layer and not part of the bed.
 * The Black Sinks battle plays siege_with_magic for the Cadre and siege_battle for everyone else.
 *
 * TO ADD SOUND: put Name.mp3 (any length) in /Sounds, run  node tools/make_ambience.js  (it cuts a seamless ~1 MB loop into /ambience and rewrites ambience-data.js), then  node compile.js.
 * A loop's name is its file name in lower case with underscores (Forest_Day.mp3 -> forest_day). Then add the place to SOUND (and a name to ALIAS if the place has several names).
 *
 * Plain <audio> elements, not Web Audio: they stream (a 150 s stereo loop decoded to memory is 57 MB), and they play from file:// where fetch is blocked. Fades are stepped here. Browsers
 * stay silent until the player has clicked or pressed a key once; the first gesture starts everything. The browser leaves a short hole when an <audio loop> restarts, however seamless the file
 * is (measured 2026-12-30: about 5 ms of silence, plain to hear in wind), so a bed never restarts: blend() starts a second copy of the file before the first one ends and fades between them.
 * Volume and mute are kept in localStorage "ambience".
 * CONTROLS (2026-10-15, the user's choice: no button on the rail): the game's Menu > Change settings has "Turn the sound up", "Turn the sound down" and "Mute the sound" (web/ui.js textOptionsMenu calls
 * Ambience.louder / quieter / toggleMute), and the S key toggles mute from anywhere (listed in the keyboard shortcuts). While the read-aloud voice is playing the ambience ducks to about a third of its
 * level and comes back when the voice stops.
 */
(function () {
  "use strict";
  var FILES = window.AMBIENCE_FILES || [];
  var LUTE_TRACKS = {
    1: "ode_to_the_queen_lute",
    2: "sway_as_we_kiss_lute",
    3: "the_plane_meld_molag_bal_lute",
    4: "warrior_goddess_mother_of_nords_lute"
  };
  var LUTE_SONG = {
    ode_to_the_queen_lute: true,
    sway_as_we_kiss_lute: true,
    the_plane_meld_molag_bal_lute: true,
    warrior_goddess_mother_of_nords_lute: true
  };
  if (!FILES.length) return;
  var BASES = ["ambience/", "../../ambience/", "../ambience/"];   // where the folder may be, relative to the page
  var FADE = 3;                                                     // seconds for a layer to fade in or out
  var base = null, probing = false, layers = {}, unlocked = false, lastLuteCue = 0, cfg = { vol: 0.5, mute: false };

  // what each kind of place plays: day (by day), night (at night), all (at every hour). indoor: the weather is muffled there.
  var SOUND = {
    forest: { day: "forest_day", night: "forest_night" },
    city: { day: "city_day", night: "city_night" },
    harbor: { all: "medieval_harbour" },
    boat_travel: { all: "ship_sea_river_boat_travel_anytimeofday_waves_soft_talking_softboatcreaking_rope" },
    dredge_end: { all: "medieval_slums" },
    black_oath_gangway_loft: { all: "medieval_slums", level: 0.18, indoor: true },
    black_oath_blind_arch: { all: "medieval_slums", level: 0.18, indoor: true },
    black_oath_upstairs_room: { all: "medieval_slums", level: 0.18, indoor: true },
    black_lantern: { all: "ambience_background_chatter", level: 0.48, indoor: true },
    black_lantern_back: { all: "curtain_chatter", level: 0.18, indoor: true },
    village: { day: "generic_village", night: "generic_village_town_night" },
    generic_town_stable: { day: "city_day", night: "city_night", level: 0.29,
      accentPrefix: "stable_", accents: ["horse", "hooves", "tack"], nightAccents: ["tack", "hooves"] },
    village_stable_yard: { day: "generic_village", night: "generic_village_town_night", level: 0.31,
      accentPrefix: "stable_", accents: ["horse", "tack"], nightAccents: ["tack"] },
    stenmark_village_stable: { day: "generic_village", night: "generic_village_town_night", level: 0.18, indoor: true,   // inside the stable, so the village is faint
      accentPrefix: "stable_", accents: ["horse", "tack"], nightAccents: ["tack"] },
    cathedral: { all: "sacred_nave", indoor: true, accentPrefix: "sacred_", accents: ["steps", "pew"], quietNight: true },
    chapel: { all: "sacred_nave", indoor: true },
    village_room: { day: "generic_village", night: "generic_village_town_night", level: 0.18, indoor: true },
    woodland: { day: "woodland_village", night: "generic_village_town_night" },
    shop: { all: "home_room", level: 0.45, indoor: true },
    village_hall: { all: "home_room", level: 0.48, indoor: true },
    fleecefold: { day: "generic_village", night: "generic_village_night", indoor: true, openSided: true },
    press_house: { all: "cellar_overhead", level: 0.20, indoor: true },
    warehouse: { all: "home_room", level: 0.48, indoor: true },
    council_hall: { all: "home_room", indoor: true },
    civic_indoor: { all: "home_room", level: 0.45, indoor: true },
    vane_contract_office: { all: "home_room", level: 0.45, indoor: true },
    ysolde_workroom: { all: "home_room", level: 0.40, indoor: true },
    varren_armory_shed: { all: "village_blacksmith_ambience", level: 0.38, indoor: true },
    kestrel_watchtower_room: { all: "home_room", level: 0.35, indoor: true },
    lodgings: { all: "home_room", level: 0.45, indoor: true },
    factors_hall: { all: "home_room", level: 0.45, indoor: true },
    "7_lantern_lane": { all: "home_room", level: 0.45, indoor: true },
    langston_hall: { all: "home_room", level: 0.45, indoor: true },
    bathhouse: { all: "bathhouse_ambience", indoor: true },
    blacksmith: { all: "village_blacksmith_ambience", indoor: true },
    private_supper: { all: "interior_palace_or_lage_noblehouse_distantalking_guardpatrol_crackling_fire", level: 0.55, indoor: true },
    wedding_hall: { all: "noble_gala_party_talking_glassclinking_softlaughter_nomusic", level: 0.72, indoor: true },
    patrician_gala: { all: "interior_palace_or_lage_noblehouse_distantalking_guardpatrol_crackling_fire", level: 0.50, indoor: true },
    medical_pavilion: { all: "pavilion_camp", level: 0.26, indoor: true },
    warcamp: { all: "military_camp_ambience", indoor: false },
    hartwell_keep: { day: "city_day", night: "hill_breeze_stone", level: 0.18,
      accentPrefix: "town_", accents: ["steps"], quietNight: true },
    tent: { all: "interior_canvas", indoor: true, level: 0.4 },
    quiet_dwelling: { all: "home_room", indoor: true, level: 0.48 },
    bivouac: { all: "camp_fire", level: 0.36 },
    fort: { all: "fort_courtyard", level: 0.56 },
    marshland: { day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marsh_insects" },
    undercroft: { all: "cellar_overhead", level: 0.39, indoor: true },
    tavern: { day: "quiet_tavern", night: "crowded_tavern", indoor: true },   // it fills up as the day ends
    funeral_tavern: { all: "crowded_tavern", indoor: true },   // Maybelline's service fills the Pickled Hen even during the day
    sewer: { all: "sewer", indoor: true },
    silt_conduits: { all: "sewer", indoor: true },
    open_road: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night" },
    barolo_quarry_arch: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night", level: 0.24, indoor: true, openSided: true },
    barolo_belward_terrace: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night", level: 0.32, indoor: true, openSided: true },
    highland: { day: "mountain_road_day", night: "nature_outdoors_night" },   // scree, cliffs and gorges under the mountains (2026-12-03)
    // Unoccupied temples and tombs share isolated stone sounds, without a sustained pitch.
    temple_hall: { all: "stone_hush", level: 0.32, indoor: true },
    temple_crypt: { all: "stone_hush", level: 0.26, indoor: true },
    mine_tunnel: { all: "cave_tunnel_underground_quiet_calm_heavysilence", level: 0.45, indoor: true },
    temple_grounds: { day: "generic_village", night: "nature_outdoors_night", level: 0.4 },
    siege: { all: "siege_battle" },
    underwater: { all: "ambience_undewater", indoor: true },
    ice_cave: { all: "cold_cave_wind_cracking_ice_no_flowing_water", level: 0.39, indoor: true },   // an old, round cold in the rock: a draught and cracking ice (2026-12-08)
    ice_cave_water: { all: "cold_cave_wind_cracking_ice_with_flowing_water", indoor: true },   // the same, with water running through it
    waterfall: { all: "waterfall_ambience", indoor: true },   // under the water (the Ashstone Barrow's pool, 2026-12-07)
    // A street or lane mid-panic (a chase, a shout, a shock) replaces the normal city day/night bed outright rather than
    // layering over it, so the fear reads as the room tone itself and not as a quiet background detail.
    panicked_crowd: { all: "ambience_panicked_crowd" }
  };
  // a place name (from Scenery.placeNames) that plays another kind of place's sound
  var ALIAS = {
    civic_port_watch: "city", port_valen_river_gate: "city", generic_city_street: "city",
    generic_city_slum_street: "dredge_end", dredge_boat_sheds: "dredge_end",
    dredge_duckboard_market: "dredge_end", dredge_flooded_lower_steps: "dredge_end",
    dredge_lamp_stair: "dredge_end", dredge_upper_gangways: "dredge_end",
    middle_ward_bakehouse: "shop", port_valen_middle_ward_house_move: "city",
    patrician_avenue: "city", patrician_inner_gate: "city", patrician_terrace_walk: "city",
    patrician_gilt_needle: "shop", generic_parlour: "quiet_dwelling",
    langston_mayors_house: "city", langston_mayors_parlor: "quiet_dwelling",
    langston_bandit_camp: "forest", langston_dryads_clearing: "forest",
    rois_grove: "forest", rois_grove_shelter: "quiet_dwelling",
    generic_camp_tent_interior: "tent", village_shrine: "village_room",
    forrest_village_stable: "village_stable_yard", oatcroft_stable: "village_stable_yard",
    whitefold_cut_road_collapse: "highland", whitefold_outer_pasture: "highland", whitefold_fleecefold: "fleecefold",
    longshade_forest: "forest", woodroad: "open_road", forest: "forest",
    vermilion_weald: "forest", vermilion_weald_north: "forest", vermilion_weald_south: "forest",   // the three Stenmark forest tiles (2027-01-01)
    longshade_watchtower: "forest", longshade_barks_glade: "forest", longshade_root_hollow: "forest", longshade_trampled_clearing: "forest",
    longshade_burning_grove_burning: "forest", longshade_burning_grove_charred: "forest", longshade_fluralainns_grove_regrowth: "forest", longshade_fluralainns_bower: "forest",
    overworld_forest_road: "open_road",   // fallback when woodland recordings are unavailable
    western_vale_road: "open_road",
    downs_road_bend: "open_road",
    stenmark_road: "open_road",
    ashbrook: "open_road", coldhearth: "open_road",   // ruins on the open moor: wind and no people (2026-12-30)
    keldrow: "village",
    stainbeck: "village",   // the iron village; OVERLAY adds its stream
    road: "open_road", overworld_hilly_road: "open_road",   // the kind of an overworld tile (Scenery.placeNames ends a tile's names with it)
    marsh: "marshland", plains: "open_road", hills: "open_road",   // the wild kinds of an overworld tile (2026-12-03); a named tile below wins over its kind
    the_rattlestone_foothills: "highland", the_scar_hills: "highland", the_gullet_gorge: "highland",
    ashstone_barrow: "open_road",   // the barrow's hilltop: wind over open ground (2026-12-05)
    ashstone_barrow_coffin_hall: "temple_crypt", ashstone_barrow_hallway: "mine_tunnel", ashstone_barrow_stair_down: "mine_tunnel", ashstone_barrow_webbed_passage: "mine_tunnel", ashstone_barrow_webbed_hall: "mine_tunnel", ashstone_barrow_hall_of_guardians: "temple_hall", ashstone_barrow_forgotten_shrine: "temple_crypt", ashstone_barrow_factors_office: "temple_hall", ashstone_barrow_underwater_pool: "underwater",
    ashstone_barrow_gilded_reliquary: "temple_crypt", ashstone_barrow_twin_crypt: "temple_crypt", ashstone_barrow_crypt_passage: "mine_tunnel", ashstone_barrow_crypt_hall: "mine_tunnel", ashstone_barrow_weeping_cavern: "mine_tunnel", ashstone_barrow_mossy_tunnel: "mine_tunnel", ashstone_barrow_emerald_artery: "mine_tunnel", ashstone_barrow_root_tunnel: "mine_tunnel",   // the deeper barrow (2026-12-08): the heavy underground quiet, the reliquary a crypt's hush
    ashstone_barrow_glacier_spine: "ice_cave", ashstone_barrow_hidden_cave_mouth: "ice_cave_water", ashstone_barrow_waterfall_lip: "waterfall",   // the frozen caves under the barrow (2026-12-08)   // inside the barrow (2026-12-06): near silence in the hall, heavy underground quiet in the passages
    // The Deep Ashstone Barrow (2026-12-15, the designer: the sound matches the room): cut-stone halls get the near silence, caves the heavy underground quiet,
    // the waterfall caves the falls. Hallway 5 and the back door add a layer through OVERLAY (the falls below the ledge; the marsh outside).
    deep_ashstone_barrow_round_chamber: "temple_hall", deep_ashstone_barrow_gallery: "temple_hall", deep_ashstone_barrow_gallery_bridge_down_chest_open: "temple_hall", deep_ashstone_barrow_carved_hall: "temple_hall",
    deep_ashstone_barrow_hall_of_scales: "temple_crypt", deep_ashstone_barrow_hall_of_scales_broken_lids: "temple_crypt", deep_ashstone_barrow_hall_of_scales_broken_lids_bridge_down: "temple_crypt",
    deep_ashstone_barrow_horned_shrine: "temple_crypt", deep_ashstone_barrow_horned_shrine_chest_open: "temple_crypt",
    deep_ashstone_barrow_overgrown_cavern: "mine_tunnel", deep_ashstone_barrow_overgrown_cavern_broken_lids: "mine_tunnel", deep_ashstone_barrow_hallway_5: "mine_tunnel",
    deep_ashstone_barrow_lever_hall: "mine_tunnel", deep_ashstone_barrow_lever_hall_slab_up: "mine_tunnel", deep_ashstone_barrow_ledge_cavern: "mine_tunnel", deep_ashstone_barrow_back_door: "mine_tunnel",
    deep_ashstone_barrow_waterfall_cave: "waterfall", deep_ashstone_barrow_standing_stones: "waterfall", deep_ashstone_barrow_standing_stones_cleared: "waterfall",
    the_splitjaw_ravines: "highland", splitjaw_deserters_palisade: "highland", grey_gorge_rim_camp: "highland", grey_river_gorge_arch: "highland", grey_gorge_outlaw_camp: "highland",
    heather_moors: "open_road", ashrun_mouth: "open_road", greybank_rise: "open_road",
    greybank_cottage_outside: "open_road", greybank_cottage_inside: "village_room",
    generic_town_street: "village",
    stonehouse_lane: "village",
    langston: "city",
    black_pike: "village", black_pike_tanners_steps: "village", wetherfell: "village", hawkrigg: "village", thursby: "village",   // Stenmark, until each has its hub (2026-12-27)
    harwick: "village",                  // hillside market town on the overworld
    hartwell: "city",                     // walled castle and market town: busy town street by day, quiet lamps at night
    hartwell_wine_store: "city",
    longfold_fair_sun_pillar: "village",  // the open market ground: a village by day, a hushed one at night
    broadmead_villageheadhall: "village_hall",
    remount_yard: "village",              // the open stable yard and muster field: a village's edge by day, a hushed one at night
    the_crooked_halter: "tavern",         // the common room: a quiet tavern by day that fills as the day ends
    fallowmere: "village", fallowmere_pond_green: "village", // overworld and hub
    fallowmere_market: "village",         // the open market on the green
    fallowmere_grey_gander: "tavern",     // the common room: a quiet tavern by day that fills as the day ends
    fallowmere_bean_strip: "open_road",   // exposed fields beyond the village: grassland by day, night nature after dark
    oxworth_yoke_and_horn: "tavern",      // the common room: a quiet tavern by day that fills as the day ends
    oxworth_south_sinkholes: "open_road", // open downland pasture hollow: grassland by day, night nature after dark
    broadmead: "village",                 // the village hub and the overworld tile: a village by day, a hushed one at night
    barolo: "village",                    // the village hub and the overworld tile: a village by day, a hushed one at night
    palmcote: "village",                  // the village hub and the overworld tile: a village by day, a hushed one at night
    millstow: "village",                  // the lakeside village hub and the overworld tile: village by day, hushed at night (see OVERLAY for lake water)
    millstow_market: "village",           // open-air market yard beside the lake wall (see OVERLAY for softer lake water)
    millstow_lake_landing: "village",     // open-air shore landing & boatwright's shed right on Azure Lake (see OVERLAY for lake water)
    millstow_southern_cove: "village",    // secluded reed-choked southern cove boathouse on Azure Lake (see OVERLAY for lake water)
    esthorpe_market: "village",           // open-air poultry and produce yard beside the road bend
    caldby_market: "village",             // open-air wool and highland market beside the shearing shed
    caldby_west_fold: "forest",
    pellam_farm: "village", pellam_cottage: "village_room",
    esthorpe_archery_lodge: "village",    // the open target banks and the lodge's open rear bay (its own open-field sound: FARMS below)
    palmcote_market: "village",           // the open market lane is open air
    palmcote_olive_yard: "village",       // the open olive-weighing yard
    palmcote_pressing_house: "press_house", // the enclosed stone pressing house
    palmcote_verner_cottage: "village_room", // Verner cottage interior (muffled village day/night)
    marlcross_windmill: "village_room",   // enclosed stone-and-timber windmill loft above Marlcross (muffled village day/night)
    rennick_house: "village_room",        // Rennick's front room on the Alderford mill bank (muffled village day/night)
    timbermouth_clara_loft: "village_room", // enclosed loft above Marlow's General Store in Timbermouth (muffled village day/night)
    marlcross_cottage: "village",         // Old Bess's southern cottage porch and garden gate
    barolo_market: "village",             // the paved market yard is open air
    barolo_durnell_yard: "village",       // the wine merchants' yard
    barolo_merriden_yard_old: "open_road",
    barolo_merriden_yard: "open_road",    // the team travels, so no permanent stable sounds
    barolo_merriden_dining_room: "village_room",
    barolo_margot_rooms: "village_room",
    barolo_durnell_kitchen: "village_room",
    barolo_belward_garden: "village",
    barolo_belward_hall: "village_room",
    barolo_quarry_track: "open_road",
    barolo_wine_cellar: "undercroft",     // the underground chalk vault
    barolo_wine_barn: "warehouse",        // the old stone wine barn on the Langston road: a closed indoor room
    barolo_vineyard_roads: "open_road",   // lanes between the vines: grassland by day, night nature after dark
    barolo_village_heads_hall: "village_hall",
    barolo_red_stave: "tavern",           // the hall: a quiet tavern by day that fills as the day ends
    tomlin_cottage: "city",
    tomlin_herbalist_workroom: "shop",
    generic_bookshop: "shop",
    generic_goldsmith_shop: "shop",
    generic_pawnshop: "shop",
    city_wagon_yard: "city",
    timber_wagon_lot: "village",
    river_carters_lot: "village",
    vale_gate_wagon_lot: "village",
    langston_pickled_hen_funeral: "funeral_tavern",
    langston_meeting_hall_office: "langston_hall",
    harwick_hall: "langston_hall",   // Harwick Hall: the same soft room tone as the other town halls
    langston_town_square_accusation: "city",
    langston_true_sun_temple_rotunda: "temple_hall",
    langston_true_sun_temple_library: "temple_hall",
    langston_true_sun_temple_kitchen: "temple_hall",
    langston_true_sun_temple_refectory: "temple_hall",
    langston_solaine_quarters: "temple_hall",
    langston_true_sun_mausoleum: "temple_crypt",
    langston_true_sun_temple_courtyard_crimson: "temple_crypt",
    langston_true_sun_temple_rotunda_crimson: "temple_hall",
    langston_true_sun_undercroft_charnel_chamber: "temple_crypt",
    langston_true_sun_werewolf_lair: "temple_crypt",
    langston_true_sun_temple_exterior: "temple_grounds",
    langston_true_sun_cemetery: "open_road",
    compound: "city", middle_ward: "city", civic_heights: "city", upper_wharves: "city", port_valen: "city", city: "city",
    carrion_compound: "warcamp",
    prologue_camp_night: "bivouac",
    black_sinks_captured_gatehouse_bivouac: "bivouac",
    black_sinks: "fort", black_sinks_gilded_scales_toll_fort: "fort", stonewatch: "fort", fellgate: "fort",
    drossgate: "fort", wolfscar: "fort", harrock: "fort", fenward: "fort",   // the Stenmark forts (2027-01-01)
    carrowmark: "fort", carrowmark_bailey: "fort", dennholt_gate: "fort",
    city_harbour: "harbor", port_valen_harbor: "harbor", port_valen_cargo_quay: "harbor",
    brinewick_tide_house: "civic_indoor",
    port_valen_fishmongers_slip: "harbor",
    port_valen_iron_wharves: "harbor",
    rudge_shipping_yard: "harbor",
    port_valen_wreck_bell_pier: "harbor",
    grey_river_barge: "boat_travel",
    smuggler_barque_deck: "boat_travel",
    port_valen_weigh_house: "civic_indoor",
    alderford: "village", whitefold: "village", redvein: "village", marlcross: "village", brinewick: "village", barleycross: "village", oxworth: "village", esthorpe: "village", addercombe: "village", caldby: "village", reedmere: "village", oatcroft: "village", oatcroft_lakefront: "village", reedmere_landing: "village", dennholt: "village", oxworth_market: "village", oxworth_salting_yard: "village", village: "village",
    dunmow: "city",
    dunmow_vale_gate: "city",
    dunmow_weavers_row: "city",
    dunmow_weavers_row_closed: "city",
    loomgate: "city",
    castle_hill: "hartwell_keep", dunmow_castle_hill: "hartwell_keep", dunmow_castle_gate: "hartwell_keep",
    larkridge: "city", dunmow_larkridge: "city",
    dunmow_kilnshore_fire: "panicked_crowd", dunmow_kilnshore_upper_room: "civic_indoor", dunmow_kilnshore_aftermath: "city",
    kilnshore: "city", dunmow_kilnshore: "city",
    redvein_south_tunnel: "mine_tunnel",
    redvein_stone_lookout: "open_road",
    redvein_red_lantern: "tavern",
    village_green: "village", barleycross_harvest_home: "village", dennholt_village: "village", dennholt_market: "village",
    town_market: "village",
    black_pike_market: "village",   // the carts at the storehouse steps; townView plays the market bed
    harwick_market: "village",   // Harwick Market's own picture; townView plays the market bed while it is open
    harwick_arena: "village",   // Harwick's old arena: the town's own day and night sound
    generic_village_pasture: "village",
    generic_village_gathering_hall: "village_hall",
    reedmere_flax_hall: "village_hall",
    stenmark_village_inn: "lodgings", stenmark_shepherds_cottage: "lodgings", stenmark_byre: "lodgings", stenmark_storehouse: "lodgings",   // Stenmark village rooms (2026-12-28): a fire and crockery (homes below), and no tavern crowd, because nobody in Wetherfell talks
    stenmark_sickhouse: "lodgings", stenmark_salt_house: "lodgings",   // a room of sickbeds that no scene uses yet, and the Salt House in Keldrow (homes below adds the fires)
    stenmark_healers_house: "lodgings",   // Gudrun's kitchen in Black Pike (homes below adds the fire and crockery)
    stenmark_muster_hall: "village_hall", stenmark_overseers_hall: "village_hall", stenmark_muster_hall_office: "lodgings",   // the office is a working room by day (workrooms below)
    generic_farm_hayloft: "lodgings",
    thorne_hall: "lodgings", thorne_hall_room: "lodgings", thorne_hall_yard: "village",   // Sir Gervase's manor above Addercombe
    carrowmark_keep_room: "lodgings", harwick_castle_hall: "village_hall", iron_gap_low_post: "fort",   // Double Watch
    thursby_wall: "village",   // the night watch on Thursby's wall
    timbermouth: "village",   // a working town: talk, wagons and smithing (woodland_village is all nature)
    ashrun_holt: "woodland",
    ashrun_holt_clearing: "woodland",
    ashrun_holt_hide_yard: "woodland",
    ashrun_holt_work_yards: "woodland",
    ashrun_holt_burnt_smithy: "woodland",
    ashrun_holt_rebuilt_smithy: "blacksmith",
    ashrun_holt_longhouse: "lodgings",
    generic_town_inn: "tavern",
    generic_town_inn_room: "lodgings",
    generic_village_inn: "tavern",
    generic_village_inn_room: "village_room",
    generic_coaching_inn: "tavern",
    stenmark_town_inn: "tavern", stenmark_town_inn_room: "village_room", stenmark_stable_yard: "generic_town_stable",   // Stenmark's town inns (2026-12-27)
    oatcroft_blue_heron: "tavern",
    oatcroft_amory_dining_room: "private_supper", oatcroft_amory_study: "private_supper", oatcroft_amory_hall: "private_supper", oatcroft_amory_kitchen_room: "lodgings",   // The Empty Chair: the rooms of the fourth villa
    generic_coaching_inn_room: "village_room",
    dredge_ede_room: "lodgings", dredge_anneth_rooms: "lodgings", dredge_lyra_loft: "lodgings",   // Three Crowns
    generic_quiet_lodgings: "lodgings",
    shared_factors_hall: "factors_hall",
    middle_ward_bathhouse: "bathhouse",
    generic_workshop_smithy: "blacksmith",
    generic_tavern_inn: "tavern",
    generic_trade_shop: "shop", stenmark_general_store: "shop",
    generic_counting_house_office: "civic_indoor",
    rudge_shipping_yard: "harbor",
    generic_clothing_store: "shop",
    generic_trade_shop_open: "shop",   // the same room with the trade panel open (a scene that is a place of its own, like the Cord & Kettle, stops at this name and never falls through to "shop")
    town_warehouse_loft: "warehouse",
    port_valen_cargo_warehouse_watch: "warehouse",
    generic_curing_shed: "shop",
    generic_domestic_cellar: "undercroft",
    hartwell_mimic_cellar: "undercroft",
    generic_warehouse_undercroft: "warehouse",
    talia_loft: "lodgings",
    janna_hearth_alcove: "lodgings",
    dredge_corve_parlor: "lodgings",
    dredge_corve_private_chamber: "lodgings",
    saint_althea_chapel: "chapel",
    black_sinks_causeway_before: "siege",
    civic_council_hall: "council_hall",
    civic_hiring_hall: "civic_indoor",
    civic_gilded_scales: "civic_indoor",
    civic_cathedral_exterior: "city",
    civic_cathedral_nave: "cathedral",
    civic_saint_althea_chapel: "chapel",
    civic_tax_windows: "civic_indoor",
    civic_magistrates_court: "civic_indoor",
    civic_council_gallery: "council_hall",
    port_valen_private_supper: "private_supper",
    generic_supper_house: "private_supper",
    port_valen_wedding_hall: "wedding_hall",
    port_valen_patrician_gala_salon: "patrician_gala",
    // Varren's errand (slasher quest): the militia post's office is a plain civic room; the barred night entrance and the
    // manor's walled garden are outdoors and keep the district's ordinary city bed; the manor's study and fireside parlor
    // are a wealthy household's interior, the same room tone as the gala's private rooms; the drainage cut runs down
    // toward Dredge-End and keeps that bed; the market lane mid-chase uses panicked_crowd (see OVERLAY for the fire).
    generic_watch_captain_office: "civic_indoor",
    generic_watch_post_night: "city",
    alderford_gatehouse_guardroom: "civic_indoor", timbermouth_watch_post: "civic_indoor", langston_watch_room: "civic_indoor",   // the jails' rooms (FORTS_AND_JAILS_PLAN.md)
    generic_building_ablaze: "city",
    generic_manor_grounds: "city",
    generic_manor_study: "private_supper",
    generic_fireside_parlor: "private_supper",
    generic_market_lane_chaos: "panicked_crowd",
    generic_drainage_cut: "dredge_end"
  };
  // Quiet location-specific layers over a normal place bed. They give a river town its weir,
  // a battle approach its marsh, and exposed forts their wind without replacing the useful base
  // ambience beneath them. Each level is deliberately below a full bed.
  var OVERLAY = {
    // Follow the same stream from the roaring pool through the narrow passage into the wider cave.
    ashstone_barrow_weeping_cavern: [{ all: "waterfall_ambience", level: 0.78 }, { all: "cave_stream", level: 0.18 }],
    ashstone_barrow_mossy_tunnel: [{ all: "cave_stream", level: 0.65 }, { all: "waterfall_ambience", level: 0.12 }],
    ashstone_barrow_emerald_artery: [{ all: "cave_stream", level: 0.36 }, { all: "waterfall_ambience", level: 0.20 }],
    ashstone_barrow_hidden_cave_mouth: [{ all: "waterfall_ambience", level: 0.12 }],
    deep_ashstone_barrow_waterfall_cave: [{ all: "cave_stream", level: 0.24 }],
    deep_ashstone_barrow_hallway_5: [{ all: "waterfall_ambience", level: 0.3 }],   // the falls of the Standing Stones below, faded to a rumble, and the thin fall into the pool
    deep_ashstone_barrow_back_door: [{ day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marsh_insects", level: 0.3 }],   // the marsh through the roots
    ashrun_mouth: [{ all: "river_current_stream", level: 0.3 }],
    the_gullet_gorge: [{ all: "river_current_stream", level: 0.35 }],   // the stream along the gorge floor
    grey_river_gorge_arch: [{ all: "river_current_stream", level: 0.3 }],
    greybank_rise: [{ all: "river_current_stream", level: 0.3 }],
    upper_longshade: [{ all: "river_current_stream", level: 0.3 }],
    west_longshade: [{ all: "river_current_stream", level: 0.3 }],
    deep_longshade: [{ all: "river_current_stream", level: 0.3 }],
    longshade_fluralainns_bower: [{ all: "river_current_stream", level: 0.28 }],
    janna_hearth_alcove: [{ all: "watermill_ambience_needs_to_be_layered_on_top_water_and_mill_sound_only", level: 0.16 }],
    talia_loft: [{ all: "river_current_stream", level: 0.18 }],
    stainbeck: [{ all: "river_current_stream", level: 0.2 }],   // the brown stream through the middle of the street
    caldby: [{ all: "river_current_stream", level: 0.14 }],   // soft hill stream feeding the granite trough at the crossroads
    alderford: [{ all: "watermill_ambience_needs_to_be_layered_on_top_water_and_mill_sound_only", level: 0.34 }],
    millstow: [{ all: "small_waves_river", level: 0.24 }],
    millstow_market: [{ all: "small_waves_river", level: 0.18 }],
    millstow_lake_landing: [{ all: "small_waves_river", level: 0.30 }],
    oatcroft_lakefront: [{ all: "small_waves_river", level: 0.30 }],
    dunmow_larkridge: [{ all: "hill_breeze_stone", level: 0.16 }],
    dunmow_kilnshore_fire: [{ all: "building_on_fire_ambience_layer", level: 0.85 }, { all: "small_waves_river", level: 0.30 }],
    dunmow_kilnshore_upper_room: [{ all: "building_on_fire_ambience_layer", level: 0.35 }, { all: "ambience_panicked_crowd", level: 0.15 }],
    dunmow_kilnshore_aftermath: [{ all: "small_waves_river", level: 0.30 }],
    dunmow_kilnshore: [{ all: "small_waves_river", level: 0.30 }],
    reedmere_landing: [{ all: "small_waves_river", level: 0.30 }],
    millstow_southern_cove: [{ all: "small_waves_river", level: 0.32 }],
    prologue_camp_night: [{ all: "marsh_insects", level: 0.24 }],
    kestrel_watchtower_room: [{ all: "shore_tide", level: 0.12 }, { all: "hill_breeze_stone", level: 0.22 }],
    black_sinks_causeway_before: [{ day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marsh_insects", level: 0.24 }],
    black_sinks_captured_gatehouse_bivouac: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    black_sinks_gilded_scales_toll_fort: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    stonewatch: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    fellgate: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    iron_gap_low_post: [{ all: "hill_breeze_stone", level: 0.22 }],
    thursby_wall: [{ all: "hill_breeze_stone", level: 0.22 }],   // up on the village wall at night
    carrowmark_bailey: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    dennholt_gate: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    carrowmark: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    drossgate: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    wolfscar: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    harrock: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    fenward: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    dennholt: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.065 }],
    hartwell_keep: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.09 }],
    redvein_stone_lookout: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.16 }],
    langston_true_sun_temple_rotunda: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.12 }],
    marlcross_windmill: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.18 }],   // wind on the tied sail spars round the loft
    port_valen_patrician_gala_salon: [{ all: "noble_gala_party_talking_glassclinking_softlaughter_nomusic", level: 0.30 }],
    black_lantern: [{ all: "gaming_tables", level: 1 }, { all: "ambience_background_whispering", level: 0.15 }],
    black_lantern_back: [{ all: "ambience_background_whispering", level: 0.09 }],
    langston_true_sun_temple_library: [{ all: "home_room", level: 0.37 }],
    // The militia post catching fire (Varren's errand): just the fire, laid over whichever city day/night bed
    // already fits the hour, not a kind of its own.
    generic_building_ablaze: [{ all: "building_on_fire_ambience_layer", level: 0.9 }]
  };
  var OVERWORLD_OPEN = { road: 1, woodroad: 1, hills: 1, forest: 1, marsh: 1, plains: 1, ruin: 1, cave: 1 };   // ground a rider travels over (not a town, a village or a fort)

  try { var saved = JSON.parse(window.localStorage.getItem("ambience") || "null"); if (saved) cfg = { vol: Math.max(0, Math.min(1, Number(saved.vol))), mute: !!saved.mute }; } catch (e) { }
  if (isNaN(cfg.vol)) cfg.vol = 0.5;
  function save() { try { window.localStorage.setItem("ambience", JSON.stringify(cfg)); } catch (e) { } }
  function has(name) { return FILES.indexOf(name) >= 0; }

  // find the folder by loading the first known file from each place it could be (an audio element loads from file:// where fetch cannot)
  function findBase() {
    if (base || probing) return;
    probing = true;
    var i = 0;
    (function next() {
      if (i >= BASES.length) { probing = false; return; }
      var b = BASES[i++], a = new Audio();
      a.preload = "metadata";
      a.onloadedmetadata = function () { base = b; probing = false; a.src = ""; };
      a.onerror = next;
      a.src = b + FILES[0] + ".ogg";
    })();
  }

  // the place the player is in, for sound: the first name Scenery gives that plays something, as { kind, spec }
  function placeNames(s) { return window.Scenery && window.Scenery.placeNames ? window.Scenery.placeNames(s) : []; }
  // Match the resolved outdoor view only. Several unrelated settlements share village_green.
  var FARMS = {
    broadmead: { day: "generic_village", night: "generic_village_night", accents: ["horse", "sheep", "cart"], water: 0.16 },
    remount_yard: { day: "farm_outdoor_day", night: "generic_village_night", accents: ["horse"], quietNight: true },
    caldby: { day: "generic_village", night: "nature_outdoors_night", accents: ["sheep"], breeze: "hill_breeze_grass", quietNight: true },
    whitefold: { day: "generic_village", night: "generic_village_night", accents: ["sheep", "quarry", "cart"], breeze: "hill_breeze_stone", quietNight: true },
    whitefold_outer_pasture: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night", accents: ["sheep"], breeze: "hill_breeze_stone", quietNight: true },
    dennholt: { day: "generic_village", night: "generic_village_town_night", accents: ["quarry", "cart"], quietNight: true },
    hawkrigg: { day: "generic_village", night: "generic_village_night", accents: ["quarry", "cart"], breeze: "hill_breeze_stone", quietNight: true },
    thursby: { day: "generic_village", night: "generic_village_night", accents: ["hens", "cart"], quietNight: true },
    keldrow: { day: "generic_village", night: "nature_outdoors_night", accents: ["hens"], breeze: "hill_breeze_stone", quietNight: true },
    stainbeck: { day: "generic_village", night: "generic_village_night", accents: ["quarry", "cart"], quietNight: true },
    esthorpe: { day: "farm_outdoor_day", night: "generic_village_night", accents: ["hens", "cart"] },
    // The lodge's shooting turf at the green's northern edge (2026-12-18, the designer's pick): open meadow and a light grass breeze
    // by day, the soft outdoor night after dark, and only faint hens carrying over from the green (faint: a quieter cue).
    esthorpe_archery_lodge: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night", accents: ["hens"],
      breeze: "hill_breeze_grass", quietNight: true, faint: true },
    oxworth: { day: "generic_village", night: "generic_village_night", accents: ["cow", "cart"] },
    barleycross: { day: "small_town_or_large_village_day", night: "generic_village_town_night", accents: ["cart", "hens", "cow"] },
    fallowmere: { day: "generic_village", night: "generic_village_night", accents: ["cart"] },
    pellam_farm: { day: "farm_outdoor_day", night: "generic_village_night", accents: ["hens", "cow"] }
  };
  function farmView(s, name) {
    if (s.sceneName === "overworld/camp" || s.scenery_subplace === "pellam_cottage") return null;
    if (name === "generic_village_pasture" && s.sceneName === "Langston/barolo/the_winter_run") return FARMS.broadmead;
    if (name === "village_green") {
      if (s.ow_on) return s.ow_pos === "fv" ? FARMS.barleycross : s.ow_pos === "rn2" ? FARMS.oxworth : null;
      if (/^timbermouth\/barleycross\/(barleycross|lane|pellam_boundary_stone)$/.test(s.sceneName)) return FARMS.barleycross;
      if (s.sceneName === "hartwell/oxworth/oxworth") return FARMS.oxworth;
      return null;
    }
    if (name === "fallowmere_pond_green" || name === "fallowmere_market" || name === "oatcroft") return FARMS.fallowmere;
    if (name === "oxworth_market") return FARMS.oxworth;
    if (name === "esthorpe_market") return FARMS.esthorpe;
    if (name === "caldby_market") return FARMS.caldby;
    if (name === "dennholt_village" || name === "dennholt_market") return FARMS.dennholt;
    return FARMS[name];
  }
  // No farm dogs on the water. A moored boat can move long after work stops.
  function waterfront(day, night, calls, boats, wash, level) {
    return { day: day, night: night, accents: calls, accentPrefix: "shore_",
      quietNight: !boats, nightAccents: ["mooring"], wash: wash, washLevel: level };
  }
  var lake = waterfront("generic_village", "generic_village_night", ["ducks"], false);
  var quay = waterfront("medieval_harbour", "city_night", ["gull", "mooring"], true, "shore_pilings", 0.33);
  var SHORE = {
    brinewick: waterfront("generic_village", "generic_village_night", ["gull"], false, "shore_tide", 0.29),
    millstow: lake, millstow_market: lake,
    millstow_lake_landing: waterfront("generic_village", "nature_outdoors_night", ["ducks", "mooring"], true),
    oatcroft_lakefront: waterfront("generic_village", "nature_outdoors_night", ["ducks", "mooring"], true),
    reedmere_landing: waterfront("generic_village", "nature_outdoors_night", ["ducks", "mooring"], true),
    dunmow_kilnshore_aftermath: waterfront("city_day", "city_night", ["nets", "mooring", "ducks"], true, "shore_pilings", 0.24),
    dunmow_kilnshore: waterfront("city_day", "city_night", ["nets", "mooring", "ducks"], true, "shore_pilings", 0.24),
    millstow_southern_cove: waterfront("grassland_openfields_meadows_daytime", "nature_outdoors_night", ["ducks"], false),
    harbor: quay, city_harbour: quay, port_valen_iron_wharves: quay, rudge_shipping_yard: quay,
    port_valen_fishmongers_slip: waterfront("medieval_harbour", "city_night", ["gull", "nets", "mooring"], true, "shore_pilings", 0.38),
    port_valen_wreck_bell_pier: waterfront("medieval_harbour", "city_night", ["gull", "mooring"], true, "shore_pilings", 0.64)
  };
  // Keep profile objects stable between updates so reading another page doesn't reset the timer.
  function woodland(town, calls, stream) {
    return { day: town ? "small_town_or_large_village_day" : "woodland_village",
      night: town ? "generic_village_town_night" : "forest_night",
      canopy: town ? "wood_edge" : "wood_holt", canopyLevel: town ? 0.12 : 0.21,
      stream: stream, accents: calls, nightAccents: ["branch"], accentPrefix: "wood_" };
  }
  var woodTown = woodland(true, ["bird", "saw", "axe"], 0);
  var townRest = woodland(true, ["bird", "branch"], 0);
  var holt = woodland(false, ["bird", "branch", "axe"], 0.18);
  var holtRest = woodland(false, ["bird", "branch"], 0.18);
  var logYard = woodland(false, ["axe", "saw", "bird", "fall"], 0.31);
  var yardRest = woodland(false, ["bird", "branch"], 0.31);
  function woodlandView(s, name) {
    var hour = Number(s.clock_hour), working = hour >= 7 && hour < 18 && Number(s.weather_severity || 0) < 3;
    if (name === "timbermouth" || name === "timber_wagon_lot" ||
        (name === "town_market" && s.sceneName === "timbermouth/market") ||
        (name === "generic_town_street" && s.sceneName === "timbermouth/workshops")) {
      return working && s.day_of_week !== "Hallowday" && (hour < 12 || hour >= 14) ? woodTown : townRest;
    }
    if (name === "ashrun_holt_work_yards") return working ? logYard : yardRest;
    if (name === "ashrun_holt" || name === "ashrun_holt_clearing") return working ? holt : holtRest;
    if (name === "ashrun_holt_hide_yard" || name === "ashrun_holt_burnt_smithy") return holtRest;
    return null;
  }
  // Shared town artwork can represent a market, a quiet terrace or a workshop lane.
  // Resolve only the outdoor view, never a shop or room above the same street.
  function street(day, night, calls, watch) {
    return { day: day, night: night, accents: calls, nightAccents: watch || ["patrol"],
      accentPrefix: "town_" };
  }
  var workingTown = street("small_town_or_large_village_day", "generic_village_town_night", ["wagon", "steps", "smith"]);
  var valeTown = street("medieval_town_day", "generic_village_town_night", ["patrol", "wagon", "steps"]);
  // Harwick, a walled garrison town under its castle (approved art 2026-12-18): yards, a smithy and the gate watch.
  var hillTown = street("small_town_or_large_village_day", "generic_village_town_night", ["steps", "wagon", "smith", "trade"], ["patrol", "steps"]);
  var busyTown = street("city_day", "city_night", ["steps", "wagon", "trade", "patrol"], ["patrol", "steps"]);
  var market = street("medieval_town_day", "city_night", ["trade", "steps", "wagon"]);
  var trades = street("medieval_town_day", "city_night", ["steps", "smith", "trade"]);
  var quietStreet = street("generic_village", "generic_village_town_night", ["steps", "patrol"]);
  var wineCourt = street("generic_village", "generic_village_town_night", ["steps", "wagon"], ["steps"]);
  wineCourt.level = 0.48;
  var yard = street("small_town_or_large_village_day", "generic_village_town_night", ["steps", "wagon"]);
  // The four yard descriptions in forts/*.txt use (campaign_day * 24 + clock_hour) modulo 4.
  // Only the yard itself describes a drill. Never carry it onto a board or map tile.
  var foot = { accentPrefix: "town_", accents: ["steps"], nightAccents: ["steps"] };
  var convoy = { accentPrefix: "town_", accents: ["wagon", "steps"] };
  var farrier = { accentPrefix: "town_", accents: ["smith", "steps"] };
  var mounts = { accentPrefix: "stable_", accents: ["tack", "hooves"], nightAccents: ["hooves"] };
  var drill = { accentPrefix: "fort_", accents: ["shield_drill", "steps"] };
  var fortScenes = {
    "forts/stonewatch": [convoy, foot, convoy, foot],
    "forts/black_sinks": [convoy, foot, foot, convoy],
    "forts/fellgate": [drill, mounts, convoy, foot],
    "forts/carrowmark": [convoy, farrier, convoy, drill],
    // In step with each yard's four rotating lines
    "forts/drossgate": [convoy, foot, foot, farrier],
    "forts/wolfscar": [foot, drill, foot, foot],
    "forts/harrock": [mounts, convoy, farrier, drill],
    "forts/fenward": [foot, foot, foot, foot],
    "forts/dennholt/dennholt_gate": [mounts, convoy, foot, foot]
  };
  function fortActivity(s, name, context, daylight) {
    if (!context || s.combat_engaged || s.street_life === "empty" || Number(s.weather_severity) >= 3) return;
    var scene = window.Scenery.storyScene(s), yard = fortScenes[scene];
    if (!yard && scene !== "forts/bounty_board") return;
    var slot = Number(s.clock_hour) % 4;
    context.day = s.time_period ? !/^(Night|Pre-Dawn)$/.test(s.time_period) : daylight >= 0.5;
    if (!context.day) {
      if (name !== "dennholt_gate") context.profile = name === "fellgate" && slot >= 2 ? mounts : foot;
    } else {
      context.profile = yard && s.time_period !== "Dusk" ? yard[slot] : foot;
    }
  }
  function townView(s, name) {
    var hour = Number(s.clock_hour), rest = s.day_of_week === "Hallowday";
    var open = hour >= 7 && hour < 21 && (!rest || s.sceneName === "alderford/lower_wharf_market");
    var work = !rest && hour >= 7 && hour < 18;
    if (name === "town_market" && (s.sceneName === "Langston/market" || s.sceneName === "hartwell/hartwell/hartwell_market" ||
        s.sceneName === "alderford/lower_wharf_market" || s.sceneName === "dunmow/loom_square_market")) return open ? market : quietStreet;
    if (name === "black_pike_market") return hour >= 7 && hour < 21 ? market : quietStreet;   // no rest day in Stenmark
    if (s.sceneName === "stenmark/wetherfell/wetherfell_market" || s.sceneName === "stenmark/hawkrigg/hawkrigg_market" || s.sceneName === "stenmark/thursby/thursby_market" || s.sceneName === "stenmark/keldrow/keldrow_market" || s.sceneName === "stenmark/stainbeck/stainbeck_market") return hour >= 7 && hour < 21 ? market : quietStreet;
    if (name === "harwick_market") return open ? market : quietStreet;
    if (name === "stonehouse_lane") return quietStreet;
    if (name === "hartwell_wine_store") return wineCourt;
    if (name === "generic_town_street" && s.sceneName === "hartwell/hartwell/hartwell_trades_row") return open ? trades : quietStreet;
    if (name === "alderford") return work ? workingTown : quietStreet;
    if (name === "hartwell") return rest ? quietStreet : busyTown;
    if (name === "langston") return rest ? quietStreet : valeTown;
    if (name === "harwick") return rest ? quietStreet : hillTown;
    if (name === "river_carters_lot" || name === "vale_gate_wagon_lot") return yard;
    return null;
  }
  // Resolve the matched terrain key, including when the named tile or camp picture
  // comes first. Leave authored quest locations, dungeons and burning groves alone.
  function wildBed(base, layer, level, day, night) {
    return { day: base.day, night: base.night, texture: layer, textureLevel: level,
      accentPrefix: "wild_", accents: day, nightAccents: night, quietNight: !night };
  }
  var deepWood = wildBed(SOUND.forest, "wood_holt", 0.24, ["woodpecker", "brush", "wings"], ["owl", "brush", "branch"]);
  var woodTrack = wildBed(SOUND.forest, "wood_edge", 0.14, ["woodpecker", "wings", "brush", "bird"], ["brush", "owl", "branch"]);
  var openTrack = wildBed(SOUND.open_road, "wild_verge", 0.15, ["lark", "wings"]);
  var plain = wildBed(SOUND.open_road, "wild_meadow", 0.28, ["lark", "wings"]);
  var upland = wildBed(SOUND.open_road, "hill_breeze_grass", 0.22, ["lark", "wings", "brush"], ["brush"]);
  var ridge = wildBed(SOUND.highland, "wild_ridge", 0.35, ["raven", "scree", "wings"], ["scree"]);
  var rimCamp = wildBed(SOUND.highland, "wild_ridge", 0.47, ["raven", "scree", "wings"], ["scree"]);
  var ravine = wildBed(SOUND.highland, "wild_ravine", 0.29, ["scree", "raven"], ["scree"]);
  var moor = wildBed(SOUND.open_road, "hill_breeze_grass", 0.32, ["sheep"], null);
  var vineyard = wildBed(SOUND.open_road, "wild_meadow", 0.54, ["lark","wings"]);
  var marsh = wildBed(SOUND.marshland, null, 0, ["ducks", "reeds", "wings"], ["frogs", "reeds"]);
  var riverbank = wildBed(SOUND.open_road, "wild_verge", 0.15, ["ducks", "wings", "reeds"], ["reeds", "frogs"]);
  var riverRise = wildBed(SOUND.open_road, "hill_breeze_grass", 0.22, ["raven", "wings", "lark"], ["brush"]);
  function wildernessView(s, name) {
    if (s.dg_in_run) return null;
    if (name === "grey_gorge_rim_camp") return rimCamp;
    if (name === "the_scar_hills" || name === "the_rattlestone_foothills") return ridge;
    if (name === "the_splitjaw_ravines" || name === "splitjaw_deserters_palisade" || name === "the_gullet_gorge" ||
        name === "grey_river_gorge_arch" || name === "grey_gorge_outlaw_camp") return ravine;
    if (name === "heather_moors") return moor;
    if (name === "marsh") return marsh;
    if (name === "barolo_vineyard_roads" || name === "barolo_quarry_track" ||
        name === "barolo_merriden_yard_old" || name === "barolo_merriden_yard") return vineyard;
    if (name === "ashrun_mouth") return riverbank;
    if (name === "greybank_rise") return riverRise;
    if (name === "woodroad" || name === "overworld_forest_road") return woodTrack;
    if (name === "forest" || /^vermilion_weald/.test(name)) return deepWood;
    if (name === "plains") return plain;
    if (name === "road" || name === "western_vale_road" || name === "stenmark_road") return openTrack;
    if (name === "overworld_hilly_road" || name === "downs_road_bend" || name === "hills" || name === "ashbrook" || name === "coldhearth") return upland;
    return null;
  }
  // Only staffed counters. The same shop backdrop also covers offices, yards and quest rooms.
  var counters = {
    goods: { room: 0.68, street: 0.52, accentPrefix: "shop_", accents: ["parcel", "drawer"] },
    books: { room: 0.68, street: 0.42, accentPrefix: "office_", accents: ["quill", "ledger", "papers"] },
    herbs: { room: 0.8, street: 0.39, accentPrefix: "shop_", accents: ["glass_vials", "mortar"] },
    cloth: { room: 0.56, street: 0.46, accentPrefix: "shop_", accents: ["cloth", "shears"] },
    forge: { accentPrefix: "shop_", accents: ["bellows", "quench"] }
  };
  function counterSounds(kind, id) {
    if (kind === "blacksmith" && ["halda", "torvald", "htsmith", "dmsmith", "works"].indexOf(id) >= 0) return counters.forge;
    if (kind !== "shop") return null;
    if (id === "tomlin" || id === "ambrose" || id === "dmstill") return counters.herbs;
    if (id === "afdraper" || id === "dmdraper" || id === "htclothier" || id === "tailor") return counters.cloth;
    if (id === "inklamp" || id === "dmbooks") return counters.books;
    if (["lgstore", "afstore", "htstore", "tmstore", "adc_levy", "hollis", "pawn", "dmpawn", "jeweler", "dmjeweler"].indexOf(id) >= 0) return counters.goods;
    return null;
  }
  // Match the actual room, never all civic interiors (chapels share their base).
  var accounts = { accentPrefix: "office_", accents: ["quill", "ledger", "papers"], street: 0.51 };
  var desk = { accentPrefix: "office_", accents: ["ledger", "papers"], street: 0.36 };
  // The Black Pike Steward's office: the street outside the hall, softer, and the people waiting on the benches next door.
  var stewardDesk = { accentPrefix: "office_", accents: ["quill", "ledger", "papers"], street: 0.32, bed: "interior_village", voices: 0.06 };
  var watchDesk = { accentPrefix: "guard_", accents: ["keys", "mail"], street: 0.41 };
  // Only the hall entry scenes set these flags. A hearing or quest can use
  // the same backdrop without visiting the regular counter first.
  var hallHours = {
    "Langston/barolo/village_heads_hall": "ba_ok_hall",
    "Langston/broadmead/village_heads_hall": "bm_ok_hall",
    "Langston/fallowmere/village_heads_hall": "fm_ok_hall",
    "hartwell/oxworth/village_heads_hall": "ox_ok_hall",
    "hartwell/palmcote/palmcote_gathering_hall": "pc_ok_hall",
    "hartwell/millstow/millstow_gathering_hall": "ml_ok_hall",
    "harwick/esthorpe/esthorpe_gathering_hall": "eth_ok_hall",
    "harwick/addercombe/reeves_hall": "adc_ok_hall",
    "harwick/caldby/caldby_gathering_hall": "cb_ok_hall",
    "dunmow/oatcroft/oatcroft_hall": "oc_ok_hall",
    "dunmow/reedmere/flax_hall": "rm_ok_hall",
    "stenmark/black_pike/muster_hall": "bp_ok_hall",
    "stenmark/wetherfell/overseers_hall": "wt_ok_overseer",
    "stenmark/hawkrigg/overseers_hall": "hg_ok_overseer",
    "stenmark/thursby/overseers_hall": "ts_ok_overseer",
    "stenmark/keldrow/overseers_hall": "kd_ok_overseer",
    "stenmark/stainbeck/overseers_hall": "sn_ok_overseer"
  };
  var concourse = { accents: ["steps", "bench", "papers"] };
  var publicGallery = { accents: ["papers", "bench"] };
  var longhouseWork = { accents: ["bench", "cloth"] };
  var cardTable = { accents: ["bench"] };
  var medics = { accents: ["papers","cloth"] };
  var councilBenches = { accents: ["papers", "bench"] };
  var weighingFloor = { accents: ["sheep", "cloth", "papers"] };
  var pensOnly = { accents: ["sheep"] };
  var storeroom = { accentPrefix: "warehouse_", nightAccents: ["beam"] };
  // Keep the same timer across connected wet passages, independent of surface light.
  var caveDrips = { accentPrefix: "cave_", accents: ["drip"] };
  var minePick = { accentPrefix: "mine_", accents: ["pick_taps"] };
  var dampRooms = {
    ashstone_barrow_mossy_tunnel: true, ashstone_barrow_emerald_artery: true,
    ashstone_barrow_hidden_cave_mouth: true, deep_ashstone_barrow_hallway_5: true,
    redvein_south_tunnel: true
  };
  // The two root tunnels share art. Only Hallway 27 has a draught and a stream audible behind it.
  // Use the longer night intervals at every hour in dry rooms.
  var stoneEcho = { accentPrefix: "crypt_", nightAccents: ["stone_settle"] };
  var looseRock = { accentPrefix: "cave_", nightAccents: ["grit"] };
  var draught = { accentPrefix: "cave_", nightAccents: ["draught"] };
  var dryRooms = {
    ashstone_barrow_glacier_spine: stoneEcho,
    ashstone_barrow_coffin_hall: { accentPrefix: "crypt_", nightAccents: ["stone_settle", "draught"] },
    ashstone_barrow_webbed_hall: looseRock,
    ashstone_barrow_crypt_passage: stoneEcho, ashstone_barrow_crypt_hall: stoneEcho,
    ashstone_barrow_twin_crypt: stoneEcho,
    ashstone_barrow_root_tunnel: { accentPrefix: "cave_", nightAccents: ["grit", "draught"] },
    deep_ashstone_barrow_round_chamber: looseRock,
    deep_ashstone_barrow_hall_of_scales: stoneEcho,
    deep_ashstone_barrow_hall_of_scales_broken_lids: stoneEcho,
    deep_ashstone_barrow_hall_of_scales_broken_lids_bridge_down: stoneEcho,
    deep_ashstone_barrow_lever_hall_slab_up: draught,
    deep_ashstone_barrow_ledge_cavern: looseRock,
    deep_ashstone_barrow_back_door: draught
  };
  // The Silt-Gate Channels share a backdrop. Follow dg_pos, since dg_wet belongs to
  // the last hallway description and several rooms write their own tide text.
  // Each pair is [low, high]. Water below a dry floor uses the muffled recording.
  var siltRooms = {
    silt_x1: { sewer: 0.28, tide: [0.34, 0.63], cue: draught }, // channel mouth
    silt_j1: { sewer: 0.46, tide: [0.10, 0.40], cue: caveDrips },
    silt_r1: { sewer: 0.29, tide: [0.07, 0.62], cue: caveDrips }, // landing
    silt_j2: { sewer: 0.36, tide: [0, 0.34], stream: 0.20, cue: caveDrips },
    silt_j3: { sewer: 0.31, below: [0.05, 0.20], cue: draught },
    silt_r2: { sewer: 0.27, below: [0.16, 0], tide: [0, 0.68], cue: caveDrips }, // gate basin
    silt_j4: { hush: 0.39, below: [0, 0.12], cue: looseRock },
    silt_x2: { hush: 0.25, storage: 0.22, below: [0, 0.09], cue: storeroom },
    silt_j5: { sewer: 0.25, stream: 0.08, below: [0, 0.16], cue: looseRock },
    silt_r3: { hush: 0.47, below: [0, 0.13], cue: looseRock }, // collapsed run
    silt_j6: { sewer: 0.30, stream: 0.16, below: [0, 0.15], cue: caveDrips },
    silt_x3: { hush: 0.32, below: [0, 0.12], cue: draught },
    silt_j7: { sewer: 0.25, stream: 0.07, below: [0, 0.13], cue: draught },
    silt_r6: { hush: 0.28, below: [0, 0.09] }, // dry service chamber
    silt_x4: { hush: 0.23, below: [0, 0.06], cue: draught },
    silt_j8: { sewer: 0.37, stream: 0.08, below: [0, 0.18], cue: caveDrips },
    silt_r4: { sewer: 0.35, tide: [0, 0.13], cue: caveDrips }, // muddy lair
    silt_r5: { hush: 0.25, storage: 0.17, below: [0, 0.29] } // vault above the channels
  };
  function siltMix(s, room, put, context) {
    // Match dungeon.txt dg_tide_check even when waiting has advanced time on the same page.
    var high = s.time_period ? /^(Night|Pre-Dawn)$/.test(s.time_period) : s.dg_tide === "high";
    var index = high ? 1 : 0;
    if (room.sewer) put("sewer", room.sewer);
    if (room.hush) put(SOUND.mine_tunnel.all, room.hush);
    if (room.storage) put("home_room", room.storage);
    if (room.stream) put("cave_stream", room.stream);
    if (room.tide) put("silt_tide", room.tide[index]);
    if (room.below) put("silt_tide_below", room.below[index]);
    if (context && room.cue && !s.combat_engaged) {
      context.profile = room.cue;
      context.day = room.cue === caveDrips;
    }
  }
  var workrooms = {
    langston_hall: accounts, harwick_hall: accounts, ysolde_workroom: accounts,
    shared_factors_hall: accounts, civic_hiring_hall: accounts, civic_gilded_scales: accounts,
    civic_tax_windows: accounts, port_valen_weigh_house: accounts, civic_magistrates_court: desk,
    generic_counting_house_office: desk, vane_contract_office: desk, langston_meeting_hall_office: desk,
    alderford_gatehouse_guardroom: watchDesk, timbermouth_watch_post: watchDesk,
    langston_watch_room: watchDesk, generic_watch_captain_office: watchDesk,
    stenmark_muster_hall_office: stewardDesk,
    town_warehouse_loft: storeroom, port_valen_cargo_warehouse_watch: storeroom
  };
  // Keep private rooms separate from rented inn rooms even when they share artwork.
  // A hearth upgrade alone doesn't mean someone has lit a fire.
  var quietBedroom = { level: 0.39, street: 0.08 };
  var boards = { accentPrefix: "home_", nightAccents: ["floorboard"] };
  // Keep Hartwell's two door states free of incidental knocks or movement.
  var cellars = {
    generic_domestic_cellar: { level: 0.42, cue: boards },
    barolo_wine_cellar: { level: 0.37, storage: 0.13, cue: storeroom },
    hartwell_mimic_cellar: { level: 0.36 },
    generic_warehouse_undercroft: { level: 0.39, cue: storeroom }
  };
  var table = { accentPrefix: "home_", accents: ["chair", "crockery"] };
  var homes = {
    barolo_durnell_kitchen: { level: 0.44, fire: 0.32, activity: table },
    barolo_merriden_dining_room: { level: 0.42, fire: 0.32 },
    barolo_margot_rooms: { level: 0.39, fire: 0.18 },
    barolo_belward_hall: { level: 0.44, fire: 0.32, activity: table },
    greybank_cottage_inside: { level: 0.52 },
    pellam_cottage: { level: 0.45, fire: 0.26, fields: 0.09 },
    palmcote_verner_cottage: { level: 0.44, fire: 0.32, fields: 0.12, activity: table },
    rennick_house: { level: 0.54, street: 0.19, activity: boards },
    timbermouth_clara_loft: { level: 0.4, street: 0.12, activity: boards },
    talia_loft: { level: 0.38, fire: 0.15, activity: table },
    janna_hearth_alcove: { level: 0.36, fire: 0.32 },
    stenmark_healers_house: { level: 0.42, fire: 0.3, activity: table },
    stenmark_sickhouse: { level: 0.4, fire: 0.32 },   // a room of sickbeds that no scene uses yet: the fire and no crockery
    stenmark_salt_house: { level: 0.5, fire: 0.48 },   // four peat fires under the pans
    stenmark_village_inn: { level: 0.44, fire: 0.32, activity: table },
    stenmark_shepherds_cottage: { level: 0.4, fire: 0.32 },
    generic_quiet_lodgings: { level: 0.47, street: 0.15, activity: boards },
    "7_lantern_lane": { level: 0.55, activity: boards },
    dredge_ede_room: quietBedroom, dredge_anneth_rooms: quietBedroom,
    dredge_lyra_loft: quietBedroom, dredge_corve_private_chamber: quietBedroom,
    dredge_corve_parlor: { level: 0.46, street: 0.22, activity: table },
    generic_manor_study: { level: 0.52, manor: 0.08 },
    generic_fireside_parlor: { level: 0.42, manor: 0.18, fire: 0.29 }
  };
  // Camp art and named roads normally inherit the tile's more specific terrain profile.
  // Use these only if the scene supplies no other playable location.
  var terrainFallback = {
    camp_forest: "forest", camp_vermilion_weald: "forest", camp_hill_road: "hills", camp_moor: "hills", camp_marsh: "marsh",
    camp_plains: "plains", camp_reach_road: "road", camp_vale_road: "road",
    the_brackwater_marshes: "marsh", the_chalk_plains: "plains", esthorpe_shearing_barn: "plains",
    the_river_road: "hills", the_high_grey_road: "hills", the_northwest_road: "road",
    the_downs_road: "road", the_west_downs_road: "road", fold_crossing: "road",
    verdant_way: "road", mossy_road: "road", maple_turn: "road",
    // Stenmark (2026-12-27)
    iron_gap: "road", orecart_cross: "road", the_charcoal_road: "road", silver_fork: "road", keep_road: "road", old_harvest_road: "road",
    the_underspine: "road", drovers_way: "road", the_pike_road: "road", furnace_road: "road", the_muster_road: "road", the_barred_road: "road", the_whin_hills: "hills"
  };
  function place(s, names) {
    names = names || placeNames(s);
    for (var i = 0; i < names.length; i++) {
      // Scenery falls back to the yard when the cottage picture is unavailable.
      var name = names[i] === "pellam_farm" && s.scenery_subplace === "pellam_cottage" ? "pellam_cottage" : names[i];
      var kind = ALIAS[name] || name, spec = SOUND[kind];
      if (name === "stenmark_village_inn" && (s.sceneName === "stenmark/hawkrigg/false_alarm_inn" || s.sceneName === "stenmark/thursby/latecomer_inn" || s.sceneName === "stenmark/keldrow/white_bear" || s.sceneName === "stenmark/stainbeck/red_boot")) { kind = "tavern"; spec = SOUND.tavern; }   // people talk in these four
      if (!spec) continue;
      if (kind === "warcamp" && s.scenery_subplace === "prologue_cadre_pavilion") spec = SOUND.medical_pavilion;
      var terrain = wildernessView(s, names[i]);
      if (terrain && has(terrain.day) && has(terrain.night)) spec = terrain;
      if (i === 0 && s.sceneName !== "overworld/camp") {
        var local = SHORE[names[i]] || woodlandView(s, names[i]) || townView(s, names[i]) || (kind === "village" && farmView(s, names[i]));
        if (local && has(local.day) && has(local.night)) spec = local;
      }
      var d = spec.day || spec.all, n = spec.night || spec.all;
      if (has(d) || has(n)) {
        var result = { kind: kind, spec: spec };
        if (homes[name] && kind !== "tavern" && has("home_room")) result.home = homes[name];
        return result;
      }
    }
    for (var j = 0; j < names.length; j++) {
      if (terrainFallback[names[j]]) return place(s, [terrainFallback[names[j]]]);
    }
    return null;
  }

  // Scenery reuses the same hall and bedroom pictures across different houses.
  // Keep the house sound through a helper scene, a performance or a trip upstairs.
  function innStyle(s, name) {
    var scene = window.Scenery.storyScene ? window.Scenery.storyScene(s) : s.sceneName;
    if (scene === "port_valen/radiant/hall_perform" && Number(s.rj_perf_venue) === 1) {
      var origin = { ht: "merchant", lg: "coaching", pv: "coaching", tm: "coaching", af: "rough",
        nv: "coaching", bm: "coaching", bp: "coaching", mc: "coaching", ml: "rural", rv: "rough", rn2: "rough" };
      if (origin[s.rj_perf_origin]) return origin[s.rj_perf_origin];
    }
    if (/^hartwell\/hartwell\//.test(scene)) return "merchant";
    if (/^(alderford\/(drowned_oar|rennick|redvein\/)|hartwell\/oxworth\/|forts\/dennholt\/)/.test(scene)) return "rough";
    if (/^(Langston\/(barolo|broadmead)\/|port_valen\/(marlcross|brinewick)\/|harwick\/addercombe\/|harwick\/harwick\/grey_ram|stenmark\/black_pike\/bread_cart)/.test(scene)) return "coaching";
    if (name === "generic_tavern_inn" || name === "tavern" || name === "redvein_red_lantern" || name === "oxworth_yoke_and_horn") return "rough";
    if (name === "generic_town_inn" || name === "generic_town_inn_room" || name === "barolo_red_stave" || name === "the_crooked_halter") return "coaching";
    return "rural";
  }

  // The hall shares the outdoor scheduler. Keep the pools stable through meals and menu refreshes.
  function hallSounds(day, evening) {
    return { accentPrefix: "hall_", accents: day, evening: evening, nightAccents: ["hearth", "steps"] };
  }
  var HALLS = {
    inn_rural: hallSounds(["hearth", "dishes", "bench", "steps"],
      ["hearth", "tankard", "bench", "dishes", "dice", "laugh"]),
    inn_coaching: hallSounds(["door", "steps", "dishes", "bench", "tankard"],
      ["door", "steps", "dishes", "tankard", "dice", "laugh", "bench"]),
    inn_rough: hallSounds(["tankard", "bench", "door", "steps", "dice"],
      ["tankard", "bench", "laugh", "dice", "door"]),
    inn_merchant: hallSounds(["dishes", "steps", "door", "hearth"],
      ["dishes", "steps", "hearth", "dice", "laugh"])
  };
  var HALL_GAIN = { tankard: 0.16, bench: 0.14, dishes: 0.14, laugh: 0.10,
    hearth: 0.13, door: 0.14, dice: 0.13, steps: 0.15 };

  // what each layer should be doing now: name -> 0..1
  function targets(s, context) {
    var t = {};
    if (cfg.mute || document.hidden || !window.Scenery) return t;
    var names = placeNames(s), d = window.Scenery.daylight((Number(s.clock_hour) || 0) + (Number(s.clock_minute) || 0) / 60);
    // A scene can *set this to any kind name in SOUND to replace the normal place bed for this page only, with
    // no scenery.js/ambience.js wiring, for a one-off beat the real location's bed would get wrong (a thief's
    // empty, silent smithy at night, not the generic hammering). "none" mutes the bed, weather and overlays
    // entirely. Clear it (back to "" or false) when the beat ends, or it keeps overriding the next pages too.
    var forced = s.ambience_force_kind ? String(s.ambience_force_kind) : "";
    var p = forced ? (forced !== "none" && SOUND[forced] ? { kind: forced, spec: SOUND[forced] } : null) : place(s, names);
    function put(name, v) { if (name && has(name) && v > 0) t[name] = Math.max(t[name] || 0, v); }
    // Lift the continuous outdoor background by about 1.5 dB without boosting passing carts.
    var streetGain = 1.19;
    function streetSounds(level, localBed) {
      if (!d || s.street_life === "empty" || Number(s.weather_severity) >= 3 || s.combat_engaged || s.ambience_intimacy || s.ambience_lute_active) return;
      // Resolve through the trade subscene to the street outside the shop.
      var scene = window.Scenery.storyScene ? window.Scenery.storyScene(s) : s.sceneName;
      var city = /^port_valen\//.test(scene) || /^port_valen/.test(s.current_district);
      var village = /^harwick\/addercombe\//.test(scene) || s.shop_open === "adc_levy" ||
        /^(addercombe|barleycross|caldby|oxworth|palmcote|esthorpe)$/.test(s.current_district);
      var outside = city ? "interior_city" : village ? "interior_village" : "interior_town";
      put("interior_street", level * d);
      put(localBed || outside, level * d * streetGain * (s.day_of_week === "Hallowday" ? 0.55 : 0.85));
    }
    if (p) {
      var sp = p.spec, siege = p.kind === "siege";
      var counter = !forced && counterSounds(p.kind, s.shop_open);
      var room = !forced && !counter && workrooms[names[0]];
      if (sp === SOUND.medical_pavilion) put("interior_canvas", 0.52);
      if (context && !s.combat_engaged && !s.ambience_intimacy && !s.ambience_lute_active &&
          (sp === SOUND.medical_pavilion || sp === SOUND.black_lantern_back)) {
        context.profile = sp === SOUND.medical_pavilion ? medics : cardTable;
        context.day = true;
      }
      var dry = !forced && dryRooms[names[0]];
      if (dry && names[0] === "ashstone_barrow_root_tunnel") {
        if (s.dg_pos === "asb_j27") put("cave_stream", 0.055);
        else dry = looseRock;
      }
      if (context && !forced && (dry || dampRooms[names[0]]) && !s.combat_engaged) {
        context.profile = dry || caveDrips;
        if (names[0] === "redvein_south_tunnel" && s.rv_st_stage === 2 &&
            !s.rv_st_found_wall && !s.rv_st_gas_burned_player && !s.rv_st_undead_dead && !s.rv_st_finished) {
          context.profile = minePick;
        }
        context.day = !dry;
      }
      if (room) {
        var municipal = names[0] === "langston_hall" || names[0] === "harwick_hall";
        var staffed = room === watchDesk || room === storeroom ||
          (d >= 0.5 && !(municipal && (s.day_of_week === "Hallowday" || s.street_life === "empty")) && !/^(Dusk|Night|Pre-Dawn)$/.test(s.time_period));
        if (context && staffed && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
          context.profile = room;
          // A lone settling beam uses the longer night intervals even during the day.
          context.day = room !== storeroom;
        }
        if (names[0] === "port_valen_cargo_warehouse_watch") put("shore_pilings", 0.34);
        if (names[0] === "town_warehouse_loft") streetSounds(0.24);
      }
      if (context && counter && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
        context.profile = counter;
        context.day = true; // The script controls trading hours. An open counter is staffed.
      }
      var upstairs = /^generic_(village|town|coaching)_inn_room$/.test(names[0]);
      var inn = !forced && (p.kind === "tavern" || upstairs);
      var house = inn && "inn_" + innStyle(s, names[0]) + (upstairs ? "_upstairs" : "");
      if (sp.water) put("river_current_stream", sp.water);
      // The yard is outdoors. Horses in the stalls belong to the inn or other travellers too.
      if (sp.accentPrefix === "stable_") put("stable_stalls", 0.42 + 0.24 * d);
      if (sp.texture && Number(s.weather_severity || 0) < 3) {
        put(sp.texture, sp.textureLevel * (s.weather_wet || s.weather_cold ? 0.4 : 1));
        if (sp === woodTrack) put("grassland_openfields_meadows_daytime", d * 0.17);
      }
      if (sp.stream) put("river_current_stream", sp.stream + 0.10 * (1 - d));
      if (sp.canopy && Number(s.weather_severity || 0) < 3) put(sp.canopy, sp.canopyLevel * (s.weather_wet || s.weather_cold ? 0.5 : 1));
      if (sp.wash) put(sp.wash, sp.washLevel * (1 - 0.3 * d));
      // Let the weather layer take over the wind in cold or stormy conditions.
      if (sp.breeze && !s.weather_cold && Number(s.weather_severity || 0) < 3) put(sp.breeze, s.weather_wet ? 0.09 : 0.19);
      var town = sp.accentPrefix === "town_";
      var empty = town && (s.street_life === "empty" || Number(s.weather_severity) >= 3);
      var activeDay = town ? Number(s.clock_hour) >= 7 && d >= 0.5 : d >= 0.5;
      if (sp === SOUND.cathedral) activeDay = s.time_period ? !/^(Night|Pre-Dawn)$/.test(s.time_period) : d >= 0.5;
      if (context && sp.accents && (activeDay || !sp.quietNight) && !empty && !s.combat_engaged && (sp.indoor || Number(s.weather_severity || 0) < 3)) {
        context.profile = sp;
        context.day = activeDay;
      }
      var channel = !forced && sp === SOUND.silt_conduits && s.dg_in_run &&
        s.dg_table === "silt_conduits" && siltRooms[s.dg_pos];
      var cellar = !forced && cellars[names[0]];
      if (cellar && has("cellar_overhead")) {
        put("cellar_overhead", cellar.level);
        if (cellar.storage) put("home_room", cellar.storage);
        var granary = s.scenery_subplace === "prologue_granary_undercroft";
        if (granary) put("river_current_stream", 0.19);
        if (context && !s.combat_engaged && !s.ambience_intimacy &&
            window.Scenery.storyScene(s) !== "hartwell/hartwell/one_door_too_many") {
          context.profile = granary ? caveDrips : cellar.cue;
          context.day = granary;
        }
      }
      else if (channel) siltMix(s, channel, put, context);
      else if (!forced && names[0] === "ashrun_holt_longhouse") {
        put("home_room", 0.55);
        put("woodland_village", 0.13 * d);
        put("nature_outdoors_night", 0.08 * (1 - d));
        if (s.weather_wet || s.weather_cold || Number(s.weather_severity) >= 3) put("home_hearth", 0.16);
        if (context && activeDay && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
          context.profile = longhouseWork;
          context.day = true;
        }
      }
      else if (!forced && names[0] === "brinewick_tide_house") {
        put("home_room", 0.42);
        put("shore_tide", 0.10);
        streetSounds(0.32, "interior_village");
        if (context && activeDay && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
          context.profile = councilBenches;
          context.day = true;
        }
      }
      else if (sp === SOUND.press_house) {
        put(sp.all, sp.level);
        put("interior_village", 0.21 * d);
        put("nature_outdoors_night", 0.075 * (1 - d));
      }
      else if (!forced && (names[0] === "generic_farm_hayloft" || names[0] === "stenmark_byre" || names[0] === "stenmark_storehouse")) {
        put("home_room", 0.54);
        put("farm_outdoor_day", 0.15 * d);
        put("nature_outdoors_night", 0.10 * (1 - d));
      }
      else if (sp === SOUND.council_hall) {
        var gallery = names[0] === "civic_council_gallery";
        var open = activeDay && s.day_of_week !== "Hallowday" && !/^(Dusk|Night|Pre-Dawn)$/.test(s.time_period);
        if (!open) put(sp.all, 0.32);
        else {
          // People shelter on the benches during storms, even after the midday rush.
          var crowd = Number(s.weather_severity) >= 3 ? 0.42 :
            s.time_period === "Morning" ? 0.30 : s.time_period === "Afternoon" ? 0.19 : 0.46;
          put("ambience_background_chatter", gallery ? 0.11 : crowd);
          streetSounds(gallery ? 0.18 : 0.38, "interior_city");
          if (context && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
            context.profile = gallery ? publicGallery : concourse;
            context.day = true;
          }
        }
      }
      else if (sp === SOUND.village_hall) {
        put(sp.all, sp.level);
        var hallScene = window.Scenery.storyScene ? window.Scenery.storyScene(s) : s.sceneName;
        var openFlag = hallHours[hallScene];
        if (hallScene === "port_valen/marlcross/cross_hall" && Number(s.weather_severity) >= 3)
          put("home_hearth", 0.10);
        if (activeDay && !/^(Dusk|Night|Pre-Dawn)$/.test(s.time_period)) {
          streetSounds(0.40, "interior_village");
          if (context && (!openFlag || s[openFlag] !== false) && !s.combat_engaged && !s.ambience_intimacy && !s.ambience_lute_active) {
            context.profile = councilBenches;
            context.day = true;
          }
        }
      }
      else if (sp === SOUND.fleecefold) {
        // The open side faces Whitefold. The sheep shelter under cover even in storms.
        var closed = /^(Dusk|Night|Pre-Dawn)$/.test(s.time_period) || !activeDay;
        var sheltered = Number(s.weather_severity) >= 3 || s.street_life === "empty";
        put(sp.day, closed ? 0 : d * (sheltered ? 0.08 : 0.32));
        put(sp.night, closed ? 0.09 : 0);
        put("home_room", 0.48); // sparse roof timbers, no continuous warehouse air
        if (context && !closed && !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
          var away = s.campaign_day > 0 && s.weight_road_hook_declined_day === s.campaign_day;
          context.profile = away ? pensOnly : weighingFloor;
          context.day = true;
        }
      }
      else if (sp === SOUND.cathedral) {
        put(sp.all, activeDay ? (s.day_of_week === "Hallowday" ? 0.84 : 0.66) : 0.34);
      }
      else if (sp === SOUND.chapel) {
        var riverside = names[0] === "saint_althea_chapel";
        put(sp.all, (riverside ? 0.15 : 0.28) * (0.65 + 0.35 * d));
        put("home_room", 0.3);
        if (riverside) put("river_current_stream", 0.13);
      }
      else if (p.home) {
        var home = p.home;
        put("home_room", home.level);
        if (home.fire) put("home_hearth", home.fire * 0.35);
        if (home.street) streetSounds(home.street);
        if (home.manor) put(SOUND.private_supper.all, home.manor);
        if (home.fields) {
          put("farm_outdoor_day", home.fields * d);
          put("nature_outdoors_night", home.fields * (1 - d));
        }
        if (context && home.activity && (home.activity === boards || d >= 0.5) &&
            !s.combat_engaged && !s.ambience_lute_active && !s.ambience_intimacy) {
          context.profile = home.activity;
          context.day = home.activity !== boards;
        }
      }
      else if (house && has(house)) {
        // The supper crowd disperses after midnight. Bring back only the quiet layer at dawn.
        var hour = (Number(s.clock_hour) || 0) + (Number(s.clock_minute) || 0) / 60;
        var hush = hour < 7 ? Math.min(1, hour / 2, 7 - hour) : 0;
        var busy = hour < 12 ? Math.max(0, 1 - hour / 2) : 1 - d;
        if (upstairs) {
          if (p.kind === "village_room") {
            put(sp.day, d * sp.level);
            put(sp.night, (1 - d) * sp.level);
          } else { put("home_room", 0.40); streetSounds(0.22); }
          put(house, (0.18 + 0.06 * busy) * (1 - 0.55 * hush));
        } else {
          if (context && !s.ambience_lute_active && !s.combat_engaged) {
            context.profile = HALLS[house];
            context.day = hour >= 7;
            context.evening = hour >= 18;
          }
          var gain = (s.ambience_lute_active ? 0.55 : 1) * (1 - 0.55 * hush);
          put(house, (0.66 + 0.18 * busy) * gain);
          put("quiet_tavern", (1 - busy) * 0.38 * gain);
          put("crowded_tavern", busy * (house === "inn_rural" || house === "inn_merchant" ? 0.21 : 0.42) * gain);
        }
      }
      else if (siege) put(s.squad === "cadre" && has("siege_with_magic") ? "siege_with_magic" : "siege_battle", 1);
      else {
        var placeLevel = Number(sp.level) || 1;
        if (room && room.street && has("shop_room")) {
          put("shop_room", room === watchDesk ? 0.23 : 0.36);
          if (sp === SOUND.ysolde_workroom) {
            put("home_hearth", 0.065);
            streetSounds(0.22, "interior_city");
          } else if (staffed) {
            streetSounds(room.street, room.bed);
            if (room.voices && s.street_life !== "empty" && !s.combat_engaged && !s.ambience_intimacy && !s.ambience_lute_active) put("ambience_background_chatter", room.voices);
            if (municipal && !s.combat_engaged && !s.ambience_intimacy && !s.ambience_lute_active) put("ambience_background_chatter", 0.095);
          }
        }
        else if (counter && counter.room && has("shop_room")) {
          put("shop_room", counter.room);
          streetSounds(counter.street);
        }
        else if (!forced && p.kind === "shop" && !room &&
                 /^(generic_trade_shop(_open)?|generic_clothing_store|generic_goldsmith_shop|generic_bookshop|generic_pawnshop|tomlin_herbalist_workroom|patrician_gilt_needle)$/.test(names[0])) {
          put(sp.all, placeLevel);
          streetSounds(0.4);
        }
        else if (sp === SOUND.fort) {
          put(sp.all, 0.34 + 0.22 * d);
          if (!forced) fortActivity(s, names[0], context, d);
        }
        else if (empty) put(sp.night, 0.22);
        else if (sp.all) {
          if (!forced && names[0] === "redvein_south_tunnel") placeLevel = 0.15;
          put(sp.all, placeLevel);
        } else {
          var pier = sp === SHORE.port_valen_wreck_bell_pier;
          var daytime = sp === vineyard ? 0.25 : (sp === rimCamp || sp === ravine) ? 0.34 : pier ? 0.49 : placeLevel;
          put(sp.day, d * daytime);
          put(sp.night, (1 - d) * placeLevel);
          if (sp.night === "marsh_insects") put("nature_outdoors_night", 0.24 * (1 - d));
          if (pier) put("shore_tide", 0.14);
          if (sp === SOUND.hartwell_keep) put("city_night", 0.13 * (1 - d));
        }
        if (inn && upstairs && p.kind === "village_room") {
          put("quiet_tavern", d * 0.24);
          put("crowded_tavern", (1 - d) * 0.24);
        }
      }
    }
    // Never attach this to a romance, a room, or a person: it is only set for an explicit,
    // player-selected intimacy passage, and is deliberately quiet beneath the local bed.
    if (s.ambience_intimacy && forced !== "none") {
      if (s.rp_active_scene && s.rp_active_scene !== "none" && window.RPAudio) {
        const mix = window.RPAudio.mix();
        Object.keys(mix).forEach(name => put(name, mix[name].gain));
      } else if (p) put("female_moans", 0.18);
    }
    // A performance is opt-in and short-lived. ChoiceScript picks a track per set/listen so
    // regular taverns keep their room tone instead of acquiring a permanent bard loop.
    if (s.ambience_lute_active) put(LUTE_TRACKS[Number(s.ambience_lute_track)] || LUTE_TRACKS[1], 0.34);
    // Keep hammering in front of the muffled Port Valen street.
    if (!forced && s.shop_open === "halda" && p && p.kind === "blacksmith") streetSounds(0.72, "interior_city");
    for (var i = 0; i < (forced ? 0 : names.length); i++) {
      var layersHere = OVERLAY[names[i]] || [];
      for (var j = 0; j < layersHere.length; j++) {
        var ol = layersHere[j], level = Number(ol.level) || 1;
        if (ol.all) put(ol.all, level);
        else { put(ol.day, d * level); put(ol.night, (1 - d) * level); }
      }
    }
    // travel: hooves for a rider, softer footsteps for a walker, on open ground on the overworld. Camp deliberately
    // retains ow_on so its weather and supplies resolve against the tile, but the player is stationary there.
    var O = window.Overworld, n = s.ow_on && O && O.nodes ? O.nodes[s.ow_pos] : null;
    var story = window.Scenery.storyScene ? window.Scenery.storyScene(s) : s.sceneName;
    var camping = story === "overworld/camp" ||
      (story === "overworld/travel_events" && /^(share_fire|camp_beasts|camp_thief)$/.test(s.ow_event_id)) ||
      (story === "forts/bounty_hunt" && /^prisoner_(ropes|bribe|mates)$/.test(s.ow_event_id)) ||
      (story === "overworld/overworld" && s.ow_camp_locked && s.ow_camp_ok && s.page_id != null && s.page_id === s.locked_ow_camp_page_id);
    if (camping && n && !forced && !s.combat_engaged && !s.scenery_suppressed && !s.dg_in_run) {
      // Match cp_fire in overworld/camp.txt. Control Flames can bank an existing fire only.
      var lit = s.has_tinderbox || s.known_fire_bolt || s.known_prestidigitation || s.ow_camp_fire_shared;
      if (lit) put("camp_fire", s.known_control_flames ? 0.29 : 0.42);
      if (context) {
        var details = [];
        if (lit) details.push("hearth");
        if (s.has_camp_kit) details.push("canvas", "bedding");
        if (s.has_horse) {
          details.push("horse_breath");
          if (!s.weather_wet && Number(s.weather_severity || 0) < 3) details.push("horse_graze");
        }
        if (details.length) context.camp = details.join(",");
      }
    }
    var travelling = !s.combat_engaged && !s.dg_in_run && forced !== "none" && !(p && p.spec.indoor) &&
      !!(n && (OVERWORLD_OPEN[n.kind] || n.empty) && !camping), riding = travelling && !!s.has_horse;
    if (riding) put("horseback_travel", 0.9);
    else if (travelling) put("footsteps_or_wagon_or_horse_pc_layered", 0.35);
    // Use the resolved location, including camp and helper pages, rather than the underlying map tile.
    if ((p || travelling) && !(p && p.kind === "underwater")) {
      var wet = !!s.weather_wet, storm = Number(s.weather_severity) >= 3;
      var below = p && (/^(undercroft|sewer|silt_conduits|temple_crypt|mine_tunnel|ice_cave|ice_cave_water|waterfall)$/.test(p.kind) ||
        names[0] === "generic_warehouse_undercroft" || (s.dg_in_run && p.kind !== "forest") ||
        /^(deep_)?ashstone_barrow_/.test(names[0]) && p.kind === "temple_hall");
      var indoor = p && p.spec.indoor;
      var trees = p && (p.kind === "forest" || p.spec === woodTrack || p.spec === deepWood || p.spec.canopy);
      var exposed = p && (p.spec === ridge || p.spec === rimCamp || p.spec === ravine);
      var k = indoor ? 0.3 : 1;
      if (wet) {
        var surface = indoor ? "rain_roof" : trees ? "rain_canopy" : null;
        var rain = storm && has("weather_storm") ? "weather_storm" : "weather_rain";
        // Open sides admit yard rain alongside the roof patter. Keep wind sheltered.
        var openSided = indoor && p.spec.openSided;
        var level = (storm ? 0.9 : s.weather_cold ? 0.51 : 0.6) * (openSided ? 0.5 : k);
        if (!below) {
          // Share the rain level between independent loops at roughly equal combined power.
          if (surface && has(surface)) {
            var share = openSided ? 0.75 : indoor ? (storm ? 0.91 : 1) : p.spec.canopy ? 0.48 : storm ? 0.65 : 0.85;
            put(surface, level * share);
            level *= Math.sqrt(1 - share * share);
          }
          put(rain, level);
        }
        if (storm) put("weather_thunder", below ? 0.05 : indoor ? 0.17 : trees ? 0.65 : 0.8);
      }
      if (s.weather_cold && !below) {
        var blizzard = s.weather === "Blizzard";
        var wind = blizzard && has("weather_blizzard") ? "weather_blizzard" : "weather_wind";
        put(wind, (blizzard ? 0.9 : wet ? 0.29 : 0.35) * k * (trees ? 0.76 : 1));
        if (exposed && !blizzard) put(p.spec.texture, p.spec.textureLevel);
      }
    }
    if (s.combat_engaged && !siege) Object.keys(t).forEach(function (key) { t[key] *= 0.45; });
    return t;
  }

  // One distant event at a time. Use a private sequence so timing never consumes a game roll.
  var seed = Date.now() >>> 0, lastTake = {}, accent = null, surroundings = {}, due = 0, previous = "", nextFall = 0, nextLaugh = 0;
  function randomUnit() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  var campDue = 0, lastCamp = "";
  // Short visits should still reveal the trade. Leave quiet intervals between tasks.
  function indoorWork(profile) {
    return profile && (profile.room || profile === longhouseWork || profile === concourse || profile === publicGallery || profile === councilBenches || profile === weighingFloor || profile === accounts || profile === desk || profile === watchDesk || profile === table);
  }
  function firstAccentDelay(state) {
    if (indoorWork(state.profile)) return 1500 + randomUnit() * 3000;
    if (state.profile === minePick) return 1200;
    return (state.day ? 9000 : 24000) + randomUnit() * 15000;
  }
  function setSurroundings(next) {
    if (next.profile === surroundings.profile && next.day === surroundings.day && next.evening === surroundings.evening && next.camp === surroundings.camp) return;
    surroundings = next;
    if (accent) accent.el.pause();
    accent = null;
    previous = "";
    campDue = 0;
    lastCamp = "";
    due = Date.now() + firstAccentDelay(next);
  }
  function tickAccent(volume) {
    var profile = surroundings.profile, hall = profile && profile.accentPrefix === "hall_";
    if (!volume || (!profile && !surroundings.camp) || !window.stats || window.stats.combat_engaged || (hall && window.stats.ambience_lute_active)) {
      if (accent) accent.el.pause();
      accent = null;
      due = 0;
      campDue = 0;
      return;
    }
    var now = Date.now(), day = surroundings.day;
    if (!due) due = now + firstAccentDelay(surroundings);
    if (accent && (accent.el.ended || accent.el.error)) accent = null;
    // Independent timers, one shared player. Leave at least 12 seconds between camp and wildlife cues.
    if (surroundings.camp && !campDue) campDue = now + 12000 + randomUnit() * 14000;
    var campCue = surroundings.camp && now >= campDue && (!profile || campDue <= due);
    if (!accent && (campCue || (profile && now >= due))) {
      var choices = campCue ? surroundings.camp.split(",") : day ? profile.accents : (profile.nightAccents || ["dog"]);
      if (!campCue && !day && window.stats.weather_cold && (profile === marsh || profile === riverbank)) choices = ["reeds"];
      if (!campCue && surroundings.evening) {
        choices = profile.evening;
        if (now < nextLaugh) choices = choices.filter(function (x) { return x !== "laugh"; });
      }
      // A tree coming down should be rare even when the player lingers at the log yard.
      if (choices.indexOf("fall") >= 0 && (now < nextFall || randomUnit() < 0.7)) {
        choices = choices.filter(function (x) { return x !== "fall"; });
      }
      if (choices.length > 1) choices = choices.filter(function (x) { return x !== (campCue ? lastCamp : previous); });
      var key = choices[Math.floor(randomUnit() * choices.length)];
      var take = 1 + Math.floor(randomUnit() * (lastTake[key] ? 3 : 4));
      if (take >= lastTake[key]) take++;
      var prefix = campCue ? (key === "hearth" ? "hall_" : "camp_") : profile.accentPrefix || "farm_";
      if (prefix === "wild_" && (key === "bird" || key === "branch")) prefix = "wood_";
      if (prefix === "wild_" && key === "ducks") prefix = "shore_";
      if (prefix === "wild_" && key === "sheep") prefix = "farm_";
      if (prefix === "stable_" && key === "horse") prefix = "farm_";
      if ((profile === medics || profile === weighingFloor || profile === longhouseWork) && key === "cloth") prefix = "shop_";
      if (profile === concourse || profile === publicGallery)
        prefix = key === "steps" ? "sacred_" : key === "bench" ? "hall_" : "office_";
      if ((profile === cardTable || profile === councilBenches || profile === longhouseWork) && key === "bench") prefix = "hall_";
      if ((profile === medics || profile === weighingFloor || profile === councilBenches) && key === "papers") prefix = "office_";
      if (key === "draught") prefix = "cave_";
      if (profile === drill && key === "steps") prefix = "town_";
      var name = prefix + key + "_" + take;
      if (campCue) {
        campDue = now + 35000 + randomUnit() * 40000;
        due = Math.max(due, now + 12000);
        lastCamp = key;
      } else {
        if (campDue) campDue = Math.max(campDue, now + 12000);
        if (profile === minePick) due = now + 16000 + randomUnit() * 10000;
        else if (indoorWork(profile)) due = now + (profile === table || profile === councilBenches || profile === publicGallery ? 16000 : 8500) + randomUnit() * 12000;
        else if (surroundings.evening) due = now + 20000 + randomUnit() * 25000;
        else due = now + (day ? 30000 + randomUnit() * 40000 : 75000 + randomUnit() * 65000);
        previous = key;
      }
      if (!has(name)) return;
      if (key === "fall") nextFall = now + 300000;
      if (key === "laugh") nextLaugh = now + 120000;
      lastTake[key] = take;
      var el = new Audio();
      var gain = hall ? HALL_GAIN[key] * (day ? 1 : 0.55) : (day ? 0.19 : 0.12);
      if (campCue) gain = key === "hearth" ? 0.13 : 0.16;
      else if (profile === medics) gain = 0.095;
      else if (profile === cardTable) gain = 0.065;
      else if (profile === concourse) gain = key === "steps" ? 0.18 : key === "bench" ? 0.12 : 0.15;
      else if (profile === publicGallery) gain = key === "bench" ? 0.08 : 0.11;
      else if (profile === councilBenches) gain = key === "bench" ? 0.10 : 0.14;
      else if (profile === weighingFloor || profile === longhouseWork || profile === pensOnly) gain = key === "sheep" ? 0.16 : 0.13;
      else if (prefix === "shop_") gain = profile === counters.forge ? 0.21 : 0.19;
      else if (profile === storeroom || profile === watchDesk) gain = 0.13;
      else if (prefix === "office_") gain = 0.14;
      else if (prefix === "home_") gain = profile === boards ? 0.09 : 0.12;
      else if (prefix === "sacred_") gain = 0.11;
      else if (profile === caveDrips) gain = 0.14;
      else if (profile === minePick) gain = 0.18;
      else if (prefix === "crypt_") gain = 0.085;
      else if (prefix === "cave_") gain = key === "draught" ? 0.13 : 0.095;
      else if (key === "shield_drill") gain = 0.085;
      else if (profile.faint) gain = 0.1;
      accent = { el: el, gain: gain * (0.85 + randomUnit() * 0.3) };
      el.volume = volume * accent.gain;
      el.src = base + name + ".ogg?v=" + (window.AMBIENCE_V || {})[name];
      var playing = el.play();
      if (playing && playing.catch) playing.catch(function () { if (accent && accent.el === el) accent = null; });
    }
    if (accent) accent.el.volume = volume * accent.gain;
  }

  function loopElement(name) {
    var el = new Audio(); el.loop = true; el.preload = "auto"; el.volume = 0; el.src = base + name + ".ogg" + ((window.AMBIENCE_V || {})[name] ? "?v=" + window.AMBIENCE_V[name] : "");
    return el;
  }

  // Overlap the end of a bed with its own beginning. Songs, the roleplay takes and the travel rhythms restart plainly: two copies of a beat would play out of step.
  // The old copy keeps its plain loop until the new one is really playing, so a slow load or an unknown length only brings the small hole back, never silence.
  var BLEND = 2, READY = 10;   // seconds of overlap; how long before the end the second copy is loaded
  var RHYTHM = { horseback_travel: true, footsteps_or_wagon_or_horse_pc_layered: true };
  function blend(name, L) {
    if (LUTE_SONG[name] || RHYTHM[name] || name.indexOf("rp_") === 0) return;
    if (L.old) {
      L.mix = Math.min(1, L.el.currentTime / BLEND);
      if (L.el.currentTime > 0) L.old.loop = false;
      if (L.mix < 1) return;
      L.old.pause(); L.old.currentTime = 0; L.old.loop = true;
      L.spare = L.old; L.old = null;
      return;
    }
    var left = L.el.duration - L.el.currentTime;
    if (L.el.paused || !isFinite(left) || L.el.duration < BLEND * 4 || left > READY) return;
    if (!L.spare) L.spare = loopElement(name);
    if (left > BLEND + 0.3 || L.spare.readyState < 3) return;
    L.old = L.el; L.el = L.spare; L.spare = null; L.mix = 0;
  }
  function rest(L) {   // a layer that has faded out: the newer copy carries on from here next time
    L.el.pause();
    if (L.old) { L.old.pause(); L.old.currentTime = 0; L.old.loop = true; L.spare = L.old; L.old = null; L.mix = 1; }
  }

  function layer(name) {
    var L = layers[name];
    if (!L) {
      var el = loopElement(name);
      // Start somewhere in the loop, not always at its beginning, so the same storm or forest is never the same twice. Only when the length is a real number: a server with no partial downloads
      // (the simple test servers, possibly serve.js) makes the browser report an UNKNOWN length (Infinity), and a seek to a random point of that froze the page (found in testing). Once only,
      // in case a seek reloads the file and fires the event again.
      el.addEventListener("loadedmetadata", function () { if (!LUTE_SONG[name] && isFinite(el.duration) && el.duration > (name.indexOf("rp_") === 0 ? 12 : 20) && el.seekable && el.seekable.length) el.currentTime = Math.random() * (el.duration - 10); }, { once: true });
      L = layers[name] = { el: el, old: null, spare: null, mix: 1, level: 0, target: 0 };
    }
    return L;
  }

  // The read-aloud voice (shell.js reads the same button): while it plays, everything here ducks to DUCK of its level, quickly down and slowly back up, so the voice stays easy to follow.
  var DUCK = 0.33, duck = 1;
  function ttsPlaying() { var pp = document.getElementById("ttsPlayPause"); return !!pp && pp.textContent.indexOf("\u275A") >= 0; }
  function apply(L) {
    var v = Math.max(0, Math.min(1, L.level * duck * cfg.vol * cfg.vol));   // a squared curve sounds even to the ear
    L.el.volume = L.old ? v * Math.sin(L.mix * Math.PI / 2) : v;            // equal power, so the overlap is no louder or quieter
    if (L.old) L.old.volume = v * Math.cos(L.mix * Math.PI / 2);
  }

  // every 100 ms each layer steps toward its target, starting when it has something to say and pausing once it has faded out
  function tick() {
    var want = ttsPlaying() ? DUCK : 1;
    duck += Math.max(want < duck ? -0.08 : -0.02, Math.min(want < duck ? 0.08 : 0.02, want - duck));   // 0.5 s down, 2 s back up
    var volume = unlocked && !cfg.mute && !document.hidden ? duck * cfg.vol * cfg.vol : 0;
    tickAccent(volume);
    if (window.RPAudio) window.RPAudio.tick(base, window.stats && window.stats.ambience_force_kind !== "none" ? volume : 0);
    if (window.CombatAudio) {
      var siege = (layers.siege_battle && layers.siege_battle.target) || (layers.siege_with_magic && layers.siege_with_magic.target);
      window.CombatAudio.tick(window.stats, base, volume, siege);
    }
    for (var n in layers) if (layers.hasOwnProperty(n)) {
      var L = layers[n], step = 0.1 / FADE;
      if (n.indexOf("rp_") === 0) {
        if (L.target && Date.now() < L.startAt) continue;
        step = .016;
        if (!L.target && L.level <= step) {
          L.el.pause();
          delete layers[n];
          continue;
        }
      }
      L.level += Math.max(-step, Math.min(step, L.target - L.level));
      blend(n, L);
      apply(L);
      if (L.target > 0 && L.el.paused && unlocked) { var p = L.el.play(); if (p && p.catch) p.catch(function () { }); }
      if (L.target === 0 && L.level <= 0.001 && !L.el.paused) rest(L);
    }
  }

  function update() {
    var s = window.stats; if (!s || !base) { if (!base) findBase(); return; }
    // The dossier is a UI overlay, not a new place. Keep the story's existing sound alive
    // while it is open instead of re-resolving it from the bookkeeping scene name.
    if (String(s.sceneName || "") === "choicescript_stats") return;
    // A cue is a newly chosen song, not a change of place. Rewind only that song, so it
    // begins at its first note rather than resuming halfway through a prior booking.
    var cue = Number(s.ambience_lute_cue) || 0;
    if (s.ambience_lute_active && cue && cue !== lastLuteCue) {
      lastLuteCue = cue;
      var song = LUTE_TRACKS[Number(s.ambience_lute_track)] || LUTE_TRACKS[1], songLayer = layers[song];
      if (songLayer) { songLayer.el.pause(); songLayer.el.currentTime = 0; songLayer.level = 0; songLayer.target = 0; }
    }
    var context = {}, want = targets(s, context), n;
    setSurroundings(context);
    for (n in want) if (want.hasOwnProperty(n)) {
      var sound = layer(n);
      if (n.indexOf("rp_") === 0) {
        var track = window.RPAudio.mix()[n];
        if (!sound.target) sound.startAt = Date.now() + track.delay;
        if (Math.abs(sound.el.playbackRate - track.rate) > .001) {
          sound.el.preservesPitch = true;
          sound.el.playbackRate = track.rate;
        }
      }
      sound.target = want[n];
    }
    for (n in layers) if (layers.hasOwnProperty(n) && !want.hasOwnProperty(n)) layers[n].target = 0;
  }

  // ---- the first click or key starts the sound (browsers keep a page silent until then)
  function unlock() {
    if (unlocked) return; unlocked = true;
    ["pointerdown", "keydown"].forEach(function (e) { document.removeEventListener(e, unlock, true); });
    tick();
  }
  ["pointerdown", "keydown"].forEach(function (e) { document.addEventListener(e, unlock, true); });

  // ---- the controls: the settings menu (web/ui.js) and the S key call these. Volume moves in steps of 10%.
  var toastEl = null, toastTimer = 0;
  function toast(text) {
    if (!document.body) return;
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.id = "ambToast"; document.body.appendChild(toastEl); }
    toastEl.textContent = text; toastEl.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 1600);
  }
  function label() { return cfg.mute || cfg.vol === 0 ? "Sound off" : "Sound " + Math.round(cfg.vol * 100) + "%"; }
  function setVol(v) { cfg.vol = Math.max(0, Math.min(1, Math.round(v * 10) / 10)); save(); update(); }
  function louder() { if (cfg.mute) cfg.mute = false; setVol(cfg.vol + 0.1); }
  function quieter() { setVol(cfg.vol - 0.1); }
  function toggleMute() { cfg.mute = !cfg.mute; if (!cfg.mute && cfg.vol === 0) cfg.vol = 0.5; save(); update(); }

  // S mutes and unmutes from anywhere (not while typing, not with a modifier key, not over an open panel)
  document.addEventListener("keydown", function (ev) {
    if ((ev.key !== "s" && ev.key !== "S") || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if (document.querySelector("dialog[open]")) return;
    toggleMute(); toast(label());
  });

  function start() {
    findBase();
    setInterval(update, 1000);
    setInterval(tick, 100);
    document.addEventListener("visibilitychange", update);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.Ambience = { available: function () { return FILES.length > 0; }, state: function () { return { vol: cfg.vol, mute: cfg.mute, text: label() }; }, louder: louder, quieter: quieter, toggleMute: toggleMute, update: update, targets: function () { return window.stats ? targets(window.stats) : {}; }, place: function () { return window.stats ? place(window.stats) : null; }, layers: layers, config: cfg };
})();
