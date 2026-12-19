"use strict";
/* Add ?tutor=1 to the address to show the video storyboards/scripts inside each module. */
var TUTOR_VIEW=/[?&]tutor=1\b/.test(location.search);
/* ================= STATE ================= */
var state = {
  sector:null, level:null, current:0,
  done:{}, picks:{}, reflections:{}, tasks:{}, pledges:[],
  quizScore:null, quizAnswers:{}, quizAttempts:0, quizForm:0, qcDone:{},
  selfStart:{}, selfEnd:{}
};
var STATE_KEYS=["sector","level","current","done","picks","reflections","tasks","pledges","quizScore","quizAnswers","quizAttempts","quizForm","qcDone","selfStart","selfEnd"];
function freshState(){
  return {sector:null,level:null,current:0,done:{},picks:{},reflections:{},tasks:{},pledges:[],
    quizScore:null,quizAnswers:{},quizAttempts:0,quizForm:0,qcDone:{},selfStart:{},selfEnd:{}};
}
var SAVE_KEY="professionalism-programme-v3";
function saveProgress(){
  try{
    var data={};
    STATE_KEYS.forEach(function(k){ data[k]=state[k]; });
    data.name=($("learnerName")?$("learnerName").value:"");
    data.course=($("learnerCourse")?$("learnerCourse").value:"");
    localStorage.setItem(SAVE_KEY,JSON.stringify(data));
    var n=$("saveNote"); if(n) n.textContent="Saved on this device at "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})+". Reopen this page in the same browser to resume.";
  }catch(e){ var n2=$("saveNote"); if(n2) n2.textContent="Saving is not available in this browser — download a progress backup before you leave."; }
}
function loadProgress(){
  try{ var raw=localStorage.getItem(SAVE_KEY); return raw?JSON.parse(raw):null; }catch(e){ return null; }
}
function applySaved(d){
  if(!d) return;
  STATE_KEYS.forEach(function(k){
    if(d[k]!==undefined && d[k]!==null) state[k]=d[k];
  });
  if(d.name) $("learnerName").value=d.name;
  if(d.course) $("learnerCourse").value=d.course;
}
function clearProgress(){
  try{ localStorage.removeItem(SAVE_KEY); }catch(e){}
  state=freshState();
  $("learnerName").value=""; $("learnerCourse").value="";
  buildWelcome();
  $("course").style.display="none"; $("welcome").style.display="block"; window.scrollTo(0,0);
}
function $(id){return document.getElementById(id);}
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function sector(){ return SECTORS.filter(function(s){return s.id===state.sector;})[0]; }
function levelLabel(){ var l=LEVELS.filter(function(x){return x.id===state.level;})[0]; return l?l.label:""; }
function selfRatingHtml(boxId,store){
  return SELF_HABITS.map(function(h,i){
    var btns=RATE_LABELS.map(function(l,v){
      return '<button type="button" class="rate-btn" data-rate="'+i+'" data-val="'+v+'" aria-pressed="'+(store[i]===v)+'">'+l+'</button>';
    }).join("");
    return '<div class="rate-row"><div><b>'+esc(h)+'</b></div><div class="rate-btns" role="group" aria-label="'+esc(h)+'">'+btns+'</div></div>';
  }).join("");
}
function wireSelfRating(boxId,key,onChange){
  var box=$(boxId); if(!box) return;
  box.innerHTML=selfRatingHtml(boxId,state[key]);
  box._onRate=onChange;
  if(box.dataset.wired) return;
  box.dataset.wired="1";
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-rate]"); if(!b) return;
    var store=state[key];
    var i=parseInt(b.getAttribute("data-rate"),10);
    store[i]=parseInt(b.getAttribute("data-val"),10);
    Array.prototype.forEach.call(box.querySelectorAll('[data-rate="'+i+'"]'),function(c){
      c.setAttribute("aria-pressed", c===b?"true":"false");
    });
    saveProgress(); refreshStart(); if(box._onRate) box._onRate();
  });
}
function selfComplete(store){ return SELF_HABITS.every(function(_,i){return store[i]!==undefined;}); }

