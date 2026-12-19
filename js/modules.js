"use strict";
/* ================= MODULE CONTENT =================
   One idea per screen. Each RENDER.mX returns { intro, screens }.
   Screen fields: t (title), html, wire (optional), gate (optional: Next stays hidden until it returns true),
   act (optional: activity id, used to send learners back to it).
   The player adds to every module: the introduction, key words (Entry level to Level 2),
   two quick-check screens, 'Make it yours', an optional stretch task (Level 3 and above) and 'Module complete'.
   Text convention: JS strings in double quotes, HTML attributes in single quotes, speech in single quotes. */
var RENDER = {};

function points(kicker, list){
  return list.map(function(p,i){
    return {t:p[0], html:"<div class='point'><span class='point-k'>"+esc(kicker)+" "+(i+1)+" of "+list.length+"</span>"
      +"<p class='point-text'>"+p[1]+"</p></div>"};
  });
}
function one(t, html, extra){ var s={t:t, html:html}; if(extra) Object.keys(extra).forEach(function(k){ s[k]=extra[k]; }); return s; }
function para(){ return Array.prototype.map.call(arguments,function(x){ return "<p class='point-text'>"+x+"</p>"; }).join(""); }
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
   {text:"Arriving ten minutes early with your kit ready.",pro:true,why:"Employers call this being ready to work."},
   {text:"Checking your phone while a customer is talking to you.",pro:false,why:"It tells them they don't matter. Put your phone away when you're with people."},
   {text:"Owning up to a mistake straight away and asking how to put it right.",pro:true,why:"People trust you more when you're honest. Hidden mistakes usually get bigger."},
   {text:"Doing the bare minimum and watching the clock.",pro:false,why:"Employers notice effort, and they remember it when they write references."},
   {text:"Greeting people politely and using their name.",pro:true,why:"Small courtesies are how trust starts."},
   {text:"Complaining about your placement on social media.",pro:false,why:"Screenshots get passed around, and employers do check."},
   {text:"Asking a question when you don't understand.",pro:true,why:"Guessing can be unsafe. Asking is what people expect you to do."},
   {text:"Leaving a shared workspace untidy.",pro:false,why:"Someone else has to clear up after you."}
  ];
  moduleRequirements.m1=[{id:"m1classify",count:items.length}];
  return {
   intro:"Employers don't usually start with your grades. They want to know if you're professional, and that comes down to everyday habits you can start practising now.",
   screens:[].concat(
    [one("Before you start: rate yourself",
      "<p>Be honest. Nobody else sees this, and you'll do it again at the end to see what's changed.</p><div id='selfStartBox'></div>",
      {act:"selfStart", wire:function(){ wireSelfRating("selfStartBox","selfStart",refreshGate); }, gate:function(){ return selfComplete(state.selfStart); }}),
     one("What employers say",
      "<div class='big-stat'><span>41%</span><p>of employers say the main problem when hiring young people is a lack of soft skills and work readiness.</p></div>"
      +"<p class='source'>Source: <a href='https://www.gov.uk/government/publications/employer-views-on-hiring-young-people-survey-report/employer-views-on-hiring-young-people-survey-report' target='_blank' rel='noopener noreferrer'>Employer views on hiring young people</a>, DWP, 2026</p>"),
     one("Why attitude matters",
      para("Employers can teach you how to do the job.","Attitude is much harder to teach, so they look for it from the start.")),
     one("The five habits",
      para("Employers judge professionalism on five habits: being reliable, respectful, presentable, responsible and positive.")),
     one("The five habits in action", figure("assets/images/five-habits.webp",
        "Five learners showing the five habits: arriving early, holding a door for an older man, standing smartly in uniform, coning off a spill, and volunteering in class",
        "Look for each habit in the picture: reliable, respectful, presentable, responsible and positive."))],
    points("Habit",[
     ["Reliable","You turn up on time and ready to work, and you do what you said you'd do."],
     ["Respectful","You're polite to everyone you deal with, whatever their job."],
     ["Presentable","Your clothes, language and workspace show you take the job seriously."],
     ["Responsible","You own your mistakes and follow safety rules. You also keep private information private."],
     ["Positive","You get stuck in and you take feedback well."]]),
    [one("What matters most in "+s.label, sectorBox("<p>"+esc(s.trust)+"</p>",true)),
     classifyScreen("Try it: professional or not?","m1classify","Would an employer be happy with this? Tap your answer.",items,"m1")])
  };
};

