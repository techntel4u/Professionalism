"use strict";
/* Module pages. Each RENDER.mX returns {html, wire}. */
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
  return {html:
    header(0,"When employers in the West Midlands talk to the college about the students they want to hire, they rarely start with grades. They start with <strong>professionalism</strong> — the everyday habits that make someone reliable, trustworthy and good to work with. The good news: none of it is talent. It’s all behaviour you can practise from day one.")
    + '<div class="key-grid">'
    + '<div class="key-card"><b>1 · Reliable</b><p>You turn up, on time, prepared — and you do what you said you would do.</p></div>'
    + '<div class="key-card"><b>2 · Respectful</b><p>You treat everyone — customers, colleagues, cleaners, managers — with courtesy.</p></div>'
    + '<div class="key-card"><b>3 · Presentable</b><p>Your dress, language and workspace say you take the role seriously.</p></div>'
    + '<div class="key-card"><b>4 · Responsible</b><p>You own your mistakes, follow safety rules and protect confidential information.</p></div>'
    + '<div class="key-card"><b>5 · Positive</b><p>You bring energy, accept feedback and help the team succeed.</p></div>'
    + '<div class="key-card"><b>Why it matters</b><p>Skills can be taught. Employers hire for attitude because it is much harder to train.</p></div>'
    + '</div>'
    + sectorBox('<p>Your future workplace is likely to be '+esc(s.workplaces)+', working with '+esc(s.people)+'. The standard that matters most there: <strong>'+esc(s.trust)+'</strong></p>')
    + flowDiagram("How professionalism pays off","Read left to right — each step makes the next one possible. On a phone the steps stack top to bottom.",
      [["Everyday behaviour","Turn up prepared, greet people well, own mistakes."],
       ["Trust","Tutors, supervisors and customers learn they can rely on you."],
       ["Opportunities","Better placements, references, responsibilities and interviews."],
       ["Reputation","Your name means quality — the asset you carry into every job."]],
      "Text version: everyday behaviour builds trust; trust earns opportunities; opportunities build a reputation you carry between employers.")
    + '<div class="quote">The main challenge employers report when hiring 16 to 24-year-olds is a perceived lack of soft skills and work readiness — named by 41% of employers surveyed.<footer>— <a href="https://www.gov.uk/government/publications/employer-views-on-hiring-young-people-survey-report/employer-views-on-hiring-young-people-survey-report" target="_blank" rel="noopener noreferrer">Employer views on hiring young people</a>, IFF Research for the Department for Work and Pensions, 2026</footer></div>'
    + classifyActivity("m1classify","Professional — or needs work?","Judge each behaviour as an employer would. Tap your answer for instant feedback.",items)
    + stretchBox("m1")
    + reflectBox("m1","Which of the five habits is already your strength, and which one will you work on this term? Give a real example.")
    + modNav(0),
    wire:function(){ wireClassify("m1classify",items,"m1"); }};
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
  return {html:
    header(1,"Ask any employer for their number-one frustration and you’ll hear the same answer: <strong>people who don’t turn up, or turn up late, without warning</strong>. Reliability is the foundation everything else stands on — and it’s built in college, in your first week, not on your first day of work.")
    + '<h3>The professional standard</h3>'
    + '<div class="key-grid">'
    + '<div class="key-card"><b>Be early, not just on time</b><p>Aim to arrive 10 minutes before the start. “On time” leaves no room for a delayed bus.</p></div>'
    + '<div class="key-card"><b>Plan the journey</b><p>Know your route, your backup route, and what time you must leave. Test it before day one.</p></div>'
    + '<div class="key-card"><b>Prepare the night before</b><p>Uniform, kit, ID, equipment, work due — ready by the door, not hunted for at 8am.</p></div>'
    + '<div class="key-card"><b>Communicate early</b><p>If something goes wrong, phone ahead. Early honesty is always respected.</p></div>'
    + '</div>'
    + sectorBox('<p>If you are late or absent in '+esc(s.label)+', the knock-on effect is real: '+esc(s.reliability)+'.</p>')
    + figure("assets/images/reliability.webp",
        "Illustration of a learner at a bus stop in the early morning, phoning ahead while a bus approaches and other learners walk towards college",
        "<b>Phoning ahead is the professional move.</b> A delay explained early is a problem people can plan around; silence is what damages trust.")
    + flowDiagram("Your reliability timeline","The same routine, every college and placement day:",
      [["Night before","Uniform, kit, ID and work ready by the door."],
       ["Leave early","Aim to arrive 10 minutes before the start, with a backup route."],
       ["Arrive ready","Settled, equipped and able to start on time."],
       ["If delayed","Phone ahead, explain briefly, give a new time, apologise and make up the time."]],
      "Text version: prepare the night before, leave early, arrive ready to start; if delayed, phone ahead with a new arrival time.")
    + '<p>Life happens — buses break down, children get ill, alarms fail. Professionals are not people who never have problems. They are people who <strong>communicate early, apologise briefly, and make up the time or work</strong>. In college that means catching up on what you missed without being chased; at work it means offering to cover, swap or stay late.</p>'
    + scenarioActivity("m2sc1","Your bus is cancelled",
      "It’s your first placement week. You’re due in at 9am for "+esc(s.task)+", and your bus has just been cancelled. The next one gets you there at 9:25. What do you do?",sc1)
    + scenarioActivity("m2sc2","You’re genuinely unwell",
      "You wake up ill on a college day and know you can’t attend. You feel rough and just want to go back to sleep. What’s the professional move?",sc2)
    + '<div class="scenario"><p><strong>Know your college route before you need it.</strong> Your tutor will confirm: the absence-reporting phone number or app, the deadline for reporting, and who to contact about placement absence. Write them in your reflection below — do not guess them. You also have rights as a learner and worker (breaks, safe working conditions, fair treatment): if a placement asks something unsafe or unreasonable, tell your tutor rather than quietly putting up with it.</p></div>'
    + stretchBox("m2")
    + reflectBox("m2","Write your personal reliability plan: what time will you leave home, what’s your backup if transport fails, and who exactly do you contact if you’re delayed or absent?")
    + modNav(1),
    wire:function(){ wireScenario("m2sc1",sc1,"m2"); wireScenario("m2sc2",sc2,"m2"); }};
};

