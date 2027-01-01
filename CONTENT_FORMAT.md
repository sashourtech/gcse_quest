# How to add content to GCSE Quest

You can add lessons, flashcards, quiz questions and exam questions without writing code. Everything is typed or pasted into the app, checked, previewed and then saved on that device.

| I want to... | Use | Where in the app |
|---|---|---|
| Add my own cards, lessons or questions | A **study pack** (part 1 or 2) | Updates, Study packs |
| Change an exam board, tier, topic list or exam rule | A **curriculum update** (part 3) | Updates, Apply Curriculum Update |
| Change one card's wording | No file needed | Tap "Change or flag this" on the card |
| Build content into the app for good | The files in `js/` (part 4) | GitHub |

**Export a backup first.** Study packs and curriculum updates never change XP, streaks, ratings, finished lessons, scheduled cards or logged mistakes.

---

## 1. Study pack in plain text (easiest)

Each line starts with one symbol. This is a complete, working pack:

```text
pack: Weimar crisis cards
source: Class notes, Year 10
subject: history
# Weimar problems
= The Ruhr crisis of 1923
- In January 1923 French and Belgian troops occupied the Ruhr because Germany had missed reparations payments.
- German workers went on strike. This was called passive resistance.
- The government printed money to pay the strikers, which made hyperinflation much worse.
E Explain one result of the occupation of the Ruhr.
> Name the result: hyperinflation.
> Link it: the government printed money to pay workers who were on strike.
> Say what it led to: prices rose so fast that savings became worthless.
C Which region was occupied in January 1923? | The Ruhr
C What was passive resistance? | Workers refusing to work for the occupying troops
Q Why did French troops enter the Ruhr? | Germany had missed reparations payments | Germany had attacked France | To stop the Nazis | To close the border | They came to take goods in place of money.
X 4 | Describe two problems faced by the German government in 1923.
- The occupation of the Ruhr, which stopped production.
- Hyperinflation, which made savings and wages worthless.
```

| Line starts with | Meaning |
|---|---|
| `pack:` | The pack's title. Needed, once, at the top |
| `source:` | Where it came from. Optional |
| `subject:` | One of the ids in part 5, or a new subject name |
| `#` | A unit (a group of lessons). Optional |
| `=` | A new lesson |
| `-` | A key point in the lesson, or a marking point under an `X` line |
| `E` | The worked example's question |
| `>` | One step of the worked example |
| `C` | A flashcard: `C front \| back` |
| `Q` | A quiz question: `Q question \| right answer \| wrong \| wrong \| wrong \| reason`. The app shuffles the answers |
| `X` | An exam question: `X marks \| question`. Put its marking points underneath |

Cards and questions placed before the first `=` belong to the subject, not to a lesson, so they can be used straight away.

---

## 2. Study pack in JSON (every option)

The smallest pack that works:

```json
{ "type": "gcse-quest-pack", "formatVersion": 1, "id": "my-cards", "title": "My cards", "subjects": [{ "id": "rs", "cards": [{ "front": "What is zakah?", "back": "Giving 2.5% of savings to those in need" }] }] }
```

A pack that uses everything:

```json
{
  "type": "gcse-quest-pack",
  "formatVersion": 1,
  "id": "circle-pack",
  "title": "Circle theorems practice",
  "source": "Class notes",
  "subjects": [
    {
      "id": "maths",
      "lessons": [
        {
          "id": "tangents",
          "title": "Tangents",
          "unit": "Circle theorems",
          "topic": "m-circles",
          "stage": "y11",
          "points": ["A tangent meets a radius at 90 degrees.", "Two tangents from the same point are equal in length."],
          "example": { "q": "A tangent and a radius meet at P. What is the angle?", "steps": ["Use the tangent rule.", "The angle is 90 degrees."] },
          "cards": [{ "id": "c1", "front": "Angle between a tangent and a radius?", "back": "90 degrees" }],
          "questions": [{ "id": "q1", "q": "Two tangents from one point are", "options": ["equal", "parallel", "different lengths", "at right angles"], "answer": 0, "why": "They make two matching right-angled triangles." }]
        }
      ],
      "cards": [{ "id": "extra-1", "front": "What is a chord?", "back": "A straight line joining two points on a circle" }],
      "questions": [{ "id": "quick-1", "q": "The angle in a semicircle is", "options": ["90 degrees", "180 degrees"], "answer": 0, "why": "It stands on a diameter." }],
      "exam": [
        {
          "id": "proof-1",
          "marks": 4,
          "command": "Prove",
          "stage": "y11",
          "topic": "m-circles",
          "q": "Prove that the angle in a semicircle is a right angle.",
          "points": ["Draws the radius to the point on the circle.", "Uses two isosceles triangles.", "Says that the angles add to 180 degrees.", "Shows that the angle is 90 degrees."],
          "hint": "Start by joining the centre to the point on the circle.",
          "bandNote": "Grade 5 answers use the fact. Grade 7 to 9 answers prove it with a reason for each step.",
          "source": "Optional text to read with the question.",
          "model": "An example of a secure answer.",
          "modelTop": "An example of a top answer."
        }
      ]
    }
  ]
}
```

