"use strict";
/* ================= STATE AND SAVING ================= */
function freshState(){
  return {sector:null, level:null, name:"", email:"", personCode:"", current:0, pos:{}, done:{}, picks:{},
    reflections:{}, stretch:{}, pledges:[], quizScore:null, quizAnswers:{}, quizAttempts:0,
    quizForm:0, qcDone:{}, selfStart:{}, selfEnd:{},
    readAloud:false, coreIn:false, completedOn:"", completedISO:"", credentialId:"", credentialSent:false, recorded:false,
    work:{}, byLevel:{}, cv:2};
}
var state = freshState();
var SAVE_BASE = "professionalism-programme-v4";
/* Google sign-in is on when a client ID is set in js/config.js. */
var GOOGLE_MODE = !!(window.COURSE_CONFIG && COURSE_CONFIG.googleClientId) &&
  (COURSE_CONFIG.signIn !== "test" || /[?&]signin=test\b/.test(location.search));
function allowedDomains(){ return String(COURSE_CONFIG.allowedDomain||"").toLowerCase().split(/[\s,]+/).map(function(d){ return d.replace(/^@/,""); }).filter(Boolean); }
/* Each signed-in account gets its own saved progress, so shared computers don't mix learners up. */
function saveKey(email){ email=(email===undefined?state.email:email)||""; return email ? SAVE_BASE+":"+email.toLowerCase() : SAVE_BASE; }
function store(key,obj){ try{ localStorage.setItem(key, JSON.stringify(obj)); }catch(e){} }
function fetchSaved(key){ try{ return JSON.parse(localStorage.getItem(key)||"null"); }catch(e){ return null; } }
/* Saved in this browser and, when the learner is signed in, to their college account (js/cloud.js),
   so they can carry on from any computer. _at says when, so the newest save wins. */
function saveProgress(){
  if(GOOGLE_MODE && !state.email) return;
  var d={_at:Date.now()}; Object.keys(state).forEach(function(k){ d[k]=state[k]; });
  store(saveKey(), d);
  if(window.Cloud) Cloud.save();
}
function loadProgress(email){
  state=freshState();
  try{
    var raw=localStorage.getItem(saveKey(email)); if(!raw) return false;
    var d=JSON.parse(raw), f=freshState();
    Object.keys(f).forEach(function(k){ if(d[k]!==undefined && d[k]!==null) state[k]=d[k]; });
    if(d.cv===undefined) state.cv=0;
    migrateContent();
    return true;
  }catch(e){ return false; }
}
/* December 2026: the 'Your call' and quick-check answers moved to different places. Saved picks from before would show
   the wrong answer, so they're cleared. Finished modules stay finished. */
function migrateContent(){
  if(state.cv>=2) return;
  ["m2sc1","m2sc2","m3listen","m3email","m5fb","m5team","m7star","m7follow"].forEach(function(id){ delete state.picks[id]; });
  Object.keys(state.picks).forEach(function(k){ if(/^qc-m\d$/.test(k)) delete state.picks[k]; });
  state.cv=2;
}
function hasStarted(){
  return !!(state.sector && state.level && (Object.keys(state.done).length>0 || Object.keys(state.pos).some(function(k){return state.pos[k]>0;}) || state.current>0));
}
/* Each level keeps its own progress, so moving from Year 1 to Year 2 never mixes them up or loses either. */
var LEVEL_KEYS=["current","pos","done","picks","reflections","stretch","pledges","quizScore","quizAnswers","quizAttempts","quizForm","qcDone",
  "selfStart","selfEnd","work","completedOn","completedISO","credentialId","credentialSent","recorded"];
function switchLevel(id){
  if(state.level===id) return;
  var f=freshState(); state.byLevel=state.byLevel||{};
  if(state.level){ var keep={}; LEVEL_KEYS.forEach(function(k){ keep[k]=state[k]; }); state.byLevel[state.level]=keep; }
  var back=state.byLevel[id]||{};
  LEVEL_KEYS.forEach(function(k){ state[k]=back[k]!==undefined ? back[k] : f[k]; });
  delete state.byLevel[id];
  state.level=id; saveProgress();
}
/* Start again: wipe this learner's progress but keep who they are. */
function clearProgress(){
  var keep={name:state.name,email:state.email,personCode:state.personCode};
  try{ localStorage.removeItem(saveKey()); }catch(e){}
  state=freshState(); state.name=keep.name; state.email=keep.email; state.personCode=keep.personCode;
  saveProgress();
}

/* ================= SMALL HELPERS ================= */
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function sector(){ return SECTORS.filter(function(s){return s.id===state.sector;})[0]; }
function levelLabel(){ var l=LEVELS.filter(function(x){return x.id===state.level;})[0]; return l?l.label:""; }
function levelTask(id){
  if(isY2()) return {title:"Stretch yourself", task:STRETCH_Y2[id]||""};
  return (LEVEL_CONTENT[id]||{})[state.level] || (LEVEL_CONTENT[id]||{}).foundation;
}
/* Level 3 Year 2 has its own module titles, timings, outcomes, quick checks and final check. */
function modTitle(i){ var m=MODULES[i]; return (isY2() && MODULE_TITLES_Y2[m.id]) || m.title; }
function modMins(i){ var m=MODULES[i]; return (isY2() && MODULE_MINS_Y2[m.id]) || m.mins; }
function quickChecks(){ return isY2() ? QUICK_CHECKS_Y2 : QUICK_CHECKS; }
function quizForms(){ return isY2() ? QUIZ_FORMS_Y2 : QUIZ_FORMS; }
/* The recording for a quick check. Changed questions (v:2) have new recordings, so old audio never plays over new words. */
function qcClip(i, qi){ var it=(quickChecks()[i]||[])[qi]||{}; return clipPre()+MODULES[i].id+"-check-"+(qi+1)+((!isY2() && it.v)?"-v2":""); }
function sectorBox(html,noLabel){ return '<div class="sector-box">'+(noLabel?'':'<b>In '+esc(sector().label)+':</b>')+html+'</div>'; }
function figure(src,alt,caption){
  return '<figure class="figure"><img src="'+src+'" width="1280" height="720" loading="lazy" alt="'+esc(alt)+'">'
    +'<figcaption>'+caption+'</figcaption></figure>';
}
function flowDiagram(title,intro,steps){
  return '<div class="diagram" role="group" aria-label="'+esc(title)+'"><h3>'+esc(title)+'</h3>'
    +(intro?'<p style="margin:0;color:var(--muted)">'+intro+'</p>':"")
    +'<ol class="flow">'+steps.map(function(st,i){
        return '<li><span class="step-k">Step '+(i+1)+'</span><b>'+esc(st[0])+'</b><p>'+esc(st[1])+'</p></li>';
      }).join("")+'</ol></div>';
}
function audioCard(tag,title,prompt,src,label,transcriptHtml){
  return '<div class="audio-card"><span class="act-tag">'+esc(tag)+'</span><h3>'+esc(title)+'</h3>'
    +'<p>'+prompt+'</p>'
    +'<audio controls preload="none" src="'+src+'" aria-label="'+esc(label)+'"></audio>'
    +'<details><summary>Read the transcript</summary><div class="transcript">'+transcriptHtml+'</div></details></div>';
}

