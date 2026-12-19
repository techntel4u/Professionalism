"use strict";
/* ================= MODULE CONTENT =================
   Each RENDER.mX returns:
     intro   – the opening paragraph (shown on the first screen with the module aims)
     screens – short screens shown one at a time, in teaching order:
               learn → see an example → try it
   The course player adds two screens to the end of every module automatically:
   "Check your learning" (quick check) and "Make it yours" (one written response).
   moduleRequirements lists the activities a learner must answer to complete the module. */
var RENDER = {};

/* ---- Module 1 ---- */
RENDER.m1 = function(){
  var s=sector();
  var items=[
   {text:"Arriving ten minutes early, kit ready, so you can start on time.",pro:true,why:"Employers call this 'ready to work'. Starting on time protects everyone else’s schedule too."},
   {text:"Checking your phone while a customer, patient or client is talking to you.",pro:false,why:"It tells the other person they don’t matter. Phones away when you’re with people — every sector, no exceptions."},
   {text:"Admitting a mistake straight away and asking how to put it right.",pro:true,why:"Honesty builds trust fast. Hiding a mistake almost always makes it bigger and more expensive."},
   {text:"Doing the bare minimum and watching the clock until home time.",pro:false,why:"Employers notice effort. People who look for the next useful job get the references, placements and promotions."},
   {text:"Greeting people politely, using their name where you can.",pro:true,why:"Small courtesies are how trust starts — especially with "+s.people+"."},
   {text:"Complaining about your tutor, manager or workplace on social media.",pro:false,why:"Screenshots travel. Employers check, and one post can cost you a placement or a job."},
   {text:"Asking a question when you don’t understand, instead of guessing.",pro:true,why:"Asking is a strength, not a weakness. Guessing in "+s.workplaces+" can be unsafe or costly."},
   {text:"Leaving a shared workspace untidy for the next person.",pro:false,why:"Professionalism includes what you leave behind. Clear up, restock, hand over properly."}
  ];
  moduleRequirements.m1=[{id:"m1classify",count:items.length}];
  return {
   intro:"When employers talk about the people they want to hire, they rarely start with grades. They start with <strong>professionalism</strong> — the everyday habits that make someone reliable, trustworthy and good to work with. None of it is talent. It is behaviour you can practise from day one.",
   screens:[
    {t:"Before you start: rate yourself",
     html:'<p>Thirty seconds, and be honest — nobody else sees this. You will rate yourself again at the end to see how far you have come.</p><div id="selfStartBox"></div>',
     wire:function(){ wireSelfRating("selfStartBox","selfStart",null); }},
    {t:"Why it matters",
     html:'<div class="quote">The main challenge employers report when hiring 16 to 24-year-olds is a perceived lack of soft skills and work readiness — named by 41% of employers surveyed.<footer>— <a href="https://www.gov.uk/government/publications/employer-views-on-hiring-young-people-survey-report/employer-views-on-hiring-young-people-survey-report" target="_blank" rel="noopener noreferrer">Employer views on hiring young people</a>, IFF Research for the Department for Work and Pensions, 2026</footer></div>'
      +'<p>“Soft skills and work readiness” is what this course is about. The good news is that employers can teach you the technical side of a job. What they cannot easily teach is attitude — so they look for it from the start.</p>'
      +flowDiagram("How professionalism pays off","Each step makes the next one possible.",
       [["Everyday behaviour","Turn up prepared, greet people well, own mistakes."],
        ["Trust","Tutors, supervisors and customers learn they can rely on you."],
        ["Opportunities","Better placements, references, responsibilities and interviews."],
        ["Reputation","Your name means quality — and you carry it into every job."]])},
    {t:"The five habits",
     html:'<p>Employers judge professionalism on five everyday habits. Everything else in this course builds on them.</p>'
      +'<div class="key-grid">'
      +'<div class="key-card"><b>1 · Reliable</b><p>You turn up, on time, prepared — and you do what you said you would do.</p></div>'
      +'<div class="key-card"><b>2 · Respectful</b><p>You treat everyone — customers, colleagues, cleaners, managers — with courtesy.</p></div>'
      +'<div class="key-card"><b>3 · Presentable</b><p>Your dress, language and workspace show you take the role seriously.</p></div>'
      +'<div class="key-card"><b>4 · Responsible</b><p>You own your mistakes, follow safety rules and protect confidential information.</p></div>'
      +'<div class="key-card"><b>5 · Positive</b><p>You bring energy, accept feedback and help the team succeed.</p></div>'
      +'</div>'},
    {t:"In "+s.label,
     html:'<p>You are likely to work in '+esc(s.workplaces)+', with '+esc(s.people)+'. All five habits matter there — but one standard matters above everything:</p>'
      +sectorBox('<p><strong>'+esc(s.trust)+'</strong></p>')
      +'<p>You will see this standard again in later modules, because it runs through everything you do at work.</p>'},
    {t:"Try it: professional or not?",
     html:classifyActivity("m1classify","Professional — or needs work?","Judge each behaviour as an employer would. Tap your answer to see the feedback.",items),
     wire:function(){ wireClassify("m1classify",items,"m1"); }}
   ]};
};

