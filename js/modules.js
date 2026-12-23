"use strict";
/* ================= MODULE CONTENT =================
   Each RENDER.mX returns { intro, screens, task }. Level 3 Year 2 has its own modules (js/year2.js).
   Screen fields: t (title), html, wire, gate, act (activity id), role (teach, pic, sector, act, find), and clips
   when a screen has its own recordings. December 2026: one-line screens merged, tips shown together on one screen,
   every 'Your call' rewritten so the best answer isn't always in the same place or the longest, and practical
   Do it now tasks with answer checks in Modules 2, 3 and 7. js/engine.js arranges each module in its own order. */
var RENDER = {};
/* Recordings for activities: Your call (base name for the -a-why, -b-why… feedback) and Try it statements. */
var SCN_CLIPS = {}, TRYIT_CLIPS = {};
/* The module being built, so screens can name their recordings. */
var RENDER_MOD = "m1";

function slug(t){ return String(t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }
function cap(x){ x=String(x||""); return x.charAt(0).toUpperCase()+x.slice(1); }
/* A list of tips on one screen (it used to be one screen per tip). */
function points(t, intro, list){
  return {t:t, role:"teach", clips:[RENDER_MOD+"-"+slug(t)+"-v2"], html:(intro?"<p class='point-text'>"+intro+"</p>":"")+"<div class='card-list'>"+list.map(function(p){
    return "<div class='card-item'><b>"+p[0]+"</b><p>"+p[1]+"</p></div>"; }).join("")+"</div>"};
}
function one(t, html, extra){ var s={t:t, html:html, role:"teach"}; if(extra) Object.keys(extra).forEach(function(k){ s[k]=extra[k]; }); return s; }
/* A changed screen gets new recordings (-v2), so the old audio never plays over new words. */
function two(t, html, extra){ var s=one(t, html, extra); if(!s.clips) s.clips=[RENDER_MOD+"-"+slug(t)+"-v2"]; return s; }
function para(){ return Array.prototype.map.call(arguments,function(x){ return "<p class='point-text'>"+x+"</p>"; }).join(""); }
function classifyScreen(t, id, intro, items, moduleId){
  return {t:t, act:id, role:"act", items:items, html:classifyActivity(id,intro,items),
    wire:function(){ wireClassify(id,items,moduleId); },
    gate:function(){ return Object.keys(state.picks[id]||{}).length>=items.length; }};
}
function scenarioScreen(t, id, situation, options, moduleId){
  return {t:t, act:id, role:"act", options:options, situation:situation, html:scenarioActivity(id,situation,options),
    wire:function(){ wireScenario(id,options,moduleId); },
    gate:function(){ return typeof state.picks[id]==="number"; }};
}
function newCall(t, id, situation, options, moduleId){
  SCN_CLIPS[id]=moduleId+"-"+slug(t)+"-v2";
  var s=scenarioScreen(t,id,situation,options,moduleId); s.clips=[SCN_CLIPS[id]]; return s;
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
   screens:[
     one("What employers say",
      "<div class='big-stat'><span>41%</span><p>of employers say the main problem when hiring young people is a lack of soft skills and work readiness.</p></div>"
      +"<p class='source'>Source: <a href='https://www.gov.uk/government/publications/employer-views-on-hiring-young-people-survey-report/employer-views-on-hiring-young-people-survey-report' target='_blank' rel='noopener noreferrer'>Employer views on hiring young people</a>, DWP, 2026</p>"),
     two("Why attitude matters", para("Employers can teach you how to do the job. Attitude is much harder to teach, so they look for it from the start.","They judge it on five habits: being reliable, respectful, presentable, responsible and positive.")),
     one("The five habits in action", figure("assets/images/five-habits.webp",
        "Five learners showing the five habits: arriving early, holding a door for an older man, standing smartly in uniform, coning off a spill, and volunteering in class",
        "Look for each habit in the picture: reliable, respectful, presentable, responsible and positive."),{role:"pic"}),
     points("The five habits","What each one looks like at work:",[
      ["Reliable","You turn up on time and ready to work, and you do what you said you'd do."],
      ["Respectful","You're polite to everyone you deal with, whatever their job."],
      ["Presentable","Your clothes, language and workspace show you take the job seriously."],
      ["Responsible","You own your mistakes and follow safety rules. You also keep private information private."],
      ["Positive","You get stuck in and you take feedback well."]]),
     one("What matters most in "+s.label, sectorBox("<p>"+esc(s.trust)+"</p>",true),{role:"sector"}),
     classifyScreen("Try it: do it or don't?","m1classify","Should you do this? Tap your answer.",items,"m1")],
   task:null
  };
};

