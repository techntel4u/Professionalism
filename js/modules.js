"use strict";
/* ================= MODULE CONTENT =================
   Bite-sized: every screen holds ONE idea, ONE picture, or ONE activity.
   Each RENDER.mX returns { intro, screens }.
   Screen fields: t (title), html, wire (optional), gate (optional: Next stays hidden until it returns true),
                  act (optional: activity id, used to send learners back to it).
   The player adds to every module: Introduction, Key words (Entry–Level 2),
   two quick-check screens, Make it yours, Stretch yourself (Level 3+), and Module complete.
   points(kicker, list) turns [[title, text], ...] into one screen per point. */
var RENDER = {};

function points(kicker, list){
  return list.map(function(p,i){
    return {t:p[0], html:'<div class="point"><span class="point-k">'+esc(kicker)+' '+(i+1)+' of '+list.length+'</span>'
      +'<p class="point-text">'+p[1]+'</p></div>'};
  });
}
function one(t, html, extra){ var s={t:t, html:html}; if(extra) Object.keys(extra).forEach(function(k){ s[k]=extra[k]; }); return s; }
function classifyScreen(t, id, intro, items, moduleId){
  return {t:t, act:id, html:classifyActivity(id,intro,items),
    wire:function(){ wireClassify(id,items,moduleId); },
    gate:function(){ return Object.keys(state.picks[id]||{}).length>=items.length; }};
}
function scenarioScreen(t, id, situation, options, moduleId){
  return {t:t, act:id, html:scenarioActivity(id,situation,options),
    wire:function(){ wireScenario(id,options,moduleId); },
    gate:function(){ return typeof state.picks[id]==="number"; }};
}

