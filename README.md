# Professionalism Programme

An interactive induction course on workplace professionalism for City of Wolverhampton College learners, from Entry level and ESOL to HND. Learners pick their sector (14 pathways) and level, then work through seven modules and a final check, and finish with a certificate.

Built by BLT — Business Learning Technology.

## How it works for a learner

1. **Set-up:** name, sector (14 pathways) and level. That's it.
2. **Seven modules**, each a short run of screens with Back and Next, always in the same order:
   - Introduction and what you'll be able to do (plus key words for Entry–Level 2)
   - A few short learning screens, each with one idea
   - "Your call" scenarios and "Try it" activities, with feedback straight away
   - **Check your learning:** two quick questions
   - **Make it yours:** one written response (sentence starters at Entry–Level 2; an optional stretch task at Level 3 and Level 4–HND)
3. **Final check:** 14 questions, one at a time, pass mark 10. Results show at the end. Anyone who doesn't pass is told which modules to look at again, then retakes on a different set of questions.
4. **Certificate:** shown on screen, with one button to print it or save it as a PDF. The printout includes the learner's self-ratings and written responses, so it works as evidence for tutors.

There are no downloads for learners and no login. Progress saves in the learner's browser, so they can stop and come back. The whole course takes about 80 minutes.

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