/* ---- Module 2 ---- */
RENDER.m2 = function(){
  var s=sector();
  var sc1=[
   {text:"Phone your supervisor now, say the bus is cancelled and give 9:25 as your new time.",best:true,why:"If you tell people early, a delay is something they can plan around."},
   {text:"Text a colleague who's on the same shift to pass the message on, then get there as fast as you can.",best:false,why:"Messages get lost, and your supervisor needs to hear it from you."},
   {text:"Catch the next bus and explain to your supervisor what happened when you arrive.",best:false,why:"For 25 minutes nobody knows where you are, and someone may be left without cover."}
  ];
  var sc2=[
   {text:"Message your tutor at lunchtime, once you know whether you're feeling any better.",best:false,why:"By lunchtime you've already missed the morning, and nobody knew."},
   {text:"Post in the class group chat so your tutor and all your classmates know you're off today.",best:false,why:"The group chat isn't the official route, so the right person may never see it."},
   {text:"Use the absence procedure before you're due in, and say when you expect to be back.",best:true,why:"That's exactly what the procedure is for."}
  ];
  moduleRequirements.m2=[{id:"m2sc1",count:1},{id:"m2sc2",count:1},{id:"m2doit",count:1}];
  return {
   intro:"The thing employers complain about most is people who don't turn up, or turn up late, without letting anyone know.",
   screens:[
     points("Four habits that get you in on time","",[
      ["Be early","Aim to arrive 10 minutes before you start. If you plan to arrive exactly on time, one late bus makes you late."],
      ["Plan the journey","Know your route, a backup route and what time you need to leave. Try the journey before your first day."],
      ["Get ready the night before","Put your uniform, kit, ID and work by the door so you're not hunting for them in the morning."],
      ["Tell people early","If something goes wrong, phone ahead. People respect it when you're honest early."]]),
     one("Ready the night before", figure("assets/images/night-before.webp",
        "A learner laying out her uniform, shoes, ID badge, bag, lunch, bus pass, keys and charged phone the night before",
        "Everything is ready to grab, so the morning goes to plan even if something else goes wrong."),{role:"pic"}),
     one("Why it matters in "+s.label, sectorBox("<p>If you're late or off, "+esc(s.reliability)+".</p>",true),{role:"sector"}),
     two("When things go wrong", para("Buses get cancelled and people get ill. It happens to everyone. What matters is that you let people know early, and make up the time afterwards.")
       +figure("assets/images/reliability.webp","A learner at a bus stop in the early morning, on the phone while a bus pulls in","If you phone ahead, people can plan around you."),{role:"pic"}),
     newCall("Your call: the bus is cancelled","m2sc1",
        "You're due in at 9am for "+esc(s.task)+". Your bus has been cancelled and the next one gets you there at 9:25. What do you do?",sc1,"m2"),
     newCall("Your call: you're ill","m2sc2",
        "You wake up ill on a college day and you can't go in. What do you do?",sc2,"m2"),
     one("Find out this week", "<div class='tip'><b>Ask your tutor:</b><ul><li>How do I report an absence: by phone or on an app?</li><li>What time do I need to report it by?</li><li>Who do I tell if I'm on placement?</li></ul></div>",{role:"find"})],
   task:doItScreen("Do it now: your getting-in plan","m2doit",
     "Make your own plan for getting in on time. Use your real journey.",
     [F("leave","What time I leave home",3,false,isEntry()?"I leave at 7:45":"7:45","time"),
      F("backup","If my bus or lift lets me down, I will…",15,true,isEntry()?"If my bus doesn't come, I will…":"Catch the 7:55 from…","noted"),
      F("who","Who I'll phone if I'm going to be late or ill",4,false,isEntry()?"My tutor, Ms…":"My tutor, Ms Begum","person")],
     ["My leaving time gets me there 10 minutes early","I have the number I need saved in my phone"],
     {clips:["m2-do-it-now-your-getting-in-plan"]})
  };
};

