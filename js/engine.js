"use strict";
/* ================= ACTIVITY ENGINE (December 2026) =================
   Brought across from the Digital Literacy course so both courses work the same way:
   - Do it now: a practical task with boxes that are checked properly (real words, and what the task asks for).
   - Remember Module N?: one question from an earlier module, so learning sticks.
   - A different running order for every module, so learners can't predict what comes next.
   Feedback is shown, read out by screen readers through a live region, and has a Listen button
   once its recording exists. */

function work(id){ if(!state.work) state.work={}; if(!state.work[id]) state.work[id]={}; return state.work[id]; }
function liveHtml(id){ return "<p class='sr' role='status' aria-live='polite' id='live_"+id+"'></p>"; }
function fbHtml(id){ return "<div class='feedback' id='"+id+"'><div class='fb-text'></div><div class='fb-audio'></div></div>"; }
function say(liveId, text){
  var l=$("live_"+liveId); if(!l) return; l.textContent="";
  setTimeout(function(){ l.textContent=text; }, 60);
}
/* quiet: the page is only being drawn again, so nothing is announced or played. */
function setFb(boxId, liveId, good, html, clips, quiet){
  var f=$(boxId); if(!f) return;
  f.className="feedback show "+(good?"good":"warn");
  f.querySelector(".fb-text").innerHTML=html;
  var a=f.querySelector(".fb-audio"); a.innerHTML="";
  if(window.Narr && Narr.feedbackBar && clips && clips.length) Narr.feedbackBar(a, clips, !quiet);
  if(!quiet) say(liveId, f.querySelector(".fb-text").textContent.replace(/\s+/g," ").trim());
}

/* ---------- Which level the learner is on ---------- */
function isY2(){ return state.level==="l3y2"; }
function isEntry(){ return state.level==="foundation"; }
/* Clip names: Year 2 has its own recordings, starting y2-. */
function clipPre(){ return isY2() ? "y2-" : ""; }

