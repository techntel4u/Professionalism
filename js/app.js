"use strict";
/* ================= STATE AND SAVING ================= */
function freshState(){
  return {sector:null, level:null, name:"", current:0, pos:{}, done:{}, picks:{},
    reflections:{}, stretch:{}, pledges:[], quizScore:null, quizAnswers:{}, quizAttempts:0,
    quizForm:0, qcDone:{}, selfStart:{}, selfEnd:{}};
}
var state = freshState();
var SAVE_KEY = "professionalism-programme-v4";
function saveProgress(){
  try{ localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }catch(e){}
}
function loadProgress(){
  try{
    var raw=localStorage.getItem(SAVE_KEY); if(!raw) return;
    var d=JSON.parse(raw), f=freshState();
    Object.keys(f).forEach(function(k){ if(d[k]!==undefined && d[k]!==null) state[k]=d[k]; });
  }catch(e){}
}
function clearProgress(){
  try{ localStorage.removeItem(SAVE_KEY); }catch(e){}
  state=freshState();
  showWelcome();
}

/* ================= SMALL HELPERS ================= */
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function sector(){ return SECTORS.filter(function(s){return s.id===state.sector;})[0]; }
function levelLabel(){ var l=LEVELS.filter(function(x){return x.id===state.level;})[0]; return l?l.label:""; }
function levelTask(id){ return (LEVEL_CONTENT[id]||{})[state.level] || (LEVEL_CONTENT[id]||{}).foundation; }
function sectorBox(html){ return '<div class="sector-box"><b>In '+esc(sector().label)+':</b>'+html+'</div>'; }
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
function classifyActivity(id, title, intro, items){
  var html='<div class="activity" data-activity="'+id+'"><span class="act-tag">Try it</span><h3>'+esc(title)+'</h3><p>'+intro+'</p>';
  items.forEach(function(it,i){
    html+='<div class="classify-item" data-item="'+i+'"><p>'+esc(it.text)+'</p>'
      +'<div class="choice-row" role="group" aria-label="Your judgement"><button type="button" class="choice" data-val="pro">Professional</button>'
      +'<button type="button" class="choice" data-val="not">Needs work</button></div>'
      +'<div class="feedback" role="status"></div></div>';
  });
  return html+'<p class="score-line" data-score></p></div>';
}
function showClassifyPick(root, items, i, val){
  var itemEl=root.querySelector('[data-item="'+i+'"]'); if(!itemEl) return;
  var correct=(val==="pro")===items[i].pro;
  Array.prototype.forEach.call(itemEl.querySelectorAll(".choice"),function(c){
    c.classList.remove("picked-right","picked-wrong");
    var on=c.getAttribute("data-val")===val;
    c.setAttribute("aria-pressed",on?"true":"false");
    if(on) c.classList.add(correct?"picked-right":"picked-wrong");
  });
  var fb=itemEl.querySelector(".feedback");
  fb.className="feedback show "+(correct?"good":"warn");
  fb.innerHTML="<b>"+(correct?"Exactly right.":"Not quite.")+"</b> "+esc(items[i].why);
}
function classifyScore(root, id, items){
  var p=picks(id), keys=Object.keys(p), n=keys.length;
  var right=keys.filter(function(k){ return (p[k]==="pro")===items[k].pro; }).length;
  root.querySelector("[data-score]").textContent = n===items.length
    ? "You scored "+right+" of "+items.length+". "+(right===items.length?"A professional eye already.":"Look back at the feedback on the ones you missed.")
    : (n? n+" of "+items.length+" answered" : "");
}
function wireClassify(id, items, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  var p=picks(id);
  Object.keys(p).forEach(function(k){ showClassifyPick(root,items,k,p[k]); });
  classifyScore(root,id,items);
  root.addEventListener("click",function(e){
    var btn=e.target.closest(".choice"); if(!btn) return;
    var i=parseInt(btn.closest(".classify-item").getAttribute("data-item"),10);
    picks(id)[i]=btn.getAttribute("data-val");
    showClassifyPick(root,items,i,picks(id)[i]);
    classifyScore(root,id,items); saveProgress();
    checkModuleComplete(moduleId);
  });
}
function scenarioActivity(id, title, situation, options){
  var html='<div class="activity" data-activity="'+id+'"><span class="act-tag">Your call</span><h3>'+esc(title)+'</h3>'
    +'<div class="scenario"><p>'+situation+'</p></div><div class="options">';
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
  fb.innerHTML="<b>"+(options[i].best?"That’s the professional call.":"Think again — here’s why.")+"</b> "+esc(options[i].why)
    +(options[i].best?"":" Try another option.");
}
function wireScenario(id, options, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  if(typeof state.picks[id]==="number") showScenarioPick(root,options,state.picks[id]);
  root.addEventListener("click",function(e){
    var btn=e.target.closest(".option"); if(!btn) return;
    state.picks[id]=parseInt(btn.getAttribute("data-opt"),10);
    showScenarioPick(root,options,state.picks[id]); saveProgress();
    checkModuleComplete(moduleId);
  });
}