/* ================= WELCOME ================= */
function buildWelcome(){
  var sg=$("sectorGrid");
  sg.innerHTML = SECTORS.map(function(s){
    return '<button type="button" class="sector" data-sector="'+s.id+'" aria-pressed="false">'
      +'<span class="mono">'+s.mono+'</span><span><b>'+esc(s.label)+'</b><span>'+esc(s.sub)+'</span></span></button>';
  }).join("");
  Array.prototype.forEach.call(sg.children,function(c){c.setAttribute("aria-pressed", c.getAttribute("data-sector")===state.sector?"true":"false");});
  if(!sg.dataset.wired){ sg.dataset.wired="1";
  sg.addEventListener("click",function(e){
    var b=e.target.closest("[data-sector]"); if(!b) return;
    state.sector=b.getAttribute("data-sector");
    Array.prototype.forEach.call(sg.children,function(c){c.setAttribute("aria-pressed", c===b?"true":"false");});
    refreshStart(); saveProgress();
  }); }
  var lg=$("levelGrid");
  lg.innerHTML = LEVELS.map(function(l){
    return '<button type="button" class="level" data-level="'+l.id+'" aria-pressed="false"><b>'+esc(l.label)+'</b><span>'+esc(l.sub)+'</span></button>';
  }).join("");
  Array.prototype.forEach.call(lg.children,function(c){c.setAttribute("aria-pressed", c.getAttribute("data-level")===state.level?"true":"false");});
  if(!lg.dataset.wired){ lg.dataset.wired="1";
  lg.addEventListener("click",function(e){
    var b=e.target.closest("[data-level]"); if(!b) return;
    state.level=b.getAttribute("data-level");
    Array.prototype.forEach.call(lg.children,function(c){c.setAttribute("aria-pressed", c===b?"true":"false");});
    refreshStart(); saveProgress();
  }); }
  $("outlineList").innerHTML = MODULES.map(function(m,i){
    return '<li><span class="mins">'+(i<7?("Module "+(i+1)):"Finish")+' · ~'+m.mins+' min</span><b>'+esc(m.title)+'</b><p>'+esc(m.blurb)+'</p></li>';
  }).join("");
  wireSelfRating("selfStartBox","selfStart",null);
  ["learnerName","learnerCourse"].forEach(function(id){
    if(!$(id).dataset.wired){ $(id).dataset.wired="1"; $(id).addEventListener("input",saveProgress); }
  });
  if(!$("startBtn").dataset.wired){ $("startBtn").dataset.wired="1";
    $("startBtn").addEventListener("click",startCourse);
    $("restartBtn").addEventListener("click",function(){
      saveProgress();
      $("course").style.display="none"; $("welcome").style.display="block"; showResumeBanner(); window.scrollTo(0,0);
    });
    $("exportProgress").addEventListener("click",exportProgress);
    var cp=$("clearProgress"); if(cp) cp.addEventListener("click",clearProgress);
  }
  refreshStart(); showResumeBanner();
}
function showResumeBanner(){
  var b=$("resumeBanner"); if(!b) return;
  var doneCount=MODULES.filter(function(m){return state.done[m.id];}).length;
  if(state.sector && state.level && (doneCount>0 || Object.keys(state.reflections).length>0 || state.current>0)){
    b.className="resume-banner show";
    b.innerHTML="<b>Welcome back.</b> Saved progress found on this device: "+esc(sector().label)+" · "+esc(levelLabel())
      +" · "+doneCount+" of 8 sections complete. "
      +'<button type="button" class="btn" id="resumeBtn">Resume where I left off</button> '
      +'<button type="button" class="btn secondary" id="resumeClear">Start again (clear saved progress)</button>';
    $("resumeBtn").addEventListener("click",startCourse);
    $("resumeClear").addEventListener("click",clearProgress);
  } else { b.className="resume-banner"; b.innerHTML=""; }
}
function exportProgress(){
  saveProgress();
  var raw="{}"; try{ raw=localStorage.getItem(SAVE_KEY)||"{}"; }catch(e){}
  var blob=new Blob([raw],{type:"application/json"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="professionalism-progress-backup.json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}
function refreshStart(){
  var ok = state.sector && state.level;
  $("startBtn").disabled = !ok;
  $("startHint").textContent = ok
    ? "Ready when you are — examples and tasks will be tailored to "+sector().label+" at "+levelLabel()+"."+(selfComplete(state.selfStart)?"":" Complete the self-rating above too — your certificate needs a start and end rating.")
    : "Choose your sector and level above to begin.";
}
function startCourse(){
  $("welcome").style.display="none";
  $("course").style.display="block";
  var name=$("learnerName").value.trim(), course=$("learnerCourse").value.trim();
  $("sideWho").innerHTML = (name?("<b>"+esc(name)+"</b><br>"):"")
    + esc(sector().label)+" · "+esc(levelLabel())
    + (course?("<br>"+esc(course)):"");
  buildNav(); showModule(state.current);
  window.scrollTo(0,0);
}

/* ================= NAV / PROGRESS ================= */
function buildNav(){
  $("navList").innerHTML = MODULES.map(function(m,i){
    return '<li><button type="button" class="nav-btn" data-nav="'+i+'">'
      +'<span class="tick">'+(i+1)+'</span><span>'+esc(m.title)+'</span><span class="mins">'+m.mins+'m</span></button></li>';
  }).join("");
  if(!$("navList").dataset.wired){ $("navList").dataset.wired="1";
    $("navList").addEventListener("click",function(e){
      var b=e.target.closest("[data-nav]"); if(!b) return;
      showModule(parseInt(b.getAttribute("data-nav"),10));
    });
  }
  updateProgress();
}
function updateProgress(){
  var doneCount = MODULES.filter(function(m){return state.done[m.id];}).length;
  var pct = Math.round(doneCount/MODULES.length*100);
  $("progressFill").style.width = pct+"%";
  $("progressBar").setAttribute("aria-valuenow",pct);
  $("progressNote").textContent = doneCount+" of "+MODULES.length+" sections complete (7 modules + final check)"+(doneCount===MODULES.length?" — programme finished. Well done!":"");
  Array.prototype.forEach.call($("navList").querySelectorAll(".nav-btn"),function(b,i){
    b.classList.toggle("current", i===state.current);
    b.classList.toggle("done", !!state.done[MODULES[i].id]);
    b.querySelector(".tick").textContent = state.done[MODULES[i].id] ? "✓" : (i+1);
  });
}
function markDone(id){ state.done[id]=true; updateProgress(); saveProgress(); }

/* ================= ACTIVITY BUILDERS ================= */
function picks(id){ if(!state.picks[id]) state.picks[id]={}; return state.picks[id]; }
function classifyActivity(id, title, intro, items){
  var html = '<div class="activity" data-activity="'+id+'"><span class="act-tag">Try it</span><h3>'+esc(title)+'</h3><p>'+intro+'</p>';
  items.forEach(function(it,i){
    html += '<div class="classify-item" data-item="'+i+'"><p>'+esc(it.text)+'</p>'
      +'<div class="choice-row" role="group" aria-label="Your judgement"><button type="button" class="choice" data-val="pro">Professional</button>'
      +'<button type="button" class="choice" data-val="not">Needs work</button></div>'
      +'<div class="feedback" role="status"></div></div>';
  });
  html += '<p class="score-line" data-score></p></div>';
  return html;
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
    ? "You scored "+right+" of "+items.length+". "+(right===items.length?"A professional eye already.":"Re-read the feedback above — that judgement is what employers are looking for.")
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
    if(moduleId) checkModuleComplete(moduleId);
  });
}
function scenarioActivity(id, title, situation, options){
  var letters=["A","B","C","D"];
  var html='<div class="activity" data-activity="'+id+'"><span class="act-tag">Your call</span><h3>'+esc(title)+'</h3>'
    +'<div class="scenario"><p>'+situation+'</p></div><div class="options">';
  options.forEach(function(o,i){
    html+='<button type="button" class="option" data-opt="'+i+'"><span class="letter">'+letters[i]+'</span>'+esc(o.text)+'</button>';
  });
  html+='</div><div class="feedback" role="status"></div></div>';
  return html;
}
function showScenarioPick(root, options, i){
  Array.prototype.forEach.call(root.querySelectorAll(".option"),function(c){
    c.classList.remove("picked-right","picked-wrong");
    c.setAttribute("aria-pressed","false");
  });
  var btn=root.querySelector('[data-opt="'+i+'"]'); if(!btn) return;
  btn.setAttribute("aria-pressed","true");
  btn.classList.add(options[i].best?"picked-right":"picked-wrong");
  var fb=root.querySelector(".feedback");
  fb.className="feedback show "+(options[i].best?"good":"warn");
  fb.innerHTML="<b>"+(options[i].best?"That’s the professional call.":"Think again — here’s why.")+"</b> "+esc(options[i].why);
}
function wireScenario(id, options, moduleId){
  var root=document.querySelector('[data-activity="'+id+'"]'); if(!root) return;
  if(state.picks[id]!==undefined && typeof state.picks[id]==="number") showScenarioPick(root,options,state.picks[id]);
  root.addEventListener("click",function(e){
    var btn=e.target.closest(".option"); if(!btn) return;
    var i=parseInt(btn.getAttribute("data-opt"),10);
    state.picks[id]=i; showScenarioPick(root,options,i); saveProgress();
    if(moduleId) checkModuleComplete(moduleId);
  });
}
/* moduleRequirements[moduleId] = [{id, count}] where count is the number of items
   (1 for a scenario). Filled in by each RENDER function. */
var moduleRequirements={};
function activityDone(req){
  var p=state.picks[req.id];
  if(p===undefined) return false;
  if(typeof p==="number") return true;
  return Object.keys(p).length>=req.count;
}
function checkModuleComplete(moduleId){
  var req=moduleRequirements[moduleId]||[];
  var activitiesDone=req.every(activityDone);
  if(activitiesDone && state.qcDone[moduleId]) markDone(moduleId);
  else updateProgress();
}
function reflectBox(moduleId, prompt){
  var starters = state.level==="foundation"
    ? '<div class="starters"><b>Sentence starters to help you:</b> “I think … because …” · “For example, …” · “Next time, I will …” Short, clear sentences are perfect.</div>' : "";
  return '<div class="reflect"><label class="f">Reflection — write it down'
    +'<small>'+esc(prompt)+' This goes into your downloadable summary, so make it yours.</small>'
    +'<textarea data-reflect="'+moduleId+'" placeholder="Write a few honest sentences…">'+esc(state.reflections[moduleId]||"")+'</textarea></label>'+starters+'</div>';
}
function wireReflect(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-reflect]"),function(t){
    t.addEventListener("input",function(){ state.reflections[t.getAttribute("data-reflect")]=t.value; saveProgress(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-task]"),function(t){
    t.addEventListener("input",function(){ state.tasks[t.getAttribute("data-task")]=t.value; saveProgress(); });
  });
}
function sectorBox(html){ return '<div class="sector-box"><b>In '+esc(sector().label)+':</b>'+html+'</div>'; }
function levelTask(moduleId){
  return (LEVEL_CONTENT[moduleId]||{})[state.level] || (LEVEL_CONTENT[moduleId]||{}).foundation;
}
function stretchBox(moduleId){
  var c=levelTask(moduleId);
  if(!c) return "";
  var gloss="";
  if(c.glossary){
    gloss='<div class="glossary">'+c.glossary.map(function(g){
      return '<div><b>'+esc(g[0])+'</b>'+esc(g[1])+'</div>';
    }).join("")+'</div><p>Read the key words first. Ask your tutor if any word is new — that is professional, not a weakness.</p>';
  }
  return '<div class="level-box"><h3>'+esc(c.title)+' — '+esc(levelLabel())+'</h3>'+gloss
    +'<p><strong>Your task:</strong> '+esc(c.task)+'</p>'
    +'<label class="f">Your response to this task<small>Saved separately from your reflection and included in your summary.</small>'
    +'<textarea data-task="'+moduleId+'" placeholder="Write your response here…">'+esc(state.tasks[moduleId]||"")+'</textarea></label></div>';
}
function outcomeBox(i){
  var o=OUTCOMES[i]; if(!o) return "";
  return '<div class="outcome"><b>By the end of this '+(i<7?"module":"section")+', you will be able to:</b> '+esc(o.outcome)
    +'<div class="skill-chips" aria-label="Essential skills practised">'
    +o.skills.map(function(sk){return '<span class="skill-chip">'+esc(sk)+'</span>';}).join("")
    +'</div><p style="margin:8px 0 0;font-size:.88rem;color:var(--muted)">Essential-skills labels follow the Skills Builder Universal Framework naming (Listening, Speaking, Problem Solving, Creativity, Adapting/Staying Positive, Planning/Aiming High, Leadership, Teamwork). This programme is mapped to that language; it is not endorsed or accredited by Skills Builder or Skills England.</p></div>';
}
function modNav(i){
  var prev = i>0 ? '<button type="button" class="btn secondary" data-goto="'+(i-1)+'">← Previous</button>' : '<span></span>';
  var next = i<MODULES.length-1
    ? '<button type="button" class="btn" data-goto="'+(i+1)+'">Next: '+esc(MODULES[i+1].title)+' →</button>'
    : '<span></span>';
  return quickCheck(i)+furtherLinks(i)+'<div class="mod-nav">'+prev+next+'</div>';
}
function wireModNav(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-goto]"),function(b){
    b.addEventListener("click",function(){ showModule(parseInt(b.getAttribute("data-goto"),10)); });
  });
}