/* ================= SELF-RATING ================= */
function wireSelfRating(boxId,key,onChange){
  var box=$(boxId); if(!box) return;
  box.innerHTML=SELF_HABITS.map(function(h,i){
    var btns=RATE_LABELS.map(function(l,v){
      return '<button type="button" class="rate-btn" data-rate="'+i+'" data-val="'+v+'" aria-pressed="'+(state[key][i]===v)+'">'+l+'</button>';
    }).join("");
    return '<div class="rate-row"><div><b>'+esc(h)+'</b></div><div class="rate-btns" role="group" aria-label="'+esc(h)+'">'+btns+'</div></div>';
  }).join("");
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-rate]"); if(!b) return;
    var i=parseInt(b.getAttribute("data-rate"),10);
    state[key][i]=parseInt(b.getAttribute("data-val"),10);
    Array.prototype.forEach.call(box.querySelectorAll('[data-rate="'+i+'"]'),function(c){
      c.setAttribute("aria-pressed", c===b?"true":"false");
    });
    saveProgress(); if(onChange) onChange();
  });
}
function selfComplete(store){ return SELF_HABITS.every(function(_,i){return store[i]!==undefined;}); }

/* ================= ACTIVITIES ================= */
function picks(id){ if(!state.picks[id] || typeof state.picks[id]!=="object") state.picks[id]={}; return state.picks[id]; }
/* Sort activity: one statement at a time. */
function classifyActivity(id, intro, items){
  return '<div class="activity" data-activity="'+id+'"><p class="act-intro">'+intro+'</p><div class="act-body"></div></div>';
}
function wireClassify(id, items, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  var body=root.querySelector(".act-body");
  function firstOpen(){ var p=picks(id); for(var i=0;i<items.length;i++){ if(p[i]===undefined) return i; } return -1; }
  function summary(){
    var p=picks(id), right=items.filter(function(it,i){ return (p[i]==="pro")===it.pro; }).length;
    body.innerHTML='<div class="result '+(right===items.length?"pass":"ok")+'"><b>You got '+right+' out of '+items.length+'.</b> '
      +(right===items.length?"You got them all right.":"Have a look at the ones you missed below.")+'</div>'
      +'<details class="review"'+(right<items.length?' open':'')+'><summary>See all '+items.length+'</summary>'
      +items.map(function(it,i){ var c=(p[i]==="pro")===it.pro;
        return '<div class="review-item '+(c?"good":"warn")+'"><p><b>'+esc(it.text)+'</b></p><p>'+(it.pro?"Do it. ":"Don't do it. ")+esc(it.why)+'</p></div>'; }).join("")
      +'</details>';
    refreshGate();
  }
  function show(i){
    var it=items[i], v=picks(id)[i];
    body.innerHTML='<p class="q-count">Statement '+(i+1)+' of '+items.length+'</p>'
      +'<div class="q-bar"><span style="width:'+Math.round(i/items.length*100)+'%"></span></div>'
      +'<p class="statement">'+esc(it.text)+'</p>'
      +'<div class="choice-row"><button type="button" class="choice big" data-val="pro"><span aria-hidden="true">✓ </span>Do it</button>'
      +'<button type="button" class="choice big" data-val="not"><span aria-hidden="true">✕ </span>Don\'t do it</button></div>'
      +'<div class="feedback" role="status"></div><div class="inner-next"></div>';
    if(window.Narr) Narr.statement(id,i,body.querySelector(".statement"));
    body.querySelector(".choice-row").addEventListener("click",function(e){
      var b=e.target.closest(".choice"); if(!b || picks(id)[i]!==undefined) return;
      var val=b.getAttribute("data-val"); picks(id)[i]=val; saveProgress();
      var correct=(val==="pro")===it.pro;
      Array.prototype.forEach.call(body.querySelectorAll(".choice"),function(c){ c.disabled=true; });
      b.classList.add(correct?"picked-right":"picked-wrong");
      var fb=body.querySelector(".feedback");
      fb.className="feedback show "+(correct?"good":"warn");
      fb.innerHTML="<b>"+(correct?(it.pro?"Right, do it.":"Right, don't do it."):(it.pro?"Not quite. You should do this.":"Not quite. You shouldn't do this."))+"</b> "+esc(it.why);
      if(window.Narr) Narr.tryitFeedback(id,i,correct,it.pro,fb);
      var last=i===items.length-1;
      body.querySelector(".inner-next").innerHTML='<button type="button" class="btn">'+(last?"See your score":"Next statement")+' →</button>';
      body.querySelector(".inner-next button").addEventListener("click",function(){ var n=firstOpen(); if(n<0){ checkModuleComplete(moduleId); summary(); } else show(n); });
      body.querySelector(".inner-next button").focus();
    });
  }
  var n=firstOpen(); if(n<0) summary(); else show(n);
}
/* Scenario: one question, three options. */
function scenarioActivity(id, situation, options){
  var html='<div class="activity" data-activity="'+id+'"><div class="scenario"><p>'+situation+'</p></div><div class="options">';
  options.forEach(function(o,i){
    html+='<button type="button" class="option" data-opt="'+i+'"><span class="letter">'+"ABCD"[i]+'</span>'+esc(o.text)+'</button>';
  });
  return html+'</div><div class="feedback" role="status"></div></div>';
}
function showScenarioPick(root, options, i){
  Array.prototype.forEach.call(root.querySelectorAll(".option"),function(c){
    c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed","false");
  });
  var btn=root.querySelector('[data-opt="'+i+'"]'); if(!btn) return;
  btn.setAttribute("aria-pressed","true");
  btn.classList.add(options[i].best?"picked-right":"picked-wrong");
  var fb=root.querySelector(".feedback");
  fb.className="feedback show "+(options[i].best?"good":"warn");
  fb.innerHTML="<b>"+(options[i].best?"Good choice.":"Not the best choice.")+"</b> "+esc(options[i].why)
    +(options[i].best?"":" Try another.");
}
function wireScenario(id, options, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  if(typeof state.picks[id]==="number") showScenarioPick(root,options,state.picks[id]);
  root.addEventListener("click",function(e){
    var btn=e.target.closest(".option"); if(!btn) return;
    state.picks[id]=parseInt(btn.getAttribute("data-opt"),10);
    showScenarioPick(root,options,state.picks[id]); saveProgress();
    if(window.Narr) Narr.scenarioFeedback(id,state.picks[id],options[state.picks[id]].best,root.querySelector(".feedback"));
    checkModuleComplete(moduleId); refreshGate();
  });
}