/* ---- Module 2 ---- */
RENDER.m2 = function(){
  var s=sector();
  var sc1=[
   {text:"Say nothing and get there when you get there.",best:false,why:"Nobody knows what's happening, and it looks like you don't care."},
   {text:"Phone now, explain briefly, give your new arrival time and say sorry.",best:true,why:"If you tell people early, a delay is something they can plan around."},
   {text:"Ask a friend to pass on a message.",best:false,why:"Messages get lost. Tell your supervisor yourself."}
  ];
  var sc2=[
   {text:"Go back to sleep and explain next time you're in.",best:false,why:"People worry, and someone has to cover for you without warning."},
   {text:"Follow the absence procedure: report it before you're due in, with a reason and when you expect to be back.",best:true,why:"That's exactly what the procedure is for."},
   {text:"Post in the group chat.",best:false,why:"The group chat isn't the official route, so your tutor may never see it."}
  ];
  moduleRequirements.m2=[{id:"m2sc1",count:1},{id:"m2sc2",count:1}];
  return {
   intro:"The thing employers complain about most is people who don't turn up, or turn up late, without letting anyone know.",
   screens:[].concat(
    points("Habit",[
     ["Be early","Aim to arrive 10 minutes before you start. If you plan to arrive exactly on time, one late bus makes you late."],
     ["Plan the journey","Know your route, a backup route and what time you need to leave. Try the journey before your first day."],
     ["Get ready the night before","Put your uniform, kit, ID and work by the door so you're not hunting for them at 8am."],
     ["Tell people early","If something goes wrong, phone ahead. People respect it when you're honest early."]]),
    [one("Ready the night before", figure("assets/images/night-before.webp",
        "A learner laying out her uniform, shoes, ID badge, bag, lunch, bus pass, keys and charged phone the night before",
        "Everything is ready to grab, so the morning goes to plan even if something else goes wrong.")),
     one("Why it matters in "+s.label, sectorBox("<p>If you're late or off, "+esc(s.reliability)+".</p>",true)),
     one("Things go wrong", para("Buses get cancelled and people get ill. It happens to everyone.","Let people know as early as you can, and make up the time afterwards.")),
     one("When it happens to you", figure("assets/images/reliability.webp",
        "A learner at a bus stop in the early morning, on the phone while a bus pulls in",
        "If you phone ahead, people can plan around you.")),
     scenarioScreen("Your call: the bus is cancelled","m2sc1",
        "You're due in at 9am for "+esc(s.task)+". Your bus has been cancelled and the next one gets you there at 9:25. What do you do?",sc1,"m2"),
     scenarioScreen("Your call: you're ill","m2sc2",
        "You wake up ill on a college day and you can't go in. What do you do?",sc2,"m2"),
     one("Find out this week", "<div class='tip'><b>Ask your tutor:</b><ul><li>How do I report an absence: by phone or on an app?</li><li>What time do I need to report it by?</li><li>Who do I tell if I'm on placement?</li></ul></div>")])
  };
};

