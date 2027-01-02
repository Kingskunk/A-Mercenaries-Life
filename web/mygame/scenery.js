/*
 * SCENERY -- the page's backdrop follows where the player is and what time and weather it is there (a test that grew, 2026-10-14).
 *
 * Reads only the game's own state (window.stats), the same way the sidebar does, so no scene has to know it exists. The dossier is an overlay, not a place: while it is open, it keeps the backdrop it inherited from the story beneath it.
 *   where     placeNames(): the names the rules below give for where the player is (a scene, a shop, a dungeon, an overworld tile, a Port Valen district), most specific first
 *   the hour  clock_hour + clock_minute  ->  how much of the DAY picture shows over the NIGHT one (the two pictures are the same view, so blending them reads as the light changing)
 *   weather   weather_wet / weather_cold / weather_visibility / weather_severity / weather (Overcast): softer colour and a mist that is thick far off and clear underfoot, darker at night (WEATHER_LOOKS). Faint rain and snow fall over it (2026-12-24: see FALLING WEATHER). dg_dark dims a dungeon with no light.
 *
 *             Indoors none of that is drawn: see indoorPicture() below.
 *
 * TO ADD A PLACE: put <Name>_Day.png and <Name>_Night.png (the same view) in /Wallpaper and run  node tools/gen_ui_art.js  then  node compile.js.  The key is the name in lower case with
 * underscores ("Silt Conduits_Day.png" -> silt_conduits). A picture with no partner (an interior, the same at every hour) is a SINGLE: one file, darkened at night by the page.
 * A key with no pictures is ignored, so the rules below can name places that do not exist yet. To make a place wear a picture it does not match by name, add one line to ALIAS
 * (a place name -> a picture key). To name a new kind of place, add it to SCENE_PLACES (by scene file) or to RULES.
 * The pictures are FILES in /scenery (not inside the html, so the page stays small however many places there are): scenery-data.js lists which keys exist, the folder is found at run time
 * (beside play_game.html, or two levels above web/mygame/index.html), and a place's pictures are loaded the first time the player is there.
 *
 * The backdrop sits behind everything (z-index -2); html.hasScenery lets the story panel show through it a little (scenery.css). Turn it off with localStorage "scenery" = "off".
 * web/mygame/ambience.js uses placeNames() too, to choose the sound.
 */