/* ================= FIGURES, DIAGRAMS, AUDIO ================= */
function figure(src,alt,caption){
  return '<figure class="figure"><img src="'+src+'" width="1280" height="720" loading="lazy" alt="'+esc(alt)+'">'
    +'<figcaption>'+caption+'</figcaption></figure>';
}
function flowDiagram(title,intro,steps,note){
  return '<div class="diagram" role="group" aria-label="'+esc(title)+'"><h3>'+esc(title)+'</h3>'
    +(intro?'<p style="margin:0;color:var(--muted)">'+intro+'</p>':"")
    +'<ol class="flow">'+steps.map(function(st,i){
        return '<li><span class="step-k">Step '+(i+1)+'</span><b>'+esc(st[0])+'</b><p>'+esc(st[1])+'</p></li>';
      }).join("")+'</ol>'
    +(note?'<p class="diagram-note">'+note+'</p>':"")+'</div>';
}
function audioCard(tag,title,prompt,src,label,transcriptHtml){
  return '<div class="audio-card"><span class="act-tag">'+esc(tag)+'</span><h3>'+esc(title)+'</h3>'
    +'<p>'+prompt+'</p>'
    +'<audio controls preload="metadata" src="'+src+'" aria-label="'+esc(label)+'"></audio>'
    +'<details><summary>Read the transcript</summary><div class="transcript">'+transcriptHtml+'</div></details></div>';
}

/* ================= MODULE CONTENT ================= */
function header(i, intro){
  var m=MODULES[i];
  return '<div class="mod-kicker">'+(i<7?("Module "+(i+1)+" of 7"):"Finish")+' · about '+m.mins+' minutes</div>'
    +'<h2>'+esc(m.title)+'</h2><p>'+intro+'</p>'+outcomeBox(i)+(TUTOR_VIEW?videoSlot(i):"");
}


