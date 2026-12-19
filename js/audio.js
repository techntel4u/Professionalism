"use strict";
/* ================= NARRATION (Listen buttons) =================
   Recorded clips live in assets/audio/narration/<name>.mp3 and are listed in NARRATION_FILES
   (js/narration-files.js). A screen only gets a Listen button when all its clips exist.
   "@sector" stands for the learner's course-area clip, e.g. sector-trust-construction.
   Read aloud (on/off) is remembered per learner: when on, each screen, statement and
   feedback plays by itself. */
var Narr = (function(){
  var BASE = "assets/audio/narration/";
  var have = {}; (window.NARRATION_FILES||[]).forEach(function(n){ have[n]=true; });
  var player = new Audio(), queue = [], btn = null;

  /* Screen title -> clips, per module. Functions get the screen and return a list. */
  var SCREENS = {
    m1: {
      "What employers mean by professionalism": ["m1-intro"],
      "Key words": ["m1-keywords"],
      "Before you start: rate yourself": ["m1-rate-yourself"],
      "What employers say": ["m1-employers-say"],
      "Why attitude matters": ["m1-attitude"],
      "The five habits": ["m1-five-habits"],
      "The five habits in action": ["m1-habits-picture"],
      "Reliable": ["m1-habit-reliable"],
      "Respectful": ["m1-habit-respectful"],
      "Presentable": ["m1-habit-presentable"],
      "Responsible": ["m1-habit-responsible"],
      "Positive": ["m1-habit-positive"],
      "Try it: do it or don't?": ["m1-tryit-intro"],
      "What you've learned": ["m1-review-a","@sector","m1-review-b"],
      "Make it yours": function(){ return state.level==="foundation" ? ["m1-make-it-yours","m1-starters"] : ["m1-make-it-yours"]; },
      "Stretch yourself (optional)": function(){ return [state.level==="higher" ? "m1-stretch-l4" : "m1-stretch-l3"]; },
      "Module 1 complete": function(){ return state.done.m1 ? ["m1-complete"] : []; }
    }
  };
  /* Try it activity id -> clip prefix */
  var TRYIT = { m1classify:"m1-tryit" };

  function resolve(list){
    return list.map(function(n){ return n==="@sector" ? "sector-trust-"+state.sector : n; });
  }
  function ready(list){ return list.length>0 && list.every(function(n){ return have[n]; }); }

  function setBtn(playing){
    if(!btn) return;
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    btn.querySelector(".lbl").textContent = playing ? "Stop" : "Listen";
  }
  function next(){
    if(!queue.length){ setBtn(false); return; }
    player.src = BASE + queue.shift() + ".mp3";
    var p = player.play(); if(p && p.catch) p.catch(function(){ queue=[]; setBtn(false); });
  }
  player.addEventListener("ended", next);
  player.addEventListener("error", next);

  function play(list, fromBtn){
    stop(); list = resolve(list); if(!ready(list)) return;
    queue = list.slice(); if(fromBtn) btn = fromBtn; setBtn(true); next();
  }
  function stop(){ queue=[]; try{ player.pause(); }catch(e){} setBtn(false); }
  function auto(){ return !!state.readAloud; }

  function makeBtn(list, label){
    var b = document.createElement("button");
    b.type = "button"; b.className = "listen-btn"; b.setAttribute("aria-pressed","false");
    b.innerHTML = '<span aria-hidden="true">🔊 </span><span class="lbl">Listen</span>';
    if(label) b.setAttribute("aria-label", label);
    b.addEventListener("click", function(){
      if(b.getAttribute("aria-pressed")==="true"){ stop(); return; }
      btn = b; play(list, b);
    });
    return b;
  }
  function screenList(modId, sc){
    var map = SCREENS[modId]; if(!map) return [];
    var v = map[sc.t];
    if(!v && /^What matters most in /.test(sc.t)) v = ["@sector"];
    if(!v && sc.t==="Check your learning" && have[modId+"-check-1"]){
      var q = /Question (\d) of/.exec(sc.html); v = q ? [modId+"-check-"+q[1]] : [];
    }
    if(typeof v === "function") v = v(sc);
    return resolve(v||[]);
  }

  return {
    /* Called after each screen is drawn. */
    onScreen: function(modId, sc){
      stop(); btn = null;
      var title = document.getElementById("screenTitle"); if(!title) return;
      var bar = document.createElement("div"); bar.className = "listen-bar";
      var list = screenList(modId, sc);
      if(ready(list)){ var b = makeBtn(list); bar.appendChild(b); btn = b; }
      var hasAny = Object.keys(have).length>0;
      if(hasAny){
        var t = document.createElement("label"); t.className = "read-aloud";
        t.innerHTML = '<input type="checkbox"'+(auto()?" checked":"")+'> Read aloud';
        t.querySelector("input").addEventListener("change", function(e){
          state.readAloud = e.target.checked; saveProgress();
          if(e.target.checked && btn) play(screenList(modId, sc), btn); else stop();
        });
        bar.appendChild(t);
      }
      if(bar.childNodes.length) title.insertAdjacentElement("afterend", bar);
      if(auto() && ready(list)) play(list, btn);
    },
    /* Try it: a statement has just been shown. */
    statement: function(actId, i, el){
      var pre = TRYIT[actId]; if(!pre) return;
      var list = [pre+"-"+("0"+(i+1)).slice(-2)]; if(!ready(list)) return;
      var b = makeBtn(list, "Listen to the statement"); b.classList.add("small");
      el.insertAdjacentElement("afterend", b);
      if(auto()) play(list, b);
    },
    /* Try it: the learner has answered. */
    tryitFeedback: function(actId, i, correct, pro, el){
      var pre = TRYIT[actId]; if(!pre) return;
      var first = correct ? (pro ? "common-right-do" : "common-right-dont") : (pro ? "common-notquite-do" : "common-notquite-dont");
      var list = [first, pre+"-"+("0"+(i+1)).slice(-2)+"-why"]; if(!ready(list)) return;
      var b = makeBtn(list, "Listen to the feedback"); b.classList.add("small");
      el.appendChild(b);
      if(auto()) play(list, b);
    },
    /* Check your learning: the learner has picked an option. */
    checkFeedback: function(modId, qi, correct, el){
      var list = correct ? ["common-correct", modId+"-check-"+(qi+1)+"-why"] : ["common-try-again"];
      if(!ready(list)) return;
      var b = makeBtn(list, "Listen to the feedback"); b.classList.add("small");
      el.appendChild(b);
      if(auto()) play(list, b);
    },
    stop: stop
  };
})();
