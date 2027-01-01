#!/usr/bin/env node
/*
 * gen_city_settlements.js -- the "Town" card of the sidebar (web/mygame/citytravel.js): in any town or village, three buttons that go to the notice board, to the inn and out of the settlement.
 *
 * The user's call (2026-10-22): every settlement has a notice board, an inn (or its stand-in) and a way out to the overworld, so the sidebar can take the player to any of the three from any page of the
 * settlement. It uses the same machinery as the Places list of a city (tools/gen_city_places.js): nothing moves the player and nothing copies a shop's hours. The sidebar presses HIDDEN COPIES of real options.
 *
 *   A service ("board", "inn", "leave") is a route: the options the player would click from the settlement's hub, each given as [page, target, file]: the label of the page that holds the option, the label the
 *   option's last statement goes to, and the scene file. For each step this script writes a hidden copy "⇥ [pvgo:<page>:<target>]" at the end of the same *choice, inside the same guards as the original.
 *
 *   HOME. To start a route from deep inside a settlement (a smithy, an inn, a hall), the sidebar first presses the page's own way back to the hub. So every place menu that already has a plain exit (an option
 *   whose only statements are an optional *set shop_open "" and a *goto to the hub, or to a page that has such an exit itself) also gets a hidden copy "⇥ [pvgo:home:<settlement>]". The list of files that count as
 *   place menus is in the registry: quest pages, event pages, job lots and romance scenes are left out on purpose, so those pages stay un-leavable from the sidebar, as they were.
 *
 * A LOCK. A service may carry lock: a variable name, and lockReason: the words shown while it is true. The card greys the button and refuses the route (citytravel.js). The hub's own option must carry the same guard, so the hidden copy
 *   this script clones does not exist while the lock holds; the lock only makes the refusal immediate and explains it.
 *
 * THE CONTRACT. Every settlement must define all three services; this script throws if one is missing or a step finds no option, so a half-built village fails the compile instead of reaching the player.
 * ADDING A SETTLEMENT: one entry in SETTLEMENTS below (its hub page and labels, its place files, the three routes), then `node tools/gen_city_data.js`. The minutes each route costs are measured by
 * tools/check_city_settlements.js --write into tools/city_settlements_extra.json.
 */
"use strict";
const fs = require("fs"), path = require("path");
const core = require("./gen_city_places.js");
const { ind, stripBlocks, optionsOf, cloneLines, SCENES, MARK } = core;

