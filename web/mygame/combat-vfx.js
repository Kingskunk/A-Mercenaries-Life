// Read-only battlefield renderer. The attack resolver supplies both sides and the
// mixer's contact time. Never draw from the choice text or consume game randomness.
(function () {
  "use strict";
  const storageKey = "amp_combat_vfx_v1";
  const media = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  const levels = ["full", "reduced", "off"];
  let setting, generation = 0, page, frame, canvas, dirty = false;
  const actions = new Set(), contacts = new Map();
  let strikes = [];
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
    centipede:"fangs", insect:"fangs", mimic:"fangs", burrower:"fangs", lake_jaw:"fangs",
    werewolf:"claws", ghoul:"claws", zombie:"claws", plant:"claws",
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
    if (creatures[a.kind]) return creatures[a.kind];
    if (a.kind === "beast" || a.kind === "monster") return a.damage === "piercing" ? "fangs" : "claws";
    if (/unarmed|fist|bare.hand/.test(id)) return "punch";
    if (/axe|halberd/.test(id)) return "cleave";
    if (/spear|pike|javelin|lance|rapier/.test(id)) return "thrust";
    if (/knife|dagger|stiletto/.test(id)) return "stab";
    if (/hammer|mace|maul|club|staff|flail|sling/.test(id) || a.damage === "bludgeoning") return "smash";
    return a.damage === "piercing" ? "stab" : "slash";
  }
  const slot = key => key.replace(/(\d+)$/, ":$1");
  function strike(s, e) {
    if (page !== s.page_id) {
      actions.clear();
      contacts.clear();
      page = s.page_id;
    }
    if (actions.has(e.key)) return;
    actions.add(e.key);
    if (document.hidden || mode() === "off" || window.BattleHud?.isClassic?.()) return;
    const source = slot(e.actor.key), target = slot(e.victim);
    const start = performance.now() + e.delay, end = start + e.travel;
    if (e.hit && mode() === "full") contacts.set(target, end);
    strikes.push({source, target, start, end, hit:e.hit, ranged:e.ranged, type:style(s,e),
      color:e.actor.side === "enemy" ? "#ff9586" : e.actor.side === "ally" ? "#88dafe" : "#ffce72"});
    dirty = true;
    if (!frame) frame = window.requestAnimationFrame(paint);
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
    strikes = strikes.filter(e => now < e.end + 330);
    const stage = document.getElementById("battleStage"), lane = stage?.querySelector(".stageLane");
    if (!lane || stage.hidden || !strikes.length) {
      if (canvas) canvas.remove();
      canvas = null;
      strikes = [];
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
  function draw(c,e,a,b,now) {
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
    const miss = e.hit ? 0 : up*(b.r+8);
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
    if (dt < 0 || !e.hit) return;
    c.globalAlpha = fade*fade;
    const reach = 1-Math.pow(fade,3), count = /smash|cleave/.test(e.type) ? 10 : 6;
    c.shadowColor = "#ff9945";
    for (let i=0;i<count;i++) {
      c.rotate(2.4);
      const r = 5 + (14+i%4*4)*reach;
      line(c,r,0,r+9*fade,0,1.7,i%2 ? "#ffb458" : bright);
    }
  }
  window.CombatVFX = {strike, clear, mode, setMode, contact, generation:() => generation};
})();
