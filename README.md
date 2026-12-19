# Professionalism Programme

An interactive induction course on workplace professionalism for City of Wolverhampton College learners, from Entry level and ESOL to HND. Learners pick their sector (14 pathways) and level, then work through seven modules and a final check, and finish with a certificate.

Built by BLT — Business Learning Technology.

## What's in it

- **Seven modules:** what employers mean by professionalism, reliability, communication, presentation and conduct, teamwork and feedback, digital footprint and integrity, and interviewing.
- **Tailored content:** the examples, scenarios and standards change with the learner's sector. The tasks change with their level (key-word support at Entry–Level 2, applied judgement at Level 3, leadership and ethics at Level 4–HND).
- **Activities:** sort-it activities, scenarios, two quick-check questions per module, a reflection and a level-specific task.
- **Final check:** 14 questions with a pass mark of 10. There are two separate question sets (A and B), and neither repeats the quick checks. Answers are only shown after a pass. A learner who doesn't pass is told which modules to revisit, and the retake uses the other set.
- **Certificate and summary:** issued once all modules are complete, the final check is passed, and three pledges are chosen. Learners can download a text summary (reflections, task responses, start and end self-ratings) or a printable certificate.
- **Audio:** three short clips, each with a transcript. They never play on their own.
- **No login:** progress saves in the learner's own browser on that device. Nothing is sent anywhere.

Timing: about 90 minutes in total. Most learners will do it over two or three sittings.

## Folder layout

```
index.html          the page
css/styles.css      all styling (light and dark mode)
js/data.js          course content: sectors, levels, module list, level tasks,
                    quick checks, final-check sets A and B, pledges, links,
                    video scripts, tutor notes
js/modules.js       the text and activities for each module page
js/app.js           how the course works: saving, scoring, certificate, tutor pack
assets/images/      illustrations (generated artwork)
assets/audio/       narration clips (MP3)
```

To change wording, questions or links, edit `js/data.js` or `js/modules.js`. You don't need to touch `app.js`.

## Running it

Open `index.html` in a browser. To host it, turn on GitHub Pages for this repository (Settings → Pages → Deploy from branch → `main`, folder `/`).

## For tutors

- **Tutor content pack:** the "Download tutor content pack" button on the welcome page saves a Markdown file. It holds the full module text, all three level versions, the activity and quick-check answers, both final-check answer keys, the sector standards and the video scripts.
- **Tutor view:** add `?tutor=1` to the end of the page address to see each module's video storyboard and script in place. Learners don't see them.
- **Local details:** the absence-reporting route, safeguarding contact, student support and IT help are deliberately left for tutors to give learners. The course never guesses them.

## Limits

This is a static page, so it can't report to Moodle or the college's systems. It has no SCORM tracking and no way to verify a certificate. Collect learners' downloaded summaries as evidence. The certificate records completion of this college programme only. It is not externally accredited.

Essential-skills labels follow Skills Builder Universal Framework naming. The course is not endorsed by Skills Builder or Skills England.
