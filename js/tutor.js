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
  L.push("# Professionalism Programme: tutor guide");
  L.push("The examples below are for "+s.label+" at "+levelLabel()+". Change the sector or level at the top to see a different version.");
  L.push("");
  L.push("## Before you use it with a group");
  L.push("The course tells learners to ask you for these, so have them ready:");
  L.push("- how to report an absence (phone or app) and the time to report it by");
  L.push("- who to contact about absence from placement");
  L.push("- the safeguarding contact and how to report a concern");
  L.push("- where to find student support and wellbeing");
  L.push("- who helps with IT accounts and passwords");
  L.push("");
  L.push("## How the course works");
  L.push("Learners give their name, sector (14 to choose from) and level, then work through seven modules and a final check. It takes about 80 minutes. Progress saves in the browser on the device they use, so they can stop and come back.");
  L.push("");
  L.push("Every module follows the same order. It starts with an introduction, then short screens with one idea each, then activities, two quick-check questions and one written response called 'Make it yours'. Learners can't move past a question until they've answered it. A module counts as complete when its activities and quick checks are done. The written response is encouraged but not required.");
  L.push("");
  L.push("Learners at Entry level to Level 2 see key words at the start of each module and get sentence starters for their written response. Level 3 and Level 4 to HND learners get an optional stretch task.");
  L.push("");
  L.push("The final check has 14 questions, shown one at a time, and the pass mark is "+PASS_MARK+". Answers lock once chosen and the result appears at the end. Anyone below the pass mark is told which modules to revisit, then retakes on the other question set (sets A and B take turns).");
  L.push("");
  L.push("The certificate appears once all seven modules are complete, the final check is passed, both self-ratings are done and three commitments are chosen. Learners print it or save it as a PDF. The printout also includes their self-ratings and written responses, so you can keep it as evidence.");
  L.push("");
  L.push("When Google sign-in is switched on, learners sign in with their college Google account and enter their person code, and both appear on the certificate. Their progress is saved to their college account as they go, so they can carry on from any college computer (one row per learner in the college's \"Course progress\" spreadsheet, overwritten each time). When they finish, their name, email, person code, sector, level, score, completion date and three CORE commitments are sent to the college's completions list automatically. If their browser blocks that, a 'Save to my college record' button appears instead. Nothing is sent to Moodle. The certificate shows that a learner completed this college programme. It isn't an external qualification. The skills names follow the Skills Builder Universal Framework, but Skills Builder and Skills England haven't endorsed the course.");
  MODULES.slice(0,7).forEach(function(m,i){
    var r=RENDER[m.id]();
    L.push("");
    L.push("## Module "+(i+1)+": "+m.title+" (about "+m.mins+" minutes)");
    L.push("Learners will be able to "+OUTCOMES[i].outcome+" Skills practised: "+OUTCOMES[i].skills.join(", ")+".");
    L.push("");
    L.push("Screens after the introduction: "+r.screens.map(function(x){return x.t;}).join("; ")+"; then 'What you've learned', the quick check and 'Make it yours'.");
    L.push("");
    L.push("Written response for all levels: "+REFLECT_PROMPTS[m.id]);
    var lf=LEVEL_CONTENT[m.id].foundation;
    L.push("");
    L.push("### What you've learned (end-of-module review)");
    moduleSummary(m.id,s).forEach(function(x){ L.push("- "+x); });
    L.push("");
    L.push("### By level");
    L.push("- Entry level to Level 2 sentence starters: "+lf.task);
    if(lf.glossary) L.push("- Key words: "+lf.glossary.map(function(g){return g[0]+" ("+g[1].replace(/\.$/,"").toLowerCase()+")";}).join("; "));
    L.push("- Level 3 stretch task: "+LEVEL_CONTENT[m.id].intermediate.task);
    L.push("- Level 4 to HND stretch task: "+LEVEL_CONTENT[m.id].higher.task);
    L.push("");
    L.push("### Answers");
    L.push("Activities: "+ACTIVITY_ANSWERS[i].join(" "));
    L.push("");
    L.push("Quick check: "+QUICK_CHECKS[i].map(function(q,qi){return (qi+1)+". "+q.q+" Answer: "+q.options[q.answer]+".";}).join(" "));
    L.push("");
    L.push("Ways to use it: "+TUTOR_NOTES[i].reuse);
    var v=getVideo(i,s);
    L.push("");
    L.push("### Video script: "+v.title+" ("+v.dur+")");
    L.push("This is a script for filming or animating. Caption every spoken line and publish the script as the transcript. Don't film real clients, patients, children or service users.");
    v.scenes.forEach(function(sc,n){ L.push("- Scene "+(n+1)+". _"+sc[0]+"_ "+sc[1]); });
  });
  L.push("");
  L.push("## Final check answers (pass mark "+PASS_MARK+" out of 14)");
  QUIZ_FORMS.forEach(function(form,f){
    L.push("");
    L.push("### Set "+"AB"[f]+(f===0?", used on the first attempt":", used on a retake"));
    form.forEach(function(q,i){ L.push((i+1)+". (Module "+(q.mod+1)+") "+q.q+" Answer: "+q.options[q.answer]+"."); });
  });
  L.push("");
  L.push("## Self-rating, done at the start and the end");
  L.push("Learners rate each habit as "+RATE_LABELS.join(", ").toLowerCase()+".");
  SELF_HABITS.forEach(function(h){ L.push("- "+h); });
  L.push("");
  L.push("## My CORE commitments (learners choose three)");
  CORE.forEach(function(c){ c.pledges.forEach(function(i){ L.push("- "+c.name+": "+PLEDGES[i]); }); });
  L.push("");
  L.push("## Sector standards");
  SECTORS.forEach(function(x){
    L.push("");
    L.push("### "+x.label);
    L.push("- Presentation: "+x.presentation+".");
    L.push("- If someone is late or off: "+x.reliability+".");
    L.push("- What matters most: "+x.trust);
  });
  L.push("");
  L.push("## Further reading linked in the course");
  MODULES.forEach(function(m,i){
    (FURTHER_LINKS[i]||[]).forEach(function(l){ L.push("- "+m.title+": ["+l.title+"]("+l.url+"), "+l.src); });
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