/* ---- Module 3 ---- */
RENDER.m3 = function(){
  var s=sector();
  var emailOptions=[
   {text:"“hi, cant come in today soz, will catch up l8r”",best:false,why:"Text-speak, no greeting, no name, no detail. Your tutor can’t tell who it’s from or when you’ll return."},
   {text:"“Dear Mrs Patel, I am writing to let you know I am unwell today and will not be in for the 9am session. I have checked the work online and will complete it by Friday. Please let me know if there is anything else I should catch up on. Kind regards, Alex Morgan (Level 2 group B)”",best:true,why:"Clear subject implied, polite greeting, what/when/next steps, full name and group. A tutor can act on this immediately."},
   {text:"“I won’t be in. Family stuff. Back soon.”",best:false,why:"Too vague. No greeting, no name, no return date — it creates questions instead of answering them."}
  ];
  var listenOptions=[
   {text:"Interrupt and explain your side before they finish.",best:false,why:"Interrupting escalates. People calm down when they feel heard — let them finish first."},
   {text:"Listen fully, stay calm, acknowledge the problem, explain what you’ll do to fix it, and follow through.",best:true,why:"Listen, acknowledge, act, follow through. That sequence defuses almost any difficult conversation in any sector."},
   {text:"Avoid them for the rest of the day and hope it blows over.",best:false,why:"Avoidance lets small problems grow. Professional communication deals with issues early and politely."}
  ];
  moduleRequirements.m3=[{id:"m3email",count:1},{id:"m3listen",count:1}];
  return {html:
    header(2,"Professionalism is heard before it’s seen. How you greet people, write an email, answer the phone and handle a difficult conversation tells employers whether they can trust you in front of "+esc(s.people)+".")
    + '<h3>The basics that never go out of fashion</h3>'
    + '<div class="key-grid">'
    + '<div class="key-card"><b>Greet and introduce</b><p>“Good morning, I’m Alex from the college.” Eye contact, a smile, your name — it takes five seconds.</p></div>'
    + '<div class="key-card"><b>Listen properly</b><p>Let people finish. Nod, take notes, repeat back key points: “So you need it by Thursday — is that right?”</p></div>'
    + '<div class="key-card"><b>Watch your language</b><p>No swearing, no slang with customers or managers, no gossip. If you wouldn’t say it in an interview, don’t say it at work.</p></div>'
    + '<div class="key-card"><b>Ask, don’t assume</b><p>“Could you show me that once more?” beats guessing. Checking understanding is a professional skill.</p></div>'
    + '</div>'
    + '<h3>Email: the employer’s first impression of you</h3>'
    + '<p>A professional email has a clear subject line, a polite greeting, short paragraphs, one clear request or message, and your full name (plus your course or job title). Proofread before you send — spelling mistakes suggest carelessness. Reply within one working day, even if only to say “Thanks, I’ll confirm by Friday.”</p>'
    + scenarioActivity("m3email","Which email would you send?",
      "You need to email your tutor about an absence. Which of these is the professional choice?",emailOptions)
    + '<div class="diagram" role="group" aria-label="Professional communication: do and do not"><h3>Communication: do / don\u2019t</h3>'
    + '<div class="compare"><div class="do"><h4>\u2713 Do</h4><ul><li>Greet people by name and introduce yourself</li><li>Listen to the end, then check you understood</li><li>Use a clear subject line and sign with your full name</li><li>Reply within one working day, even to say when you will confirm</li></ul></div>'
    + '<div class="dont"><h4>\u2715 Don\u2019t</h4><ul><li>Check your phone while someone is talking to you</li><li>Use text-speak, slang or swearing with customers and managers</li><li>Send an email with no greeting, no name and no next step</li><li>Share personal numbers or social media with the people you serve</li></ul></div></div>'
    + '<p class="diagram-note">The two lists are labelled with ticks and crosses as well as colour, so the meaning does not rely on colour alone.</p></div>'
    + flowDiagram("Anatomy of a professional email","Five parts, in order — miss one and the reader has to guess:",
      [["Subject line","Short and specific: what this is about."],
       ["Greeting","Dear Mrs Patel, — polite and named."],
       ["Message","What has happened, in short paragraphs."],
       ["Next step","What you will do, and by when."],
       ["Sign-off","Kind regards, your full name and group."]],
      "Text version: subject line, greeting, message, next step, sign-off with full name.")
    + audioCard("Listen and decide","A difficult conversation, handled well",
        "Press play and listen for four moves: <strong>listen, acknowledge, act, follow through</strong>. Then answer the scenario below. Transcript included — reading it counts too.",
        "assets/audio/difficult-conversation.mp3","Audio dialogue: a frustrated customer and a learner responding professionally",
        "<p><strong>Customer:</strong> I have been waiting twenty minutes, and nobody has told me what is happening. This is not good enough.</p><p><strong>Learner:</strong> I am sorry you have been kept waiting, and I understand your frustration. Let me check exactly what is happening now. I will come back to you in five minutes with an update, even if the answer has not changed.</p><p><strong>Customer:</strong> Thank you. I just need to know where I stand.</p>")
    + scenarioActivity("m3listen","A difficult conversation",
      "One of "+esc(s.people)+" is unhappy and raising their voice about a delay that wasn’t your fault. What do you do?",listenOptions)
    + sectorBox('<p>In '+esc(s.label)+', communication also means records: notes, handovers, logs and messages must be accurate, factual and written as if the person they describe might read them — because one day, they might.</p>')
    + '<h3>Boundaries: friendly is not the same as personal</h3>'
    + '<p>Be warm and professional with '+esc(s.people)+', but keep contact through official channels. Do not share your personal phone number or social media, do not accept friend requests from clients, patients, children or service users, and tell your supervisor if someone contacts you personally or asks you to keep secrets. That protects them and it protects you.</p>'
    + stretchBox("m3")
    + reflectBox("m3","Draft a short professional email to your tutor introducing yourself: who you are, your course, one goal for this term, and one question you have.")
    + modNav(2),
    wire:function(){ wireScenario("m3email",emailOptions,"m3"); wireScenario("m3listen",listenOptions,"m3"); }};
};