/* ---- Module 2 ---- */
RENDER.m2 = function(){
  var s=sector();
  var sc1=[
   {text:"Say nothing and hope nobody notices. Arrive when you arrive.",best:false,why:"Silence is the worst option. People are left guessing, cover can’t be arranged, and it looks like you don’t care."},
   {text:"Phone ahead as soon as you know, explain briefly, give your new arrival time and apologise.",best:true,why:"Early, honest communication turns a problem into a manageable delay. This is what professionals do — every time."},
   {text:"Send a message to a friend and ask them to pass it on if they remember.",best:false,why:"Messages get lost. Contact your tutor or supervisor directly, through the proper channel, yourself."}
  ];
  var sc2=[
   {text:"Stay in bed, say nothing, and explain next time you come in.",best:false,why:"An unexplained absence triggers worry, cover problems and formal absence procedures. It damages trust quickly."},
   {text:"Follow the absence procedure: phone in before the start time, give a reason and an expected return date.",best:true,why:"Exactly right. Every college course and employer has a reporting procedure — using it properly is professionalism in action."},
   {text:"Post in the group chat that you’re not coming in.",best:false,why:"A group chat is not the official channel. Your tutor or manager may never see it, so officially you simply didn’t turn up."}
  ];
  moduleRequirements.m2=[{id:"m2sc1",count:1},{id:"m2sc2",count:1}];
  return {
   intro:"Ask any employer for their number-one frustration and you will hear the same answer: <strong>people who don’t turn up, or turn up late, without warning</strong>. Reliability is the foundation everything else stands on.",
   screens:[
    {t:"What reliable looks like",
     html:'<div class="key-grid">'
      +'<div class="key-card"><b>Be early, not just on time</b><p>Aim to arrive 10 minutes before the start. “On time” leaves no room for a late bus.</p></div>'
      +'<div class="key-card"><b>Plan the journey</b><p>Know your route, your backup route, and what time you must leave. Try it before day one.</p></div>'
      +'<div class="key-card"><b>Prepare the night before</b><p>Uniform, kit, ID and work ready by the door — not hunted for at 8am.</p></div>'
      +'<div class="key-card"><b>Communicate early</b><p>If something goes wrong, phone ahead. Early honesty is always respected.</p></div>'
      +'</div>'
      +sectorBox('<p>If you are late or absent, the knock-on effect is real: '+esc(s.reliability)+'.</p>')},
    {t:"Your daily routine",
     html:flowDiagram("The same routine, every college and placement day","",
       [["Night before","Uniform, kit, ID and work ready by the door."],
        ["Leave early","Aim to arrive 10 minutes early, with a backup route."],
        ["Arrive ready","Settled, equipped and able to start on time."],
        ["If delayed","Phone ahead, explain briefly, give a new time, apologise."]])
      +'<p>Life happens — buses break down, children get ill, alarms fail. Professionals are not people who never have problems. They are people who <strong>communicate early, apologise briefly, and make up the time or work</strong>.</p>'},
    {t:"When things go wrong",
     html:figure("assets/images/reliability.webp",
        "Illustration of a learner at a bus stop in the early morning, phoning ahead while a bus approaches and other learners walk towards college",
        "<b>Phoning ahead is the professional move.</b> A delay explained early is a problem people can plan around. Silence is what damages trust.")
      +scenarioActivity("m2sc1","Your bus is cancelled",
        "It’s your first placement week. You’re due in at 9am for "+esc(s.task)+", and your bus has just been cancelled. The next one gets you there at 9:25. What do you do?",sc1),
     wire:function(){ wireScenario("m2sc1",sc1,"m2"); }},
    {t:"When you’re ill",
     html:scenarioActivity("m2sc2","You’re genuinely unwell",
        "You wake up ill on a college day and know you can’t attend. You feel rough and just want to go back to sleep. What’s the professional move?",sc2)
      +'<div class="scenario"><p><strong>Find out your college’s absence route now, before you need it.</strong> Ask your tutor for the phone number or app, the deadline for reporting, and who to contact if you are on placement.</p></div>',
     wire:function(){ wireScenario("m2sc2",sc2,"m2"); }}
   ]};
};