/* ---- Module 3 ---- */
RENDER.m3 = function(){
  var s=sector();
  var listen=[
   {text:"Interrupt and explain your side.",best:false,why:"Interrupting makes people angrier. Let them finish first."},
   {text:"Listen, stay calm, say sorry they've been kept waiting and tell them what you'll do.",best:true,why:"That's the four steps: listen, acknowledge, act and follow through."},
   {text:"Keep out of their way until it blows over.",best:false,why:"Avoiding a problem usually makes it bigger."}
  ];
  var email=[
   {text:"'hi cant come in today soz will catch up l8r'",best:false,why:"There's no greeting and no name, and it's written in text speak."},
   {text:"'Dear Mrs Patel, I'm unwell today and will miss the 9am session. I'll catch up on the work by Friday. Kind regards, Alex Morgan, Level 2 Group B'",best:true,why:"It has a greeting, says what's happened and what Alex will do, and gives a full name and group."},
   {text:"'Won't be in. Family stuff. Back soon.'",best:false,why:"It's too vague. There's no name and no date for coming back."}
  ];
  moduleRequirements.m3=[{id:"m3listen",count:1},{id:"m3email",count:1}];
  return {
   intro:"How you speak to people and how you write tells employers whether they can trust you. This module starts with talking and finishes with email.",
   screens:[].concat(
    points("Tip",[
     ["Say hello properly","'Good morning, I'm Alex from the college.' Look at them, smile and give your name."],
     ["Listen to the end","Let people finish. Then check you've got it: 'So you need it by Thursday. Is that right?'"],
     ["Watch your language","Don't swear or gossip at work. If you wouldn't say it in an interview, don't say it on placement."],
     ["Ask if you're not sure","'Could you show me that once more?' is better than guessing."]]),
    [one("When someone is upset", "<p class='point-text'>Four steps work in most situations:</p><ol class='big-list'><li>Listen</li><li>Acknowledge how they feel</li><li>Do something about it</li><li>Follow through</li></ol>"),
     one("Stay calm", figure("assets/images/upset-customer.webp",
        "A learner at a reception desk staying calm and attentive while a frustrated older man checks his watch",
        "Notice her body language: steady eye contact, a calm face and a notepad ready. She stays calm so the situation calms down.")),
     one("Listen to an example", audioCard("Listen","An unhappy customer","About 25 seconds. You can read the transcript instead.",
        "assets/audio/difficult-conversation.mp3","Audio: an unhappy customer and a learner who handles it well",
        "<p><strong>Customer:</strong> I have been waiting twenty minutes, and nobody has told me what is happening. This is not good enough.</p><p><strong>Learner:</strong> I am sorry you have been kept waiting, and I understand your frustration. Let me check exactly what is happening now. I will come back to you in five minutes with an update, even if the answer has not changed.</p><p><strong>Customer:</strong> Thank you. I just need to know where I stand.</p>")),
     scenarioScreen("Your call: someone is upset","m3listen",
        "Someone is raising their voice about a delay that wasn't your fault. What do you do?",listen,"m3"),
     one("Writing an email",flowDiagram("A good email has five parts","",
       [["Subject","Short and clear."],["Greeting","'Dear Mrs Patel,'"],["Message","What's happened."],["Next step","What you'll do, and by when."],["Sign-off","Your full name and group."]])),
     one("Before you press send", para("Read it through first. Spelling mistakes make you look careless.","Reply within a working day, even if it's only 'Thanks, I'll get back to you by Friday.'")),
     scenarioScreen("Your call: which email?","m3email","You're off sick. Which email would you send your tutor?",email,"m3"),
     one("Use work channels", para("Be friendly with "+esc(s.served)+", but keep in touch through work email and work phones.","Don't give out your personal number or your social media.")),
     one("Write records carefully", sectorBox("<p>Stick to the facts in notes and handovers. Write them as if the person they're about might read them one day.</p>"))])
  };
};