/* ---- Module 4 ---- */
RENDER.m4 = function(){
  var s=sector();
  var items=[
   {text:"Wearing the correct uniform or dress code, clean and complete, every day.",pro:true,why:"Uniform and dress codes exist for safety, hygiene and trust. Wearing yours properly says you belong and you care."},
   {text:"Wearing trainers / jewellery / loose clothing that the dress code or safety rules ban.",pro:false,why:"Rules about footwear, jewellery and clothing are usually about safety or hygiene — not fashion policing. Follow them exactly."},
   {text:"Strong perfume, heavy make-up or unwashed uniform “because it’s only college”.",pro:false,why:"Personal hygiene is part of presentation. Colleagues and customers notice — and remember."},
   {text:"Standing up to greet a visitor, offering a handshake where appropriate, and showing them where to go.",pro:true,why:"Body language speaks first. Open posture, eye contact and a welcome make people trust you and your organisation."},
   {text:"Slouching, yawning, sighing loudly or rolling your eyes when given a task.",pro:false,why:"Your face and posture are part of your communication. Negative body language undermines even good work."},
   {text:"Keeping your workspace, tools and shared areas clean and organised.",pro:true,why:"A tidy workspace is safer, faster to work in, and shows respect for the next person."}
  ];
  moduleRequirements.m4=[{id:"m4classify",count:items.length}];
  return {html:
    header(3,"People form an impression of you in seconds — before you’ve said a word. In "+esc(s.workplaces)+", how you present yourself is part of the job, not an optional extra.")
    + sectorBox('<p>Your sector standard: <strong>'+esc(s.presentation)+'.</strong> If you’re ever unsure, check your course handbook or ask your tutor before your first placement day — never guess.</p>')
    + '<h3>Presentation is more than clothes</h3>'
    + '<div class="key-grid">'
    + '<div class="key-card"><b>Clean and ready</b><p>Washed uniform, personal hygiene, tidy hair, clean nails. Basic, but employers notice instantly.</p></div>'
    + '<div class="key-card"><b>Body language</b><p>Eye contact, upright posture, no folded-arm barriers, phone away. Look interested — it becomes real.</p></div>'
    + '<div class="key-card"><b>Conduct</b><p>No swearing, shouting, horseplay or gossip. Behave as if a future employer is watching — on placement, they are.</p></div>'
    + '<div class="key-card"><b>Respect the space</b><p>Treat equipment, vehicles, tools and buildings as if you paid for them. Report damage honestly.</p></div>'
    + '</div>'
    + '<p>A note on fairness: professionalism is <strong>not</strong> about expensive clothes, accents, hairstyles or hiding who you are. It’s about meeting the agreed standard for your sector — safety, hygiene and respect — whatever your background, age, faith or identity. If a dress requirement ever clashes with a religious, cultural or medical need, talk to your tutor: colleges and employers make reasonable adjustments.</p>'
    + '<div class="diagram" role="group" aria-label="Presentation checklist"><h3>Before you walk in: the presentation check</h3>'
    + '<p style="margin:0;color:var(--muted)">Run through this list — it is a reading checklist, not something to tick off here. Your sector standard above decides the details.</p>'
    + '<ul class="check-visual"><li><b>Uniform / dress code</b> — clean, complete, correct</li><li><b>PPE and safety kit</b> — right equipment, worn properly</li><li><b>Hair, nails, hygiene</b> — tidy and sector-appropriate</li><li><b>ID badge / lanyard</b> — visible where required</li><li><b>Phone</b> — away or on silent</li><li><b>Workspace and tools</b> — clean, organised, ready</li></ul></div>'
    + '<h3>Equality, diversity and respect</h3>'
    + '<p>Professional conduct means treating everyone fairly, whatever their age, disability, race, religion or belief, sex, sexual orientation, gender identity, pregnancy or background. Banter that targets who someone is — mocking an accent, a faith practice, a disability or a name — is harassment, not humour, and it is unlawful as well as unprofessional. If you see it, do not join in: challenge it calmly if it is safe, support the person targeted, and report it through your tutor, supervisor or the college safeguarding route. Reasonable adjustments for disability, faith or medical needs are a right, not a favour — ask your tutor early so they can be arranged.</p>'
    + classifyActivity("m4classify","Spot the professional","Which of these would impress an employer in "+esc(s.label)+", and which need work?",items)
    + stretchBox("m4")
    + reflectBox("m4","Describe exactly what you’ll wear and bring on a placement or practical day in your sector, head to toe. What do you still need to get or check?")
    + modNav(3),
    wire:function(){ wireClassify("m4classify",items,"m4"); }};
};

