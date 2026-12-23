"use strict";
/* ================= NARRATION (Listen buttons) =================
   Clips: assets/audio/narration/<name>.mp3, listed in NARRATION_FILES (js/narration-files.js).
   Which clips play where: NARRATION_MAP (js/narration-map.js).
   A Listen button plays its clips; tapping it again pauses, and again carries on from the same
   place. It only starts from the beginning once it has finished.
   Read aloud (on/off) is remembered per learner: when on, screens, statements, questions and
   feedback play by themselves. */
var Narr = (function(){
  var BASE = "assets/audio/narration/";
  var have = {}; (window.NARRATION_FILES||[]).forEach(function(n){ have[n]=true; });
  var MAP = window.NARRATION_MAP || {};
  var player = new Audio(), list = [], pos = 0, btn = null, status = "idle"; /* idle | playing | paused */

  /* ---------- the player ---------- */
  function label(b, st){
    if(!b) return;
    var icon = st==="playing" ? "⏸ " : (st==="paused" ? "▶ " : "🔊 ");
    var text = st==="playing" ? "Pause" : (st==="paused" ? "Resume" : "Listen");
    b.querySelector(".ico").textContent = icon;
    b.querySelector(".lbl").textContent = text;
    b.setAttribute("aria-pressed", st==="playing" ? "true" : "false");
    b.classList.toggle("is-paused", st==="paused");
  }
  function playCurrent(){
    player.src = BASE + list[pos] + ".mp3";
    var p = player.play(); if(p && p.catch) p.catch(function(err){ reset(); if(onBlocked && err && err.name==="NotAllowedError"){ var f=onBlocked; onBlocked=null; f(); } });
  }
  var onBlocked = null;
  function reset(){ list=[]; pos=0; status="idle"; label(btn,"idle"); }
  player.addEventListener("ended", function(){
    pos++; if(pos < list.length) playCurrent(); else reset();
  });
  player.addEventListener("error", function(){
    pos++; if(pos < list.length) playCurrent(); else reset();
  });
  function stop(){ try{ player.pause(); }catch(e){} reset(); }
  function start(clips, b){
    stop(); clips = resolve(clips); if(!ready(clips)) return;
    btn = b; list = clips; pos = 0; status = "playing"; label(btn,"playing"); playCurrent();
  }
  function toggle(clips, b){
    if(btn===b && status==="playing"){ player.pause(); status="paused"; label(b,"paused"); return; }
    if(btn===b && status==="paused"){ status="playing"; label(b,"playing"); var p=player.play(); if(p&&p.catch) p.catch(function(){ reset(); }); return; }
    start(clips, b);
  }

  /* ---------- clip lists ---------- */
  function sectorId(){ return state.sector || ""; }
  function resolve(clips){
    var out=[];
    (clips||[]).forEach(function(c){
      if(c && typeof c==="object"){ if(c.level===state.level) out.push(c.clip); return; }
      if(c==="@sector") out.push("sector-trust-"+sectorId());
      else if(c==="@reliability") out.push("sector-reliability-"+sectorId());
      else if(c==="@presentation") out.push("sector-presentation-"+sectorId()+(sectorId()==="health"?"-v2":""));   /* Health's dress code was corrected in December 2026 */
      else if(c==="@cert") out.push(state.done && state.done.final ? "final-cert-ready" : "final-cert-not-ready");
      else out.push(c);
    });
    return out.map(function(n){
      if(window.CLIP_BY_SECTOR && CLIP_BY_SECTOR[n]) n = n+"-"+sectorId();
      else if(window.CLIP_BY_ENTRY && CLIP_BY_ENTRY[n] && state.level==="foundation") n = n+"-entry";
      return (window.CLIP_ALIAS && CLIP_ALIAS[n]) || n;
    });
  }
  function ready(clips){ return clips.length>0 && clips.every(function(n){ return have[n]; }); }
  function entryFor(modId, sc){
    var L = MAP[modId] || [], q = null;
    if(sc.t==="Check your learning"){ var m=/Question (\d) of/.exec(sc.html); q = m ? parseInt(m[1],10) : null; }
    for(var i=0;i<L.length;i++){
      var e=L[i];
      if(e.prefix ? sc.t.indexOf(e.t)===0 : e.t===sc.t){
        if(e.q && e.q!==q) continue;
        if(e.done && !(state.done && state.done[modId])) return null;
        return e;
      }
    }
    return null;
  }
  function findAct(key, val){
    for(var m in MAP){ var L=MAP[m]; for(var i=0;i<L.length;i++){ if(L[i][key]===val) return L[i]; } }
    return null;
  }

  /* ---------- buttons ---------- */
  function makeBtn(clips, aria, small){
    var b = document.createElement("button");
    b.type = "button"; b.className = "listen-btn"+(small?" small":"");
    b.innerHTML = '<span class="ico" aria-hidden="true">🔊 </span><span class="lbl">Listen</span>';
    if(aria) b.setAttribute("aria-label", aria);
    b.setAttribute("aria-pressed","false");
    b.addEventListener("click", function(){ toggle(clips, b); });
    return b;
  }
  function auto(){ return !!state.readAloud; }
  function readToggle(onChange){
    var t = document.createElement("label"); t.className = "read-aloud";
    t.innerHTML = '<input type="checkbox"'+(auto()?" checked":"")+'> Read aloud';
    t.querySelector("input").addEventListener("change", function(e){
      state.readAloud = e.target.checked; try{ saveProgress(); }catch(err){}
      onChange(e.target.checked);
    });
    return t;
  }
  /* Adds a Listen button (and optional Read aloud tick box) after an element; plays it if Read aloud is on. */
  function attach(after, clips, opts){
    opts = opts || {};
    var r = resolve(clips); if(!ready(r) && !opts.toggle) return null;
    var bar = document.createElement("div"); bar.className = "listen-bar";
    var b = null;
    if(ready(r)){ b = makeBtn(clips, opts.aria, opts.small); bar.appendChild(b); }
    if(opts.toggle) bar.appendChild(readToggle(function(on){ if(on && b) start(clips, b); else stop(); }));
    after.insertAdjacentElement(opts.inside ? "beforeend" : "afterend", bar);
    if(b && auto() && opts.autoplay!==false) start(clips, b);
    return b;
  }

  return {
    stop: stop,
    /* After each module screen is drawn. */
    onScreen: function(modId, sc){
      var title = document.getElementById("screenTitle"); if(!title) return;
      /* A screen with its own clips (new or changed in December 2026, or Level 3 Year 2) uses those;
         others are found by title in the narration map. */
      var e = sc.clips ? null : entryFor(modId, sc), clips = sc.clips ? sc.clips : (e ? e.clips : []);
      var tp = TRYIT_CLIPS[sc.act] || (e && e.tryit ? e.tp : null);
      var busy = status!=="idle";   /* something started while the screen was being drawn */
      var b = attach(title, clips, {toggle:true, autoplay:false});
      if(!b || !auto() || sc.t==="Final check") return;
      if(tp){   /* Try it: the intro, then the statement on screen */
        var c = document.querySelector(".act-body .q-count"), m = c && /Statement (\d+) of/.exec(c.textContent);
        var more = m ? [tp+"-"+("0"+m[1]).slice(-2)] : [];
        start(clips.concat(more), b); return;
      }
      if(!busy) start(clips, b);
    },
    /* Try it: a statement has just been shown. */
    statement: function(actId, i, el){
      var e = findAct("tryit", actId), tp = TRYIT_CLIPS[actId] || (e && e.tp); if(!tp) return;
      attach(el, [tp+"-"+("0"+(i+1)).slice(-2)], {aria:"Listen to the statement", small:true});
    },
    tryitFeedback: function(actId, i, correct, pro, el){
      var e = findAct("tryit", actId), tp = TRYIT_CLIPS[actId] || (e && e.tp); if(!tp) return;
      var first = correct ? (pro ? "common-right-do" : "common-right-dont") : (pro ? "common-notquite-do" : "common-notquite-dont");
      attach(el, [first, tp+"-"+("0"+(i+1)).slice(-2)+"-why"], {aria:"Listen to the feedback", small:true, inside:true});
    },
    /* Your call: the learner has picked an option. */
    scenarioFeedback: function(actId, i, best, el){
      var e = findAct("scenario", actId), base = SCN_CLIPS[actId] || (e && e.base); if(!base) return;
      var clips = [best ? "common-good-choice" : "common-not-best", base+"-"+"abc"[i]+"-why"];
      if(!best) clips.push("common-try-another");
      attach(el, clips, {aria:"Listen to the feedback", small:true, inside:true});
    },
    /* Check your learning: the learner has picked an option. */
    checkFeedback: function(clip, correct, el){
      attach(el, correct ? ["common-correct", clip+"-why"] : ["common-try-again"],
        {aria:"Listen to the feedback", small:true, inside:true});
    },
    /* Final check: a question, or the result. */
    quizQuestion: function(form, qi, el){
      var it=(quizForms()[form%2]||[])[qi]||{};
      attach(el, [clipPre()+"final-"+"ab"[form%2]+"-"+("0"+(qi+1)).slice(-2)+((!isY2() && it.v)?"-v2":"")], {aria:"Listen to the question", small:true});
    },
    /* Feedback from the December 2026 activities (Do it now, Remember Module N?). */
    feedbackBar: function(at, clips, play){
      attach(at, clips, {aria:"Listen to the feedback", small:true, inside:true, autoplay:!!play});
    },
    quizResult: function(pass, el){
      attach(el, [pass ? "final-pass" : "final-fail"], {aria:"Listen to your result", small:true, inside:true});
    },
    /* Home page and Getting started. */
    onWizard: function(n){
      stop(); btn = null;
      Array.prototype.forEach.call(document.querySelectorAll("#welcome .listen-bar"), function(x){ x.remove(); });
      var clips = n===0 ? ["home"] : n===1 ? [GOOGLE_MODE ? "setup-about-google" : "setup-about"] : n===2 ? ["setup-sector"] : n===3 ? ["setup-level-v2"] : n===4 ? ["core-1",{clip:"core-1-keyword",level:"foundation"}] : ["core-"+(n-3)];
      var anchor = n===0 ? document.querySelector("#wiz0 .hero-sub") : document.querySelector("#wiz"+n+" h2");
      var hb = anchor ? attach(anchor, clips, {toggle: n<4 || ready(clips), autoplay: n!==0}) : null;
      /* The welcome on screen 1 plays by itself for every learner, once per visit (December 2026).
         Browsers block sound until the learner has tapped the page, so if it's blocked it starts on the
         first mouse click or tap there. Key presses don't start it, so keyboard and screen reader users
         aren't talked over. Every other screen still plays only with Listen or Read aloud. */
      onBlocked = null;
      if(n===0 && hb && status==="idle"){
        var played = false; try{ played = sessionStorage.getItem("ppWelcomePlayed")==="1"; }catch(e){}
        if(!played){
          var panel = document.getElementById("wiz0");
          onBlocked = function(){
            function go(e){
              if(!panel || panel.hidden || !document.body.contains(hb)){ off(); return; }
              if(e.target && e.target.closest && e.target.closest("button,a,input,label,select,textarea,summary")) return;
              off(); if(status==="idle") start(clips, hb);
            }
            function off(){ document.removeEventListener("pointerdown", go, true); }
            document.addEventListener("pointerdown", go, true);
          };
          /* Only count it as played once sound has really started, not when the browser blocked it. */
          player.addEventListener("playing", function mark(){ player.removeEventListener("playing", mark); try{ sessionStorage.setItem("ppWelcomePlayed","1"); }catch(e){} });
          start(clips, hb);
        }
      }
    }
  };
})();