/* ---- Module 3 ---- */
RENDER.m3 = function(){
  var s=sector();
  var listenOptions=[
   {text:"Interrupt and explain your side before they finish.",best:false,why:"Interrupting escalates. People calm down when they feel heard — let them finish first."},
   {text:"Listen fully, stay calm, acknowledge the problem, explain what you’ll do to fix it, and follow through.",best:true,why:"Listen, acknowledge, act, follow through. That sequence calms almost any difficult conversation."},
   {text:"Avoid them for the rest of the day and hope it blows over.",best:false,why:"Avoidance lets small problems grow. Deal with issues early and politely."}
  ];
  var emailOptions=[
   {text:"“hi, cant come in today soz, will catch up l8r”",best:false,why:"Text-speak, no greeting, no name, no detail. Your tutor can’t tell who it’s from or when you’ll return."},
   {text:"“Dear Mrs Patel, I am writing to let you know I am unwell today and will not be in for the 9am session. I have checked the work online and will complete it by Friday. Kind regards, Alex Morgan (Level 2 Group B)”",best:true,why:"Greeting, what has happened, what you will do and by when, and your full name and group. Your tutor can act on it straight away."},
   {text:"“I won’t be in. Family stuff. Back soon.”",best:false,why:"Too vague. No greeting, no name, no return date — it creates questions instead of answering them."}
  ];
  moduleRequirements.m3=[{id:"m3listen",count:1},{id:"m3email",count:1}];
  return {
   intro:"How you greet people, listen, handle a difficult moment and write an email tells employers whether they can trust you in front of "+esc(s.people)+". This module covers talking first, then writing.",
   screens:[
    {t:"Talking: the basics",
     html:'<div class="key-grid">'
      +'<div class="key-card"><b>Greet and introduce</b><p>“Good morning, I’m Alex from the college.” Eye contact, a smile, your name — five seconds.</p></div>'
      +'<div class="key-card"><b>Listen properly</b><p>Let people finish. Then check: “So you need it by Thursday — is that right?”</p></div>'
      +'<div class="key-card"><b>Watch your language</b><p>No swearing, slang or gossip with customers or managers. If you wouldn’t say it in an interview, don’t say it at work.</p></div>'
      +'<div class="key-card"><b>Ask, don’t assume</b><p>“Could you show me that once more?” beats guessing.</p></div>'
      +'</div>'},
    {t:"Listen: a difficult conversation",
     html:'<p>When someone is upset, four moves work in almost every situation: <strong>listen, acknowledge, act, follow through</strong>. Listen for them in this short clip.</p>'
      +audioCard("Listen","A frustrated customer, handled well",
        "About 25 seconds. You can read the transcript instead — it counts just the same.",
        "assets/audio/difficult-conversation.mp3","Audio dialogue: a frustrated customer and a learner responding professionally",
        "<p><strong>Customer:</strong> I have been waiting twenty minutes, and nobody has told me what is happening. This is not good enough.</p><p><strong>Learner:</strong> I am sorry you have been kept waiting, and I understand your frustration. Let me check exactly what is happening now. I will come back to you in five minutes with an update, even if the answer has not changed.</p><p><strong>Customer:</strong> Thank you. I just need to know where I stand.</p>")},
    {t:"Your call: someone is upset",
     html:scenarioActivity("m3listen","A difficult conversation",
        "One of "+esc(s.people)+" is unhappy and raising their voice about a delay that wasn’t your fault. What do you do?",listenOptions),
     wire:function(){ wireScenario("m3listen",listenOptions,"m3"); }},
    {t:"Writing: a professional email",
     html:'<p>An email is often an employer’s first impression of you. A good one has five parts, in this order:</p>'
      +flowDiagram("The five parts of a professional email","",
       [["Subject line","Short and specific: what this is about."],
        ["Greeting","“Dear Mrs Patel,” — polite and named."],
        ["Message","What has happened, in short paragraphs."],
        ["Next step","What you will do, and by when."],
        ["Sign-off","“Kind regards,” then your full name and group."]])
      +'<p>Read it through before you send it — mistakes suggest carelessness. Reply within one working day, even if only to say “Thanks, I’ll confirm by Friday.”</p>'},
    {t:"Your call: which email?",
     html:scenarioActivity("m3email","Which email would you send?",
        "You need to email your tutor to say you are off sick today. Which is the professional choice?",emailOptions),
     wire:function(){ wireScenario("m3email",emailOptions,"m3"); }},
    {t:"Records and the right channels",
     html:sectorBox('<p>Notes, handovers, logs and messages must be accurate and factual — written as if the person they describe might read them, because one day they might.</p>')
      +'<p>Be warm with '+esc(s.people)+', but keep contact on official channels: work email, work phone, the booking system. Don’t share your personal number or social media.</p>'
      +'<div class="compare"><div class="do"><h4>✓ Do</h4><ul><li>Greet people by name</li><li>Listen to the end, then check you understood</li><li>Use a clear subject line and your full name</li><li>Reply within one working day</li></ul></div>'
      +'<div class="dont"><h4>✕ Don’t</h4><ul><li>Check your phone while someone is talking</li><li>Use text-speak or slang with customers or managers</li><li>Send an email with no greeting, name or next step</li><li>Give out your personal number or social media</li></ul></div></div>'}
   ]};
};