/* ================= MODULE COMPLETION ================= */
var moduleRequirements={};
function activityDone(req){
  if(/^reflect-/.test(req.id)) return !reflectProblem(state.reflections[req.id.slice(8)]);
  if(DOIT_FIELDS[req.id]) return doitDone(req.id);
  var p=state.picks[req.id];
  if(p===undefined) return false;
  if(typeof p==="number") return true;
  return Object.keys(p).length>=req.count;
}
function missingFor(moduleId){
  var miss=[];
  (moduleRequirements[moduleId]||[]).forEach(function(r){ if(!activityDone(r)) miss.push(r.id); });
  if(!state.qcDone[moduleId]) miss.push("qc");
  return miss;
}
function checkModuleComplete(moduleId){
  if(!moduleId || moduleId==="final") return;
  if(missingFor(moduleId).length===0 && !state.done[moduleId]){ state.done[moduleId]=true; saveProgress(); if(window.Cloud) Cloud.save(true); }   /* a finished module goes to the college straight away */
  updateProgress();
}

/* ================= STANDARD SCREENS ================= */
function introScreens(i){
  var m=MODULES[i], o=OUTCOMES[i], t=levelTask(m.id), out=[];
  var outcome=isY2() ? OUTCOMES_Y2[m.id] : (o && o.outcome);
  out.push({t:modTitle(i), clips:isY2()?["y2-"+m.id+"-intro"]:undefined, html:'<p class="point-text">'+RENDER_INTRO[i]+'</p>'
    +(outcome?'<div class="outcome"><b>In this module you will learn to</b> '+esc(outcome)+'</div>':'')
    +'<p class="muted">About '+modMins(i)+' minutes.</p>'});
  if(i<7 && state.level==="foundation" && t && t.glossary){
    out.push({t:"Key words", html:'<div class="glossary">'+t.glossary.map(function(g){
      return '<div><b>'+esc(g[0])+'</b>'+esc(g[1])+'</div>';
    }).join("")+'</div><p class="muted">If you come across any other new words, ask your tutor.</p>'});
  }
  /* Everyone rates themselves at the start of Module 1, whatever the running order. */
  if(i===0) out.push({t:"Before you start: rate yourself", act:"selfStart", clips:["m1-rate-yourself-v2"],
    html:"<p>Be honest. This isn't marked. It's saved with your progress, and it goes in your learning record at the end, which you can choose to share with your tutor. You'll rate yourself again at the end to see what's changed.</p><div id='selfStartBox'></div>",
    wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }});
  return out;
}
function quickCheckScreens(i){
  var id=MODULES[i].id, key=(isY2()?"qcy2-":"qc-")+id;
  return quickChecks()[i].map(function(item,qi){
    return {t:"Check your learning", act:"qc", role:"check", clips:[qcClip(i,qi)], html:'<p class="q-count">Question '+(qi+1)+' of 2</p><p class="q-text">'+esc(item.q)+'</p>'
      +'<div class="options" id="qcBox">'+item.options.map(function(o,oi){
        return '<button type="button" class="option" data-opt="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>'; }).join("")
      +'</div><div class="feedback" role="status" id="qcFb"></div>',
      gate:function(){ return picks(key)[qi]===item.answer; },
      wire:function(){
        function show(oi){
          Array.prototype.forEach.call($("qcBox").querySelectorAll(".option"),function(c){
            c.classList.remove("picked-right","picked-wrong");
            if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===item.answer?"picked-right":"picked-wrong");
          });
          var fb=$("qcFb"); fb.className="feedback show "+(oi===item.answer?"good":"warn");
          fb.innerHTML=oi===item.answer?"<b>Correct.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.";
        }
        if(picks(key)[qi]!==undefined) show(picks(key)[qi]);
        $("qcBox").addEventListener("click",function(e){
          var b=e.target.closest(".option"); if(!b) return;
          var oi=parseInt(b.getAttribute("data-opt"),10); picks(key)[qi]=oi; show(oi);
          if(window.Narr) Narr.checkFeedback(qcClip(i,qi),oi===item.answer,$("qcFb"));
          var all=quickChecks()[i].every(function(it,n){ return picks(key)[n]===it.answer; });
          if(all){ state.qcDone[id]=true; checkModuleComplete(id); }
          saveProgress(); refreshGate();
        });
      }};
  });
}
/* Make it yours: needs a real answer before Next (December 2026). Entry level needs fewer words. */
function reflectMin(){ return state.level==="foundation"?8:12; }
function reflectProblem(v){
  v=String(v||"").trim(); var min=reflectMin();
  var words=v.match(/[A-Za-z\u00C0-\u024F']+/g)||[];
  var real=words.filter(function(w){ return w.length>=2 && /[aeiouy]/i.test(w) && !/(.)\1\1/i.test(w) && !/^(asdf|qwer|zxcv|sdf|jkl)/i.test(w); });
  var uniq={}; real.forEach(function(w){ uniq[w.toLowerCase()]=1; });
  if(!v) return "Write your answer to move on.";
  if(words.length>=min && real.length<min) return "Use real words, so it makes sense to someone reading it.";
  if(real.length<min) return "Write a bit more: at least "+min+" words. You have "+real.length+".";
  if(Object.keys(uniq).length<Math.ceil(min*0.6)) return "Use real words, so it makes sense to someone reading it.";
  return "";
}
/* Do it now (checked, and needed to finish the module) or Make it yours (needed), then the optional stretch task. */
function taskScreens(i, r){
  var id=MODULES[i].id, t=levelTask(id), out=[], prompt=isY2() ? REFLECT_Y2[id] : REFLECT_PROMPTS[id];
  if(r && r.task) out.push(r.task);
  else if(prompt){
    var key="reflect-"+id;
    if(!(moduleRequirements[id]||[]).some(function(q){ return q.id===key; })) (moduleRequirements[id]=moduleRequirements[id]||[]).push({id:key,count:1});
    out.push({t:"Make it yours", act:key, clips:[clipPre()+id+"-make-it-yours"+(isY2()?"-v2":"-v3")], html:'<p class="point-text">'+esc(prompt)+'</p>'
    +(state.level==="foundation"&&t?'<div class="starters"><b>Need a start?</b> '+esc(t.task)+'</div>':'')
    +'<label class="sr" for="reflect_'+id+'">Your answer</label>'
    +'<p class="min-words" id="reflectMin_'+id+'"><b>Write at least '+reflectMin()+' words.</b> It saves as you type and goes in your learning record, which you can choose to share with your tutor.</p>'
    +'<textarea id="reflect_'+id+'" data-reflect="'+id+'" aria-describedby="reflectMin_'+id+' reflectNote_'+id+'" placeholder="Write a few sentences…">'+esc(state.reflections[id]||"")+'</textarea>'
    +'<p class="field-hint" id="reflectNote_'+id+'" aria-live="polite"></p>',
    gate:function(){ return !reflectProblem(state.reflections[id]); },
    wire:function(){
      var el=document.querySelector("[data-reflect]"), note=$("reflectNote_"+id), touched=false;
      function show(){ var p=reflectProblem(el.value); note.textContent=(touched||el.value)&&p?p:(p?"":"✓ Saved in your learning record."); note.classList.toggle("show",!!note.textContent); }
      el.addEventListener("input",function(){ state.reflections[id]=el.value; saveProgress(); show(); refreshGate(); checkModuleComplete(id); });
      el.addEventListener("blur",function(){ touched=true; show(); });
      show();
    }});
  }
  if(state.level!=="foundation" && t && t.task){
    out.push({t:"Stretch yourself (optional)", clips:isY2()?["y2-"+id+"-stretch"]:undefined, html:'<p class="point-text">'+esc(t.task)+'</p>'
      +'<textarea data-stretch="'+id+'" aria-label="Your stretch answer" placeholder="Optional…">'+esc(state.stretch[id]||"")+'</textarea>'
      +'<p class="muted">You can skip this if you want to.</p>',
      wire:function(){ var el=document.querySelector("[data-stretch]"); el.addEventListener("input",function(){ state.stretch[id]=el.value; saveProgress(); }); }});
  }
  return out;
}
function summaryScreen(i){
  var id=MODULES[i].id, list=isY2() ? SUMMARY_Y2[id](sector()) : moduleSummary(id, sector());
  return {t:"What you've learned", role:"summary", clips:isY2()?["y2-"+id+"-what-youve-learned"]:(id==="m6"?["m6-what-youve-learned-v2"]:undefined), html:"<ul class='summary-list'>"
    +list.map(function(x){ return "<li>"+esc(x)+"</li>"; }).join("")+"</ul>"};
}
function completeScreen(i){
  var id=MODULES[i].id;
  return {t:"Module "+(i+1)+" complete", done:true, html:'<div id="completeArea"></div>', wire:function(){
    var miss=missingFor(id), area=$("completeArea");
    if(miss.length){
      area.innerHTML='<p class="point-text">Nearly there. Go back and finish:</p><ul class="checklist">'
        +miss.map(function(x){ return '<li>○ '+esc(ACTIVITY_NAMES[x]||x)+' <button type="button" class="btn secondary small" data-jump="'+x+'">Go there</button></li>'; }).join("")+'</ul>';
      area.addEventListener("click",function(e){
        var b=e.target.closest("[data-jump]"); if(!b) return;
        var x=b.getAttribute("data-jump"), idx=currentScreens.findIndex(function(sc){return sc.act===x;});
        if(idx>=0){ state.pos[id]=idx; renderScreen(); }
      });
      $("nextBtn").hidden=true;
      return;
    }
    var links=(isY2() && LINKS_Y2[id]) || FURTHER_LINKS[i]||[];
    area.innerHTML='<div class="done-badge">✓</div><p class="point-text" style="text-align:center">Well done. You have finished Module '+(i+1)+'.</p>'
      +(links.length?'<div class="more"><b>Want to know more? (optional)</b><ul>'+links.map(function(l){
        return '<li><a href="'+l.url+'" target="_blank" rel="noopener noreferrer">'+esc(l.title)+'</a> <span class="muted">('+esc(l.src)+')</span></li>'; }).join("")+'</ul></div>':'');
  }};
}

/* ================= BUILDING A MODULE'S SCREENS ================= */
var RENDER_INTRO=[];
function buildScreens(i){
  var m=MODULES[i];
  if(m.id==="final") return finalScreens();
  RENDER_MOD=m.id;
  var r=(isY2() && RENDER_Y2[m.id]) ? (window.Y2_MID=m.id, RENDER_Y2[m.id]()) : RENDER[m.id]();
  RENDER_INTRO[i]=r.intro;
  if(r.task && r.task.act && !(moduleRequirements[m.id]||[]).some(function(q){ return q.id===r.task.act; })) moduleRequirements[m.id].push({id:r.task.act,count:1});
  return arrangeModule(i, introScreens(i), r.screens, summaryScreen(i), quickCheckScreens(i), taskScreens(i, r), completeScreen(i));
}

/* ================= COURSE PLAYER ================= */
var currentScreens=[];
function showModule(i, screen){
  state.current=i;
  currentScreens=buildScreens(i);
  var n=currentScreens.length;
  if(screen===undefined) screen=state.pos[MODULES[i].id]||0;
  if(screen==="last") screen=n-1;
  screen=Math.max(0,Math.min(n-1,screen));
  state.pos[MODULES[i].id]=screen;
  closeMenu();
  renderScreen();
}
function refreshGate(){
  var nb=$("nextBtn"); if(!nb) return;
  var sc=currentScreens[state.pos[MODULES[state.current].id]];
  var open=!sc.gate || sc.gate();
  nb.hidden=!open;
  var hint=$("gateHint"); if(hint) hint.hidden=open;
}
function renderScreen(){
  var i=state.current, m=MODULES[i], k=state.pos[m.id], n=currentScreens.length, sc=currentScreens[k];
  var isLast=k===n-1;
  var nextLabel = !isLast ? "Next" : (i<6 ? "Start Module "+(i+2) : (i===6 ? "Go to the final check" : ""));
  if(window.Narr) Narr.stop();
  var html='<div class="screen-top"><span>'+(i<7?("Module "+(i+1)+" of 7"):"Final check")+'</span><span>'+(k+1)+' / '+n+'</span></div>'
    +'<div class="q-bar thin"><span style="width:'+Math.round((k+1)/n*100)+'%"></span></div>'
    +'<h2 id="screenTitle" tabindex="-1">'+esc(sc.t)+'</h2>'
    +'<div class="screen-body">'+sc.html+'</div>'
    +'<div class="mod-nav">'
    +((k>0||i>0)?'<button type="button" class="btn secondary" id="backBtn">← Back</button>':'<span></span>')
    +'<span class="gate-hint muted" id="gateHint" hidden>Answer to continue</span>'
    +(nextLabel?'<button type="button" class="btn" id="nextBtn">'+nextLabel+' →</button>':'<span></span>')
    +'</div>';
  $("moduleMain").innerHTML=html;
  if(sc.wire) sc.wire();
  if(window.Narr) Narr.onScreen(m.id, sc);
  refreshGate();
  if($("backBtn")) $("backBtn").addEventListener("click",function(){
    if(k>0){ state.pos[m.id]=k-1; saveProgress(); renderScreen(); }
    else showModule(i-1,"last");
  });
  if($("nextBtn")) $("nextBtn").addEventListener("click",function(){
    if(!isLast){ state.pos[m.id]=k+1; saveProgress(); renderScreen(); return; }
    showModule(i+1,0);
  });
  updateProgress(); saveProgress();
  window.scrollTo({top:0,left:0,behavior:"instant"});
  var t=$("screenTitle"); if(t) t.focus({preventScroll:true});
}
var ACTIVITY_NAMES={"reflect-m1":"the 'Make it yours' answer","reflect-m4":"the 'Make it yours' answer","reflect-m5":"the 'Make it yours' answer","reflect-m6":"the 'Make it yours' answer",m1classify:"the 'do it or don't?' activity",m2sc1:"the cancelled-bus question",m2sc2:"the 'you're ill' question",
  m3listen:"the 'someone is upset' question",m3email:"the 'which email?' question",m4classify:"the 'dressed and ready?' activity",
  m5fb:"the feedback question",m5team:"the struggling-teammate question",m6classify:"the 'online and honest?' activity",
  m7star:"the interview-answer question",m7follow:"the after-the-interview question",qc:"the two 'check your learning' questions",
  m2doit:"the 'getting-in plan' task",m3doit:"the 'email your tutor' task",m7doit:"the STAR example task",
  y2m1classify:"the 'professional or not?' activity",y2m2sc1:"the extra-shifts question",y2m2sc2:"the late-report question",
  y2m3concern:"the 'something isn't right' question",y2m3subj:"the subject-line question",y2m4head:"the headline question",
  y2m5group:"the group-member question",y2m5fb:"the Year 1 learner question",y2m6classify:"the 'safe and honest?' activity",
  y2m7video:"the video-interview question",y2m7offer:"the two-offers question",
  y2m1doit:"the reference-request task",y2m2doit:"the deadline plan task",y2m3doit:"the 'write to an employer' task",
  y2m4doit:"the profile headline task",y2m5doit:"the feedback task",y2m7doit:"the STAR answer task"};
/* A Do it now task counts as done when its answers pass the checks. */
function doitDone(id){ var d=DOIT_FIELDS[id]; return !!d && doItComplete(id, d.fields, d.checks); }

/* ================= SIDEBAR ================= */
function buildNav(){
  $("navList").innerHTML=MODULES.map(function(m,i){
    return '<li><button type="button" class="nav-btn" data-nav="'+i+'"><span class="tick">'+(i<7?i+1:"★")+'</span><span>'+esc(i<7?modTitle(i):m.title)+'</span></button></li>';
  }).join("");
}
function updateProgress(){
  var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  var pct=Math.round(doneCount/7*100);
  $("progressFill").style.width=pct+"%";
  $("progressBar").setAttribute("aria-valuenow",pct);
  $("progressNote").textContent=doneCount+" of 7 modules complete";
  $("sideWho").textContent=(state.name?state.name+" · ":"")+(sector()?sector().label:"")+" · "+levelLabel();
  Array.prototype.forEach.call($("navList").querySelectorAll(".nav-btn"),function(b,i){
    var d=i<7?state.done[MODULES[i].id]:state.done.final;
    b.classList.toggle("current",i===state.current);
    b.classList.toggle("done",!!d);
    b.querySelector(".tick").textContent=d?"✓":(i<7?i+1:"★");
  });
  $("finishedLinks").hidden=!state.done.final;
  $("barTitle").textContent=state.current<7?modTitle(state.current):MODULES[state.current].title;
}
function closeMenu(){ var sd=$("side"); if(sd){ sd.classList.remove("open"); $("menuToggle").setAttribute("aria-expanded","false"); } }

/* ================= FINAL CHECK ================= */
function finalScreens(){
  RENDER_INTRO[7]="";
  return [
    {t:"The final check", html:'<p class="point-text">This is the last part. There are fourteen questions, two from each module, and you need '+PASS_MARK+' right to pass.</p>'
      +'<ul class="check-visual"><li>One question at a time</li><li>You can only answer each question once</li><li>If you don&#39;t pass, you&#39;ll see which modules to look at again, then get a new set of questions</li></ul>'},
    {t:"Final check", act:"quiz", html:'<div id="quizArea"></div>', wire:renderQuiz,
      gate:function(){ return state.quizScore!==null && state.quizScore>=PASS_MARK; }},
    {t:"Rate yourself again", html:'<p>The same five habits as at the start. Be honest.</p><div id="selfEndBox"></div>',
      act:"selfEnd", wire:function(){ wireSelfRating("selfEndBox","selfEnd",refreshGate); }, gate:function(){ return selfComplete(state.selfEnd); }},
    {t:"My CORE commitments", act:"pledges", html:pledgeHtml(), wire:wirePledges, gate:function(){ return state.pledges.length===3; }},
    {t:"Your certificate", html:'<div id="certArea"></div>', wire:renderCertificate}
  ];
}
function currentQuiz(){ var F=quizForms(); return F[(state.quizForm||0)%F.length]; }
function renderQuiz(){
  var Q=currentQuiz(), area=$("quizArea"), n=Object.keys(state.quizAnswers).length;
  if(n<Q.length){
    var qi=n, item=Q[qi];
    area.innerHTML='<p class="q-count">Question '+(qi+1)+' of '+Q.length+' <span class="muted">· from Module '+(item.mod+1)+'</span></p>'
      +'<div class="q-bar"><span style="width:'+Math.round(qi/Q.length*100)+'%"></span></div>'
      +'<p class="q-text">'+esc(item.q)+'</p><div class="options">'
      +item.options.map(function(o,oi){return '<button type="button" class="option" data-quiz="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>';}).join("")
      +'</div>';
    if(window.Narr) Narr.quizQuestion(state.quizForm||0, qi, area.querySelector(".q-text"));
    area.querySelector(".options").addEventListener("click",function(e){
      var b=e.target.closest("[data-quiz]"); if(!b) return;
      state.quizAnswers[qi]=parseInt(b.getAttribute("data-quiz"),10);
      saveProgress(); renderQuiz();
    });
    refreshGate();
    return;
  }
  var right=Object.keys(state.quizAnswers).filter(function(k){return state.quizAnswers[k]===Q[k].answer;}).length;
  state.quizScore=right; saveProgress(); refreshGate();
  if(right>=PASS_MARK){
    area.innerHTML='<div class="result pass"><b>You passed: '+right+' out of '+Q.length+'.</b> Well done.</div>'
      +'<details class="review"><summary>See all the answers</summary>'
      +Q.map(function(item,qi){
        var c=state.quizAnswers[qi]===item.answer;
        return '<div class="review-item '+(c?"good":"warn")+'"><p><b>'+(qi+1)+'. '+esc(item.q)+'</b></p><p>'+(c?"✓ ":"✕ ")+'Answer: '+esc(item.options[item.answer])+'</p><p class="muted">'+esc(item.why)+'</p></div>';
      }).join("")+'</details>';
    if(window.Narr) Narr.quizResult(true, area.querySelector(".result"));
  } else {
    var missed={};
    Q.forEach(function(item,qi){ if(state.quizAnswers[qi]!==item.answer) missed[item.mod]=true; });
    area.innerHTML='<div class="result fail"><b>'+right+' out of '+Q.length+'. Not quite this time.</b> You need '+PASS_MARK+' to pass.</div>'
      +'<p>Have another look at these modules:</p><div class="revisit">'
      +Object.keys(missed).map(function(m){return '<button type="button" class="btn secondary" data-nav="'+m+'">Module '+(parseInt(m,10)+1)+': '+esc(modTitle(parseInt(m,10)))+'</button>';}).join("")
      +'</div><p>When you&#39;re ready, try again with a different set of questions.</p>'
      +'<button type="button" class="btn" id="retakeBtn">Try again with new questions</button>';
    if(window.Narr) Narr.quizResult(false, area.querySelector(".result"));
    $("retakeBtn").addEventListener("click",function(){
      state.quizAnswers={}; state.quizScore=null; state.quizAttempts=(state.quizAttempts||0)+1;
      state.quizForm=((state.quizForm||0)+1)%quizForms().length; saveProgress(); renderScreen();
    });
  }
}
function pledgeHtml(){
  return '<p>Pick the three that will make the biggest difference for you.</p>'
    +'<div id="pledgeGrid">'+CORE.map(function(c){
      return '<section class="pledge-group core-'+c.letter.toLowerCase()+'"><h3><span class="core-letter" aria-hidden="true">'+c.letter+'</span>'+esc(c.name)+'</h3>'
        +'<div class="pledge-grid">'+c.pledges.map(function(i){
          return '<button type="button" class="pledge" data-pledge="'+i+'" aria-pressed="'+(state.pledges.indexOf(i)>=0)+'">'+esc(PLEDGES[i])+'</button>';
        }).join("")+'</div></section>';
    }).join("")+'</div><p class="score-line" id="pledgeCount" role="status">'+state.pledges.length+' of 3 chosen</p>';
}
function wirePledges(){
  $("pledgeGrid").addEventListener("click",function(e){
    var btn=e.target.closest("[data-pledge]"); if(!btn) return;
    var i=parseInt(btn.getAttribute("data-pledge"),10), at=state.pledges.indexOf(i);
    if(at>=0){ state.pledges.splice(at,1); btn.setAttribute("aria-pressed","false"); }
    else if(state.pledges.length<3){ state.pledges.push(i); btn.setAttribute("aria-pressed","true"); }
    else { $("pledgeCount").textContent="You already have three. Tap one you've chosen to swap it."; return; }
    $("pledgeCount").textContent=state.pledges.length+" of 3 chosen"+(state.pledges.length===3?". Done.":"");
    saveProgress(); refreshGate();
  });
}
function certChecks(){
  var modulesDone=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  return [
    {ok:modulesDone===7, label:"Complete all 7 modules ("+modulesDone+" of 7 done)",
     go:modulesDone<7?MODULES.slice(0,7).findIndex(function(m){return !state.done[m.id];}):null, act:"last"},
    {ok:state.quizScore!==null && state.quizScore>=PASS_MARK, label:"Pass the final check", go:7, act:"quiz"},
    {ok:selfComplete(state.selfStart), label:"Rate yourself at the start of Module 1", go:0, act:"selfStart"},
    {ok:selfComplete(state.selfEnd), label:"Rate yourself at the end", go:7, act:"selfEnd"},
    {ok:state.pledges.length===3, label:"Choose your three CORE commitments", go:7, act:"pledges"}
  ];
}
function jumpTo(mod, act){
  if(act==="last"){ showModule(mod,"last"); return; }
  state.current=mod; currentScreens=buildScreens(mod);
  var idx=currentScreens.findIndex(function(sc){return sc.act===act;});
  showModule(mod, idx<0?0:idx);
}
function renderCertificate(){
  var area=$("certArea"), checks=certChecks(), all=checks.every(function(c){return c.ok;});
  if(!all){
    if(state.done.final){ delete state.done.final; saveProgress(); updateProgress(); }
    area.innerHTML='<p>Your certificate appears here when everything below is ticked.</p><ul class="checklist">'
      +checks.map(function(c,ci){ return '<li class="'+(c.ok?"done":"")+'">'+(c.ok?"✓ ":"○ ")+esc(c.label)
        +(c.ok||c.go===null?'':' <button type="button" class="btn secondary small" data-fix="'+ci+'">Go there</button>')+'</li>'; }).join("")+'</ul>';
    area.addEventListener("click",function(e){
      var b=e.target.closest("[data-fix]"); if(!b) return;
      var c=checks[parseInt(b.getAttribute("data-fix"),10)];
      jumpTo(c.go, c.act);
    });
    return;
  }
  state.done.final=true; saveProgress(); updateProgress();
  var s=sector();
  if(!state.completedOn){ var now=new Date(); state.completedOn=now.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}); state.completedISO=now.toISOString().slice(0,10); }
  if(window.Badge) Badge.ensureCredential();
  saveProgress();
  var today=state.completedOn;
  var name=state.name||"";
  area.innerHTML='<p class="lead">Congratulations. You have completed the Professionalism Programme.</p>'
    +'<div class="print-area"><div class="certificate" role="img" aria-label="Certificate of Completion for '+esc(name||"you")+', Professionalism Programme, '+esc(s.label)+', '+esc(levelLabel())+', '+today+'">'
    +'<div class="cf-inner">'
    +'<img class="cf-logo" src="assets/images/cowc-logo.png" alt="City of Wolverhampton College">'
    +'<div class="cf-title">Certificate of Completion</div>'
    +'<div class="cf-small">This is to certify that</div>'
    +'<div class="cf-name">'+(name?esc(name):'Your name')+'</div>'
    +'<div class="cf-small">has successfully completed the</div>'
    +'<div class="cf-course">Professionalism Programme</div>'
    +'<div class="cf-meta">'+esc(s.label)+' &middot; '+esc(levelLabel())+'</div>'
    +'<div class="cf-habits"><span>Reliable</span><span>Respectful</span><span>Presentable</span><span>Responsible</span><span>Positive</span></div>'
    +'<div class="cf-foot">'
    +'<div class="cf-sign"><div class="cf-val">'+today+'</div><div class="cf-line"></div><div class="cf-lab">Date</div></div>'
    +'<div class="cf-seal"><div><b>Passed</b><span>Final check</span><span>'+state.quizScore+' / 14</span></div></div>'
    +'<div class="cf-sign"><div class="cf-val">&nbsp;</div><div class="cf-line"></div><div class="cf-lab">Tutor signature</div></div>'
    +'</div>'+(state.credentialId?'<div class="cf-id">Credential ID '+esc(state.credentialId)+'</div>':'')+'</div></div>'
    +'</div>'
    +'<div id="sharePanel"></div>'
    +(name?'':'<label class="f">Add your name to the certificate<input type="text" id="certName" autocomplete="name" placeholder="Your full name"></label>')
    +'<div class="final-actions"><button type="button" class="btn amber" id="printBtn">Print or save my certificate</button></div>'
    +'<details class="record-box" id="recordBox"><summary>My learning record</summary>'
    +'<p class="muted">Your commitments, ratings and what you wrote. It isn\'t marked. Share it with your tutor if you want to.</p>'
    +'<div class="record-print">'+recordHtml()+'</div>'
    +'<button type="button" class="btn secondary" id="printRecordBtn">Print or save my learning record</button></details>'
    +'<p class="muted">Show your certificate to your tutor. Keep your three CORE commitments somewhere you will see them, and look back at them at half-term.</p>';
  if($("certName")) $("certName").addEventListener("change",function(){ state.name=this.value.trim(); saveProgress(); renderCertificate(); updateProgress(); });
  $("printBtn").addEventListener("click",function(){ printOnly("cert"); });
  $("printRecordBtn").addEventListener("click",function(){ printOnly("record"); });
  if(window.Badge) Badge.renderShare($("sharePanel"));
}

