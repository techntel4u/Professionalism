"use strict";
/* ================= LEVEL 3, YEAR 2 (December 2026) =================
   Second-year Level 3 learners have done placements and most did this course in Year 1, so they get their own
   content: their sector's professional standards, references, deadlines, raising concerns, writing to employers
   and universities, their online profile, leading and giving feedback, confidentiality and safeguarding,
   honest work in final assessments, and applications, interviews and offers.
   Module ids stay m1 to m7 so progress, the certificate and the college records work the same way. */

var MODULE_TITLES_Y2={
  m1:"Professional standards in your sector", m2:"Reliability when it counts", m3:"Writing and speaking up at work",
  m4:"Your professional image, online and in person", m5:"Leading, feedback and conflict",
  m6:"Confidentiality, safeguarding and honest work", m7:"Applications, interviews and offers"};
var MODULE_MINS_Y2={m1:10, m2:10, m3:12, m4:10, m5:11, m6:11, m7:12};
var OUTCOMES_Y2={
  m1:"explain the professional standards in your sector and what a reference will say about you.",
  m2:"plan backwards from a deadline and tell people early when a plan slips.",
  m3:"write to employers and universities, and raise a concern about practice the right way.",
  m4:"build a professional online profile and act as a role model for newer learners.",
  m5:"give useful feedback, lead a group fairly and deal with conflict early.",
  m6:"handle personal information lawfully, respond to a safeguarding concern and keep your assessed work honest.",
  m7:"tailor an application, prepare for different kinds of interview and handle an offer professionally."};

/* What each sector expects of a nearly qualified learner. std: the standards; iq: a likely interview question;
   concern: something a learner might see on placement that they should raise. */
var SECTOR_Y2={
 business:{std:"Every client file is covered by data protection law (UK GDPR), and many finance and legal roles also follow a professional body's code, such as AAT's code of professional ethics for accounting.",
   iq:"Tell me about a time you handled confidential information.", concern:"a colleague leaving client files open on an unlocked screen while they go to lunch"},
 digital:{std:"The Computer Misuse Act and UK GDPR set the legal lines. The BCS Code of Conduct sets out how IT professionals should act: in the public interest, competently and with integrity.",
   iq:"Tell me about a time you explained something technical to someone who isn't technical.", concern:"a colleague sharing an admin password in the team chat"},
 childcare:{std:"The EYFS safeguarding and welfare requirements, your setting's safeguarding policy and, in schools, Keeping children safe in education.",
   iq:"What would you do if a child told you something that worried you?", concern:"a member of staff using their personal phone in the room with the children"},
 health:{std:"The Care Certificate's 16 standards set the baseline for care workers, including duty of care, privacy and dignity, and safeguarding. If you go into nursing, the NMC Code will apply to you.",
   iq:"Tell me about a time you protected someone's dignity.", concern:"a care worker discussing a resident's health in the corridor where visitors can hear"},
 construction:{std:"The Health and Safety at Work Act, the site's own induction rules and, on most sites, a CSCS card that shows you're trained to be there.",
   iq:"Tell me about a time you spotted a safety risk.", concern:"a worker taking off their harness to finish a job at height more quickly"},
 engineering:{std:"Health and safety law, COSHH for the chemicals you handle and, in motor vehicle work, the IMI's professional standards.",
   iq:"Tell me about a time you followed a procedure exactly, even though a shortcut looked quicker.", concern:"a technician skipping a torque check to get a car out on time"},
 hairbeauty:{std:"Hygiene and infection control, patch and skin tests before treatments, and the National Occupational Standards that most hair and beauty qualifications are built on.",
   iq:"How would you handle a client who's unhappy with their result?", concern:"a stylist skipping a patch test for a regular client"},
 hospitality:{std:"Food hygiene law, allergen rules (including Natasha's Law for pre-packed food) and your workplace's food safety system.",
   iq:"What would you do if a customer told you about a serious allergy?", concern:"a chef using the same board for raw chicken and salad without cleaning it"},
 creative:{std:"Copyright, consent and release forms before you photograph or film people, and the brief and deadlines you've agreed with a client.",
   iq:"Tell me about a time you changed your work after feedback.", concern:"a team member using someone else's music in a client video without permission"},
 sport:{std:"CIMSPA's professional standards for the sport and physical activity workforce, safeguarding (especially with children and adults at risk), first aid and risk assessment.",
   iq:"How would you adapt a session for someone with a health condition?", concern:"a coach working alone with a child, out of sight of other adults"},
 travel:{std:"Consumer and package travel law, data protection for customers' passport and payment details and, in many agencies, ABTA's Code of Conduct.",
   iq:"Tell me about a time you helped an upset customer.", concern:"a colleague leaving copies of customers' passports on the printer"},
 uniformed:{std:"Each service has a code of ethics or set of values, such as the College of Policing's Code of Ethics. You follow lawful instructions and raise concerns through the proper channel.",
   iq:"Tell me about a time you stayed calm under pressure.", concern:"a team member sharing photos from an incident in a group chat"},
 education:{std:"Safeguarding, Keeping children safe in education and, if you go into teaching, the Teachers' Standards.",
   iq:"What would you do if a learner told you something that worried you?", concern:"a member of staff messaging a pupil on personal social media"},
 science:{std:"Lab safety rules, COSHH and risk assessments, and academic integrity: you record results honestly, even when they aren't what you expected.",
   iq:"Tell me about a time a practical didn't go to plan, and what you did.", concern:"a classmate changing results so their graph looks right"}
};
function y2(){ return SECTOR_Y2[state.sector] || SECTOR_Y2.business; }