/* ---- Module 4 ---- */
RENDER.m4 = function(){
  var s=sector();
  var items=[
   {text:"Wearing the correct uniform or dress code, clean and complete, every day.",pro:true,why:"Uniform and dress codes exist for safety, hygiene and trust. Wearing yours properly says you belong and you care."},
   {text:"Wearing trainers, jewellery or loose clothing that the dress code or safety rules ban.",pro:false,why:"Rules about footwear, jewellery and clothing are usually about safety or hygiene — not fashion. Follow them exactly."},
   {text:"Strong perfume or an unwashed uniform “because it’s only college”.",pro:false,why:"Personal hygiene is part of presentation. Colleagues and customers notice — and remember."},
   {text:"Standing up to greet a visitor and showing them where to go.",pro:true,why:"Body language speaks first. Open posture, eye contact and a welcome make people trust you and your organisation."},
   {text:"Slouching, yawning, sighing loudly or rolling your eyes when given a task.",pro:false,why:"Your face and posture are part of your communication. Negative body language undermines even good work."},
   {text:"Keeping your workspace, tools and shared areas clean and organised.",pro:true,why:"A tidy workspace is safer, quicker to work in, and shows respect for the next person."}
  ];
  moduleRequirements.m4=[{id:"m4classify",count:items.length}];
  return {
   intro:"People form an impression of you in seconds — before you have said a word. In "+esc(s.workplaces)+", how you present yourself is part of the job.",
   screens:[
    {t:"Your sector’s standard",
     html:sectorBox('<p><strong>'+esc(s.presentation)+'.</strong></p>')
      +'<p>Not sure about anything? Check your course handbook or ask your tutor <em>before</em> your first practical or placement day — never guess.</p>'
      +'<div class="diagram"><h3>Before you walk in: a quick check</h3>'
      +'<ul class="check-visual"><li><b>Uniform or dress code</b> — clean, complete, correct</li><li><b>PPE and safety kit</b> — right equipment, worn properly</li><li><b>Hair, nails, hygiene</b> — tidy and right for your sector</li><li><b>ID badge</b> — visible where required</li><li><b>Phone</b> — away or on silent</li><li><b>Workspace and tools</b> — clean and ready</li></ul></div>'},
    {t:"More than clothes",
     html:'<div class="key-grid">'
      +'<div class="key-card"><b>Body language</b><p>Eye contact, upright posture, phone away. Look interested — it soon becomes real.</p></div>'
      +'<div class="key-card"><b>Conduct</b><p>No swearing, shouting, horseplay or gossip. On placement, a future employer is watching.</p></div>'
      +'<div class="key-card"><b>Respect the space</b><p>Treat equipment, vehicles, tools and buildings as if you paid for them. Report damage honestly.</p></div>'
      +'</div>'
      +'<p><strong>A note on fairness:</strong> professionalism is not about expensive clothes, accents, hairstyles or hiding who you are. It is about meeting your sector’s standard for safety, hygiene and respect. If a dress rule clashes with a religious, cultural or medical need, talk to your tutor — colleges and employers make reasonable adjustments.</p>'},
    {t:"Respect for everyone",
     html:'<p>Professional conduct means treating everyone fairly, whatever their age, disability, race, religion or belief, sex, sexual orientation, gender identity, pregnancy or background.</p>'
      +'<p>“Banter” that targets who someone is — mocking an accent, a faith, a disability or a name — is harassment, not humour. It is against the law as well as unprofessional.</p>'
      +'<div class="key-grid"><div class="key-card"><b>If you see it</b><p>Don’t join in. Challenge it calmly if it is safe to do so.</p></div>'
      +'<div class="key-card"><b>Support the person</b><p>Check they are OK. A few words make a real difference.</p></div>'
      +'<div class="key-card"><b>Report it</b><p>Tell your tutor, supervisor or the college safeguarding team.</p></div></div>'},
    {t:"Try it: spot the professional",
     html:classifyActivity("m4classify","Spot the professional","Which of these would impress an employer in "+esc(s.label)+", and which need work?",items),
     wire:function(){ wireClassify("m4classify",items,"m4"); }}
   ]};
};

