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
  L.push("Learners sign in, give their person code, choose their sector (14 to choose from) and level, then work through seven modules and a final check. It takes about 80 minutes. Progress saves in the browser and, when they're signed in, to their college account, so they can carry on from any college computer.");
  L.push("");
  L.push("There are four levels: Entry level to Level 2, Level 3 Year 1, Level 3 Year 2 and Level 4 to HND. Level 3 Year 2 has its own content for second-years: their sector's professional standards, references, deadlines, raising concerns, writing to employers and universities, their online profile, leading and giving feedback, confidentiality and safeguarding, honest work in final assessments, and applications, interviews and offers. Each level keeps its own progress, so a learner moving from Year 1 to Year 2 starts Year 2 fresh without losing Year 1.");
  L.push("");
  L.push("Each module has its own running order, so learners can't predict what's coming next. Every module has an introduction, teaching screens, activities (Your call, Try it), two quick-check questions, a short review and either a Do it now task or Make it yours. From Module 2, a 'Remember Module N?' question brings back something from earlier. Learners can't move past a question until they've answered it correctly.");
  L.push("");
  L.push("Do it now tasks are practical: a getting-in plan, an email to their tutor and a STAR example (and, in Level 3 Year 2, a reference request, a deadline plan, an email to an employer, a profile headline, a piece of feedback and a STAR answer with a result). Each box is checked: it must be real words, and some boxes check for what the task asks for, such as a greeting and sign-off in an email, a time in a plan or a result in a STAR answer. They're needed to finish the module. Make it yours is optional.");
  L.push("");
  L.push("Learners at Entry level to Level 2 see key words at the start of each module and get sentence starters. Level 3 and Level 4 learners get an optional stretch task.");
  L.push("");
  L.push("The final check has 14 questions, shown one at a time, and the pass mark is "+PASS_MARK+". Answers lock once chosen and the result appears at the end. Anyone below the pass mark is told which modules to revisit, then retakes on the other question set. The right answers are spread across A, B and C, and wrong answers are written to be believable, so learners can't pass by guessing.");
  L.push("");
  L.push("The certificate appears once all seven modules are complete, the final check is passed, both self-ratings are done and three commitments are chosen. It prints on one A4 page and shows only the achievement. A separate learning record holds the learner's commitments, self-ratings and everything they wrote. Learners choose whether to share it with you, so ask to see it if you want it as evidence.");
  L.push("");
  L.push("When Google sign-in is switched on, learners sign in with their college Google account and enter their person code, and both appear on the certificate. Their progress is saved to the college's \"Course progress\" spreadsheet (one row per learner, overwritten each time), including their self-ratings and what they wrote. When they finish, their name, email, person code, sector, level, score, completion date and three CORE commitments are sent to the college's completions list automatically. Nothing is sent to Moodle. The certificate shows that a learner completed this college programme. It isn't an external qualification. The skills names follow the Skills Builder Universal Framework, but Skills Builder and Skills England haven't endorsed the course.");
  var keep={level:state.level, current:state.current};
  MODULES.slice(0,7).forEach(function(m,i){
    state.current=i; RENDER_MOD=m.id;
    var r=(isY2() && RENDER_Y2[m.id]) ? (window.Y2_MID=m.id, RENDER_Y2[m.id]()) : RENDER[m.id](), o=isY2()?OUTCOMES_Y2[m.id]:OUTCOMES[i].outcome;
    L.push("");
    L.push("## Module "+(i+1)+": "+modTitle(i)+" (about "+modMins(i)+" minutes)");
    L.push("Learners will be able to "+o+(isY2()?"":" Skills practised: "+OUTCOMES[i].skills.join(", ")+"."));
    L.push("");
    L.push("Teaching and activity screens: "+r.screens.map(function(x){return x.t;}).join("; ")+".");
    L.push("");
    if(r.task) L.push("Do it now: "+r.task.t.replace(/^Do it now: /,"")+". "+(DOIT_FIELDS[r.task.act]?DOIT_FIELDS[r.task.act].intro:""));
    else { var pr=isY2()?REFLECT_Y2[m.id]:REFLECT_PROMPTS[m.id]; if(pr) L.push("Make it yours (needed to finish the module): "+pr); }
    L.push("");
    L.push("### What you've learned (end-of-module review)");
    (isY2()?SUMMARY_Y2[m.id](s):moduleSummary(m.id,s)).forEach(function(x){ L.push("- "+x); });
    var t=levelTask(m.id);
    if(state.level==="foundation" && t){ L.push(""); L.push("Sentence starters: "+t.task); if(t.glossary) L.push("Key words: "+t.glossary.map(function(g){return g[0]+" ("+g[1].replace(/\.$/,"").toLowerCase()+")";}).join("; ")); }
    else if(t && t.task){ L.push(""); L.push("Stretch task (optional): "+t.task); }
    L.push("");
    L.push("### Answers");
    r.screens.forEach(function(x){
      if(x.options) L.push("- "+x.t+": "+x.options.filter(function(o){return o.best;})[0].text);
      if(x.items) L.push("- "+x.t+": "+x.items.map(function(it){ return it.text.replace(/\.$/,"")+" ("+(it.pro?"do it":"don't do it")+")"; }).join("; ")+".");
    });
    L.push("- Quick check: "+quickChecks()[i].map(function(q,qi){return (qi+1)+". "+q.q+" Answer: "+q.options[q.answer]+".";}).join(" "));
    if(!isY2()){
      L.push("");
      L.push("Ways to use it: "+TUTOR_NOTES[i].reuse);
      var v=getVideo(i,s);
      L.push("");
      L.push("### Video script: "+v.title+" ("+v.dur+")");
      L.push("This is a script for filming or animating. Caption every spoken line and publish the script as the transcript. Don't film real clients, patients, children or service users.");
      v.scenes.forEach(function(sc,n){ L.push("- Scene "+(n+1)+". _"+sc[0]+"_ "+sc[1]); });
    }
  });
  state.current=keep.current;
  L.push("");
  L.push("## Final check answers (pass mark "+PASS_MARK+" out of 14)");
  quizForms().forEach(function(form,f){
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
    var y=SECTOR_Y2[x.id]; if(y){ L.push("- Level 3 Year 2 standards: "+y.std); L.push("- Likely interview question: "+y.iq); L.push("- Concern used in Year 2 Module 3: "+y.concern+"."); }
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
  state.sector=$("tSector").value; state.level=$("tLevel").value; state.current=0;
  $("tutorBody").innerHTML=mdToHtml(tutorPack());
}
(function(){
  $("tSector").innerHTML=SECTORS.map(function(s){return '<option value="'+s.id+'">'+esc(s.label)+'</option>';}).join("");
  $("tLevel").innerHTML=LEVELS.map(function(l){return '<option value="'+l.id+'">'+esc(l.label)+'</option>';}).join("");
  $("tLevel").value="l3y2";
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