/* ---- Module 3 ---- */
RENDER.m3 = function(){
  var s=sector();
  var listen=[
   {text:"Explain politely that the delay was caused by another team, so they know it wasn't your fault at all.",best:false,why:"It's true, but it sounds like an excuse. Listen and acknowledge how they feel first."},
   {text:"Let them finish, say sorry they've been kept waiting, and tell them what you'll do next.",best:true,why:"That's the four steps: listen, acknowledge, act and follow through."},
   {text:"Tell them you'll fetch your supervisor, because complaints should go to someone senior.",best:false,why:"You may need help later, but passing them on straight away can feel like being brushed off."}
  ];
  var email=[
   {text:"'Dear Mrs Patel, I'm unwell today and will miss the 9am session. I'll catch up on the work by Friday. Kind regards, Alex Morgan, Group B'",best:true,why:"It has a greeting, says what's happened and what Alex will do, and gives a full name and group."},
   {text:"'Hi Mrs Patel, not feeling great so I won't make it in today. I'll try to catch up at some point this week. Thanks, Alex'",best:false,why:"It's polite, but there's no clear plan or date, and no surname or group."},
   {text:"'Dear Mrs Patel, I'm sorry but I won't be in today. Please could you send me all of today's work? Alex Morgan'",best:false,why:"It doesn't say why, which session, or when Alex will catch up."}
  ];
  moduleRequirements.m3=[{id:"m3listen",count:1},{id:"m3email",count:1},{id:"m3doit",count:1}];
  return {
   intro:"How you speak to people and how you write tells employers whether they can trust you. This module starts with talking and finishes with email.",
   screens:[
     points("Talking to people","Four tips that work everywhere:",[
      ["Say hello properly","'Good morning, I'm Alex from the college.' Look at them, smile and give your name."],
      ["Listen to the end","Let people finish. Then check you've got it: 'So you need it by Thursday. Is that right?'"],
      ["Watch your language","Don't swear or gossip at work. If you wouldn't say it in an interview, don't say it on placement."],
      ["Ask if you're not sure","'Could you show me that once more?' is better than guessing."]]),
     one("When someone is upset", "<p class='point-text'>Four steps work in most situations:</p><ol class='big-list'><li>Listen</li><li>Acknowledge how they feel</li><li>Do something about it</li><li>Follow through</li></ol>"),
     one("Stay calm", figure("assets/images/upset-customer.webp",
        "A learner at a reception desk staying calm and attentive while a frustrated older man checks his watch",
        "Notice her body language: steady eye contact, a calm face and a notepad ready. She stays calm so the situation calms down."),{role:"pic"}),
     one("Listen to an example", audioCard("Listen","An unhappy customer","About 25 seconds. You can read the transcript instead.",
        "assets/audio/difficult-conversation.mp3","Audio: an unhappy customer and a learner who handles it well",
        "<p><strong>Customer:</strong> I have been waiting twenty minutes, and nobody has told me what is happening. This is not good enough.</p><p><strong>Learner:</strong> I am sorry you have been kept waiting, and I understand your frustration. Let me check exactly what is happening now. I will come back to you in five minutes with an update, even if the answer has not changed.</p><p><strong>Customer:</strong> Thank you. I just need to know where I stand.</p>")),
     newCall("Your call: someone is upset","m3listen",
        "Someone is raising their voice about a delay that wasn't your fault. What do you do?",listen,"m3"),
     two("Writing an email",flowDiagram("A good email has five parts","",
       [["Subject","Short and clear."],["Greeting","'Dear Mrs Patel,'"],["Message","What's happened."],["Next step","What you'll do, and by when."],["Sign-off","Your full name and group."]])
       +"<p>Read it through before you send it, and reply within a working day, even if it's only 'Thanks, I'll get back to you by Friday.'</p>"),
     newCall("Your call: which email?","m3email","You're off sick. Which email would you send your tutor?",email,"m3"),
     two("Keep it professional", para("Be friendly with "+esc(s.served)+", but keep in touch through work email and work phones. Don't give out your personal number or your social media.")
       +sectorBox("<p>Stick to the facts in notes and handovers. Write them as if the person they're about might read them one day.</p>"),{role:"sector"})],
   task:doItScreen("Do it now: email your tutor","m3doit",
     "Write a short email to your tutor introducing yourself. Say who you are, what course you're on, one goal for this term and one question you'd like answered. Use the five parts.",
     [F("subject","Subject line",8,false,"Introduction: Alex Morgan, Group B","subject"),
      F("email","Your email",80,true,isEntry()?"Dear …, I am … from the … course. My goal this term is … My question is …? Kind regards, …":"Dear Ms Begum, I'm…","email")],
     ["I said which course I'm on","I wrote one goal and one question","I signed off with my full name"],
     {clips:["m3-do-it-now-email-your-tutor"]})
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
   screens:[
     two("What to wear in "+s.label, sectorBox("<p>"+esc(cap(s.presentation))+".</p>",true)+"<p>Not sure about something? Ask your tutor before your first practical day.</p>",{role:"sector"}),
     one("Check yourself", figure("assets/images/mirror-check.webp",
        "A learner in chef's whites checking his uniform, badge and hair in a mirror and putting his phone away before leaving home",
        "A quick mirror check before you leave home saves you being sent away when you arrive."),{role:"pic"}),
     two("Before you walk in", "<ul class='check-visual'><li>Uniform clean and complete</li><li>Safety kit worn properly</li><li>Hair, nails and hygiene</li><li>ID badge on show</li><li>Phone away</li></ul>"),
     points("More than clothes","How you act counts as much as what you wear:",[
      ["Body language","Look at people, stand or sit up straight and keep your phone away. Look interested in what's going on."],
      ["Behaviour","Don't swear or mess about. On placement, the person watching might be your future employer."],
      ["Look after the place","Treat tools and equipment as if you'd paid for them, and own up if you break something."]]),
     two("Professional, and still you", para("Being professional has nothing to do with expensive clothes, your accent or your hairstyle. If a dress rule clashes with your religion, culture or health, talk to your tutor. The college and employers can often find a way round it.")
       +figure("assets/images/be-yourself.webp",
        "Six learners in their course uniforms, including a chef wearing a hijab, a Sikh learner in a turban and hi-vis, a baker with braids under a hairnet, a learner with a hearing aid and a mature learner in scrubs",
        "Every one of these learners meets their dress code. Professional looks different on different people."),{role:"pic"}),
     two("Treat everyone fairly", para("'Banter' that makes fun of someone's accent, religion, disability or name is harassment. It's against the law as well as against college and workplace rules.")
       +flowDiagram("If you see it happen","",[["Don't join in","Say something calmly if it's safe to."],["Check on them","Ask the person if they're OK."],["Report it","Tell your tutor or supervisor."]])),
     one("Be the one who helps", figure("assets/images/bystander.webp",
        "Two students walk off laughing while a learner checks on a student sitting alone and another learner tells a tutor what happened",
        "One learner checks on the person and another reports it. Both of them are doing the right thing."),{role:"pic"}),
     classifyScreen("Try it: dressed and ready?","m4classify","Should you do this? Tap your answer.",items,"m4")],
   task:null
  };
};