### Lessons

| Field | Needed? | Rules |
|---|---|---|
| `title` | Yes | Up to 120 characters |
| `points` | Yes | A list with at least one point, each up to 900 characters |
| `id` | No | Small letters, numbers and hyphens, up to 40 characters |
| `unit` | No | A heading for a group of lessons |
| `topic` | No | A topic id from part 5, so the lesson counts towards that topic |
| `stage` | No | `y9`, `y10` or `y11` |
| `example` | No | `q` and a list of `steps` |
| `cards`, `questions` | No | See below |

### Cards

`front` (up to 400 characters) and `back` (up to 600) are needed. `id` is optional.

### Questions

| Field | Needed? | Rules |
|---|---|---|
| `q` | Yes | Up to 600 characters |
| `options` | Yes | 2 to 6 answers, all different |
| `answer` | Yes | The position of the right answer, **counting from 0**. The first option is 0 |
| `why` | No | A one-line reason, shown after answering |

### Exam questions

| Field | Needed? | Rules |
|---|---|---|
| `q` | Yes | Up to 1,500 characters |
| `marks` | Yes | A whole number from 1 to 60 |
| `points` | Yes | Marking points for ticking, at least one |
| `stage` | No | `y9`, `y10` or `y11` (school years, not grades). Left out, it follows the marks: 1 to 3 is Year 9, 4 to 6 is Year 10, 7 or more is Year 11 |
| `command` | No | The command word, such as `State`, `Describe`, `Explain`, `Compare` or `Evaluate` |
| `hint` | No | A sentence starter or a tip about structure |
| `bandNote` | No | How a Grade 5 answer differs from a Grade 7 to 9 answer |
| `topic` | No | A topic id from part 5 |
| `source`, `model`, `modelTop` | No | A text to read, a secure answer and a top answer |

---

## 3. Curriculum update

Use this when school changes something, or each September after checking the official specification.

The smallest update that works:

```json
{ "type": "gcse-quest-curriculum", "formatVersion": 1, "subjects": [{ "id": "maths", "tier": "higher" }] }
```

An update that uses everything:

```json
{
  "type": "gcse-quest-curriculum",
  "formatVersion": 1,
  "label": "September 2027 check",
  "subjects": [
    {
      "id": "maths",
      "name": "Mathematics",
      "board": "AQA",
      "specCode": "8300",
      "tier": "both",
      "versionLabel": "Version 1.0",
      "lastChecked": "2027-09-04",
      "nea": false,
      "notes": [{ "text": "Formulae sheet given in the exam.", "url": "https://www.gov.uk/government/organisations/ofqual", "checked": "2027-09-04" }],
      "links": [{ "label": "Official specification", "url": "https://www.aqa.org.uk/" }],
      "topics": [
        { "id": "m-circles", "tip": "Learn the reasons word for word." },
        { "id": "new-topic", "name": "A topic school has added", "tip": "What a strong answer does." },
        { "id": "m-transform", "archived": true }
      ],
      "questions": [{ "id": "maths-new-1", "q": "What is 7 squared?", "options": ["49", "14"], "answer": 0, "why": "7 times 7.", "archived": false }],
      "archivedUnits": ["geometry-depth"]
    }
  ],
  "changelog": ["Checked against the official page on 4 September 2027."]
}
```

| Field | What it does |
|---|---|
| `tier` | `foundation`, `higher` or `both` |
| `topics` with a known `id` | Changes that topic's name or tip |
| `topics` with a new `id` | Adds a topic |
| `"archived": true` | Hides a topic or question from checklists and practice. Ratings and history are kept. `false` brings it back |
| `archivedUnits` | Hides whole units, such as a History depth study or RS religion your school does not teach. The easy way is the switches on the subject's **Lessons** page |
| `notes` | Exam arrangements, such as formula sheets. Each has the date it was last checked. This list replaces the old one |
| `links` | Quick links. This list replaces the old one |
| `nea` | `true` gives the subject a coursework tab |
| `lessons`, `cards`, `exam` | Also allowed, in the part 2 format. They are saved as a study pack |