/* ---- Module 1 ---- */
RENDER.m1 = function(){
  var s=sector();
  var items=[
   {text:"Arriving ten minutes early, kit ready, so you can start on time.",pro:true,why:"Employers call this ‘ready to work’."},
   {text:"Checking your phone while a customer is talking to you.",pro:false,why:"It tells them they don’t matter. Phone away when you’re with people."},
   {text:"Admitting a mistake straight away and asking how to put it right.",pro:true,why:"Honesty builds trust. Hidden mistakes grow."},
   {text:"Doing the bare minimum and watching the clock.",pro:false,why:"Employers notice effort — and remember it when they write references."},
   {text:"Greeting people politely, using their name.",pro:true,why:"Small courtesies are how trust starts."},
   {text:"Complaining about your placement on social media.",pro:false,why:"Screenshots travel. Employers check."},
   {text:"Asking a question when you don’t understand.",pro:true,why:"Asking is a strength. Guessing can be unsafe."},
   {text:"Leaving a shared workspace untidy.",pro:false,why:"Professionalism includes what you leave behind."}
  ];
  moduleRequirements.m1=[{id:"m1classify",count:items.length}];
  return {
   intro:"Employers rarely start with grades. They start with <strong>professionalism</strong> — everyday habits you can practise from day one.",
   screens:[].concat(
    [one("Before you start: rate yourself",
      '<p>Be honest — nobody else sees this. You’ll do it again at the end.</p><div id="selfStartBox"></div>',
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     one("What employers say",
      '<div class="big-stat"><span>41%</span><p>of employers say the biggest problem when hiring young people is a lack of <strong>soft skills and work readiness</strong>.</p></div>'
      +'<p class="source">Source: <a href="https://www.gov.uk/government/publications/employer-views-on-hiring-young-people-survey-report/employer-views-on-hiring-young-people-survey-report" target="_blank" rel="noopener noreferrer">Employer views on hiring young people</a>, DWP, 2026</p>'),
     one("Why attitude matters",
      '<p class="point-text">Employers can teach you the technical side of a job.</p><p class="point-text">What they can’t easily teach is <strong>attitude</strong> — so they look for it from day one.</p>'),
     one("The five habits",
      '<p class="point-text">Employers judge professionalism on <strong>five habits</strong>. The next five screens show one each.</p>')],
    points("Habit",[
     ["Reliable","You turn up on time, prepared — and you do what you said you would."],
     ["Respectful","You treat everyone with courtesy: customers, colleagues, cleaners and managers."],
     ["Presentable","Your dress, language and workspace show you take the job seriously."],
     ["Responsible","You own your mistakes, follow safety rules and keep private information private."],
     ["Positive","You bring energy, accept feedback and help the team."]]),
    [one("In "+s.label, '<p>The standard that matters most:</p>'+sectorBox('<p><strong>'+esc(s.trust)+'</strong></p>')),
     classifyScreen("Try it: professional or not?","m1classify","Is this professional? Tap your answer.",items,"m1")])
  };
};

/* ---- Module 2 ---- */
RENDER.m2 = function(){
  var s=sector();
  var sc1=[
   {text:"Say nothing and arrive when you arrive.",best:false,why:"Silence leaves people guessing and looks like you don’t care."},
   {text:"Phone ahead now, explain briefly, give your new arrival time and apologise.",best:true,why:"Early, honest communication turns a problem into a small delay."},
   {text:"Ask a friend to pass on a message.",best:false,why:"Messages get lost. Contact your supervisor yourself."}
  ];
  var sc2=[
   {text:"Go back to sleep and explain next time.",best:false,why:"An unexplained absence causes worry and cover problems."},
   {text:"Follow the absence procedure: report it before the start time, with a reason and when you expect to be back.",best:true,why:"Using the proper procedure is professionalism in action."},
   {text:"Post in the group chat.",best:false,why:"A group chat isn’t the official route — your tutor may never see it."}
  ];
  moduleRequirements.m2=[{id:"m2sc1",count:1},{id:"m2sc2",count:1}];
  return {
   intro:"Employers’ number-one frustration: <strong>people who don’t turn up, or turn up late, without warning</strong>. Reliability is the foundation for everything else.",
   screens:[].concat(
    points("Reliable habit",[
     ["Be early, not just on time","Aim to arrive <strong>10 minutes early</strong>. “On time” leaves no room for a late bus."],
     ["Plan the journey","Know your route, a backup route, and what time you must leave. Try it before day one."],
     ["Prepare the night before","Uniform, kit, ID and work ready by the door — not hunted for at 8am."],
     ["Communicate early","If something goes wrong, <strong>phone ahead</strong>. Early honesty is always respected."]]),
    [one("Why it matters in "+s.label, sectorBox('<p>If you’re late or absent: '+esc(s.reliability)+'.</p>')),
     one("Life happens", '<p class="point-text">Buses break down. Alarms fail. People get ill.</p><p class="point-text">Professionals aren’t people who never have problems. They <strong>tell people early</strong> and <strong>make up the time</strong>.</p>'),
     one("When things go wrong", figure("assets/images/reliability.webp",
        "A learner at a bus stop in the early morning, phoning ahead while a bus approaches",
        "<b>Phoning ahead</b> turns a delay into something people can plan around.")),
     scenarioScreen("Your call: the bus is cancelled","m2sc1",
        "You’re due in at 9am for "+esc(s.task)+". Your bus is cancelled. The next one gets you there at 9:25. What do you do?",sc1,"m2"),
     scenarioScreen("Your call: you’re ill","m2sc2",
        "You wake up ill on a college day and can’t go in. What’s the professional move?",sc2,"m2"),
     one("Find out now", '<div class="tip"><b>Ask your tutor this week:</b><ul><li>How do I report an absence — phone or app?</li><li>By what time?</li><li>Who do I tell if I’m on placement?</li></ul></div>')])
  };
};

/* ---- Module 3 ---- */
RENDER.m3 = function(){
  var s=sector();
  var listen=[
   {text:"Interrupt and explain your side.",best:false,why:"Interrupting makes it worse. Let them finish first."},
   {text:"Listen, stay calm, say sorry they’ve been kept waiting, and explain what you’ll do.",best:true,why:"Listen, acknowledge, act, follow through."},
   {text:"Avoid them until it blows over.",best:false,why:"Avoiding problems lets them grow."}
  ];
  var email=[
   {text:"“hi cant come in today soz will catch up l8r”",best:false,why:"No greeting, no name, text-speak."},
   {text:"“Dear Mrs Patel, I’m unwell today and will miss the 9am session. I’ll catch up on the work by Friday. Kind regards, Alex Morgan, Level 2 Group B”",best:true,why:"Greeting, what’s happened, next step, full name and group."},
   {text:"“Won’t be in. Family stuff. Back soon.”",best:false,why:"Too vague — no name, no return date."}
  ];
  moduleRequirements.m3=[{id:"m3listen",count:1},{id:"m3email",count:1}];
  return {
   intro:"How you greet people, listen and write tells employers whether they can trust you. First talking, then writing.",
   screens:[].concat(
    points("Talking tip",[
     ["Greet and introduce yourself","“Good morning, I’m Alex from the college.” Eye contact, a smile, your name."],
     ["Listen properly","Let people finish. Then check: “So you need it by Thursday — is that right?”"],
     ["Watch your language","No swearing, slang or gossip at work. If you wouldn’t say it in an interview, don’t say it."],
     ["Ask, don’t guess","“Could you show me that once more?” is always better than guessing."]]),
    [one("When someone is upset",'<p class="point-text">Four moves work almost every time:</p><ol class="big-list"><li>Listen</li><li>Acknowledge</li><li>Act</li><li>Follow through</li></ol>'),
     one("Listen to an example", audioCard("Listen","A frustrated customer, handled well","25 seconds. Or read the transcript.",
        "assets/audio/difficult-conversation.mp3","Audio: a frustrated customer and a learner responding professionally",
        "<p><strong>Customer:</strong> I have been waiting twenty minutes, and nobody has told me what is happening.</p><p><strong>Learner:</strong> I’m sorry you’ve been kept waiting. Let me check now. I’ll come back to you in five minutes with an update.</p><p><strong>Customer:</strong> Thank you. I just need to know where I stand.</p>")),
     scenarioScreen("Your call: someone is upset","m3listen",
        "Someone is raising their voice about a delay that wasn’t your fault. What do you do?",listen,"m3"),
     one("Writing an email",flowDiagram("A good email has five parts","",
       [["Subject","Short and specific."],["Greeting","“Dear Mrs Patel,”"],["Message","What’s happened."],["Next step","What you’ll do, by when."],["Sign-off","Your full name and group."]])),
     one("Before you press send",'<p class="point-text"><strong>Read it through.</strong> Mistakes look careless.</p><p class="point-text"><strong>Reply within one working day</strong> — even just “Thanks, I’ll confirm by Friday.”</p>'),
     scenarioScreen("Your call: which email?","m3email","You’re off sick. Which email would you send your tutor?",email,"m3"),
     one("Keep it on work channels",'<p class="point-text">Be friendly with '+esc(s.people)+' — but use work email and work phones.</p><p class="point-text">Don’t share your personal number or social media.</p>'),
     one("Write records carefully",sectorBox('<p>Notes and handovers must be factual — written as if the person might read them one day.</p>'))])
  };
};

/* ---- Module 4 ---- */
RENDER.m4 = function(){
  var s=sector();
  var items=[
   {text:"Wearing the correct uniform, clean and complete.",pro:true,why:"Dress codes exist for safety, hygiene and trust."},
   {text:"Wearing banned trainers or jewellery “just today”.",pro:false,why:"These rules are usually about safety. Follow them exactly."},
   {text:"An unwashed uniform “because it’s only college”.",pro:false,why:"Hygiene is part of presentation. People notice."},
   {text:"Standing up to greet a visitor.",pro:true,why:"Body language speaks before you do."},
   {text:"Sighing and rolling your eyes when given a task.",pro:false,why:"Negative body language undermines good work."},
   {text:"Keeping your tools and workspace tidy.",pro:true,why:"Safer, quicker, and respectful to the next person."}
  ];
  moduleRequirements.m4=[{id:"m4classify",count:items.length}];
  return {
   intro:"People form an impression of you in seconds — before you’ve said a word.",
   screens:[].concat(
    [one("Your sector’s standard", sectorBox('<p><strong>'+esc(s.presentation)+'.</strong></p>')+'<p>Not sure? Ask your tutor <em>before</em> your first practical day.</p>'),
     one("Before you walk in",'<ul class="check-visual"><li>Uniform — clean and complete</li><li>Safety kit — worn properly</li><li>Hair, nails, hygiene</li><li>ID badge visible</li><li>Phone away</li></ul>')],
    points("Beyond clothes",[
     ["Body language","Eye contact, sit or stand up straight, phone away. Look interested."],
     ["Conduct","No swearing, shouting or messing about. On placement, a future employer is watching."],
     ["Respect the space","Treat tools and equipment as if you paid for them. Report damage honestly."]]),
    [one("It’s not about hiding who you are",'<p class="point-text">Professionalism isn’t about expensive clothes, accents or hairstyles.</p><p class="point-text">If a dress rule clashes with your faith, culture or health, <strong>talk to your tutor</strong>. Adjustments can be made.</p>'),
     one("Respect for everyone",'<p class="point-text">“Banter” that mocks someone’s accent, faith, disability or name is <strong>harassment</strong>, not humour.</p>'),
     one("If you see it",flowDiagram("Three things to do","",[["Don’t join in","Challenge it calmly if it’s safe."],["Support them","Check the person is OK."],["Report it","Tell your tutor or supervisor."]])),
     classifyScreen("Try it: spot the professional","m4classify","Would this impress an employer?",items,"m4")])
  };
};

/* ---- Module 5 ---- */
RENDER.m5 = function(){
  var s=sector();
  var fb=[
   {text:"Argue back and list why it wasn’t your fault.",best:false,why:"Being defensive stops you learning."},
   {text:"Listen, ask a question, thank them, and agree what you’ll change.",best:true,why:"Feedback is free coaching."},
   {text:"Nod, then ignore it.",best:false,why:"When the same mistake happens again, trust is gone."}
  ];
  var team=[
   {text:"Sit on your phone — you’ve done your bit.",best:false,why:"“Not my job” makes you someone nobody wants on their team."},
   {text:"Offer to help and check the whole task is on track.",best:true,why:"Team players get noticed — and promoted."},
   {text:"Take over and tell the tutor they couldn’t cope.",best:false,why:"Help, don’t humiliate."}
  ];
  moduleRequirements.m5=[{id:"m5fb",count:1},{id:"m5team",count:1}];
  return {
   intro:"Almost no job is done alone. How you treat your team — and handle feedback — shapes your reputation fast.",
   screens:[].concat(
    points("Team tip",[
     ["Be easy to work with","Reliable, polite and willing. Say yes to reasonable tasks."],
     ["Share the credit","“We did it” builds teams. “I did it” builds resentment."],
     ["Disagree well","Challenge ideas, not people. Stay calm."],
     ["Bring solutions","“Here’s the problem — and here’s what I suggest.”"]]),
    [one("Feedback is free coaching", figure("assets/images/feedback-teamwork.webp",
        "A supervisor giving feedback while a learner takes notes and teammates listen",
        "The people who use feedback improve fastest.")),
     one("What to do with feedback",flowDiagram("Four steps","",[["Listen","Don’t argue yet."],["Ask","One question to check."],["Thank","They’re helping you."],["Act","Show the change next time."]])),
     scenarioScreen("Your call: feedback in front of others","m5fb",
        "During "+esc(s.task)+", your supervisor says your work isn’t up to standard — in front of others. What do you do?",fb,"m5"),
     scenarioScreen("Your call: a teammate is struggling","m5team",
        "You’re ahead on a team task. A teammate is behind and panicking. What do you do?",team,"m5"),
     one("Knowing where the lines are",'<p class="point-text">Being professional also means knowing your <strong>boundaries</strong> — and when to ask for help. Four things to know.</p>')],
    points("Know this",[
     ["Boundaries","Keep it professional with "+esc(s.people)+": no personal social media, gifts or secrets. Unsure? Ask your supervisor."],
     ["Bullying","Repeated put-downs or exclusion are never “just banter”. Note what happened and tell your tutor."],
     ["Wellbeing","Stressed or struggling? Tell your tutor <strong>early</strong>. Help works best before things get bad."],
     ["Your rights","Safe conditions, breaks, fair treatment — and the right to raise concerns."]]))
  };
};

/* ---- Module 6 ---- */
RENDER.m6 = function(){
  var s=sector();
  var items=[
   {text:"A placement selfie with customers visible behind you.",pro:false,why:"A confidentiality breach — it can end a placement."},
   {text:"Checking your privacy settings before you post.",pro:true,why:"Employers look. Protect your future."},
   {text:"Sharing your password with a friend “just once”.",pro:false,why:"Anything done with your login is your responsibility."},
   {text:"Using AI to plan, then writing in your own words and saying you used it.",pro:true,why:"Honest, open use is a skill."},
   {text:"Handing in AI-written work as your own.",pro:false,why:"That’s cheating — it can end a course."},
   {text:"Reporting a hazard, even when it’s awkward.",pro:true,why:"Speaking up protects people."}
  ];
  moduleRequirements.m6=[{id:"m6classify",count:items.length}];
  return {
   intro:"What you post and put your name to follows you. Integrity means doing the right thing even when nobody is watching.",
   screens:[
    one("Your digital footprint", figure("assets/images/digital-footprint.webp",
        "A learner with a phone beside a padlock shield, with footprints trailing behind",
        "Posts and photos can be found long after you share them.")),
    one("Who’s looking?",'<p class="point-text">Employers, placements and universities check social media.</p><p class="point-text">Abusive or mocking posts cost people jobs.</p>'),
    one("The golden rule",'<p class="point-text"><strong>Never post about '+esc(s.people)+'.</strong></p><p class="point-text">No photos. No stories. No “funny” anecdotes.</p>'),
    one("S.T.O.P. before you post",flowDiagram("Ten seconds, four checks","",[["Stop","Not in anger or for a cheap laugh."],["Think","Who could see this?"],["Own it?","Is it yours to share?"],["Post — or don’t","If any check fails, don’t."]])),
    one("Integrity",'<p class="point-text">Integrity is honesty when it costs you something: owning a mistake, recording results truthfully, speaking up.</p>'+sectorBox('<p><strong>'+esc(s.trust)+'</strong></p>')),
    classifyScreen("Try it: online and honest?","m6classify","Would an employer be happy with this?",items,"m6")
   ].concat(points("Keeping people safe",[
     ["Safety","Follow your training. Report hazards straight away. Never do a task you haven’t been trained for."],
     ["Private information","Names, addresses, health details and photos stay at work — never taken home or posted."],
     ["Your accounts","Lock your screen. Use a strong password and two-step verification."],
     ["If something goes wrong","Lost a device? Sent an email to the wrong person? Tell your supervisor at once."]]),
    [one("Find out now",'<div class="tip"><b>Ask your tutor:</b><ul><li>Who is the safeguarding contact?</li><li>Where is student support?</li><li>Who helps with IT and passwords?</li></ul></div>')])
  };
};

/* ---- Module 7 ---- */
RENDER.m7 = function(){
  var s=sector();
  var star=[
   {text:"“I’m a great team player. Everyone says so.”",best:false,why:"A claim with no evidence."},
   {text:"“At my Saturday job we were short-staffed. I reorganised the rota and covered two stations, so customers were served on time — and my manager asked me to train the next starter.”",best:true,why:"Situation, Task, Action, Result. A real story beats an adjective."},
   {text:"“I haven’t done anything like that yet.”",best:false,why:"Examples can come from college, sport, volunteering or home."}
  ];
  var follow=[
   {text:"Wait and hope — chasing looks desperate.",best:false,why:"A polite follow-up shows you’re keen."},
   {text:"Send a short thank-you email the same day.",best:true,why:"Brief, specific and same day."},
   {text:"Message the interviewer on social media.",best:false,why:"Keep to professional channels."}
  ];
  moduleRequirements.m7=[{id:"m7star",count:1},{id:"m7follow",count:1}];
  return {
   intro:"An interview tests everything in this course in about thirty minutes. The same five steps work for a placement, an apprenticeship or a job in "+esc(s.label)+".",
   screens:[].concat(
    [one("Interview day", figure("assets/images/interview.webp","A candidate answering questions while two interviewers listen","Professional from hello to follow-up."))],
    points("Step",[
     ["Prepare","Research the organisation. Re-read the job advert. Plan your journey."],
     ["First impressions","Arrive 10 minutes early, a step smarter than usual. Smile. Phone off."],
     ["Answer with examples","Short, true stories. The next screen shows how."],
     ["Ask questions","Have two ready, such as “What training would I get?”"],
     ["Follow up","A short thank-you email the same day."]]),
    [one("STAR answers",flowDiagram("For “Tell me about a time when…”","",[["Situation","What was happening?"],["Task","What was your job?"],["Action","What did you do?"],["Result","What changed?"]])),
     one("Hear a STAR answer", audioCard("Listen","A strong answer in under 30 seconds","Notice how short it is.",
        "assets/audio/star-answer.mp3","Audio: a spoken STAR interview answer",
        "<p><strong>Interviewer:</strong> Tell me about a time you worked well in a team.</p><p><strong>Candidate:</strong> In my Saturday job, we were short-staffed on a busy morning. My task was to keep customers served on time. I reorganised the rota board and covered two stations. As a result, customers were served on time, and my manager asked me to train the next starter.</p>")),
     scenarioScreen("Your call: answer the question","m7star","“Tell me about a time you worked well in a team.” Which answer is best?",star,"m7"),
     scenarioScreen("Your call: after the interview","m7follow","The interview went well. What do you do next?",follow,"m7"),
     one("For "+s.label, sectorBox('<p>Expect questions about this: <strong>'+esc(s.trust)+'</strong></p>')+'<p>Have one STAR example ready that shows you already do it.</p>')])
  };
};
