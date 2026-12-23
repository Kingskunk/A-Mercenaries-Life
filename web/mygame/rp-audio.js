// The narrator chooses actions. Only the game chooses recordings and participant voices.
(function () {
  "use strict";
  const bags = new Map();
  let mix = {}, shots = [], pending = [];
  function draw(key, count, avoid) {
    let bag = bags.get(key);
    if (!bag) bags.set(key, bag = { remaining: [], last: 0 });
    if (!bag.remaining.length) bag.remaining = Array.from({length: count}, (_, i) => i + 1);
    let options = bag.remaining.filter(i => i !== avoid && i !== bag.last);
    if (!options.length) options = bag.remaining.filter(i => i !== avoid);
    if (!options.length) options = bag.remaining = Array.from({length: count}, (_, i) => i + 1).filter(i => i !== avoid);
    const pick = options[Math.floor(Math.random() * options.length)];
    bag.remaining.splice(bag.remaining.indexOf(pick), 1);
    bag.last = pick;
    return pick;
  }
  function gender(value) {
    if (/^(male|man|m)$/i.test(value)) return "male";
    if (/^(female|woman|f)$/i.test(value)) return "female";
    return "";
  }
  const gains = {
    breathing_soft: .095, breathing_heavy: .145, moans_soft: .16, moans_intense: .21,
    moans_muffled: .105, kissing_on: .14, bed_creak_slow: .08, bed_creak_fast: .095,
    bed_squeak_slow: .095, bed_squeak_fast: .105,
    body_slap_slow: .115, body_slap_fast: .13
  };
  const paced = new Set(["bed_creak", "bed_squeak", "body_slap", "kissing"]);
  function apply(saved, cues, cfg, stats, playerVoice) {
    const loops = {}, takes = {}, next = {};
    const previous = saved === true ? {moans: "soft"} : (saved && saved.loops) || {};
    const oldTakes = (saved && saved.takes) || {};
    const npc = gender(cfg.voiceGender), pc = gender(stats.gender);
    let pace = saved && Number.isInteger(saved.pace) ? saved.pace : 0;
    const clamp = n => Math.max(-3, Math.min(3, n));
    const participants = [npc, playerVoice ? pc : ""];
    const moanVoice = { female_moans: "female", male_moans: "male" };
    function change(channel, mode) {
      const voice = moanVoice[channel];
      if (voice && voice !== npc && voice !== pc) return;
      if ((channel === "bed_creak" || channel === "bed_squeak") && !cfg.bedFrame) return;
      if (mode === "off") delete loops[channel];
      else if (gains[(voice ? "moans" : channel) + "_" + mode]) loops[channel] = mode;
    }
    // Older saves used a single channel for all participants.
    if (previous.moans) {
      for (const voice of [npc, pc]) if (voice) change(voice + "_moans", previous.moans);
    }
    for (const channel of Object.keys(previous)) {
      if (channel !== "moans") change(channel, previous[channel]);
    }
    for (const [channel, mode] of cues) {
      if (channel === "pace") pace = mode === "normal" ? 0 : clamp(pace + (mode === "faster" ? 1 : -1));
      else if (channel !== "sfx") change(channel, mode);
      else if (mode === "kiss" || npc) {
        const key = mode === "kiss" ? "kiss" : "gasp_" + npc;
        if (!pending.includes(key)) pending.push(key);
      }
    }
    pace = Object.keys(loops).some(k => paced.has(k)) ? clamp(pace) : 0;
    for (const slot of Object.keys(oldTakes)) if (!slot.startsWith("oral_")) takes[slot] = oldTakes[slot];
    const active = Object.keys(loops).filter(k => !moanVoice[k] || participants.includes(moanVoice[k]));
    const balance = 1 / Math.sqrt(1 + .32 * Math.max(0, active.length - 1));
    for (const channel of active) {
      const voiceFilter = moanVoice[channel];
      const key = (voiceFilter ? "moans" : channel) + "_" + loops[channel];
      const vocal = channel === "breathing" || !!voiceFilter;
      const count = ["kissing_on", "moans_soft", "moans_intense"].includes(key) ? 4 : 3;
      const voices = vocal ? participants.map(v => !voiceFilter || v === voiceFilter ? v : "") : ["shared"];
      let first = 0;
      voices.forEach((voice, i) => {
        if (!voice) return;
        const group = key + (vocal ? "_" + voice : "");
        const slot = group + (i ? "_pc" : "_npc");
        const avoid = i && pc === npc ? first : 0;
        let take = takes[slot];
        if (!Number.isInteger(take) || take < 1 || take > count || take === avoid ||
            (!vocal && previous[channel] !== loops[channel])) {
          take = draw(slot, count, avoid);
        }
        if (!i) first = take;
        takes[slot] = take;
        const weight = voices.filter(Boolean).length === 2 ? (i ? .56 : .83) : 1;
        next["rp_" + group + "_" + take] = {
          rate: paced.has(channel) ? 1 + pace / 10 : 1,
          gain: gains[key] * balance * weight, delay: i ? 350 + Math.random() * 550 : 0
        };
      });
    }
    mix = next;
    return {loops, takes, pace};
  }
  function tick(base, volume) {
    shots = shots.filter(el => !el.ended && !el.error);
    for (const el of shots) el.volume = .21 * volume;
    for (const key of pending) {
      if (!base || !volume) continue;
      const el = new Audio(base + "rp_" + key + "_" + draw(key, 4) + ".ogg");
      el.volume = .21 * volume;
      shots.push(el);
      el.play().catch(() => { el.pause(); shots = shots.filter(x => x !== el); });
    }
    pending = [];
  }
  function stop() {
    mix = {};
    for (const el of shots) el.pause();
    shots = [];
    pending = [];
  }
  window.RPAudio = {apply, tick, stop, mix: () => mix};
})();