RENDER.final = function(){
  var s=sector(), QUIZ=currentQuiz();
  var formName=["A","B"][(state.quizForm||0)%2];
  var quizHtml = QUIZ.map(function(item,qi){
    var opts=item.options.map(function(o,oi){
      return '<button type="button" class="option" data-quiz="'+qi+'" data-opt="'+oi+'"><span class="letter">'+["A","B","C"][oi]+'</span>'+esc(o)+'</button>';
    }).join("");
    return '<div class="classify-item"><p>'+(qi+1)+'. <span style="color:var(--muted);font-weight:400">(Module '+(item.mod+1)+')</span> '+esc(item.q)+'</p><div class="options">'+opts+'</div><div class="feedback" role="status"></div></div>';
  }).join("");
  var pledgeHtml = PLEDGES.map(function(p,i){
    return '<button type="button" class="pledge" data-pledge="'+i+'" aria-pressed="'+(state.pledges.indexOf(i)>=0)+'">'+esc(p)+'</button>';
  }).join("");
  return {html:
    header(7,"Fourteen new questions — two from each module, none repeated from the quick checks — then your end self-rating and three commitments. <strong>Pass mark: "+PASS_MARK+" of 14.</strong> Each answer locks once chosen and you will not see which are right until you have answered all fourteen, so think before you tap. If you pass, every answer is explained. If you do not, you will be pointed to the modules to revisit and can retake with a different set of questions. Your certificate is issued only when all seven modules are complete, you pass this check, and you choose three pledges.")
    + '<div class="activity" id="quizBox"><span class="act-tag">Final check · set '+formName+'</span><h3>Fourteen questions · pass mark '+PASS_MARK+' of 14</h3>'
    + quizHtml + '<p class="score-line" id="quizScore" role="status"></p><div id="quizRetry"></div></div>'
    + '<h3>Rate yourself now — end of programme</h3>'
    + '<p>Same five habits as at the start. Be honest: this is for your summary and your half-term review, not a grade.</p>'
    + '<div id="selfEndBox"></div>'
    + '<h3>Your professionalism pledge</h3>'
    + '<p>Choose <strong>exactly three</strong> commitments for your first term in '+esc(s.label)+'. Pick the ones that will make the biggest difference for you — not the easiest ones.</p>'
    + '<div class="pledge-grid" id="pledgeGrid">'+pledgeHtml+'</div>'
    + '<p class="score-line" id="pledgeCount" role="status">'+state.pledges.length+' of 3 chosen</p>'
    + '<div id="certArea"></div>'
    + modNav(7),
    wire:function(){
      Object.keys(state.quizAnswers).forEach(function(k){
        var qi=parseInt(k,10), oi=state.quizAnswers[k];
        var btn=document.querySelector('[data-quiz="'+qi+'"][data-opt="'+oi+'"]');
        if(btn) lockQuizAnswer(qi,oi,btn);
      });
      updateQuizScore();
      $("quizBox").addEventListener("click",function(e){
        var btn=e.target.closest("[data-quiz]"); if(!btn || btn.disabled) return;
        var qi=parseInt(btn.getAttribute("data-quiz"),10), oi=parseInt(btn.getAttribute("data-opt"),10);
        if(state.quizAnswers[qi]!==undefined) return; /* locked */
        state.quizAnswers[qi]=oi;
        lockQuizAnswer(qi,oi,btn);
        updateQuizScore(); saveProgress(); maybeFinish();
      });
      wireSelfRating("selfEndBox","selfEnd",maybeFinish);
      $("pledgeGrid").addEventListener("click",function(e){
        var btn=e.target.closest("[data-pledge]"); if(!btn) return;
        var i=parseInt(btn.getAttribute("data-pledge"),10);
        var at=state.pledges.indexOf(i);
        if(at>=0){ state.pledges.splice(at,1); btn.setAttribute("aria-pressed","false"); }
        else if(state.pledges.length<3){ state.pledges.push(i); btn.setAttribute("aria-pressed","true"); }
        else {
          $("pledgeCount").textContent="You already have three pledges — that limit is deliberate, so you focus on the commitments that matter most. Tap a chosen pledge to swap it for this one.";
          return;
        }
        $("pledgeCount").textContent=state.pledges.length+" of 3 chosen"+(state.pledges.length===3?" — that's your pledge.":"");
        saveProgress(); maybeFinish();
      });
      maybeFinish();
    }};
};
/* Lock an answer without revealing whether it is right. */
function lockQuizAnswer(qi,oi,btn){
  var itemEl=btn.closest(".classify-item");
  Array.prototype.forEach.call(itemEl.querySelectorAll(".option"),function(c){ c.disabled=true; });
  btn.classList.add("picked-locked");
  btn.setAttribute("aria-pressed","true");
  var fb=itemEl.querySelector(".feedback");
  fb.className="feedback show neutral";
  fb.innerHTML="<b>Answer locked.</b> You will see your result when all fourteen are answered.";
}
/* After a pass, show every answer with its explanation. */
function revealQuiz(){
  var QUIZ=currentQuiz();
  Array.prototype.forEach.call(document.querySelectorAll("#quizBox .classify-item"),function(itemEl,qi){
    var chosen=state.quizAnswers[qi], item=QUIZ[qi], correct=chosen===item.answer;
    Array.prototype.forEach.call(itemEl.querySelectorAll(".option"),function(c){
      var oi=parseInt(c.getAttribute("data-opt"),10);
      c.classList.remove("picked-locked");
      if(oi===item.answer) c.classList.add("picked-right");
      else if(oi===chosen) c.classList.add("picked-wrong");
    });
    var fb=itemEl.querySelector(".feedback");
    fb.className="feedback show "+(correct?"good":"warn");
    fb.innerHTML="<b>"+(correct?"Correct.":"Not this time.")+"</b> "+esc(item.why);
  });
}
function updateQuizScore(){
  var QUIZ=currentQuiz();
  var n=Object.keys(state.quizAnswers).length;
  var right=Object.keys(state.quizAnswers).filter(function(k){return state.quizAnswers[k]===QUIZ[k].answer;}).length;
  var el=$("quizScore"); if(!el) return;
  var retry=$("quizRetry");
  if(n===QUIZ.length){
    state.quizScore=right;
    if(right>=PASS_MARK){
      el.textContent="Final check: "+right+" of "+QUIZ.length+" — pass (pass mark "+PASS_MARK+"). Well done. Every answer is explained above.";
      revealQuiz();
      if(retry) retry.innerHTML="";
    } else {
      el.textContent="Final check: "+right+" of "+QUIZ.length+" — below the pass mark of "+PASS_MARK+".";
      var missed={};
      QUIZ.forEach(function(item,qi){ if(state.quizAnswers[qi]!==item.answer) missed[item.mod]=true; });
      if(retry){
        retry.innerHTML='<p><strong>What to revisit:</strong> '
          +Object.keys(missed).map(function(m){return '<button type="button" class="btn secondary" style="margin:4px 6px 4px 0" data-goto="'+m+'">Module '+(parseInt(m,10)+1)+': '+esc(MODULES[m].title)+'</button>';}).join("")
          +'</p><p>The retake uses a different set of fourteen questions. Your attempt count is recorded on your summary.</p>'
          +'<div class="final-actions"><button type="button" class="btn" id="retakeBtn">Retake with a new set of questions</button></div>';
        wireModNav();
        $("retakeBtn").addEventListener("click",function(){
          state.quizAnswers={}; state.quizScore=null; state.quizAttempts=(state.quizAttempts||0)+1;
          state.quizForm=((state.quizForm||0)+1)%QUIZ_FORMS.length;
          delete state.done.final; saveProgress(); showModule(7);
        });
      }
    }
  } else {
    state.quizScore=null;
    el.textContent=n+" of "+QUIZ.length+" answered (pass mark "+PASS_MARK+"). Answers lock once chosen.";
    if(retry) retry.innerHTML="";
  }
}
function certRequirements(){
  var modulesDone=MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length;
  return [
    {ok:modulesDone===7,label:"All 7 modules complete — activities and quick checks ("+modulesDone+" of 7 done)",
     action:modulesDone<7?{text:"Go to first incomplete module",goto:MODULES.slice(0,7).findIndex(function(m){return !state.done[m.id];})}:null},
    {ok:state.quizScore!==null && state.quizScore>=PASS_MARK,
     label:"Final check passed — "+(state.quizScore===null?"not yet completed":state.quizScore+" of 14")+" (pass mark "+PASS_MARK+" of 14)",action:null},
    {ok:selfComplete(state.selfStart)&&selfComplete(state.selfEnd),
     label:"Start and end self-ratings completed"+(selfComplete(state.selfStart)?"":" — start rating missing: use “Change sector or level” to return to set-up"),action:null},
    {ok:state.pledges.length===3,label:"Three pledges chosen ("+state.pledges.length+" of 3)",action:null}
  ];
}
function maybeFinish(){
  var area=$("certArea"); if(!area) return;
  var reqs=certRequirements();
  var allOk=reqs.every(function(r){return r.ok;});
  var checklist='<h3>Certificate checklist</h3><ul class="checklist">'
    +reqs.map(function(r){
      return '<li class="'+(r.ok?"done":"")+'">'+(r.ok?"✓ ":"○ ")+esc(r.label)
        +(r.action?'<button type="button" class="btn secondary" data-goto="'+r.action.goto+'">'+esc(r.action.text)+'</button>':"")
        +'</li>';
    }).join("")+'</ul>';
  if(!allOk){
    if(state.done.final){ delete state.done.final; updateProgress(); }
    area.innerHTML=checklist+'<p style="color:var(--muted)">Your certificate is generated here once every item above is ticked. Nothing is issued for incomplete modules or a score below the pass mark.</p>';
    wireModNav();
    return;
  }
  markDone("final");
  var name=$("learnerName").value.trim()||"College learner";
  var course=$("learnerCourse").value.trim();
  var today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  var ratingRows=SELF_HABITS.map(function(h,i){
    return '<li>'+esc(h.split(" — ")[0])+': '+RATE_LABELS[state.selfStart[i]]+' → '+RATE_LABELS[state.selfEnd[i]]+'</li>';
  }).join("");
  area.innerHTML = checklist
    +'<div class="cert"><div class="cert-kicker">City of Wolverhampton College · BLT</div>'
    +'<h3>Certificate of Completion</h3>'
    +'<p style="margin:0;color:var(--muted)">Professionalism Programme — first-week induction</p>'
    +'<div class="cert-name">'+esc(name)+'</div>'
    +'<p class="cert-meta">'+esc(sector().label)+' · '+esc(levelLabel())+(course?(' · '+esc(course)):'')+'<br>'
    +'Modules completed: 7 of 7 · Final check: '+state.quizScore+' of 14 (pass mark '+PASS_MARK+')'
    +((state.quizAttempts||0)>0?(' · Attempts: '+((state.quizAttempts||0)+1)):'')+' · '+today+'</p>'
    +'<p style="margin:16px 0 0"><strong>My three professionalism commitments:</strong></p>'
    +'<ul>'+state.pledges.map(function(i){return '<li>'+esc(PLEDGES[i])+'</li>';}).join("")+'</ul>'
    +'<p style="margin:16px 0 0"><strong>Self-rating, start → end:</strong></p><ul>'+ratingRows+'</ul>'
    +'<p class="cert-meta">This certificate records completion of this college induction programme only. It is not externally accredited or independently verified.</p>'
    +'</div>'
    +'<div class="final-actions">'
    +'<button type="button" class="btn amber" id="downloadBtn">Download my summary (.txt)</button>'
    +'<button type="button" class="btn secondary" id="certDownloadBtn">Download certificate (.html — print from your browser)</button>'
    +'<button type="button" class="btn secondary" id="copyBtn">Copy summary</button>'
    +'</div><div class="toast" id="copyToast" role="status"></div>'
    +'<p style="color:var(--muted)">Show this to your tutor as evidence of completion. Keep your three commitments somewhere visible — on your locker, your phone wallpaper, or the front of your folder — and review them at half-term: re-rate the five habits and note what changed.</p>';
  $("downloadBtn").addEventListener("click",function(){ downloadBlob(summaryText(),"text/plain;charset=utf-8","professionalism-programme-summary.txt"); });
  $("certDownloadBtn").addEventListener("click",function(){ downloadBlob(certificateHtml(),"text/html;charset=utf-8","professionalism-certificate.html"); });
  $("copyBtn").addEventListener("click",function(){
    var done=function(msg){ var t=$("copyToast"); t.textContent=msg; t.className="toast show"; };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(summaryText()).then(function(){done("Summary copied — paste it into an email to your tutor.");},
        function(){done("Copy didn't work here — use the download button instead.");});
    } else { done("Copy isn't available here — use the download button instead."); }
  });
  saveProgress();
}
function downloadBlob(text,type,filename){
  var blob=new Blob([text],{type:type});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}
