/*
 * AMBIENCE -- the page's background sound follows where the player is, the hour and the weather (2026-10-14).
 *
 * LAYER 1, the place bed: web/mygame/scenery.js works out where the player is (placeNames: an inn, a shop, a dungeon, an overworld tile, a district); SOUND below says which loops each
 *   place plays. A place has a day loop and/or a night loop (the day one fading in through the dawn and out through the dusk, the night one the other way, on the same curve as the
 *   backdrop) or one loop for every hour ("all"). A side with no loop is quiet at that hour.
 * LAYER 2, the weather on top: weather_rain (wet), weather_storm (a storm; the rain loop if there is none), weather_thunder (a storm, over the rain), weather_wind (snow) and
 *   weather_blizzard (a blizzard; the wind loop if there is none). They play where a place bed plays, so rain is not heard in a town shop, and an indoor place (an inn, a shop, a
 *   dungeon that is not open air) hears them muffled. A missing file is skipped, so the layers can be added one at a time.
 * LAYER 3, travel: on the overworld, on open ground, horseback_travel (hooves) plays for a player who has a horse and a softer footsteps loop for one on foot. Weather plays over it.
 * Roads: every road and wooded-road tile shares one bed, open_road (grassland by day, night nature by night, 2026-10-30; the first road bed had waves against a shore in it). A tile with a stream or river
 *   (ashrun_mouth, greybank_rise, upper_longshade, west_longshade, deep_longshade) lays river_current_stream softly over it through OVERLAY, so the water is a layer and not part of the bed.
 * The Black Sinks battle plays siege_with_magic for the Cadre and siege_battle for everyone else.
 *
 * TO ADD SOUND: put Name.mp3 (any length) in /Sounds, run  node tools/make_ambience.js  (it cuts a seamless ~1 MB loop into /ambience and rewrites ambience-data.js), then  node compile.js.
 * A loop's name is its file name in lower case with underscores (Forest_Day.mp3 -> forest_day). Then add the place to SOUND (and a name to ALIAS if the place has several names).
 *
 * Plain <audio> elements, not Web Audio: they stream (a 150 s stereo loop decoded to memory is 57 MB), and they play from file:// where fetch is blocked. Fades are stepped here. Browsers
 * stay silent until the player has clicked or pressed a key once; the first gesture starts everything. The loop point is a seamless crossfade made by the tool, so the one small gap the
 * browser leaves when it restarts the file falls inside dense noise. Volume and mute are kept in localStorage "ambience".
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
    black_lantern: { all: "ambience_background_coins_shuffling", indoor: true },
    black_lantern_back: { all: "ambience_background_coins_shuffling", indoor: true },
    village: { day: "generic_village", night: "generic_village_town_night" },
    village_room: { day: "generic_village", night: "generic_village_town_night", level: 0.18, indoor: true },
    woodland: { day: "woodland_village", night: "generic_village_town_night" },
    shop: { all: "city_indoor", indoor: true },
    civic_indoor: { all: "city_indoor", indoor: true },
    vane_contract_office: { all: "city_indoor", level: 0.45, indoor: true },
    ysolde_workroom: { all: "city_indoor", level: 0.40, indoor: true },
    varren_armory_shed: { all: "village_blacksmith_ambience", level: 0.38, indoor: true },
    kestrel_watchtower_room: { all: "military_camp_ambience", level: 0.28, indoor: false },
    lodgings: { all: "city_indoor", indoor: true },
    factors_hall: { all: "city_indoor", indoor: true },
    "7_lantern_lane": { all: "city_indoor", indoor: true },   // No. 7 Lantern Lane: an empty room off a Middle Ward street, same quiet indoor bed as a shop or lodgings
    langston_hall: { all: "city_indoor", level: 0.45, indoor: true },
    bathhouse: { all: "bathhouse_ambience", indoor: true },
    blacksmith: { all: "village_blacksmith_ambience", indoor: true },
    private_supper: { all: "interior_palace_or_lage_noblehouse_distantalking_guardpatrol_crackling_fire", level: 0.55, indoor: true },
    wedding_hall: { all: "noble_gala_party_talking_glassclinking_softlaughter_nomusic", level: 0.72, indoor: true },
    patrician_gala: { all: "interior_palace_or_lage_noblehouse_distantalking_guardpatrol_crackling_fire", level: 0.50, indoor: true },
    warcamp: { all: "military_camp_ambience", indoor: false },
    bivouac: { all: "military_camp_ambience", indoor: false },
    marshland: { day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marshland_night_crickets_shallowwater_ambience" },
    undercroft: { all: "city_indoor", indoor: true },
    tavern: { day: "quiet_tavern", night: "crowded_tavern", indoor: true },   // it fills up as the day ends
    funeral_tavern: { all: "crowded_tavern", indoor: true },   // Maybelline's service fills the Pickled Hen even during the day
    sewer: { all: "sewer", indoor: true },
    silt_conduits: { all: "sewer", indoor: true },
    open_road: { day: "grassland_openfields_meadows_daytime", night: "nature_outdoors_night" },
    highland: { day: "mountain_road_day", night: "nature_outdoors_night" },   // scree, cliffs and gorges under the mountains (2026-12-03)
    // The True Sun temple (Langston, Chapter 5; the user's sound, 2026-10-31: white noise, near silence, a little suspense). Inside the temple a very soft indoor bed (the recording says it needs to be played very softly); the mausoleum is a touch quieter. The
    // grounds outside are the town's edge, so a hushed village by day and open night nature after dark.
    temple_hall: { all: "indoor_underground_silence_needstobeplayedverysoftly", level: 0.32, indoor: true },
    temple_crypt: { all: "indoor_underground_silence_needstobeplayedverysoftly", level: 0.26, indoor: true },
    mine_tunnel: { all: "cave_tunnel_underground_quiet_calm_heavysilence", level: 0.45, indoor: true },
    temple_grounds: { day: "generic_village", night: "nature_outdoors_night", level: 0.4 },
    siege: { all: "siege_battle" },
    underwater: { all: "ambience_undewater", indoor: true },
    ice_cave: { all: "cold_cave_wind_cracking_ice_no_flowing_water", indoor: true },   // an old, round cold in the rock: a draught and cracking ice (2026-12-08)
    ice_cave_water: { all: "cold_cave_wind_cracking_ice_with_flowing_water", indoor: true },   // the same, with water running through it
    waterfall: { all: "waterfall_ambience", indoor: true },   // under the water (the Ashstone Barrow's pool, 2026-12-07)
    // A street or lane mid-panic (a chase, a shout, a shock) replaces the normal city day/night bed outright rather than
    // layering over it, so the fear reads as the room tone itself and not as a quiet background detail.
    panicked_crowd: { all: "ambience_panicked_crowd" }
  };
  // a place name (from Scenery.placeNames) that plays another kind of place's sound
  var ALIAS = {
    longshade_forest: "forest", woodroad: "open_road", forest: "forest",
    longshade_watchtower: "forest", longshade_barks_glade: "forest", longshade_root_hollow: "forest", longshade_trampled_clearing: "forest",
    longshade_burning_grove_burning: "forest", longshade_burning_grove_charred: "forest", longshade_fluralainns_grove_regrowth: "forest", longshade_fluralainns_bower: "forest",
    overworld_forest_road: "open_road",   // a wooded road tile is road, not woodland: the Longshade tiles themselves (kind forest) keep the forest bed
    western_vale_road: "open_road",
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
    the_splitjaw_ravines: "open_road", grey_gorge_rim_camp: "open_road", grey_river_gorge_arch: "open_road", grey_gorge_outlaw_camp: "open_road",
    greybank_cottage_outside: "open_road", greybank_cottage_inside: "village_room",
    generic_town_street: "village",
    langston: "city",
    hartwell: "city",                     // walled castle and market town: busy town street by day, quiet lamps at night
    longfold_fair_sun_pillar: "village",  // the open market ground: a village by day, a hushed one at night
    broadmead_villageheadhall: "langston_hall",   // an indoor government hall, the same soft room tone as Langston Hall
    remount_yard: "village",              // the open stable yard and muster field: a village's edge by day, a hushed one at night
    the_crooked_halter: "tavern",         // the common room: a quiet tavern by day that fills as the day ends
    fallowmere_pond_green: "village",     // the village hub: a village by day, a hushed one at night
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
    pellam_farm: "village",               // the Pellam farmyard at the end of the Barleycross Lane
    esthorpe_archery_lodge: "village",    // the open target banks and the lodge's open rear bay
    palmcote_market: "village",           // the open market lane is open air
    palmcote_olive_yard: "village",       // the open olive-weighing yard
    palmcote_pressing_house: "undercroft", // the enclosed stone pressing house
    palmcote_verner_cottage: "village_room", // Verner cottage interior (muffled village day/night)
    marlcross_windmill: "village_room",   // enclosed stone-and-timber windmill loft above Marlcross (muffled village day/night)
    rennick_house: "village_room",        // Rennick's front room on the Alderford mill bank (muffled village day/night)
    timbermouth_clara_loft: "village_room", // enclosed loft above Marlow's General Store in Timbermouth (muffled village day/night)
    marlcross_cottage: "village",         // Old Bess's southern cottage porch and garden gate
    barolo_market: "village",             // the paved market yard is open air
    barolo_durnell_yard: "village",       // the open-air wine and freight yard
    barolo_wine_cellar: "undercroft",     // the underground chalk vault
    barolo_vineyard_roads: "open_road",   // lanes between the vines: grassland by day, night nature after dark
    barolo_village_heads_hall: "langston_hall",   // an indoor government hall, the same soft room tone as Langston Hall
    barolo_red_stave: "tavern",           // the hall: a quiet tavern by day that fills as the day ends
    tomlin_cottage: "city",
    tomlin_herbalist_workroom: "shop",
    city_wagon_yard: "city",
    timber_wagon_lot: "village",
    river_carters_lot: "village",
    vale_gate_wagon_lot: "village",
    langston_pickled_hen_funeral: "funeral_tavern",
    langston_meeting_hall_office: "langston_hall",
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
    prologue_camp_night: "warcamp",
    black_sinks_captured_gatehouse_bivouac: "bivouac",
    black_sinks_gilded_scales_toll_fort: "warcamp",
    stonewatch: "warcamp",
    carrowmark: "warcamp",   // the map tile, which wears the castle-yard picture (Dennholt's tile keeps its village bed, below, with the castle wind on top)
    carrowmark_bailey: "warcamp", dennholt_gate: "warcamp",   // the Vale's castle yard and gatehouse: the same garrison bed as the Scales forts
    fellgate: "warcamp",   // the Scales' border fort at the foot of the Coldspine: the same garrison bed as Stonewatch (see OVERLAY for its wind)
    hartwell_keep: "warcamp",   // House Falwick's hilltop stone castle above Hartwell: garrison bed + ridge wind (see OVERLAY)
    port_valen_fishmongers_slip: "harbor",
    port_valen_iron_wharves: "harbor",
    rudge_shipping_yard: "harbor",
    port_valen_wreck_bell_pier: "harbor",
    grey_river_barge: "boat_travel",
    smuggler_barque_deck: "boat_travel",
    port_valen_weigh_house: "civic_indoor",
    alderford: "village", whitefold: "village", redvein: "village", marlcross: "village", brinewick: "village", barleycross: "village", oxworth: "village", esthorpe: "village", addercombe: "village", caldby: "village", dennholt: "village", oxworth_market: "village", oxworth_salting_yard: "village", village: "village",
    redvein_south_tunnel: "mine_tunnel",
    redvein_stone_lookout: "open_road",
    redvein_red_lantern: "tavern",
    village_green: "village", barleycross_harvest_home: "village", dennholt_village: "village", dennholt_market: "village",
    village_stable_yard: "village",
    town_market: "village",
    generic_village_pasture: "village",
    generic_village_gathering_hall: "lodgings",
    generic_farm_hayloft: "lodgings",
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
    dredge_ede_room: "lodgings", dredge_anneth_rooms: "lodgings", dredge_lyra_loft: "lodgings",   // Three Crowns
    generic_quiet_lodgings: "lodgings",
    shared_factors_hall: "factors_hall",
    middle_ward_bathhouse: "bathhouse",
    generic_workshop_smithy: "blacksmith",
    generic_tavern_inn: "tavern",
    generic_trade_shop: "shop",
    generic_counting_house_office: "shop",
    rudge_shipping_yard: "harbor",
    generic_counting_house_office: "shop",
    generic_clothing_store: "shop",
    generic_trade_shop_open: "shop",   // the same room with the trade panel open (a scene that is a place of its own, like the Cord & Kettle, stops at this name and never falls through to "shop")
    town_warehouse_loft: "lodgings",
    generic_curing_shed: "shop",
    generic_domestic_cellar: "undercroft",
    hartwell_mimic_cellar: "undercroft",
    generic_warehouse_undercroft: "undercroft",
    talia_loft: "lodgings",
    janna_hearth_alcove: "lodgings",
    dredge_corve_parlor: "lodgings",
    dredge_corve_private_chamber: "lodgings",
    saint_althea_chapel: "civic_indoor",
    black_sinks_causeway_before: "siege",
    civic_council_hall: "civic_indoor",
    civic_hiring_hall: "civic_indoor",
    civic_gilded_scales: "civic_indoor",
    civic_cathedral_nave: "civic_indoor",
    civic_saint_althea_chapel: "civic_indoor",
    civic_tax_windows: "civic_indoor",
    civic_magistrates_court: "civic_indoor",
    civic_council_gallery: "civic_indoor",
    port_valen_private_supper: "private_supper",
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
    deep_ashstone_barrow_hallway_5: [{ all: "waterfall_ambience", level: 0.3 }],   // the falls of the Standing Stones below, faded to a rumble, and the thin fall into the pool
    deep_ashstone_barrow_back_door: [{ day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marshland_night_crickets_shallowwater_ambience", level: 0.3 }],   // the marsh through the roots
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
    caldby: [{ all: "river_current_stream", level: 0.14 }],   // soft hill stream feeding the granite trough at the crossroads
    alderford: [{ all: "watermill_ambience_needs_to_be_layered_on_top_water_and_mill_sound_only", level: 0.34 }],
    millstow: [{ all: "small_waves_river", level: 0.24 }],
    millstow_market: [{ all: "small_waves_river", level: 0.18 }],
    millstow_lake_landing: [{ all: "small_waves_river", level: 0.30 }],
    millstow_southern_cove: [{ all: "small_waves_river", level: 0.32 }],
    generic_village_inn_room: [{ day: "quiet_tavern", night: "crowded_tavern", level: 0.24 }],
    prologue_camp_night: [{ all: "marshland_night_crickets_shallowwater_ambience", level: 0.24 }],
    black_sinks_causeway_before: [{ day: "marshland_ambience_wind_birds_shallowwater_reeds", night: "marshland_night_crickets_shallowwater_ambience", level: 0.24 }],
    black_sinks_captured_gatehouse_bivouac: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    black_sinks_gilded_scales_toll_fort: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.18 }],
    stonewatch: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.24 }],
    fellgate: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    carrowmark_bailey: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    dennholt_gate: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    carrowmark: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    dennholt: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    hartwell_keep: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.22 }],
    redvein_stone_lookout: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.16 }],
    langston_true_sun_temple_rotunda: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.12 }],
    marlcross_windmill: [{ all: "wind_against_stone_creeking_timber_distantsound_needstobelayerd", level: 0.18 }],   // wind on the tied sail spars round the loft
    port_valen_patrician_gala_salon: [{ all: "noble_gala_party_talking_glassclinking_softlaughter_nomusic", level: 0.30 }],
    // the coins-shuffling bed above is the primary layer; whispering and chatter ride alongside it at the same
    // indoor level (1), so all three read as one combined room tone rather than one bed plus two quiet overlays
    black_lantern: [{ all: "ambience_background_whispering", level: 1 }, { all: "ambience_background_chatter", level: 1 }],
    black_lantern_back: [{ all: "ambience_background_whispering", level: 1 }, { all: "ambience_background_chatter", level: 1 }],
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
  function place(s, names) {
    names = names || placeNames(s);
    for (var i = 0; i < names.length; i++) {
      var kind = ALIAS[names[i]] || names[i], spec = SOUND[kind];
      if (!spec) continue;
      var d = spec.day || spec.all, n = spec.night || spec.all;
      if (has(d) || has(n)) return { kind: kind, spec: spec };
    }
    return null;
  }

  // what each layer should be doing now: name -> 0..1
  function targets(s) {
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
    if (p) {
      var sp = p.spec, siege = p.kind === "siege";
      if (siege) put(s.squad === "cadre" && has("siege_with_magic") ? "siege_with_magic" : "siege_battle", 1);
      else {
        var placeLevel = Number(sp.level) || 1;
        if (sp.all) put(sp.all, placeLevel);
        else { put(sp.day, d * placeLevel); put(sp.night, (1 - d) * placeLevel); }
      }
    }
    // Never attach this to a romance, a room, or a person: it is only set for an explicit,
    // player-selected intimacy passage, and is deliberately quiet beneath the local bed.
    if (s.ambience_intimacy && p) put("female_moans", 0.18);
    // A performance is opt-in and short-lived. ChoiceScript picks a track per set/listen so
    // regular taverns keep their room tone instead of acquiring a permanent bard loop.
    if (s.ambience_lute_active) put(LUTE_TRACKS[Number(s.ambience_lute_track)] || LUTE_TRACKS[1], 0.34);
    // Halda's is an enclosed forge in Port Valen: keep the hammering foreground, with the city interior's
    // low room tone beneath it. Other smithies remain just their local forge bed.
    if (s.shop_open === "halda" && p && p.kind === "blacksmith") put("city_indoor", 0.34);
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
    var travelling = !s.combat_engaged && !!(n && OVERWORLD_OPEN[n.kind] && s.sceneName !== "overworld/camp"), riding = travelling && !!s.has_horse;
    if (riding) put("horseback_travel", 0.9);
    else if (travelling) put("footsteps_or_wagon_or_horse_pc_layered", 0.35);
    // weather: where there is a bed to hear it in, or on open ground; muffled indoors and underground
    if (p || travelling) {
      var wet = !!s.weather_wet, cold = !!s.weather_cold && !wet, storm = Number(s.weather_severity) >= 3;
      var indoor = !!(p && p.spec.indoor) || !!(s.dg_in_run && p && p.kind !== "forest" && !p.spec.indoor), k = indoor ? 0.3 : 1;
      if (wet) {
        if (storm && has("weather_storm")) put("weather_storm", 0.9 * k);
        else put("weather_rain", (storm ? 1 : 0.6) * k);
        if (storm) put("weather_thunder", 0.8 * k);   // three minutes of thunder alone, on top of the storm
      }
      if (cold) {
        if (s.weather === "Blizzard" && has("weather_blizzard")) put("weather_blizzard", 0.9 * k);
        else put("weather_wind", (s.weather === "Blizzard" ? 0.9 : 0.35) * k);
      }
    }
    if (s.combat_engaged && !siege) Object.keys(t).forEach(function (key) { t[key] *= 0.45; });
    return t;
  }

  function layer(name) {
    var L = layers[name];
    if (!L) {
      var el = new Audio(); el.loop = true; el.preload = "auto"; el.volume = 0; el.src = base + name + ".ogg" + ((window.AMBIENCE_V || {})[name] ? "?v=" + window.AMBIENCE_V[name] : "");
      // Start somewhere in the loop, not always at its beginning, so the same storm or forest is never the same twice. Only when the length is a real number: a server with no partial downloads
      // (the simple test servers, possibly serve.js) makes the browser report an UNKNOWN length (Infinity), and a seek to a random point of that froze the page (found in testing). Once only,
      // in case a seek reloads the file and fires the event again.
      el.addEventListener("loadedmetadata", function () { if (!LUTE_SONG[name] && isFinite(el.duration) && el.duration > 20 && el.seekable && el.seekable.length) el.currentTime = Math.random() * (el.duration - 10); }, { once: true });
      L = layers[name] = { el: el, level: 0, target: 0 };
    }
    return L;
  }

  // The read-aloud voice (shell.js reads the same button): while it plays, everything here ducks to DUCK of its level, quickly down and slowly back up, so the voice stays easy to follow.
  var DUCK = 0.33, duck = 1;
  function ttsPlaying() { var pp = document.getElementById("ttsPlayPause"); return !!pp && pp.textContent.indexOf("\u275A") >= 0; }
  function apply(L) { L.el.volume = Math.max(0, Math.min(1, L.level * duck * cfg.vol * cfg.vol)); }   // a squared curve sounds even to the ear

  // every 100 ms each layer steps toward its target, starting when it has something to say and pausing once it has faded out
  function tick() {
    var want = ttsPlaying() ? DUCK : 1;
    duck += Math.max(want < duck ? -0.08 : -0.02, Math.min(want < duck ? 0.08 : 0.02, want - duck));   // 0.5 s down, 2 s back up
    if (window.CombatAudio) {
      var volume = unlocked && !cfg.mute && !document.hidden ? duck * cfg.vol * cfg.vol : 0;
      var siege = (layers.siege_battle && layers.siege_battle.target) || (layers.siege_with_magic && layers.siege_with_magic.target);
      window.CombatAudio.tick(window.stats, base, volume, siege);
    }
    for (var n in layers) if (layers.hasOwnProperty(n)) {
      var L = layers[n], step = 0.1 / FADE;
      L.level += Math.max(-step, Math.min(step, L.target - L.level));
      apply(L);
      if (L.target > 0 && L.el.paused && unlocked) { var p = L.el.play(); if (p && p.catch) p.catch(function () { }); }
      if (L.target === 0 && L.level <= 0.001 && !L.el.paused) L.el.pause();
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
    var want = targets(s), n;
    for (n in want) if (want.hasOwnProperty(n)) layer(n).target = want[n];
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