(function () {
  "use strict";
  var root = document.documentElement, el = null, last = "", off = false, stages = null, cur = -1, curKey = null, goneTimer = [0, 0];
  var FADE_MS = 320;    // matches the quick stage transition in scenery.css, plus a little
  try { off = window.localStorage.getItem("scenery") === "off"; } catch (e) { off = false; }
  // Diagnostic-only toggle (localStorage "sceneryEffects" = "off"): freezes the glow/haze/dim/saturation/brightness
  // layer at neutral values but leaves the backdrop image and the day/night crossfade alone, to tell apart a
  // flicker caused by the picture/place logic from one caused by the lighting overlay riding on top of it.
  var effectsOff = false;
  try { effectsOff = window.localStorage.getItem("sceneryEffects") === "off"; } catch (e) { effectsOff = false; }

  // WEATHER STAYS OUTSIDE (2026-12-24): a picture of a room gets no haze, greying or dimming from the weather. It goes by what the PICTURE shows, not by the place (the Grey Gander's is its front, from the road).
  // A single is a room unless it is in OUTDOOR_SINGLES, and a pair is outdoors unless it is in INDOOR_PAIRS. So a new room with day and night pictures needs its key here; check_ambience.js says so if it is missing.
  var INDOOR_PAIRS = wordSet(
    "barolo_durnell_kitchen barolo_quarry_arch barolo_belward_terrace barolo_belward_hall " +
    "barolo_merriden_dining_room barolo_margot_rooms " +
    "dunmow_kilnshore_upper_room " +
    "thorne_hall thorne_hall_room 7_lantern_lane alderford_gatehouse_guardroom ashrun_holt_longhouse ashstone_barrow_coffin_hall black_oath_gangway_loft brinewick_tide_house " +
    "stenmark_healers_house stenmark_sickhouse stenmark_salt_house stenmark_town_inn stenmark_town_inn_room stenmark_village_inn stenmark_village_stable broadmead_villageheadhall civic_cathedral_nave civic_saint_althea_chapel deep_ashstone_barrow_back_door dredge_anneth_rooms dredge_ede_room " +
    "generic_bookshop generic_camp_tent_interior generic_clothing_store generic_coaching_inn generic_coaching_inn_room generic_counting_house_office generic_curing_shed generic_goldsmith_shop " +
    "generic_parlour generic_pawnshop generic_quiet_lodgings generic_supper_house generic_town_inn generic_town_inn_room generic_trade_shop generic_trade_shop_open " +
    "generic_village_gathering_hall generic_village_inn generic_village_inn_room generic_warehouse_undercroft generic_workshop_smithy " +
    "janna_hearth_alcove kestrel_watchtower_room langston_hall langston_true_sun_temple_rotunda langston_watch_room marlcross_windmill " +
    "middle_ward_bakehouse middle_ward_bathhouse oatcroft_blue_heron oxworth_yoke_and_horn palmcote_pressing_house palmcote_verner_cottage " +
    "pellam_cottage port_valen_weigh_house redvein_red_lantern rois_grove_shelter saint_althea_chapel shared_factors_hall talia_loft " +
    "timbermouth_watch_post tomlin_herbalist_workroom town_warehouse_loft vane_contract_office varren_armory_shed village_shrine whitefold_fleecefold " +
    "ysolde_workroom ");
  var OUTDOOR_SINGLES = wordSet(
    "black_sinks_captured_gatehouse_bivouac generic_watch_post_night langston_town_square_accusation prologue_camp_night smuggler_barque_deck thursby_wall ");
  function wordSet(text) { var set = {}; text.trim().split(/\s+/).forEach(function (k) { set[k] = true; }); return set; }
  function indoorPicture(key) { return have()[key] === "single" ? !OUTDOOR_SINGLES[key] : !!INDOOR_PAIRS[key]; }

  // a place name that should wear another key's picture: name -> key (a name that is already a picture key needs no line)
  var ALIAS = {
    longshade_forest: "forest",   // the Longshade Forest dungeon
    woodroad: "overworld_forest_road", // an overworld tile of wooded road
    the_river_road: "overworld_hilly_road", // temporary shared open-road view, until a flat-road backdrop exists
    the_high_grey_road: "overworld_hilly_road",
    the_northwest_road: "western_vale_road", // Langston's north-western road crosses the same open grassland (2026-11-02, the user: it was missing the Western Vale road's picture)
    // The rest of the Vale road web (2026-11-14, the user): same open grassland as Western Vale Road and The Northwest Road, so every other named road tile out there wears the one picture too.
    the_downs_road: "western_vale_road",
    the_west_downs_road: "western_vale_road",
    fold_crossing: "western_vale_road",
    verdant_way: "western_vale_road",
    mossy_road: "western_vale_road",
    maple_turn: "western_vale_road",
    // The open road tiles in Stenmark (2026-12-27): black slag, snow poles and the Ironcrags behind (Wallpaper/Stenmark_Road_Day.png, _Night.png). Iron Gap has its own picture; the Spear Road is a woodroad tile and wears the forest road.
    orecart_cross: "stenmark_road",
    the_charcoal_road: "stenmark_road",
    silver_fork: "stenmark_road",
    keep_road: "stenmark_road",
    old_harvest_road: "stenmark_road",
    the_underspine: "stenmark_road",
    drovers_way: "stenmark_road",
    the_pike_road: "stenmark_road",
    furnace_road: "stenmark_road",
    the_muster_road: "stenmark_road",
    // The north and south of the Weald wear the middle tile's picture (Wallpaper/Vermilion_Weald_Day.png, _Night.png; 2027-01-01).
    vermilion_weald_north: "vermilion_weald",
    vermilion_weald_south: "vermilion_weald",
    the_barred_road: "western_vale_road",   // the Vale side of Iron Gap
    the_whin_hills: "heather_moors",
    marlcross: "village_green",
    barleycross: "village_green",
    oxworth: "village_green",
    dunmow: "dunmow",
    loomgate: "dunmow",
    castle_hill: "dunmow_castle_hill",
    larkridge: "dunmow_larkridge",
    kilnshore: "dunmow_kilnshore",
    reedmere: "reedmere",               // Reedmere tile and district: its own street (Wallpaper/Reedmere_Day.png, _Night.png)
    esthorpe: "esthorpe",               // Esthorpe tile and district: its own green (Wallpaper/Esthorpe_Day.png, _Night.png)
    addercombe: "addercombe",           // Addercombe tile and district: its own fold (Wallpaper/Addercombe_Day.png, _Night.png)
    caldby: "caldby",                   // Caldby tile and district: its own crossroads (Wallpaper/Caldby_Day.png, _Night.png)
    dredge_lyra_loft: "generic_town_inn_room",     // Lyra's loft: a stand-in until it has its own picture (Dredge_Lyra_Loft); a picture named for the place beats an alias
    ashrun_holt: "ashrun_holt_clearing", // match the Ashrun Holt overworld tile to its entered clearing
    fallowmere: "fallowmere_pond_green", // Fallowmere overworld tile uses the village pond green view
    fallowmere_bean_strip: "generic_village_pasture",
    port_valen: "port_valen_river_gate", // the overworld node is the River Gate approach, not the quays
    carrowmark: "carrowmark_bailey",      // the Carrowmark map tile wears its castle-yard picture (2026-12-05: the tile was blank)
    dennholt: "dennholt_gate",            // the Dennholt map tile wears its castle-gate picture (2026-12-05: the tile was blank)
    black_sinks: "black_sinks_gilded_scales_toll_fort",
    silt_conduits: "sewer",       // the Silt-Gate channels
    compound: "carrion_compound", // the Carrion compound, where the story starts
    harbor: "city_harbour",
    port_valen_harbor: "city_harbour",
    port_valen_cargo_quay: "city_harbour",
    upper_wharves: "civic_heights",   // the Patrician Quarter: a stand-in (the stately civic square) until it has a picture of its own: Upper_Wharves_Day.png / _Night.png replaces it
    tavern: "generic_tavern_inn"
  };

  // scenes (the file under scenes/, as the engine reports it in stats.sceneName) that are a kind of place of their own
  var SCENE_PLACES = {
    "alderford/drowned_oar": "tavern",
    "overworld/valen_reach_alyndra": "generic_tavern_inn",
    "overworld/greybank_frying_pan": "greybank_cottage_outside",
    "timbermouth/split_pine_inn": "generic_town_inn",
    "Langston/pickled_hen": "generic_town_inn",
    "Langston/cord_and_kettle": "generic_trade_shop",
    "Langston/market": "town_market",
    "Langston/tomlin_cottage": "tomlin_cottage",
    "Langston/tomlin_shop": "tomlin_herbalist_workroom",
    "Langston/langston_hall": "langston_hall",
    "Langston/barolo/barolo": "barolo",
    "Langston/barolo/village_heads_hall": "barolo_village_heads_hall",
    "Langston/barolo/market": "barolo_market",
    "Langston/barolo/vineyard_roads": "barolo_vineyard_roads",
    "Langston/barolo/sour_casks": "barolo_durnell_yard",
    "Langston/barolo/false_mark": "barolo",
    "Langston/barolo/last_wagon_home": "barolo_vineyard_roads",
    "Langston/barolo/a_wedding_in_barolo": "barolo_vineyard_roads",
    "Langston/barolo/a_yard_of_our_own": "barolo_vineyard_roads",
    "Langston/barolo/the_winter_run": "barolo_durnell_yard",
    "Langston/barolo/durnell_yard": "barolo_durnell_yard",
    "Langston/broadmead/broadmead": "broadmead",
    "Langston/broadmead/crooked_halter": "the_crooked_halter",
    "Langston/broadmead/remount_yard": "remount_yard",
    "Langston/broadmead/village_heads_hall": "broadmead_villageheadhall",
    "Langston/broadmead/longfold_fair": "longfold_fair_sun_pillar",
    "Langston/broadmead/bolted_mare": "broadmead",
    "Langston/fallowmere/fallowmere": "fallowmere_pond_green",
    "Langston/fallowmere/grey_gander": "fallowmere_grey_gander",
    "Langston/fallowmere/village_heads_hall": "generic_village_gathering_hall",
    "Langston/fallowmere/market": "fallowmere_market",
    "Langston/fallowmere/bell_in_the_beans": "fallowmere_bean_strip",
    "hartwell/oxworth/oxworth": "village_green",
    "hartwell/palmcote/palmcote": "palmcote",
    "hartwell/palmcote/palmcote_gathering_hall": "generic_village_gathering_hall",
    "hartwell/palmcote/green_branch": "generic_village_inn",
    "hartwell/palmcote/palmcote_market": "palmcote_market",
    "hartwell/palmcote/short_weight": "palmcote",
    "hartwell/palmcote/lina_verner": "palmcote",
    "hartwell/millstow/millstow": "millstow",
    "hartwell/millstow/millstow_market": "millstow_market",
    "hartwell/millstow/turning_sail": "generic_village_inn",
    "hartwell/millstow/millstow_gathering_hall": "generic_village_gathering_hall",
    "hartwell/millstow/lake_landing": "millstow_lake_landing",
    "hartwell/millstow/tar_and_teeth": "millstow_southern_cove",
    "harwick/esthorpe/esthorpe": "esthorpe",
    "harwick/esthorpe/esthorpe_gathering_hall": "generic_village_gathering_hall",
    "harwick/esthorpe/bent_bow": "generic_village_inn",
    "harwick/esthorpe/esthorpe_market": "esthorpe_market",
    "harwick/esthorpe/archery_lodge": "esthorpe_archery_lodge",
    "harwick/esthorpe/six_miles_east": "esthorpe",
    "harwick/addercombe/addercombe": "addercombe",
    "harwick/addercombe/addercombe_market": "addercombe",
    "harwick/addercombe/levy_store": "generic_trade_shop",
    "harwick/addercombe/old_stirrup": "generic_village_inn",
    "harwick/addercombe/reeves_hall": "generic_village_gathering_hall",
    "harwick/addercombe/uncut_coat": "generic_trade_shop",
    "harwick/addercombe/double_watch": "generic_village_gathering_hall",
    "harwick/addercombe/thorne_hall": "thorne_hall",
    "dunmow/loomgate": "dunmow",
    "stenmark/black_pike/black_pike": "black_pike",
    "stenmark/black_pike/bread_cart": "stenmark_town_inn",
    "stenmark/black_pike/black_pike_market": "black_pike_market",
    "stenmark/black_pike/general_store": "stenmark_general_store",   // any general store in Stenmark can use this picture
    "stenmark/black_pike/healers_house": "stenmark_healers_house",   // Gudrun's kitchen
    "stenmark/wetherfell/wetherfell": "wetherfell",
    "stenmark/wetherfell/wetherfell_market": "wetherfell",   // the sheepfold is at the front of the hillside picture
    "stenmark/wetherfell/spare_bed_inn": "stenmark_village_inn",   // any village inn in Stenmark can use this picture
    "stenmark/wetherfell/overseers_hall": "stenmark_overseers_hall",   // every Overseer's Hall in Stenmark can use this picture
    "stenmark/wetherfell/anders_house": "stenmark_shepherds_cottage",
    "stenmark/hawkrigg/hawkrigg": "hawkrigg",   // the lane, and the top of the Beacon Tower
    "stenmark/hawkrigg/hawkrigg_market": "hawkrigg",   // the stone yard is at the front of the picture
    "stenmark/hawkrigg/false_alarm_inn": "stenmark_village_inn",
    "stenmark/hawkrigg/overseers_hall": "stenmark_overseers_hall",
    "stenmark/thursby/thursby": "thursby",   // the alleys and the Oath Stone
    "stenmark/thursby/thursby_market": "thursby",   // the old paving is at the front of the picture
    "stenmark/thursby/latecomer_inn": "stenmark_village_inn",
    "stenmark/thursby/overseers_hall": "stenmark_overseers_hall",
    "stenmark/keldrow/keldrow": "keldrow",   // the lane, with the warm pool in the middle
    "stenmark/keldrow/keldrow_market": "keldrow",
    "stenmark/keldrow/white_bear": "stenmark_village_inn",
    "stenmark/keldrow/salt_house": "stenmark_salt_house",
    "stenmark/keldrow/overseers_hall": "stenmark_overseers_hall",
    "stenmark/stainbeck/stainbeck": "stainbeck",   // the street, with the brown stream down the middle
    "stenmark/stainbeck/stainbeck_market": "stainbeck",
    "stenmark/stainbeck/red_boot": "stenmark_village_inn",
    "stenmark/stainbeck/overseers_hall": "stenmark_overseers_hall",
    "stenmark/black_pike/muster_hall": "stenmark_muster_hall",   // every Muster Hall in Stenmark can use this picture
    "dunmow/rope_and_crock": "generic_trade_shop_open", // Stay at Hilda's counter when conversation hides the Trade button.
    "dunmow/loomgate_drapery": "generic_clothing_store",
    "dunmow/sabras_still_room": "tomlin_herbalist_workroom",
    "dunmow/vale_gate_smithy": "generic_workshop_smithy",
    "dunmow/three_chestnuts": "generic_town_inn",
    "dunmow/corner_oven_bakehouse": "middle_ward_bakehouse",
    "dunmow/loom_square_market": "town_market",
    "dunmow/castle_hill": "dunmow_castle_hill",
    "dunmow/dunmow_castle": "dunmow_castle_gate",
    "dunmow/dunmow_hall": "langston_hall",
    "dunmow/minster_and_cloister": "civic_cathedral_nave",
    "dunmow/telford_books": "generic_bookshop",
    "dunmow/gilded_scales_exchange": "shared_factors_hall",
    "dunmow/larkridge": "dunmow_larkridge",
    "dunmow/hargrave_goldsmiths": "generic_goldsmith_shop",
    "dunmow/plum_and_boar": "generic_supper_house",
    "dunmow/fire_on_kilnshore": "dunmow_kilnshore_fire",
    "dunmow/a_man_of_his_word": "generic_supper_house",
    "dunmow/kilnshore": "dunmow_kilnshore",
    "dunmow/bent_penny_pawn": "generic_pawnshop",
    "dunmow/cherry_tree_house": "dredge_corve_parlor",
    "dunmow/oatcroft/oatcroft": "oatcroft",
    "dunmow/reedmere/reedmere": "reedmere",
    "dunmow/reedmere/clay_landing": "reedmere_landing",
    "dunmow/reedmere/dry_step": "generic_village_inn",
    "dunmow/reedmere/flax_hall": "reedmere_flax_hall",
    "dunmow/reedmere/reedmere_market": "reedmere",   // the market is around the pump, which is what the picture shows
    "dunmow/oatcroft/oatcroft_market": "oatcroft",   // the market is on the green
    "dunmow/oatcroft/lakefront": "oatcroft_lakefront",
    "dunmow/oatcroft/blue_heron": "oatcroft_blue_heron",
    "dunmow/oatcroft/the_empty_chair": "oatcroft_blue_heron",
    "dunmow/oatcroft/upturned_skiff": "generic_village_inn",
    "dunmow/oatcroft/oatcroft_hall": "generic_village_gathering_hall",
    "harwick/caldby/caldby": "caldby",
    "harwick/caldby/caldby_gathering_hall": "generic_village_gathering_hall",
    "harwick/caldby/caldby_market": "caldby_market",
    "harwick/caldby/hold_the_fold": "caldby_west_fold",
    "harwick/caldby/bellwether": "generic_village_inn",
    "hartwell/hartwell/one_door_too_many": "hartwell",
    "hartwell/hartwell/room_fours_baggage": "generic_town_inn",
    "hartwell/hartwell/hartwell": "hartwell",
    "harwick/harwick/harwick": "harwick",
    "harwick/harwick/grey_ram": "generic_coaching_inn",
    "harwick/harwick/harwick_hall": "harwick_hall",   // its own plain, worn hall picture (Harwick_Hall.png, 2026-12-18)
    "harwick/harwick/harwick_market": "harwick_market",   // its own day/night pair (Harwick_Market_Day/_Night.png, 2026-12-18)
    "harwick/harwick/general_store": "generic_trade_shop",   // Joan Prowse's shop
    "harwick/harwick/forge": "generic_workshop_smithy",   // Ivo Thwaite's forge
    "harwick/harwick/harwick_arena": "harwick_arena",   // the old arena's own day/night pair (Harwick_Arena_Day/_Night.png, 2026-12-18); its bouts use it too
    "harwick/harwick/harwick_castle": "hartwell_keep",   // Harwick Castle's gate: Hartwell Keep's gate picture until its own art is made (plan 3.6)
    "hartwell/hartwell/hartwell_market": "town_market",
    "hartwell/hartwell/golden_press": "generic_town_inn",
    "hartwell/hartwell/hartwell_hall": "langston_hall",
    "hartwell/hartwell/hartwell_trades_row": "generic_town_street",
    "hartwell/hartwell/hartwell_terrace": "stonehouse_lane",
    "hartwell/hartwell/hartwell_keep": "hartwell_keep",
    "hartwell/oxworth/oxworth_market": "oxworth_market",
    "hartwell/oxworth/yoke_and_horn": "oxworth_yoke_and_horn",
    "hartwell/oxworth/village_heads_hall": "generic_village_gathering_hall",
    "hartwell/oxworth/salting_yard": "oxworth_salting_yard",
    "hartwell/oxworth/horn_and_hide": "oxworth_yoke_and_horn",
    "hartwell/oxworth/vera_marsh": "generic_village_inn_room",
    // Only a fallback: the dg_in_run RULES entry above (each dungeon's own rooms) matches first and wins
    // whenever a run is actually under way. This is what shows during the walk-in/out line, before dg_run_begin
    // has set dg_in_run (every entry calls dg_time -- a time advance, which can itself trigger the hub-condition
    // refresh -- before dg_run_begin right after it) and after dg_run_end clears it, instead of the district
    // fallback (longshade/longshade_forest, port_valen_silt_conduits: same *goto_scene-only shape, same gap).
    "longshade/longshade_forest": "longshade_forest",
    "forts/fellgate": "fellgate",          // Fellgate's yard wears the fort picture until a yard picture exists
    "forts/dennholt/dennholt": "dennholt_village", // the cobbled bend below the castle ramp, the well and the Pick and Bridle
    "forts/dennholt/dennholt_market": "dennholt_market", // the trestles on the white-dusted bend
    "forts/dennholt/pick_and_bridle": "generic_village_inn",
    "forts/dennholt/dennholt_gate": "dennholt_gate", // the gatehouse apron at the top of the ramp
    "ruins/ashstone_barrow": "ashstone_barrow",   // the barrow's stair and doorway, the same picture as its map tile
    "forts/stonewatch": "stonewatch",      // Stonewatch's yard wears the tile picture until a yard picture exists
    "forts/carrowmark_watch": "carrowmark_bailey",   // Double Watch's three nights; the pages set scenery_subplace
    "forts/carrowmark": "carrowmark_bailey", // the outer bailey, looking to the far gate
    "forts/drossgate": "drossgate",        // the four Stenmark yards wear the same picture as their map tiles
    "forts/wolfscar": "wolfscar",
    "forts/harrock": "harrock",
    "forts/fenward": "fenward",
    "forts/black_sinks": "black_sinks_gilded_scales_toll_fort", // the toll yard wears the tile picture until a yard picture exists
    "longshade/longshade_dryad": "longshade_fluralainns_grove_regrowth",
    "port_valen/port_valen_silt_conduits": "silt_conduits",
    "port_valen/MiddlewardQuest/the_dry_vault": "middle_ward",
    "port_valen/stolen_raven": "the_splitjaw_ravines",
    "alderford/wagon_lot": "river_carters_lot",
    "timbermouth/wagon_lot": "timber_wagon_lot",
    "port_valen/radiant/caravan_lot": "vale_gate_wagon_lot",
    "alderford/redvein/red_lantern": "redvein_red_lantern",
    "alderford/whitefold/white_ram": "generic_village_inn",
    "Langston/barolo/red_stave": "barolo_red_stave",
    "port_valen/brinewick/reedhouse": "generic_village_inn",
    "port_valen/marlcross/wayfarers_rest": "generic_village_inn",
    "alderford/whitefold/fleecefold": "whitefold_fleecefold",
    "timbermouth/ashrun_holt/longhouse": "ashrun_holt_longhouse",
    "timbermouth/ashrun_holt/ashrun_holt": "ashrun_holt_clearing",
    "timbermouth/ashrun_holt/hide_yard": "ashrun_holt_hide_yard",
    "timbermouth/ashrun_holt/work_yards": "ashrun_holt_work_yards",
    "timbermouth/ashrun_holt/burnt_smithy": "ashrun_holt_burnt_smithy",
    "timbermouth/ashrun_holt/ashrun_house": "generic_village_inn",
    "port_valen/brinewick/tide_house": "brinewick_tide_house",
    "alderford/factors_hall": "shared_factors_hall",
    "timbermouth/factors_hall": "shared_factors_hall",
    "timbermouth/lovely_letter": "timbermouth",
    "timbermouth/sound_ash": "generic_town_inn",
    "timbermouth/marlows_amulet": "generic_trade_shop_open",   // Marlow's General Store, as its counter page shows
    "alderford/redvein/gather_house": "generic_village_gathering_hall",
    "port_valen/marlcross/cross_hall": "generic_village_gathering_hall",
    "port_valen/marlcross/no_early_bird": "marlcross",
    "timbermouth/barleycross/barleycross": "village_green",
    "timbermouth/barleycross/green": "generic_village_gathering_hall",
    "timbermouth/barleycross/lane": "village_green",
    "timbermouth/barleycross/pasture": "generic_village_pasture",
    "timbermouth/barleycross/pellam_farm": "pellam_farm",
    "timbermouth/barleycross/pellam_farm_deal": "pellam_farm",
    "timbermouth/barleycross/pellam_boundary_stone": "pellam_farm",
    "timbermouth/barleycross/show_of_hands": "generic_village_gathering_hall",
    "timbermouth/barleycross/any_questions": "generic_village_gathering_hall",
    "timbermouth/barleycross/pellam_hedge": "pellam_farm",
    "timbermouth/barleycross/pellam_taxman": "pellam_farm",
    "timbermouth/barleycross/pellam_clearing": "pellam_farm",
    "timbermouth/barleycross/pellam_linnet": "pellam_farm",
    "timbermouth/barleycross/pellam_winter": "pellam_farm",
    "timbermouth/barleycross/pellam_ewe": "pellam_farm",
    "timbermouth/barleycross/harvest_home": "village_green",
    "alderford/timber_smithy": "generic_workshop_smithy",
    "alderford/shuttle_and_bolt": "generic_clothing_store",
    "timbermouth/market": "town_market",
    "alderford/lower_wharf_market": "town_market",
    "alderford/rennick": "tavern",
    "alderford/talia_loft": "talia_loft",
    "alderford/janna_alcove": "janna_hearth_alcove",
    "overworld/river_transport": "grey_river_barge",
    "prologue/battle_black_sinks": "black_sinks_causeway_before"
  };

  // These files are rule libraries entered with *gosub_scene, rather than places the player can enter.
  // ChoiceScript temporarily writes their filename to stats.sceneName while they run.  If the scenery
  // refresh happens in that small window, resolving them as locations falls through to the remembered
  // district and briefly paints an exterior over the actual room.  They inherit the nearest real caller
  // from ChoiceScript's own return stack instead.
  var CONTEXT_CHILD_SCENES = {
    calendar: 1, economy: 1, character_buffs: 1, character_progression: 1, character_stats: 1,
    combat: 1, combat_ai: 1, combat_abilities: 1, combat_arrows: 1, combat_dice: 1, combat_movement: 1, combat_prose: 1, combat_spells: 1,
    combat_types: 1, dice_engine: 1, equipment: 1, crafting: 1, names: 1, weapon_mastery: 1,
    "work/smithing": 1,
    // dungeon.txt is a shared step/time/dark-check library every dungeon file *gosub_scenes into (dg_run_begin
    // on entry, dg_step/dg_time/dg_dark_check while walking); no RULES entry ever keys off sceneName === "dungeon"
    // itself -- real in-run art comes from dg_in_run/dg_table/scenery_subplace, set by the caller before the
    // gosub either way -- so masking it back to the real dungeon file it was called from (never the player
    // standing in "dungeon" itself) only closes the entry-setup gap (dg_run_begin sets dg_in_run partway through
    // its OWN body, so the moment it's entered dg_in_run briefly still reads false) without changing anything
    // a real run already shows.
    dungeon: 1,
    // settlement_events (the se_roll router) and every incident under settlement_events/ are rolled from inside
    // ordinary settlement movement -- they have no place of their own and keep showing wherever the player was
    // already standing when the event fired (matched by prefix in isContextChild below so new events work automatically).
    settlement_events: 1
  };

  function isContextChild(name) {
    var n = String(name || "");
    return !!(CONTEXT_CHILD_SCENES[n] || /^settlement_events(?:\/|$)/.test(n));
  }

  function slug(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""); }

  function storyContext(s, subscenes) {
    // A helper can itself briefly *gosub_scene into an ORDINARY story scene purely for bookkeeping -- e.g.
    // character_progression.txt's refresh_quests_finished tallies the quest pool by calling each quest file's
    // own count_finished_<place> label in turn (prologue/alderford, port_valen/port_valen, longshade_forest...).
    // That real scene's name is correctly NOT in CONTEXT_CHILD_SCENES (the player does visit it for real), so
    // checking only the current sceneName misses this: the fix also looks at who called it. The immediate
    // caller (the end of the stack) being a known helper is proof this "visit" is the helper's own detour, not
    // the player standing there, so the walk below still applies and finds the real place beneath it all.
    var topCaller = subscenes.length ? String(subscenes[subscenes.length - 1].name || "") : "";
    if (!isContextChild(s.sceneName) && !isContextChild(topCaller)) return s;
    for (var i = subscenes.length - 1; i >= 0; i--) {
      var caller = String(subscenes[i].name || "");
      if (caller && !isContextChild(caller)) {
        var inherited = Object.create(s);
        inherited.sceneName = caller;
        return inherited;
      }
    }
    return s;
  }

  function isStatsOverlay(s, subscenes) {
    if (String(s.sceneName || "") === "choicescript_stats") return true;
    for (var i = 0; i < subscenes.length; i++) {
      if (String(subscenes[i].name || "") === "choicescript_stats") return true;
    }
    return false;
  }

  // the rules, tried in order; each gets the stats and returns the name of where the player is, or nothing
  function tile(s) { var O = window.Overworld; return (s.ow_on || ((s.sceneName === "port_valen/radiant/hall_road" || s.sceneName === "port_valen/radiant/hall_writ" || s.sceneName === "port_valen/radiant/hall_stray" || s.sceneName === "forts/bounty_hunt") && s.current_district === "overworld")) && O && O.nodes ? O.nodes[s.ow_pos] : null; }
  // Settlements whose overworld stable uses a non-default backdrop (not <tile_name>_stable and not generic_town_stable / village_stable_yard).
  var STABLE_PLACES = {
    bp: "stenmark_stable_yard",    // Black Pike
    fo: "forrest_village_stable"   // Ashrun Holt's forest-clearing stable rails
  };
  function overworldStable(s) {
    var n = tile(s);
    if (!n) return undefined;
    if (n.stableScenery) return n.stableScenery;
    var bespoke = slug(n.name) + "_stable";
    if ((window.SCENERY_ART || {})[bespoke]) return bespoke;
    if (STABLE_PLACES[s.ow_pos]) return STABLE_PLACES[s.ow_pos];
    if (n.kind === "city" || n.kind === "town") return "generic_town_stable";
    if (n.kind === "village") return n.territory === "karr" ? "stenmark_village_stable" : "village_stable_yard";   // every village in Stenmark shares one stable
    return undefined;
  }
  function escortTile(s) { var O = window.Overworld; return s.sceneName === "port_valen/radiant/hall_escort" && (s.rj_escort_road || s.rj_escort_stage === "done") && O && O.nodes ? O.nodes[s.es_leg_to] : null; }
  var ESCORT_YARD_PLACES = { pv: "city_wagon_yard", tm: "timber_wagon_lot", af: "river_carters_lot", lg: "vale_gate_wagon_lot", ht: "vale_gate_wagon_lot" };
  var BOARD_PLACES = {
    pv: "civic_hiring_hall", tm: "shared_factors_hall", af: "shared_factors_hall",
    lg: "langston_hall", ht: "langston_hall", hk: "harwick_hall", dm: "langston_hall", nv: "barolo_village_heads_hall", bm: "broadmead_villageheadhall",
    fm: "generic_village_gathering_hall", rn2: "generic_village_gathering_hall", pc: "generic_village_gathering_hall",
    ml: "generic_village_gathering_hall", es: "generic_village_gathering_hall", ad: "generic_village_gathering_hall", cb: "generic_village_gathering_hall",
    oc: "generic_village_gathering_hall", rm: "reedmere_flax_hall",
    bw: "brinewick_tide_house", mc: "generic_village_gathering_hall", rv: "generic_village_gathering_hall",
    wf: "whitefold_fleecefold", fv: "generic_village_gathering_hall", fo: "ashrun_holt_longhouse"
  };
  // Stenmark's boards hang inside the hall, by the door: every town has a Muster Hall and every village an Overseer's Hall.
  function boardPlace(id) {
    var n = window.Overworld && window.Overworld.nodes ? window.Overworld.nodes[id] : null;
    if (n && n.territory === "karr") return n.kind === "village" ? "stenmark_overseers_hall" : "stenmark_muster_hall";
    return BOARD_PLACES[id];
  }
  // Every bty_origin wired in forts/bounty_board.txt bb_back must be listed here (enforced by tools/check_scenery.js) so a new board can never silently inherit another fort's backdrop.
  var BOUNTY_BOARD_PLACES = {
    fg: "fellgate",
    sw: "stonewatch",
    fn: "carrowmark_bailey",
    dt: "drossgate",
    ws: "wolfscar",
    hr: "harrock",
    fe: "fenward",
    fw: "dennholt_gate",
    bs: "black_sinks_gilded_scales_toll_fort",
    pv: "civic_port_watch",
    ht: "hartwell_keep",
    hk: "hartwell_keep",   // Harwick Castle's board (its gate uses Hartwell Keep's picture for now)
    dm: "dunmow_castle_gate"
  };
  // The trade panel's shop_open names an OPEN MARKET (a lane, a green, a trading ground: web/mygame/market-data.generated.js, commodities) outdoors, not a shop counter, and the stat stays set
  // when the player walks on, so it must never choose the shop interior picture or the "shop" place.
  function counterShop(s) { var D = window.MARKET_DEFS; return !!(s.shop_open && !(D && D[s.shop_open] && D[s.shop_open].commodities)); }
  var BLACK_OATH_PLACES = {
    black_oath_blind_arch: "black_oath_blind_arch",
    smuggler_barque_deck: "smuggler_barque_deck",
    grey_river_barge: "grey_river_barge",
    black_oath_gangway_loft: "black_oath_gangway_loft",
    black_oath_upstairs_room: "black_oath_upstairs_room",
    dredge_boat_sheds: "dredge_boat_sheds",
    dredge_flooded_lower_steps: "dredge_flooded_lower_steps",
    dredge_lamp_stair: "dredge_lamp_stair",
    dredge_upper_gangways: "dredge_upper_gangways",
    generic_domestic_cellar: "generic_domestic_cellar"
  };
  // The Ashstone Barrow's rooms with a picture of their own (2026-12-06). A room not listed falls through to the barrow's stair and doorway pair (SCENE_PLACES).
  var ASHSTONE_ROOMS = {
    asb_r1: "ashstone_barrow_coffin_hall",
    asb_j1: "ashstone_barrow_hallway",
    asb_j5: "ashstone_barrow_hallway",
    asb_j6: "ashstone_barrow_hallway",
    asb_j7: "ashstone_barrow_stair_down",
    asb_j9: "ashstone_barrow_webbed_passage",
    asb_j12: "ashstone_barrow_hallway",
    asb_r4: "ashstone_barrow_webbed_hall",
    asb_r2: "ashstone_barrow_hall_of_guardians",
    asb_r5: "ashstone_barrow_forgotten_shrine",
    asb_r3: "ashstone_barrow_factors_office",
    asb_r6: "ashstone_barrow_gilded_reliquary",
    asb_j16: "ashstone_barrow_crypt_passage",
    asb_j18: "ashstone_barrow_crypt_hall",
    asb_j20: "ashstone_barrow_crypt_passage",
    asb_j23: "ashstone_barrow_crypt_hall",
    asb_r7: "ashstone_barrow_weeping_cavern",
    asb_j25: "ashstone_barrow_mossy_tunnel",
    asb_r8: "ashstone_barrow_emerald_artery",
    asb_j27: "ashstone_barrow_root_tunnel",
    asb_j34: "ashstone_barrow_root_tunnel",
    asb_r9: "ashstone_barrow_glacier_spine",
    asb_j2: "ashstone_barrow_waterfall_lip",
    asb_x2: "ashstone_barrow_hidden_cave_mouth",
    asb_r10: "ashstone_barrow_twin_crypt",
    asb_x3: "ashstone_barrow_twin_crypt"
  };
  // The Deep Ashstone Barrow's rooms with a picture of their own (2026-12-14). A room with none yet shows the barrow's plain hallway.
  var DEEP_ASHSTONE_ROOMS = {
    dab_x1: "ashstone_barrow_hallway",
    dab_r1: "deep_ashstone_barrow_round_chamber",
    dab_j1: "ashstone_barrow_hallway",   // the same picture and sound as the barrow's Hallway 1 (the designer, 2026-12-14)
    dab_j2: "ashstone_barrow_hallway",
    dab_r2: "deep_ashstone_barrow_hall_of_scales",
    dab_r7: "deep_ashstone_barrow_gallery",
    dab_r3: "deep_ashstone_barrow_carved_hall",
    dab_j3: "ashstone_barrow_stair_down",   // the same stair picture as the barrow's Hallway 7
    dab_r4: "deep_ashstone_barrow_overgrown_cavern",
    dab_j4: "deep_ashstone_barrow_waterfall_cave",
    dab_r5: "deep_ashstone_barrow_standing_stones",
    dab_j5: "deep_ashstone_barrow_hallway_5",
    dab_j6: "deep_ashstone_barrow_lever_hall",
    dab_j7: "deep_ashstone_barrow_ledge_cavern",
    dab_r6: "deep_ashstone_barrow_horned_shrine",
    dab_x2: "deep_ashstone_barrow_back_door"   // a day and night pair: the way out shows the marsh sky
  };
  // A room's picture once something in it has changed (the designer's alternates, 2026-12-15): the coffin lids broken once their skeletons are out, the bridge
  // down, the Gallery's chest open, the Standing Stones cleared (gem taken, chest open, stones gone dark), Hallway 6's slab raised and the Horned Shrine's chest open (2026-12-15). A state the art doesn't cover keeps the first picture.
  function deepAshstoneKey(s) {
    var on = function (v) { return v === true || v === "true"; };
    var pos = s.dg_pos, base = DEEP_ASHSTONE_ROOMS[pos];
    if (pos === "dab_r2" && s.dab_r2_guards !== "here") return on(s.dab_bridge_down) ? base + "_broken_lids_bridge_down" : base + "_broken_lids";
    if (pos === "dab_r4" && s.dab_r4_guards !== "here") return base + "_broken_lids";
    if (pos === "dab_r7" && on(s.dab_bridge_down) && on(s.dab_r7_chest)) return base + "_bridge_down_chest_open";
    if (pos === "dab_r5" && on(s.dab_r5_gem) && on(s.dab_r5_chest) && on(s.dab_r5_stones)) return base + "_cleared";
    if (pos === "dab_j6" && on(s.dab_slab_up)) return base + "_slab_up";
    if (pos === "dab_r6" && on(s.dab_r6_chest)) return base + "_chest_open";
    return base;
  }
  var RULES = [
    function (s) {
      if (s.sceneName === "dunmow/fire_on_kilnshore") return s.scenery_subplace || "dunmow_kilnshore_fire";
      if (s.sceneName !== "dunmow/kilnshore" || !(Number(s.dm_kf_incident_day) > 0)) return;
      var days = Number(s.campaign_day) - Number(s.dm_kf_incident_day);
      if (days >= (s.dm_kf_state === "declined" ? 1 : 0) && days < 7) return "dunmow_kilnshore_aftermath";
    },
    function (s) { return s.sceneName === "combat" && s.scenery_combat_place ? s.scenery_combat_place : undefined; }, // a temporary combat scene keeps the location it was entered from
    function (s) { return s.sceneName === "longshade/longshade_dryad" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Flùràlainn's secluded bower subplace when staying the night
    function (s) { var k = s.dg_in_run && s.dg_table === "ashstone_barrow" ? s.scenery_subplace : undefined; return k && (window.SCENERY_ART || {})[k] ? k : undefined; }, // a passing view inside a barrow room (the dive into the pool at the hidden cave mouth: ashstone_barrow_underwater_pool); without its art the room's own picture stays
    function (s) { var k = s.dg_in_run && s.dg_table === "ashstone_barrow" ? ASHSTONE_ROOMS[s.dg_pos] : undefined; return k && (window.SCENERY_ART || {})[k] ? k : undefined; }, // the Ashstone Barrow's own rooms (Coffin Hall, Hallways 1, 5, 6, 7, 9 and 12, the Webbed Hall, the Hall of Guardians, the Forgotten Shrine, the Factor's Office, the Gilded Reliquary, the crypts in Hallways 16, 18, 20 and 23, the Weeping Cavern, Hallway 25, the Emerald Artery)
    function (s) { if (!s.dg_in_run || s.dg_table !== "deep_ashstone_barrow") return undefined; var art = window.SCENERY_ART || {}, k = deepAshstoneKey(s); if (k && !art[k]) k = DEEP_ASHSTONE_ROOMS[s.dg_pos]; return k && art[k] ? k : "ashstone_barrow_hallway"; }, // the Deep Ashstone Barrow
    function (s) { return s.dg_in_run && s.dg_table === "longshade_forest" && s.dg_pos === "lsf_r12" && (window.SCENERY_ART || {}).longshade_trampled_clearing ? "longshade_trampled_clearing" : undefined; }, // Room 12, the Trampled Clearing where Aldis lies (the forest pair until Longshade_Trampled_Clearing_Day/_Night are in /Wallpaper)
    function (s) { return s.dg_in_run && s.dg_table === "longshade_forest" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Longshade's landmark rooms and the Burning Grove's state variants; ordinary trails fall through to the forest pair
    function (s) { return s.sceneName === "Langston/wolves_of_langston_chapter_1" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Chapter 1 moves between the forest road, Langston streets, the Pickled Hen funeral and the mayor's office
    function (s) { return s.sceneName === "Langston/wolves_of_langston_chapter_2" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Chapter 2 moves from Langston's streets to Tomlin's cottage and workroom
    function (s) { return (s.sceneName === "Langston/barolo/sour_casks" || s.sceneName === "Langston/barolo/durnell_yard") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Sour Casks leads and the closed yard gate keep their own locations
    function (s) { return s.sceneName === "Langston/barolo/false_mark" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // The False Mark: market, yard, hall, Red Stave, the Langston road, the old wine barn and its cellar
    function (s) { return s.sceneName === "Langston/barolo/last_wagon_home" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // The Last Wagon Home: the turnoff, the quarry track, the chalk arch, Durnell Yard and the family kitchen
    function (s) { return s.sceneName === "Langston/barolo/a_wedding_in_barolo" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Belward House and the Vineyard Roads
    function (s) { return s.sceneName === "Langston/barolo/a_yard_of_our_own" && s.scenery_subplace ? s.scenery_subplace : undefined; },
    function (s) { return s.sceneName === "Langston/barolo/the_winter_run" && s.scenery_subplace ? s.scenery_subplace : undefined; },
    function (s) { return s.sceneName === "Langston/fallowmere/bell_in_the_beans" && s.scenery_subplace ? (s.scenery_subplace === "village_inn_hall" ? "fallowmere_grey_gander" : s.scenery_subplace) : undefined; }, // The Bell in the Beans visits the hall, inn and western strip
    function (s) { return s.sceneName === "harwick/caldby/hold_the_fold" && s.scenery_subplace ? s.scenery_subplace : undefined; },
    function (s) { return s.sceneName === "timbermouth/sound_ash" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Sound Ash: the Split Pine, the yard, the workshops lane, Roan's shop and the hill road
    function (s) { return s.sceneName === "harwick/addercombe/uncut_coat" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // The Uncut Coat: levy store, Stirrup, lane, Reeve's Hall and the split pine camp
    function (s) { return (s.sceneName === "harwick/addercombe/double_watch" || s.sceneName === "forts/carrowmark_watch") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Double Watch: the Reeve's Hall, the lane, Thorne Hall, the road, Carrowmark, the low post and Harwick Castle
    function (s) { return s.sceneName === "harwick/addercombe/thorne_hall" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Thorne Hall: the hall, the yard and the player's room
    function (s) { return s.sceneName === "harwick/esthorpe/six_miles_east" && s.scenery_subplace ? (s.scenery_subplace === "village_inn_hall" ? "generic_village_inn" : s.scenery_subplace) : undefined; }, // Six Miles East visits the shearing barn, chalk plains, archery lodge, hall and inn
    function (s) { return (s.sceneName === "Langston/wolves_of_langston_chapter_6" || s.sceneName === "Langston/wolves_of_langston_epilogue") && s.scenery_subplace ? (s.scenery_subplace === "pickled_hen_hall" ? "generic_town_inn" : s.scenery_subplace) : undefined; }, // Chapter 6 moves between the Hen's table, the mayor's office, the town square, the temple's crimson courtyard and rotunda, the undercroft and the werewolf's lair
    function (s) { return (s.sceneName === "Langston/wolves_of_langston_chapter_5" || s.sceneName === "Langston/true_sun_temple") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Chapter 5 moves between the temple's exterior, rotunda, library, quarters, kitchen, cemetery and mausoleum
    function (s) { return (s.sceneName === "Langston/wolves_of_langston_chapter_4" || s.sceneName === "Langston/westwood") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Chapter 4 moves between the mayor's office, the western woods, the nymph's clearing, the bandit camp and the mayor's house
    function (s) { return (s.sceneName === "Langston/wolves_of_langston_chapter_3" || s.sceneName === "Langston/roi_grove") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Chapter 3 moves from the forest track to the clearing, Roi's grove and the home under his rock
    function (s) { return s.sceneName === "overworld/valen_reach_alyndra" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Alyndra's quest moves between the village inn/gathering hall, hilly road and gorge
    function (s) { return s.sceneName === "overworld/greybank_frying_pan" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Greybank cottage encounter moves between outside yard and interior
    function (s) { return s.sceneName === "prologue/battle_black_sinks" && s.scenery_subplace === "black_sinks_causeway_before" ? "black_sinks_causeway_before" : undefined; }, // the ruined causeway during the prologue assault
    function (s) { return s.sceneName === "prologue/battle_black_sinks" && s.scenery_subplace === "black_sinks_bivouac" ? "black_sinks_captured_gatehouse_bivouac" : undefined; }, // the company holds the captured gatehouse overnight
    function (s) { return s.sceneName === "alderford/whitefold/the_weight_of_the_road" && s.weight_road_quest_stage !== "reckoning" && s.weight_road_quest_stage !== "resolved" && s.weight_road_quest_stage !== "failed" ? "whitefold_cut_road_collapse" : undefined; }, // the Cut Road emergency, investigation, wall reading and repair; the Fleecefold reckoning keeps the village backdrop until it has its own art
    function (s) { return s.scenery_subplace === "vane_contract_office" ? "vane_contract_office" : undefined; }, // Captain Vane's compact contract and dispatch office
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_armory_shed" ? "varren_armory_shed" : undefined; }, // Varren's armory and its offer/report pages (port_valen/port_valen's own visits are covered by its passthrough rule below)
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "middle_ward_tavern" ? "generic_town_inn" : undefined; }, // Oswin's questions at the Wagoner's Rest should keep the inn backdrop
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "middle_ward_bathhouse" ? "middle_ward_bathhouse" : undefined; }, // the hot-room gossip's slasher rumor (slasher_rumor_baths) should keep the baths backdrop
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "generic_tavern_inn" ? "generic_tavern_inn" : undefined; }, // the Cleaved Keel's rumor ladder (slasher_rumor_keel) should keep the tavern backdrop
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "patrician_inner_gate" ? "patrician_inner_gate" : undefined; }, // showing Trent's warrant at the gate (slasher_gate_warrant)
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "patrician_avenue" ? "patrician_avenue" : undefined; }, // the approach to Avir Manor (slasher_manor, slasher_manor_menu, slasher_manor_leave)
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "civic_saint_althea_chapel" ? "civic_saint_althea_chapel" : undefined; }, // Kenny's cot in the chapel (slasher_kenny, slasher_kenny_closed)
    function (s) { if (s.sceneName !== "port_valen/varren_quests/varren_errand" || s.scenery_subplace !== "on_the_road") return undefined; if ((s.pv_re_origin === "upper_wharves") || (s.pv_re_dest === "upper_wharves")) return "patrician_avenue"; if ((s.pv_re_origin === "harbor") || (s.pv_re_dest === "harbor")) return "city_harbour"; return "generic_city_street"; }, // Ulrich's courier (slasher_courier) catches the player mid-walk between districts; reuses whichever generic street picture that leg would already show
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_watch_office" ? "generic_watch_captain_office" : undefined; }, // Trent's back office at the militia post (slasher_post*, slasher_post_return/notyet, slasher_confront, slasher_crack) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_watch_post_night" ? "generic_watch_post_night" : undefined; }, // the barred street door at night (slasher_post_closed) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_fire_ablaze" ? "generic_building_ablaze" : undefined; }, // the post catching fire as Trent flees (slasher_chase_1*) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_chase_market_lane" ? "generic_market_lane_chaos" : undefined; }, // Lantern Lane mid-chase (slasher_chase_2*) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_drainage_cut" ? "generic_drainage_cut" : undefined; }, // the sluice gate at the canal edge (slasher_chase_3*, slasher_fight, slasher_won, slasher_watch) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_manor_grounds" ? "generic_manor_grounds" : undefined; }, // Avir Manor's walled garden and kitchen yard (slasher_manor_wall/_cellar/_door/_balcony/_caught, slasher_reward) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_manor_study" ? "generic_manor_study" : undefined; }, // Avir Manor's study (slasher_manor_study, slasher_reward_study) -- new art needed
    function (s) { return s.sceneName === "port_valen/varren_quests/varren_errand" && s.scenery_subplace === "varren_fireside_parlor" ? "generic_fireside_parlor" : undefined; }, // Ulrich's fireside parlor (slasher_ulrich*, slasher_reward_parlor) -- new art needed
    // Number(...): rj_perf_venue is set by a plain *set (a ChoiceScript number), but ChoiceScript's own *if coerces
    // string/number mismatches silently, while JS === does not -- a save/restore round trip (or the dossier's stat
    // screen) can hand it back as the STRING "1", which a bare === 1 here would never match, falling through to the
    // district picture with no error anywhere. Every other numeric check in this file already guards this way
    // (Number(s.es_next_leg) === 0 above); these five just hadn't been written that way yet (found 2026-11-07).
    function (s) {
      if (s.sceneName !== "port_valen/radiant/hall_perform" || Number(s.rj_perf_venue) !== 1) return undefined;
      if (s.rj_perf_origin === "af") return "generic_tavern_inn";
      if (s.rj_perf_origin === "nv") return "barolo_red_stave";
      if (s.rj_perf_origin === "bm") return "the_crooked_halter";
      if (s.rj_perf_gov === "karr") return s.rj_perf_where === "village" ? "stenmark_village_inn" : "stenmark_town_inn";   // any inn in Stenmark
      if (s.rj_perf_where === "village") return "generic_village_inn";
      return "generic_town_inn";
    }, // Inn common room (Wagoner's Rest, regional town inns, wealthy village inns)
    function (s) { return s.sceneName === "port_valen/radiant/hall_perform" && Number(s.rj_perf_venue) === 2 ? "generic_tavern_inn" : undefined; }, // Cleaved Keel taproom
    function (s) { return s.sceneName === "port_valen/radiant/hall_perform" && Number(s.rj_perf_venue) === 3 ? "port_valen_private_supper" : undefined; }, // Middle Ward private supper
    function (s) { return s.sceneName === "port_valen/radiant/hall_perform" && Number(s.rj_perf_venue) === 4 ? "port_valen_wedding_hall" : undefined; }, // hired wedding hall
    function (s) { return s.sceneName === "port_valen/radiant/hall_perform" && Number(s.rj_perf_venue) === 5 ? "port_valen_patrician_gala_salon" : undefined; }, // Patrician Quarter gala salon
    function (s) { if (s.sceneName !== "port_valen/radiant/radiant_hub") return undefined; if (s.rh_from === "avenue") return "patrician_avenue"; if (s.rh_from === "harbor") return "city_harbour"; return "generic_city_street"; }, // the posting hub is read standing exactly where the player already was (the Trunk Road, the Avenue or the Quayside), never a place of its own
    function (s) { return s.sceneName === "port_valen/radiant/hall_haul" ? "port_valen_middle_ward_house_move" : undefined; }, // the Middle Ward house, stairs, lane and waiting handcart
    function (s) { return s.sceneName === "port_valen/radiant/hall_watch" ? "port_valen_cargo_warehouse_watch" : undefined; }, // the Cargo Quay warehouse through all three night-watch stretches
    function (s) {
      if (s.sceneName !== "port_valen/radiant/hall_pests") return undefined;
      if (s.rj_pest_in_cellar) {
        var h = Number(s.rj_pest_house || 1);
        if (s.rj_pest_gov === "karr" && s.rj_pest_where === "village" && h !== 3) return h === 1 ? "stenmark_byre" : "stenmark_storehouse";
        if (s.rj_pest_gov === "karr" && s.rj_pest_where === "town" && h === 1) return "generic_domestic_cellar";
        if (s.rj_pest_where === "town" && h === 1) return "generic_warehouse_undercroft";
        if (s.rj_pest_where === "town" && h === 2) return "town_warehouse_loft";
        if (s.rj_pest_where === "village" && h === 1) return "generic_farm_hayloft";
        if (s.rj_pest_where === "village" && h === 2) return "generic_curing_shed";
        if (s.rj_pest_where === "village" && h === 4) return "generic_warehouse_undercroft";
        return "generic_domestic_cellar";
      }
      var org = String(s.rj_pest_origin || "pv");
      if (org === "pv") return s.rj_pest_where === "quarter" ? "patrician_avenue" : "middle_ward";
      var PEST_EXT = { ht: "hartwell", lg: "langston", tm: "timbermouth", af: "alderford", nv: "barolo", bm: "broadmead", fm: "fallowmere_pond_green", rn2: "oxworth_market", pc: "palmcote", ml: "millstow", es: "esthorpe", oc: "oatcroft", rm: "reedmere", rv: "redvein", wf: "whitefold", fo: "ashrun_holt_clearing", bw: "brinewick" };
      if (PEST_EXT[org]) return PEST_EXT[org];
      if (s.rj_pest_gov === "karr") {   // a Stenmark town or village: its own hub picture, or the road's until it has one
        var pn = window.Overworld && window.Overworld.nodes[org], hub = pn ? slug(pn.name) : "";
        return (window.SCENERY_ART || {})[hub] ? hub : "stenmark_road";
      }
      return s.rj_pest_where === "town" ? "generic_town_street" : "village_green";
    },
    function (s) { return s.sceneName === "port_valen/radiant/hall_escort" && ((!s.rj_escort_road && s.rj_escort_stage !== "done") || (s.rj_escort_road && Number(s.es_next_leg) === 0)) ? ESCORT_YARD_PLACES[s.es_start] : undefined; }, // each town's signing/muster yard, and the column's first pull out
    function (s) { var n = escortTile(s); return n ? n.name : undefined; }, // the current road, named camp ground or destination
    function (s) { var n = escortTile(s); return n && n.kind === "road" && n.also === "hills" ? "overworld_hilly_road" : undefined; }, // an unnamed hilly road stretch
    function (s) { var n = escortTile(s); return n ? n.kind : undefined; }, // plain road, wooded road, village or town fallback
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_talia_loft" ? "talia_loft" : undefined; }, // Talia's private curing-loft home
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_janna_alcove" ? "janna_hearth_alcove" : undefined; }, // Janna's private hearth alcove behind the smithy
    function (s) { return s.ow_on && s.ow_pos === "bs" ? "black_sinks_gilded_scales_toll_fort" : undefined; }, // repaired Gilded Scales toll fort, reached only after the prologue
    function (s) { // the camp page: an open-air camp (fire ring, bedroll, pack; no tent) matched to the tile's ground and region, 2026-12-05. Sound falls through to the tile's kind.
      if (s.sceneName !== "overworld/camp") return undefined;
      var n = tile(s); if (!n) return undefined;
      if (n.also === "hills" && (n.kind === "road" || n.kind === "woodroad")) return "camp_hill_road";
      if (n.wild && n.kind === "forest") return "camp_vermilion_weald"; // the three Vermilion Weald tiles: red-brown evergreens, 2027-01-01
      if (n.kind === "forest" || n.kind === "woodroad") return "camp_forest";
      if (n.kind === "hills" || n.kind === "ruin" || n.empty) return "camp_moor";
      if (n.kind === "plains") return "camp_plains";
      if (n.kind === "marsh") return "camp_marsh";
      if (n.kind === "road") return n.territory === "gault" ? "camp_vale_road" : n.territory === "scales" ? "camp_reach_road" : n.territory === "karr" ? "camp_moor" : undefined;
      return undefined;
    },
    function (s) { return s.sceneName === "timbermouth/workshops" && s.shop_open === "works" ? "generic_workshop_smithy" : undefined; }, // Roan's enclosed trade bench; the lane remains Timbermouth
    function (s) {
      if (s.sceneName !== "timbermouth/lovely_letter") return undefined;
      if (s.scenery_subplace === "tm_works_lane") return "generic_town_street";   // Loran at the bowyer's bench, the same lane picture as workshops.txt
      if (s.scenery_subplace === "town_inn_hall") return "generic_town_inn";     // Callum at the Split Pine's ash table
      if (s.scenery_subplace === "tm_store") return "generic_trade_shop_open";   // Clara inside Marlow's General Store, as its counter page shows
      return undefined;
    }, // A Lovely Letter: each suitor's own place; the loft and the side stair fall through
    function (s) { return s.sceneName === "alderford/timber_smithy" && s.shop_open === "torvald" ? "generic_workshop_smithy" : undefined; }, // Torvald trades from the Timber Smithy's waterwheel forge, not a generic shop counter
    // Keep the clothier's room ahead of the generic counter rule, including during trades.
    function (s) { if (SCENE_PLACES[s.sceneName] === "generic_clothing_store") return "generic_clothing_store"; },
    function (s) { return s.sceneName === "hartwell/hartwell/hartwell_trades_row" && (s.shop_open === "htsmith" || s.scenery_subplace === "ht_anvil_bit") ? "generic_workshop_smithy" : undefined; }, // Gavin Holt's Anvil & Bit forge in Hartwell's Tradesmen's Row
    function (s) { return (s.sceneName === "harwick/harwick/forge" || s.sceneName === "dunmow/vale_gate_smithy") ? "generic_workshop_smithy" : undefined; }, // Ivo Thwaite's and Gorm Taggart's forges stay a forge with the trade panel open (counterShop below would otherwise show a shop counter)
    function (s) { return s.sceneName === "hartwell/hartwell/hartwell_trades_row" && (s.shop_open === "htclothier" || s.scenery_subplace === "ht_awl_fleece") ? "generic_clothing_store" : undefined; }, // Ilsa Darrow's Awl & Fleece clothier in Hartwell's Tradesmen's Row
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_halda_forge" && s.shop_open === "halda" ? "generic_workshop_smithy" : undefined; }, // Halda trades from a working forge, not a goods shop
    function (s) { return s.sceneName === "port_valen/port_valen_upper_wharves" && s.scenery_subplace === "patrician_inner_gate" ? "patrician_inner_gate" : undefined; }, // the Patrician Quarter's writ gate
    function (s) { return s.sceneName === "port_valen/port_valen_upper_wharves" && s.scenery_subplace === "patrician_avenue" ? "patrician_avenue" : undefined; }, // Avenue of Estates, including its great-house stretch
    function (s) { return s.sceneName === "port_valen/port_valen_upper_wharves" && s.scenery_subplace === "patrician_terrace_walk" ? "patrician_terrace_walk" : undefined; }, // ridge promenade above the city
    function (s) { return s.sceneName === "port_valen/port_valen_upper_wharves" && s.scenery_subplace === "patrician_gilt_needle" ? "patrician_gilt_needle" : undefined; }, // bespoke tailor interior beats the generic shop counter
    function (s) { return s.sceneName === "prologue/company_intake" && s.scenery_subplace === "prologue_carrion_compound" ? "carrion_compound" : undefined; }, // Iron Carrion intake and munitions camp
    function (s) { return s.sceneName === "prologue/company_intake" && s.scenery_subplace === "prologue_flashback_village" ? "village_green" : undefined; }, // the village survivor's memory
    function (s) { return s.sceneName === "prologue/camp_night" ? "prologue_camp_night" : undefined; }, // the always-night company bivouac has its own standalone art
    function (s) { return s.sceneName === "prologue/dawn_trial" || s.sceneName === "prologue/class_select" || s.sceneName === "prologue/quick_start" ? "carrion_compound" : undefined; }, // the compound's dawn trials, class selection and the Quick Start's wake-up in Port Valen
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_alderford_riverfront" ? "alderford" : undefined; }, // prologue Alderford hub and morning muster
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_carrion_compound" ? "carrion_compound" : undefined; }, // company bivouac night in prologue Alderford
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_curing_sheds" ? "generic_curing_shed" : undefined; }, // Alderford fish-curing shed
    function (s) { return s.sceneName === "alderford/talia_loft" && s.scenery_subplace === "generic_curing_shed" ? "generic_curing_shed" : undefined; }, // Parker's Curing Loft daytime counter
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_cadre_pavilion" ? "carrion_compound" : undefined; }, // Carrion's riverside medical marquee
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_smithy" ? "generic_workshop_smithy" : undefined; }, // Torvald's waterwheel forge
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_taphouse" ? "generic_tavern_inn" : undefined; }, // Drowned Oar taproom
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_counting_house" ? "shared_factors_hall" : undefined; }, // Morzan's factors' hall, not a retail counter
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_granary" ? "town_warehouse_loft" : undefined; }, // Upper Weir grain store
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_chapel" ? "saint_althea_chapel" : undefined; }, // Alderford parish chapel
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_granary_undercroft" ? "generic_warehouse_undercroft" : undefined; }, // flooded warehouse foundation below the Upper Weir Granary
    function (s) { return s.sceneName === "prologue/alderford" && s.scenery_subplace === "prologue_sewer" ? "sewer" : undefined; }, // culvert and grain undercroft
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/longhouse" && s.scenery_subplace === "ashrun_holt_old_ash" ? "ashrun_holt_clearing" : undefined; }, // stepping outside to the ribboned Old Ash
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/ashrun_house" && s.scenery_subplace === "ashrun_holt_inn_room" ? "generic_village_inn_room" : undefined; }, // a plain hired room above the Ashrun House
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/ashrun_house" && s.scenery_subplace === "ashrun_holt_stables" ? "forrest_village_stable" : undefined; }, // the stable rails along the house's long side
    function (s) { return s.sceneName === "timbermouth/barleycross/lane" && s.scenery_subplace === "barleycross_hayloft" ? "generic_farm_hayloft" : undefined; }, // paid loft above a Barleycross farmstead
    function (s) { return (s.sceneName === "timbermouth/barleycross/pellam_farm" || s.sceneName === "timbermouth/barleycross/pellam_farm_deal") && s.scenery_subplace === "pellam_farm_loft" ? "generic_farm_hayloft" : undefined; }, // the player's straw bed over the Pellam byre
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_clearing" && s.scenery_subplace === "cl_clearing" ? ((window.SCENERY_ART || {}).longshade_trampled_clearing ? "longshade_trampled_clearing" : "longshade_forest") : undefined; }, // The Clearing: Aldis's grave in the Trampled Clearing (Room 12's picture)
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_clearing" && s.scenery_subplace === "longshade" ? "longshade_forest" : undefined; }, // The Clearing: the walk in, the Trampled Clearing and the camp
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_linnet" && s.scenery_subplace === "longshade" ? "longshade_forest" : undefined; }, // Linnet Goes Missing: the forest edge and the stream bed
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_linnet" && s.scenery_subplace === "pellam_road" ? "overworld_forest_road" : undefined; }, // Linnet Goes Missing: the Crossfield Road to Timbermouth and the wagon tracks past it
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_boundary_stone" && s.scenery_subplace === "bs_hall" ? "generic_village_gathering_hall" : undefined; }, // The Boundary Stone: the Hall board and the hearing
    function (s) { return s.sceneName === "timbermouth/barleycross/show_of_hands" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Show of Hands: the Hall, the village, Emmet Rowe's yard, the pasture and Long Meadow
    function (s) { return s.sceneName === "timbermouth/barleycross/any_questions" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Any Questions: the common, Emmet Rowe's house, the Factor's Hall, its records room and steps, and the Split Pine
    function (s) { return s.sceneName === "timbermouth/barleycross/harvest_home" && s.scenery_subplace === "hh_common" ? ((window.SCENERY_ART || {}).barleycross_harvest_home ? "barleycross_harvest_home" : "village_green") : undefined; }, // Harvest Home: the bonfire and trestles on the common (the green until Barleycross_Harvest_Home_Day/_Night are in /Wallpaper)
    function (s) { return s.sceneName === "timbermouth/barleycross/harvest_home" && (s.scenery_subplace === "hh_lane" || s.scenery_subplace === "pellam_cottage") ? (s.scenery_subplace === "pellam_cottage" && (window.SCENERY_ART || {}).pellam_cottage ? "pellam_cottage" : "pellam_farm") : undefined; }, // Harvest Home: the walk down the Lane and the night in the player's cottage
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_boundary_stone" && s.scenery_subplace === "bs_common" ? "village_green" : undefined; }, // The Boundary Stone: the old men by the pond on the common
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_farm" && s.scenery_subplace === "pellam_cottage" ? ((window.SCENERY_ART || {}).pellam_cottage ? "pellam_cottage" : "pellam_farm") : undefined; }, // the player's own cottage on the corner of the Pellam plot (the yard until Pellam_Cottage_Day/_Night are in /Wallpaper)
    function (s) { return s.sceneName === "timbermouth/barleycross/pellam_farm_deal" && s.scenery_subplace === "pellam_farm_hall" ? "generic_village_gathering_hall" : undefined; }, // signing the half share at the Barleycross Gathering Hall
    function (s) { return s.sceneName === "port_valen/radiant/hall_writ" && s.scenery_subplace === "writ_taproom" ? "generic_tavern_inn" : undefined; }, // serving a writ inside a local taproom
    function (s) { return (s.sceneName === "port_valen/radiant/notice_board" || ((s.sceneName === "port_valen/radiant/hall_courier" || s.sceneName === "port_valen/radiant/hall_road" || s.sceneName === "port_valen/radiant/hall_supply" || s.sceneName === "port_valen/radiant/hall_writ" || s.sceneName === "port_valen/radiant/hall_stray") && !s.ow_on && s.current_district !== "overworld")) ? boardPlace(s.cr_origin) : undefined; }, // settlement notice boards and their courier/road/supply/writ/stray signing pages stay inside the hall that holds the board (never on overworld resolution or delivery)
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/burnt_smithy" && s.scenery_subplace === "ashrun_holt_longhouse" ? "ashrun_holt_longhouse" : undefined; }, // reading Durgan's notice in the Longhouse
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/burnt_smithy" && s.scenery_subplace === "ashrun_holt_work_yards" ? "ashrun_holt_work_yards" : undefined; }, // following tracks along the Ashrun bridge and bank
    function (s) { return s.sceneName === "timbermouth/ashrun_holt/burnt_smithy" && s.scenery_subplace === "ashrun_holt_clearing" ? "ashrun_holt_clearing" : undefined; }, // Jory's cabin at the edge of the clearing
    function (s) { return s.sceneName === "Langston/broadmead/bolted_mare" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Broadmead's stray-mare quest switches between the village hall, Remount Yard, ford, downland trail and pasture fold
    function (s) { return s.sceneName === "horse_dealer" && s.horse_place === "bc" ? "generic_village_pasture" : undefined; }, // Barleycross's working-horse rail stands at the common pasture
    function (s) { return s.sceneName === "horse_dealer" && s.horse_place === "mw" ? "village_stable_yard" : undefined; }, // Port Valen's dealer works from the Middle Ward yard
    function (s) { return s.sceneName === "horse_dealer" && s.horse_place === "bm" ? "remount_yard" : undefined; }, // Broadmead's Countess's Remount Yard
    function (s) { return s.sceneName === "stable_yard" && s.current_district === "oatcroft" ? "oatcroft_stable" : undefined; }, // the stalls at the Blue Heron, which has its own picture (the map tile finds it by name)
    function (s) { return s.sceneName === "stable_yard" && s.current_district === "black_pike" ? "stenmark_stable_yard" : undefined; }, // the stalls at the Bread Cart Inn
    function (s) { return s.sceneName === "stable_yard" && (s.current_district === "hawkrigg" || s.current_district === "wetherfell" || s.current_district === "thursby" || s.current_district === "keldrow" || s.current_district === "stainbeck") ? "stenmark_village_stable" : undefined; }, // the stalls at a village inn in Stenmark
    function (s) { return s.sceneName === "stable_yard" ? (Number(s.horse_rate) === 1 ? "village_stable_yard" : "generic_town_stable") : undefined; }, // shared interactive stable stall view matches village vs town stable backdrop
    function (s) { return s.sceneName === "overworld/overworld" && s.scenery_subplace === "ow_stable" ? overworldStable(s) : undefined; }, // overworld stabling matches the settlement's stable automatically
    function (s) { return s.sceneName === "overworld/overworld" && s.scenery_subplace === "ow_home_stable" ? (s.ow_pos === "fv" ? "pellam_farm" : "7_lantern_lane") : undefined; }, // stalling or collecting a mount at the player's own home
    function (s) { return s.sceneName === "horse_dealer" && s.horse_place === "bf" ? "longfold_fair_sun_pillar" : undefined; }, // Broadmead's Longfold Fair horse line
    function (s) { return s.sceneName === "dunmow/loom_square_market" ? "town_market" : undefined; }, // Loom Square Market stays outdoors in the market square while open
    function (s) { return (s.sceneName === "dunmow/bent_penny_pawn" || s.shop_open === "pawn") ? "generic_pawnshop" : undefined; }, // pawnshop interiors keep their own picture while the trade panel is open (Bent Penny Pawn in Dunmow and The Open Hand in Port Valen)
    function (s) { return (s.sceneName === "dunmow/telford_books" || s.shop_open === "inklamp") ? "generic_bookshop" : undefined; }, // bookshop interiors keep their own picture while the trade panel is open (Telford Books & Paper in Dunmow and The Ink & Lamp in Port Valen)
    function (s) { return (s.sceneName === "dunmow/hargrave_goldsmiths" || s.shop_open === "jeweler") ? "generic_goldsmith_shop" : undefined; }, // goldsmith and jeweler interiors keep their own picture while the trade panel is open (Hargrave & Son in Dunmow and The Bright Setting in Port Valen)
    function (s) { return (s.sceneName === "Langston/tomlin_shop" || s.sceneName === "dunmow/sabras_still_room") ? "tomlin_herbalist_workroom" : undefined; }, // herbalist workrooms keep their own picture while the trade panel is open (so the generic open-counter picture below must not take over)
    function (s) { return s.sceneName === "stenmark/black_pike/healers_house" ? "stenmark_healers_house" : undefined; }, // the Healer's House keeps its picture while the trade panel is open
    function (s) { return s.sceneName === "stenmark/black_pike/general_store" ? "stenmark_general_store" : undefined; }, // Pennycook's keeps its own dark stone picture while the trade panel is open
    function (s) { return counterShop(s) && s.shop_open !== "trapper" && s.shop_open !== "halda" ? "generic_trade_shop_open" : undefined; }, // unobstructed shop counters; Halda has a scoped forge rule above and the forest trapper stays outdoors
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_inn_room" ? "generic_town_inn_room" : undefined; }, // Wagoner's Rest guest room and Kess's rented chamber
    function (s) { return s.sceneName === "timbermouth/split_pine_inn" && s.scenery_subplace === "town_inn_room" ? "generic_town_inn_room" : undefined; }, // Split Pine guest room
    function (s) { return s.sceneName === "timbermouth/lovely_letter" && s.scenery_subplace === "timbermouth_clara_loft" ? "timbermouth_clara_loft" : undefined; }, // Clara Marlow's loft above Marlow's General Store
    function (s) { return s.sceneName === "Langston/pickled_hen" && s.scenery_subplace === "pickled_hen_room" ? "generic_town_inn_room" : undefined; }, // Pickled Hen guest room
    function (s) {
      if (s.sceneName !== "hartwell/hartwell/one_door_too_many") return undefined;
      switch (s.scenery_subplace) {
        case "langston_hall":
        case "town_warehouse_loft":
        case "hartwell_mimic_cellar":
        case "generic_warehouse_undercroft": return s.scenery_subplace;
      }
    },
    function (s) { return s.sceneName === "hartwell/hartwell/room_fours_baggage" && s.scenery_subplace === "rb_room4" ? "generic_town_inn_room" : undefined; }, // Room Four at the Golden Press
    function (s) { return s.sceneName === "hartwell/hartwell/room_fours_baggage" && s.scenery_subplace === "rb_yard" ? "generic_town_stable" : undefined; }, // the Golden Press stable yard
    function (s) { return s.sceneName === "hartwell/hartwell/golden_press" && s.scenery_subplace === "golden_press_room" ? "generic_town_inn_room" : undefined; }, // Golden Press guest room
    function (s) { return s.sceneName === "hartwell/hartwell/golden_press" && s.scenery_subplace === "ht_gp_yard" ? "generic_town_stable" : undefined; }, // Golden Press stable yard
    function (s) { return s.sceneName === "dunmow/oatcroft/the_empty_chair" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // The Empty Chair: the Lakefront, and the Amory villa's room over the kitchen, dining room, study and front hall
    function (s) { return s.sceneName === "dunmow/a_man_of_his_word" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // A Man of His Word: the private room upstairs and the yard behind the Plum & Boar
    function (s) { return s.sceneName === "dunmow/three_chestnuts" && s.scenery_subplace === "dm_tc_room" ? "generic_town_inn_room" : undefined; }, // Three Chestnuts upstairs guest room
    function (s) { return s.sceneName === "dunmow/three_chestnuts" && s.scenery_subplace === "dm_tc_yard" ? "generic_town_stable" : undefined; }, // Three Chestnuts cobbled stable yard
    function (s) { return s.sceneName === "dunmow/oatcroft/blue_heron" && s.scenery_subplace === "oc_bh_room" ? "generic_town_inn_room" : undefined; }, // a bedroom at the Blue Heron
    function (s) { return s.sceneName === "dunmow/oatcroft/blue_heron" && s.scenery_subplace === "oc_bh_yard" ? "oatcroft_stable" : undefined; }, // the Blue Heron's old coach house and stable yard
    function (s) { return s.sceneName === "stenmark/black_pike/muster_hall" && s.scenery_subplace === "bp_mh_office" ? "stenmark_muster_hall_office" : undefined; }, // Steward Lindgren's office
    function (s) { return s.sceneName === "stenmark/black_pike/bread_cart" && s.scenery_subplace === "bp_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the Bread Cart Inn
    function (s) { return s.sceneName === "stenmark/wetherfell/spare_bed_inn" && s.scenery_subplace === "wt_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the Spare Bed Inn
    function (s) { return (s.sceneName === "stenmark/hawkrigg/false_alarm_inn" && s.scenery_subplace === "hg_in_stable") || (s.sceneName === "stenmark/wetherfell/spare_bed_inn" && s.scenery_subplace === "wt_in_stable") || (s.sceneName === "stenmark/thursby/latecomer_inn" && s.scenery_subplace === "ts_in_stable") || (s.sceneName === "stenmark/keldrow/white_bear" && s.scenery_subplace === "kd_in_stable") || (s.sceneName === "stenmark/stainbeck/red_boot" && s.scenery_subplace === "sn_in_stable") ? "stenmark_village_stable" : undefined; }, // the stables at the village inns in Stenmark
    function (s) { return s.sceneName === "stenmark/keldrow/white_bear" && s.scenery_subplace === "kd_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the White Bear
    function (s) { return s.sceneName === "stenmark/stainbeck/red_boot" && s.scenery_subplace === "sn_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the Red Boot
    function (s) { return s.sceneName === "stenmark/keldrow/salt_house" && s.scenery_subplace === "kd_pool" ? "keldrow" : undefined; }, // the warm pool outside the Salt House
    function (s) { return s.sceneName === "stenmark/hawkrigg/false_alarm_inn" && s.scenery_subplace === "hg_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the False Alarm Inn
    function (s) { return s.sceneName === "stenmark/thursby/latecomer_inn" && s.scenery_subplace === "ts_in_room" ? "stenmark_town_inn_room" : undefined; }, // a room at the Latecomer Inn
    function (s) { return s.sceneName === "stenmark/thursby/latecomer_inn" && s.scenery_subplace === "ts_in_stone" ? "thursby" : undefined; }, // out at the Oath Stone with the whole inn
    function (s) { return s.sceneName === "stenmark/thursby/thursby" && s.scenery_subplace === "ts_wall" ? "thursby_wall" : undefined; }, // the night watch on the village wall
    function (s) { return s.sceneName === "stenmark/black_pike/bread_cart" && s.scenery_subplace === "bp_in_yard" ? "stenmark_stable_yard" : undefined; }, // the Bread Cart Inn's stable yard
    function (s) { return s.sceneName === "dunmow/reedmere/dry_step" && s.scenery_subplace === "rm_ds_room" ? "generic_village_inn_room" : undefined; }, // a bedroom at the Dry Step
    function (s) { return s.sceneName === "dunmow/reedmere/dry_step" && s.scenery_subplace === "rm_ds_yard" ? "village_stable_yard" : undefined; }, // the Dry Step's stable yard (the big room keeps its own picture)
    function (s) { return s.sceneName === "harwick/harwick/grey_ram" && s.scenery_subplace === "hk_gr_room" ? "generic_coaching_inn_room" : undefined; }, // a room at the Grey Ram
    function (s) { return s.sceneName === "harwick/harwick/grey_ram" && s.scenery_subplace === "hk_gr_bath" ? "middle_ward_bathhouse" : undefined; }, // the Grey Ram's bath house (Port Valen's Conduit Baths picture)
    function (s) { return s.sceneName === "harwick/harwick/grey_ram" && s.scenery_subplace === "hk_gr_yard" ? "generic_town_stable" : undefined; }, // the Grey Ram's cobbled yard
    function (s) { return s.sceneName === "hartwell/hartwell/hartwell_terrace" && s.scenery_subplace === "ht_marsh_parlor" ? "generic_parlour" : undefined; }, // Vera Marsh's stone townhouse parlor on Stonehouse Lane
    function (s) { return s.scenery_subplace === "village_inn_room" && (s.sceneName === "alderford/drowned_oar" || s.sceneName === "alderford/redvein/red_lantern" || s.sceneName === "alderford/whitefold/white_ram" || s.sceneName === "Langston/barolo/red_stave" || s.sceneName === "Langston/broadmead/crooked_halter" || s.sceneName === "port_valen/brinewick/reedhouse" || s.sceneName === "Langston/fallowmere/grey_gander" || s.sceneName === "hartwell/oxworth/yoke_and_horn" || s.sceneName === "hartwell/palmcote/green_branch" || s.sceneName === "hartwell/millstow/turning_sail" || s.sceneName === "harwick/esthorpe/bent_bow" || s.sceneName === "harwick/addercombe/old_stirrup" || s.sceneName === "harwick/caldby/bellwether" || s.sceneName === "forts/dennholt/pick_and_bridle" || s.sceneName === "port_valen/marlcross/wayfarers_rest") ? "generic_village_inn_room" : undefined; }, // village inns and Maura's Drowned Oar rooms
    function (s) { return s.sceneName === "Langston/fallowmere/grey_gander" && s.scenery_subplace === "fallowmere_grey_gander_yard" ? "village_stable_yard" : undefined; }, // the Grey Gander's open cart yard (the taproom keeps its own picture)
    function (s) { return s.sceneName === "hartwell/oxworth/yoke_and_horn" && s.scenery_subplace === "oxworth_yoke_and_horn_yard" ? "village_stable_yard" : undefined; }, // the Yoke & Horn's open cart yard (the common room keeps its own picture)
    function (s) {
      if (!/^hartwell\/oxworth\//.test(s.sceneName)) return undefined;
      if (s.scenery_subplace === "village_inn_hall") return "oxworth_yoke_and_horn";
      if (s.scenery_subplace === "village_inn_room") return "generic_village_inn_room";
      if (s.scenery_subplace === "oxworth_yoke_and_horn_yard") return "village_stable_yard";
      if (s.scenery_subplace === "oxworth_village_hall") return "generic_village_gathering_hall";
      if (s.scenery_subplace === "oxworth_south_sinkholes") return "oxworth_south_sinkholes";
      if (s.scenery_subplace === "overworld_hilly_road") return "overworld_hilly_road";
      return undefined;
    }, // Oxworth quest and inn subplaces (Yoke & Horn hall, upstairs room, cart yard, Village Head's Hall, south sinkholes)
    function (s) { return s.sceneName === "hartwell/palmcote/green_branch" && s.scenery_subplace === "palmcote_green_branch_yard" ? "village_stable_yard" : undefined; }, // the Green Branch's open stable yard (the common room keeps its own picture)
    function (s) { return s.sceneName === "harwick/esthorpe/bent_bow" && s.scenery_subplace === "esthorpe_bent_bow_yard" ? "village_stable_yard" : undefined; }, // the Bent Bow's stable yard (the common room keeps its own picture)
    function (s) { return s.sceneName === "harwick/addercombe/old_stirrup" && s.scenery_subplace === "addercombe_old_stirrup_yard" ? "village_stable_yard" : undefined; }, // the Old Stirrup's stable yard (the common room keeps its own picture)
    function (s) { return s.sceneName === "harwick/caldby/bellwether" && s.scenery_subplace === "caldby_bellwether_yard" ? "village_stable_yard" : undefined; }, // the Bellwether's stable yard (the common room keeps its own picture)
    function (s) { return s.sceneName === "forts/dennholt/pick_and_bridle" && s.scenery_subplace === "dennholt_pick_and_bridle_yard" ? "village_stable_yard" : undefined; }, // the Pick and Bridle's stable yard (the taproom keeps its own picture)
    function (s) { return s.sceneName === "hartwell/millstow/turning_sail" && s.scenery_subplace === "millstow_turning_sail_yard" ? "village_stable_yard" : undefined; }, // the Turning Sail's open stable yard (the common room keeps its own picture)
    function (s) {
      if (s.sceneName !== "hartwell/millstow/tar_and_teeth") return undefined;
      if (s.scenery_subplace === "millstow_southern_cove" || s.scenery_subplace === "millstow_lake_landing" || s.scenery_subplace === "generic_curing_shed" || s.scenery_subplace === "generic_village_gathering_hall") return s.scenery_subplace;
      if (s.scenery_subplace === "village_inn_hall") return "generic_village_inn";
      return undefined;
    }, // Millstow Tar & Teeth quest subplaces (cove landing, boathouse loft, Turning Sail, Gathering Hall)
    function (s) {
      if (!/^hartwell\/palmcote\//.test(s.sceneName)) return undefined;
      if (s.scenery_subplace === "palmcote_olive_yard" || s.scenery_subplace === "palmcote_pressing_house" || s.scenery_subplace === "palmcote_verner_cottage" || s.scenery_subplace === "generic_curing_shed" || s.scenery_subplace === "generic_village_gathering_hall") return s.scenery_subplace;
      if (s.scenery_subplace === "village_inn_hall") return "generic_village_inn";
      if (s.scenery_subplace === "village_inn_room") return "generic_village_inn_room";
      return undefined;
    }, // Palmcote quest and hub subplaces (olive yard, pressing house, Verner cottage, curing shed, gathering hall, Green Branch)
    function (s) { return s.sceneName === "Langston/broadmead/crooked_halter" && s.scenery_subplace === "broadmead_crooked_halter_yard" ? "village_stable_yard" : undefined; }, // the Crooked Halter's open stable yard (the common room keeps its own picture)
    function (s) { return s.sceneName === "Langston/barolo/red_stave" && s.scenery_subplace === "barolo_red_stave_court" ? "village_stable_yard" : undefined; }, // the Red Stave's open stable court (the hall keeps its own picture; the rented room is the village inn room above)
    function (s) { return s.sceneName === "port_valen/brinewick/reedhouse" && s.scenery_subplace === "reedhouse_stable_yard" ? "village_stable_yard" : undefined; }, // the Reedhouse's raised stable yard (the hall keeps its own picture)
    function (s) { return s.sceneName === "timbermouth/split_pine_inn" && s.scenery_subplace === "tm_inn_yard" ? "generic_town_stable" : undefined; }, // the Split Pine's larger wagon-and-stall yard uses the shared town stable view
    function (s) { return s.sceneName === "alderford/drowned_oar" && s.scenery_subplace === "af_oar_stable_yard" ? "generic_town_stable" : undefined; }, // the Drowned Oar's raised stable court above the lower wharf
    function (s) { return s.sceneName === "port_valen/port_valen" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // trusts any subplace this scene sets directly as a picture key; add new interior/exterior beats there with no scenery.js change
    function (s) { return s.sceneName === "alderford/redvein/red_lantern" && s.scenery_subplace === "village_stable_yard" ? "village_stable_yard" : undefined; },
    function (s) {
      if (s.sceneName !== "alderford/redvein/singing_tunnel") return undefined;
      if (s.scenery_subplace === "redvein_gather_house") return "generic_village_gathering_hall";
      if (s.scenery_subplace === "redvein_eastcut") return "redvein";
      if (s.scenery_subplace === "redvein_south_tunnel") return "redvein_south_tunnel";
      if (s.scenery_subplace === "village_inn_hall") return "redvein_red_lantern";
      return "redvein";
    }, // The Singing Tunnel moves between the Gather House, Eastcut Market, Old South Tunnel and Red Lantern
    function (s) {
      if (s.sceneName !== "alderford/redvein/old_debt") return undefined;
      if (s.scenery_subplace === "village_inn_hall") return "redvein_red_lantern";
      if (s.scenery_subplace === "village_inn_room") return "generic_village_inn_room";
      if (s.scenery_subplace === "redvein_stone_lookout") return "redvein_stone_lookout";
      if (s.scenery_subplace === "overworld_hilly_road") return "overworld_hilly_road";
      return "redvein";
    }, // Old Debt on the Ridge moves between the Red Lantern taproom, Stone Lookout ridge and Ilyra's upstairs room
    function (s) { return s.sceneName === "alderford/whitefold/white_ram" && s.scenery_subplace === "village_stable_yard" ? "village_stable_yard" : undefined; },
    function (s) { return s.sceneName === "port_valen/marlcross/wayfarers_rest" && s.scenery_subplace === "wayfarers_rest_stable_yard" ? "village_stable_yard" : undefined; }, // the Wayfarer's Rest stable yard (the hall keeps its own picture)
    function (s) {
      if (s.sceneName !== "port_valen/marlcross/no_early_bird") return undefined;
      if (s.scenery_subplace === "village_inn_hall") return "generic_village_inn";
      if (s.scenery_subplace === "marlcross_windmill" || s.scenery_subplace === "marlcross_cottage" || s.scenery_subplace === "overworld_hilly_road") return s.scenery_subplace;
      return "marlcross";
    }, // Marlcross No Early Bird & Hanna Croft windmill rendezvous subplaces
    function (s) { return (s.sceneName === "port_valen/port_valen_middle_ward" || /^port_valen\/MiddlewardQuest\//.test(s.sceneName)) && s.scenery_subplace === "middle_ward_lodgings" ? "generic_quiet_lodgings" : undefined; }, // Terrace Lodgings' ground-floor entry hall
    function (s) { return (s.sceneName === "port_valen/port_valen_middle_ward" || /^port_valen\/MiddlewardQuest\//.test(s.sceneName)) && s.scenery_subplace === "middle_ward_vael_shop" ? "generic_workshop_smithy" : undefined; }, // Vael & Son locksmith workshop
    function (s) { return (s.sceneName === "port_valen/port_valen_middle_ward" || /^port_valen\/MiddlewardQuest\//.test(s.sceneName)) && (s.scenery_subplace === "middle_ward_close" || s.scenery_subplace === "middle_ward_conduit_square") ? "middle_ward" : undefined; }, // Locksmiths' Close and Conduit Square
    function (s) {
      if (s.sceneName !== "port_valen/MiddlewardQuest/the_dry_vault") return;
      switch (s.scenery_subplace) {
        case "port_valen_cargo_warehouse_watch": return "rudge_shipping_yard"; // earlier yard saves
        case "generic_warehouse_undercroft": return "generic_counting_house_office"; // earlier back-office saves
        case "rudge_shipping_yard":
        case "generic_counting_house_office":
        case "city_harbour":
        case "generic_trade_shop":
        case "generic_city_street": return s.scenery_subplace;
      }
    },
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_tavern" ? "generic_town_inn" : undefined; }, // the Wagoner's Rest hall and rooms
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_bakehouse" ? "middle_ward_bakehouse" : undefined; }, // Mother Marda's communal bakehouse
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_bathhouse" ? "middle_ward_bathhouse" : undefined; }, // Conduit Baths' tub room
    function (s) { return s.sceneName === "alderford/chapel" ? "saint_althea_chapel" : undefined; }, // Saint Althea's working parish chapel above the weir
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "middle_ward_city_street" ? "generic_city_street" : undefined; }, // Trunk Road and Lantern Lane; Conduit Square remains the district view
    function (s) { return s.sceneName === "port_valen/port_valen_middle_ward" && s.scenery_subplace === "mw_inn_stable_yard" ? "generic_town_stable" : undefined; }, // the Wagoner's Rest stable yard, shared with the Split Pine and Drowned Oar
    function (s) { return s.sceneName === "port_valen/port_valen_holdings" && s.scenery_subplace === "mw_holding_floor" ? "7_lantern_lane" : undefined; }, // No. 7 Lantern Lane's own interior
    function (s) { return /^port_valen\/black_oath\//.test(s.sceneName) ? BLACK_OATH_PLACES[s.scenery_subplace] : undefined; }, // the handler's upstairs room and the Black Oath Dredge-End stops
    function (s) { return s.sceneName === "port_valen/lyra_quests/lyra_nine_court" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Lyra's Nine Court quest: uses subplace when set, otherwise falls through to current_district
    function (s) { return (s.sceneName === "port_valen/lyra_quests/three_crowns" || s.sceneName === "port_valen/lyra_quests/lyra_evenings") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Three Crowns: the loft over the shop, the gangways, the Lantern, the Watch, Ede's room and Anneth's rooms
    function (s) { return s.sceneName === "port_valen/simeon_penn" ? (s.scenery_subplace === "generic_domestic_cellar" ? "generic_domestic_cellar" : "generic_trade_shop") : undefined; }, // Simeon Penn: Angel's cellar, then his shop off Lantern Lane
    function (s) { return s.sceneName === "port_valen/stolen_raven" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Under a Stolen Raven: road, Vane's office, compound, White Ram, Whitefold pasture and the Splitjaw Ravines
    function (s) { return s.sceneName === "alderford/rennick" && s.scenery_subplace ? s.scenery_subplace : undefined; }, // The Morvath Seal: the berths and lanes, Rennick's parlour, bay eleven and Angel's cellar; the Drowned Oar when unset
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_duckboard_market" ? "dredge_duckboard_market" : undefined; }, // market lane and stalls
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_upper_gangways" ? "dredge_upper_gangways" : undefined; }, // elevated tenant walkways
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_boat_sheds" ? "dredge_boat_sheds" : undefined; }, // boatwrights' work-bank and scrap yard
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_lamp_stair" ? "dredge_lamp_stair" : undefined; }, // seawall terrace and its doors
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "black_lantern_floor" ? "black_lantern" : undefined; }, // the Black Lantern's dice ring and card table
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "black_lantern_back" ? "black_lantern_back" : undefined; }, // the Black Lantern's back room
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_flooded_lower_steps" ? "dredge_flooded_lower_steps" : undefined; }, // canal stair and cellar vaults
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_corve_parlor" ? "dredge_corve_parlor" : undefined; }, // Widow Corve's public parlor
    function (s) { return s.sceneName === "port_valen/port_valen_dredge_end" && s.scenery_subplace === "dredge_corve_private_chamber" ? "dredge_corve_private_chamber" : undefined; }, // Widow Corve's private room
    function (s) { return s.sceneName === "dunmow/cherry_tree_house" && s.scenery_subplace === "dm_ct_chamber" ? "dredge_corve_private_chamber" : undefined; }, // Cherry Tree House upstairs chamber
    function (s) { return s.sceneName === "dunmow/dunmow_hall" && s.scenery_subplace === "dm_hall_mayor_office" ? "langston_meeting_hall_office" : undefined; }, // Mayor Eamon Balfour's upstairs office
    function (s) { return s.sceneName === "dunmow/dunmow_hall" && s.scenery_subplace === "dm_hall_court" ? "civic_magistrates_court" : undefined; }, // Dunmow Hall Magistrates' Court
    function (s) { return s.sceneName === "dunmow/minster_and_cloister" && s.scenery_subplace === "dm_althea_shrine" ? "civic_saint_althea_chapel" : undefined; }, // Saint Althea's side shrine in the Minster of the True Sun
    function (s) { return s.sceneName === "dunmow/minster_and_cloister" && s.scenery_subplace === "dm_radiant_cloister" ? "langston_true_sun_temple_library" : undefined; }, // Radiant Cloister outer parlor
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_council_hall" ? "civic_council_hall" : undefined; }, // Council Hall concourse
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_hiring_hall" ? "civic_hiring_hall" : undefined; }, // Hiring Hall
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_gilded_scales" ? "civic_gilded_scales" : undefined; }, // Gilded Scales Head House
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_port_watch" ? "civic_port_watch" : undefined; }, // Port Watch headquarters yard
    function (s) { return s.sceneName === "forts/bounty_hold" && s.scenery_subplace ? s.scenery_subplace : undefined; },
    function (s) { return s.sceneName === "forts/bounty_board" ? BOUNTY_BOARD_PLACES[s.bty_origin] : undefined; }, // each bounty board keeps its own fort/castle/watch backdrop (checked by check_scenery.js)
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_cathedral_exterior" ? "civic_cathedral_exterior" : undefined; }, // cathedral steps and doors
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_cathedral_nave" ? "civic_cathedral_nave" : undefined; }, // cathedral's main hall
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_saint_althea_chapel" ? "civic_saint_althea_chapel" : undefined; }, // Saint Althea's side chapel
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_tax_windows" ? "civic_tax_windows" : undefined; }, // Council Hall tax windows
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_magistrates_court" ? "civic_magistrates_court" : undefined; }, // Magistrates' Court
    function (s) { return s.sceneName === "port_valen/port_valen_civic_heights" && s.scenery_subplace === "civic_council_gallery" ? "civic_council_gallery" : undefined; }, // Council's public gallery
    function (s) { return s.sceneName === "timbermouth/workshops" ? "generic_town_street" : undefined; }, // the outdoor workshops lane
    function (s) {
      // City navigation lives in loomgate.txt but keeps the view from the current ward.
      if (s.sceneName !== "dunmow/loomgate") return;
      if (s.scenery_subplace === "dunmow_weavers_row" || s.scenery_subplace === "dunmow_weavers_row_closed") return s.scenery_subplace;
      return SCENE_PLACES["dunmow/" + s.current_district];
    },
    function (s) { return s.sceneName === "stenmark/black_pike/black_pike" && s.scenery_subplace === "black_pike_market" ? "black_pike_market" : undefined; }, // the shut market at night, which shares the page with the street menu
    function (s) { return s.sceneName === "stenmark/black_pike/black_pike" && s.scenery_subplace === "black_pike_tanners_steps" ? "black_pike_tanners_steps" : undefined; }, // the stair with the three shops
    function (s) { return SCENE_PLACES[s.sceneName]; },                                                // a scene that is a place of its own: an inn, the battle
    function (s) { if (counterShop(s)) return "shop"; },                                                  // at a shop's counter
    function (s) { if (s.dg_in_run && s.dg_table && s.dg_table !== "none") return s.dg_table; },       // inside a dungeon: which one
    // Only the map shows Dunmow across the fields. Inside the gate, city navigation and Loomgate use the square.
    function (s) { if (s.sceneName === "overworld/overworld" && s.ow_on && s.ow_pos === "dm") return "dunmow_vale_gate"; },
    function (s) { var n = tile(s); return n ? n.name : undefined; },                                  // on the overworld: the tile's name,
    function (s) { var n = tile(s); return n && n.kind === "road" && n.also === "hills" ? "overworld_hilly_road" : undefined; }, // a road through hilly ground
    function (s) { var n = tile(s); return n ? n.kind : undefined; },                                  //   then its kind of ground
    function (s) {                                                                                     // a Port Valen district, but only once the story is in the world:
      // current_district starts at "compound" and is only a remembered default before then, so the title screen, character creation, the prologue and the Developer menu have no district
      var sn = s.sceneName;
      if (!sn || /^(startup|dev_hub|death|prologue\/)/.test(sn)) return;
      return s.current_district;
    }
  ];

  // every place name the rules give for where the player is, most specific first (the sound chooses from the same list)
  // A scene that is a place of its own (an inn, the battle) and a dungeon run stand alone: they never fall through to the district the player last stood in, which is only a stale
  // default there (the Silt-Gate channels are not the compound). A shop and the overworld do fall through to what is around them.
  function placeNames(s) {
    // A Dev Hub combat fixture sets this explicitly before entering combat.txt.  Do not infer any fiction
    // from the current or recently visited scene while it remains true.
    if (s.scenery_suppressed) return [];
    if (s.dev_wx_pic && s.sceneName === "dev_hub") return [String(s.dev_wx_pic)];   // the weather viewer names its own picture
    // Dev Hub screens and Dev Hub combat fixtures are outside the fiction (scenery_suppressed is already true
    // for scenery-free fixtures above; checking the call stack catches everything else called from dev_hub
    // without letting a stale dctest_label ever blank a real story fight later). Dev Hub fixtures that explicitly
    // request a backdrop (e.g. fight_low_post, fight_dev_custom_builder) clear scenery_suppressed and set
    // scenery_combat_place so they can preview that backdrop.
    var subscenes = s.choice_subscene_stack || [];
    var sn = String(s.sceneName || "");
    var inDevHub = /^dev_hub(?:\/|$)/.test(sn);
    for (var si = 0; !inDevHub && si < subscenes.length; si++) {
      if (/^dev_hub(?:\/|$)/.test(String(subscenes[si].name || ""))) inDevHub = true;
    }
    if (inDevHub) {
      if ((sn === "combat" || /^combat_/.test(sn)) && s.scenery_combat_place) {
        var devPlace = slug(s.scenery_combat_place);
        return devPlace ? [devPlace] : [];
      }
      return [];
    }
    // Mechanics helpers (including combat and combat_*) have no world location of their own. Keep their caller's
    // exact backdrop during the fight/calculation so starting a fight never changes or drops the scenery.
    s = storyContext(s, subscenes);
    var out = [], alone = SCENE_PLACES[s.sceneName] ? 1 : (s.dg_in_run && s.dg_table && s.dg_table !== "none" ? 3 : 0);
    for (var i = 0; i < RULES.length; i++) {
      var name = slug(RULES[i](s)); if (name && out.indexOf(name) < 0) out.push(name);
      if (alone && out.length && i + 1 >= alone) break;
    }
    // If a settlement arrival fires a subscene (such as settlement_events) after leaving the overworld (ow_on false)
    // but before the new town sets current_district, out only contains "overworld". Fall back to the overworld tile
    // at ow_pos so both scenery and ambience resolve to the town/village even across a page reload.
    if (out.length === 1 && out[0] === "overworld" && !s.ow_on && s.ow_pos) {
      var O = window.Overworld, node = O && O.nodes ? O.nodes[s.ow_pos] : null;
      if (node) {
        var tileNames = [];
        var tn = slug(node.name), tk = slug(node.kind);
        if (tn) tileNames.push(tn);
        if (tk && tileNames.indexOf(tk) < 0) tileNames.push(tk);
        if (tileNames.length) out = tileNames.concat(out);
      }
    }
    return out;
  }

  var BASES = ["scenery/", "../../scenery/", "../scenery/"];   // where the folder may be, relative to the page
  var base = null, probing = false, loading = {}, loaded = {};

  function have() { return window.SCENERY_ART || {}; }

  // find the folder by trying to load one known picture from each place it could be
  function findBase() {
    var keys = Object.keys(have());
    if (base || probing || !keys.length) return;
    probing = true;
    var i = 0, k = keys[0], file = k + (have()[k] === "pair" ? "_night" : "") + ".webp";
    (function next() {
      if (i >= BASES.length) { probing = false; return; }
      var b = BASES[i++], img = new Image();
      img.onload = function () { base = b; probing = false; update(); };
      img.onerror = next;
      img.src = b + file;
    })();
  }

  // an absolute address (a relative one inside a custom property would resolve against the stylesheet, not the page)
  function urlOf(key, part) {
    var name = have()[key] === "single" ? key : key + "_" + part;
    var v = (window.SCENERY_V || {})[key];   // a version stamp, so a changed picture is not shown from the browser's cache
    return new URL(base + name + ".webp" + (v ? "?v=" + v : ""), document.baseURI).href;
  }

  // Load and decode a place's pictures before assigning them to the full-screen CSS layers.  A WebP's network
  // load may finish well before its first decode; waiting here lets the old backdrop remain stable instead of
  // making the first frame of a new scene hitch while Chrome decodes two large images.
  // It counts as ready only when all parts are in, so the backdrop never shows half a pair.
  function load(key) {
    if (loaded[key] || loading[key]) return;
    loading[key] = true;
    var parts = have()[key] === "single" ? ["day"] : ["day", "night"], left = parts.length;
    parts.forEach(function (part) {
      var img = new Image();
      var done = false;
      function ready() {
        if (done) return;
        done = true;
        if (!--left) { loaded[key] = true; loading[key] = false; update(); }
      }
      img.onload = function () {
        var decoding = null;
        try { decoding = img.decode && img.decode(); } catch (e) { decoding = null; }
        if (decoding && decoding.then) decoding.then(ready, ready);
        else ready();
      };
      img.onerror = ready;
      img.src = urlOf(key, part);
    });
  }

  // the first place name (or its alias) that has pictures wins. Returns "" while the folder is found and that place's pictures load (the backdrop stays as it was), and null for a place with no picture.
  function sceneKey(s) {
    var names = placeNames(s), H = have();
    for (var i = 0; i < names.length; i++) {
      var key = H[names[i]] ? names[i] : (ALIAS[names[i]] || names[i]);   // a picture named for the place itself beats an alias
      if (!H[key]) continue;
      if (!base) { findBase(); return ""; }          // "" = a place with a picture whose files are still loading: keep showing what is there
      if (!loaded[key]) { load(key); return ""; }
      return key;
    }
    return null;
  }

  function build() {
    el = document.createElement("div");
    el.id = "scenery"; el.setAttribute("aria-hidden", "true");
    // Two stages, each a night layer and a day layer plus its OWN glow, haze and dim. A background image cannot fade, so a change of place brings the OTHER stage in (with the new place's pictures and
    // its own lighting) over the old one, and the old one goes when the new is fully in. Each stage keeps its own look (2026-11-02): while the old place fades out it must not pick up the new place's fog,
    // dimming or colour, and the incoming stage must not slide from whatever lighting it held last (so a place never fades in as the wrong time of day).
    var stage = '<div class="sc-stage"><div class="sc-layer sc-night"></div><div class="sc-layer sc-day"></div><div class="sc-glow"></div><div class="sc-haze"></div><div class="sc-dim"></div></div>';
    el.innerHTML = stage + stage + '<div class="sc-fall"><i></i><i></i></div>';
    stages = el.querySelectorAll(".sc-stage");
    document.body.insertBefore(el, document.body.firstChild);
  }

  function smooth(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  // What each weather does to an outdoor picture, by day and by night; the hours between blend the two, so nothing jumps at dusk (2026-12-24: the old flat grey sheet was too heavy, and brighter than a clear night).
  //   sat, bright  the picture's own colour and light, 1 = untouched
  //   mist, k      the colour of the mist and how much of it (0 to 1); scenery.css shapes it, thick at the horizon and clear underfoot
  //   glow         how much of the warm dawn and dusk light gets through
  //   fall         how plainly the falling rain or snow shows; the look's name is the kind (scenery.css), and a look without it has none
  var WEATHER_LOOKS = {
    clear:    { sat: 1,    bright: [1, 1],       mist: [[206, 213, 217], [92, 104, 122]],  k: [0, 0], glow: 1 },
    overcast: { sat: 0.88, bright: [0.95, 0.97], mist: [[206, 213, 217], [92, 104, 122]],  k: [0, 0], glow: 0.5 },
    fog:      { sat: 0.85, bright: [0.97, 0.95], mist: [[206, 213, 217], [92, 104, 122]],  k: [1, 0.8], glow: 0.25 },
    rain:     { sat: 0.82, bright: [0.9, 0.92],  mist: [[170, 180, 190], [70, 80, 95]],    k: [0.35, 0.25], glow: 0.3, fall: [0.62, 0.45] },
    sleet:    { sat: 0.8,  bright: [0.9, 0.92],  mist: [[200, 208, 214], [84, 94, 110]],   k: [0.45, 0.35], glow: 0.3, fall: [0.75, 0.55] },
    storm:    { sat: 0.8,  bright: [0.76, 0.85], mist: [[130, 138, 148], [50, 58, 70]],    k: [0.35, 0.25], glow: 0.15, fall: [0.85, 0.6] },
    snow:     { sat: 0.8,  bright: [1.02, 1],    mist: [[226, 232, 238], [104, 114, 130]], k: [0.55, 0.45], glow: 0.3, fall: [0.95, 0.7] },
    blizzard: { sat: 0.68, bright: [0.95, 0.92], mist: [[226, 232, 238], [104, 114, 130]], k: [1, 0.9], glow: 0.15, fall: [1, 0.75] }
  };
  // which look the live weather flags mean (calendar.txt, weather_flags_basic)
  function weatherLook(s) {
    if (Number(s.weather_severity) >= 3) return s.weather_cold && !s.weather_wet ? "blizzard" : "storm";
    if (s.weather_wet) return s.weather_cold ? "sleet" : "rain";
    if (s.weather_cold) return "snow";
    if (s.weather_visibility === "poor") return "fog";
    return s.weather === "Overcast" ? "overcast" : "clear";
  }

  // FALLING WEATHER (2026-12-24). October's version moved a background image, which repaints the whole screen on every frame, under a blurred panel. Here two small sheets of streaks and two of
  // flakes are drawn ONCE, and only a transform moves them, which the graphics card does without repainting. To take it out: this function, .sc-fall in build(), the fall lines in update(), and the block in scenery.css.
  function fallSheets(box) {
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }   // its own numbers: the page must not use up Math.random, which the dice share
    function sheet(w, h, count, draw) {
      var c = document.createElement("canvas"); c.width = w; c.height = h;
      var g = c.getContext("2d"); if (!g) return "none";
      for (var i = 0; i < count; i++) draw(g, rnd() * w, rnd() * h, w, h);
      return 'url("' + c.toDataURL("image/png") + '")';
    }
    // a streak or a flake over an edge is drawn again on the other side, so the sheet repeats without a seam
    function streaks(minLen, maxLen, width, minA, maxA) {
      return function (g, x, y, w, h) {
        var len = minLen + rnd() * (maxLen - minLen), a = minA + rnd() * (maxA - minA);
        [0, -h].forEach(function (dy) {
          var tail = g.createLinearGradient(0, y + dy, 0, y + dy + len);
          tail.addColorStop(0, "rgba(226, 233, 241, 0)"); tail.addColorStop(1, "rgba(226, 233, 241, " + a + ")");
          g.fillStyle = tail; g.fillRect(x, y + dy, width, len);
        });
      };
    }
    function flakes(minR, maxR, minA, maxA) {
      return function (g, x, y, w, h) {
        var r = minR + rnd() * (maxR - minR);
        g.fillStyle = "rgba(244, 247, 251, " + (minA + rnd() * (maxA - minA)) + ")";
        [0, -w].forEach(function (dx) { [0, -h].forEach(function (dy) { g.beginPath(); g.arc(x + dx + r, y + dy + r, r, 0, 7); g.fill(); }); });
      };
    }
    box.style.setProperty("--sc-rain-far", sheet(480, 640, 170, streaks(18, 42, 1, 0.3, 0.65)));
    box.style.setProperty("--sc-rain-near", sheet(480, 640, 55, streaks(48, 110, 1.5, 0.4, 0.8)));
    box.style.setProperty("--sc-snow-far", sheet(640, 480, 150, flakes(0.9, 1.7, 0.5, 0.9)));
    box.style.setProperty("--sc-snow-near", sheet(640, 480, 50, flakes(1.8, 3.4, 0.6, 1)));
  }
  function setFall(kind, strength) {
    var box = el && el.querySelector(".sc-fall"); if (!box) return;
    if (kind && !box.style.getPropertyValue("--sc-rain-far")) fallSheets(box);   // drawn the first time it is needed
    if ((box.getAttribute("data-fall") || "") !== kind) box.setAttribute("data-fall", kind);
    box.style.setProperty("--sc-fall", strength);
  }

  // how much of the day picture shows: 0 at night, 1 by day, rising through the dawn and falling through the dusk
  function daylight(h) { return Math.min(smooth(5, 7.5, h), 1 - smooth(17.5, 20.5, h)); }

  function update() {
    var s = window.stats; if (!s || off || !document.body) {
      root.classList.remove("hasScenery");
      // A disabled or unavailable backdrop must not retain a signature that says it is still painted.
      // Otherwise turning scenery back on can return early below and leave the page permanently blank.
      last = "";
      return;
    }
    // A scene handoff (*goto_scene, *gosub_scene, and the *return back) sets stats.sceneName the instant the new
    // Scene object is built, but that scene's own lines -- including its *set scenery_subplace -- only run after
    // an async callback (web/scene.js loadScene/loadSceneFast). The 1-second poll below can land inside that gap,
    // reading a sceneName paired with the OLD scenery_subplace and briefly painting the wrong place or nothing at
    // all. screenEmpty is cleared only once the live scene actually prints a paragraph, so it is a ready-made
    // signal that nothing it just set has taken effect yet; a silent *gosub_scene library (economy, calendar,
    // dice_engine) never prints at all, so this also covers the whole length of a gambling round's wager/time-advance
    // calls, reinforcing storyContext() below rather than replacing it.
    if (s.scene && s.scene.screenEmpty) return;
    // choicescript_stats is the dossier overlay. Re-resolving that bookkeeping scene would fall through to a
    // stale district (or no place) and replace the view the player was just standing in. Reuse the displayed
    // key instead; the lighting below still reads the current clock, so waiting through dusk changes the view.
    var key = isStatsOverlay(s, s.choice_subscene_stack || []) ? curKey : sceneKey(s);
    if (!key && curKey && isContextChild(s.sceneName)) key = curKey;
    if (key === "") return;                                              // still loading: no change yet
    if (!key) {
      // Developer and other deliberately scenery-free pages must not leave a previously painted stage
      // (usually the pre-story Carrion Compound) available to fade back in during a ChoiceScript redraw.
      // Clear both stages and suppress the outgoing opacity transition for this one blank state.
      if (el) {
        el.classList.add("scenery-cleared");
        for (var i = 0; i < stages.length; i++) {
          clearTimeout(goneTimer[i]);
          stages[i].classList.remove("on", "top");
          stages[i].removeAttribute("data-scene");
        }
      }
      setFall("", "0");
      root.classList.remove("hasScenery");
      curKey = null;
      // We have deliberately removed the image.  Clear the render signature too: returning to the same
      // backdrop at the same hour/weather must restore it rather than being treated as a no-op.
      last = "";
      return;
    }
    if (!el) build();
    el.classList.remove("scenery-cleared");
    var single = have()[key] === "single";
    var h = (Number(s.clock_hour) || 0) + (Number(s.clock_minute) || 0) / 60;
    var day = daylight(h);
    var look = WEATHER_LOOKS[indoorPicture(key) ? "clear" : weatherLook(s)];
    function byHour(pair) { return pair[1] + (pair[0] - pair[1]) * day; }   // [by day, by night]
    var dark = !!(s.dg_in_run && s.dg_dark);
    var shared = effectsOff ? { "--sc-glow": "0", "--sc-sat": "1", "--sc-bright": "1", "--sc-haze": "0", "--sc-mist": "0, 0, 0", "--sc-dim": "0" } : {
      "--sc-glow": single ? "0" : (0.55 * look.glow * Math.sin(Math.PI * Math.max(0.001, Math.min(0.999, day)))).toFixed(3),   // the dawn and dusk warmth, strongest half way
      "--sc-sat": look.sat.toFixed(2),
      "--sc-bright": byHour(look.bright).toFixed(3),
      "--sc-haze": byHour(look.k).toFixed(3),
      "--sc-mist": [0, 1, 2].map(function (i) { return Math.round(byHour([look.mist[0][i], look.mist[1][i]])); }).join(", "),
      "--sc-dim": dark ? "0.55" : (single ? (0.5 * (1 - day)).toFixed(2) : "0")   // a single picture is darkened at night instead of swapped
    };
    var blend = { "--sc-day": single ? "1" : day.toFixed(3) };
    // The pictures themselves (the url()s behind background-image) are a pure function of key + its version stamp,
    // so they are IDENTICAL on every call that does not change place. Rewriting a custom property that feeds a
    // background-image with its own unchanged value still makes Chrome re-touch that paint, which is visible as a
    // flicker on a page that repaints often for an unrelated reason (dice rounds re-run this every ~15 game-minutes
    // purely because the day/night blend ticks). Only set these when a stage is actually taking on a new place.
    var pictures = {
      "--sc-img-day": 'url("' + urlOf(key, "day") + '")',
      "--sc-img-night": 'url("' + urlOf(key, "night") + '")'
    };
    var fall = look.fall && !effectsOff ? weatherLook(s) : "", strength = fall ? byHour(look.fall).toFixed(2) : "0";
    var sig = key + JSON.stringify(shared) + JSON.stringify(blend) + fall + strength;
    if (sig === last) return; last = sig;
    setFall(fall, strength);
    // the lighting (shared) and the day/night blend (blend) both belong to one stage, so a place that is fading out keeps the look it had
    function paint(st) {
      var n;
      for (n in shared) if (shared.hasOwnProperty(n)) st.style.setProperty(n, shared[n]);
      for (n in blend) if (blend.hasOwnProperty(n)) st.style.setProperty(n, blend[n]);
    }
    function paintPictures(st) {
      var n;
      for (n in pictures) if (pictures.hasOwnProperty(n)) st.style.setProperty(n, pictures[n]);
    }
    if (key !== curKey) {
      var next = cur === 0 ? 1 : 0;
      if (curKey === null) { stages[0].classList.remove("on", "top"); stages[1].classList.remove("on", "top"); next = 0; }   // from nothing: the whole backdrop is fading in itself
      clearTimeout(goneTimer[next]);
      // Paint the incoming stage with its transitions off, so its day/night blend, colour and haze start at their final values instead of sliding there from the last place it showed.
      var inc = stages[next];
      inc.classList.add("sc-instant");
      paint(inc); paintPictures(inc); inc.setAttribute("data-scene", key);
      void inc.offsetWidth;                                                         // commit those values before anything is allowed to animate
      inc.classList.add("on", "top");                                             // the new place fades in over the old one...
      var settle = function () { inc.classList.remove("sc-instant"); };
      if (window.requestAnimationFrame) window.requestAnimationFrame(function () { window.requestAnimationFrame(settle); }); else setTimeout(settle, 60);
      if (cur >= 0 && curKey !== null) {
        var old = cur; stages[old].classList.remove("top");
        goneTimer[old] = setTimeout(function () { stages[old].classList.remove("on"); }, FADE_MS);   // ...and the old one leaves once the new is in
      }
      cur = next; curKey = key;
    } else paint(stages[cur]);                                                      // the same place: only the day-and-night blend moves
    root.classList.add("hasScenery");
  }

  // ChoiceScript redraws a page synchronously after a choice.  Polling once a second was enough for weather and
  // clock changes, but it made a new backdrop visibly arrive up to a second after the new prose.  Queue exactly
  // one refresh for the next paint after the engine prints the page; the interval remains for passive changes.
  var updateQueued = false;
  function requestUpdate() {
    if (updateQueued) return;
    updateQueued = true;
    var run = function () { updateQueued = false; update(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else setTimeout(run, 0);
  }
  function hookPageRender() {
    var original = window.printParagraph;
    if (typeof original !== "function" || original._sceneryHooked) return;
    function wrappedPrintParagraph(msg, parent) {
      var result = original.apply(this, arguments);
      requestUpdate();
      return result;
    }
    wrappedPrintParagraph._sceneryHooked = true;
    window.printParagraph = wrappedPrintParagraph;
  }
  function start() { hookPageRender(); update(); setInterval(update, 1000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.Scenery = {
    // Art keys and the additional location names that share their pictures.
    backdropNames: function () { return Object.keys(have()).concat(Object.keys(ALIAS)); },
    tables: function () { return { ALIAS: ALIAS, SCENE_PLACES: SCENE_PLACES, CONTEXT_CHILD_SCENES: CONTEXT_CHILD_SCENES, BOARD_PLACES: BOARD_PLACES, BOUNTY_BOARD_PLACES: BOUNTY_BOARD_PLACES }; },
    update: update, daylight: daylight, placeNames: placeNames, indoorPicture: indoorPicture, weatherLook: weatherLook,
    weatherLists: function () { return { INDOOR_PAIRS: INDOOR_PAIRS, OUTDOOR_SINGLES: OUTDOOR_SINGLES }; },
    storyScene: function (s) { return storyContext(s, s.choice_subscene_stack || []).sceneName; },
    key: function () { return window.stats ? sceneKey(window.stats) : null; },
    setOff: function (b) { off = !!b; try { window.localStorage.setItem("scenery", b ? "off" : "on"); } catch (e) { } update(); },
    getEffectsOff: function () { return effectsOff; },
    setEffectsOff: function (b) {
      effectsOff = !!b;
      try { window.localStorage.setItem("sceneryEffects", b ? "off" : "on"); } catch (e) { }
      last = "";   // force the next update() to repaint even if key/clock/weather haven't moved
      update();
    }
  };
})();
