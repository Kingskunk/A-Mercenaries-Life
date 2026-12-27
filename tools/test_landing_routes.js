// Exercise return choices and page breaks with the real ChoiceScript renderer.
// A test may start at a bare menu, but every subsequent menu needs fresh text.
const { play } = require('./scripted_play');
const farm = 'timbermouth/barleycross/pellam_farm';
const chapter = 'Langston/wolves_of_langston_chapter_';
const horse = { has_horse: true };
const cases = [
  ['overworld/valen_reach_alyndra', 'aly_topic_pitch', 'Decline the venture;Reconsider', {}, 'mid', 'extends her slender right hand'],
  ['overworld/valen_reach_alyndra', 'aly_resume', '', {aly_checkpoint: 'the_deal'}, 'mid', 'split what we find'],
  ['overworld/valen_reach_alyndra', 'aly_resume', '', {aly_quest_stage: 'declined'}, 'mid', 'Have you changed your mind'],
  ...[false, true].map(day2 => ['forts/carrowmark_watch', 'adc_dw_pryce_tells', 'do my best',
    {adc_dw_pryce_day: true, adc_dw_day2: day2}, 'mid', day2 ? 'Hew and Bennet' : 'Gault blue']),
  ...[[true, false], [false, true], [false, false]].map(([hostile, respect]) =>
    ['harwick/esthorpe/six_miles_east', 'bolt', '',
      {eth_sme_kellan_hostile: hostile, eth_sme_kellan_respect: respect}, 'mid', 'Kellan']),
  ...['high', 'low'].map(roll => ['Langston/barolo/red_stave', 'ba_rs_talk_menu',
    'Ask Odalie quietly', {ba_sc_stage: 2}, roll, 'Odalie']),
  ...[true, false].map(met => ['Langston/fallowmere/grey_gander', 'fm_gg_talk_menu',
    'Ask Ione', {fm_bell_stage: 1, met_piers_weller: met}, 'mid', 'Ione sets a mug']),
  ...['Push the heaviest', 'Make up the cot', 'Light the stove'].map(job =>
    ['port_valen/simeon_penn', 'sp_shop_menu', job, {}, 'mid', 'Simeon']),
  [chapter + 1, 'wol_ch1_refuse_warning', 'Reconsider'],
  [chapter + 1, 'wol_ch1_refuse_warning', 'go over the terms'],
  [chapter + 2, 'wol_ch2_tea_assess', 'Stop examining'],
  ...[ 'sage', 'hornwort', 'wolfsbane'].map(p => [chapter + 3, 'wol_ch3_forage_'+p, '']),
  ...['sick', 'night', 'claw'].map(p => [chapter + 3, 'wol_ch3_q_'+p, '', {scrapling_claw: 1}]),
  [chapter + 5, 'wol_ch5_tapestries', 'Step back from'],
  [chapter + 5, 'wol_ch5_mosaic_menu', 'Leave the sunburst'],
  [chapter + 5, 'wol_ch5_mosaic_end', ''],
  [chapter + 5, 'wol_ch5_room_menu', 'Close the door'],
  [chapter + 5, 'wol_ch5_wardrobe_menu', 'Step back from'],
  ['Langston/roi_grove', 'rg_arrive', 'Look the grove;Leave the patches', {wol_roi_cured: true, campaign_day: 8}],
  ['Langston/roi_grove', 'rg_arrive', 'Look the grove;Step back from the patches', {wol_roi_cured: true, campaign_day: 6}],
  ['alderford/drowned_oar', 'af_oar_stable_yard', 'Go back down', horse],
  ['timbermouth/ashrun_holt/ashrun_house', 'ah_inn_stables', 'Cross back', horse],
  ['timbermouth/split_pine_inn', 'tm_inn_yard', 'Step down;Step back out', horse],
  ['timbermouth/workshops', 'tm_works_bowyer', 'Step back out'],
  ['timbermouth/market', 'tm_market_ground', 'Settle up'],
  ['port_valen/port_valen', 'fish_climax_hub', 'Step back from'],
  ['port_valen/port_valen_civic_heights', 'pv_ch_cath_vey_heal', '', {gold: 0, silver: 0, copper: 0}],
  ['port_valen/port_valen_dredge_end', 'cut_shrine_page', 'Leave them', {shroud_seen: true, shroud_start_day: 1, campaign_day: 1}],
  ['prologue/alderford', 'ch_letters_of_credit', 'Step back'],
  ['prologue/alderford', 'ch_bounty_board', 'Step back'],
  ['prologue/alderford', 'granary_inquire_quest', 'Fifteen copper'],
  [farm, 'pf_business_menu', 'Talk over the stock;Have Merel sell;Keep the stock;Back to the rest', {pf_cow: 1}],
  [farm, 'pf_menu', 'Take some of the farm;enough for now', {pf_held: 20, pf_hens: 12}],
  ...[ 'worked half', 'weedy half', 'Ruddock', 'Back to the rest'].map(p => [farm, 'pf_sow_menu', p, {pf_f2_state: 'cleared', pf_fields: 3}]),
  [farm, 'pf_hands_menu', 'Back to the rest'],
  [farm, 'pf_buildings_menu', 'Back to the rest'],
  [farm, 'pf_clear_self', '', {pf_f2_half: true}],
  [farm, 'pf_clear_self', '']
];

// Exercise the actual loot option guards as well as both destination menus.
for (const [label, items, initial] of [
  ['ab_menu', ['salt', 'oil', 'shortsword'], {ab_brigands: 'dead'}],
  ['ab_r1_menu', ['spear', 'handaxe', 'shortsword', 'prybar', 'rope', 'shovel'],
    {ab_inner: 'dead', ab_lackeys_fell_in_hall: true}]
]) {
  for (let mask = 0; mask < 2 ** items.length; mask++) {
    const stats = {...initial};
    items.forEach((item, i) => { stats['ab_took_' + item] = !(mask & (1 << i)); });
    cases.push(['ruins/ashstone_barrow', label, mask ? 'Go through' : '', stats]);
  }
}

let failures = 0;
for (const [scene, label, picks, stats = {}, rand = 'mid', expected] of cases) {
  const result = play({
    scene, label, preset: 'Vanguard Line Fighter', weather: 'Clear', time: 'Morning',
    stats: { ...stats }, steps: picks ? picks.split(';').map(pick => ({ pick })) : [],
    rand, refresh: true, requireNoDeadSpace: true
  });
  const errors = [...result.errors, ...result.deadSpace, ...result.refreshDiffs];
  let needsText = false;
  let lastText = '';
  for (const event of result.events) {
    if (event.type === 'prose' && event.text.trim()) {
      needsText = false;
      lastText = event.text;
    }
    if (scene === 'ruins/ashstone_barrow' && !picks && event.type === 'menu' &&
        event.options.some(option => option.startsWith('Go through'))) errors.push('Empty loot pile offered');
    if (event.type === 'menu' && needsText) errors.push('No text before ' + event.options[0]);
    if (event.type === 'menu' || event.type === 'page_break') needsText = true;
  }
  if (expected && !lastText.includes(expected)) errors.push('Missing return text: ' + expected);
  if (result.status !== 'menu') errors.push(result.status);
  if (errors.length) {
    failures++;
    console.error(label, picks, errors);
  }
}
console.log(cases.length + ' landing routes, ' + failures + ' failures');
if (failures) process.exitCode = 1;
