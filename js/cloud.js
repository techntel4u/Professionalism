"use strict";
/* ================= SAVING TO THE COLLEGE ACCOUNT =================
   Progress is kept in this browser and, when it can be, in the college's own records, so a learner can carry on
   from any computer where they're signed in to their college Google account. The completion record is saved the
   same way, as soon as the certificate is ready.

   How it works: the college Apps Script (apps-script/Code.gs) only lets in people signed in to a college account.
   The course talks to it through a hidden frame. The script knows who is signed in, so a learner can only ever
   load or save their own progress. It answers by posting a short message back to this page.
   If the browser blocks this (some browsers block sign-in inside frames), nothing breaks: progress stays in this
   browser, and the certificate page shows the "Save to my college record" button instead. */
var Cloud=(function(){
  var EP=(window.COURSE_CONFIG && COURSE_CONFIG.credentialEndpoint)||"", COURSE="PP";
  var waiting={}, saveTimer=null, frameN=0, status="";
  /* Nothing is saved to the college until this computer has loaded what's there, so a new computer can
     never overwrite a learner's saved place with an empty one. */
  var ready=false;   /* status: "", "saving", "saved", "local" */
  function on(){ return !!EP && typeof GOOGLE_MODE!=="undefined" && GOOGLE_MODE && !!state.email; }
  function ref(){ return Math.random().toString(36).slice(2,10); }
  function frame(){
    var f=document.createElement("iframe"); f.name="cwcFrame"+(++frameN);
    f.setAttribute("aria-hidden","true"); f.tabIndex=-1; f.title="College records";
    f.style.cssText="position:absolute;width:1px;height:1px;border:0;left:-9999px;top:0";
    document.body.appendChild(f); return f;
  }
  function wait(r, ms, done){
    var f=null, t=setTimeout(function(){ delete waiting[r]; done(null); cleanup(); }, ms);
    function cleanup(){ if(f && f.parentNode) f.parentNode.removeChild(f); }
    waiting[r]=function(d){ clearTimeout(t); delete waiting[r]; done(d); setTimeout(cleanup,500); };
    return function(fr){ f=fr; };
  }
  window.addEventListener("message",function(e){
    var host=""; try{ host=new URL(e.origin).hostname; }catch(x){}
    if(!/(^|\.)googleusercontent\.com$|(^|\.)script\.google\.com$/.test(host)) return;
    var d=e.data; if(!d || typeof d!=="object" || !d.cwc || !waiting[d.ref]) return;
    waiting[d.ref](d);
  });
  function post(payload, r){
    var f=frame(), form=document.createElement("form");
    form.method="post"; form.action=EP; form.target=f.name; form.style.display="none";
    var i=document.createElement("input"); i.type="hidden"; i.name="data"; i.value=JSON.stringify(payload);
    form.appendChild(i); document.body.appendChild(form); form.submit(); form.remove();
    return f;
  }
  function show(s){
    status=s; var el=document.getElementById("syncNote"); if(!el) return;
    el.textContent = s==="saved" ? "✓ Saved to your college account. You can carry on from any college computer."
      : s==="saving" ? "Saving…"
      : s==="local" ? "Saved on this computer only. To carry on somewhere else, use this computer, or try again later." : "";
  }
  /* Get this learner's saved place from the college. If it's newer than what's in this browser, use it.
     The college keeps only the latest save for each learner and course. */
  function load(email, done){
    /* A new sign-in (perhaps a different learner on a shared computer): nothing is saved until their own
       saved place has been checked, and any save still waiting from the last learner is dropped. */
    ready=false; clearTimeout(saveTimer); saveTimer=null;
    if(!EP || !email){ done(false); return; }
    var r=ref(), keyBase=saveKey(email);
    var attach=wait(r, 9000, function(d){
      if(!d || d.error){ done(false); return; }
      ready=true;
      if(!d.data){ done(true, false); return; }
      var saved; try{ saved=JSON.parse(d.data); }catch(x){ done(false); return; }
      if(!saved || !saved.profile){ done(true, false); return; }
      var here=fetchSaved(keyBase), at=Number(saved._at)||0;
      /* A record made a moment ago on this computer has no level yet, so the saved one wins. */
      var blank = here && !here.level && saved.profile.level;
      if(here && !blank && (Number(here._at)||0) >= at){ done(true, false); return; }
      store(keyBase, saved.profile);
      done(true, true);
    });
    var f=frame(); attach(f);
    f.src=EP+(EP.indexOf("?")<0?"?":"&")+"action=load&course="+COURSE+"&ref="+r;
  }
  /* The Professionalism Programme keeps everything for a learner in one record. */
  function snapshot(){
    return {_at:Date.now(), level:state.level||"", profile:fetchSaved(saveKey())};
  }
  /* Save at most every two minutes while the learner works, straight away when they finish a module,
     and when they leave the page. Each save replaces the last one. */
  var lastSave=0, EVERY=120000;
  function save(now){
    if(!on() || !ready) return;
    if(!now && saveTimer) return;                       /* a save is already due */
    clearTimeout(saveTimer);
    var wait_ = now ? 50 : Math.max(5000, EVERY-(Date.now()-lastSave));
    saveTimer=setTimeout(function(){
      saveTimer=null; lastSave=Date.now();
      var r=ref(); show("saving");
      var attach=wait(r, 15000, function(d){ show(d && !d.error ? "saved" : "local"); });
      attach(post({action:"progress", course:COURSE, ref:r, data:snapshot()}, r));
    }, wait_);
  }
  /* Signing out: send this learner's latest place now, before the next learner signs in. */
  function flush(){
    if(!on() || !ready || !saveTimer) return;
    clearTimeout(saveTimer); saveTimer=null; lastSave=Date.now();
    var r=ref(), f=post({action:"progress", course:COURSE, ref:r, data:snapshot()}, r);
    setTimeout(function(){ if(f && f.parentNode) f.parentNode.removeChild(f); }, 15000);
  }
  /* Leaving or hiding the page: send the latest place without waiting for an answer. */
  function leaving(){
    if(!on() || !ready || !saveTimer || !navigator.sendBeacon) return;
    clearTimeout(saveTimer); saveTimer=null; lastSave=Date.now();
    try{ navigator.sendBeacon(EP, JSON.stringify({action:"progress", course:COURSE, ref:"beacon", data:snapshot()})); }catch(x){}
  }
  document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden") leaving(); });
  window.addEventListener("pagehide",leaving);
  /* Save the completion record. done(true) once the college has it. */
  function record(json, done){
    if(!EP){ done(false); return; }
    var r=ref(), d=JSON.parse(json); d.embed=true; d.ref=r;
    var attach=wait(r, 15000, function(m){ done(!!(m && m.cwc==="recorded" && !m.error)); });
    attach(post(d, r));
  }
  return {load:load, save:save, flush:flush, record:record, show:show, status:function(){ return status; }, on:on};
})();