/* ---- Module 4 ---- */
RENDER.m4 = function(){
  var s=sector();
  var items=[
   {text:"Wearing the correct uniform, clean and complete.",pro:true,why:"Dress codes are there for safety, hygiene and trust."},
   {text:"Wearing banned trainers or jewellery 'just for today'.",pro:false,why:"These rules are usually about safety, so follow them exactly."},
   {text:"Wearing an unwashed uniform because 'it's only college'.",pro:false,why:"People notice hygiene."},
   {text:"Standing up to greet a visitor.",pro:true,why:"People read your body language before you speak."},
   {text:"Sighing and rolling your eyes when you're given a task.",pro:false,why:"It spoils the impression, however good your work is."},
   {text:"Keeping your tools and workspace tidy.",pro:true,why:"It's safer and quicker, and the next person can start straight away."}
  ];
  moduleRequirements.m4=[{id:"m4classify",count:items.length}];
  return {
   intro:"People decide what they think of you within seconds, before you've said anything.",
   screens:[].concat(
    [one("What to wear in "+s.label, sectorBox("<p>"+esc(s.presentation)+".</p>",true)+"<p>Not sure about something? Ask your tutor before your first practical day.</p>"),
     one("Check yourself", figure("assets/images/mirror-check.webp",
        "A learner in chef's whites checking his uniform, badge and hair in a mirror and putting his phone away before leaving home",
        "A quick mirror check before you leave home saves you being sent away when you arrive.")),
     one("Before you walk in", "<ul class='check-visual'><li>Uniform clean and complete</li><li>Safety kit worn properly</li><li>Hair, nails and hygiene</li><li>ID badge on show</li><li>Phone away</li></ul>")],
    points("Point",[
     ["Body language","Look at people, stand or sit up straight and keep your phone away. Look interested in what's going on."],
     ["Behaviour","Don't swear or mess about. On placement, the person watching might be your future employer."],
     ["Look after the place","Treat tools and equipment as if you'd paid for them, and own up if you break something."]]),
    [one("Be yourself", para("Being professional has nothing to do with expensive clothes, your accent or your hairstyle.","If a dress rule clashes with your religion, culture or health, talk to your tutor. The college and employers can often find a way round it.")),
     one("Professional, and still you", figure("assets/images/be-yourself.webp",
        "Six learners in their course uniforms, including a chef wearing a hijab, a Sikh learner in a turban and hi-vis, a baker with braids under a hairnet, a learner with a hearing aid and a mature learner in scrubs",
        "Every one of these learners meets their dress code. Professional looks different on different people.")),
     one("Treat everyone fairly", para("'Banter' that makes fun of someone's accent, religion, disability or name is harassment.","It's against the law as well as against college and workplace rules.")),
     one("Be the one who helps", figure("assets/images/bystander.webp",
        "Two students walk off laughing while a learner checks on a student sitting alone and another learner tells a tutor what happened",
        "One learner checks on the person and another reports it. Both of them are doing the right thing.")),
     one("If you see it happen",flowDiagram("What to do","",[["Don't join in","Say something calmly if it's safe to."],["Check on them","Ask the person if they're OK."],["Report it","Tell your tutor or supervisor."]])),
     classifyScreen("Try it: spot the professional","m4classify","Would this impress an employer?",items,"m4")])
  };
};

