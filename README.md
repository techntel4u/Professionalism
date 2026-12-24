# Professionalism Programme

An interactive induction course about professionalism at work, for City of Wolverhampton College learners from Entry level and ESOL up to HND. Learners choose their sector and level, work through seven short modules and a final check, and get a certificate at the end.

Made by BLT (Business Learning Technology).

## How it works for learners

The course shows one idea per screen, with Back and Next buttons.

It opens on a welcome screen with a Start button. Learners then answer three set-up questions, one per screen: their name, their sector (there are 14) and their level.

Each of the seven modules has about 15 to 18 short screens. A module starts with an introduction (and key words for Entry level to Level 2), then goes through its teaching points one at a time. Along the way there are scenario questions and sorting activities, which give feedback straight away. Each module ends with a 'What you've learned' review of the main points, two quick-check questions, one written response called "Make it yours", and a "Module complete" screen with optional further reading. Level 3 and Level 4 to HND learners also get an optional stretch task. Learners can't move past a question until they've answered it.

The final check has 14 questions, shown one at a time, and the pass mark is 10. Anyone who doesn't pass is shown which modules to look at again, then retakes on a different set of questions.

The certificate appears on screen with a "Print or save as PDF" button. The printout includes the learner's self-ratings and written responses, so tutors can keep it as evidence.

Learners don't download anything. Progress saves in their browser. The whole course takes about 80 minutes.

## Google sign-in

Learners sign in with their college Google account on the first set-up screen, then type their person code. Their name comes from Google. Progress is saved separately for each account, so learners sharing a computer don't see each other's work. The certificate shows the person code and the college email address.

Sign-in stays switched off until two values are added to `js/config.js`. Until then, the course asks learners to type their name instead.

To switch it on:

1. In Google Cloud Console, using the college's Google Workspace, create a project.
2. Set up the OAuth consent screen. Choose Internal so only college accounts can use it.
3. Go to Credentials, create an OAuth client ID of type "Web application", and add `https://techntel4u.github.io` as an authorised JavaScript origin.
4. Put the client ID in `googleClientId` in `js/config.js`.
5. Put the college's student Google domain (without the @) in `allowedDomain`. Anyone signing in with a different account is asked to use their college one.

Sign-in confirms who the learner is on their own device. Saved progress stays in the browser, so it isn't a central record. Completion records can be added later by sending results to a Google Form.

## For tutors

Open tutor.html (https://techntel4u.github.io/Professionalism/tutor.html). It isn't linked from the course because it has all the answers in it, so share the address with tutors only. Anyone who has the address can open it. It explains how the course works and lists the level tasks, the activity and quick-check answers, both sets of final-check answers, the video scripts and the sector standards. Pick a sector and level at the top to see those examples. You can print the guide or download it as a Markdown file.

The top of the guide lists the local details learners are told to ask you for: how to report an absence, the safeguarding contact, student support and IT help.

## Folders and files

```
index.html          the course
tutor.html          the tutor guide
css/styles.css      styling for screen, dark mode and print
js/config.js        Google sign-in settings (client ID and college domain)
js/data.js          sectors, levels, module list, written-response prompts, level tasks,
                    quick checks, final-check sets A and B, commitments, links, video scripts
js/modules.js       the screens for each module, in order
js/app.js           the course player: screens, saving, scoring and the certificate
js/tutor.js         builds the tutor guide
assets/images/      illustrations (generated artwork)
assets/audio/       narration clips (MP3)
```

To change the wording, edit js/modules.js for the module screens or js/data.js for everything else. Use straight quotes, and put speech in single quotes.

## Publishing

To publish the course with GitHub Pages, go to Settings, then Pages, choose "Deploy from a branch", pick `main` and the `/ (root)` folder, and save.

## Limits

The course is a static web page, so it can't send results to Moodle or any other college system, and it has no SCORM tracking. Collect learners' printed or PDF certificates as evidence instead. The certificate shows that a learner completed this college programme. It isn't an external qualification.

The skills names follow the Skills Builder Universal Framework. Skills Builder and Skills England haven't endorsed the course.
