"use strict";
/* Tutor guide: builds a Markdown pack from the course data, shows it on the page,
   and lets tutors download it. Uses the same data and module files as the course. */
function stripHtml(html){
  var d=document.createElement("div"); d.innerHTML=html;
  Array.prototype.forEach.call(d.querySelectorAll("button,.choice-row,.feedback,.score-line,audio"),function(n){ n.remove(); });
  return (d.textContent||"").replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,"\n").trim();
}
function tutorPack(){
  var s=sector(), L=[];
  L.push("# Professionalism Programme — Tutor guide");
  L.push("Showing examples for **"+s.label+"** at **"+levelLabel()+"**. Change the sector or level above to see other versions.");
  L.push("");
  L.push("## Before you use it with a group");
  L.push("Learners are told to ask you for these. Have them ready:");
  L.push("- College absence-reporting route (phone or app, and the deadline)");
  L.push("- Who to contact about placement absence");
  L.push("- Safeguarding contact and how to report a concern");
  L.push("- Student support and wellbeing service");
  L.push("- IT help for account and password problems");
  L.push("");
  L.push("## How the course works");
  L.push("- Learners enter their name, sector (14 pathways) and level, then work through 7 modules and a final check. About 80 minutes in total; progress saves in their browser on that device.");
  L.push("- Each module is a short run of screens in the same order: introduction and aims, learning screens, activities, a two-question quick check, and one written response (“Make it yours”).");
  L.push("- A module is complete when its activities and quick check are answered. The written response is encouraged but not required.");
  L.push("- Entry–Level 2 learners see key words at the start of each module and sentence starters for their written response. Level 3 and Level 4–HND learners get an optional stretch task.");
  L.push("- Final check: 14 questions, one at a time, pass mark "+PASS_MARK+". Answers lock and results show at the end. Below the pass mark, learners are told which modules to revisit and retake on the other question set (A and B alternate).");
  L.push("- The certificate appears once all modules are complete, the final check is passed, both self-ratings are done and three commitments are chosen. Learners print it or save it as a PDF; the printout includes their self-ratings and written responses as evidence.");
  L.push("- There is no login and no tracking to Moodle or other college systems. The certificate records completion of this college programme only; it is not externally accredited.");
  L.push("- Essential-skills language follows the Skills Builder Universal Framework. The course is not endorsed by Skills Builder or Skills England.");
  MODULES.slice(0,7).forEach(function(m,i){
    var r=RENDER[m.id]();
    L.push("");
    L.push("## Module "+(i+1)+": "+m.title+" (about "+m.mins+" min)");
    L.push("- **Aim:** "+OUTCOMES[i].outcome);
    L.push("- **Essential skills:** "+OUTCOMES[i].skills.join(", "));
    L.push("- **Screens:** Introduction → "+r.screens.map(function(x){return x.t;}).join(" → ")+" → Check your learning → Make it yours");
    L.push("- **Written response:** "+REFLECT_PROMPTS[m.id]);
    ["foundation","intermediate","higher"].forEach(function(lv){
      var c=LEVEL_CONTENT[m.id][lv];
      var name=lv==="foundation"?"Entry–Level 2 (sentence starters)":lv==="intermediate"?"Level 3 stretch":"Level 4–HND stretch";
      L.push("- **"+name+":** "+c.task);
    });
    var lf=LEVEL_CONTENT[m.id].foundation;
    if(lf.glossary) L.push("- **Key words (Entry–Level 2):** "+lf.glossary.map(function(g){return g[0]+" — "+g[1];}).join("; "));
    L.push("- **Activity answers:** "+ACTIVITY_ANSWERS[i].join(" "));
    L.push("- **Quick check:** "+QUICK_CHECKS[i].map(function(q,qi){return (qi+1)+". "+q.q+" → "+q.options[q.answer];}).join(" "));
    L.push("- **Reuse idea:** "+TUTOR_NOTES[i].reuse);
    var v=getVideo(i,s);
    L.push("");
    L.push("### Video script: "+v.title+" ("+v.dur+")");
    L.push("Not a playable video — a script to film or animate. Caption every spoken line and publish this script as the transcript. Never film real clients, patients, children or service users.");
    v.scenes.forEach(function(sc,n){ L.push("- **Scene "+(n+1)+".** _"+sc[0]+"_ "+sc[1]); });
  });
  L.push("");
  L.push("## Final check answer keys (pass mark "+PASS_MARK+" of 14)");
  QUIZ_FORMS.forEach(function(form,f){
    L.push("");
    L.push("### Set "+"AB"[f]+(f===0?" — first attempt":" — used on retake (sets alternate)"));
    form.forEach(function(q,i){ L.push((i+1)+". [Module "+(q.mod+1)+"] "+q.q+" → **"+q.options[q.answer]+"**"); });
  });
  L.push("");
  L.push("## Self-rating (start and end)");
  SELF_HABITS.forEach(function(h){ L.push("- "+h+" — Not yet / Sometimes / Usually / Consistently"); });
  L.push("");
  L.push("## Commitment bank (learners choose three)");
  PLEDGES.forEach(function(p){ L.push("- "+p); });
  L.push("");
  L.push("## Sector standards (all 14 pathways)");
  SECTORS.forEach(function(x){
    L.push("");
    L.push("### "+x.label);
    L.push("- **Presentation:** "+x.presentation);
    L.push("- **If late or absent:** "+x.reliability);
    L.push("- **Core trust standard:** "+x.trust);
  });
  L.push("");
  L.push("## Further reading used in the course");
  MODULES.forEach(function(m,i){
    (FURTHER_LINKS[i]||[]).forEach(function(l){ L.push("- "+m.title+": ["+l.title+"]("+l.url+") — "+l.src); });
  });
  return L.join("\n");
}
function mdToHtml(md){
  var out=[], inList=false, inOl=false;
  function inline(t){
    return esc(t).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/_(.+?)_/g,"<em>$1</em>")
      .replace(/\[(.+?)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  }
  function close(){ if(inList){out.push("</ul>");inList=false;} if(inOl){out.push("</ol>");inOl=false;} }
  md.split("\n").forEach(function(line){
    var m;
    if((m=line.match(/^(#{1,3}) (.*)/))){ close(); var h=m[1].length+0; out.push("<h"+h+">"+inline(m[2])+"</h"+h+">"); }
    else if((m=line.match(/^- (.*)/))){ if(inOl){out.push("</ol>");inOl=false;} if(!inList){out.push("<ul>");inList=true;} out.push("<li>"+inline(m[1])+"</li>"); }
    else if((m=line.match(/^\d+\. (.*)/))){ if(inList){out.push("</ul>");inList=false;} if(!inOl){out.push("<ol>");inOl=true;} out.push("<li>"+inline(m[1])+"</li>"); }
    else if(line.trim()===""){ close(); }
    else { close(); out.push("<p>"+inline(line)+"</p>"); }
  });
  close();
  return out.join("\n");
}
function renderTutor(){
  state.sector=$("tSector").value; state.level=$("tLevel").value;
  $("tutorBody").innerHTML=mdToHtml(tutorPack());
}
(function(){
  $("tSector").innerHTML=SECTORS.map(function(s){return '<option value="'+s.id+'">'+esc(s.label)+'</option>';}).join("");
  $("tLevel").innerHTML=LEVELS.map(function(l){return '<option value="'+l.id+'">'+esc(l.label)+'</option>';}).join("");
  $("tLevel").value="intermediate";
  $("tSector").addEventListener("change",renderTutor);
  $("tLevel").addEventListener("change",renderTutor);
  $("tDownload").addEventListener("click",function(){
    var blob=new Blob([tutorPack()],{type:"text/markdown;charset=utf-8"});
    var a=document.createElement("a"); a.href=URL.createObjectURL(blob);
    a.download="professionalism-tutor-guide-"+state.sector+".md";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
  });
  renderTutor();
})();