/* ---- Module 5 ---- */
RENDER.m5 = function(){
  var s=sector();
  var fb=[
   {text:"Argue back, list everything that wasn’t your fault, and go quiet for the rest of the day.",best:false,why:"Defensiveness stops you learning and makes managers reluctant to help you improve."},
   {text:"Listen, ask a clarifying question, thank them, and agree what you’ll do differently next time.",best:true,why:"This is how professionals grow. Feedback is free coaching — the people who use it progress fastest."},
   {text:"Nod along, then ignore it and do it your way anyway.",best:false,why:"Pretending to accept feedback destroys trust when the same mistake happens again."}
  ];
  var team=[
   {text:"Finish your part early, then sit on your phone while they struggle.",best:false,why:"“Not my job” is the fastest way to become someone nobody wants on their team."},
   {text:"Offer help, share what you know, and check the whole task is on track — not just your bit.",best:true,why:"Employers promote team players. Helping others succeed gets noticed by the people who decide your future."},
   {text:"Take over their work completely and tell the tutor they couldn’t cope.",best:false,why:"Helping doesn’t mean showing someone up. Support a teammate — don’t humiliate them."}
  ];
  moduleRequirements.m5=[{id:"m5fb",count:1},{id:"m5team",count:1}];
  return {
   intro:"Almost no job is done alone. In "+esc(s.workplaces)+" you will be part of a team from your first day — and how you treat colleagues and handle feedback will shape your reputation faster than your technical skill.",
   screens:[
    {t:"Being good to work with",
     html:'<div class="key-grid">'
      +'<div class="key-card"><b>Be easy to work with</b><p>Reliable, polite, willing. Say yes to reasonable tasks; ask if unsure.</p></div>'
      +'<div class="key-card"><b>Share the credit</b><p>“We did it” builds teams. “I did it” builds resentment.</p></div>'
      +'<div class="key-card"><b>Disagree well</b><p>Challenge ideas, not people. Stay calm and find the way forward together.</p></div>'
      +'<div class="key-card"><b>Bring solutions</b><p>When plans change or things go wrong: “Here’s the problem, and here’s what I suggest.”</p></div>'
      +'</div>'},
    {t:"Using feedback",
     html:figure("assets/images/feedback-teamwork.webp",
        "Illustration of a diverse team in a workshop: a supervisor giving kind feedback while a learner takes notes and teammates listen",
        "<b>Feedback is free coaching.</b> Listening, noting it down and acting on it is how professionals grow fastest.")
      +flowDiagram("Use these steps every time someone corrects your work","",
       [["Listen","Let them finish. Don’t argue or explain yet."],
        ["Clarify","Ask one question so you know exactly what to change."],
        ["Thank","They are investing time in you."],
        ["Act","Do it differently next time — and show them."]])},
    {t:"Your call: feedback in front of others",
     html:scenarioActivity("m5fb","Your supervisor gives you feedback",
        "Midway through "+esc(s.task)+", your supervisor says your work isn’t up to standard and shows you where it went wrong — in front of others. What do you do?",fb),
     wire:function(){ wireScenario("m5fb",fb,"m5"); }},
    {t:"Your call: a teammate is struggling",
     html:scenarioActivity("m5team","A teammate is struggling",
        "You’re ahead on your part of a team task. A teammate is behind and starting to panic. What’s the professional move?",team),
     wire:function(){ wireScenario("m5team",team,"m5"); }},
    {t:"When things get hard",
     html:'<p>Being professional also means knowing where the lines are — and when to ask for help.</p><div class="key-grid">'
      +'<div class="key-card"><b>Boundaries</b><p>Keep relationships with '+esc(s.people)+' professional: no personal social media, no gifts or loans, no secrets, no meeting outside work. If unsure, ask your supervisor.</p></div>'
      +'<div class="key-card"><b>Bullying and harassment</b><p>Repeated humiliation, exclusion or threats are never “just banter”. Keep a record (dates, words, witnesses) and tell your tutor or manager.</p></div>'
      +'<div class="key-card"><b>Wellbeing</b><p>If workload, stress or something at home is affecting you, tell your tutor early. Support works best before things reach crisis point.</p></div>'
      +'<div class="key-card"><b>Your rights</b><p>Safe working conditions, breaks, fair treatment, and the right to raise concerns without being punished for it.</p></div>'
      +'</div>'}
   ]};
};