/* ---- Module 5 ---- */
RENDER.m5 = function(){
  var s=sector();
  var fb=[
   {text:"Say you'd rather talk about it in private, then explain why the shift went badly.",best:false,why:"Asking to talk privately is fine, but leading with reasons sounds defensive. Find out what they mean first."},
   {text:"Listen, ask which part they mean, thank them and agree what you'll do differently.",best:true,why:"That's how you get better quickly, and it shows you can take feedback."},
   {text:"Apologise straight away and promise it won't happen again, so the conversation doesn't drag on.",best:false,why:"Saying sorry without knowing what to change means it probably will happen again."}
  ];
  var team=[
   {text:"Finish your own part to a high standard first, then help if there's time left over.",best:false,why:"Your part matters, but the team's task can still fail. Check the whole task now."},
   {text:"Tell your tutor the teammate is struggling, so they can sort it out with them.",best:false,why:"Your tutor may need to know later, but offering help yourself first is quicker and kinder."},
   {text:"Offer to help now, and check with the group that the whole task will be done on time.",best:true,why:"People notice who helps, and they remember it."}
  ];
  moduleRequirements.m5=[{id:"m5fb",count:1},{id:"m5team",count:1}];
  return {
   intro:"You'll be part of a team from your first day. How you treat the people you work with, and how you take feedback, soon gets you a reputation.",
   screens:[
     points("Being part of a team","Four habits good team members share:",[
      ["Be easy to work with","Turn up, be polite and say yes to reasonable requests."],
      ["Share the credit","Say 'we did it' when it was a team effort."],
      ["Disagree politely","Talk about the work, keep it calm and stay respectful to the person."],
      ["Suggest a fix","When something goes wrong, say what the problem is and what you think would help."]]),
     two("What to do with feedback", figure("assets/images/feedback-teamwork.webp",
        "A supervisor giving feedback while a learner takes notes and teammates listen",
        "People who act on feedback get better faster.")
       +flowDiagram("Four steps","",[["Listen","Don't argue yet."],["Ask","One question to check."],["Thank them","They're taking time to help you."],["Act on it","Show the change next time."]]),{role:"pic"}),
     newCall("Your call: feedback in front of others","m5fb",
        "At the end of a busy shift, your supervisor tells you, in front of two colleagues, that your work today wasn't up to standard. What do you do?",fb,"m5"),
     newCall("Your call: a teammate is struggling","m5team",
        "You're ahead on a team task. A teammate is behind and starting to panic. What do you do?",team,"m5"),
     one("Asking for help", figure("assets/images/wellbeing.webp",
        "A learner talking to a tutor over a cup of tea in a quiet student support room",
        "Talking to someone early is a professional thing to do, not a sign of weakness."),{role:"pic"}),
     points("Know where the lines are","Being professional also means knowing your boundaries, and knowing when to ask for help.",[
      ["Boundaries","Keep things professional with "+esc(s.served)+". Don't connect with them on personal social media or accept gifts, and never agree to keep a secret for them. If you're not sure, ask your supervisor."],
      ["Bullying","Repeated put-downs, or being left out on purpose, is bullying, whatever people call it. Write down what happened and tell your tutor."],
      ["Wellbeing","If you're stressed or struggling, tell your tutor early. Help works best before things get bad."],
      ["Your rights","You have the right to be treated fairly and to work safely. You can raise a concern without getting into trouble for it."]])],
   task:null
  };
};