var RENDER_Y2={};
function cards(title, list){
  return "<p class='point-text'>"+title+"</p><div class='card-list'>"+list.map(function(p){
    return "<div class='card-item'><b>"+p[0]+"</b><p>"+p[1]+"</p></div>"; }).join("")+"</div>";
}
function y2s(t, html, role, extra){ var s={t:t, html:html, role:role||"teach", clips:["y2-"+(window.Y2_MID||MODULES[state.current].id)+"-"+slugify(t)]}; if(extra) Object.keys(extra).forEach(function(k){ s[k]=extra[k]; }); return s; }
function slugify(t){ return String(t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }

/* ---- Module 1 ---- */
RENDER_Y2.m1=function(){
  var s=sector(), Y=y2();
  var items=[
   {text:"Adding your placement supervisor on LinkedIn after your placement ends.",pro:true,why:"A professional network is useful, and LinkedIn is a work space. Ask them first if you're not sure."},
   {text:"Adding a client or service user on Instagram once your placement has finished.",pro:false,why:"The professional relationship doesn't end because the placement did. Keep personal social media separate."},
   {text:"Telling a Year 1 learner the shortcuts you use on placement.",pro:false,why:"Shortcuts often skip safety or quality steps. Show them the proper way, and the reason for it."},
   {text:"Correcting a mistake in a record and initialling it, instead of deleting it.",pro:true,why:"Records must show what happened, including corrections. Deleting hides the trail."},
   {text:"Signing a friend in when they're running late.",pro:false,why:"It's dishonest, and a register can matter in a fire or an emergency."},
   {text:"Asking your supervisor what you'd need to improve before your final assessment.",pro:true,why:"Asking for feedback early shows you take the standard seriously."},
   {text:"Saying you've finished a task when you plan to finish it tonight.",pro:false,why:"People make decisions based on what you tell them. Say where you really are."},
   {text:"Using a client's story in your coursework, with names removed and your tutor's agreement.",pro:true,why:"Anonymised and agreed is fine. Anything that could identify them isn't."}
  ];
  moduleRequirements.m1=[{id:"y2m1classify",count:items.length}];
  TRYIT_CLIPS.y2m1classify="y2-m1-tryit";
  return {
   intro:"In Year 2 you're judged against the standards of the job you're heading for, not just college rules. This module covers your sector's standards, what a reference says about you and what changes when you're nearly qualified.",
   screens:[
    y2s("From learner to nearly qualified", cards("Three things change in your second year:",[
      ["You're trusted with more","Placements and employers give you real responsibility, and expect you to work to the same standard as their staff."],
      ["People are watching how you do it","Year 1 learners copy what you do, including the shortcuts."],
      ["Someone will describe you","A tutor or supervisor will write your reference, based on what they've seen over two years."]])),
    y2s("The standards in "+s.label, sectorBox("<p>"+esc(Y.std)+"</p>",true)
      +"<p>Your placement will have its own policies too. Professionals know where to find them, and follow them even when nobody's checking.</p>","sector"),
    y2s("What a reference says", "<p class='point-text'>When you apply for a job, an apprenticeship or university, the person writing your reference is usually asked about:</p>"
      +"<ul class='check-visual'><li>Attendance and punctuality, often as a percentage</li><li>Reliability: do you do what you said you'd do?</li><li>Attitude to feedback and learning</li><li>How you work with other people</li><li>Anything that would worry an employer</li></ul>"
      +"<p>Your attendance figure is already on the college system. The rest comes from what people remember about you.</p>"),
    y2s("Nearly qualified", figure("assets/images/be-yourself.webp",
        "Six learners in their course uniforms, including a chef wearing a hijab, a Sikh learner in a turban and hi-vis, a baker with braids under a hairnet, a learner with a hearing aid and a mature learner in scrubs",
        "Professional standards are the same for everyone. How you meet them can look different."),"pic"),
    Object.assign(classifyScreen("Try it: professional or not?","y2m1classify","These are harder than in Year 1. Should a nearly qualified learner do this?",items,"m1"),{role:"act", clips:["y2-m1-try-it-professional-or-not"]}),
    y2s("Find out this week", "<div class='tip'><b>Ask your tutor or placement supervisor:</b><ul><li>Which code or standards does my placement use, and where can I read them?</li><li>Who will write my reference, and what will they be asked?</li><li>What is my attendance figure right now?</li></ul></div>","find")
   ],
   task:doItScreen("Do it now: ask for a reference","y2m1doit",
     "You're applying for a job, an apprenticeship or a university place, and you need a reference. Write the email to the tutor or supervisor you'd ask.",
     [F("subject","Subject line",10,false,"Reference request: Level 3 Health and Social Care, Sana Hussain","subject"),
      F("email","Your email",120,true,"Dear Ms Begum, I'm applying for…","email"),
      F("deadline","When the reference is needed by",4,false,"Friday 15 January","date")],
     ["I said what I'm applying for","I gave the deadline","I mentioned one thing they could comment on, like my attendance or a project","I said thank you"],
     {clips:["y2-m1-do-it-now-ask-for-a-reference"]})
  };
};

/* ---- Module 2 ---- */
RENDER_Y2.m2=function(){
  var s=sector();
  var sc1=[
   {text:"Take both shifts and ask your tutor for a few extra days on the assignment.",best:false,why:"Extensions are for things you couldn't plan for, like illness. A shift you chose to take isn't one of them."},
   {text:"Offer one shift, explain you have a deadline on Friday, and suggest next week instead.",best:true,why:"You're honest early, you help where you can, and you protect your deadline."},
   {text:"Take both shifts, then finish the assignment on Thursday night after you get home from work.",best:false,why:"Tired, rushed work is often worse work, and anything that goes wrong leaves no time to fix it."}
  ];
  var sc2=[
   {text:"Work late on Wednesday and hope it's ready, so you don't worry your supervisor.",best:false,why:"If it still isn't ready, they find out at the last minute, when they can't plan around it."},
   {text:"Hand in what you have on Thursday, and explain then what's still missing.",best:false,why:"Your supervisor finds out too late to change their plans."},
   {text:"Tell your supervisor today what's done, what isn't and when you can finish it.",best:true,why:"Telling people early turns a problem into something they can plan around."}
  ];
  moduleRequirements.m2=[{id:"y2m2sc1",count:1},{id:"y2m2sc2",count:1}];
  SCN_CLIPS.y2m2sc1="y2-m2-your-call-extra-shifts"; SCN_CLIPS.y2m2sc2="y2-m2-your-call-running-late-on-a-report";
  return {
   intro:"In Year 2, reliability isn't only about getting in on time. It's about final deadlines, placement hours and a part-time job, all at once, and your attendance figure goes on your reference.",
   screens:[
    y2s("Your record follows you", para("Your attendance and punctuality are recorded, and reference writers are often asked for the figure.","Placements may also have hours you must complete to pass. Know your number, and what happens if you fall short.")),
    y2s("Plan backwards from the deadline", flowDiagram("Five steps","",[["Write the deadline down","Date and time, and how to hand it in."],["List every task","Including small ones, like printing or getting a signature."],["Work back","Put each task on a day, starting from the deadline."],["Leave a spare day","Something always takes longer than you think."],["Tell people early","If the plan slips, say so as soon as you know."]])),
    y2s("Planning the week", figure("assets/images/night-before.webp",
        "A learner laying out her uniform, shoes, ID badge, bag, lunch, bus pass, keys and charged phone the night before",
        "The habits from Year 1 still matter. Now they also apply to your deadlines."),"pic"),
    Object.assign(scenarioScreen("Your call: extra shifts","y2m2sc1",
        "Your final assignment is due on Friday. On Monday, your part-time manager asks you to cover extra shifts on Wednesday and Thursday. What do you do?",sc1,"m2"),{role:"act", clips:["y2-m2-your-call-extra-shifts"]}),
    y2s("Why it matters in "+s.label, sectorBox("<p>On placement, if you're late or off, "+esc(s.reliability)+". By Year 2, people are relying on you, not just supervising you.</p>",true),"sector"),
    Object.assign(scenarioScreen("Your call: running late on a report","y2m2sc2",
        "On Tuesday you realise a piece of work you promised your placement supervisor for Thursday won't be ready. What do you do?",sc2,"m2"),{role:"act", clips:["y2-m2-your-call-running-late-on-a-report"]})
   ],
   task:doItScreen("Do it now: plan your next deadline","y2m2doit",
     "Choose a real deadline you have coming up, then plan it backwards.",
     [F("what","What the deadline is for",8,false,"Unit 7 assignment","noted"),
      F("when","When it's due",4,false,"Friday 22 January, 4pm","date"),
      F("tasks","Your tasks, one per line, in order",20,true,"Finish research\nWrite the plan\nFirst draft…","list"),
      F("who","Who you'll tell if the plan slips",4,false,"My tutor, Mr Ali","person")],
     ["I put each task on a day","I left a spare day before the deadline","I know how to hand it in"],
     {clips:["y2-m2-do-it-now-plan-your-next-deadline"]})
  };
};

/* ---- Module 3 ---- */
RENDER_Y2.m3=function(){
  var s=sector(), Y=y2();
  var concern=[
   {text:"Ask the person, in front of everyone, why they aren't following the procedure.",best:false,why:"Challenging someone publicly can make things worse, and it puts you in a difficult position."},
   {text:"Write down what you saw and when, and tell your supervisor or tutor the same day.",best:true,why:"Facts, written down, given to the right person quickly. That's how a concern gets dealt with."},
   {text:"Leave it, because you're only a student and they've been doing the job far longer than you have.",best:false,why:"Everyone has a duty to raise concerns about safety or poor practice, including students."}
  ];
  var subj=[
   {text:"Application: Level 3 apprenticeship, Sana Hussain",best:true,why:"It says what the email is about and who it's from, before they open it."},
   {text:"Hi there, just a quick question about your apprenticeship!",best:false,why:"It's friendly, but vague and a bit casual for a first contact."},
   {text:"Please read: interested in your company",best:false,why:"It doesn't say which role, or who you are."}
  ];
  moduleRequirements.m3=[{id:"y2m3concern",count:1},{id:"y2m3subj",count:1}];
  SCN_CLIPS.y2m3concern="y2-m3-your-call-something-isnt-right"; SCN_CLIPS.y2m3subj="y2-m3-your-call-which-subject-line";
  return {
   intro:"In Year 2 you write to people who don't know you yet: employers, universities, apprenticeship providers. You may also see things on placement that aren't right. This module covers both.",
   screens:[
    y2s("Writing to someone new", cards("They know nothing about you except what's in the email:",[
      ["Use a professional email address","Your name, not a nickname. Your college address is fine."],
      ["One purpose per email","Say why you're writing in the first sentence."],
      ["Make it easy to reply","Say exactly what you're asking for, and by when."],
      ["Check before you send","Their name spelled right, the attachment attached, and no text speak."]])),
    Object.assign(scenarioScreen("Your call: which subject line?","y2m3subj",
        "You're emailing an apprenticeship provider for the first time. Which subject line is best?",subj,"m3"),{role:"act", clips:["y2-m3-your-call-which-subject-line"]}),
    y2s("Raising a concern", para("If you see something on placement that's unsafe, unkind or against the rules, you have a duty to say so, even as a student.")
      +flowDiagram("How to raise it","",[["Write it down","What you saw, when and where. Facts, not opinions."],["Tell the right person","Your placement supervisor, or your tutor if that's not possible."],["Same day","Concerns about safety or someone at risk can't wait."],["If nothing happens","Go to your tutor or the college safeguarding team. You won't get into trouble for raising a genuine concern."]])),
    y2s("Spot it, report it", figure("assets/images/hazard.webp",
        "A learner in hi-vis and safety glasses pointing out a trailing cable in an oil spill to his supervisor, with a warning sign already in place",
        "Reporting it isn't telling tales. It's part of the job."),"pic"),
    Object.assign(scenarioScreen("Your call: something isn't right","y2m3concern",
        "On placement in "+s.label+", you see "+esc(Y.concern)+". It's happened before. What do you do?",concern,"m3"),{role:"act", clips:["y2-m3-your-call-something-isnt-right"]}),
    y2s("Records in "+s.label, sectorBox("<p>By Year 2 you may write real records. Stick to facts, write them at the time, sign or initial corrections, and never change a record afterwards to make it look better.</p>",true),"sector")
   ],
   task:doItScreen("Do it now: write to an employer","y2m3doit",
     "Write a first email to an employer, a university or an apprenticeship provider in "+s.label+". Ask a real question, like whether they take placements, or what they look for in applicants.",
     [F("subject","Subject line",10,false,"Enquiry: work experience in "+s.label+", Sana Hussain","subject"),
      F("email","Your email",150,true,"Dear Mr Okafor, I'm a second-year Level 3 learner…","email")],
     ["My first sentence says why I'm writing","I said what I'm asking for, and by when if it matters","I signed off with my full name and course","There's no text speak, and I've checked the spelling"],
     {clips:["y2-m3-do-it-now-write-to-an-employer"]})
  };
};

/* ---- Module 4 ---- */
RENDER_Y2.m4=function(){
  var s=sector();
  var head=[
   {text:"'Second-year Level 3 learner looking for opportunities. Hard-working and friendly.'",best:false,why:"Lots of people write this. It doesn't say which sector, or what you're aiming for."},
   {text:"'Level 3 "+s.label+" learner | Placement at a local employer | Looking for an apprenticeship from September'",best:true,why:"It's specific: your course, real experience and what you want next."},
   {text:"'Future leader. Passionate about everything. DM me for opportunities!'",best:false,why:"Big claims with no evidence, and 'DM me' sounds casual."}
  ];
  moduleRequirements.m4=[{id:"y2m4head",count:1}];
  SCN_CLIPS.y2m4head="y2-m4-your-call-which-headline";
  return {
   intro:"Employers and universities look you up before they meet you. In Year 2 your professional image is online as well as in person, and newer learners take their lead from you.",
   screens:[
    y2s("Look yourself up", para("Search your own name, and check what a stranger can see on every account you use.","Anything public is part of your professional image, including old posts, comments and photos other people tagged you in.")),
    y2s("A professional profile", cards("If you use LinkedIn or a portfolio site:",[
      ["A clear photo","Just you, face visible, plain background. It doesn't need to be formal."],
      ["A headline that says something","Your course, your sector and what you're aiming for."],
      ["Real experience","Placements, part-time jobs, volunteering and projects, with what you actually did."],
      ["The same story as your CV","Dates and job titles should match exactly."]])),
    Object.assign(scenarioScreen("Your call: which headline?","y2m4head",
        "You're writing a headline for your LinkedIn profile. Which is best?",head,"m4"),{role:"act", clips:["y2-m4-your-call-which-headline"]}),
    y2s("Your digital footprint", figure("assets/images/digital-footprint.webp",
        "A learner with a phone next to a padlock, with footprints trailing behind them",
        "Check your privacy settings on every account, and keep personal accounts private."),"pic"),
    y2s("Dressing for "+s.label, sectorBox("<p>On placement you follow its dress code exactly: "+esc(s.presentation)+". At interviews and assessment days, dress one step smarter than the job itself.</p>",true),"sector"),
    y2s("You're the role model now", para("Year 1 learners notice how second-years dress, talk and behave, on placement and around college.","If you cut corners, they'll think that's normal. If you do it properly and explain why, they will too.")),
    y2s("Know your rights when you apply", para("The Equality Act protects you from discrimination when you apply for jobs and courses, for example because of disability, race, religion, sex or age.","If you're disabled or have a health condition, you can ask for reasonable adjustments at interview, like extra time or a ground-floor room.","If an interviewer asks something that seems discriminatory, stay calm, ask how it relates to the role, and raise it with your tutor or the organisation afterwards."))
   ],
   task:doItScreen("Do it now: your profile headline and summary","y2m4doit",
     "Write the headline and a short summary you could use on LinkedIn, a portfolio or the top of your CV.",
     [F("headline","Headline",20,false,"Level 3 "+s.label+" learner | placement experience | aiming for…","headline"),
      F("summary","Summary (three or four sentences)",150,true,"I'm a second-year Level 3 learner at City of Wolverhampton College…","noted")],
     ["My headline says my course, my sector and what I'm aiming for","My summary includes something I've actually done","There's nothing I'd mind an employer reading"],
     {clips:["y2-m4-do-it-now-your-profile-headline-and-summary"]})
  };
};

/* ---- Module 5 ---- */
RENDER_Y2.m5=function(){
  var s=sector();
  var group=[
   {text:"Do their part yourself, so the group doesn't lose marks.",best:false,why:"You'll burn out, they don't learn anything, and it isn't fair on you."},
   {text:"Tell your tutor straight away so they can deal with it.",best:false,why:"Your tutor may need to know later, but talk to the person first. There may be a reason."},
   {text:"Talk to them privately, agree what they'll do by when, and note it down.",best:true,why:"Private, specific and recorded. If nothing changes, you have the facts to take to your tutor."}
  ];
  var fb=[
   {text:"Wait until later and tell them privately what they did and what to do next time.",best:true,why:"Private, prompt and specific. They can learn from it without being shown up."},
   {text:"Correct them straight away in front of the client, so the client knows it's being handled.",best:false,why:"Unless it's unsafe, correcting someone in front of a client embarrasses them and worries the client."},
   {text:"Say nothing, because it's your supervisor's job to give feedback, not yours.",best:false,why:"As a second-year you can help. Just do it privately and kindly."}
  ];
  moduleRequirements.m5=[{id:"y2m5group",count:1},{id:"y2m5fb",count:1}];
  SCN_CLIPS.y2m5group="y2-m5-your-call-someone-isnt-pulling-their-weight"; SCN_CLIPS.y2m5fb="y2-m5-your-call-a-year-1-learner-gets-it-wrong";
  return {
   intro:"In Year 2 you lead group work, help newer learners and give feedback as well as getting it. This module covers giving feedback that helps, leading fairly and dealing with conflict before it grows.",
   screens:[
    y2s("Giving feedback that helps", flowDiagram("Three parts","",[["I noticed","What they did. Something you saw, not a guess about why."],["It meant","The effect it had, on the work, a client or the team."],["Next time","One specific thing to try."]])
      +"<p>Do it privately, soon after, and say what went well too.</p>"),
    Object.assign(scenarioScreen("Your call: a Year 1 learner gets it wrong","y2m5fb",
        "On placement, a Year 1 learner you're helping makes a small mistake in front of a client. It isn't unsafe. What do you do?",fb,"m5"),{role:"act", clips:["y2-m5-your-call-a-year-1-learner-gets-it-wrong"]}),
    y2s("Leading a group", cards("Good group leaders:",[
      ["Agree the plan together","Who does what, by when. Write it down where everyone can see it."],
      ["Check in early","A quick 'how's it going?' halfway through saves a crisis at the end."],
      ["Share the credit","Name what each person did when you present it."],
      ["Deal with problems privately","Never call someone out in the group chat."]])),
    y2s("Working as a team", figure("assets/images/feedback-teamwork.webp",
        "A supervisor giving feedback while a learner takes notes and teammates listen",
        "The same rules apply whether you're giving feedback or getting it."),"pic"),
    Object.assign(scenarioScreen("Your call: someone isn't pulling their weight","y2m5group",
        "You're leading a group project due in two weeks. One member hasn't done their part and isn't answering messages. What do you do first?",group,"m5"),{role:"act", clips:["y2-m5-your-call-someone-isnt-pulling-their-weight"]}),
    y2s("Boundaries in "+s.label, sectorBox("<p>Keep things professional with "+esc(s.served)+": no personal social media, no gifts outside the policy and no secrets. If you're helping Year 1 learners, the same goes for them: be friendly, not their friend online.</p>",true),"sector")
   ],
   task:doItScreen("Do it now: give feedback","y2m5doit",
     "Think of a real piece of work by a classmate, or someone you help, that could be better. Write the feedback you'd give, using the three parts.",
     [F("noticed","I noticed…",20,true,"I noticed you started the session without checking the risk assessment.","noted"),
      F("meant","It meant…",20,true,"It meant we weren't sure where the first aid kit was when…","noted"),
      F("next","Next time…",15,true,"Next time, try checking the risk assessment before…","action")],
     ["I described what they did, not what they're like","I said something that went well too","I'd say this privately"],
     {clips:["y2-m5-do-it-now-give-feedback"]})
  };
};

/* ---- Module 6 ---- */
RENDER_Y2.m6=function(){
  var s=sector();
  var items=[
   {text:"Taking a photo of a client list so you can finish your notes at home.",pro:false,why:"Personal data must stay where it's kept securely. A photo on your phone is a data breach waiting to happen."},
   {text:"Telling your supervisor straight away when you email the wrong person.",pro:true,why:"Data breaches must be reported quickly. Hiding one makes it far worse."},
   {text:"Promising a young person you'll keep what they tell you a secret.",pro:false,why:"You can't promise that. If they're at risk, you must tell the safeguarding lead."},
   {text:"Writing down the exact words someone used when they told you something worrying.",pro:true,why:"Their own words, recorded at the time, help the people who act on it."},
   {text:"Asking an AI tool to rewrite your final assignment so it sounds better, without saying so.",pro:false,why:"In assessed work, using AI without saying so can count as malpractice and you could lose the qualification."},
   {text:"Keeping your drafts and notes so you can show how your work developed.",pro:true,why:"If anyone questions your work, your drafts show it's yours."},
   {text:"Rounding up your predicted grades a little on an application.",pro:false,why:"Grades and experience are checked. Getting caught can cost you the offer."},
   {text:"Checking what your course allows before you use AI for any assessed work.",pro:true,why:"Rules differ between courses and units. Check first, and say how you used it."}
  ];
  moduleRequirements.m6=[{id:"y2m6classify",count:items.length}];
  TRYIT_CLIPS.y2m6classify="y2-m6-tryit";
  return {
   intro:"By Year 2 you handle real personal information, you may be told things that worry you, and your final assessments must be your own work. This module covers all three.",
   screens:[
    y2s("Personal information", cards("Data protection law (UK GDPR) in practice:",[
      ["Only what you need","Don't collect or look at more than the job needs."],
      ["Keep it secure","Locked screens, locked cabinets and work systems only. Never your own phone."],
      ["Share it only with a reason","And only with people who need it for their job."],
      ["Mistakes get reported","Tell your supervisor at once if information goes to the wrong place."]])),
    y2s("If someone tells you something worrying", flowDiagram("What to do","",[["Listen","Stay calm. Don't ask leading questions or investigate."],["Don't promise secrecy","Say you may need to tell someone who can help."],["Write it down","Their words, the date and time, and what you saw."],["Tell the safeguarding lead","The same day. Not friends, and not social media."]])),
    y2s("A difficult conversation", figure("assets/images/wellbeing.webp",
        "A learner talking to a tutor over a cup of tea in a quiet student support room",
        "If someone confides in you, listen. Then pass it on to the person who can help."),"pic"),
    Object.assign(classifyScreen("Try it: safe and honest?","y2m6classify","These are the kinds of decisions second-years face. Do it, or don't?",items,"m6"),{role:"act", clips:["y2-m6-try-it-safe-and-honest"]}),
    y2s("Honest work in final assessments", para("Your final assessments must be your own work. Copying, sharing answers, or using AI in a way your course doesn't allow can count as malpractice, and you could lose the qualification.","Check what your course allows, say how you used any tool, and keep your drafts.")),
    y2s("Confidentiality in "+s.label, sectorBox("<p>Everything you learn about "+esc(s.served)+" on placement is confidential: what they tell you, what's in their records and what you see. Talk about it only with people who need to know for the job, and never outside work.</p>",true)+"<p>Ask your supervisor who can see the records on your placement, and how they want mistakes reported.</p>","sector"),
    y2s("Find out this week", "<div class='tip'><b>Find out:</b><ul><li>Who is the safeguarding lead at college, and at your placement?</li><li>What does your course say about using AI in assessed work?</li><li>How does your placement want data mistakes reported?</li></ul></div>","find")
   ],
   task:null
  };
};

/* ---- Module 7 ---- */
RENDER_Y2.m7=function(){
  var s=sector(), Y=y2();
  var video=[
   {text:"Sit somewhere quiet with light on your face, test the link the day before and keep notes out of sight.",best:true,why:"Light, quiet and a tested link take care of most problems. Reading notes on screen is easy to spot."},
   {text:"Join from your phone on the bus so you don't miss a lesson, and keep your camera off.",best:false,why:"Noise, a weak signal and no camera all count against you. Ask to move the time if you need to."},
   {text:"Stick your notes all around the edge of the screen, so you can read each answer from them word for word.",best:false,why:"Interviewers can tell when you're reading. Short prompts are fine, but scripts sound stiff."}
  ];
  var offer=[
   {text:"Don't reply to the second offer. They'll work it out when you don't turn up.",best:false,why:"It leaves them unable to offer the place to someone else, and people in the same sector talk."},
   {text:"Accept both, so you can decide nearer the time which one you prefer.",best:false,why:"Accepting means you're committing. Pulling out later wastes their time and can follow you."},
   {text:"Accept the one you want, then email the other promptly to decline politely.",best:true,why:"Prompt and polite. You may want to work with them one day."}
  ];
  moduleRequirements.m7=[{id:"y2m7video",count:1},{id:"y2m7offer",count:1}];
  SCN_CLIPS.y2m7video="y2-m7-your-call-a-video-interview"; SCN_CLIPS.y2m7offer="y2-m7-your-call-two-offers";
  return {
   intro:"This is the year you apply for what comes next. This module covers tailoring an application, different kinds of interview, and what to do when an offer arrives.",
   screens:[
    y2s("Tailor every application", cards("Whatever you're applying for:",[
      ["Read the advert closely","Pick out the three or four things they most want."],
      ["Match your evidence","For each one, give a real example of when you've done it."],
      ["Keep your CV short","Two pages at most. Put the most relevant things first."],
      ["Check the details","Their name, the job title and the deadline. One typo can cost you."]])),
    y2s("Different kinds of interview", cards("You might meet:",[
      ["Competency questions","'Tell me about a time…' Answer with STAR, and give a result you can measure if you can."],
      ["Video interviews","Live or recorded. Practise talking to a camera."],
      ["Assessment days","Group tasks, tests or a practical. How you treat others is being watched too."],
      ["University interviews","Why this course, what you've read or done, and where you want it to lead."]])),
    Object.assign(scenarioScreen("Your call: a video interview","y2m7video","You have a live video interview tomorrow at 10am. What's the best preparation?",video,"m7"),{role:"act", clips:["y2-m7-your-call-a-video-interview"]}),
    y2s("Interviews in "+s.label, "<p>Expect a question like this:</p>"+sectorBox("<p>'"+esc(Y.iq)+"'</p>",true)+"<p>Have a STAR example ready from your placement, with a clear result.</p>","sector"),
    y2s("Interview day", figure("assets/images/interview.webp","A candidate answering questions while two interviewers listen and take notes","Have two or three examples ready, and two questions to ask at the end."),"pic"),
    y2s("When an offer arrives", para("Read it carefully: the role, pay, hours, start date and any conditions, like grades or checks.","Reply by the date they give. If you need time to decide, ask politely how long you have.")),
    Object.assign(scenarioScreen("Your call: two offers","y2m7offer","You have two apprenticeship offers and you've decided which one you want. What do you do?",offer,"m7"),{role:"act", clips:["y2-m7-your-call-two-offers"]})
   ],
   task:doItScreen("Do it now: a STAR answer with a result","y2m7doit",
     "Answer this question as you would at interview, using a real example from your placement, a job or a project: '"+Y.iq+"'",
     [F("s","Situation",20,true,"On my placement at…","star"),
      F("t","Task",20,true,"I needed to…","star"),
      F("a","Action: what you did",30,true,"I…","star"),
      F("r","Result",20,true,"As a result…","result")],
     ["The example is real","The Action says what I did, not what 'we' did","The Result says what changed, with a number if I can"],
     {clips:["y2-m7-do-it-now-a-star-answer-with-a-result"]})
  };
};

/* Make it yours prompts for Year 2 modules without a Do it now task. */
var REFLECT_Y2={m6:"Think about the personal information you see on placement. What do you do to keep it safe, and is there anything you'll change after this module?"};
/* Optional stretch tasks for Year 2. */
var STRETCH_Y2={
 m1:"Find the code of conduct or professional standards that apply in your sector. Pick one standard and write how you've met it on placement, with an example.",
 m2:"You're behind on two deadlines and your placement wants an extra day. Plan the next two weeks, and write what you'll say to your tutor and your supervisor.",
 m3:"You raised a concern a week ago and nothing seems to have changed. What do you do next, who do you go to, and how do you put it?",
 m4:"Review a classmate's profile or CV (with their permission). Give them three pieces of feedback using 'I noticed, it meant, next time'.",
 m5:"Two members of your group have fallen out and the work has stopped. Plan how you'll get it moving again without taking sides.",
 m6:"A friend asks to see your finished assignment 'just to get an idea'. What are the risks for both of you, and what do you say?",
 m7:"Write two questions to ask at the end of an interview that show you've researched the organisation, and say why each one is a good question."
};
var SUMMARY_Y2={
 m1:function(s){ return ["In Year 2 you're held to the standards of the job you're heading for, not just college rules.",
   "Know the code or standards your placement in "+s.label+" uses, and where to find them.", "References usually cover attendance, reliability, attitude, teamwork and anything that would worry an employer.",
   "Year 1 learners copy what you do, so show them the proper way and why."]; },
 m2:function(s){ return ["Your attendance figure goes on your reference.","Plan backwards from each deadline and leave a spare day.",
   "If a plan slips, tell people early, with what's done and when you'll finish.","Extensions are for things you couldn't plan for, not for shifts you chose to take."]; },
 m3:function(s){ return ["Writing to someone new: a professional address, one purpose, a clear request and a careful check.",
   "A good subject line says what the email is about and who it's from.","To raise a concern: write down the facts, tell your supervisor or tutor the same day, and go further if nothing happens.",
   "Correct records openly. Never change one afterwards to make it look better."]; },
 m4:function(s){ return ["Look yourself up, and keep personal accounts private.","A headline should say your course, your sector and what you're aiming for.",
   "Dress one step smarter than the job for interviews and assessment days.","You can ask for reasonable adjustments when you apply."]; },
 m5:function(s){ return ["Feedback that helps: I noticed, it meant, next time. Privately, and soon.","Lead by agreeing the plan, checking in early and sharing the credit.",
   "If someone isn't pulling their weight, talk to them privately first and write down what you agree.","Be friendly with newer learners and "+s.served+", not friends online."]; },
 m6:function(s){ return ["Only what you need, kept secure, shared with a reason. Report mistakes at once.",
   "If someone tells you something worrying: listen, don't promise secrecy, write it down, tell the safeguarding lead the same day.",
   "In final assessments, undeclared AI or shared answers can count as malpractice.","Never exaggerate grades or experience on an application."]; },
 m7:function(s){ return ["Tailor each application to the three or four things the advert asks for most.","Prepare for competency questions, video interviews and assessment days.",
   "STAR answers are stronger with a measurable result.","Accept one offer, and decline the others promptly and politely."]; }
};
var LINKS_Y2={
 m1:[{title:"The Care Certificate standards",src:"Skills for Care",url:"https://www.skillsforcare.org.uk/Developing-your-workforce/Care-Certificate/Care-Certificate.aspx"},
     {title:"How to get a good reference",src:"National Careers Service",url:"https://nationalcareers.service.gov.uk/careers-advice"}],
 m2:[{title:"Planning your time",src:"National Careers Service",url:"https://nationalcareers.service.gov.uk/careers-advice"}],
 m3:[{title:"Raising a concern at work (whistleblowing)",src:"GOV.UK",url:"https://www.gov.uk/whistleblowing"},
     {title:"How to email an employer",src:"GetReady Careers",url:"https://getready.careers/guides/email-an-employer/"}],
 m4:[{title:"Discrimination: your rights",src:"GOV.UK",url:"https://www.gov.uk/discrimination-your-rights"}],
 m5:[{title:"Teamwork",src:"University of Bradford Careers",url:"https://www.bradford.ac.uk/careers/develop-skills/teamwork"}],
 m6:[{title:"Data protection",src:"GOV.UK",url:"https://www.gov.uk/data-protection"},
     {title:"AI use in assessments",src:"JCQ",url:"https://www.jcq.org.uk/exams-office/malpractice/artificial-intelligence/"}],
 m7:[{title:"The STAR method",src:"National Careers Service",url:"https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"},
     {title:"Apprenticeships: how to apply",src:"GOV.UK",url:"https://www.gov.uk/apply-apprenticeship"}]
};

/* Quick checks for Year 2: two per module. Wrong answers are believable and about as long as the right one,
   and the right answer is spread across A, B and C. */
var QUICK_CHECKS_Y2=[
 [{q:"Your reference writer is asked about your reliability. What will they mostly base it on?",options:["How you came across in the email asking them for a reference","Your predicted grades and how you did in your final assessments","What they've seen over two years, and your attendance record"],answer:2,why:"References describe what people have seen, and your attendance is on record."},
  {q:"A Year 1 learner asks why you don't use the shortcut other people use on placement. What's the most professional answer?",options:["Show them the proper way, and explain why that step matters","Tell them to copy whatever their own supervisor does on the day","Show them the shortcut, but warn them to be careful using it"],answer:0,why:"Showing the proper way, with the reason, is what a role model does."}],
 [{q:"Your final assignment is due Friday and you're ill on Wednesday. What should you do?",options:["Finish what you can, hand it in on Friday, then explain","Tell your tutor on Wednesday and follow the extension process","Email your tutor on Friday morning to say it'll be a few days late"],answer:1,why:"Illness is exactly what extensions are for. Tell your tutor early and follow the process."},
  {q:"What's the main point of leaving a spare day before a deadline?",options:["It gives you time to check your work and hand it in early","It means you can start the work a day later than planned","It absorbs anything that takes longer than you expected"],answer:2,why:"Something always takes longer than you think. A spare day absorbs it."}],
 [{q:"You raised a concern with your placement supervisor a week ago and nothing has changed. What next?",options:["Take it to your tutor or the college safeguarding team","Raise it again with the same supervisor until they act","Ask other staff on placement whether they agree with you"],answer:0,why:"If nothing happens, go to the next person. You won't get into trouble for raising a genuine concern."},
  {q:"You made a mistake in a written record on placement. What's the right way to correct it?",options:["Rewrite the whole entry neatly so it's easy to read","Correct it so the change can be seen, and initial it","Leave it, and tell your supervisor about it next week"],answer:1,why:"Records must show what happened, including corrections."}],
 [{q:"An interviewer asks you a question you think is discriminatory. What's a professional way to respond?",options:["Answer it politely, so you don't come across as difficult","Calmly ask how it relates to the role, and raise it afterwards","Tell them it's illegal and end the interview straight away"],answer:1,why:"You can stay calm and professional while not accepting it, and raise it afterwards."},
  {q:"What should a professional profile headline do?",options:["List as many of your skills as will fit on one line","Use a catchy phrase so people remember your profile","Say your course, your sector and what you're aiming for"],answer:2,why:"Specific beats general. It tells people who you are and what you want."}],
 [{q:"Which is the most useful piece of feedback?",options:["'You were great today, honestly. Everyone could see how hard you worked.'","'You talked over two people, so their ideas got missed. Next time, let each person finish.'","'You need to listen more in meetings, because it's starting to annoy people.'"],answer:1,why:"It says what happened, the effect, and one specific thing to try."},
  {q:"A group member hasn't done their part. You've talked to them and noted what you agreed, but nothing's changed. What now?",options:["Tell your tutor, and show them the notes of what you agreed","Do their part yourself so the group doesn't lose marks","Give them another week, then take their name off the work"],answer:0,why:"You've tried the private route first. Now your tutor needs to know, and your notes help."}],
 [{q:"A young person tells you something worrying and asks you not to tell anyone. What do you say?",options:["'Of course. Whatever you tell me stays between us.'","'I'll keep it to myself unless you're in danger right now.'","'I can't promise that, as I may need to tell someone who can help.'"],answer:2,why:"You can never promise secrecy when someone might be at risk."},
  {q:"You used an AI tool to help plan your final assignment. What should you do?",options:["Nothing, as long as the final wording is your own","Check your course rules, say how you used it, and keep your drafts","Delete the chat so it doesn't look like you copied anything"],answer:1,why:"Follow the rules for your course, be open about it, and keep evidence of your own work."}],
 [{q:"In a competency question, what makes a STAR answer stronger?",options:["A clear result, with a number if you can","A detailed description of the situation","Saying 'we' so you sound like a team player"],answer:0,why:"A measurable result shows your actions made a difference."},
  {q:"You need more time to decide about a job offer. What's best?",options:["Accept now, and pull out later if you change your mind","Wait until you've decided, then reply with your answer","Ask politely how long you have, and reply by then"],answer:2,why:"Asking is normal. Ignoring them or pulling out later isn't."}]
];

/* Final check for Year 2: two sets of 14, two per module. A retake uses the other set. */
var QUIZ_FORMS_Y2=[
 [
  {mod:0,q:"Which of these is most likely to appear in your reference?",options:["Your attendance percentage and how reliable you've been","A list of every unit you've passed and your grade in each","What your classmates think of you as a person"],answer:0,why:"Reference writers are usually asked about attendance and reliability (Module 1)."},
  {mod:0,q:"On placement you notice a policy that's different from what you learned at college. What do you do?",options:["Follow the college way, because that's what you're assessed on","Do it the way most staff on the placement seem to do it","Ask your supervisor, and follow the placement's policy there"],answer:2,why:"Placements have their own policies. Ask, then follow theirs (Module 1)."},
  {mod:1,q:"Your manager at your part-time job asks you to cover a shift the night before a deadline. What's best?",options:["Agree, and ask your tutor for a short extension","Explain you have a deadline, and offer another day","Agree, and finish the work after the shift that night"],answer:1,why:"Be honest early and protect the deadline (Module 2)."},
  {mod:1,q:"When should you tell your supervisor a piece of work will be late?",options:["As soon as you know it will be late","The day before it's due, once you're sure","On the day, when you hand in what you have"],answer:0,why:"Telling people early lets them plan around it (Module 2)."},
  {mod:2,q:"Which email address should you use on job and university applications?",options:["Any address you check often, even a nickname one","A professional one with your name, like your college address","A brand-new address set up just for this application"],answer:1,why:"Your email address is the first thing they see (Module 3)."},
  {mod:2,q:"On placement you see something unsafe that has happened before. What's the first thing to do?",options:["Check whether other learners noticed it before saying anything","Wait until it happens again so you can be completely sure","Write down what you saw and tell your supervisor or tutor that day"],answer:2,why:"Facts, written down, given to the right person quickly (Module 3)."},
  {mod:3,q:"An employer may search for you online. What should you do first?",options:["Delete all your accounts before you start applying","Search for yourself and check your privacy settings","Nothing, as employers aren't allowed to look you up"],answer:1,why:"Know what a stranger can see, then tidy it up (Module 4)."},
  {mod:3,q:"You have dyslexia and you've been invited to an interview with a written task. What can you do?",options:["Ask for a reasonable adjustment, such as extra time","Say nothing, in case asking counts against you","Practise a lot beforehand so you won't need any help"],answer:0,why:"You can ask for reasonable adjustments when you apply (Module 4)."},
  {mod:4,q:"Which is the best way to give feedback to a classmate?",options:["In the group chat, so everyone can learn from it","Through your tutor, so it doesn't come from you","Privately: what you noticed, its effect and what to try"],answer:2,why:"Private, specific and useful (Module 5)."},
  {mod:4,q:"You're leading a group. Halfway through, one person is behind. What helps most?",options:["Check in with them privately and agree what's left","Raise it at the next group meeting so they take it seriously","Wait until near the deadline to see if they catch up"],answer:0,why:"Check in early and privately (Module 5)."},
  {mod:5,q:"Which of these is a data breach you must report?",options:["Locking your screen when you leave your desk","Sending a client's details to the wrong email address","Asking a colleague how to find a record on the system"],answer:1,why:"Report data mistakes at once so they can be put right (Module 6)."},
  {mod:5,q:"A friend asks for a copy of your finished assignment 'just to get an idea'. What's the risk?",options:["There's no risk, as long as they change the wording","Only they could get into trouble for it, not you","Both of you could face malpractice if they copy it"],answer:2,why:"Sharing work can lead to malpractice for both of you (Module 6)."},
  {mod:6,q:"Before writing an application, what should you do first?",options:["Pick out what the advert asks for, and match your evidence","Write one strong general application to send everywhere","Find a good example online and use it as your starting point"],answer:0,why:"Tailor every application (Module 7)."},
  {mod:6,q:"You've accepted one offer. What do you do about the other?",options:["Leave it until the start date, in case your plans change","Decline it promptly and politely by email","Accept it too, and decide nearer the time"],answer:1,why:"Prompt and polite (Module 7)."}
 ],
 [
  {mod:0,q:"What's the main difference between Year 1 and Year 2 on placement?",options:["You're judged against the standard expected of staff","You can work without supervision on most tasks","College rules matter less than they did in Year 1"],answer:0,why:"You're trusted with more, and judged as nearly qualified (Module 1)."},
  {mod:0,q:"You corrected a record by deleting the old entry. Why is that a problem?",options:["It makes the record harder for others to read","It hides what was originally written","It isn't a problem if the new entry is correct"],answer:1,why:"Corrections should be visible and initialled (Module 1)."},
  {mod:1,q:"Which plan is most likely to meet a deadline?",options:["Starting the week before, when you'll feel more motivated","Doing it all in one long session the weekend before","Listing every task, giving each a day and leaving a spare day"],answer:2,why:"Plan backwards, with a spare day (Module 2)."},
  {mod:1,q:"Your attendance has dropped because of a part-time job. What's the most professional step?",options:["Talk to your tutor now and agree a plan","Explain at the end of term once things settle","Make up for it by working harder on assignments"],answer:0,why:"Your attendance goes on your reference. Deal with it early (Module 2)."},
  {mod:2,q:"Which is the best first sentence in an email to an employer you don't know?",options:["'I hope you're well and having a good week so far.'","'I'm a Level 3 learner writing to ask if you offer placements.'","'Sorry to bother you, I know you must be very busy.'"],answer:1,why:"Say why you're writing straight away (Module 3)."},
  {mod:2,q:"You raised a genuine concern about poor practice on placement. What protects you?",options:["Keeping quiet about it afterwards so it blows over","Asking other learners to back up what you saw","Having raised it through the proper route, with facts"],answer:2,why:"Raising a genuine concern properly is the right thing to do (Module 3)."},
  {mod:3,q:"Which LinkedIn photo works best?",options:["A clear photo of just you, with your face visible","A group photo where you look relaxed and friendly","Your college logo, so the profile looks professional"],answer:0,why:"Simple and clear is enough (Module 4)."},
  {mod:3,q:"A Year 1 learner copies how you dress on placement. Why does that matter?",options:["It doesn't, as long as you pass the course yourself","Only your supervisor's standard counts, not yours","They'll treat your standard as normal, good or bad"],answer:2,why:"Second-years are role models (Module 4)."},
  {mod:4,q:"In feedback, what should the 'next time' part be?",options:["A clear reminder of what they did wrong this time","One specific thing they could try that would help","What will happen if the same thing happens again"],answer:1,why:"Feedback should help them improve (Module 5)."},
  {mod:4,q:"Two group members are in conflict. What should a group leader do first?",options:["Talk to each of them privately, and listen","Back the person whose idea is better for the work","Tell your tutor straight away so they can decide"],answer:0,why:"Listen first, privately (Module 5)."},
  {mod:5,q:"Someone tells you something that suggests they're at risk. What must you do?",options:["Ask them more questions to check it's true","Wait to see if they mention it to you again","Tell the safeguarding lead the same day"],answer:2,why:"Don't investigate. Pass it on the same day (Module 6)."},
  {mod:5,q:"Why keep your drafts and notes for assessed work?",options:["They show the work is yours if anyone asks","You can reuse them for other units next year","Your tutor will want to mark each of them"],answer:0,why:"Drafts are your evidence (Module 6)."},
  {mod:6,q:"In a live video interview, what helps most?",options:["Reading your answers from a script on screen","A quiet room, light on your face and a tested link","Keeping your camera off so you feel more relaxed"],answer:1,why:"Prepare the room and the technology (Module 7)."},
  {mod:6,q:"What should you check first when an offer arrives?",options:["The start date, so you can plan your summer","Whether friends got offers from the same place","The role, pay, hours, start date and conditions"],answer:2,why:"Read the whole offer carefully (Module 7)."}
 ]
];