/* ---- Module 6 ---- */
RENDER.m6 = function(){
  var s=sector();
  var items=[
   {text:"Posting a selfie at your placement with customers, patients, children or clients visible behind you.",pro:false,why:"That’s a confidentiality and safeguarding breach in most sectors — and a fast route to losing your placement."},
   {text:"Checking your privacy settings and asking “would I want an employer to see this?” before posting.",pro:true,why:"Employers and placement providers do look. A thoughtful online presence protects your future."},
   {text:"Sharing your college or work password with a friend “just this once”.",pro:false,why:"Anything done under your login is your responsibility. Passwords are never shared."},
   {text:"Using AI to help plan and check your work, then writing it in your own words and declaring it as your course requires.",pro:true,why:"Used honestly and openly, digital tools are a professional skill."},
   {text:"Copying a teammate’s work, or handing in AI-generated work as your own.",pro:false,why:"That’s academic misconduct at college and dishonesty at work. It can end a course or a career."},
   {text:"Reporting a safety hazard or a concern through the proper channel, even when it’s awkward.",pro:true,why:"Speaking up protects people. Professionals don’t look the other way."}
  ];
  moduleRequirements.m6=[{id:"m6classify",count:items.length}];
  return {
   intro:"Professionalism doesn’t stop at the college gates. What you post, share and put your name to follows you — and integrity means doing the right thing even when nobody is watching.",
   screens:[
    {t:"Your digital footprint",
     html:figure("assets/images/digital-footprint.webp",
        "Illustration of a learner with a smartphone beside a glowing shield and padlock, with footprints and location pins trailing behind",
        "<b>Your footprint trails behind you.</b> Posts, photos and locations can be found long after you share them.")
      +'<p>Employers, placement providers and universities look at public social media. Posts that are abusive, discriminatory, or that mock your college, employer or the people you serve will cost you opportunities.</p>'
      +'<p><strong>Never post anything about '+esc(s.people)+'</strong> — no photos, no stories, no “funny” anecdotes. In '+esc(s.label)+' that breaks trust, and often the law.</p>'},
    {t:"S.T.O.P. before you post",
     html:flowDiagram("Four checks, ten seconds","",
       [["S — Stop","Pause. Don’t post in anger, in a hurry, or for a joke at someone’s expense."],
        ["T — Think who sees it","Employers and the people you serve may find it."],
        ["O — Is it yours to share?","No clients, patients, children, records or colleagues without permission."],
        ["P — Post, or don’t","If any check fails, don’t post."]])},
    {t:"Integrity",
     html:'<p>Integrity is honesty when it costs you something: owning a mistake, recording results truthfully, refusing to sign for work you didn’t do, and speaking up about unsafe practice. It is built — or damaged — in small moments.</p>'
      +sectorBox('<p><strong>'+esc(s.trust)+'</strong></p>')},
    {t:"Try it: online and honest?",
     html:classifyActivity("m6classify","Online and honest — or not?","Judge each action as a future employer would.",items),
     wire:function(){ wireClassify("m6classify",items,"m6"); }},
    {t:"Keeping people and information safe",
     html:'<div class="key-grid">'
      +'<div class="key-card"><b>Safety</b><p>Follow your training, use PPE properly, and report hazards and near misses straight away. Never do a task you haven’t been trained for — asking first is professional.</p></div>'
      +'<div class="key-card"><b>Personal information</b><p>Names, addresses, health details, photos and records stay secure. Never take them home, photograph them or post them.</p></div>'
      +'<div class="key-card"><b>Your accounts</b><p>Lock your screen, use a strong password for each account and turn on two-step verification.</p></div>'
      +'<div class="key-card"><b>If something goes wrong</b><p>Lost a device or sent an email to the wrong person? Tell your supervisor at once so it can be put right.</p></div>'
      +'</div>'
      +'<div class="scenario"><p><strong>Ask your tutor:</strong> who the college safeguarding contact is, where student support is, and how to get IT help with your account.</p></div>'}
   ]};
};