/* ---- Module 6 ---- */
RENDER.m6 = function(){
  var s=sector();
  var items=[
   {text:"Taking a selfie at placement with customers in the background.",pro:false,why:"It breaks confidentiality and could end your placement."},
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
        "People can find posts and photos long after you've shared them."),{role:"pic"}),
    two("Who's looking?", para("Employers and placements look at social media before they take people on. People have lost jobs over posts that mocked or abused someone.","Never post about "+esc(s.served)+". That includes funny stories, even without a photo.")),
    one("Stop before you post",flowDiagram("Four quick checks","",[["Stop","Don't post when you're angry or to get a laugh at someone's expense."],["Think","Who could see this?"],["Own","Is it yours to share?"],["Post","Only if it passes all three."]])),
    two("Integrity", para("Integrity means being honest even when it costs you something, like owning up to a mistake or recording a result you'd rather not.")
      +sectorBox("<p>Private information stays private: names, addresses, health details and photos stay at work. Never take them home or post them.</p>"),{role:"sector"}),
    two("Your login and AI", "<div class='card-list'>"
      +"<div class='card-item'><b>Your login is yours</b><p>Never share it, even 'just once'. You're responsible for anything done with it. Lock your screen when you walk away, and turn on two-step verification.</p></div>"
      +"<div class='card-item'><b>Be open about AI</b><p>Many courses let you use AI to help you plan or check, if you say how you used it. Handing in AI-written work as your own is cheating. Check what your course allows.</p></div></div>"),
    classifyScreen("Try it: online and honest?","m6classify","Should you do this? Tap your answer.",items,"m6"),
    one("Spot it, report it", figure("assets/images/hazard.webp",
        "A learner in hi-vis and safety glasses pointing out a trailing cable in an oil spill to his supervisor, with a warning sign already in place",
        "He put a warning sign out, then told his supervisor straight away."),{role:"pic"}),
    points("Staying safe","",[
     ["Safety","Follow your training and report hazards straight away. Don't do a task you haven't been trained for."],
     ["Private information","Keep personal details at work, on work systems only."],
     ["When something goes wrong","If you lose a device or send an email to the wrong person, tell your supervisor at once."]]),
    one("Find out this week","<div class='tip'><b>Ask your tutor:</b><ul><li>Who is the safeguarding contact?</li><li>Where do I go for student support?</li><li>Who can help with IT and passwords?</li></ul></div>",{role:"find"})],
   task:null
  };
};