/* The learning record: what the learner chose and wrote. Kept separate from the certificate, which shows only the achievement. */
function recordHtml(){
  var who=esc(state.name||"")+(state.name?" · ":"")+esc(sector()?sector().label:"")+" · "+esc(levelLabel());
  var html='<h3>Learning record</h3><p class="muted">'+who+(state.completedOn?" · "+esc(state.completedOn):"")+'</p>'
    +'<h3>My CORE commitments</h3><ul class="core-chosen">'
    +CORE.map(function(c){ return c.pledges.filter(function(i){ return state.pledges.indexOf(i)>=0; }).map(function(i){
      return '<li><b>'+esc(c.name)+':</b> '+esc(PLEDGES[i])+'</li>'; }).join(""); }).join("")
    +'</ul><h3>How I rated myself</h3><ul>'
    +SELF_HABITS.map(function(h,i){ var a=RATE_LABELS[state.selfStart[i]], b=RATE_LABELS[state.selfEnd[i]];
      return '<li>'+esc(h.split(":")[0])+': '+(a||"not rated")+' at the start, '+(b?b.toLowerCase():"not rated")+' at the end</li>'; }).join("")
    +'</ul><h3>What I wrote</h3>';
  MODULES.slice(0,7).forEach(function(m,i){
    var parts=[], r=(state.reflections[m.id]||"").trim(), st=(state.stretch[m.id]||"").trim();
    Object.keys(DOIT_FIELDS).forEach(function(id){
      if(id.replace(/^y2/,"").indexOf(m.id)!==0) return;
      if(isY2()!==/^y2/.test(id)) return;
      var w=(state.work||{})[id]; if(!w || !w.f) return;
      parts.push('<p><b>'+esc(cap(DOIT_FIELDS[id].title.replace(/^Do it now: /,"")))+'</b></p>'+DOIT_FIELDS[id].fields.map(function(f){
        var v=(w.f[f.k]||"").trim(); return v?'<p><span class="muted">'+esc(f.label)+':</span> '+esc(v).replace(/\n/g,"<br>")+'</p>':''; }).join(""));
    });
    if(r) parts.push('<p>'+esc(r).replace(/\n/g,"<br>")+'</p>');
    if(st) parts.push('<p><span class="muted">Stretch:</span> '+esc(st).replace(/\n/g,"<br>")+'</p>');
    html+='<div class="sum-item"><b>Module '+(i+1)+': '+esc(modTitle(i))+'</b>'+(parts.length?parts.join(""):'<p class="muted">Nothing written</p>')+'</div>';
  });
  return html;
}
/* Print only the certificate (one A4 landscape page) or only the learning record. */
function printOnly(which){
  if(which==="record" && $("recordBox")) $("recordBox").open=true;
  document.body.classList.add(which==="record"?"printing-record":"printing-cert");
  setTimeout(function(){ window.print(); setTimeout(function(){ document.body.classList.remove("printing-record","printing-cert"); }, 300); }, 50);
}
window.addEventListener("afterprint",function(){ document.body.classList.remove("printing-record","printing-cert"); });