function certificateHtml(){
  var name=$("learnerName").value.trim()||"College learner";
  var course=$("learnerCourse").value.trim();
  var today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  return '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Professionalism Programme Certificate</title>'
    +'<style>body{font-family:system-ui,sans-serif;margin:40px;color:#16283c}.cert{border:3px solid #f2a541;border-radius:20px;padding:40px;text-align:center;max-width:760px;margin:auto}'
    +'.k{letter-spacing:.14em;text-transform:uppercase;font-size:12px;font-weight:800;color:#0a5c64}.name{font-size:28px;font-weight:800;color:#12325a}'
    +'ul{text-align:left;max-width:480px;margin:14px auto}.meta{color:#52667c}@media print{body{margin:0}}</style></head><body><div class="cert">'
    +'<div class="k">City of Wolverhampton College · BLT</div><h1>Certificate of Completion</h1>'
    +'<p>Professionalism Programme — first-week induction</p><div class="name">'+esc(name)+'</div>'
    +'<p class="meta">'+esc(sector().label)+' · '+esc(levelLabel())+(course?(' · '+esc(course)):'')+'<br>'
    +'Modules completed: 7 of 7 · Final check: '+state.quizScore+' of 14 (pass mark '+PASS_MARK+') · '+today+'</p>'
    +'<p><strong>My three professionalism commitments:</strong></p><ul>'
    +state.pledges.map(function(i){return '<li>'+esc(PLEDGES[i])+'</li>';}).join("")+'</ul>'
    +'<p class="meta">Records completion of this college induction programme only; not externally accredited or independently verified. Review pledges at half-term.</p>'
    +'</div></body></html>';
}

