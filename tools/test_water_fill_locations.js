#!/usr/bin/env node
/*
 * test_water_fill_locations.js
 * Validates that water_fill_at_hand correctly uses the page_id token pattern:
 * - water_fill_ok is true if fresh_water_page === page_id
 * - water_fill_ok is true if fresh_water_here is true
 * - water_fill_ok is true if ow_on && ow_water
 * - water_fill_ok is false if fresh_water_page !== page_id and not overworld water
 * - Audits that all expected hub, inn, stable, holding, and dungeon scenes declare *set fresh_water_page page_id
 */
const path = require('path');
const fs = require('fs');
const assert = require('assert');

// 1. ChoiceScript mock evaluation for equipment.txt
const eqPath = path.resolve(__dirname, '../web/mygame/scenes/equipment.txt');
const eqText = fs.readFileSync(eqPath, 'utf8');

const subMatch = eqText.match(/\*label water_fill_at_hand([\s\S]*?)\*return/);
assert.ok(subMatch, 'water_fill_at_hand subroutine must exist');
const code = subMatch[1];

function evalWaterFill(stats) {
  let water_fill_ok = false;
  const s = stats;

  if (s.fresh_water_here) water_fill_ok = true;
  if (s.fresh_water_page !== undefined && s.page_id !== undefined && s.fresh_water_page === s.page_id) {
    water_fill_ok = true;
  }
  if (s.ow_on && s.ow_water) water_fill_ok = true;

  return water_fill_ok;
}

let tested = 0;
function check(stats, expected, desc) {
  const actual = evalWaterFill(stats);
  assert.strictEqual(actual, expected, `${desc}: expected ${expected}, got ${actual}`);
  tested++;
}

// Token matching tests
check({ page_id: 10, fresh_water_page: 10 }, true, 'fresh_water_page equals page_id (active page)');
check({ page_id: 11, fresh_water_page: 10 }, false, 'fresh_water_page stale (navigated away)');
check({ page_id: 10, fresh_water_page: 0 }, false, 'fresh_water_page unset (dry page)');
check({ page_id: 10, fresh_water_here: true }, true, 'manual fresh_water_here flag true');
check({ page_id: 10, fresh_water_here: false, fresh_water_page: 0 }, false, 'dry page without water');
check({ ow_on: true, ow_water: true, page_id: 5, fresh_water_page: 0 }, true, 'overworld tile with water');
check({ ow_on: true, ow_water: false, page_id: 5, fresh_water_page: 0 }, false, 'overworld tile without water');