/* ---- Module 5 ---- */
RENDER.m5 = function(){
  var s=sector();
  var fb=[
   {text:"Argue back and list the reasons it wasn't your fault.",best:false,why:"If you get defensive, you won't learn anything from it."},
   {text:"Listen, ask a question, thank them and agree what you'll change.",best:true,why:"That's how you get better quickly."},
   {text:"Nod, then carry on the same way.",best:false,why:"When the same mistake happens again, they'll stop trusting you."}
  ];
  var team=[
   {text:"Get on your phone. You've done your part.",best:false,why:"Nobody wants a teammate who says 'that's not my job'."},
   {text:"Offer to help and check the whole task is on track.",best:true,why:"People notice who helps, and they remember it."},
   {text:"Take over and tell the tutor they couldn't cope.",best:false,why:"Help them without making them look bad."}
  ];
  moduleRequirements.m5=[{id:"m5fb",count:1},{id:"m5team",count:1}];
  return {
   intro:"You'll be part of a team from your first day. How you treat the people you work with, and how you take feedback, soon gets you a reputation.",
   screens:[].concat(
    points("Tip",[
     ["Be easy to work with","Turn up, be polite and say yes to reasonable requests."],
     ["Share the credit","Say 'we did it' when it was a team effort."],
     ["Disagree politely","Talk about the work, keep it calm and stay respectful to the person."],
     ["Suggest a fix","When something goes wrong, say what the problem is and what you think would help."]]),
    [one("Feedback helps you improve", figure("assets/images/feedback-teamwork.webp",
        "A supervisor giving feedback while a learner takes notes and teammates listen",
        "People who act on feedback get better faster.")),
     one("What to do with feedback",flowDiagram("Four steps","",[["Listen","Don't argue yet."],["Ask","One question to check."],["Thank them","They're taking time to help you."],["Act on it","Show the change next time."]])),
     scenarioScreen("Your call: feedback in front of others","m5fb",
        "While you're "+esc(s.task)+", your supervisor tells you your work isn't good enough, in front of other people. What do you do?",fb,"m5"),
     scenarioScreen("Your call: a teammate is struggling","m5team",
        "You're ahead on a team task. A teammate is behind and starting to panic. What do you do?",team,"m5"),
     one("Know where the lines are", para("Being professional also means knowing your boundaries, and knowing when to ask for help.")),
     one("Asking for help", figure("assets/images/wellbeing.webp",
        "A learner talking to a tutor over a cup of tea in a quiet student support room",
        "Talking to someone early is a professional thing to do, not a sign of weakness."))],
    points("Know this",[
     ["Boundaries","Keep things professional with "+esc(s.served)+". Don't connect with them on personal social media or accept gifts, and never agree to keep a secret for them. If you're not sure, ask your supervisor."],
     ["Bullying","Repeated put-downs, or being left out on purpose, is bullying, whatever people call it. Write down what happened and tell your tutor."],
     ["Wellbeing","If you're stressed or struggling, tell your tutor early. Help works best before things get bad."],
     ["Your rights","You have the right to be treated fairly and to work safely. You can raise a concern without getting into trouble for it."]]))
  };
};

/* ---- Module 6 ---- */
RENDER.m6 = function(){
  var s=sector();
  var items=[
   {text:"A selfie at placement with customers in the background.",pro:false,why:"It breaks confidentiality and could end your placement."},
   {text:"Checking your privacy settings before you post.",pro:true,why:"Employers do look."},
   {text:"Letting a friend use your password 'just once'.",pro:false,why:"You're responsible for anything done with your login."},
   {text:"Using AI to help you plan, then writing it yourself and saying you used it.",pro:true,why:"Many courses allow AI if you're open about it. Check what yours says."},
   {text:"Handing in AI-written work as your own.",pro:false,why:"That's cheating, and it can get you removed from a course."},
   {text:"Reporting a hazard, even when it feels awkward.",pro:true,why:"Speaking up keeps people safe."}
  ];
  moduleRequirements.m6=[{id:"m6classify",count:items.length}];
  return {
   intro:"What you post online can still be found years later. This module covers social media, honesty and keeping people and information safe.",
   screens:[
    one("Your digital footprint", figure("assets/images/digital-footprint.webp",
        "A learner with a phone next to a padlock, with footprints trailing behind them",
        "People can find posts and photos long after you've shared them.")),
    one("Who's looking?", para("Employers and placements look at social media before they take people on.","People have lost jobs over posts that mocked or abused someone.")),
    one("Don't post about the people you serve", para("Never post about "+esc(s.served)+".","That includes funny stories, even without a photo.")),
    one("Stop before you post",flowDiagram("Four quick checks","",[["Stop","Don't post when you're angry or to get a laugh at someone's expense."],["Think","Who could see this?"],["Own","Is it yours to share?"],["Post","Only if it passes all three."]])),
    one("Integrity", para("Integrity means being honest even when it costs you something, like owning up to a mistake or recording a result you'd rather not.")+sectorBox("<p>"+esc(s.trust)+"</p>")),
    classifyScreen("Try it: online and honest?","m6classify","Would an employer be happy with this?",items,"m6"),
    one("Spot it, report it", figure("assets/images/hazard.webp",
        "A learner in hi-vis and safety glasses pointing out a trailing cable in an oil spill to his supervisor, with a warning sign already in place",
        "He put a warning sign out, then told his supervisor straight away."))
   ].concat(points("Staying safe",[
     ["Safety","Follow your training and report hazards straight away. Don't do a task you haven't been trained for."],
     ["Private information","Names, addresses, health details and photos stay at work. Never take them home or post them."],
     ["Your accounts","Lock your screen when you walk away, use a strong password and turn on two-step verification."],
     ["When something goes wrong","If you lose a device or send an email to the wrong person, tell your supervisor at once."]]),
    [one("Find out this week","<div class='tip'><b>Ask your tutor:</b><ul><li>Who is the safeguarding contact?</li><li>Where do I go for student support?</li><li>Who can help with IT and passwords?</li></ul></div>")])
  };
};

