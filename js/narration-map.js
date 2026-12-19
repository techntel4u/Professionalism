"use strict";
/* Which narration clips play on which screen. Generated from the audio scripts.
   Tokens: @sector, @reliability, @presentation (learner's course area), @cert (certificate ready or not).
   {clip, level} plays only at that level. q = question number on "Check your learning". */
var NARRATION_MAP = {
"m1": [
{
"t": "What employers mean by professionalism",
"clips": [
"m1-intro"
]
},
{
"t": "Key words",
"clips": [
"m1-keywords"
]
},
{
"t": "Before you start: rate yourself",
"clips": [
"m1-rate-yourself"
]
},
{
"t": "What employers say",
"clips": [
"m1-employers-say"
]
},
{
"t": "Why attitude matters",
"clips": [
"m1-attitude"
]
},
{
"t": "The five habits",
"clips": [
"m1-five-habits"
]
},
{
"t": "The five habits in action",
"clips": [
"m1-habits-picture"
]
},
{
"t": "Reliable",
"clips": [
"m1-habit-reliable"
]
},
{
"t": "Respectful",
"clips": [
"m1-habit-respectful"
]
},
{
"t": "Presentable",
"clips": [
"m1-habit-presentable"
]
},
{
"t": "Responsible",
"clips": [
"m1-habit-responsible"
]
},
{
"t": "Positive",
"clips": [
"m1-habit-positive"
]
},
{
"t": "What matters most in",
"prefix": 1,
"clips": [
"@sector"
]
},
{
"t": "Try it: do it or don't?",
"clips": [
"m1-tryit-intro"
],
"tryit": "m1classify",
"tp": "m1-tryit"
},
{
"t": "What you've learned",
"clips": [
"m1-review-a",
"@sector",
"m1-review-b"
]
},
{
"t": "Check your learning",
"q": 1,
"clips": [
"m1-check-1"
]
},
{
"t": "Check your learning",
"q": 2,
"clips": [
"m1-check-2"
]
},
{
"t": "Make it yours",
"clips": [
"m1-make-it-yours",
{
"clip": "m1-starters",
"level": "foundation"
}
]
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m1-stretch-l3",
"level": "intermediate"
},
{
"clip": "m1-stretch-l4",
"level": "higher"
}
]
},
{
"t": "Module 1 complete",
"clips": [
"m1-complete"
],
"done": 1
}
],
"m2": [
{
"t": "Reliability: on time, every time",
"clips": [
"m2-intro"
]
},
{
"t": "Key words",
"clips": [
"m2-keywords"
]
},
{
"t": "Be early",
"clips": [
"m2-be-early"
]
},
{
"t": "Plan the journey",
"clips": [
"m2-plan-the-journey"
]
},
{
"t": "Get ready the night before",
"clips": [
"m2-get-ready-the-night-before"
]
},
{
"t": "Tell people early",
"clips": [
"m2-tell-people-early"
]
},
{
"t": "Ready the night before",
"clips": [
"m2-ready-the-night-before"
]
},
{
"t": "Why it matters in",
"clips": [
"m2-why-matters",
"@reliability"
],
"prefix": 1
},
{
"t": "Things go wrong",
"clips": [
"m2-things-go-wrong"
]
},
{
"t": "When it happens to you",
"clips": [
"m2-when-it-happens-to-you"
]
},
{
"t": "Your call: the bus is cancelled",
"clips": [
"m2-your-call-the-bus-is-cancelled"
],
"scenario": "m2sc1",
"base": "m2-your-call-the-bus-is-cancelled"
},
{
"t": "Your call: you're ill",
"clips": [
"m2-your-call-youre-ill"
],
"scenario": "m2sc2",
"base": "m2-your-call-youre-ill"
},
{
"t": "Find out this week",
"clips": [
"m2-find-out-this-week"
]
},
{
"t": "What you've learned",
"clips": [
"m2-review"
]
},
{
"t": "Check your learning",
"clips": [
"m2-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m2-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m2-make-it-yours",
{
"clip": "m2-starters",
"level": "foundation"
}
]
},
{
"t": "Module 2 complete",
"clips": [
"m2-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m2-stretch-l3",
"level": "intermediate"
},
{
"clip": "m2-stretch-l4",
"level": "higher"
}
]
}
],
"m3": [
{
"t": "Communication that builds trust",
"clips": [
"m3-intro"
]
},
{
"t": "Key words",
"clips": [
"m3-keywords"
]
},
{
"t": "Say hello properly",
"clips": [
"m3-say-hello-properly"
]
},
{
"t": "Listen to the end",
"clips": [
"m3-listen-to-the-end"
]
},
{
"t": "Watch your language",
"clips": [
"m3-watch-your-language"
]
},
{
"t": "Ask if you're not sure",
"clips": [
"m3-ask-if-youre-not-sure"
]
},
{
"t": "When someone is upset",
"clips": [
"m3-when-someone-is-upset"
]
},
{
"t": "Stay calm",
"clips": [
"m3-stay-calm"
]
},
{
"t": "Listen to an example",
"clips": [
"m3-listen-to-an-example"
]
},
{
"t": "Your call: someone is upset",
"clips": [
"m3-your-call-someone-is-upset"
],
"scenario": "m3listen",
"base": "m3-your-call-someone-is-upset"
},
{
"t": "Writing an email",
"clips": [
"m3-writing-an-email"
]
},
{
"t": "Before you press send",
"clips": [
"m3-before-you-press-send"
]
},
{
"t": "Your call: which email?",
"clips": [
"m3-your-call-which-email"
],
"scenario": "m3email",
"base": "m3-your-call-which-email"
},
{
"t": "Use work channels",
"clips": [
"m3-use-work-channels"
]
},
{
"t": "Write records carefully",
"clips": [
"m3-write-records-carefully"
]
},
{
"t": "What you've learned",
"clips": [
"m3-review"
]
},
{
"t": "Check your learning",
"clips": [
"m3-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m3-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m3-make-it-yours",
{
"clip": "m3-starters",
"level": "foundation"
}
]
},
{
"t": "Module 3 complete",
"clips": [
"m3-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m3-stretch-l3",
"level": "intermediate"
},
{
"clip": "m3-stretch-l4",
"level": "higher"
}
]
}
],
"m4": [
{
"t": "Presentation and conduct",
"clips": [
"m4-intro"
]
},
{
"t": "Key words",
"clips": [
"m4-keywords"
]
},
{
"t": "What to wear in",
"clips": [
"m4-what-to-wear-a",
"@presentation",
"m4-what-to-wear-b"
],
"prefix": 1
},
{
"t": "Check yourself",
"clips": [
"m4-check-yourself"
]
},
{
"t": "Before you walk in",
"clips": [
"m4-before-you-walk-in"
]
},
{
"t": "Body language",
"clips": [
"m4-body-language"
]
},
{
"t": "Behaviour",
"clips": [
"m4-behaviour"
]
},
{
"t": "Look after the place",
"clips": [
"m4-look-after-the-place"
]
},
{
"t": "Be yourself",
"clips": [
"m4-be-yourself"
]
},
{
"t": "Professional, and still you",
"clips": [
"m4-professional-and-still-you"
]
},
{
"t": "Treat everyone fairly",
"clips": [
"m4-treat-everyone-fairly"
]
},
{
"t": "Be the one who helps",
"clips": [
"m4-be-the-one-who-helps"
]
},
{
"t": "If you see it happen",
"clips": [
"m4-if-you-see-it-happen"
]
},
{
"t": "Try it: dressed and ready?",
"clips": [
"m4-tryit-intro"
],
"tryit": "m4classify",
"tp": "m4-tryit"
},
{
"t": "What you've learned",
"clips": [
"m4-review-a",
"@presentation",
"m4-review-b"
]
},
{
"t": "Check your learning",
"clips": [
"m4-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m4-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m4-make-it-yours",
{
"clip": "m4-starters",
"level": "foundation"
}
]
},
{
"t": "Module 4 complete",
"clips": [
"m4-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m4-stretch-l3",
"level": "intermediate"
},
{
"clip": "m4-stretch-l4",
"level": "higher"
}
]
}
],
"m5": [
{
"t": "Teamwork, attitude and feedback",
"clips": [
"m5-intro"
]
},
{
"t": "Key words",
"clips": [
"m5-keywords"
]
},
{
"t": "Be easy to work with",
"clips": [
"m5-be-easy-to-work-with"
]
},
{
"t": "Share the credit",
"clips": [
"m5-share-the-credit"
]
},
{
"t": "Disagree politely",
"clips": [
"m5-disagree-politely"
]
},
{
"t": "Suggest a fix",
"clips": [
"m5-suggest-a-fix"
]
},
{
"t": "Feedback helps you improve",
"clips": [
"m5-feedback-helps-you-improve"
]
},
{
"t": "What to do with feedback",
"clips": [
"m5-what-to-do-with-feedback"
]
},
{
"t": "Your call: feedback in front of others",
"clips": [
"m5-your-call-feedback-in-front-of-others"
],
"scenario": "m5fb",
"base": "m5-your-call-feedback-in-front-of-others"
},
{
"t": "Your call: a teammate is struggling",
"clips": [
"m5-your-call-a-teammate-is-struggling"
],
"scenario": "m5team",
"base": "m5-your-call-a-teammate-is-struggling"
},
{
"t": "Know where the lines are",
"clips": [
"m5-know-where-the-lines-are"
]
},
{
"t": "Asking for help",
"clips": [
"m5-asking-for-help"
]
},
{
"t": "Boundaries",
"clips": [
"m5-boundaries"
]
},
{
"t": "Bullying",
"clips": [
"m5-bullying"
]
},
{
"t": "Wellbeing",
"clips": [
"m5-wellbeing"
]
},
{
"t": "Your rights",
"clips": [
"m5-your-rights"
]
},
{
"t": "What you've learned",
"clips": [
"m5-review"
]
},
{
"t": "Check your learning",
"clips": [
"m5-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m5-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m5-make-it-yours",
{
"clip": "m5-starters",
"level": "foundation"
}
]
},
{
"t": "Module 5 complete",
"clips": [
"m5-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m5-stretch-l3",
"level": "intermediate"
},
{
"clip": "m5-stretch-l4",
"level": "higher"
}
]
}
],
"m6": [
{
"t": "Integrity, safety and your digital footprint",
"clips": [
"m6-intro"
]
},
{
"t": "Key words",
"clips": [
"m6-keywords"
]
},
{
"t": "Your digital footprint",
"clips": [
"m6-your-digital-footprint"
]
},
{
"t": "Who's looking?",
"clips": [
"m6-whos-looking"
]
},
{
"t": "Don't post about the people you serve",
"clips": [
"m6-dont-post-about-the-people-you-serve"
]
},
{
"t": "Stop before you post",
"clips": [
"m6-stop-before-you-post"
]
},
{
"t": "Integrity",
"clips": [
"m6-integrity",
"@sector"
]
},
{
"t": "Try it: online and honest?",
"clips": [
"m6-tryit-intro"
],
"tryit": "m6classify",
"tp": "m6-tryit"
},
{
"t": "Spot it, report it",
"clips": [
"m6-spot-it-report-it"
]
},
{
"t": "Safety",
"clips": [
"m6-safety"
]
},
{
"t": "Private information",
"clips": [
"m6-private-information"
]
},
{
"t": "Your accounts",
"clips": [
"m6-your-accounts"
]
},
{
"t": "When something goes wrong",
"clips": [
"m6-when-something-goes-wrong"
]
},
{
"t": "Find out this week",
"clips": [
"m6-find-out-this-week"
]
},
{
"t": "What you've learned",
"clips": [
"m6-review"
]
},
{
"t": "Check your learning",
"clips": [
"m6-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m6-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m6-make-it-yours",
{
"clip": "m6-starters",
"level": "foundation"
}
]
},
{
"t": "Module 6 complete",
"clips": [
"m6-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m6-stretch-l3",
"level": "intermediate"
},
{
"clip": "m6-stretch-l4",
"level": "higher"
}
]
}
],
"m7": [
{
"t": "Interviews from hello to follow-up",
"clips": [
"m7-intro"
]
},
{
"t": "Key words",
"clips": [
"m7-keywords"
]
},
{
"t": "Interview day",
"clips": [
"m7-interview-day"
]
},
{
"t": "Prepare",
"clips": [
"m7-prepare"
]
},
{
"t": "First impressions",
"clips": [
"m7-first-impressions"
]
},
{
"t": "Use examples",
"clips": [
"m7-use-examples"
]
},
{
"t": "Ask questions",
"clips": [
"m7-ask-questions"
]
},
{
"t": "Follow up",
"clips": [
"m7-follow-up"
]
},
{
"t": "First impressions count",
"clips": [
"m7-first-impressions-count"
]
},
{
"t": "STAR answers",
"clips": [
"m7-star-answers"
]
},
{
"t": "Hear a STAR answer",
"clips": [
"m7-hear-a-star-answer"
]
},
{
"t": "Your call: answer the question",
"clips": [
"m7-your-call-answer-the-question"
],
"scenario": "m7star",
"base": "m7-your-call-answer-the-question"
},
{
"t": "Your call: after the interview",
"clips": [
"m7-your-call-after-the-interview"
],
"scenario": "m7follow",
"base": "m7-your-call-after-the-interview"
},
{
"t": "Interviews in",
"clips": [
"m7-interviews-a",
"@sector",
"m7-interviews-b"
],
"prefix": 1
},
{
"t": "What you've learned",
"clips": [
"m7-review"
]
},
{
"t": "Check your learning",
"clips": [
"m7-check-1"
],
"q": 1
},
{
"t": "Check your learning",
"clips": [
"m7-check-2"
],
"q": 2
},
{
"t": "Make it yours",
"clips": [
"m7-make-it-yours",
{
"clip": "m7-starters",
"level": "foundation"
}
]
},
{
"t": "Module 7 complete",
"clips": [
"m7-complete"
],
"done": 1
},
{
"t": "Stretch yourself (optional)",
"clips": [
{
"clip": "m7-stretch-l3",
"level": "intermediate"
},
{
"clip": "m7-stretch-l4",
"level": "higher"
}
]
}
],
"final": [
{
"t": "The final check",
"clips": [
"final-intro"
]
},
{
"t": "Rate yourself again",
"clips": [
"final-rate-again"
]
},
{
"t": "Choose three commitments",
"clips": [
"final-commitments"
]
},
{
"t": "Your certificate",
"clips": [
"@cert"
]
}
]
};
