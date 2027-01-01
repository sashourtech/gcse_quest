# GCSE Quest

A private GCSE planner and revision app for an iPad, from Year 9 to the last exam in Year 11. No logins, no adverts, no tracking and no automatically loaded external files. Explore links open separate websites only when tapped.

Everything typed into the app stays in the browser on that device.

## Which file do I double-click?

- **test.html** runs the checks. Everything should be green.
- **index.html** opens the app on a Windows PC to look around. Offline use only works from the live link.

Unzip the folder first (right-click, Extract All). No installation or admin rights are needed.

## Moving to version 6

This works from version 4 or version 5.

1. On the iPad, open the app and tap **Export Backup (.json)**. Choose **Save to Files**.
2. On GitHub, open the repository, choose **Add file**, then **Upload files**.
3. Drag in **everything inside** the unzipped folder: the `css`, `icons`, `js` and `scripts` folders and all the separate files. Then **Commit changes**.
4. Wait ten minutes, then open the app on the iPad while online. From version 4 it changes straight away. From version 5 it says **Update ready**: tap **Refresh now**. Leave it open for a minute so it can save itself for offline use.

XP, streaks, ratings, finished lessons, scheduled cards, mistakes and settings carry over. The web address and the Home Screen icon stay the same.

Version 6 switches on two set texts, A Christmas Carol and Macbeth. Nothing is switched on if another text of the same kind is already in use, and anything switched off stays off.

## Put it on the iPad

1. Open the live link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**.
3. Switch on **Open as Web App**, then tap **Add**.
4. Always open it from the Home Screen icon, then tap **Start Fresh** to clear the demo.

Add it before entering real progress: the Home Screen app keeps a separate save from Safari. Open it once while online so it can be saved for offline use.

## A normal day

**Home** shows three things: the flashcards that are due, the next lesson and one weak topic. That is enough. Everything else is optional.

- **Learn**: Lessons and Explore (free outside websites, matched to each topic).
- **Practise**: Mixed Review, Skills Gym (maths and science), Exam Practice, Full Papers, Rival Match and Creative Quest.
- **Remember**: Flashcards, Recall and Timer.
- **Track**: the topic checklist, mistakes, mocks and past papers, and coursework.

## Settings that grow with the student

Find these in **Guide, Settings** unless another place is named.

- **School year (Year 9, Year 10, Year 11).** Year 9 shows short questions of 1 to 3 marks. Year 10 adds 4 to 6 marks. Year 11 adds long questions and timed papers. A switch shows everything early. The app asks each September and never hides finished work. School years are not grades: grades use the 1 to 9 scale.
- **Flashcards a day.** 20 to begin with, from 10 to 60, or no limit. The most overdue and least certain cards come first. Gaps grow through 1, 2, 4, 7, 14, 30, 60 and 120 days, and shrink again as exams get close.
- **Holiday Pause.** In **Home, All dates and breaks**, plan a holiday, illness or rest. The streak is safe and no Standby Passes are used.
- **Dates.** Add mocks, coursework deadlines and each exam paper in the same place.
- **Hide the Options tab** once choices are made. It can come back at any time.
- **Colours.** Paper or Night Ink, Calm Mode, and Ink Blue, Sage or Warm Plum. All meet WCAG AA contrast.

## Records

- **Coursework portfolio** (Art and Design, Photography): AO1 to AO4 progress, artist notes, shoot lists and teacher feedback. Words only. Keep pictures in Photos.
- **Mocks and past papers**: marks, tier, date, and a grade if school gives a boundary. The app never invents grade boundaries. Lost marks can go straight to the mistakes list.
- **Mistakes**: shows the three most common causes and brings unfixed ones back in Mixed Review.
- **Own wording**: tap **Change or flag this** on any card or question to use a teacher's explanation. **Reset** brings the built-in wording back.
- **Printing**: a one-page sheet for each subject, and a weekly recap in Parent View.

## Back up safely

- Tap **Export Backup (.json)** before every September update and at least every two weeks. The app reminds you after 14 days. Choose **Save to Files** and keep a copy somewhere other than the iPad.
- **Restore Backup (.json)** shows the backup's date and XP, and asks before replacing anything.
- The app asks the browser to protect its storage (`navigator.storage.persist()`). The browser can refuse, so this does not replace a backup.
- Do not delete the Home Screen icon or clear Safari data without a recent backup.
- Backups contain whatever has been typed, so avoid names and school details.