// A route step: [page label, target label, scene file, own]. The first step of every route is on the hub page. own is true for a step whose hidden option "⇥ [pvgo:<page>:<target>]" is WRITTEN BY HAND in the scene (a
// place the hub no longer shows as a choice, like a wagon lot): this script then clones nothing, and only checks the option is there.
function S(page, target, file, own) { return own ? [page, target, file, true] : [page, target, file]; }
const SETTLEMENTS = {
  alderford: {
    name: "Alderford", start: "alderford", startScene: "alderford/alderford", hubFile: "alderford/alderford.txt", hubLabels: ["alderford", "af_menu", "af_return", "af_market_return"],
    files: ["alderford/drowned_oar.txt", "alderford/factors_hall.txt", "alderford/lower_wharf_market.txt", "alderford/timber_smithy.txt", "alderford/shuttle_and_bolt.txt", "alderford/chapel.txt"],
    services: {
      board: { name: "Notice board", seen: "af_hall_seen", steps: [S("af_menu", "af_hall", "alderford/alderford.txt"), S("af_hall_floor_menu", "af_hall_board", "alderford/factors_hall.txt")], done: "You are at the notice board." },
      inn: { name: "The Drowned Oar Taphouse", seen: "af_oar_seen", steps: [S("af_menu", "af_oar", "alderford/alderford.txt")], done: "You are at the Drowned Oar." },
      leave: { name: "Leave Alderford", steps: [S("af_menu", "ow_here", "alderford/alderford.txt")], done: "You take the road out of Alderford." },
      // The carters' lot is not a hub choice (the user's call, 2026-10-30): its hidden option is written by hand in alderford.txt under the old guard, and af_lot_none (set with af_lot_show) greys the card button.
      lot: { name: "The carters' lot", steps: [S("af_menu", "af_lot", "alderford/alderford.txt", true)], done: "You are at the carters' lot.", yard: "af", lock: "af_lot_none", lockReason: "No line is making up" }
    }
  },
  timbermouth: {
    name: "Timbermouth", start: "timbermouth", startScene: "timbermouth/timbermouth", hubFile: "timbermouth/timbermouth.txt", hubLabels: ["timbermouth", "tm_menu"],
    files: ["timbermouth/factors_hall.txt", "timbermouth/general_store.txt", "timbermouth/split_pine_inn.txt", "timbermouth/workshops.txt"],
    services: {
      board: { name: "Notice board", seen: "tm_hall_seen", steps: [S("tm_menu", "tm_hall", "timbermouth/timbermouth.txt"), S("tm_hall_floor", "tm_hall_board", "timbermouth/factors_hall.txt")], done: "You are at the notice board." },
      inn: { name: "The Split Pine Inn", seen: "tm_inn_seen", steps: [S("tm_menu", "tm_inn", "timbermouth/timbermouth.txt")], done: "You are at the Split Pine Inn." },
      leave: { name: "Leave Timbermouth", steps: [S("tm_menu", "ow_here", "timbermouth/timbermouth.txt")], done: "You take the road out of Timbermouth." },
      lot: { name: "The wagon lot", steps: [S("tm_menu", "tm_lot", "timbermouth/timbermouth.txt", true)], done: "You are at the wagon lot.", yard: "tm", lock: "tm_lot_none", lockReason: "No line is making up" }
    }
  },
  langston: {
    name: "Langston", start: "langston", startScene: "Langston/langston", hubFile: "Langston/langston.txt", hubLabels: ["langston", "lg_menu", "lg_return"],
    files: ["Langston/pickled_hen.txt", "Langston/langston_hall.txt", "Langston/cord_and_kettle.txt", "Langston/tomlin_shop.txt", "Langston/market.txt"],
    services: {
      board: { name: "Contract Board", seen: "lg_hall_seen", steps: [S("lg_menu", "lg_hall", "Langston/langston.txt"), S("lg_hall_menu", "lg_hall_board", "Langston/langston_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Pickled Hen", seen: "lg_hen_seen", steps: [S("lg_menu", "lg_hen", "Langston/langston.txt")], done: "You are at the Pickled Hen." },
      leave: { name: "Leave Langston", steps: [S("lg_menu", "ow_here", "Langston/langston.txt")], done: "You take the road out of Langston." },
      lot: { name: "The wagon lot", steps: [S("lg_menu", "lg_lot", "Langston/langston.txt", true)], done: "You are at the wagon lot.", yard: "lg", lock: "lg_lot_none", lockReason: "No line is making up" }
    }
  },
  // Barolo and Broadmead (2026-11-02, the user): the Contract Board is in the Village Head's Hall, the inn is the Red Stave / the Crooked Halter, and the way out is the road out of the village / the pasture lane.
  barolo: {
    name: "Barolo", start: "barolo", startScene: "Langston/barolo/barolo", hubFile: "Langston/barolo/barolo.txt", hubLabels: ["barolo", "ba_menu", "ba_return"], menus: { ba_rs_hall: "ba_rs_menu", ba_market_ground: "ba_market_menu" },
    files: ["Langston/barolo/red_stave.txt", "Langston/barolo/village_heads_hall.txt", "Langston/barolo/market.txt", "Langston/barolo/vineyard_roads.txt", "Langston/barolo/durnell_yard.txt"],
    services: {
      board: { name: "Contract Board", seen: "ba_hall_seen", steps: [S("ba_menu", "ba_hall", "Langston/barolo/barolo.txt"), S("ba_hall_menu", "ba_hall_board", "Langston/barolo/village_heads_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Red Stave", seen: "ba_rs_seen", steps: [S("ba_menu", "ba_rs", "Langston/barolo/barolo.txt")], done: "You are at the Red Stave." },
      leave: { name: "Leave Barolo", steps: [S("ba_menu", "ow_here", "Langston/barolo/barolo.txt")], done: "You take the road out of Barolo." }
    }
  },
  broadmead: {
    name: "Broadmead", start: "broadmead", startScene: "Langston/broadmead/broadmead", hubFile: "Langston/broadmead/broadmead.txt", hubLabels: ["broadmead", "bm_menu", "bm_return"], menus: { bm_ch_hall: "bm_ch_menu" },
    files: ["Langston/broadmead/crooked_halter.txt", "Langston/broadmead/village_heads_hall.txt", "Langston/broadmead/longfold_fair.txt", "Langston/broadmead/remount_yard.txt"],
    services: {
      board: { name: "Contract Board", seen: "bm_hall_seen", steps: [S("bm_menu", "bm_hall", "Langston/broadmead/broadmead.txt"), S("bm_hall_menu", "bm_hall_board", "Langston/broadmead/village_heads_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Crooked Halter", seen: "bm_ch_seen", steps: [S("bm_menu", "bm_ch", "Langston/broadmead/broadmead.txt")], done: "You are at the Crooked Halter." },
      leave: { name: "Leave Broadmead", steps: [S("bm_menu", "ow_here", "Langston/broadmead/broadmead.txt")], done: "You take the pasture lane out of Broadmead." }
    }
  },
  // Fallowmere (2026-11-02, the user): the Contract Board is in the Village Head's Hall, the inn is the Grey Gander, and the way out is the road out of the village.
  fallowmere: {
    name: "Fallowmere", start: "fallowmere", startScene: "Langston/fallowmere/fallowmere", hubFile: "Langston/fallowmere/fallowmere.txt", hubLabels: ["fallowmere", "fm_menu", "fm_return"], menus: { fm_gg_hall: "fm_gg_menu" },
    files: ["Langston/fallowmere/grey_gander.txt", "Langston/fallowmere/village_heads_hall.txt", "Langston/fallowmere/market.txt"],
    services: {
      board: { name: "Contract Board", seen: "fm_hall_seen", steps: [S("fm_menu", "fm_hall", "Langston/fallowmere/fallowmere.txt"), S("fm_hall_menu", "fm_hall_board", "Langston/fallowmere/village_heads_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Grey Gander", seen: "fm_gg_seen", steps: [S("fm_menu", "fm_gg", "Langston/fallowmere/fallowmere.txt")], done: "You are at the Grey Gander." },
      leave: { name: "Leave Fallowmere", steps: [S("fm_menu", "ow_here", "Langston/fallowmere/fallowmere.txt")], done: "You take the road out of Fallowmere." }
    }
  },
  // Oxworth (2026-11-16): the Contract Board is in the Village Head's Hall, the inn is The Yoke & Horn, and the way out is the roads out of the village.
  oxworth: {
    name: "Oxworth", start: "oxworth", startScene: "hartwell/oxworth/oxworth", hubFile: "hartwell/oxworth/oxworth.txt", hubLabels: ["oxworth", "ox_menu", "ox_return"], menus: { ox_yh_hall: "ox_yh_menu" },
    files: ["hartwell/oxworth/yoke_and_horn.txt", "hartwell/oxworth/village_heads_hall.txt", "hartwell/oxworth/oxworth_market.txt", "hartwell/oxworth/salting_yard.txt"],
    services: {
      board: { name: "Contract Board", seen: "ox_hall_seen", steps: [S("ox_menu", "ox_hall", "hartwell/oxworth/oxworth.txt"), S("ox_hall_menu", "ox_hall_board", "hartwell/oxworth/village_heads_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Yoke & Horn", seen: "ox_yh_seen", steps: [S("ox_menu", "ox_yh", "hartwell/oxworth/oxworth.txt")], done: "You are at the Yoke & Horn." },
      leave: { name: "Leave Oxworth", steps: [S("ox_menu", "ow_here", "hartwell/oxworth/oxworth.txt")], done: "You take the road out of Oxworth." }
    }
  },
  // Palmcote (2026-11-17): the Notice Board is in the Gathering Hall, the inn is The Green Branch, and the way out is the road out of the village.
  palmcote: {
    name: "Palmcote", start: "palmcote", startScene: "hartwell/palmcote/palmcote", hubFile: "hartwell/palmcote/palmcote.txt", hubLabels: ["palmcote", "pc_menu", "pc_return"],
    files: ["hartwell/palmcote/green_branch.txt", "hartwell/palmcote/palmcote_gathering_hall.txt", "hartwell/palmcote/palmcote_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "pc_hall_seen", steps: [S("pc_menu", "pc_gh", "hartwell/palmcote/palmcote.txt"), S("pc_gh_front", "pc_gh_board", "hartwell/palmcote/palmcote_gathering_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Green Branch", seen: "pc_gb_seen", steps: [S("pc_menu", "pc_gb", "hartwell/palmcote/palmcote.txt")], done: "You are at the Green Branch." },
      leave: { name: "Leave Palmcote", steps: [S("pc_menu", "ow_here", "hartwell/palmcote/palmcote.txt")], done: "You take the road out of Palmcote." }
    }
  },
  // Millstow: the Notice Board is in the Gathering Hall, the inn is The Turning Sail, and the way out is the road out of the village.
  millstow: {
    name: "Millstow", start: "millstow", startScene: "hartwell/millstow/millstow", hubFile: "hartwell/millstow/millstow.txt", hubLabels: ["millstow", "ml_menu", "ml_return"], menus: { ml_ts_hall: "ml_ts_menu", ml_landing_front: "ml_landing_menu", ml_gh_front: "ml_gh_menu" },
    files: ["hartwell/millstow/turning_sail.txt", "hartwell/millstow/millstow_gathering_hall.txt", "hartwell/millstow/millstow_market.txt", "hartwell/millstow/lake_landing.txt"],
    services: {
      board: { name: "Notice Board", seen: "ml_hall_seen", steps: [S("ml_menu", "ml_gh", "hartwell/millstow/millstow.txt"), S("ml_gh_menu", "ml_gh_board", "hartwell/millstow/millstow_gathering_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Turning Sail", seen: "ml_ts_seen", steps: [S("ml_menu", "ml_ts", "hartwell/millstow/millstow.txt")], done: "You are at the Turning Sail." },
      leave: { name: "Leave Millstow", steps: [S("ml_menu", "ow_here", "hartwell/millstow/millstow.txt")], done: "You take the road out of Millstow." }
    }
  },
  // Esthorpe: the Notice Board is in the Gathering Hall, the inn is The Bent Bow, and the way out is the road out of the hamlet.
  esthorpe: {
    name: "Esthorpe", start: "esthorpe", startScene: "harwick/esthorpe/esthorpe", hubFile: "harwick/esthorpe/esthorpe.txt", hubLabels: ["esthorpe", "eth_menu", "eth_return"], menus: { eth_bb_hall: "eth_bb_menu" },
    files: ["harwick/esthorpe/bent_bow.txt", "harwick/esthorpe/esthorpe_gathering_hall.txt", "harwick/esthorpe/esthorpe_market.txt", "harwick/esthorpe/archery_lodge.txt"],
    services: {
      board: { name: "Notice Board", seen: "eth_hall_seen", steps: [S("eth_menu", "eth_gh", "harwick/esthorpe/esthorpe.txt"), S("eth_gh_front", "eth_gh_board", "harwick/esthorpe/esthorpe_gathering_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Bent Bow", seen: "eth_bb_seen", steps: [S("eth_menu", "eth_bb", "harwick/esthorpe/esthorpe.txt")], done: "You are at the Bent Bow." },
      leave: { name: "Leave Esthorpe", steps: [S("eth_menu", "ow_here", "harwick/esthorpe/esthorpe.txt")], done: "You take the road out of Esthorpe." }
    }
  },
  // Addercombe: the Notice Board is in the Reeve's Hall, the inn is The Old Stirrup, and the way out is the road out of the village.
  addercombe: {
    name: "Addercombe", start: "addercombe", startScene: "harwick/addercombe/addercombe", hubFile: "harwick/addercombe/addercombe.txt", hubLabels: ["addercombe", "adc_menu", "adc_return", "adc_market_ground"],
    files: ["harwick/addercombe/old_stirrup.txt", "harwick/addercombe/reeves_hall.txt", "harwick/addercombe/addercombe_market.txt", "harwick/addercombe/levy_store.txt", "harwick/addercombe/thorne_hall.txt"],
    services: {
      board: { name: "Notice Board", seen: "adc_hall_seen", steps: [S("adc_menu", "adc_rh", "harwick/addercombe/addercombe.txt"), S("adc_rh_front", "adc_rh_board", "harwick/addercombe/reeves_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Old Stirrup", seen: "adc_os_seen", steps: [S("adc_menu", "adc_os", "harwick/addercombe/addercombe.txt")], done: "You are at the Old Stirrup." },
      leave: { name: "Leave Addercombe", steps: [S("adc_menu", "ow_here", "harwick/addercombe/addercombe.txt")], done: "You take the road out of Addercombe." }
    }
  },
  // Caldby: the Notice Board is in the Gathering Hall, the inn is The Bellwether, and the way out is the road out of the village.
  caldby: {
    name: "Caldby", start: "caldby", startScene: "harwick/caldby/caldby", hubFile: "harwick/caldby/caldby.txt", hubLabels: ["caldby", "cb_menu", "cb_return"],
    files: ["harwick/caldby/bellwether.txt", "harwick/caldby/caldby_gathering_hall.txt", "harwick/caldby/caldby_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "cb_hall_seen", steps: [S("cb_menu", "cb_gh", "harwick/caldby/caldby.txt"), S("cb_gh_front", "cb_gh_board", "harwick/caldby/caldby_gathering_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Bellwether", seen: "cb_bw_seen", steps: [S("cb_menu", "cb_bw", "harwick/caldby/caldby.txt")], done: "You are at The Bellwether." },
      leave: { name: "Leave Caldby", steps: [S("cb_menu", "ow_here", "harwick/caldby/caldby.txt")], done: "You take the road out of Caldby." }
    }
  },
  // Oatcroft (2026-12-24): the Notice Board is in the Village Head's Hall, the inn is The Blue Heron, and the way out is the road out of the village. The board counts as seen once the player has met Marta, because the first visit opens on a scene.
  oatcroft: {
    name: "Oatcroft", start: "oatcroft", startScene: "dunmow/oatcroft/oatcroft", hubFile: "dunmow/oatcroft/oatcroft.txt", hubLabels: ["oatcroft", "oc_menu", "oc_return", "oc_market_return", "oc_us_return", "oc_hl_return"],
    files: ["dunmow/oatcroft/blue_heron.txt", "dunmow/oatcroft/oatcroft_hall.txt", "dunmow/oatcroft/oatcroft_market.txt", "dunmow/oatcroft/upturned_skiff.txt", "dunmow/oatcroft/lakefront.txt"],
    services: {
      board: { name: "Notice Board", seen: "met_marta", steps: [S("oc_menu", "oc_hl", "dunmow/oatcroft/oatcroft.txt"), S("oc_hl_menu", "oc_hl_board", "dunmow/oatcroft/oatcroft_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Blue Heron", seen: "oc_bh_seen", steps: [S("oc_menu", "oc_bh", "dunmow/oatcroft/oatcroft.txt")], done: "You are at the Blue Heron." },
      leave: { name: "Leave Oatcroft", steps: [S("oc_menu", "ow_here", "dunmow/oatcroft/oatcroft.txt")], done: "You take the road out of Oatcroft." }
    }
  },
  // Reedmere (2026-12-25): the Notice Board is in the Gathering Hall, the inn is The Dry Step, and the way out is the road out of the village. The board counts as seen once the player has met Ysanne, because the first visit opens on a scene.
  reedmere: {
    name: "Reedmere", start: "reedmere", startScene: "dunmow/reedmere/reedmere", hubFile: "dunmow/reedmere/reedmere.txt", hubLabels: ["reedmere", "rm_menu", "rm_return", "rm_ds_return", "rm_market_return", "rm_fh_return"],
    files: ["dunmow/reedmere/dry_step.txt", "dunmow/reedmere/flax_hall.txt", "dunmow/reedmere/reedmere_market.txt", "dunmow/reedmere/clay_landing.txt"],
    services: {
      board: { name: "Notice Board", seen: "met_ysanne", steps: [S("rm_menu", "rm_fh", "dunmow/reedmere/reedmere.txt"), S("rm_fh_menu", "rm_fh_board", "dunmow/reedmere/flax_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Dry Step", seen: "met_dorrit", steps: [S("rm_menu", "rm_ds", "dunmow/reedmere/reedmere.txt")], done: "You are at the Dry Step." },
      leave: { name: "Leave Reedmere", steps: [S("rm_menu", "ow_here", "dunmow/reedmere/reedmere.txt")], done: "You take the road out of Reedmere." }
    }
  },
  // Black Pike: the notice board hangs outside the Muster Hall, the inn is the Bread Cart Inn, and both roads out of town leave from the main street.
  black_pike: {
    name: "Black Pike", start: "black_pike", startScene: "stenmark/black_pike/black_pike", hubFile: "stenmark/black_pike/black_pike.txt", hubLabels: ["black_pike", "bp_menu", "bp_return", "bp_in_return", "bp_market_return", "bp_market_shut", "bp_mh_return", "bp_mh_shut", "bp_steps_up"], menus: { bp_in_hall: "bp_in_menu" },
    files: ["stenmark/black_pike/bread_cart.txt", "stenmark/black_pike/muster_hall.txt", "stenmark/black_pike/black_pike_market.txt", "stenmark/black_pike/general_store.txt", "stenmark/black_pike/healers_house.txt"],
    services: {
      board: { name: "Notice Board", seen: "bp_hall_seen", steps: [S("bp_menu", "bp_mh", "stenmark/black_pike/black_pike.txt"), S("bp_mh_menu", "bp_mh_board", "stenmark/black_pike/muster_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Bread Cart Inn", seen: "met_marit", steps: [S("bp_menu", "bp_in", "stenmark/black_pike/black_pike.txt")], done: "You are at the Bread Cart Inn." },
      leave: { name: "Leave Black Pike", steps: [S("bp_menu", "ow_here", "stenmark/black_pike/black_pike.txt")], done: "You take the road out of Black Pike." }
    }
  },
  // Wetherfell: the notice board is inside the Overseer's Hall, which is never locked, the inn is the Spare Bed Inn, and both roads leave from the bottom of the hill.
  wetherfell: {
    name: "Wetherfell", start: "wetherfell", startScene: "stenmark/wetherfell/wetherfell", hubFile: "stenmark/wetherfell/wetherfell.txt", hubLabels: ["wetherfell", "wt_menu", "wt_return", "wt_in_return", "wt_market_return", "wt_market_shut", "wt_oh_return", "wt_an_return", "wt_an_shut"], menus: { wt_in_hall: "wt_in_menu" },
    files: ["stenmark/wetherfell/spare_bed_inn.txt", "stenmark/wetherfell/overseers_hall.txt", "stenmark/wetherfell/wetherfell_market.txt", "stenmark/wetherfell/anders_house.txt"],
    services: {
      board: { name: "Notice Board", seen: "wt_hall_seen", steps: [S("wt_menu", "wt_oh", "stenmark/wetherfell/wetherfell.txt"), S("wt_oh_menu", "wt_oh_board", "stenmark/wetherfell/overseers_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Spare Bed Inn", seen: "met_sten", steps: [S("wt_menu", "wt_in", "stenmark/wetherfell/wetherfell.txt")], done: "You are at the Spare Bed Inn." },
      leave: { name: "Leave Wetherfell", steps: [S("wt_menu", "ow_here", "stenmark/wetherfell/wetherfell.txt")], done: "You take the road out of Wetherfell." }
    }
  },
  // Hawkrigg: the notice board is inside the Overseer's Hall, which is never locked, the inn is the False Alarm Inn, and every road leaves from below the stone yard.
  hawkrigg: {
    name: "Hawkrigg", start: "hawkrigg", startScene: "stenmark/hawkrigg/hawkrigg", hubFile: "stenmark/hawkrigg/hawkrigg.txt", hubLabels: ["hawkrigg", "hg_menu", "hg_return", "hg_in_return", "hg_market_return", "hg_market_shut", "hg_oh_return", "hg_tw_return", "hg_tw_shut"], menus: { hg_in_hall: "hg_in_menu" },
    files: ["stenmark/hawkrigg/false_alarm_inn.txt", "stenmark/hawkrigg/overseers_hall.txt", "stenmark/hawkrigg/hawkrigg_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "hg_hall_seen", steps: [S("hg_menu", "hg_oh", "stenmark/hawkrigg/hawkrigg.txt"), S("hg_oh_menu", "hg_oh_board", "stenmark/hawkrigg/overseers_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The False Alarm Inn", seen: "met_ragna", steps: [S("hg_menu", "hg_in", "stenmark/hawkrigg/hawkrigg.txt")], done: "You are at the False Alarm Inn." },
      leave: { name: "Leave Hawkrigg", steps: [S("hg_menu", "ow_here", "stenmark/hawkrigg/hawkrigg.txt")], done: "You take the road out of Hawkrigg." }
    }
  },
  // Thursby: the notice board is inside the Overseer's Hall, which is never locked, the inn is the Latecomer Inn, and there is one gate.
  thursby: {
    name: "Thursby", start: "thursby", startScene: "stenmark/thursby/thursby", hubFile: "stenmark/thursby/thursby.txt", hubLabels: ["thursby", "ts_menu", "ts_return", "ts_in_return", "ts_market_return", "ts_market_shut", "ts_oh_return", "ts_st_return", "ts_st_shut", "ts_wl_shut"], menus: { ts_in_hall: "ts_in_menu" },
    files: ["stenmark/thursby/latecomer_inn.txt", "stenmark/thursby/overseers_hall.txt", "stenmark/thursby/thursby_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "ts_hall_seen", steps: [S("ts_menu", "ts_oh", "stenmark/thursby/thursby.txt"), S("ts_oh_menu", "ts_oh_board", "stenmark/thursby/overseers_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Latecomer Inn", seen: "met_hjalmar", steps: [S("ts_menu", "ts_in", "stenmark/thursby/thursby.txt")], done: "You are at the Latecomer Inn." },
      leave: { name: "Leave Thursby", steps: [S("ts_menu", "ow_here", "stenmark/thursby/thursby.txt")], done: "You take the road out of Thursby." }
    }
  },
  // Keldrow: the notice board is inside the Overseer's Hall, which is padlocked from night until morning (kd_oh_shut), the inn is the White Bear, and all three roads meet at the bottom of the lane.
  keldrow: {
    name: "Keldrow", start: "keldrow", startScene: "stenmark/keldrow/keldrow", hubFile: "stenmark/keldrow/keldrow.txt", hubLabels: ["keldrow", "kd_menu", "kd_return", "kd_shut_out", "kd_in_return", "kd_sh_return", "kd_pool_return", "kd_market_return", "kd_market_shut", "kd_oh_return", "kd_oh_shut"], menus: { kd_in_hall: "kd_in_menu" },
    files: ["stenmark/keldrow/white_bear.txt", "stenmark/keldrow/salt_house.txt", "stenmark/keldrow/overseers_hall.txt", "stenmark/keldrow/keldrow_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "kd_hall_seen", steps: [S("kd_menu", "kd_oh", "stenmark/keldrow/keldrow.txt"), S("kd_oh_menu", "kd_oh_board", "stenmark/keldrow/overseers_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The White Bear", seen: "met_thyra", steps: [S("kd_menu", "kd_in", "stenmark/keldrow/keldrow.txt")], done: "You are at the White Bear." },
      leave: { name: "Leave Keldrow", steps: [S("kd_menu", "ow_here", "stenmark/keldrow/keldrow.txt")], done: "You take the road out of Keldrow." }
    }
  },
  // Stainbeck: the notice board is inside the Overseer's Hall, which is locked from night until morning (sn_oh_shut), and the inn is the Red Boot.
  stainbeck: {
    name: "Stainbeck", start: "stainbeck", startScene: "stenmark/stainbeck/stainbeck", hubFile: "stenmark/stainbeck/stainbeck.txt", hubLabels: ["stainbeck", "sn_menu", "sn_return", "sn_shut_out", "sn_in_return", "sn_market_return", "sn_market_shut", "sn_oh_return", "sn_oh_shut"], menus: { sn_in_hall: "sn_in_menu" },
    files: ["stenmark/stainbeck/red_boot.txt", "stenmark/stainbeck/overseers_hall.txt", "stenmark/stainbeck/stainbeck_market.txt"],
    services: {
      board: { name: "Notice Board", seen: "sn_hall_seen", steps: [S("sn_menu", "sn_oh", "stenmark/stainbeck/stainbeck.txt"), S("sn_oh_menu", "sn_oh_board", "stenmark/stainbeck/overseers_hall.txt")], done: "You are at the Notice Board." },
      inn: { name: "The Red Boot Inn", seen: "met_brokk", steps: [S("sn_menu", "sn_in", "stenmark/stainbeck/stainbeck.txt")], done: "You are at the Red Boot Inn." },
      leave: { name: "Leave Stainbeck", steps: [S("sn_menu", "ow_here", "stenmark/stainbeck/stainbeck.txt")], done: "You take the road out of Stainbeck." }
    }
  },
  // Harwick: the Contract Board is in Harwick Hall, the inn is The Grey Ram, and the way out is the road gate.
  harwick: {
    name: "Harwick", start: "harwick", startScene: "harwick/harwick/harwick", hubFile: "harwick/harwick/harwick.txt", hubLabels: ["harwick", "hk_menu", "hk_return"],
    files: ["harwick/harwick/grey_ram.txt", "harwick/harwick/harwick_hall.txt", "harwick/harwick/harwick_market.txt", "harwick/harwick/general_store.txt", "harwick/harwick/forge.txt", "harwick/harwick/harwick_castle.txt", "harwick/harwick/harwick_arena.txt"],
    services: {
      board: { name: "Contract Board", seen: "hk_hall_seen", steps: [S("hk_menu", "hk_hall", "harwick/harwick/harwick.txt"), S("hk_hall_menu", "hk_hall_board", "harwick/harwick/harwick_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Grey Ram", seen: "hk_gr_seen", steps: [S("hk_menu", "hk_gr", "harwick/harwick/harwick.txt")], done: "You are at The Grey Ram." },
      leave: { name: "Leave Harwick", steps: [S("hk_menu", "ow_here", "harwick/harwick/harwick.txt")], done: "You take the road gate out of Harwick." },
      lot: { name: "The wagon lot", steps: [S("hk_menu", "hk_lot", "harwick/harwick/harwick.txt", true)], done: "You are at the wagon lot.", yard: "hk", lock: "hk_lot_none", lockReason: "No line is making up" }
    }
  },
  // Dennholt: the Bounty Board is at Dennholt Castle Gate, the inn is The Pick and Bridle, and the way out is the road out of the castle village.
  dennholt: {
    name: "Dennholt", start: "dennholt", startScene: "forts/dennholt/dennholt", hubFile: "forts/dennholt/dennholt.txt", hubLabels: ["dennholt", "dnh_menu", "dnh_return"],
    files: ["forts/dennholt/pick_and_bridle.txt", "forts/dennholt/dennholt_gate.txt", "forts/dennholt/dennholt_market.txt"],
    services: {
      board: { name: "Bounty Board", seen: "dnh_gate_seen", steps: [S("dnh_menu", "dnh_gate", "forts/dennholt/dennholt.txt"), S("dnh_gate_menu", "dnh_gate_board", "forts/dennholt/dennholt_gate.txt")], done: "You are at the Bounty Board." },
      inn: { name: "The Pick and Bridle", seen: "dnh_pb_seen", steps: [S("dnh_menu", "dnh_pb", "forts/dennholt/dennholt.txt")], done: "You are at The Pick and Bridle." },
      leave: { name: "Leave Dennholt", steps: [S("dnh_menu", "ow_here", "forts/dennholt/dennholt.txt")], done: "You take the road out of Dennholt." }
    }
  },
  // Hartwell: the Contract Board is in Hartwell Hall, the inn is The Golden Press, and the way out is the roads out of town.
  hartwell: {
    name: "Hartwell", start: "hartwell", startScene: "hartwell/hartwell/hartwell", hubFile: "hartwell/hartwell/hartwell.txt", hubLabels: ["hartwell", "ht_menu", "ht_return"], menus: { ht_gp_hall: "ht_gp_menu", ht_trades_front: "ht_trades_menu", ht_terrace_front: "ht_terrace_menu" },
    files: ["hartwell/hartwell/golden_press.txt", "hartwell/hartwell/hartwell_hall.txt", "hartwell/hartwell/hartwell_market.txt", "hartwell/hartwell/hartwell_trades_row.txt", "hartwell/hartwell/hartwell_terrace.txt", "hartwell/hartwell/hartwell_keep.txt"],
    services: {
      board: { name: "Contract Board", seen: "ht_hall_seen", steps: [S("ht_menu", "ht_hall", "hartwell/hartwell/hartwell.txt"), S("ht_hall_front", "ht_hall_board", "hartwell/hartwell/hartwell_hall.txt")], done: "You are at the Contract Board." },
      inn: { name: "The Golden Press", seen: "ht_gp_seen", steps: [S("ht_menu", "ht_gp", "hartwell/hartwell/hartwell.txt")], done: "You are at The Golden Press." },
      leave: { name: "Leave Hartwell", steps: [S("ht_menu", "ow_here", "hartwell/hartwell/hartwell.txt")], done: "You take the roads out of Hartwell." },
      lot: { name: "The wagon lot", steps: [S("ht_menu", "ht_lot", "hartwell/hartwell/hartwell.txt", true)], done: "You are at the wagon lot.", yard: "ht", lock: "ht_lot_none", lockReason: "No line is making up" }
    }
  },
  brinewick: {
    name: "Brinewick", start: "brinewick", startScene: "port_valen/brinewick/brinewick", hubFile: "port_valen/brinewick/brinewick.txt", hubLabels: ["brinewick"],
    files: ["port_valen/brinewick/reedhouse.txt", "port_valen/brinewick/saltworks.txt", "port_valen/brinewick/tide_house.txt"],
    services: {
      board: { name: "Notice board", seen: "bw_tide_house_seen", steps: [S("brinewick", "bw_tide_house", "port_valen/brinewick/brinewick.txt"), S("bw_tide_house_menu", "nb_read", "port_valen/brinewick/tide_house.txt")], done: "You are at the notice board." },
      inn: { name: "The Reedhouse", seen: "bw_reedhouse_seen", steps: [S("brinewick", "bw_reedhouse", "port_valen/brinewick/brinewick.txt")], done: "You are at the Reedhouse." },
      leave: { name: "Leave Brinewick", steps: [S("brinewick", "ow_here", "port_valen/brinewick/brinewick.txt")], done: "You take the bank road out of Brinewick." }
    }
  },
  marlcross: {
    name: "Marlcross", start: "marlcross", startScene: "port_valen/marlcross/marlcross", hubFile: "port_valen/marlcross/marlcross.txt", hubLabels: ["marlcross"],
    files: ["port_valen/marlcross/cross_hall.txt", "port_valen/marlcross/grain_green.txt", "port_valen/marlcross/wayfarers_rest.txt"],
    services: {
      board: { name: "Notice board", seen: "mc_hall_seen", steps: [S("marlcross", "mc_cross_hall", "port_valen/marlcross/marlcross.txt"), S("mc_cross_hall_menu", "nb_read", "port_valen/marlcross/cross_hall.txt")], done: "You are at the notice board." },
      inn: { name: "The Wayfarer's Rest", seen: "mc_rest_seen", steps: [S("marlcross", "mc_wayfarers_rest", "port_valen/marlcross/marlcross.txt")], done: "You are at the Wayfarer's Rest." },
      leave: { name: "Leave Marlcross", steps: [S("marlcross", "ow_here", "port_valen/marlcross/marlcross.txt")], done: "You take the High Grey Road out of Marlcross." }
    }
  },
  redvein: {
    name: "Redvein", start: "redvein", startScene: "alderford/redvein/redvein", hubFile: "alderford/redvein/redvein.txt", hubLabels: ["redvein"],
    files: ["alderford/redvein/eastcut.txt", "alderford/redvein/gather_house.txt", "alderford/redvein/red_lantern.txt"],
    services: {
      board: { name: "Notice board", seen: "rv_hall_seen", steps: [S("redvein", "rv_gather_house", "alderford/redvein/redvein.txt"), S("rv_gather_house_menu", "nb_read", "alderford/redvein/gather_house.txt")], done: "You are at the notice board." },
      inn: { name: "The Red Lantern", seen: "rv_lantern_seen", steps: [S("redvein", "rv_red_lantern", "alderford/redvein/redvein.txt")], done: "You are at the Red Lantern." },
      leave: { name: "Leave Redvein", steps: [S("redvein", "ow_here", "alderford/redvein/redvein.txt")], done: "You take the Eastcut Road out of Redvein." }
    }
  },
  whitefold: {
    name: "Whitefold", start: "whitefold", startScene: "alderford/whitefold/whitefold", hubFile: "alderford/whitefold/whitefold.txt", hubLabels: ["whitefold"],
    files: ["alderford/whitefold/fleecefold.txt", "alderford/whitefold/stone_yard.txt", "alderford/whitefold/white_ram.txt"],
    services: {
      board: { name: "Notice board", seen: "wf_fold_seen", steps: [S("whitefold", "wf_fleecefold", "alderford/whitefold/whitefold.txt"), S("wf_fold_menu", "nb_read", "alderford/whitefold/fleecefold.txt")], done: "You are at the notice rail." },
      inn: { name: "The White Ram", seen: "wf_ram_seen", steps: [S("whitefold", "wf_white_ram", "alderford/whitefold/whitefold.txt")], done: "You are at the White Ram." },
      // The Weight of the Road holds the village shut: the hub's roads option is guarded by the same flag (so no hidden copy exists while it is set), and the card greys the button with this reason.
      leave: { name: "Leave Whitefold", steps: [S("whitefold", "ow_here", "alderford/whitefold/whitefold.txt")], done: "You take the road out of Whitefold.", lock: "weight_road_active", lockReason: "The roads are shut while the wall is down." }
    }
  },
  barleycross: {
    name: "Barleycross", start: "barleycross", startScene: "timbermouth/barleycross/barleycross", hubFile: "timbermouth/barleycross/barleycross.txt", hubLabels: ["barleycross"],
    files: ["timbermouth/barleycross/green.txt", "timbermouth/barleycross/lane.txt", "timbermouth/barleycross/pasture.txt", "timbermouth/barleycross/pellam_farm.txt"],
    services: {
      board: { name: "Notice board", seen: "bc_hall_seen", steps: [S("barleycross", "bc_green", "timbermouth/barleycross/barleycross.txt"), S("bc_hall_menu", "nb_read", "timbermouth/barleycross/green.txt")], done: "You are at the notice post." },
      // Barleycross has no inn: a farmer lets the loft over his barn for a few coppers, so the Lane's barn is the stand-in
      inn: { name: "The farmer's barn", seen: "bc_lane_seen", steps: [S("barleycross", "bc_lane", "timbermouth/barleycross/barleycross.txt"), S("bc_lane_lane", "bc_lane_barn", "timbermouth/barleycross/lane.txt")], done: "You are at the barn." },
      leave: { name: "Leave Barleycross", steps: [S("barleycross", "ow_here", "timbermouth/barleycross/barleycross.txt")], done: "You take the farm road out of Barleycross." },
      // The Pellam farm (FARM_PLAN.md, 2026-11-30): the player's own holding once a half share is bought; listed on the card only then (show).
      home: { name: "The Pellam farm", seen: "pf_owned", show: "pf_owned", steps: [S("barleycross", "bc_lane", "timbermouth/barleycross/barleycross.txt"), S("bc_lane_lane", "pf_farm", "timbermouth/barleycross/lane.txt")], done: "You are at the Pellam farm." }
    }
  },
  ashrun_holt: {
    name: "Ashrun Holt", start: "ashrun_holt", startScene: "timbermouth/ashrun_holt/ashrun_holt", hubFile: "timbermouth/ashrun_holt/ashrun_holt.txt", hubLabels: ["ashrun_holt"],
    files: ["timbermouth/ashrun_holt/ashrun_house.txt", "timbermouth/ashrun_holt/hide_yard.txt", "timbermouth/ashrun_holt/longhouse.txt", "timbermouth/ashrun_holt/work_yards.txt"],
    services: {
      board: { name: "Board of cords", seen: "ah_speaker_seen", steps: [S("ashrun_holt", "ah_longhouse", "timbermouth/ashrun_holt/ashrun_holt.txt"), S("ah_hall_menu", "nb_read", "timbermouth/ashrun_holt/longhouse.txt")], done: "You are at the board of cords." },
      inn: { name: "Ashrun House", seen: "ah_inn_seen", steps: [S("ashrun_holt", "ah_inn", "timbermouth/ashrun_holt/ashrun_holt.txt")], done: "You are at Ashrun House." },
      leave: { name: "Leave Ashrun Holt", steps: [S("ashrun_holt", "ow_here", "timbermouth/ashrun_holt/ashrun_holt.txt")], done: "You take the forest track out of Ashrun Holt." }
    }
  }
};

const SERVICES = ["board", "inn", "leave"];
// A settlement may also carry a "lot" service (its wagon lot): listed on the card, greyed with its reason while nothing is making up (lock/lockReason), and its hub option is a hand-written hidden one (own steps).
// And a "home" service: a holding the player owns there (the Pellam farm), listed on the card only while its show flag is true.
const OPTIONAL = ["lot", "home"];
const servicesOf = def => SERVICES.concat(OPTIONAL.filter(s => def.services[s]));

function readLines(file) { return fs.readFileSync(path.join(SCENES, file), "utf8").replace(/\r\n/g, "\n").split("\n"); }
function labelsOf(L) { const out = []; L.forEach(l => { const m = /^\*label (\S+)/.exec(l); if (m) out.push(m[1]); }); return out; }

// Is the option plain: its only statements are an optional *set shop_open "" and the final *goto (no prose, no other state)?
function plainBody(opt) {
  const kids = opt.body.filter(x => x.trim() !== "" && !/^\s*\*comment/.test(x) && ind(x) === opt.indent + 2).map(x => x.trim());
  if (!kids.length || kids.length > 2) return false;
  // Allow one explicitly marked return sentence in both the visible exit
  // and its Town shortcut. Ordinary dialogue must never become a shortcut.
  if (kids.length === 2 && opt.body.some(x => x.trim() === '*comment town_return') &&
      !/^[*#]/.test(kids[0]) && /^\*goto(_scene)?\s/.test(kids[1])) return true;
  return kids.slice(0, -1).every(k => k === '*set shop_open ""') && /^\*goto(_scene)?\s/.test(kids[kids.length - 1]);
}

// How many plain exits a page is from the hub: the hub's own labels are 0, a page with a plain exit to a page of distance n is n + 1 (the shortest wins), until nothing changes. A "way home" option is
// a plain exit to a page CLOSER to the hub than the page it is on, so an option that goes up to a room or down a cellar stair (further away) is never taken for one.
function homeLevels(def, files) {
  const level = new Map(def.hubLabels.map(h => [h, 0]));
  const cache = {};
  files.forEach(f => { cache[f] = stripBlocks(readLines(f)); });
  let changed = true;
  while (changed) {
    changed = false;
    // menus: a page whose *choice sits under a label of its own ("ht_gp_hall" runs on into "ht_gp_menu") is as far from the hub as that menu, so the rooms behind it still find the way home.
    Object.keys(def.menus || {}).forEach(p => { const m = level.get(def.menus[p]); if (m !== undefined && level.get(p) !== m) { level.set(p, m); changed = true; } });
    files.forEach(f => {
      const L = cache[f];
      labelsOf(L).forEach(lab => {
        if (def.hubLabels.indexOf(lab) >= 0) return;
        let best = level.has(lab) ? level.get(lab) : Infinity;
        optionsOf(L, lab, f).forEach(b => b.opts.forEach(o => { if (plainBody(o) && level.has(o.target) && level.get(o.target) + 1 < best) best = level.get(o.target) + 1; }));
        if (best !== Infinity && best !== level.get(lab)) { level.set(lab, best); changed = true; }
      });
    });
  }
  return level;
}

// Writes the hidden copies of one settlement into one file. stepsHere: [page, target] pairs for this file; withHome: add the "home" copies.
function applyFile(id, def, file, stepsHere, home, dry) {
  const p = path.join(SCENES, file);
  const raw = fs.readFileSync(p, "utf8"), crlf = raw.includes("\r\n");
  const L = stripBlocks(raw.replace(/\r\n/g, "\n").split("\n"));
  const ins = {}; let made = 0;
  const add = (b, k, lines) => { (ins[b.endLine] = ins[b.endLine] || []).push({ k: k, lines: lines }); made++; };
  stepsHere.forEach(st => {
    const page = st[0], target = st[1];
    if (st[2]) {   // an own step: the hidden option is in the scene already, written by hand
      if (!raw.includes("[pvgo:" + page + ":" + target + "]")) throw new Error(file + ": settlement " + id + ": no hand-written hidden option [pvgo:" + page + ":" + target + "]");
      return;
    }
    let n = 0;
    optionsOf(L, page, file).forEach(b => {
      b.opts.filter(o => o.target === target).forEach(o => { add(b, page + ":" + target, cloneLines(o, page, target, b.indent + 2)); n++; });
    });
    if (n === 0) throw new Error(file + ": settlement " + id + ": no option on page " + page + " ends in a goto to " + target);
  });
  if (home) {
    labelsOf(L).forEach(lab => {
      optionsOf(L, lab, file).forEach(b => {
        b.opts.filter(o => plainBody(o) && home.has(o.target) && home.has(lab) && (home.get(o.target) < home.get(lab) || (b.opts.length === 1 && home.get(o.target) <= home.get(lab)))).forEach(o => add(b, "home:" + id, cloneLines(o, "home", id, b.indent + 2)));
      });
    });
  }
  Object.keys(ins).map(Number).sort((a, b) => b - a).forEach(endLine => {
    let groups = ins[endLine];
    // Two copies with one name in one *choice are an error whenever both guards hold (the page's own exit and the exit of a shut-shop branch both read "home"): keep the unguarded one.
    groups = groups.filter((g, i) => !(/^home:/.test(g.k) && groups.some((h, j) => j !== i && h.k === g.k && ((/^\s*\*if\b/.test(g.lines[0] || "") && !/^\s*\*if\b/.test(h.lines[0] || "")) || (/^\s*\*if\b/.test(g.lines[0] || "") === /^\s*\*if\b/.test(h.lines[0] || "") && j < i)))));
    const choiceIndent = (() => { for (let q = endLine; q >= 0; q--) if (/^\s*\*choice\b/.test(L[q])) return ind(L[q]); return 0; })();
    const block = ["*comment GEN:BEGIN place_steps " + groups.map(g => g.k).join(" ") + " -- generated by tools/gen_city_settlements.js from its registry; edit the registry, not this block"];
    groups.forEach(g => g.lines.forEach(l => block.push(l)));
    block.push("*comment GEN:END place_steps " + groups.map(g => g.k).join(" "));
    L.splice(endLine + 1, 0, ...block.map((l, n) => (n === 0 || n === block.length - 1) ? " ".repeat(choiceIndent + 2) + l : l));
  });
  const out = L.join("\n");
  if (!dry) fs.writeFileSync(p, crlf ? out.replace(/\n/g, "\r\n") : out);
  return made;
}

function run(opts) {
  opts = opts || {};
  let measured = {}; try { measured = JSON.parse(fs.readFileSync(path.join(__dirname, "city_settlements_extra.json"), "utf8")); } catch (e) { /* not measured yet */ }
  const out = {};
  const boardPage = readLines("port_valen/radiant/notice_board.txt").join("\n");
  Object.keys(SETTLEMENTS).forEach(id => {
    const def = SETTLEMENTS[id];
    // The shared notice board page names its settlement by hand (nb_town_id), so the Town list works while the player reads the board.
    const boardFile = def.services.board && def.services.board.steps.slice(-1)[0][2];
    if (boardFile && readLines(boardFile).some(l => /notice_board nb_read/.test(l)) && boardPage.indexOf('*set nb_town "' + id + '"') < 0) throw new Error("settlement " + id + " has no line in notice_board.txt nb_town_id (the Town list would not work from its notice board)");
    SERVICES.forEach(s => { if (!def.services[s] || !def.services[s].steps || !def.services[s].steps.length) throw new Error("settlement " + id + " has no " + s + " (every settlement needs a notice board, an inn and a way out)"); });
    // files: the place files, the hub's file and every file a route passes through
    const files = new Set([def.hubFile].concat(def.files));
    servicesOf(def).forEach(s => def.services[s].steps.forEach(st => files.add(st[2])));
    const home = homeLevels(def, def.files.concat([def.hubFile]));
    const keys = new Set();
    files.forEach(f => {
      const stepsHere = [];
      servicesOf(def).forEach(s => def.services[s].steps.forEach(st => { if (st[2] === f && !stepsHere.some(x => x[0] === st[0] && x[1] === st[1])) stepsHere.push([st[0], st[1], !!st[3]]); }));
      applyFile(id, def, f, stepsHere, def.files.indexOf(f) >= 0 || f === def.hubFile ? home : null, !!opts.dry);
    });
    const services = servicesOf(def).map(s => {
      def.services[s].steps.forEach(st => keys.add(st[0] + ":" + st[1]));
      if (s !== "leave" && s !== "lot" && !def.services[s].seen) throw new Error("settlement " + id + " " + s + " has no seen flag (the Town card greys it until the player has been there)");
      return { id: s, name: def.services[s].name, seen: def.services[s].seen || "", show: def.services[s].show || "", lock: def.services[s].lock || "", lockReason: def.services[s].lockReason || "", done: def.services[s].done, steps: def.services[s].steps.map(st => st[0] + ":" + st[1]), stepMin: (measured[id] && measured[id][s]) ? measured[id][s] : def.services[s].steps.map(() => 0) };
    });
    out[id] = { name: def.name, keys: Array.from(keys), services: services };
  });
  return out;
}

module.exports = { run: run, SETTLEMENTS: SETTLEMENTS, SERVICES: SERVICES, servicesOf: servicesOf };

if (require.main === module) {
  const res = run({ dry: process.argv.indexOf("--dry") >= 0 });
  console.log("gen_city_settlements: " + Object.keys(res).length + " settlements, three services each" + (process.argv.indexOf("--dry") >= 0 ? " (dry run)" : "; hidden copies written"));
}