function summaryText(){
  var name=$("learnerName").value.trim()||"College learner";
  var course=$("learnerCourse").value.trim();
  var today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  var lines=[
   "PROFESSIONALISM PROGRAMME — COMPLETION SUMMARY",
   "City of Wolverhampton College · BLT (Business Learning Technology)",
   "",
   "Name: "+name,
   "Sector: "+sector().label,
   "Level: "+levelLabel(),
   course?("Course: "+course):null,
   "Date completed: "+today,
   "Final check score: "+state.quizScore+" of 14 (pass mark "+PASS_MARK+")",
   "Final check attempts: "+((state.quizAttempts||0)+1),
   "",
   "MY THREE PROFESSIONALISM COMMITMENTS"
  ].filter(Boolean);
  state.pledges.forEach(function(i,n){ lines.push((n+1)+". "+PLEDGES[i]); });
  lines.push("","MY REFLECTIONS");
  MODULES.slice(0,7).forEach(function(m){
    lines.push("","— "+m.title+" —");
    lines.push(state.reflections[m.id] && state.reflections[m.id].trim() ? state.reflections[m.id].trim() : "(no reflection written)");
    var t=levelTask(m.id);
    if(t){
      lines.push("Level task ("+t.title+"): "+t.task);
      lines.push("My response: "+(state.tasks[m.id] && state.tasks[m.id].trim() ? state.tasks[m.id].trim() : "(no response written)"));
    }
  });
  lines.push("","SELF-RATING (start -> end)");
  SELF_HABITS.forEach(function(h,i){
    lines.push("- "+h+": "+(state.selfStart[i]!==undefined?RATE_LABELS[state.selfStart[i]]:"not rated")+" -> "+(state.selfEnd[i]!==undefined?RATE_LABELS[state.selfEnd[i]]:"not rated"));
  });
  lines.push("","Modules completed: "+MODULES.slice(0,7).filter(function(m){return state.done[m.id];}).length+" of 7");
  lines.push("Certificate records completion of this induction programme only; not externally accredited or verified.");
  lines.push("Half-term review: re-rate the five habits and review the three pledges.");
  return lines.join("\n");
}

/* ================= VIDEO SLOTS & QUICK CHECKS ================= */
function videoSlot(i){
  if(i>=7) return "";
  var v=getVideo(i,sector());
  var scenes=v.scenes.map(function(sc,n){
    return '<div class="script-scene"><b>Scene '+(n+1)+'</b>'
      +'<p class="visual">VISUAL: '+esc(sc[0])+'</p><p>'+esc(sc[1])+'</p></div>';
  }).join("");
  return '<div class="video-slot"><div class="storyboard-strip">'
    +'<b>For tutors — storyboard &amp; script:</b><span>'+esc(v.title)+' ('+esc(v.dur)+' to film or animate). This is a production script, not a playable video; the spoken audio in this programme is in the Listen cards.</span></div>'
    +'<details><summary>Read the full script / storyboard (also the transcript for any filmed version)</summary>'
    +'<p style="color:var(--muted)">Narration/dialogue word-for-word, with visual direction per scene. Sector examples update automatically for '+esc(sector().label)+'. Production guidance: film in landscape, caption every spoken line, keep this script as the transcript, describe key visuals in narration, and check contrast and text size before publishing.</p>'
    +scenes+'</details></div>';
}