## Every September

1. Export a backup and keep the old ones.
2. Ask the school for each subject's exam board, specification code, tier, set texts and History or RS options.
3. In **Updates**, check each specification on the official exam board site, then tap **Checked today**.
4. In each subject, open **Learn, Lessons**. Under **My set texts** (English Literature) check that the right texts are on. A Christmas Carol and Macbeth are on to begin with, and the modern play is not chosen yet. Under **Units school does not teach** switch off anything that is not on the course.
5. Check the exam arrangements again, such as formula sheets. The 2029 rules could still change.
6. Move the school year up.

## Growing GCSE Quest through 2029 for free

- **Add content without code.** Paste a study pack into **Updates, Study packs**. `CONTENT_FORMAT.md` has the format, examples and a prompt for any free AI chat. Check the facts before you add a pack.
- **Edit files in GitHub's own editor.** Open a file, tap the pencil, change it and commit. If the automatic checks are switched on (see below), GitHub runs them by itself: a green tick means it is safe to use, and a red cross says what is wrong.
- **Raise the version** in `sw.js`, `js/core.js` and `index.html` after any change to the files, so the iPad fetches the new copy. All three must match.
- **Keep older backups** from before each September update.

## The checks

- `test.html` tests the scoring, scheduling, backups, updates and content. Opened as a file, it skips five checks that need a web address.
- To run all of them on a computer with Python, open a terminal in this folder, type `python3 -m http.server` and visit `http://localhost:8000/test.html`.
- `node scripts/check-repo.js` checks that the files agree with each other. It needs Node.js but no installs.
- `.github/workflows/test.yml` runs both on GitHub after every change.

None of this is needed to use the app.

### Switch on the automatic checks (once)

GitHub's upload page leaves out folders that start with a dot, so this one file has to be added by hand.

1. In the unzipped folder, open `.github`, then `workflows`. Right-click `test.yml`, choose **Open with, Notepad**, then select everything and copy it.
2. On GitHub, choose **Add file**, then **Create new file**.
3. In the name box type `.github/workflows/test.yml`. Each `/` makes a folder.
4. Paste into the large box, then **Commit changes**.
5. Open the **Actions** tab. A green tick means all is well.

## Icons

- `icons/apple-touch-icon.png` is a solid 180 by 180 image, used on the iPad Home Screen.
- `icons/icon-512-maskable.png` has the artwork inside the safe area on a solid background, so Android can crop it to any shape.

## About the content

The lessons, flashcards, questions, marking points and model answers are original study material. **No subject teacher has checked them.** They follow the specifications for AQA Maths, Combined Science Trilogy and History, OCR Religious Studies, and Eduqas English Language and English Literature.

- In January 2027 the marking levels, long answers and exam lessons for RS and History were compared with the mark schemes and examiners' reports that OCR and AQA publish, and corrected where they differed.
- Grades are given for a whole exam, not for one answer. Labels such as "grade 8 or 9" are only a guide.
- The Elizabethan site for exams in summer 2029 is Burghley's Almshouses in Stamford: https://www.aqa.org.uk/aqa-news/autumn-2026-history-subject-update . AQA's own pack is due in September 2027. Use its facts first when it arrives.
- Practice papers are written in the style of each board. They are not past papers.
- Model answers show one good way to answer, not the only way.
- Short quotations come from texts that are out of copyright, or are brief quotations for study.
- Countdown dates are estimates until you edit them.
- Outside links were checked between 31 December 2026 and 1 January 2027. They are separate websites with their own privacy rules, and some charge for extra parts.

## Trusted official links

- Curriculum announcement: https://www.gov.uk/government/news/new-curriculum-will-make-school-unmissable
- National curriculum: https://www.gov.uk/national-curriculum
- Ofqual: https://www.gov.uk/government/organisations/ofqual
- Formulae and equation sheets: https://www.gov.uk/government/consultations/proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses/outcome/decisions-proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses
- French and Spanish content: https://www.gov.uk/government/publications/gcse-french-german-and-spanish-subject-content
- National Careers Service: https://nationalcareers.service.gov.uk/
- Past papers: https://www.aqa.org.uk/find-past-papers-and-mark-schemes , https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html , https://www.ocr.org.uk/qualifications/past-paper-finder/ , https://www.eduqas.co.uk/home/past-papers-and-mark-schemes/