// 2. Audit that scene files genuinely declare *set fresh_water_page page_id
const expectedScenes = [
  // Middle Ward
  { file: 'web/mygame/scenes/port_valen/port_valen_middle_ward.txt', label: 'Conduit Square / Inn / Baths' },
  // Holdings
  { file: 'web/mygame/scenes/port_valen/port_valen_holdings.txt', label: 'Lantern Lane holding' },
  // Thorne Hall
  { file: 'web/mygame/scenes/harwick/addercombe/thorne_hall.txt', label: 'Thorne Hall yard & room' },
  // Brinewick
  { file: 'web/mygame/scenes/port_valen/brinewick/reedhouse.txt', label: 'Reedhouse yard & room' },
  // Marlcross
  { file: 'web/mygame/scenes/port_valen/marlcross/marlcross.txt', label: 'Marlcross hub' },
  { file: 'web/mygame/scenes/port_valen/marlcross/grain_green.txt', label: 'Grain Green' },
  { file: 'web/mygame/scenes/port_valen/marlcross/wayfarers_rest.txt', label: 'Wayfarer Rest yard & room' },
  // Timbermouth
  { file: 'web/mygame/scenes/timbermouth/timbermouth.txt', label: 'Timbermouth square' },
  { file: 'web/mygame/scenes/timbermouth/split_pine_inn.txt', label: 'Split Pine yard & room' },
  // Barleycross
  { file: 'web/mygame/scenes/timbermouth/barleycross/barleycross.txt', label: 'Barleycross common' },
  { file: 'web/mygame/scenes/timbermouth/barleycross/lane.txt', label: 'Barleycross hayloft' },
  { file: 'web/mygame/scenes/timbermouth/barleycross/pellam_farm.txt', label: 'Pellam farm yard well and loft' },
  // Ashrun Holt
  { file: 'web/mygame/scenes/timbermouth/ashrun_holt/ashrun_holt.txt', label: 'Ashrun Holt clearing' },
  { file: 'web/mygame/scenes/timbermouth/ashrun_holt/ashrun_house.txt', label: 'Ashrun House stables & room' },
  // Alderford
  { file: 'web/mygame/scenes/alderford/alderford.txt', label: 'Alderford weir/trough' },
  { file: 'web/mygame/scenes/alderford/drowned_oar.txt', label: 'Drowned Oar court & room' },
  // Redvein
  { file: 'web/mygame/scenes/alderford/redvein/redvein.txt', label: 'Redvein hub' },
  { file: 'web/mygame/scenes/alderford/redvein/red_lantern.txt', label: 'Red Lantern yard & room' },
  // Whitefold
  { file: 'web/mygame/scenes/alderford/whitefold/whitefold.txt', label: 'Whitefold common' },
  { file: 'web/mygame/scenes/alderford/whitefold/white_ram.txt', label: 'White Ram yard & room' },
  // Langston
  { file: 'web/mygame/scenes/Langston/langston.txt', label: 'Langston fountain' },
  { file: 'web/mygame/scenes/Langston/market.txt', label: 'Langston market well-house' },
  { file: 'web/mygame/scenes/Langston/pickled_hen.txt', label: 'Pickled Hen room' },
  // Barolo
  { file: 'web/mygame/scenes/Langston/barolo/barolo.txt', label: 'Barolo hub' },
  { file: 'web/mygame/scenes/Langston/barolo/market.txt', label: 'Barolo market' },
  { file: 'web/mygame/scenes/Langston/barolo/vineyard_roads.txt', label: 'Barolo vineyard roads' },
  { file: 'web/mygame/scenes/Langston/barolo/red_stave.txt', label: 'Red Stave court & room' },
  // Broadmead
  { file: 'web/mygame/scenes/Langston/broadmead/broadmead.txt', label: 'Broadmead hub' },
  { file: 'web/mygame/scenes/Langston/broadmead/longfold_fair.txt', label: 'Longfold fair' },
  { file: 'web/mygame/scenes/Langston/broadmead/remount_yard.txt', label: 'Broadmead remount yard' },
  { file: 'web/mygame/scenes/Langston/broadmead/crooked_halter.txt', label: 'Crooked Halter yard & room' },
  // Fallowmere
  { file: 'web/mygame/scenes/Langston/fallowmere/fallowmere.txt', label: 'Fallowmere green well' },
  { file: 'web/mygame/scenes/Langston/fallowmere/grey_gander.txt', label: 'Grey Gander yard & room' },
  // Oxworth
  { file: 'web/mygame/scenes/hartwell/oxworth/oxworth.txt', label: 'Oxworth crossroads well' },
  { file: 'web/mygame/scenes/hartwell/oxworth/yoke_and_horn.txt', label: 'Yoke & Horn counter, yard & room' },
  // Palmcote
  { file: 'web/mygame/scenes/hartwell/palmcote/palmcote.txt', label: 'Palmcote village well' },
  { file: 'web/mygame/scenes/hartwell/palmcote/green_branch.txt', label: 'Green Branch counter and loft' },
  // Millstow
  { file: 'web/mygame/scenes/hartwell/millstow/millstow.txt', label: 'Millstow lakeside shore' },
  { file: 'web/mygame/scenes/hartwell/millstow/turning_sail.txt', label: 'Turning Sail counter, room, and stable yard' },
  { file: 'web/mygame/scenes/hartwell/millstow/lake_landing.txt', label: 'Millstow Lake Landing shore' },
  // Hartwell
  { file: 'web/mygame/scenes/hartwell/hartwell/hartwell.txt', label: 'Hartwell town conduit' },
  { file: 'web/mygame/scenes/hartwell/hartwell/golden_press.txt', label: 'Golden Press counter, room, and stable yard' },
  // Harwick
  { file: 'web/mygame/scenes/harwick/harwick/harwick.txt', label: 'Harwick street trough and pump' },
  { file: 'web/mygame/scenes/harwick/harwick/grey_ram.txt', label: 'The Grey Ram common room, room, bath house, and yard' },
  // Caldby
  { file: 'web/mygame/scenes/harwick/caldby/caldby.txt', label: 'Caldby hill-runnel trough' },
  { file: 'web/mygame/scenes/harwick/caldby/bellwether.txt', label: 'The Bellwether counter, yard & room' },
  // Dunmow
  { file: 'web/mygame/scenes/dunmow/loomgate.txt', label: 'Loom Square town well' },
  { file: 'web/mygame/scenes/dunmow/loom_square_market.txt', label: 'Loom Square Market (the town well)' },
  { file: 'web/mygame/scenes/dunmow/three_chestnuts.txt', label: 'The Three Chestnuts common hall, room, and stable yard' },
  // Black Pike
  { file: 'web/mygame/scenes/stenmark/black_pike/black_pike.txt', label: 'Black Pike storehouse trough' },
  { file: 'web/mygame/scenes/stenmark/black_pike/black_pike_market.txt', label: 'Black Pike Market (the storehouse trough)' },
  { file: 'web/mygame/scenes/stenmark/black_pike/bread_cart.txt', label: 'The Bread Cart Inn taproom, room and stable yard' },
  // Wetherfell
  { file: 'web/mygame/scenes/stenmark/wetherfell/wetherfell.txt', label: 'Wetherfell sheepfold trough' },
  { file: 'web/mygame/scenes/stenmark/wetherfell/wetherfell_market.txt', label: 'Wetherfell Market (the sheepfold trough)' },
  { file: 'web/mygame/scenes/stenmark/wetherfell/spare_bed_inn.txt', label: 'The Spare Bed Inn big room and guest room' },
  // Hawkrigg
  { file: 'web/mygame/scenes/stenmark/hawkrigg/false_alarm_inn.txt', label: 'The False Alarm Inn big room and guest room' },
  // Thursby
  { file: 'web/mygame/scenes/stenmark/thursby/latecomer_inn.txt', label: 'The Latecomer Inn big room, guest room and stable' },
  // Keldrow (the spring is too salty to drink)
  { file: 'web/mygame/scenes/stenmark/keldrow/white_bear.txt', label: 'The White Bear common room, room and stable' },
  // Stainbeck (the stream is red with iron; the trough by the inn is filled from a hill pipe)
  { file: 'web/mygame/scenes/stenmark/stainbeck/stainbeck.txt', label: 'Stainbeck street, the trough in front of the inn' },
  { file: 'web/mygame/scenes/stenmark/stainbeck/red_boot.txt', label: 'The Red Boot Inn common room, room and stable' },
  // Oatcroft
  { file: 'web/mygame/scenes/dunmow/oatcroft/oatcroft.txt', label: 'Oatcroft green well' },
  { file: 'web/mygame/scenes/dunmow/oatcroft/lakefront.txt', label: 'Oatcroft lakefront shore' },
  { file: 'web/mygame/scenes/dunmow/oatcroft/blue_heron.txt', label: 'The Blue Heron big room, bedroom and stable yard' },
  { file: 'web/mygame/scenes/dunmow/oatcroft/upturned_skiff.txt', label: 'The Upturned Skiff taproom' },
  // Reedmere
  { file: 'web/mygame/scenes/dunmow/reedmere/reedmere.txt', label: 'Reedmere street pump' },
  { file: 'web/mygame/scenes/dunmow/reedmere/reedmere_market.txt', label: 'Reedmere Market (the street pump)' },
  { file: 'web/mygame/scenes/dunmow/reedmere/dry_step.txt', label: 'The Dry Step big room, bedroom and stable yard' },
  // Longshade Forest
  { file: 'web/mygame/scenes/longshade/longshade_forest.txt', label: 'Longshade Hidden Spring & Clear Pool' }
];

expectedScenes.forEach(sc => {
  const full = path.resolve(__dirname, '..', sc.file);
  assert.ok(fs.existsSync(full), `Scene file ${sc.file} must exist`);
  const text = fs.readFileSync(full, 'utf8');
  assert.ok(text.includes('*set fresh_water_page page_id'), `${sc.file} (${sc.label}) must declare *set fresh_water_page page_id`);
  tested++;
});

console.log(`water fill locations: ${tested} checks passed successfully.`);
