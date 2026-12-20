#!/usr/bin/env node
// Isolated Chrome profile and synthetic registrations. No live saves or game files are changed.
"use strict";
const fs = require("node:fs"), path = require("node:path"), os = require("node:os");
const { spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const chrome = process.env.CHROME_PATH || (process.platform === "win32"
  ? "C:/Program Files/Google/Chrome/Application/chrome.exe" : "google-chrome");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "service-test-"));
const read = name => fs.readFileSync(path.join(__dirname, "../web/mygame", name), "utf8");

function exercise() {
  const get = s => document.querySelector(s);
  const click = s => get(s).click();
  function check(ok, message) { if (!ok) throw Error(message); }
  function set(el, value) {
    el.value = value;
    el.dispatchEvent(new Event("input", {bubbles:true}));
  }
  try {
    window.stats = { has_hall_insignia:true, campaign_day:9 };
    InventoryPanel.open();
    click('[data-cat="documents"]');
    click('[data-item="hall_insignia"]');
    const open = () => click('[data-act="service"]');
    open();
    check(!get(".svc-list button"), "unregistered authorities");
    click('[data-record="exit"]');
    Insignia.register(stats,"gault");
    Insignia.register(stats,"scales");
    stats.hall_jobs_gault=19;
    stats.bty1_alive=true;
    Insignia.bountyPaid(stats,"gault",1);
    Insignia.incident(stats,"gault","bounty_bribe");
    const before=JSON.stringify(stats);
    for (const width of [980,360]) {
      get("#inventory").style.width=width+"px";
      open();
      const pane=get(".inv-service");
      const search=get(".svc-filters input"), region=get(".svc-filters select");
      const order=get(".svc-filters select:last-child"), list=get(".svc-list");
      check(list.children.length===62,"registration count");
      check(pane.scrollWidth<=pane.clientWidth,"directory overflow");
      set(region,"Western Vale");
      check(list.children.length===1,"region");
      set(region,"");
      for(const key of ["tier","credits","day","name"]){
        set(order,key);
        check(list.firstChild.dataset.record===(key==="name"?"demo0":"gault"),"sort "+key);
      }
      set(search,"nothing matches");
      check(!list.children.length,"empty result");
      set(search,"PROVEN");
      check(list.children.length===1,"rank");
      set(search,"house gau");
      click('[data-record="gault"]');
      const detail=get(".svc-detail").innerText;
      check(detail.includes("Bounty board · 1") && detail.includes("Prisoners delivered alive"),"details");
      check(!/bribe/i.test(detail),"private record");
      check(pane.scrollWidth<=pane.clientWidth,"detail overflow");
      click('[data-record="back"]');
      check(search.value==="house gau" && document.activeElement.dataset.record==="gault","return focus");
      set(search,"");
      pane.scrollTop=pane.scrollHeight;
      const top=pane.scrollTop;
      list.lastChild.click();
      click('[data-record="back"]');
      check(top>0 && pane.scrollTop===top,"scroll position");
      click('[data-record="exit"]');
      check(!get(".inv-service") && get('[data-act="service"]'),"return to pack");
    }
    check(JSON.stringify(stats)===before,"inspection changed stats");
    document.body.textContent="SERVICE_UI_OK";
  } catch(e) { document.body.textContent="FAILED "+e.stack; }
}
try {
  const file=path.join(dir,"fixture.html");
  const data=read("inventory-data.js").replace("  function jobsOf",`
  for (var i=0;i<60;i++) REGISTRATIONS["demo"+i]=Object.assign({}, REGISTRATIONS.scales, {
    government:"Authority "+i, region:"District "+(i%5), jobs:"test_jobs_"+i
  });
  function jobsOf`);
  fs.writeFileSync(file,'<!doctype html><meta charset="utf-8"><style>'+read("theme.css")+read("inventory.css")+
    '</style><body><script>'+data+'</script><script>'+read("inventory.js")+'</script><script>('+exercise+')()</script>');
  const result=spawnSync(chrome,["--headless","--disable-gpu","--no-first-run","--user-data-dir="+path.join(dir,"profile"),
    "--window-size=1280,820","--dump-dom",pathToFileURL(file).href],{encoding:"utf8",windowsHide:true,timeout:30000});
  if (result.error) throw result.error;
  if(result.status || !result.stdout.includes("<body>SERVICE_UI_OK</body>")) throw Error(result.stdout.slice(-700)||result.stderr);
  console.log("Service record UI passed at 980px and 360px with 62 registrations.");
} finally {
  fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:250});
}