/* ---- Module 7 ---- */
RENDER.m7 = function(){
  var s=sector();
  var star=[
   {text:"“I’m a great team player and I work hard. Everyone says so.”",best:false,why:"Claims without evidence. Interviewers hear this from everyone — it proves nothing."},
   {text:"“In my part-time job we were short-staffed on a busy Saturday. My job was to keep customers served. I reorganised the rota board and covered two stations, so everyone was served on time and my manager asked me to train the next starter.”",best:true,why:"Situation, Task, Action, Result. A short real story beats any adjective."},
   {text:"“I haven’t really done anything like that yet, so I can’t answer.”",best:false,why:"Examples can come from college, volunteering, sport, caring or home — not only paid work. Prepare two or three in advance."}
  ];
  var follow=[
   {text:"Wait silently and hope. Chasing looks desperate.",best:false,why:"A polite follow-up is professional, not desperate — it shows enthusiasm and organisation."},
   {text:"Send a short thank-you email the same day, mention something specific from the conversation, and confirm your interest.",best:true,why:"Brief, specific, same day. If you hear nothing by the date they gave, one polite chase is fine."},
   {text:"Message the interviewer on social media to ask if you got it.",best:false,why:"Keep to professional channels — email or phone, never personal social media."}
  ];
  moduleRequirements.m7=[{id:"m7star",count:1},{id:"m7follow",count:1}];
  return {
   intro:"An interview puts everything in this course under the spotlight — reliability, communication, presentation and attitude — in about thirty minutes. Whether it is for a placement, an apprenticeship, a part-time job or your first role in "+esc(s.label)+", the same steps work.",
   screens:[
    {t:"Five steps to a good interview",
     html:figure("assets/images/interview.webp",
        "Illustration of a confident candidate answering interview questions while two interviewers listen and take notes",
        "<b>Professional from hello to follow-up.</b>")
      +'<div class="key-grid">'
      +'<div class="key-card"><b>1 · Prepare</b><p>Research the organisation, re-read the job advert, plan your journey.</p></div>'
      +'<div class="key-card"><b>2 · First impressions</b><p>Arrive 10 minutes early, dressed a step smarter than usual. Smile, eye contact, phone off.</p></div>'
      +'<div class="key-card"><b>3 · Answer with examples</b><p>Short, true stories — using STAR (next screen).</p></div>'
      +'<div class="key-card"><b>4 · Ask questions</b><p>Have two ready, such as “What training would I get?”</p></div>'
      +'<div class="key-card"><b>5 · Follow up</b><p>A short thank-you email the same day.</p></div>'
      +'</div>'},
    {t:"STAR answers",
     html:flowDiagram("STAR: how to answer “Tell me about a time when…”","",
       [["S — Situation","Where were you, and what was happening?"],
        ["T — Task","What was your job?"],
        ["A — Action","What did you actually do?"],
        ["R — Result","What changed, and what did you learn?"]])
      +audioCard("Listen","Hear a STAR answer",
        "Under 30 seconds — notice how short and clear it is.",
        "assets/audio/star-answer.mp3","Audio: a spoken STAR interview answer about teamwork",
        "<p><strong>Interviewer:</strong> Tell me about a time you worked well in a team.</p><p><strong>Candidate:</strong> In my Saturday job, we were short-staffed on a busy morning. My task was to keep customers served on time. I reorganised the rota board and covered two stations. As a result, customers were served on time, and my manager asked me to train the next starter.</p>")
      +sectorBox('<p>Expect questions about working with '+esc(s.people)+' and about this standard: <strong>'+esc(s.trust)+'</strong> Have one STAR example that shows you already live it.</p>')},
    {t:"Your call: answer the question",
     html:scenarioActivity("m7star","“Tell me about a time you worked well in a team.”",
        "Which answer would impress an interviewer most?",star),
     wire:function(){ wireScenario("m7star",star,"m7"); }},
    {t:"Your call: after the interview",
     html:scenarioActivity("m7follow","After the interview",
        "The interview went well. They said they would decide by Friday. It is now Tuesday. What do you do?",follow),
     wire:function(){ wireScenario("m7follow",follow,"m7"); }}
   ]};
};