/* ---- Module 7 ---- */
RENDER.m7 = function(){
  var s=sector();
  var star=[
   {text:"'I'm a great team player. Everyone says so.'",best:false,why:"It's a claim with no evidence."},
   {text:"'At my Saturday job we were short-staffed. I reorganised the rota and covered two stations, so customers were served on time, and my manager asked me to train the next starter.'",best:true,why:"It's a real story with a situation, a task, an action and a result."},
   {text:"'I haven't done anything like that yet.'",best:false,why:"Your examples can come from college, sport, volunteering or home."}
  ];
  var follow=[
   {text:"Wait and hope. Chasing looks desperate.",best:false,why:"A polite follow-up shows you're keen."},
   {text:"Send a short thank-you email the same day.",best:true,why:"Keep it short and send it the same day."},
   {text:"Message the interviewer on social media.",best:false,why:"Use email or phone. Never personal social media."}
  ];
  moduleRequirements.m7=[{id:"m7star",count:1},{id:"m7follow",count:1}];
  return {
   intro:"An interview tests everything in this course in about half an hour. The same five steps work for a placement, an apprenticeship or a job in "+esc(s.label)+".",
   screens:[].concat(
    [one("Interview day", figure("assets/images/interview.webp","A candidate answering questions while two interviewers listen and take notes","Interviewers remember how you come across from the moment you arrive."))],
    points("Step",[
     ["Prepare","Find out about the organisation, read the job advert again and plan your journey."],
     ["First impressions","Arrive 10 minutes early, dressed a bit smarter than usual. Smile, and switch your phone off."],
     ["Use examples","Answer with short, true stories. STAR helps you do this."],
     ["Ask questions","Have two ready, like 'What training would I get?'"],
     ["Follow up","Send a short thank-you email the same day."]]),
    [one("First impressions count", figure("assets/images/first-impressions.webp",
        "A candidate arriving early at an office reception, smiling at the receptionist and putting his phone away",
        "Early, smartly dressed, phone off, and polite to the receptionist. The interview starts when you walk in.")),
     one("STAR answers",flowDiagram("For 'Tell me about a time when...' questions","",[["Situation","What was happening?"],["Task","What did you need to do?"],["Action","What did you do?"],["Result","What happened in the end?"]])),
     one("Hear a STAR answer", audioCard("Listen","A good answer","Under 30 seconds. Notice how short it is.",
        "assets/audio/star-answer.mp3","Audio: a spoken STAR interview answer",
        "<p><strong>Interviewer:</strong> Tell me about a time you worked well in a team.</p><p><strong>Candidate:</strong> In my Saturday job, we were short-staffed on a busy morning. My task was to keep customers served on time. I reorganised the rota board and covered two stations. As a result, customers were served on time, and my manager asked me to train the next starter. Situation, task, action, result.</p>")),
     scenarioScreen("Your call: answer the question","m7star","'Tell me about a time you worked well in a team.' Which answer is best?",star,"m7"),
     scenarioScreen("Your call: after the interview","m7follow","The interview went well. What do you do next?",follow,"m7"),
     one("Interviews in "+s.label, "<p>Expect a question about this:</p>"+sectorBox("<p>"+esc(s.trust)+"</p>",true)+"<p>Have one STAR example ready that shows you already do it.</p>")])
  };
};