function quickCheck(i){
  if(i>=7) return "";
  var items=QUICK_CHECKS[i].map(function(item,qi){
    var opts=item.options.map(function(o,oi){
      return '<button type="button" class="option" data-qc="'+qi+'" data-opt="'+oi+'"><span class="letter">'+["A","B","C"][oi]+'</span>'+esc(o)+'</button>';
    }).join("");
    return '<div class="classify-item"><p>'+(qi+1)+'. '+esc(item.q)+'</p><div class="options">'+opts+'</div><div class="feedback" role="status"></div></div>';
  }).join("");
  return '<div class="activity" id="quickCheck"><span class="act-tag">Quick check quiz</span><h3>Check your learning</h3>'
    +'<p>Two questions on this module — instant feedback, no pressure.</p>'+items
    +'<p class="score-line" id="qcScore"></p></div>';
}
function showQcPick(box,i,qi,oi){
  var item=QUICK_CHECKS[i][qi];
  var itemEl=box.querySelectorAll(".classify-item")[qi]; if(!itemEl) return;
  Array.prototype.forEach.call(itemEl.querySelectorAll(".option"),function(c){
    c.classList.remove("picked-right","picked-wrong"); c.setAttribute("aria-pressed","false");
  });
  var btn=itemEl.querySelector('[data-opt="'+oi+'"]');
  var correct=oi===item.answer;
  btn.setAttribute("aria-pressed","true");
  btn.classList.add(correct?"picked-right":"picked-wrong");
  var fb=itemEl.querySelector(".feedback");
  fb.className="feedback show "+(correct?"good":"warn");
  fb.innerHTML="<b>"+(correct?"Correct.":"Not quite — try another option.")+"</b> "+(correct?esc(item.why):"");
}
function qcScore(i){
  var p=picks("qc-"+MODULES[i].id), keys=Object.keys(p), n=keys.length;
  var right=keys.filter(function(k){return p[k]===QUICK_CHECKS[i][k].answer;}).length;
  $("qcScore").textContent = n===2 ? ("Quick check: "+right+" of 2."+(right===2?" Module nailed.":" Have another go at the one you missed.")) : (n? n+" of 2 answered":"");
}
function wireQuickCheck(i){
  var box=$("quickCheck"); if(!box||i>=7) return;
  var key="qc-"+MODULES[i].id, p=picks(key);
  Object.keys(p).forEach(function(qi){ showQcPick(box,i,parseInt(qi,10),p[qi]); });
  qcScore(i);
  box.addEventListener("click",function(e){
    var btn=e.target.closest("[data-qc]"); if(!btn) return;
    var qi=parseInt(btn.getAttribute("data-qc"),10), oi=parseInt(btn.getAttribute("data-opt"),10);
    picks(key)[qi]=oi; showQcPick(box,i,qi,oi); qcScore(i);
    if(Object.keys(picks(key)).length===2){ state.qcDone[MODULES[i].id]=true; checkModuleComplete(MODULES[i].id); }
    saveProgress();
  });
}

/* ================= FURTHER GUIDANCE LINKS ================= */
/* Module-matched, reputable UK sources, free, no login. Checked Dec 2026.
   College absence, safeguarding and support routes are local: tutors add them
   where prompted in Modules 2, 5 and 6 rather than this page guessing them. */
function furtherLinks(i){
  var links=FURTHER_LINKS[i]; if(!links) return "";
  return '<div class="further"><h3>Further guidance — free, no login needed</h3>'
    +'<p style="color:var(--muted);margin:0">Reputable UK websites to explore this topic in more depth. They open in a new tab.</p>'
    +'<div class="further-grid">'+links.map(function(l){
      return '<a href="'+l.url+'" target="_blank" rel="noopener noreferrer"><b>'+esc(l.title)+' ↗</b>'
        +'<span>'+esc(l.desc)+'</span><span class="src">'+esc(l.src)+'</span></a>';
    }).join("")+'</div></div>';
}

/* ================= SHOW MODULE ================= */
function showModule(i){
  state.current=i;
  var m=MODULES[i];
  var rendered=RENDER[m.id]();
  $("moduleMain").innerHTML=rendered.html;
  if(rendered.wire) rendered.wire();
  wireReflect(); wireModNav(); wireQuickCheck(i); updateProgress(); saveProgress();
  if(window.innerWidth<=860){ $("moduleMain").scrollIntoView({behavior:"auto",block:"start"}); } else { window.scrollTo(0,0); }
  $("moduleMain").focus({preventScroll:true});
}

