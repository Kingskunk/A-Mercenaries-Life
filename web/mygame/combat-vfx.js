// Read-only battlefield renderer. The attack resolver supplies both sides and the
// mixer's contact time. Never draw from the choice text or consume game randomness.
(function () {
  "use strict";
  const storageKey = "amp_combat_vfx_v1";
  const media = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  const levels = ["full", "reduced", "off"];
  let setting, generation = 0, page, frame, canvas, dirty = false;
  const actions = new Set(), contacts = new Map();
  let strikes = [], reports = [], replayPage;
  try { setting = localStorage.getItem(storageKey); } catch (_) {}
  function mode() {
    return levels.includes(setting) ? setting : media && media.matches ? "reduced" : "full";
  }
  function clear() {
    generation++;
    dirty = false;
    if (frame) window.cancelAnimationFrame(frame);
    frame = null;
    strikes = [];
    reports = [];
    contacts.clear();
    if (canvas) canvas.remove();
    canvas = null;
    const layer = document.getElementById("stageFx");
    if (layer) layer.replaceChildren();
  }
  function apply() {
    clear();
    document.documentElement.dataset.combatFx = mode();
  }
  function setMode(value) {
    if (!levels.includes(value)) return;
    setting = value;
    try { localStorage.setItem(storageKey, value); } catch (_) {}
    apply();
  }
  if (media && media.addEventListener) media.addEventListener("change", apply);
  document.addEventListener("visibilitychange", () => { if (document.hidden) clear(); });
  apply();

  const creatures = {
    canine:"fangs", fox:"fangs", rat:"fangs", snake:"fangs", spider:"fangs",
    centipede:"fangs", insect:"fangs", mimic:"fangs", burrower:"fangs", lake_jaw:"fangs", leucrotta:"fangs",
    werewolf:"claws", troll:"claws", ghoul:"claws", zombie:"claws", plant:"claws",
    boar:"tusks", elk:"tusks", stirge:"stab", frog:"thrust", frost_giant:"smash", colossus:"smash"
  };
  function style(s, e) {
    const a = e.actor, id = e.thrown ? String(s.combat_throw_id) : a.id;
    if (e.thrown) return /axe/.test(id) ? "handaxe" : /hammer/.test(id) ? "hammer" :
      /spear|javelin/.test(id) ? "javelin" : "knife";
    if (e.ranged) return /crossbow/.test(id) ? "bolt" : /sling/.test(id) ? "stone" :
      /javelin|thrown/.test(id) ? "javelin" : "arrow";
    if (e.sidearm) {
      const damage = s["combat_" + a.side + a.i + "_sidearm_dmg_type"];
      return damage === "bludgeoning" ? "smash" : damage === "slashing" ? "slash" : "stab";
    }
    if (e.special && a.profile && a.damage === "bludgeoning") return "smash";
    if (creatures[a.kind]) return creatures[a.kind];
    if (a.kind === "beast" || a.kind === "monster") return a.damage === "piercing" ? "fangs" : "claws";
    if (/unarmed|fist|bare.hand/.test(id)) return "punch";
    if (/axe|halberd/.test(id)) return "cleave";
    if (/spear|pike|javelin|lance|rapier/.test(id)) return "thrust";
    if (/knife|dagger|stiletto/.test(id)) return "stab";
    if (/hammer|mace|maul|club|staff|flail|sling|torch/.test(id) || a.damage === "bludgeoning") return "smash";
    return a.damage === "piercing" ? "stab" : "slash";
  }
  const slot = key => key.replace(/(\d+)$/, ":$1");
  const labels = {
    critical:["CRITICAL","#ff9583"], miss:["MISS","#ede2d0"], dodge:["DODGED","#b4edf5"],
    shield:["SHIELD","#89cdff"], block:["BLOCKED","#ffdb88"], ward:["WARD","#a6dcff"],
    mirror:["MIRROR IMAGE","#cbb4ff"], inspired:["INSPIRED","#ffe6a6"],
    immune:["IMMUNE","#cbd4df"], resisted:["RESISTED","#9ad8ff"], vulnerable:["VULNERABLE","#ffd471"],
    saved:["SAVED","#9cf0c4"], broken:["CONCENTRATION LOST","#e0acff"]
  };
  function resume(s) {
    clear();
    actions.clear();
    replayPage = s.page_id;
  }
  function ready(s) {
    if (!s.combat_engaged || s.combat_engaged === "false" || replayPage === s.page_id ||
        document.hidden || mode() === "off" || window.BattleHud?.isClassic?.()) return false;
    replayPage = undefined;
    if (page !== s.page_id) {
      actions.clear();
      contacts.clear();
      page = s.page_id;
    }
    return true;
  }
  function schedule() {
    dirty = true;
    if (!frame) frame = window.requestAnimationFrame(paint);
  }
  function missReason(s, target, roll) {
    if (roll.mirror) return "mirror";
    const gap = Number(roll.dc) - Number(roll.total);
    if (roll.nat1 || !(gap > 0) || !target) return "miss";
    if (gap <= Number(roll.inspiration)) return "inspired";
    if (target.shield && gap <= 5) return "shield";
    if (target.side === "player") {
      if (target.dodging && gap <= 5) return "dodge";
      if ((s.shield_equipped === true || s.shield_equipped === "true") &&
          gap <= Math.max(1,Number(s.shield_ac)||0)) return "block";
    }
    return "miss";
  }
  // Damage packets arrive before the attack hook. Keep one notice per distinct
  // result per recipient and page, then align it to the incoming strike.
  function playerMiss(s) {
    const enemy = "enemy" + s.combat_atk_vs_enemy;
    result(s, enemy, missReason(s, {shield:s["combat_"+enemy+"_shield_on"]},
      {dc:s.check_dc, total:s.check_total}));
  }
  function result(s, prefix, kind, at, type) {
    if (!ready(s) || !labels[kind]) return;
    const id = prefix.replace(/^combat_/, "").replace(/_$/, "");
    const target = id === "player" ? "player:0" : slot(id);
    if (!/^(player|ally|enemy):\d+$/.test(target)) return;
    const existing = reports.find(r => r.page === page && r.target === target && r.kind === kind && r.type === type);
    if (existing) {
      if (at && !existing.bound) { existing.at = at; existing.bound = true; }
      return;
    }
    reports.push({page, target, kind, type, at:at ?? contacts.get(target) ?? performance.now()+120});
    schedule();
  }
  function defense(s, prefix, index, immune, resist, vulnerable, type) {
    if (!immune && !!resist === !!vulnerable) return;
    result(s, index > 0 ? "enemy"+index : prefix, immune ? "immune" : resist ? "resisted" : "vulnerable", undefined, type);
  }
  function critical(key) {
    return reports.some(r => r.page === page && r.target === key && r.kind === "critical");
  }
  // Each resolved recipient gets its own event. Volley ordinals distinguish
  // successive darts/rays on one target without replaying on a HUD rebuild.
  const magic = {
    magic_missile:["dart","#bf91ff"], scorching_ray:["ray","#ff792f"],
    eldritch_blast:["blast","#ab79ff"], fire_bolt:["ember","#ff8a34"],
    ray_of_frost:["frost","#83e2ff"], shocking_grasp:["arc","#adeaff"],
    witch_bolt:["arc","#938aff"], chill_touch:["shade","#6cf5d0"],
    toll_the_dead:["bell","#87cabe"], vicious_mockery:["echo","#ed92d9"],
    dissonant_whispers:["echo","#ff84bd"], poison_spray:["spray","#b0eb64"],
    ray_of_sickness:["ray","#96df49"], acid_splash:["splash","#c5f844"],
    burning_hands:["fan","#ff8a30"], thunderwave:["wave","#aadaff"],
    fireball:["sun","#ff7229"], hellish_rebuke:["pillar","#ff503b"],
    shatter:["shards","#8ce4ff"], arms_of_hadar:["tendrils","#d18bfe"],
    ice_shard:["spear","#a8efff"], ice_knife:["shards","#a8efff"],
    heat_metal:["pillar","#ffae45"], cloud_of_daggers:["knives","#ddeaff"],
    hail_of_thorns:["shards","#b8d875"], booming_blade:["wave","#9fd0ff"],
    ray_of_enfeeblement:["ray","#9a6cd0"],
    // Conditions (2026-12-19): each settles on the target, the player's casts and NPCs' alike.
    hold_person:["sigil","#e3c66b"], blindness:["mist","#4a3f5c"], bane:["sigil","#8a6a9c"],
    faerie_fire:["motes","#c9a2ff"], hideous_laughter:["notes","#ffcf6b"], sleep:["mist","#aab8ff"],
    // 2B: healing, wards, movement, battlefield control and class features.
    healing_word:["motes","#9ef08a"], cure_wounds:["motes","#c4f58c"], potion:["motes","#ffd27a"],
    second_wind:["motes","#ffe08a"], false_life:["motes","#b7a3d9"],
    shield:["barrier","#8fd3ff"], blade_ward:["barrier","#dbe6f2"], absorb_elements:["barrier","#ffc27a"],
    arcane_ward:["barrier","#a9c8ff"], mage_armor:["barrier","#a9b9ff"], agathys:["barrier","#9fe6ff"],
    misty_step:["mist","#dfe8f2"], invisibility:["mist","#cfd8e6"], expeditious_retreat:["aura","#cfeeb0"],
    blur:["phantoms","#b9c9ff"], mirror_image:["phantoms","#cbb4ff"],
    web:["strands","#ece6da"], web_launch:["strands","#ece6da"], grease:["sheen","#8f8040"],
    rage:["aura","#ff4a3a"], action_surge:["aura","#ffd36b"], heroic_surge:["aura","#ffe9a0"], bardic_inspiration:["notes","#ffe6a6"],
    hex:["sigil","#b06cff"], hunters_mark:["sigil","#9be37a"]
  };
  // Effects that settle on a token rather than strike it. They linger a little longer.
  const lingering = {motes:900, barrier:760, mist:820, phantoms:760, strands:900, sheen:950, aura:820, notes:950, sigil:900};
  // Scene hooks pass either slot keys ("enemy2", "player0") or stat prefixes ("combat_enemy2_").
  const norm = k => { k = String(k).replace(/^combat_/, "").replace(/_$/, ""); return k === "player" ? "player0" : k; };
  const elements = {acid:"#c5f844",cold:"#89e7ff",fire:"#ff7938",lightning:"#b6acff",poison:"#9ee36e",thunder:"#82bfff"};
  function spell(s,id,caster,victim,opt={}) {
    caster = norm(caster); victim = norm(victim || caster);
    // The player's orb takes the element they picked; an NPC's the one npc_orb_pick chose (combat_npc_orb_element).
    const orb = caster === "player0" ? s.combat_orb_element : s.combat_npc_orb_element;
    const spec = id === "chromatic_orb" ? ["orb",elements[orb] || "#d8a5ff"] : magic[id];
    if (!spec || !ready(s)) return;
    const life = lingering[spec[0]];
    const burst = opt.burst ?? (life ? true : undefined);
    const source = slot(caster), target = slot(victim), index = opt.index || 0;
    const key = [source,id,target,index].join("/");
    if (actions.has(key)) return;
    actions.add(key);
    const start = performance.now() + (opt.delay || 0);
    const end = start + (opt.travel || (burst && life ? 120 : 300));
    const hit = opt.hit !== false;
    const blocked = opt.blocked || (!hit && opt.roll && !s.is_nat_1 && s["combat_"+victim+"_shield_on"] &&
      s.check_dc > s.check_total && s.check_dc-s.check_total <= 5);
    if (mode() === "full") {
      if (hit) contacts.set(target,end);
      for (const r of reports) {
        if (r.page === page && r.target === target && !r.bound) { r.at=end; r.bound=true; }
      }
    }
    if (blocked) result(s,victim,"shield",end);
    strikes.push({source,target,start,end,hit,blocked,index,save:opt.save,burst,life,
      spell:id,type:spec[0],color:spec[1]});
    schedule();
  }
  function strike(s, e) {
    if (!ready(s)) return;
    if (actions.has(e.key)) return;
    actions.add(e.key);
    const source = slot(e.actor.key), target = slot(e.victim);
    const start = performance.now() + e.delay, end = start + e.travel;
    if (e.hit && mode() === "full") {
      contacts.set(target, end);
      for (const r of reports) {
        if (r.page === page && r.target === target && !r.bound) { r.at = end; r.bound = true; }
      }
    }
    if (e.outcome) result(s,e.victim,e.outcome,end);
    strikes.push({source, target, start, end, hit:e.hit, ranged:e.ranged, type:style(s,e),
      blocked:e.outcome === "block" || e.outcome === "shield", parry:e.parry,
      color:e.actor.side === "enemy" ? "#ff9586" : e.actor.side === "ally" ? "#88dafe" : "#ffce72"});
    schedule();
  }
  function contact(key) {
    const time = contacts.get(key);
    contacts.delete(key);
    return time ? Math.max(1, time - performance.now()) : 0;
  }
  // Re-read the medals while animating. Hovering, scrolling and changing targets
  // can all replace or move the tokens between release and impact.
  function medal(stage, key, box, z) {
    const el = stage.querySelector('.stageToken[data-link="' + key + '"] .stageMedal');
    if (!el) return;
    const r = el.getBoundingClientRect(), tile = el.closest(".stageToks").getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (!r.width || x < box.left || x > box.right || y < tile.top || y > tile.bottom) return;
    return {x:(x-box.left)/z, y:(y-box.top)/z, r:r.width/(2*z)};
  }
  function paint(now) {
    frame = null;
    if (dirty) {
      dirty = false;
      document.dispatchEvent(new Event("combat-strike"));
    }
    strikes = strikes.filter(e => now < e.end + (e.life || 330));
    const stage = document.getElementById("battleStage"), lane = stage?.querySelector(".stageLane");
    reports = reports.filter(r => now < r.at + 1200);
    if (!lane || stage.hidden || (!strikes.length && !reports.length)) {
      if (canvas) canvas.remove();
      canvas = null;
      strikes = [];
      reports = [];
      contacts.clear();
      return;
    }
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "combatStrikes";
      canvas.setAttribute("aria-hidden","true");
      canvas.style.cssText = "position:fixed;pointer-events:none;z-index:6";
      document.body.appendChild(canvas);
    }
    const box = lane.getBoundingClientRect(), z = window.UI_ZOOM || 1;
    const w = box.width/z, h = box.height/z, d = Math.min(3, (window.devicePixelRatio || 1)*z);
    Object.assign(canvas.style, {left:box.left/z+"px", top:box.top/z+"px", width:w+"px", height:h+"px"});
    if (canvas.width !== Math.ceil(w*d)) canvas.width = Math.ceil(w*d);
    if (canvas.height !== Math.ceil(h*d)) canvas.height = Math.ceil(h*d);
    const c = canvas.getContext("2d");
    if (!c) return clear();
    c.setTransform(d,0,0,d,0,0);
    c.clearRect(0,0,w,h);
    for (const e of strikes) {
      if (now < e.start) continue;
      const a = medal(stage,e.source,box,z), b = medal(stage,e.target,box,z);
      if (!a || !b) continue;
      c.save();
      draw(c,e,a,b,now);
      c.restore();
    }
    const occupied = [];
    for (const r of reports) {
      if (now < r.at) continue;
      const b = medal(stage,r.target,box,z);
      if (!b) continue;
      if (r.kind === "dodge" && !r.moved && mode() === "full") {
        r.moved = true;
        stage.querySelector('.stageToken[data-link="' + r.target + '"]').classList.add("justDodged");
      }
      feedback(c,r,b,now-r.at,occupied,w);
    }
    frame = window.requestAnimationFrame(paint);
  }

  const tau = 2*Math.PI, clamp = n => Math.max(0, Math.min(1,n));
  function line(c,x,y,u,v,width,color) {
    c.beginPath(); c.moveTo(x,y); c.lineTo(u,v);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  }
  function ring(c,r,color,width) {
    c.beginPath(); c.arc(0,0,r,0,tau);
    c.lineWidth = width; c.strokeStyle = color; c.stroke();
  }
  function blade(c,x,y,length,width,bend,color) {
    c.beginPath(); c.moveTo(x,y);
    c.quadraticCurveTo(x+length*.55,y+bend-width,x+length,y);
    c.quadraticCurveTo(x+length*.48,y+bend+width,x,y);
    c.fillStyle = color; c.fill();
  }
  function missile(c,type,t) {
    const bolt = type === "bolt", spin = type === "handaxe" || type === "hammer";
    const len = bolt ? 19 : type === "javelin" ? 42 : type === "knife" ? 15 : 29;
    const tail = c.createLinearGradient(-len-22,0,0,0);
    tail.addColorStop(0,"#ffd38a00"); tail.addColorStop(1,"#ffdb94cc");
    line(c,-len-22,0,0,0,3,tail);
    c.shadowColor = "#150900"; c.shadowBlur = 3;
    if (type === "stone") {
      c.fillStyle = "#ffe8bc"; c.beginPath(); c.arc(0,0,4,0,tau); c.fill();
    } else if (spin) {
      c.rotate(t*tau*1.45);
      line(c,-11,0,9,0,3,"#ce9054");
      const head = type === "hammer" ? "M3 -8H11V8H3Z" : "M4 -3L11 -4L14 8Q8 12 0 8Z";
      c.fillStyle = "#eaf5ff"; c.fill(new Path2D(head));
    } else {
      line(c,-len,0,0,0,bolt ? 3 : 2,"#edbe75");
      if (type === "arrow" || bolt) {
        for (const sign of [-1,1]) line(c,-len,sign*3,-len+7,0,2,"#ffedcc");
      }
      c.fillStyle = "#f3fbff";
      c.fill(new Path2D(type === "knife" ? "M-10 -3L5 0L-10 3Z" : "M-6 -4L4 0L-6 4L-4 0Z"));
    }
  }
  function feedback(c,r,b,age,occupied,w) {
    const [label,color] = labels[r.kind];
    const text = r.type ? r.type.toUpperCase() + " \u00b7 " + label : label;
    const full = mode() === "full", p = clamp(age/440);
    c.save();
    if (full && p < 1) {
      c.save();
      c.translate(b.x,b.y);
      c.shadowColor = color; c.shadowBlur = 6; c.globalAlpha = 1-p;
      if (r.kind === "block" || r.kind === "shield" || r.kind === "ward") {
        const shield = new Path2D("M0 -20 L17 -14 L16 1 Q15 13 0 22 Q-15 13 -16 1 L-17 -14 Z");
        c.fillStyle = color+"47"; c.fill(shield);
        c.strokeStyle = color; c.lineWidth = 2.5; c.stroke(shield);
      } else if (r.kind === "critical" || r.kind === "vulnerable") {
        const count = r.kind === "critical" ? 12 : 8;
        for (let i=0;i<count;i++) {
          c.rotate(tau/count);
          const radius = b.r+12*p;
          line(c,radius,0,radius+(i%2 ? 10 : 19)*(1-p),0,3,color);
        }
      } else if (r.kind === "broken") {
        for (let i=0;i<6;i++) {
          c.rotate(tau/6);
          c.beginPath(); c.arc(14*p,0,b.r+3,-.39,.39);
          c.strokeStyle = color; c.lineWidth = 3; c.stroke();
        }
      } else if (r.kind !== "miss" && r.kind !== "dodge" && r.kind !== "saved") {
        ring(c,b.r+4+(r.kind === "immune" ? 14*p : 4*p),color,2);
      }
      c.restore();
    }
    // Keep badges away from the damage numbers. Fill rows above the medal,
    // moving sideways only when neighbouring recipients share a row.
    c.font = "bold 11px Segoe UI, sans-serif";
    const width = Math.ceil(c.measureText(text).width)+14;
    const ideal = Math.max(1,Math.min(w-width-1,b.x-width/2));
    const choices = [ideal];
    for (const o of occupied) choices.push(o.x-width-3,o.x+o.width+3);
    choices.sort((l,r) => Math.abs(l-ideal)-Math.abs(r-ideal));
    let x, y = Math.max(21,b.y-b.r-23);
    for ( ; y>=1; y-=20) {
      x = choices.find(left => left>=1 && left+width<w &&
        occupied.every(o => left>=o.x+o.width+2 || left+width+2<=o.x || Math.abs(y-o.y)>=20));
      if (x !== undefined && (x === ideal || y<21)) break;
    }
    if (x === undefined) { c.restore(); return; }
    occupied.push({x,y,width});
    c.globalAlpha = clamp((1200-age)/260);
    c.fillStyle = "#110e0bf5"; c.fillRect(x,y,width,18);
    c.fillStyle = color; c.fillRect(x,y+17,width,1);
    c.textAlign = "center"; c.fillText(text,x+width/2,y+13);
    c.restore();
  }
  function drawSpell(c,e,a,b,now) {
    const dt=now-e.end, t=clamp((now-e.start)/(e.end-e.start));
    const p=clamp(dt/(e.life || 330)), fade=1-p, type=e.type, light="#fff9ed";
    const miss=!e.hit && !e.blocked && !e.save;
    const dx=b.x-a.x, dy=b.y-a.y-(miss ? b.r+10 : 0);
    const d=Math.hypot(dx,dy), angle=Math.atan2(dy,dx), up=dx<0 ? 1 : -1;
    c.translate(a.x,a.y);
    c.shadowBlur=7;
    c.shadowColor=e.color;
    c.lineCap="round";
    if (mode()==="reduced") {
      if (dt>0) c.translate(dx,dy);
      c.globalAlpha=fade;
      ring(c, (dt>0 ? b.r : a.r)+3,e.color,2);
      return;
    }
    if (!e.burst && dt<0) {
      c.globalAlpha=.8*(1-t);
      ring(c,a.r+2+t*6,e.color,2);
    }
    c.rotate(angle);
    // All paths use local coordinates from the caster to the actual medal.
    // Keep a visible curve even for adjacent tokens on the same tile.
    const curve = type==="dart" ? (e.index%2 ? -1 : 1)*(18+e.index%3*6) :
      type==="splash" || type==="sun" ? 18 : 0;
    const pathY = f => up*curve*4*f*(1-f);
    if (!e.burst && dt < 120) {
      c.save();
      c.globalAlpha=clamp(1-dt/120);
      const x=t*d, y=pathY(t);
      if (type==="arc" || type==="blast") {
        const tick=Math.floor(now/44), n=Math.max(6,Math.ceil(d/23));
        const points=[];
        for (let i=0;i<=n;i++) {
          const f=i/n;
          points.push([x*f,Math.sin(f*Math.PI)*Math.sin(i*71+tick*36)*9]);
        }
        for (const width of [type==="blast"?9:5,1.6]) {
          c.beginPath();
          for (const [u,v] of points) c.lineTo(u,v);
          c.lineWidth=width;
          c.strokeStyle=width>2 ? e.color+"a8" : type==="blast" ? "#321854" : light;
          c.stroke();
        }
        for (let i=2;i<n;i+=4) {
          const [u,v]=points[i];
          line(c,u,v,u+11,v*2+7,1,e.color);
        }
      } else if (type==="ray" || type==="frost") {
        const offset=(e.index%3-1)*4;
        line(c,0,offset,x,0,7,e.color+"75");
        line(c,0,offset,x,0,2.5,light);
        for(let i=1;i<=8;i++) {
          const f=(i*.13+t)%1;
          line(c,x*f,Math.sin(i*32)*6,x*f+5,0,1.5,e.color);
        }
      } else if (type==="fan" || type==="spray") {
        const spread=10+15*t;
        const g=c.createLinearGradient(0,0,x||1,0);
        g.addColorStop(0,e.color+"15"); g.addColorStop(.8,e.color+"bd"); g.addColorStop(1,e.color+"00");
        c.fillStyle=g;
        c.beginPath();c.moveTo(0,0);c.lineTo(x,-spread);c.lineTo(x,spread);c.fill();
        for(let i=0;i<15;i++) {
          const f=(t+i*.137)%1, v=spread*f*Math.sin(42*i);
          line(c,x*f,v,x*f+6,v+Math.cos(i)*4,2,i%3?e.color:light);
        }
      } else if (type==="wave" || type==="echo" || type==="bell") {
        for(let i=0;i<3;i++) {
          const r=d*(t-i*.14);
          if(r<=0) continue;
          const arc=Math.min(1,32/r);
          c.beginPath(); c.arc(0,0,r,-arc,arc);
          c.strokeStyle=i===1 ? light:e.color; c.lineWidth=2.5; c.stroke();
        }
      } else if(type==="tendrils" || type==="shade") {
        for(let i=-1;i<=1;i++) {
          c.beginPath();c.moveTo(0,0);
          c.bezierCurveTo(x*.4,36*i,x*.68,-24*i,x,i*6);
          c.strokeStyle=i===0 ? "#31243f":e.color; c.lineWidth=i===0?6:2; c.stroke();
        }
      } else if(type==="knives" || type==="pillar" || type==="shards") {
        c.translate(d,0);c.rotate(-angle+t*1.5);
        for(let i=0;i<6;i++) {
          c.rotate(tau/6);
          if(type==="knives") blade(c,13,-9,19,4,0,light);
          else line(c,0,28-12*t,0,25-12*t,2,e.color);
        }
      } else {
        for(let i=10;i>0;i--) {
          const f=Math.max(0,t-i*.032), g=Math.max(0,t-(i-1)*.032);
          c.globalAlpha=clamp(1-dt/120)*(11-i)/10;
          line(c,d*f,pathY(f),d*g,pathY(g),1+(10-i)*.65,e.color);
        }
        c.translate(x,y);
        if(type==="spear") {
          blade(c,-23,0,30,7,0,e.color);
          line(c,-15,0,5,0,1,light);
        } else {
          const size=type==="sun"?11:type==="orb"?8:type==="dart"?4:6;
          c.fillStyle=light;c.beginPath();c.arc(0,0,size*.7,0,tau);c.fill();
          ring(c,size,e.color,2.5);
          if(type==="orb") ring(c,size+4,e.color,1);
        }
      }
      c.restore();
    }
    if(dt<0 || miss) return;
    c.translate(d,0);c.rotate(-angle);
    if(e.life) return settle(c,e,b,p,now,light);
    c.globalAlpha=fade*fade;
    if(e.blocked || !e.hit) {
      ring(c,b.r+5+p*5,e.blocked?"#91dcff":e.color,3);
      return;
    }
    const wide=/^(sun|shards|wave|pillar|splash|bell)$/.test(type);
    const radius=5+(wide?34:19)*(1-fade*fade);
    if(wide || type==="orb") ring(c,radius,e.color,2.5);
    if(type==="pillar") {
      for(let i=-3;i<=3;i++) line(c,i*4,14,i*3,-15-(i%2?4:14)*p,3,e.color);
    }
    const count=wide?14:8;
    for(let i=0;i<count;i++) {
      c.rotate(tau/count);
      const r=radius*(i%2 ? .7 : 1);
      if(type==="frost" || type==="shards" || type==="knives") blade(c,r-5,0,14,4,0,i%2?light:e.color);
      else line(c,r,0,r+8*fade,0,2,i%3?e.color:light);
    }
  }
  // Lingering effects, centred on the recipient's medal. p runs 0..1 over e.life.
  function settle(c,e,b,p,now,light) {
    const type=e.type, color=e.color, r=b.r, rise=1-Math.pow(1-p,2);
    const swell=clamp(p/.18), fade=clamp((1-p)/.4);
    c.globalAlpha=fade;
    if(type==="motes") {
      ring(c,r+3+5*swell,color+"80",2);
      for(let i=0;i<12;i++) {
        const f=clamp(p*1.3-i*.025), x=Math.sin(i*2.4)*r*.95+Math.sin(now/160+i)*2, y=r*.6-(r*1.7+20)*f;
        if(f<=0||f>=1) continue;
        c.globalAlpha=fade*Math.sin(f*Math.PI);
        c.fillStyle=i%3 ? color : light;
        c.beginPath(); c.arc(x,y,i%4 ? 1.8 : 2.6,0,tau); c.fill();
      }
    } else if(type==="barrier") {
      const R=(r+6)*(.82+.18*swell);
      c.fillStyle=color+"2e";
      c.beginPath(); c.arc(0,0,R,0,tau); c.fill();
      ring(c,R,color,2.2);
      c.globalAlpha=fade*.7;
      for(let i=0;i<6;i++) {
        const a=i*tau/6+p*.6, u=Math.cos(a)*R, v=Math.sin(a)*R;
        line(c,u*.55,v*.55,u,v,1,light);
      }
      c.globalAlpha=fade*(1-swell)*.9;
      ring(c,R+6*swell,light,1.5);
    } else if(type==="mist") {
      for(let i=0;i<8;i++) {
        const a=i*tau/8+p*1.2*(i%2?1:-1), d=r*(.25+.9*rise), s=r*(.45+.5*rise);
        c.globalAlpha=fade*.5;
        c.fillStyle=i%2 ? color+"70" : light+"55";
        c.beginPath(); c.ellipse(Math.cos(a)*d,Math.sin(a)*d*.7,s,s*.6,a,0,tau); c.fill();
      }
    } else if(type==="phantoms") {
      for(const side of e.spell==="mirror_image" ? [-1,1,0] : [-1,1]) {
        const off=side*(5+r*.9*rise), lift=side===0 ? -r*.7*rise : 0;
        c.globalAlpha=fade*.55;
        c.fillStyle=color+"38";
        c.beginPath(); c.arc(off,lift,r,0,tau); c.fill();
        ring(c,r,color,1.5);
      }
    } else if(type==="strands") {
      const R=(r+16)*(.35+.65*swell), spokes=8;
      c.strokeStyle=light; c.lineWidth=1.2;
      for(let i=0;i<spokes;i++) {
        const a=i*tau/spokes+.2;
        line(c,0,0,Math.cos(a)*R,Math.sin(a)*R,1.2,i%2 ? color : light);
      }
      for(const k of [.35,.62,.9]) {
        c.beginPath();
        for(let i=0;i<=spokes;i++) {
          const a=i*tau/spokes+.2, sag=i%2 ? .9 : 1;
          c.lineTo(Math.cos(a)*R*k*sag,Math.sin(a)*R*k*sag);
        }
        c.strokeStyle=color; c.lineWidth=1; c.stroke();
      }
    } else if(type==="sheen") {
      const W=(r*1.3)*(.3+.7*swell), y=r*.75;
      c.fillStyle=color+"8a";
      c.beginPath(); c.ellipse(0,y,W,W*.3,0,0,tau); c.fill();
      c.globalAlpha=fade*.8;
      c.beginPath(); c.ellipse(-W*.25+W*.5*p,y-W*.06,W*.35,W*.07,0,0,tau);
      c.fillStyle="#fff4c8aa"; c.fill();
    } else if(type==="aura") {
      ring(c,r+3+3*swell,color,2.5);
      for(let i=0;i<16;i++) {
        const a=i*tau/16, flick=.5+.5*Math.sin(now/55+i*1.7), len=(6+10*flick)*swell;
        const u=Math.cos(a), v=Math.sin(a);
        line(c,u*(r+3),v*(r+3),u*(r+3+len),v*(r+3+len)-len*.4,2,i%3 ? color : light);
      }
    } else if(type==="notes") {
      ring(c,r+4,color+"90",1.5);
      for(let i=0;i<3;i++) {
        const f=clamp(p*1.25-i*.12), x=(i-1)*r*.8, y=-r*.3-(r+18)*f;
        if(f<=0||f>=1) continue;
        c.globalAlpha=Math.sin(f*Math.PI);
        c.fillStyle=color; c.beginPath(); c.ellipse(x,y,3,2.2,-.4,0,tau); c.fill();
        line(c,x+2.6,y,x+2.6,y-10,1.4,color);
        line(c,x+2.6,y-10,x+6,y-7,1.4,color);
      }
    } else if(type==="sigil") {
      c.rotate(p*1.6);
      const R=(r+7)*(.7+.3*swell);
      ring(c,R,color,1.8);
      c.globalAlpha=fade*.85;
      for(let i=0;i<6;i++) {
        c.rotate(tau/6);
        line(c,R-4,0,R+4,0,2,i%2 ? light : color);
      }
      c.beginPath();
      for(let i=0;i<=3;i++) c.lineTo(Math.cos(i*tau/3-Math.PI/2)*R*.72,Math.sin(i*tau/3-Math.PI/2)*R*.72);
      c.strokeStyle=color; c.lineWidth=1.4; c.stroke();
    }
  }
  function draw(c,e,a,b,now) {
    if (e.spell) return drawSpell(c,e,a,b,now);
    const dt = now-e.end, t = clamp((now-e.start)/(e.end-e.start)), fade = 1-clamp(dt/330);
    const angle = Math.atan2(b.y-a.y,b.x-a.x), dist = Math.hypot(b.x-a.x,b.y-a.y);
    const reduced = mode() === "reduced", bright = "#fff6dc";
    c.translate(a.x,a.y);
    c.shadowColor = e.color; c.shadowBlur = 6;
    if (dt <= 0) {
      c.globalAlpha = .84;
      ring(c,a.r+3,e.color,2);
      if (!reduced) {
        c.rotate(angle);
        // A short advancing chevron keeps the attacker visible in a crowded tile.
        const x = a.r + 4 + Math.min(9,dist*.13)*Math.sin(t*Math.PI);
        for (const sign of [-1,1]) line(c,x-5,sign*5,x,0,2,bright);
      }
    }
    if (reduced) return;
    if (dt > 0) c.rotate(angle);
    // The local Y axis reverses for shots travelling left. Miss just above
    // the medal in either direction, without straying into the next tile.
    const up = b.x < a.x ? 1 : -1;
    const miss = e.hit || e.blocked || e.parry ? 0 : up*(b.r+8);
    if (e.ranged && dt < 65) {
      const f = e.type === "bolt" ? clamp((t-.28)/.72) : t;
      const arc = up*Math.min(dist*.08, e.hit ? 22 : 12)*(e.type === "bolt" ? .18 : 1);
      if (f > 0) {
        c.save();
        c.translate(dist*f,miss*f+arc*4*f*(1-f));
        c.rotate(Math.atan2(miss+4*arc*(1-2*f),dist));
        c.globalAlpha = 1-clamp(dt/65);
        missile(c,e.type,f);
        c.restore();
      }
    }
    c.translate(dist,miss);
    if (!e.ranged && dt >= -105) {
      const p = clamp((dt+105)/140);
      c.save();
      c.globalAlpha = fade*(e.hit ? 1 : .46);
      c.scale(Math.min(1.15,b.r/15), Math.min(1.15,b.r/15));
      const steel = "#e3f5ff";
      switch (e.type) {
        case "fangs":
        case "tusks":
          c.rotate(-angle);
          for (const sign of [-1,1]) {
            c.save(); c.scale(sign,sign);
            const y = (1-p)*13;
            c.fillStyle = bright;
            c.fill(new Path2D("M-15 -"+(16+y)+" q15 -7 30 0 l-5 16 -3 -12 q-7 -3 -14 0 l-3 12Z"));
            c.restore();
            if (e.type === "tusks") break;
          }
          break;
        case "claws":
          c.rotate(-.82);
          for (let i=-1;i<=1;i++) blade(c,-23+3*i,i*7,47*p,4,6,bright);
          break;
        case "smash":
        case "punch":
          if (dt < 0) blade(c,-32+18*p,0,20,9,0,bright);
          else ring(c,5+clamp(dt/230)*(e.type === "smash" ? 28 : 16),bright,3*fade);
          break;
        case "thrust":
        case "stab": {
          const len = e.type === "stab" ? 39 : Math.min(95,dist+10);
          blade(c,-len+18*p,0,len,5,0,steel);
          break;
        }
        default: {
          const heavy = e.type === "cleave";
          c.rotate(heavy ? 1.04 : -.65);
          c.translate(-26,-6);
          blade(c,0,0,54*p,heavy ? 13 : 8,heavy ? 10 : 19,steel);
          blade(c,4,6,43*p,3,20,e.color);
        }
      }
      c.restore();
    }
    if (dt < 0) return;
    if (e.parry) {
      c.globalAlpha = fade;
      c.rotate(-angle);
      for (const side of [-1,1]) line(c,-14,side*14,14,-side*14,3,"#e5f5ff");
    }
    if (!e.hit && !e.parry && !e.blocked) return;
    c.globalAlpha = fade*fade;
    const reach = 1-Math.pow(fade,3), count = /smash|cleave/.test(e.type) ? 10 : 6;
    c.shadowColor = "#ff9945";
    for (let i=0;i<count;i++) {
      c.rotate(2.4);
      const r = 5 + (14+i%4*4)*reach;
      line(c,r,0,r+9*fade,0,1.7,i%2 ? "#ffb458" : bright);
    }
  }
  window.CombatVFX = {strike, spell, clear, resume, mode, setMode, contact, critical, result, defense, missReason, playerMiss, generation:() => generation};
})();