/* ---- Module 7 ---- */
RENDER.m7 = function(){
  var s=sector(), Y=(typeof SECTOR_Y2!=="undefined" && SECTOR_Y2[state.sector])||{iq:"Tell me about a time you worked well in a team."};
  var star=[
   {text:"'I'm a strong team player. I always get on well with people and I'm happy to help whenever anyone needs it.'",best:false,why:"It's a claim with no evidence. Interviewers want a real example."},
   {text:"'I'd listen to everyone's ideas, share out the work fairly and make sure the team met its deadline.'",best:false,why:"It says what you would do, not what you did. They asked for a time you actually did it."},
   {text:"'In a group project, two people dropped out. I shared out their tasks and kept us to a plan, and we handed it in on time.'",best:true,why:"It's a real story with a situation, a task, an action and a result."}
  ];
  var follow=[
   {text:"Phone them first thing the next morning to thank them for their time and ask how you did.",best:false,why:"Asking how you did straight away can feel like pressure. Thank them first, in writing."},
   {text:"Send a short thank-you email the same day, saying you're still keen on the role.",best:true,why:"Keep it short and send it the same day."},
   {text:"Wait until the date they gave, then email to ask for feedback.",best:false,why:"Following up after their date is fine, but a thank-you on the day is the professional first step."}
  ];
  moduleRequirements.m7=[{id:"m7star",count:1},{id:"m7follow",count:1},{id:"m7doit",count:1}];
  return {
   intro:"An interview tests everything in this course in about half an hour. The same five steps work for a placement, an apprenticeship or a job in "+esc(s.label)+".",
   screens:[
    two("Five steps for interview day", figure("assets/images/interview.webp","A candidate answering questions while two interviewers listen and take notes","Interviewers remember how you come across from the moment you arrive.")
      +"<div class='card-list'>"+[
       ["Prepare","Find out about the organisation, read the job advert again and plan your journey."],
       ["First impressions","Arrive 10 minutes early, dressed a bit smarter than usual. Smile, and switch your phone off."],
       ["Use examples","Answer with short, true stories. STAR helps you do this."],
       ["Ask questions","Have two ready, like 'What training would I get?'"],
       ["Follow up","Send a short thank-you email the same day."]].map(function(p){ return "<div class='card-item'><b>"+p[0]+"</b><p>"+p[1]+"</p></div>"; }).join("")+"</div>",{role:"pic"}),
    one("First impressions count", figure("assets/images/first-impressions.webp",
        "A candidate arriving early at an office reception, smiling at the receptionist and putting his phone away",
        "Early, smartly dressed, phone off, and polite to the receptionist. The interview starts when you walk in."),{role:"pic"}),
    one("STAR answers",flowDiagram("For 'Tell me about a time when...' questions","",[["Situation","What was happening?"],["Task","What did you need to do?"],["Action","What did you do?"],["Result","What happened in the end?"]])),
    one("Hear a STAR answer", audioCard("Listen","A good answer","Under 30 seconds. Notice how short it is.",
        "assets/audio/star-answer.mp3","Audio: a spoken STAR interview answer",
        "<p><strong>Interviewer:</strong> Tell me about a time you worked well in a team.</p><p><strong>Candidate:</strong> In my Saturday job, we were short-staffed on a busy morning. My task was to keep customers served on time. I reorganised the rota board and covered two stations. As a result, customers were served on time, and my manager asked me to train the next starter. Situation, task, action, result.</p>")),
    newCall("Your call: answer the question","m7star","'Tell me about a time you worked well in a team.' Which answer is best?",star,"m7"),
    newCall("Your call: after the interview","m7follow","The interview went well. What do you do next?",follow,"m7"),
    two("Interviews in "+s.label, "<p>Expect a question like this:</p>"+sectorBox("<p>'"+esc(Y.iq)+"'</p>",true)+"<p>Have one STAR example ready for it.</p>",{role:"sector"})],
   task:doItScreen("Do it now: your STAR example","m7doit",
     "Write one STAR example you could use at an interview. It can come from college, a job, sport, volunteering or home.",
     [F("s","Situation",15,true,isEntry()?"The situation was…":"At my Saturday job…","star"),
      F("t","Task",15,true,isEntry()?"My task was…":"I needed to…","star"),
      F("a","Action",15,true,isEntry()?"I…":"I…","star"),
      F("r","Result",15,true,isEntry()?"The result was…":"As a result…","result")],
     ["It's a real example","It says what I did, not just what the team did"],
     {clips:["m7-do-it-now-your-star-example"]})
  };
};