/* ---- Module 5 ---- */
RENDER.m5 = function(){
  var s=sector();
  var fb=[
   {text:"Argue back, list everything that wasn’t your fault, and go quiet for the rest of the day.",best:false,why:"Defensiveness stops you learning and makes managers reluctant to help you improve. It also gets remembered."},
   {text:"Listen, ask a clarifying question, thank them, and agree what you’ll do differently next time.",best:true,why:"This is how professionals grow. Feedback is free coaching — the people who use it progress fastest."},
   {text:"Nod along, then ignore it completely and do it your way anyway.",best:false,why:"Pretending to accept feedback while ignoring it destroys trust when the same mistake happens again."}
  ];
  var team=[
   {text:"Finish your part early, then sit on your phone while they struggle.",best:false,why:"“Not my job” is the fastest way to become someone nobody wants on their team."},
   {text:"Offer help, share what you know, and check the whole task is on track — not just your bit.",best:true,why:"Employers promote team players. Helping others succeed is noticed by exactly the people who decide your future."},
   {text:"Take over their work completely and tell the tutor they couldn’t cope.",best:false,why:"Helping doesn’t mean humiliating. Support a teammate, don’t show them up."}
  ];
  moduleRequirements.m5=[{id:"m5fb",count:1},{id:"m5team",count:1}];
  return {html:
    header(4,"Almost no job is done alone. In "+esc(s.workplaces)+" you’ll work in a team from your first shift — and your attitude to colleagues and feedback will shape your reputation faster than your technical skill.")
    + '<div class="key-grid">'
    + '<div class="key-card"><b>Be easy to work with</b><p>Reliable, polite, willing. Say yes to reasonable tasks; ask if unsure.</p></div>'
    + '<div class="key-card"><b>Share the credit</b><p>“We did it” builds teams. “I did it” builds resentment.</p></div>'
    + '<div class="key-card"><b>Handle disagreement well</b><p>Challenge ideas, not people. Stay calm, listen, find the way forward together.</p></div>'
    + '<div class="key-card"><b>Use feedback</b><p>Every correction is information. The best professionals actively ask: “How could I do that better?”</p></div>'
    + '</div>'
    + '<p>Attitude shows most when things go wrong: a task is boring, a shift is busy, a plan changes at the last minute. Professionals stay solution-focused — “Here’s the problem, here’s what I suggest” — rather than complaining. That doesn’t mean accepting unsafe work or unfair treatment: raise concerns calmly, through the right channel, with facts.</p>'
    + figure("assets/images/feedback-teamwork.webp",
        "Illustration of a diverse team in a workshop: a supervisor giving kind feedback while a learner takes notes and teammates listen supportively",
        "<b>Feedback is free coaching.</b> Listening, noting and acting on it — as this learner is doing — is how professionals grow fastest.")
    + flowDiagram("The feedback loop","Use it every time someone corrects your work:",
      [["Listen","Let them finish. Do not argue or explain yet."],
       ["Clarify","Ask one question so you understand exactly what to change."],
       ["Thank","Thank them — they are investing time in you."],
       ["Agree the change","Say what you will do differently next time."],
       ["Review","Show the improvement; ask how it looks now."]],
      "Text version: listen, clarify, thank, agree the change, then review — and repeat with the next piece of feedback.")
    + scenarioActivity("m5fb","Your supervisor gives you feedback",
      "Midway through "+esc(s.task)+", your supervisor says your work isn’t up to standard and shows you where it went wrong. In front of others. What do you do?",fb)
    + scenarioActivity("m5team","A teammate is struggling",
      "You’re ahead on your part of a team task. A teammate is behind and starting to panic. What’s the professional move?",team)
    + '<h3>Boundaries, bullying and asking for help</h3>'
    + '<div class="key-grid">'
    + '<div class="key-card"><b>Professional boundaries</b><p>Keep relationships with '+esc(s.people)+' professional: no personal social media, no gifts or loans, no secrets, no meeting outside work. If unsure, ask a supervisor first.</p></div>'
    + '<div class="key-card"><b>Bullying &amp; harassment</b><p>Repeated humiliation, exclusion, threats or unwanted behaviour linked to who someone is, is never “just banter”. Keep a record (dates, words, witnesses), tell your tutor or manager, and use the formal grievance or safeguarding route if it continues. You have the right to be treated with dignity.</p></div>'
    + '<div class="key-card"><b>Wellbeing</b><p>Sleep, breaks, food and asking for help are professional habits, not weakness. If workload, stress or something at home is affecting you, tell your tutor or supervisor early — support works best before crisis point. Your tutor will confirm the college student-support and safeguarding contacts.</p></div>'
    + '<div class="key-card"><b>Problem-solving &amp; initiative</b><p>Spot the problem, think of options, act within your role, and tell the right person. “Here is the problem and here is what I suggest” is initiative employers value.</p></div>'
    + '<div class="key-card"><b>Adaptability</b><p>Plans change: staff off sick, equipment breaks, priorities move. Stay calm, reprioritise, communicate — flexibility is a professional skill, not a personality trait.</p></div>'
    + '<div class="key-card"><b>Your rights</b><p>Safe working conditions, breaks, fair pay for work, freedom from discrimination and harassment, and the right to raise concerns without punishment. Knowing your rights is part of professionalism — for yourself and for others.</p></div>'
    + '</div>'
    + stretchBox("m5")
    + reflectBox("m5","Think of feedback you’ve received before — at school, work or home. What did you do with it, and what will you do differently next time?")
    + modNav(4),
    wire:function(){ wireScenario("m5fb",fb,"m5"); wireScenario("m5team",team,"m5"); }};
};