/* ================= MODULE COMPLETION ================= */
var moduleRequirements={};
function activityDone(req){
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
  if(missingFor(moduleId).length===0 && !state.done[moduleId]){ state.done[moduleId]=true; saveProgress(); }
  updateProgress();
}

/* ================= STANDARD SCREENS ================= */
function introScreen(i){
  var m=MODULES[i], o=OUTCOMES[i], t=levelTask(m.id), html='';
  html+='<p class="lead">'+RENDER_INTRO[i]+'</p>';
  if(o) html+='<div class="outcome"><b>By the end of this '+(i<7?"module":"section")+' you will be able to:</b> '+esc(o.outcome)+'</div>';
  if(i<7 && state.level==="foundation" && t && t.glossary){
    html+='<h3>Key words for this module</h3><div class="glossary">'+t.glossary.map(function(g){
      return '<div><b>'+esc(g[0])+'</b>'+esc(g[1])+'</div>';
    }).join("")+'</div><p class="muted">If any other word is new, ask your tutor. That is professional, not a weakness.</p>';
  }
  return {t:"Introduction", html:html};
}
function quickCheckScreen(i){
  var items=QUICK_CHECKS[i].map(function(item,qi){
    var opts=item.options.map(function(o,oi){
      return '<button type="button" class="option" data-qc="'+qi+'" data-opt="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>';
    }).join("");
    return '<div class="classify-item"><p>'+(qi+1)+'. '+esc(item.q)+'</p><div class="options">'+opts+'</div><div class="feedback" role="status"></div></div>';
  }).join("");
  return {t:"Check your learning",
    html:'<p>Two quick questions. If you get one wrong, have another go.</p><div class="activity" id="quickCheck">'+items+'<p class="score-line" id="qcScore"></p></div>',
    wire:function(){ wireQuickCheck(i); }};
}
function showQcPick(box,i,qi,oi){
  var item=QUICK_CHECKS[i][qi], itemEl=box.querySelectorAll(".classify-item")[qi]; if(!itemEl) return;
  Array.prototype.forEach.call(itemEl.querySelectorAll(".option"),function(c){
    c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed","false");
  });
  var btn=itemEl.querySelector('[data-opt="'+oi+'"]'), correct=oi===item.answer;
  btn.setAttribute("aria-pressed","true");
  btn.classList.add(correct?"picked-right":"picked-wrong");
  var fb=itemEl.querySelector(".feedback");
  fb.className="feedback show "+(correct?"good":"warn");
  fb.innerHTML=correct?"<b>Correct.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.";
}
function wireQuickCheck(i){
  var box=$("quickCheck"); if(!box) return;
  var key="qc-"+MODULES[i].id, p=picks(key);
  var score=function(){
    var keys=Object.keys(picks(key)), right=keys.filter(function(k){return picks(key)[k]===QUICK_CHECKS[i][k].answer;}).length;
    $("qcScore").textContent = right===2 ? "Both correct — nice work." : "";
    if(right===2){ state.qcDone[MODULES[i].id]=true; checkModuleComplete(MODULES[i].id); }
  };
  Object.keys(p).forEach(function(qi){ showQcPick(box,i,parseInt(qi,10),p[qi]); });
  score();
  box.addEventListener("click",function(e){
    var btn=e.target.closest("[data-qc]"); if(!btn) return;
    var qi=parseInt(btn.getAttribute("data-qc"),10), oi=parseInt(btn.getAttribute("data-opt"),10);
    picks(key)[qi]=oi; showQcPick(box,i,qi,oi); score(); saveProgress();
  });
}
function makeItYoursScreen(i){
  var id=MODULES[i].id, t=levelTask(id), html='';
  html+='<p>'+esc(REFLECT_PROMPTS[id])+'</p>';
  if(state.level==="foundation" && t){
    html+='<div class="starters"><b>Need a start?</b> '+esc(t.task)+'</div>';
  }
  html+='<label class="f">Your answer<small>A few honest sentences is plenty. It saves as you type and goes on your certificate summary.</small>'
    +'<textarea data-reflect="'+id+'" placeholder="Write here…">'+esc(state.reflections[id]||"")+'</textarea></label>';
  if(state.level!=="foundation" && t){
    html+='<details class="stretch-box"'+(state.stretch[id]?' open':'')+'><summary>Stretch yourself ('+esc(levelLabel())+') — optional</summary>'
      +'<p><strong>'+esc(t.title)+':</strong> '+esc(t.task)+'</p>'
      +'<textarea data-stretch="'+id+'" placeholder="Optional — write your response here…">'+esc(state.stretch[id]||"")+'</textarea></details>';
  }
  var links=FURTHER_LINKS[i]||[];
  if(links.length){
    html+='<div class="more"><b>Want to find out more?</b><ul>'+links.map(function(l){
      return '<li><a href="'+l.url+'" target="_blank" rel="noopener noreferrer">'+esc(l.title)+'</a> <span class="muted">— '+esc(l.src)+'</span></li>';
    }).join("")+'</ul></div>';
  }
  return {t:"Make it yours", html:html, wire:function(){
    Array.prototype.forEach.call(document.querySelectorAll("[data-reflect]"),function(el){
      el.addEventListener("input",function(){ state.reflections[id]=el.value; saveProgress(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-stretch]"),function(el){
      el.addEventListener("input",function(){ state.stretch[id]=el.value; saveProgress(); });
    });
  }};
}

/* ================= BUILDING A MODULE'S SCREENS ================= */
var RENDER_INTRO=[];
function buildScreens(i){
  var m=MODULES[i];
  if(m.id==="final") return finalScreens();
  var r=RENDER[m.id]();
  RENDER_INTRO[i]=r.intro;
  return [introScreen(i)].concat(r.screens, [quickCheckScreen(i), makeItYoursScreen(i)]);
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
  renderScreen();
}
function renderScreen(){
  var i=state.current, m=MODULES[i], k=state.pos[m.id], n=currentScreens.length, sc=currentScreens[k];
  var steps='';
  for(var j=0;j<n;j++) steps+='<span class="seg'+(j<k?' past':'')+(j===k?' now':'')+'"></span>';
  var isLast=k===n-1;
  var nextLabel = !isLast ? "Next" : (i<7 ? (i<6?"Finish module":"Finish module") : "");
  var html='<div class="mod-top"><div class="mod-kicker">'+(i<7?("Module "+(i+1)+" of 7"):"Final check")+' · '+esc(m.title)+'</div>'
    +'<div class="steps" aria-hidden="true">'+steps+'</div>'
    +'<div class="step-count">Step '+(k+1)+' of '+n+'</div></div>'
    +'<h2 id="screenTitle" tabindex="-1">'+esc(k===0?m.title:sc.t)+'</h2>'
    +'<div class="screen-body">'+sc.html+'</div>'
    +'<div id="finishMsg"></div>'
    +'<div class="mod-nav">'
    +((k>0||i>0)?'<button type="button" class="btn secondary" id="backBtn">← Back</button>':'<span></span>')
    +(nextLabel?'<button type="button" class="btn" id="nextBtn">'+nextLabel+' →</button>':'<span></span>')
    +'</div>';
  $("moduleMain").innerHTML=html;
  if(sc.wire) sc.wire();
  if($("backBtn")) $("backBtn").addEventListener("click",function(){
    if(k>0){ state.pos[m.id]=k-1; saveProgress(); renderScreen(); }
    else showModule(i-1,"last");
  });
  if($("nextBtn")) $("nextBtn").addEventListener("click",function(){
    if(!isLast){ state.pos[m.id]=k+1; saveProgress(); renderScreen(); return; }
    finishModule(i);
  });
  updateProgress(); saveProgress();
  window.scrollTo({top:0,left:0,behavior:"instant"});
  var t=$("screenTitle"); if(t) t.focus({preventScroll:true});
}
var ACTIVITY_NAMES={m1classify:"the “professional or not?” activity",m2sc1:"the cancelled-bus question",m2sc2:"the illness question",
  m3listen:"the “someone is upset” question",m3email:"the “which email?” question",m4classify:"the “spot the professional” activity",
  m5fb:"the feedback question",m5team:"the struggling-teammate question",m6classify:"the “online and honest?” activity",
  m7star:"the interview-answer question",m7follow:"the after-the-interview question",qc:"both quick-check questions"};
function finishModule(i){
  var id=MODULES[i].id, miss=missingFor(id);
  if(miss.length){
    $("finishMsg").innerHTML='<div class="feedback show warn"><b>Almost there.</b> To complete this module, go back and answer '
      +miss.map(function(x){return esc(ACTIVITY_NAMES[x]||x);}).join(", ")+'. You can use Back, or the module list.</div>';
    return;
  }
  checkModuleComplete(id);
  showModule(i+1,0);
}

/* ================= SIDEBAR ================= */
function buildNav(){
  $("navList").innerHTML=MODULES.map(function(m,i){
    return '<li><button type="button" class="nav-btn" data-nav="'+i+'"><span class="tick">'+(i<7?i+1:"★")+'</span><span>'+esc(m.title)+'</span></button></li>';
  }).join("");
}
function updateProgress(){
  var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  var pct=Math.round(doneCount/7*100);
  $("progressFill").style.width=pct+"%";
  $("progressBar").setAttribute("aria-valuenow",pct);
  $("progressNote").textContent=doneCount+" of 7 modules complete";
  $("sideWho").innerHTML=(state.name?"<b>"+esc(state.name)+"</b><br>":"")+esc(sector()?sector().label:"")+" · "+esc(levelLabel());
  Array.prototype.forEach.call($("navList").querySelectorAll(".nav-btn"),function(b,i){
    var d=i<7?state.done[MODULES[i].id]:state.done.final;
    b.classList.toggle("current",i===state.current);
    b.classList.toggle("done",!!d);
    b.querySelector(".tick").textContent=d?"✓":(i<7?i+1:"★");
  });
  $("mobileProgress").textContent=(state.current<7?"Module "+(state.current+1)+" of 7":"Final check")+" · "+doneCount+"/7 done";
}

/* ================= FINAL CHECK ================= */
function finalScreens(){
  RENDER_INTRO[7]="This is the last part. You will answer fourteen questions (two from each module), rate yourself again, choose three commitments, and get your certificate.";
  return [
    {t:"Introduction", html:'<p class="lead">'+RENDER_INTRO[7]+'</p>'
      +'<div class="key-grid"><div class="key-card"><b>14 questions</b><p>One at a time. You need '+PASS_MARK+' right to pass.</p></div>'
      +'<div class="key-card"><b>Answers lock</b><p>Think before you tap. You see your result at the end.</p></div>'
      +'<div class="key-card"><b>Didn’t pass?</b><p>You’ll be told what to look at again, then you can try a different set of questions.</p></div></div>'},
    {t:"Final check", html:'<div id="quizArea"></div>', wire:renderQuiz},
    {t:"Rate yourself again", html:'<p>The same five habits as at the start. Be honest — this is for you, not a grade.</p><div id="selfEndBox"></div>',
      wire:function(){ wireSelfRating("selfEndBox","selfEnd",null); }},
    {t:"Your three commitments", html:pledgeHtml(), wire:wirePledges},
    {t:"Your certificate", html:'<div id="certArea"></div>', wire:renderCertificate}
  ];
}
function currentQuiz(){ return QUIZ_FORMS[(state.quizForm||0)%QUIZ_FORMS.length]; }
function renderQuiz(){
  var Q=currentQuiz(), area=$("quizArea"), n=Object.keys(state.quizAnswers).length;
  if(n<Q.length){
    var qi=n, item=Q[qi];
    area.innerHTML='<p class="q-count">Question '+(qi+1)+' of '+Q.length+' <span class="muted">· from Module '+(item.mod+1)+'</span></p>'
      +'<div class="q-bar"><span style="width:'+Math.round(qi/Q.length*100)+'%"></span></div>'
      +'<p class="q-text">'+esc(item.q)+'</p><div class="options">'
      +item.options.map(function(o,oi){return '<button type="button" class="option" data-quiz="'+oi+'"><span class="letter">'+"ABC"[oi]+'</span>'+esc(o)+'</button>';}).join("")
      +'</div>';
    area.querySelector(".options").addEventListener("click",function(e){
      var b=e.target.closest("[data-quiz]"); if(!b) return;
      state.quizAnswers[qi]=parseInt(b.getAttribute("data-quiz"),10);
      saveProgress(); renderQuiz();
    });
    if($("nextBtn")) $("nextBtn").style.display="none";
    return;
  }
  var right=Object.keys(state.quizAnswers).filter(function(k){return state.quizAnswers[k]===Q[k].answer;}).length;
  state.quizScore=right; saveProgress();
  if($("nextBtn")) $("nextBtn").style.display="";
  if(right>=PASS_MARK){
    area.innerHTML='<div class="result pass"><b>You passed: '+right+' out of '+Q.length+'.</b> Well done. Press Next to rate yourself and choose your commitments.</div>'
      +'<details class="review"><summary>See all the answers</summary>'
      +Q.map(function(item,qi){
        var c=state.quizAnswers[qi]===item.answer;
        return '<div class="review-item '+(c?"good":"warn")+'"><p><b>'+(qi+1)+'. '+esc(item.q)+'</b></p><p>'+(c?"✓ ":"✕ ")+'Answer: '+esc(item.options[item.answer])+'</p><p class="muted">'+esc(item.why)+'</p></div>';
      }).join("")+'</details>';
  } else {
    var missed={};
    Q.forEach(function(item,qi){ if(state.quizAnswers[qi]!==item.answer) missed[item.mod]=true; });
    if($("nextBtn")) $("nextBtn").style.display="none";
    area.innerHTML='<div class="result fail"><b>'+right+' out of '+Q.length+' — not quite this time.</b> You need '+PASS_MARK+' to pass.</div>'
      +'<p>Have another look at these modules:</p><div class="revisit">'
      +Object.keys(missed).map(function(m){return '<button type="button" class="btn secondary" data-nav="'+m+'">Module '+(parseInt(m,10)+1)+': '+esc(MODULES[m].title)+'</button>';}).join("")
      +'</div><p>When you’re ready, try again. You’ll get a different set of questions.</p>'
      +'<button type="button" class="btn" id="retakeBtn">Try again with new questions</button>';
    $("retakeBtn").addEventListener("click",function(){
      state.quizAnswers={}; state.quizScore=null; state.quizAttempts=(state.quizAttempts||0)+1;
      state.quizForm=((state.quizForm||0)+1)%QUIZ_FORMS.length; saveProgress(); renderScreen();
    });
  }
}
function pledgeHtml(){
  return '<p>Choose <strong>three</strong> commitments for your first term — the ones that will make the biggest difference for you, not the easiest.</p>'
    +'<div class="pledge-grid" id="pledgeGrid">'+PLEDGES.map(function(p,i){
      return '<button type="button" class="pledge" data-pledge="'+i+'" aria-pressed="'+(state.pledges.indexOf(i)>=0)+'">'+esc(p)+'</button>';
    }).join("")+'</div><p class="score-line" id="pledgeCount" role="status">'+state.pledges.length+' of 3 chosen</p>';
}
function wirePledges(){
  $("pledgeGrid").addEventListener("click",function(e){
    var btn=e.target.closest("[data-pledge]"); if(!btn) return;
    var i=parseInt(btn.getAttribute("data-pledge"),10), at=state.pledges.indexOf(i);
    if(at>=0){ state.pledges.splice(at,1); btn.setAttribute("aria-pressed","false"); }
    else if(state.pledges.length<3){ state.pledges.push(i); btn.setAttribute("aria-pressed","true"); }
    else { $("pledgeCount").textContent="You already have three. Tap one you’ve chosen to swap it."; return; }
    $("pledgeCount").textContent=state.pledges.length+" of 3 chosen"+(state.pledges.length===3?" — that’s your pledge.":"");
    saveProgress();
  });
}
function certChecks(){
  var modulesDone=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  return [
    {ok:modulesDone===7, label:"Complete all 7 modules ("+modulesDone+" of 7 done)",
     go:modulesDone<7?MODULES.slice(0,7).findIndex(function(m){return !state.done[m.id];}):null},
    {ok:state.quizScore!==null && state.quizScore>=PASS_MARK, label:"Pass the final check", go:7, goScreen:1},
    {ok:selfComplete(state.selfStart), label:"Rate yourself at the start (Module 1, step 2)", go:0, goScreen:1},
    {ok:selfComplete(state.selfEnd), label:"Rate yourself at the end", go:7, goScreen:2},
    {ok:state.pledges.length===3, label:"Choose three commitments", go:7, goScreen:3}
  ];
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
      showModule(c.go, c.goScreen!==undefined?c.goScreen:undefined);
    });
    return;
  }
  state.done.final=true; saveProgress(); updateProgress();
  var s=sector(), today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  var name=state.name||"";
  area.innerHTML='<p class="lead">Congratulations — you have completed the Professionalism Programme.</p>'
    +'<div class="print-area"><div class="cert">'
    +'<div class="cert-kicker">City of Wolverhampton College</div><h3>Certificate of Completion</h3>'
    +'<p class="muted" style="margin:0">Professionalism Programme</p>'
    +'<div class="cert-name">'+(name?esc(name):'<span class="muted">Your name</span>')+'</div>'
    +'<p class="cert-meta">'+esc(s.label)+' · '+esc(levelLabel())+'<br>Final check: '+state.quizScore+' out of 14 · '+today+'</p>'
    +'<p style="margin:16px 0 4px"><strong>My three commitments</strong></p><ul>'
    +state.pledges.map(function(i){return '<li>'+esc(PLEDGES[i])+'</li>';}).join("")+'</ul></div>'
    +'<div class="summary-print"><h3>How I rated myself</h3><ul>'
    +SELF_HABITS.map(function(h,i){return '<li>'+esc(h.split(" — ")[0])+': '+RATE_LABELS[state.selfStart[i]]+' → '+RATE_LABELS[state.selfEnd[i]]+'</li>';}).join("")
    +'</ul><h3>What I wrote</h3>'
    +MODULES.slice(0,7).map(function(m,i){
      var r=(state.reflections[m.id]||"").trim();
      return '<div class="sum-item"><b>Module '+(i+1)+': '+esc(m.title)+'</b><p>'+(r?esc(r).replace(/\n/g,"<br>"):'<span class="muted">Nothing written</span>')+'</p></div>';
    }).join("")+'</div></div>'
    +(name?'':'<label class="f">Add your name to the certificate<input type="text" id="certName" autocomplete="name" placeholder="Your full name"></label>')
    +'<div class="final-actions"><button type="button" class="btn amber" id="printBtn">Print or save as PDF</button></div>'
    +'<p class="muted">Show your certificate to your tutor. Keep your three commitments somewhere you will see them, and look back at them at half-term.</p>';
  if($("certName")) $("certName").addEventListener("change",function(){ state.name=this.value.trim(); saveProgress(); renderCertificate(); updateProgress(); });
  $("printBtn").addEventListener("click",function(){ window.print(); });
}