/* ================= TUTOR CONTENT PACK ================= */
function stripHtml(html){
  var d=document.createElement("div"); d.innerHTML=html;
  return (d.textContent||"").replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,"\n\n").trim();
}
function tutorPackText(){
  var L=[];
  var savedSector=state.sector, savedLevel=state.level;
  if(!state.sector) state.sector="business";
  if(!state.level) state.level="foundation";
  var chosenSector = savedSector ? sector() : null;
  L.push("# Professionalism Programme — Tutor Content Pack");
  L.push("City of Wolverhampton College · BLT (Business Learning Technology)");
  L.push("");
  L.push("Format of this pack: a single Markdown (.md) text file. It contains the full");
  L.push("module text, outcomes, timings, level differentiation, activity answers,");
  L.push("quick-check answers, reflection prompts, sector standards, full video");
  L.push("scripts/storyboards and the final-check answer key. Nothing else is bundled.");
  L.push("");
  L.push("## Before you deliver — add your local details (placeholders)");
  L.push("- College absence-reporting route (phone/app, deadline): [ADD]");
  L.push("- Placement absence contact: [ADD]");
  L.push("- Safeguarding contact and reporting route: [ADD]");
  L.push("- Student support / wellbeing service: [ADD]");
  L.push("- IT help for account/password problems: [ADD]");
  L.push("These are deliberately not guessed in the learner programme; Modules 2, 5");
  L.push("and 6 prompt learners to record them from you.");
  L.push("");
  L.push("## Programme design");
  L.push("- Seven chunked modules + final check, about 90 minutes total (usually two or three sittings), Entry level/ESOL to HND, 16+ and adult learners.");
  L.push("- 14 sector pathways; examples, scenarios and standards swap by sector.");
  L.push("- No learner login. Progress auto-saves in the learner's browser (local storage");
  L.push("  on that device only) with a downloadable JSON progress backup. A static page");
  L.push("  cannot provide LMS/SCORM tracking, central records or verified certification;");
  L.push("  collect the downloaded learner summary/certificate as induction evidence.");
  L.push("- Certificate gating: all 7 modules complete (activities + quick checks),");
  L.push("  final check at or above the pass mark ("+PASS_MARK+" of 14, two questions per module),");
  L.push("  start and end self-ratings, and exactly three pledges. Below pass mark,");
  L.push("  learners get a re-teach route naming the modules missed and retake on the");
  L.push("  other question set (A/B alternate). Answers are not shown until a pass;");
  L.push("  attempts are recorded on the summary. Answers lock once chosen.");
  L.push("- Essential-skills labels follow Skills Builder Universal Framework naming");
  L.push("  (Listening, Speaking, Problem Solving, Creativity, Adapting/Staying Positive,");
  L.push("  Planning/Aiming High, Leadership, Teamwork). Mapped in language only — not");
  L.push("  endorsed or accredited by Skills Builder or Skills England.");
  L.push("- Differentiation: Entry–Level 2/ESOL = glossary, sentence starters, simpler tasks;");
  L.push("  Level 3 = applied judgement; Level 4-HND = leadership, ethics, stakeholders,");
  L.push("  professional boundaries. All three versions are printed per module below.");
  L.push("- Visuals: generated illustrations (welcome hero; reliability, teamwork,");
  L.push("  digital footprint and interview module images, each with alt text and a");
  L.push("  learning caption) plus text-based diagrams with text equivalents:");
  L.push("  professionalism payoff chain (M1), reliability timeline (M2),");
  L.push("  communication do/don't and email anatomy (M3), presentation checklist");
  L.push("  (M4), feedback loop (M5), S.T.O.P. before you post (M6), STAR (M7).");
  L.push("- Audio (optional, never autoplays, transcripts in page): under-30-second welcome");
  L.push("  narration; Module 3 listen-and-decide difficult-conversation dialogue;");
  L.push("  Module 7 spoken STAR answer. Audio is not gated: reading the transcript");
  L.push("  counts, and no assessment depends on hearing it.");
  L.push("- Accessibility: keyboard-operable controls, visible focus, aria-labelled");
  L.push("  progress and feedback, reduced-motion support, skip link, mobile layout");
  L.push("  with compact navigation. Offer large-print/reading support per learner need.");
  L.push("");
  L.push("## Video production & accessibility guidance");
  L.push("Each module has a script/storyboard (60-90 seconds), hidden from learners and shown");
  L.push("in tutor view (add ?tutor=1 to the page address). There is no");
  L.push("playable video in the programme; do not present the slot as one. If filming:");
  L.push("landscape, captions for every spoken line, publish the script as transcript,");
  L.push("narrate key visuals, avoid text-only information, check contrast/text size,");
  L.push("use diverse learners and sector settings, obtain consent, never film real");
  L.push("clients/patients/children/service users. Full scripts are at the end.");
  L.push("");
  MODULES.forEach(function(m,i){
    L.push("");
    L.push("## "+(i<7?("Module "+(i+1)):"Finish")+": "+m.title+" (~"+m.mins+" min)");
    L.push("- Focus: "+m.blurb);
    L.push("- Learner outcome: "+OUTCOMES[i].outcome);
    L.push("- Essential skills: "+OUTCOMES[i].skills.join(", "));
    L.push("- Tutor note: "+TUTOR_NOTES[i].outcome);
    L.push("- Chunk structure: "+TUTOR_NOTES[i].chunk);
    L.push("- Reuse idea: "+TUTOR_NOTES[i].reuse);
    if(i<7){
      ["foundation","intermediate","higher"].forEach(function(lv){
        var c=LEVEL_CONTENT[m.id][lv];
        L.push("- Differentiation ("+(lv==="foundation"?"Entry–Level 2/ESOL":lv==="intermediate"?"Level 3":"Level 4-HND")+"): "+c.title+". Task: "+c.task);
        if(c.glossary) c.glossary.forEach(function(g){ L.push("  - Glossary: "+g[0]+" = "+g[1]); });
      });
      L.push("");
      L.push("### Full module text (as learners see it, "+sector().label+" / "+levelLabel()+" version)");
      L.push(stripHtml(RENDER[m.id]().html));
      L.push("");
      L.push("### Activity answers");
      ACTIVITY_ANSWERS[i].forEach(function(a){ L.push("- "+a); });
      L.push("");
      L.push("### Quick-check answers");
      QUICK_CHECKS[i].forEach(function(q,qi){
        L.push((qi+1)+". "+q.q+" -> "+q.options[q.answer]+" ("+q.why+")");
      });
    }
  });
  L.push("");
  L.push("## Sector standards (all 14 pathways)");
  SECTORS.forEach(function(sec){
    L.push("");
    L.push("### "+sec.label+" ("+sec.sub+")");
    L.push("- Workplaces: "+sec.workplaces);
    L.push("- Works with: "+sec.people);
    L.push("- Presentation standard: "+sec.presentation);
    L.push("- If late/absent: "+sec.reliability);
    L.push("- Core trust standard: "+sec.trust);
    L.push("- Example task for scenarios: "+sec.task);
    L.push("- Sector authoritative link: [ADD your sector body / code of practice link]");
  });
  L.push("");
  L.push("## Full video scripts / storyboards");
  L.push(chosenSector ? ("Sector examples below use "+chosenSector.label+".")
                     : "No sector was selected when this pack was downloaded, so bracketed placeholders mark where sector examples swap in.");
  var scriptSector = chosenSector || {label:"[your sector]",people:"[the people you serve]",
    task:"[a typical sector task]",reliability:"[knock-on effect of lateness]",
    presentation:"[sector presentation standard]",trust:"[core trust standard]"};
  for(var vi=0; vi<7; vi++){
    var v=getVideo(vi,scriptSector);
    L.push("");
    L.push("### Module "+(vi+1)+" video: "+v.title+" ("+v.dur+")");
    v.scenes.forEach(function(sc,n){
      L.push("- Scene "+(n+1)+" VISUAL: "+sc[0]);
      L.push("  SCRIPT: "+sc[1]);
    });
  }
  L.push("");
  L.push("## Further guidance links (free, no login)");
  MODULES.forEach(function(m,i){
    L.push(""); L.push("### "+m.title);
    FURTHER_LINKS[i].forEach(function(l){ L.push("- "+l.title+" ("+l.src+"): "+l.url+" — "+l.desc); });
  });
  L.push("");
  L.push("## Final check — blueprint and answer key (pass mark "+PASS_MARK+" of 14)");
  QUIZ_FORMS.forEach(function(form,f){
    L.push(""); L.push("### Set "+["A","B"][f]+(f===0?" (first attempt)":" (used on retake; attempts alternate A/B)"));
    form.forEach(function(q,i){ L.push((i+1)+". [Module "+(q.mod+1)+"] "+q.q+" -> "+q.options[q.answer]+" ("+q.why+")"); });
  });
  L.push("");
  L.push("## Self-rating (start and end)");
  SELF_HABITS.forEach(function(h){ L.push("- "+h+" (Not yet / Sometimes / Usually / Consistently)"); });
  L.push("");
  L.push("## Pledge bank (learners choose exactly 3; review at half-term)");
  PLEDGES.forEach(function(p){ L.push("- "+p); });
  state.sector=savedSector; state.level=savedLevel;
  return L.join("\n");
}
function wireTutorPack(){
  var b=$("tutorDownload"); if(!b || b.dataset.wired) return;
  b.dataset.wired="1";
  b.addEventListener("click",function(){
    var blob=new Blob([tutorPackText()],{type:"text/markdown;charset=utf-8"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="professionalism-tutor-content-pack.md";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
  });
}

document.addEventListener("play",function(e){
  if(e.target && e.target.tagName==="AUDIO"){
    Array.prototype.forEach.call(document.querySelectorAll("audio"),function(a){
      if(a!==e.target && !a.paused) a.pause();
    });
  }
},true);
applySaved(loadProgress());
buildWelcome();
wireTutorPack();