---

## 4. Building content into the app (GitHub)

This makes content part of the app for everyone who opens it. It uses the same symbols as part 1, with a few more. The full list is at the top of `js/courses.js`.

A lesson, added to the end of a list in any `js/course-...js` file:

```text
# y10|Unit name|unit-id
= tangents|Tangents|m-circles
- A tangent meets a radius at 90 degrees.
- Two tangents from the same point are equal in length.
- A chord joins two points on the circle.
E A tangent and a radius meet at P. What is the angle?
> Use the tangent rule.
> The angle is 90 degrees.
C Angle between a tangent and a radius?|90 degrees
C What is a chord?|A line joining two points on a circle
C What do two tangents from one point have in common?|They are the same length
Q Two tangents from one point are|equal|parallel|longer|curved|They make matching triangles.
Q A tangent touches a circle|once|twice|never|three times|It only touches the edge.
Q The angle between a tangent and a radius is|90 degrees|45 degrees|180 degrees|60 degrees|This is the tangent rule.
```

An exam question, added inside a `GQAddExam` list in any `js/exam-...js` file. The fields are id, subject, marks, topic, command word and question:

```text
= my-new-1|maths|2|m-circles|State|A tangent meets a radius at P. State the angle between them and give a reason.
- 90 degrees.
- A tangent is at right angles to a radius.
? Name the rule in your reason.
& stage y11
```

Built-in lessons need at least 3 points, 2 example steps, 3 cards and exactly 3 questions. After changing any file:

1. Raise the version name in `sw.js`, `js/core.js` and the `app-version` line of `index.html`. All three must match.
2. If you added lessons or exam questions, raise the numbers in `builtIn` in `js/pack.js`.
3. Commit. If the automatic checks are switched on (see `README.md`), GitHub shows a green tick or a red cross. Otherwise open `test.html` from the live link.

---

## 5. Subject and topic ids

| Subject id | Topic ids |
|---|---|
| `maths` | `m-number` Number skills<br>`m-fractions` Fractions, decimals and percentages<br>`m-powers` Powers, roots, standard form and surds<br>`m-accuracy` Rounding, bounds and units<br>`m-algebra` Algebraic expressions<br>`m-equations` Equations and inequalities<br>`m-sequences` Sequences<br>`m-lines` Straight-line graphs<br>`m-graphs` Curves and real-life graphs<br>`m-ratio` Ratio and proportion<br>`m-percent` Percentage change and growth<br>`m-rates` Speed, density, pressure and rates<br>`m-angles` Angles, polygons and congruence<br>`m-area` Perimeter, area and volume<br>`m-trig` Pythagoras and trigonometry<br>`m-circles` Circle theorems<br>`m-transform` Transformations, constructions and vectors<br>`m-probability` Probability<br>`m-statistics` Statistics |
| `combined-science` | `s-cells` Biology: cells<br>`s-organisation` Biology: organisation<br>`s-infection` Biology: infection and response<br>`s-bioenergetics` Biology: bioenergetics<br>`s-homeostasis` Biology: homeostasis and response<br>`s-inheritance` Biology: inheritance and evolution<br>`s-ecology` Biology: ecology<br>`s-atoms` Chemistry: atoms and the periodic table<br>`s-bonding` Chemistry: bonding and structure<br>`s-quantitative` Chemistry: quantitative chemistry<br>`s-chemical-changes` Chemistry: chemical changes<br>`s-energy-changes` Chemistry: energy changes<br>`s-rates` Chemistry: rates and equilibrium<br>`s-organic` Chemistry: organic chemistry<br>`s-analysis` Chemistry: chemical analysis<br>`s-atmosphere` Chemistry: the atmosphere<br>`s-resources` Chemistry: using resources<br>`s-energy` Physics: energy<br>`s-electricity` Physics: electricity<br>`s-particles` Physics: particle model<br>`s-nuclear` Physics: atomic structure and radiation<br>`s-forces` Physics: forces<br>`s-waves` Physics: waves<br>`s-magnetism` Physics: magnetism |
| `history` | `h-y9` The twentieth century (Year 9)<br>`h-skills` Sources, interpretations and exam craft<br>`h-asia-1` Asia: conflict in Korea<br>`h-asia-2` Asia: escalation in Vietnam<br>`h-asia-3` Asia: the ending of conflict in Vietnam<br>`h-ger-1` Germany: the growth of democracy<br>`h-ger-2` Germany: the Depression and Hitler<br>`h-ger-3` Germany: life under the Nazis<br>`h-eliz-1` Elizabeth: court and Parliament<br>`h-eliz-2` Elizabeth: life in the time<br>`h-eliz-3` Elizabeth: troubles at home and abroad<br>`h-site` Elizabeth: the historic environment<br>`h-health-1` Health: medicine stands still<br>`h-health-2` Health: the beginnings of change<br>`h-health-3` Health: a revolution in medicine<br>`h-health-4` Health: modern medicine |
| `rs` | `r-y9` Buddhism, philosophy and ethics (Year 9)<br>`r-exam` Answering RS questions<br>`r-chr-beliefs-1` Christianity beliefs: God, creation and evil<br>`r-chr-beliefs-2` Christianity beliefs: Jesus, salvation and life after death<br>`r-isl-beliefs-1` Islam beliefs: Allah, prophets and books<br>`r-isl-beliefs-2` Islam beliefs: angels, destiny and life after death<br>`r-existence` The existence of God<br>`r-peace` Religion, peace and conflict<br>`r-chr-practices-1` Christianity practices: worship, sacraments and prayer<br>`r-chr-practices-2` Christianity practices: festivals, church and mission<br>`r-isl-practices-1` Islam practices: worship and the pillars<br>`r-isl-practices-2` Islam practices: festivals, pilgrimage and jihad<br>`r-relationships` Relationships and families<br>`r-dialogue` Dialogue between religious and non-religious views |
| `english-language` | `e-fiction` Reading fiction (Component 1, Section A)<br>`e-creative` Creative writing (Component 1, Section B)<br>`e-accuracy` Vocabulary, sentences and accuracy<br>`e-nonfiction` Reading non-fiction (Component 2, Section A)<br>`e-transactional` Writing for a purpose (Component 2, Section B)<br>`e-spoken` Spoken language |
| `english-literature` | `l-skills` Essay craft and quotations<br>`l-shakespeare` Shakespeare<br>`l-anthology` Poetry anthology<br>`l-modern` Modern prose or drama<br>`l-nineteenth` Nineteenth-century novel<br>`l-unseen` Unseen poetry |