/* ================= WELCOME ================= */
function showWelcome(){
  $("course").hidden=true; $("welcome").hidden=false;
  $("learnerName").value=state.name||"";
  $("sectorGrid").innerHTML=SECTORS.map(function(s){
    return '<button type="button" class="sector" data-sector="'+s.id+'" aria-pressed="'+(state.sector===s.id)+'">'
      +'<span class="mono">'+s.mono+'</span><span><b>'+esc(s.label)+'</b><span>'+esc(s.sub)+'</span></span></button>';
  }).join("");
  $("levelGrid").innerHTML=LEVELS.map(function(l){
    return '<button type="button" class="level" data-level="'+l.id+'" aria-pressed="'+(state.level===l.id)+'"><b>'+esc(l.label)+'</b><span>'+esc(l.sub)+'</span></button>';
  }).join("");
  $("outlineList").innerHTML=MODULES.map(function(m,i){
    return '<li><span class="mins">'+(i<7?"Module "+(i+1):"Finish")+'</span><b>'+esc(m.title)+'</b></li>';
  }).join("");
  var started=Object.keys(state.done).length>0 || Object.keys(state.pos).some(function(k){return state.pos[k]>0;}) || state.current>0;
  if(state.sector && state.level && started){
    var doneCount=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
    $("resumeBanner").hidden=false;
    $("resumeText").innerHTML="<b>Welcome back"+(state.name?", "+esc(state.name):"")+".</b> You’ve completed "+doneCount+" of 7 modules.";
  } else $("resumeBanner").hidden=true;
  refreshStart(); window.scrollTo(0,0);
}
function refreshStart(){
  var ok=state.sector && state.level;
  $("startBtn").disabled=!ok;
  $("startHint").textContent=ok?"":"Choose your sector and level to start.";
}
function startCourse(){
  $("welcome").hidden=true; $("course").hidden=false;
  buildNav(); showModule(state.current||0);
}
function init(){
  loadProgress();
  $("sectorGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-sector]"); if(!b) return;
    state.sector=b.getAttribute("data-sector");
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("levelGrid").addEventListener("click",function(e){
    var b=e.target.closest("[data-level]"); if(!b) return;
    state.level=b.getAttribute("data-level");
    Array.prototype.forEach.call(this.children,function(c){c.setAttribute("aria-pressed",c===b?"true":"false");});
    refreshStart(); saveProgress();
  });
  $("learnerName").addEventListener("input",function(){ state.name=this.value.trim(); saveProgress(); });
  $("startBtn").addEventListener("click",startCourse);
  $("resumeBtn").addEventListener("click",startCourse);
  $("resumeClear").addEventListener("click",clearProgress);
  $("changeBtn").addEventListener("click",function(){ saveProgress(); showWelcome(); });
  $("navList").addEventListener("click",function(e){
    var b=e.target.closest("[data-nav]"); if(!b) return;
    $("side").classList.remove("open");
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
  showWelcome();
}
if($("welcome")) init();