/* ---------- Do it now ---------- */
var DOIT_KINDS={
  email:{test:function(v){ return /^\s*(hello|hi|hiya|dear|(good )?(morning|afternoon|evening))\b/i.test(v) && /(thank|regards|best wishes|many thanks|yours sincerely|yours faithfully)/i.test(v); },
    hint:"Start with a greeting, like Dear and their name, and end with Kind regards or Thank you, then your name."},
  subject:{test:function(v){ return (v.match(/[A-Za-z0-9']+/g)||[]).length>=3; }, hint:"Write a subject of a few words that says what the email is about."},
  time:{test:function(v){ return /\b([01]?\d|2[0-3])[:.]?[0-5]\d\b|\b\d{1,2}\s?(am|pm)\b/i.test(v); }, hint:"Put a time, like 7:45 or 7.45am."},
  person:{test:function(v){ return /\b(tutor|supervisor|manager|teacher|mentor|boss|team leader|line manager|placement|college|office|mr|mrs|ms|miss|dr)\b/i.test(v) || /\b[A-Z][a-z]+\b/.test(v); }, hint:"Say who: their name or their job, like my placement supervisor."},
  star:{test:function(v){ return (v.match(/[A-Za-z']+/g)||[]).length>=8; }, hint:"Write at least one full sentence here."},
  result:{test:function(v){ return (v.match(/[A-Za-z']+/g)||[]).length>=8 && /\b(so|which|as a result|result|meant|led to|then|because|now|after|ended|finished|got|was|were)\b/i.test(v); }, hint:"Say what happened in the end because of what you did."},
  date:{test:function(v){ return /\b\d{1,2}(st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(v) || /\b\d{1,2}[\/.-]\d{1,2}([\/.-]\d{2,4})?\b/.test(v) || /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(v); }, hint:"Put a date or a day, like Friday 14 May."},
  list:{test:function(v){ return v.split(/[\n,;]+|\band\b/).filter(function(x){ return (x.match(/[A-Za-z']+/g)||[]).length>=2; }).length>=3; }, hint:"List at least three steps, one per line or separated by commas."},
  noted:{test:function(v){ return (v.match(/[A-Za-z']+/g)||[]).length>=6; }, hint:"Say what you noticed in a full sentence."},
  action:{test:function(v){ return /\b(next time|try|could|will|start|stop|keep|check|ask|use|make|plan|practise|practice)\b/i.test(v); }, hint:"Say what they could do next time, like 'Next time, try…'"},
  headline:{test:function(v){ var w=(v.match(/[A-Za-z']+/g)||[]).length; return w>=4 && w<=25; }, hint:"Keep a headline to one line, about 4 to 25 words: your course, your sector and what you're aiming for."}
};
function fieldProblem(f, v){
  v=String(v||"").trim(); var min=f.min||3;
  if(!v) return "Fill this in.";
  if(v.length<min) return "Write a bit more.";
  var words=v.match(/[A-Za-z\u00C0-\u024F']+/g)||[];
  var real=words.filter(function(w){ return w.length>=2 && /[aeiouy]/i.test(w) && !/(.)\1\1/i.test(w) && !/^(asdf|qwer|zxcv|sdf|jkl)/i.test(w); });
  var uniq={}; real.forEach(function(w){ uniq[w.toLowerCase()]=1; });
  var need=Math.max(1, Math.round(min/10));
  if(f.kind!=="time" && f.kind!=="date" && (real.length<need || Object.keys(uniq).length<Math.min(need,3))) return "Use real words, so it makes sense to someone reading it.";
  if(f.kind && DOIT_KINDS[f.kind] && !DOIT_KINDS[f.kind].test(v)) return DOIT_KINDS[f.kind].hint;
  return "";
}
function F(k,label,min,long,ph,kind){ return {k:k,label:label,min:min||3,long:!!long,ph:ph||"",kind:kind||""}; }
var DOIT_FIELDS={};
function doItComplete(id,fields,checklist){
  var w=(state.work||{})[id]; if(!w || !w.f) return false;
  return fields.every(function(f){ return !fieldProblem(f, w.f[f.k]); })
    && checklist.every(function(_,i){ return w.ticks && w.ticks[i]; });
}
/* clip: the task's own recording (it reads the screen). Shared feedback clips are common-doit-… */
function doItScreen(t, id, intro, fields, checklist, opts){
  opts=opts||{};
  DOIT_FIELDS[id]={title:t, fields:fields, checks:checklist, intro:intro};
  return {t:t, act:id, role:"doit", clips:opts.clips||[], html:"<div class='doit-badge'>Do it now</div><p class='point-text'>"+intro+"</p>"
    +(opts.scen?"<div class='doit-scen'><b>Your situation</b> "+esc(opts.scen)+"</div>":"")
    +fields.map(function(f){
      var fid="di_"+id+"_"+f.k, hid=fid+"_h";
      var inp=f.long?"<textarea id='"+fid+"' rows='3' aria-describedby='"+hid+"' placeholder='"+esc(f.ph||"")+"'></textarea>":"<input type='text' id='"+fid+"' aria-describedby='"+hid+"' placeholder='"+esc(f.ph||"")+"'>";
      return "<label class='f' for='"+fid+"'>"+esc(f.label)+"</label>"+inp+"<p class='field-hint' id='"+hid+"'></p>"; }).join("")
    +"<p class='point-text'><b>Before you move on, check:</b></p><div class='checklist-ticks' id='diList_"+id+"'>"
    +checklist.map(function(c,i){ return "<label class='check-item'><input type='checkbox' data-c='"+i+"'> "+esc(c)+"</label>"; }).join("")+"</div>"
    +"<div class='act-row'><button type='button' class='btn' id='diCheck_"+id+"'>Check my answers</button></div>"
    +fbHtml("diFb_"+id)+liveHtml("di_"+id)
    +"<p class='muted small-print' id='diNote_"+id+"'></p>",
    gate:function(){ return doItComplete(id,fields,checklist); },
    wire:function(){
      var w=work(id); if(!w.f) w.f={}; if(!w.ticks) w.ticks={};
      fields.forEach(function(f){ var el=$("di_"+id+"_"+f.k); el.value=w.f[f.k]||"";
        el.addEventListener("input",function(){ w.f[f.k]=el.value; if(!fieldProblem(f,w.f[f.k])) hint(f); note(); saveProgress(); refreshGate(); checkModuleComplete(state.current<7?MODULES[state.current].id:null); });
        el.addEventListener("blur",function(){ hint(f); }); });
      var list=$("diList_"+id);
      Array.prototype.forEach.call(list.querySelectorAll("input"),function(b){ b.checked=!!w.ticks[b.getAttribute("data-c")]; });
      list.addEventListener("change",function(e){ w.ticks[e.target.getAttribute("data-c")]=e.target.checked; note(); saveProgress(); refreshGate(); checkModuleComplete(state.current<7?MODULES[state.current].id:null); });
      /* A hint shows after the learner leaves a box, or presses Check. It clears as soon as the box is right. */
      function hint(f, force){
        var el=$("di_"+id+"_"+f.k), h=$("di_"+id+"_"+f.k+"_h"), v=w.f[f.k]||"", p=fieldProblem(f,v);
        var show=p && (force || v.trim().length>0);
        h.textContent=show?p:""; h.classList.toggle("show",!!show); el.classList.toggle("needs-work",!!show);
        el.setAttribute("aria-invalid",show?"true":"false");
      }
      function note(){
        var short=fields.filter(function(f){ return fieldProblem(f,w.f[f.k]); }).length;
        var unticked=checklist.length-Object.keys(w.ticks).filter(function(k){ return w.ticks[k]; }).length;
        $("diNote_"+id).textContent=doItComplete(id,fields,checklist)?"✓ Saved in your learning record.":
          (short?short+" box"+(short>1?"es":"")+" to finish. ":"")+(unticked?"Tick "+unticked+" more check"+(unticked>1?"s":"")+".":"");
      }
      $("diCheck_"+id).addEventListener("click",function(){
        fields.forEach(function(f){ hint(f,true); });
        var ok=doItComplete(id,fields,checklist), firstBad=fields.filter(function(f){ return fieldProblem(f,w.f[f.k]); })[0];
        setFb("diFb_"+id,"di_"+id,ok,ok?"<b>That's done.</b> It's saved in your learning record.":
          (firstBad?"<b>Not yet.</b> Read the notes under the boxes and add what they ask for.":"<b>Nearly.</b> Tick each check when it's true for your answers."),
          [ok?"common-doit-done":(firstBad?"common-doit-not-yet":"common-doit-ticks")]);
        if(!ok && firstBad) $("di_"+id+"_"+firstBad.k).focus();
      });
      fields.forEach(function(f){ hint(f); }); note();
    }};
}

/* ---------- Remember Module N? ----------
   Module 2 asks Module 1's first check, Module 3 asks Module 1's second, then two modules back each time. */
var RECALL_FROM=[null,[0,0],[0,1],[1,1],[2,0],[3,1],[4,0]];
function recallScreen(i){
  var src=RECALL_FROM[i]; if(!src) return null;
  var set=quickChecks()[src[0]]; if(!set || !set[src[1]]) return null;
  var item=set[src[1]], id="recall-"+MODULES[i].id, srcMod=MODULES[src[0]].id, P=clipPre();
  return {t:"Remember Module "+(src[0]+1)+"?", act:"recall", role:"recall",
    clips:["common-recall-intro", qcClip(src[0],src[1])],
    html:"<p class='muted'>A question from earlier in the course, to help it stick.</p><p class='q-text'>"+esc(item.q)+"</p>"
    +"<div class='options' id='rcBox' role='group' aria-label='Answers'>"+item.options.map(function(o,oi){
      return "<button type='button' class='option' data-opt='"+oi+"'><span class='letter' aria-hidden='true'>"+"ABC"[oi]+"</span>"+esc(o)+"</button>"; }).join("")
    +"</div>"+fbHtml("rcFb")+liveHtml("recall"),
    gate:function(){ return state.picks[id]===item.answer; },
    wire:function(){
      var quiet=true;
      function show(oi){
        Array.prototype.forEach.call($("rcBox").querySelectorAll(".option"),function(c){
          c.classList.remove("picked-right","picked-wrong");
          if(parseInt(c.getAttribute("data-opt"),10)===oi) c.classList.add(oi===item.answer?"picked-right":"picked-wrong"); });
        var ok=oi===item.answer;
        setFb("rcFb","recall",ok,ok?"<b>You remembered.</b> "+esc(item.why):"<b>Not quite.</b> Have another go.",
          ok?["common-remembered",qcClip(src[0],src[1])+"-why"]:["common-try-again"],quiet);
      }
      if(state.picks[id]!==undefined) show(state.picks[id]); quiet=false;
      $("rcBox").addEventListener("click",function(e){
        var b=e.target.closest(".option"); if(!b) return;
        state.picks[id]=parseInt(b.getAttribute("data-opt"),10); show(state.picks[id]); saveProgress(); refreshGate();
      });
    }};
}

/* ---------- A different running order for every module ----------
   Each module's own screens are tagged by role: teach, pic, sector, act (Your call or Try it), find (Find out this week).
   A layout decides where the activities, recall, summary, quick checks and Do it now / Make it yours go.
     hook:       the first activity comes straight after the introduction, before any teaching
     recall:     "start" (after the intro), "mid" (halfway through the teaching) or "late" (just before the summary)
     checkFirst: the quick checks come before the summary
     taskEarly:  Do it now / Make it yours comes before the summary and quick checks, not after
     picFirst:   the module's first picture moves up to open the teaching
   Each level runs the seven modules in a different sequence of layouts, and no two modules in a row match. */
var LAYOUTS=[
  {hook:false, recall:"start", checkFirst:false, taskEarly:false, picFirst:false},
  {hook:true,  recall:"late",  checkFirst:true,  taskEarly:false, picFirst:false},
  {hook:false, recall:"mid",   checkFirst:false, taskEarly:true,  picFirst:true},
  {hook:true,  recall:"start", checkFirst:false, taskEarly:true,  picFirst:false},
  {hook:false, recall:"late",  checkFirst:true,  taskEarly:false, picFirst:true},
  {hook:false, recall:"mid",   checkFirst:true,  taskEarly:true,  picFirst:false}
];
var LAYOUT_ORDER={foundation:[0,3,1,4,2,5,3], intermediate:[2,5,0,3,1,4,0], l3y2:[4,1,5,2,0,3,5], higher:[1,4,2,5,3,0,1]};
function layoutFor(i){ var o=LAYOUT_ORDER[state.level]||LAYOUT_ORDER.intermediate; return LAYOUTS[o[i]%LAYOUTS.length]; }
function arrangeModule(i, intro, body, summary, checks, task, complete){
  var L=layoutFor(i), recall=recallScreen(i);
  body=body.filter(Boolean).slice();
  if(L.picFirst){ var p=body.findIndex(function(s){ return s.role==="pic"; }); if(p>0){ var pic=body.splice(p,1)[0]; body.unshift(pic); } }
  var hook=null;
  if(L.hook){ var a=body.findIndex(function(s){ return s.role==="act"; }); if(a>0) hook=body.splice(a,1)[0]; }
  if(recall && L.recall==="mid"){ var mid=Math.max(1,Math.floor(body.length/2)); body.splice(mid,0,recall); recall=null; }
  var out=[].concat(intro);
  if(hook) out.push(hook);
  if(recall && L.recall==="start") out.push(recall);
  out=out.concat(body);
  if(recall && L.recall==="late") out.push(recall);
  if(L.taskEarly) out=out.concat(task);
  if(L.checkFirst) out=out.concat(checks, [summary]); else out=out.concat([summary], checks);
  if(!L.taskEarly) out=out.concat(task);
  out.push(complete);
  return out.filter(Boolean);
}