`art-design`, `photography`, `computer-science`, `french`, `spanish` and `business` also exist, with short topic lists. A new subject name in a pack makes a new subject.

---

## 6. What the app checks before it accepts anything

- The file is valid, is under 2 MB and has the right `type` and `formatVersion` 1.
- Every id is simple and used only once in its list. `__proto__`, `constructor` and `prototype` are refused.
- Every question has 2 to 6 different options and an answer that points to one of them.
- Every link starts with `https://`.
- Nothing needed is missing. A mistake is shown with its line or its lesson, and **nothing is saved until it is fixed**.

`test.html` also checks the built-in content: every course has all its lessons, no id is used twice anywhere, every topic and drawing exists, and every link is https.

Please also check these yourself, because a computer cannot:

- The facts are right. Compare them with the textbook, class notes or the exam board's own page.
- British English spelling (colour, centre, analyse, organise).
- School years are written `Year 9`, `Year 10` and `Year 11`. Grades are written `Grade 1` to `Grade 9`.
- No names, school names or other personal details.
- Nothing is copied from a textbook, website or past paper.

---

## 7. A prompt for any free AI chat

Copy this, fill in the first line and attach or paste your class notes. For the full rules, attach this file as well.

```prompt
Subject: ______  Exam board and tier: ______  Topic: ______  School year: ______

Make a GCSE study pack from my notes for a private revision app. Use British English and short, clear sentences.
Reply with ONE plain text block in exactly this format and nothing else:

pack: a short title
subject: the subject id I give you, such as history, maths, rs or combined-science
= lesson title
- one key point (write 4 to 6)
E one worked example question
> one step (write 2 to 4)
C question | answer (write 4 to 6 flashcards)
Q question | right answer | wrong answer 1 | wrong answer 2 | wrong answer 3 | one-line reason (write 3)
X marks | an exam-style question
- one marking point for each mark

Rules:
- Use only my notes and facts you are sure of. If you are not sure, leave it out and list it after the block.
- Wrong answers must be believable but clearly wrong. Only one answer may be right.
- Do not copy exam papers, textbooks or websites.
- Do not use the | sign except where the format shows it.
- Do not use names, bold text, tables or emojis.
- Do not mention learning styles.
```

Paste the reply into **Updates, Study packs** and tap **Preview the pack**. Read it through before you add it: free AI chats make mistakes, and a wrong flashcard is worse than none.