/* ---- Module 6 ---- */
RENDER.m6 = function(){
  var s=sector();
  var items=[
   {text:"Posting a selfie at your placement with customers, patients, children or clients visible behind you.",pro:false,why:"That’s a confidentiality and safeguarding breach in most sectors — and a fast route to losing your placement."},
   {text:"Checking your privacy settings and thinking “would I want an employer to see this?” before posting.",pro:true,why:"Employers and placement providers do look. A clean, thoughtful online presence protects your future."},
   {text:"Sharing your college or work password with a friend “just this once”.",pro:false,why:"Anything done under your login is your responsibility. Passwords are never shared — in any sector."},
   {text:"Using AI tools to help you plan and check your work, then writing it in your own words and declaring it as your course requires.",pro:true,why:"Used honestly and openly, digital tools are a professional skill. Submitting work that isn’t yours is not."},
   {text:"Copying a teammate’s work, or submitting AI-generated work as your own.",pro:false,why:"That’s academic misconduct in college and fraud at work. It can end a course or a career."},
   {text:"Reporting a safety hazard, a safeguarding concern or wrongdoing through the proper channel, even when it’s awkward.",pro:true,why:"Speaking up protects people. Professionals don’t look the other way — they use the reporting procedure."}
  ];
  moduleRequirements.m6=[{id:"m6classify",count:items.length}];
  return {html:
    header(5,"Your professionalism doesn’t stop at the college gates. What you post, share and sign your name to follows you — and integrity means doing the right thing even when nobody is watching.")
    + '<h3>Your digital footprint</h3>'
    + '<p>Future employers, placement providers and universities routinely look at public social media. Photos of nights out are your business; posts that are abusive, discriminatory, or that mock your college, employer or the people you serve will cost you opportunities. Never post anything about '+esc(s.people)+' you work with — no photos, no stories, no “funny” anecdotes. In '+esc(s.label)+', that is a breach of trust, and often of the law.</p>'
    + sectorBox('<p>Remember your sector’s core trust standard: <strong>'+esc(s.trust)+'</strong></p>')
    + '<h3>Integrity: the quiet habit</h3>'
    + '<p>Integrity is honesty when it costs you something: owning a mistake, recording results truthfully, handing in lost property, refusing to sign for work you didn’t do, and speaking up about unsafe practice. It is the quality that turns a competent worker into a trusted professional — and it’s built, or damaged, in small moments.</p>'
    + figure("assets/images/digital-footprint.webp",
        "Illustration of a learner with a smartphone beside a glowing shield and padlock, with footprints and location pins trailing into the distance",
        "<b>Your footprint trails behind you.</b> Posts, photos and location pins can be found long after you share them — privacy settings and a pause before posting protect your future.")
    + flowDiagram("S.T.O.P. before you post","Four checks, ten seconds, before anything goes online:",
      [["S — Stop","Pause. Do not post in anger, haste or for a joke at someone\u2019s expense."],
       ["T — Think who sees it","Employers, placement providers and the people you serve may all find it."],
       ["O — Ownership and confidentiality","Is it yours to share? No clients, patients, children, records or colleagues without permission."],
       ["P — Post, or don\u2019t","If any check fails, do not post. Delete old posts that would fail today."]],
      "Text version: Stop, Think who sees it, check Ownership and confidentiality, then decide to Post or not.")
    + classifyActivity("m6classify","Online and honest — or not?","Judge each action as a future employer would.",items)
    + '<h3>Health, safety and data protection duties</h3>'
    + '<p><strong>Safety is everyone\'s duty.</strong> Follow training and risk assessments, use PPE correctly, keep work areas tidy, and report hazards, near misses and faulty equipment straight away — even if you caused them. Never do a task you have not been trained or authorised to do; refusing unsafe work and asking for instruction is professional, not difficult. In '+esc(s.label)+', remember: '+esc(s.trust)+'</p>'
    + '<p><strong>Data protection.</strong> Personal information about '+esc(s.people)+' — names, addresses, health, finances, photos, records — must be kept secure, shared only with people who need it for their job, and never taken home, photographed or posted. Lock screens, use strong unique passwords with two-step verification where offered, and report a lost device or wrongly sent email immediately so it can be contained.</p>'
    + '<div class="scenario"><p><strong>College routes to confirm with your tutor:</strong> safeguarding contact and how to report a concern; student support / wellbeing service; absence reporting; IT help for account or password problems. Write the names or locations in your reflection — this programme deliberately does not guess local details.</p></div>'
    + stretchBox("m6")
    + reflectBox("m6","Do a quick audit of your own online presence in your head: what would an employer find, and is there anything you should tidy up this week?")
    + modNav(5),
    wire:function(){ wireClassify("m6classify",items,"m6"); }};
};
/* ---- Module 7: Interviewing ---- */
RENDER.m7 = function(){
  var s=sector();
  var star=[
   {text:"“I’m a great team player and I work hard. Everyone says so.”",best:false,why:"Claims without evidence. Interviewers hear this from everyone — it proves nothing."},
   {text:"“In my part-time job (Situation) we were short-staffed on a busy Saturday (Task). I reorganised the rota board and covered two stations (Action), so customers were served on time and my manager asked me to train the next starter (Result).”",best:true,why:"STAR in action: Situation, Task, Action, Result. A short real story beats any adjective."},
   {text:"“I haven’t really done anything like that yet, so I can’t answer.”",best:false,why:"Examples can come from college, volunteering, sport, caring or home — not only paid work. Prepare two or three in advance."}
  ];
  var follow=[
   {text:"Wait silently and hope. Chasing looks desperate.",best:false,why:"A polite follow-up is professional, not desperate — it shows enthusiasm and organisation."},
   {text:"Send a short thank-you email the same day, mention something specific from the conversation, and confirm your interest.",best:true,why:"Exactly right. Brief, specific, same day. Then, if you hear nothing by the date they gave, one polite chase is fine."},
   {text:"Message the interviewer on social media to ask if you got it.",best:false,why:"Keep it to professional channels — email or phone through the organisation, never personal social media."}
  ];
  moduleRequirements.m7=[{id:"m7star",count:1},{id:"m7follow",count:1}];
  return {html:
    header(6,"Interviews are professionalism under a spotlight: everything in this programme — reliability, communication, presentation, attitude — judged in about thirty minutes. Whether it is for a placement, an apprenticeship, a part-time job or your first role in "+esc(s.label)+", the formula is the same.")
    + '<div class="key-grid">'
    + '<div class="key-card"><b>1 · Prepare</b><p>Research the organisation, re-read the job description, plan your journey, arrive 10 minutes early. Prepare two or three STAR examples.</p></div>'
    + '<div class="key-card"><b>2 · First impressions</b><p>Dress one step smarter than the everyday standard, greet with eye contact and a smile, phone off and away.</p></div>'
    + '<div class="key-card"><b>3 · Answer with examples</b><p>Use STAR — Situation, Task, Action, Result. Short real stories from college, work, volunteering or home.</p></div>'
    + '<div class="key-card"><b>4 · Ask questions</b><p>Prepare two: training and development, what a good first month looks like, the team you would join.</p></div>'
    + '<div class="key-card"><b>5 · Follow up</b><p>Thank them the same day by email, mention something specific, and confirm your interest.</p></div>'
    + '<div class="key-card"><b>Weakness question?</b><p>Be honest, pick something real but not critical, and show what you are doing to improve it.</p></div>'
    + '</div>'
    + sectorBox('<p>For '+esc(s.label)+', expect questions about working with '+esc(s.people)+' and about your core trust standard: <strong>'+esc(s.trust)+'</strong> Prepare one STAR example that proves you already live it — for instance from '+esc(s.task)+' or a college practical.</p>')
    + figure("assets/images/interview.webp",
        "Illustration of a confident candidate answering interview questions while two interviewers listen and take notes",
        "<b>Professional from hello to follow-up.</b> Prepared examples, eye contact and a same-day thank-you email are what interviewers remember.")
    + flowDiagram("STAR: structure every interview answer","A short real story, in this order:",
      [["S — Situation","Where were you, and what was happening?"],
       ["T — Task","What was your responsibility?"],
       ["A — Action","What did you actually do?"],
       ["R — Result","What improved, and what did you learn?"]],
      "Text version: Situation, Task, Action, Result.")
    + audioCard("Listen","Hear a STAR answer spoken aloud",
        "Press play to hear the pace and structure of a strong answer — under a minute, no waffle. Then judge the written answers below. Transcript included.",
        "assets/audio/star-answer.mp3","Audio: a spoken STAR interview answer about teamwork",
        "<p><strong>Interviewer:</strong> Tell me about a time you worked well in a team.</p><p><strong>Candidate:</strong> In my Saturday job, we were short-staffed on a busy morning. My task was to keep customers served on time. I reorganised the rota board and covered two stations. As a result, customers were served on time, and my manager asked me to train the next starter. Situation, task, action, result.</p>")
    + scenarioActivity("m7star","“Tell me about a time you worked well in a team.”",
      "Which answer would impress an interviewer most?",star)
    + scenarioActivity("m7follow","After the interview",
      "The interview went well. They said they would decide by Friday. It is now Tuesday. What do you do?",follow)
    + stretchBox("m7")
    + reflectBox("m7","Draft one STAR example you could use in an interview for "+s.label+": Situation, Task, Action, Result — four short sentences. Then write one question you would ask them.")
    + modNav(6),
    wire:function(){ wireScenario("m7star",star,"m7"); wireScenario("m7follow",follow,"m7"); }};
};
