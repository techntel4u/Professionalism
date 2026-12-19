# Professionalism Programme

An interactive induction course on workplace professionalism for City of Wolverhampton College learners, from Entry level and ESOL to HND. Learners pick their sector (14 pathways) and level, then work through seven modules and a final check, and finish with a certificate.

Built by BLT — Business Learning Technology.

## How it works for a learner

The course is bite-sized: **one idea per screen**, with Back and Next.

1. **Welcome screen** with a single "Start course" button.
2. **Set-up, one question per screen:** name, sector (14 pathways), level.
3. **Seven modules** of about 15–18 short screens each:
   - an introduction (plus key words for Entry–Level 2)
   - single teaching points ("Habit 1 of 5", "Talking tip 2 of 4"…), one picture or one diagram at a time
   - "Your call" questions and "Try it" activities, one statement at a time with instant feedback
   - two "Check your learning" questions, one per screen
   - "Make it yours": one written response (sentence starters at Entry–Level 2), plus an optional stretch task at Level 3 and above
   - a "Module complete" screen with optional further reading
   Next only appears once a question has been answered, so nobody can skip an activity by accident.
4. **Final check:** 14 questions, one at a time, pass mark 10. Anyone who doesn't pass is shown which modules to revisit, then retakes on a different set of questions.
5. **Certificate** on screen, with one "Print or save as PDF" button. The printout includes self-ratings and written responses as evidence for tutors.

There are no downloads for learners and no login. Progress saves in the learner's browser. About 80 minutes in total.

## For tutors

Open **tutor.html** (linked as "Tutor guide" at the bottom of the course). It shows the course structure, the level tasks, activity and quick-check answers, both final-check answer keys, the video scripts, and the sector standards. Pick a sector and level to see those examples. You can print it or download it as Markdown.

The local details learners are told to ask you for are listed at the top: absence route, safeguarding contact, student support and IT help.

## Folder layout

```
index.html          the course
tutor.html          the tutor guide
css/styles.css      styling (light, dark and print)
js/data.js          sectors, levels, module list, written-response prompts, level tasks,
                    quick checks, final-check sets A and B, commitments, links, video scripts
js/modules.js       the screens for each module, in teaching order
js/app.js           the course player: screens, saving, scoring, certificate
js/tutor.js         builds the tutor guide
assets/images/      illustrations (generated artwork)
assets/audio/       narration clips (MP3)
```

To change wording, edit `js/modules.js` (module screens) or `js/data.js` (everything else).

## Publishing

Turn on GitHub Pages: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.

## Limits

This is a static page, so it can't report to Moodle or the college's systems. It has no SCORM tracking and no way to verify a certificate. Collect learners' downloaded summaries as evidence. The certificate records completion of this college programme only. It is not externally accredited.

Essential-skills labels follow Skills Builder Universal Framework naming. The course is not endorsed by Skills Builder or Skills England.