/* ================= GOOGLE SIGN-IN ================= */
function decodeJwt(token){
  try{
    var part=token.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    while(part.length%4) part+="=";
    return JSON.parse(decodeURIComponent(Array.prototype.map.call(atob(part),function(c){
      return "%"+("00"+c.charCodeAt(0).toString(16)).slice(-2); }).join("")));
  }catch(e){ return null; }
}
function onGoogleSignIn(resp){
  var p=decodeJwt(resp && resp.credential), msg=$("signInMsg");
  if(!p || !p.email){ msg.textContent="Sign-in didn't work. Please try again."; msg.hidden=false; return; }
  var doms=allowedDomains();
  var email=String(p.email).toLowerCase();
  var ok=!doms.length || doms.some(function(d){ return (p.hd||"").toLowerCase()===d || email.slice(-(d.length+1))==="@"+d; });
  if(!ok){
    msg.textContent="Please sign in with your college Google account (ending @"+doms[0]+").";
    msg.hidden=false;
    if(window.google && google.accounts) google.accounts.id.disableAutoSelect();
    return;
  }
  msg.hidden=true;
  loadProgress(email);
  state.email=email;
  if(!state.name) state.name=p.name||"";
  saveProgress();
  showSignedIn();
  /* Then fetch anything saved on another computer. If it's newer, use it. */
  if(window.Cloud) Cloud.load(email,function(ok,changed){
    if(!ok){ Cloud.show("local"); return; }
    Cloud.show("saved");
    if(changed && $("welcome") && !$("welcome").hidden){ var n=state.name; loadProgress(email); state.email=email; if(!state.name) state.name=n; showSignedIn(); }
  });
}
function showSignedIn(){
  var signed=!!state.email;
  $("googleBlock").hidden=signed;
  $("signedInBlock").hidden=!signed;
  $("detailsBlock").hidden=!signed;
  $("nameBlock").hidden=true;
  if(signed){
    $("whoName").textContent=state.name||state.email;
    $("whoEmail").textContent=state.name?"("+state.email+")":"";
    state.personCode=String(state.personCode||"").replace(/\D/g,""); $("personCode").value=state.personCode;
  }
  var resume=signed && hasStarted();
  $("resumeHere").hidden=!resume;
  if(resume){
    var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
    $("resumeHereText").innerHTML="<b>Welcome back"+(state.name?", "+esc(state.name.split(" ")[0]):"")+".</b> You've done "+doneCount+" of 7 modules.";
    $("detailsBlock").hidden=true;
  }
  $("sideSignOut").hidden=!signed;
  refreshStart();
  $("wiz1Next").hidden=resume;
}
function signOut(){
  if(window.google && google.accounts) google.accounts.id.disableAutoSelect();
  if(window.Cloud) Cloud.flush();
  state=freshState();
  showWelcome();
}
function setUpGoogle(){
  $("wiz1Title").textContent="Sign in";
  $("googleBlock").hidden=false; $("detailsBlock").hidden=true; $("signedInBlock").hidden=true;
  var sc=document.createElement("script");
  sc.src="https://accounts.google.com/gsi/client"; sc.async=true; sc.defer=true;
  sc.onload=function(){
    var opts={client_id:COURSE_CONFIG.googleClientId, callback:onGoogleSignIn, auto_select:false, cancel_on_tap_outside:true};
    if(allowedDomains().length===1) opts.hd=allowedDomains()[0];
    google.accounts.id.initialize(opts);
    google.accounts.id.renderButton($("gsiButton"),{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",width:280});
  };
  sc.onerror=function(){
    var msg=$("signInMsg");
    msg.textContent="Google sign-in couldn't load. Check your internet connection and refresh the page.";
    msg.hidden=false;
  };
  document.head.appendChild(sc);
}

/* ================= WELCOME (one step at a time) ================= */
function wizTo(n){
  for(var i=0;i<7;i++) $("wiz"+i).hidden=(i!==n);
  /* Read again from the menu after finishing: Back and the last button both return to the course. */
  if(n===4){ $("coreBack").hidden=!!state.coreIn; $("coreInBtn").textContent=state.coreIn?"Back to the course →":"I'm in →"; }
  if(n===4) $("coreKeyWord").hidden=state.level!=="foundation";
  window.scrollTo({top:0,left:0,behavior:"instant"});
  var h=$("wiz"+n).querySelector("h1,h2"); if(h){ h.setAttribute("tabindex","-1"); h.focus({preventScroll:true}); }
  if(window.Narr) Narr.onWizard(n);
  if(n===1){ if(!GOOGLE_MODE) $("learnerName").focus(); else if(state.email && !$("detailsBlock").hidden) $("personCode").focus(); }
}
function showWelcome(){
  $("course").hidden=true; $("welcome").hidden=false;
  $("learnerName").value=state.name||"";
  state.personCode=String(state.personCode||"").replace(/\D/g,""); $("personCode").value=state.personCode;
  if(GOOGLE_MODE) showSignedIn();
  $("saveNote").textContent=(GOOGLE_MODE && COURSE_CONFIG.credentialEndpoint) ? "Your progress is saved in this browser and to your college account, so you can carry on from any college computer. When you finish, your name, email, person code, sector, level, score, completion date and three CORE commitments are saved to the college's completions list." : "Your details and progress are kept in this browser. Your name goes on your certificate.";
  $("sectorGrid").innerHTML=SECTORS.map(function(s){
    return '<button type="button" class="sector" data-sector="'+s.id+'" aria-pressed="'+(state.sector===s.id)+'">'
      +'<span class="mono">'+s.mono+'</span><span><b>'+esc(s.label)+'</b><span>'+esc(s.sub)+'</span></span></button>';
  }).join("");
  $("levelGrid").innerHTML=LEVELS.map(function(l){
    return '<button type="button" class="level" data-level="'+l.id+'" aria-pressed="'+(state.level===l.id)+'"><b>'+esc(l.label)+'</b><span>'+esc(l.sub)+'</span></button>';
  }).join("");
  var canResume=!GOOGLE_MODE && hasStarted();
  $("resumeBanner").hidden=!canResume; $("freshStart").hidden=canResume;
  if(canResume){
    var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
    $("resumeText").innerHTML="<b>Welcome back"+(state.name?", "+esc(state.name):"")+".</b> "+doneCount+" of 7 modules done.";
  }
  refreshStart(); wizTo(0);
}
function refreshStart(){
  var who=GOOGLE_MODE ? !!state.email : true;
  $("wiz1Next").disabled=!(who && (state.personCode||"").trim());
  $("sectorNext").disabled=!state.sector;
  $("startBtn").disabled=!(state.sector && state.level);
}
/* Everyone sees the CORE commitment once, including learners who started before it was added. */
function beginCourse(){ if(state.coreIn) startCourse(); else wizTo(4); }
function fillCore(){
  $("coreList").innerHTML=CORE.map(function(c){
    return '<li class="core-'+c.letter.toLowerCase()+'"><img src="assets/images/'+c.img+'" width="1280" height="720" alt="'+esc(c.alt)+'"><div class="core-card"><span class="core-letter" aria-hidden="true">'+c.letter+'</span><div><h3>'+esc(c.name)+'</h3><p class="core-means">'+esc(c.means)+'</p><p class="core-looks">'+esc(c.looks)+'</p></div></div></li>';
  }).join("");
  function items(a){ return a.map(function(x){ return '<li><span class="ico" aria-hidden="true">'+x[0]+"</span><span>"+esc(x[1])+"</span></li>"; }).join(""); }
  $("coreCollege").innerHTML=items(CORE_COLLEGE); $("coreMe").innerHTML=items(CORE_ME);
}
function startCourse(){
  $("welcome").hidden=true; $("course").hidden=false; if(window.Narr) Narr.stop();
  buildNav(); showModule(state.current||0);
}
function init(){
  if(GOOGLE_MODE) setUpGoogle(); else loadProgress();
  $("beginBtn").addEventListener("click",function(){ wizTo(1); });
  $("welcome").addEventListener("click",function(e){
    var b=e.target.closest("[data-wiz]"); if(!b || b.disabled) return;
    wizTo(parseInt(b.getAttribute("data-wiz"),10));
  });
  $("learnerName").addEventListener("keydown",function(e){ if(e.key==="Enter") $("personCode").focus(); });
  $("personCode").addEventListener("input",function(){ var d=this.value.replace(/\D/g,""); if(d!==this.value) this.value=d; state.personCode=d; saveProgress(); refreshStart(); });
  $("personCode").addEventListener("keydown",function(e){ if(e.key==="Enter" && !$("wiz1Next").disabled) wizTo(2); });
  $("signOutBtn").addEventListener("click",signOut);
  $("sideSignOut").addEventListener("click",function(){ saveProgress(); signOut(); });
  $("resumeHereBtn").addEventListener("click",beginCourse);
  $("restartHereBtn").addEventListener("click",function(){ clearProgress(); showSignedIn(); wizTo(1); });
  $("sectorGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-sector]"); if(!b) return;
    state.sector=b.getAttribute("data-sector");
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("levelGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-level]"); if(!b) return;
    switchLevel(b.getAttribute("data-level"));
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("learnerName").addEventListener("input",function(){ state.name=this.value.trim(); saveProgress(); });
  $("startBtn").addEventListener("click",beginCourse);
  $("coreInBtn").addEventListener("click",function(){ state.coreIn=true; saveProgress(); startCourse(); });
  $("resumeBtn").addEventListener("click",beginCourse);
  $("resumeClear").addEventListener("click",function(){ clearProgress(); showWelcome(); });
  $("myCertBtn").addEventListener("click",function(){ showModule(7,"last"); });
  $("myCoreBtn").addEventListener("click",function(){ saveProgress(); $("course").hidden=true; $("welcome").hidden=false; wizTo(4); });
  $("changeBtn").addEventListener("click",function(){ saveProgress(); showWelcome(); wizTo(2); });
  $("navList").addEventListener("click",function(e){
    var b=e.target.closest("[data-nav]"); if(!b) return;
    showModule(parseInt(b.getAttribute("data-nav"),10));
  });
  $("moduleMain").addEventListener("click",function(e){
    var b=e.target.closest(".revisit [data-nav]"); if(!b) return;
    showModule(parseInt(b.getAttribute("data-nav"),10),0);
  });
  $("menuToggle").addEventListener("click",function(){
    var open=$("side").classList.toggle("open");
    this.setAttribute("aria-expanded",open?"true":"false");
  });
  document.addEventListener("play",function(e){
    if(e.target && e.target.tagName==="AUDIO"){
      Array.prototype.forEach.call(document.querySelectorAll("audio"),function(a){ if(a!==e.target && !a.paused) a.pause(); });
    }
  },true);
  fillCore();
  showWelcome();
}
if($("welcome")) init();
