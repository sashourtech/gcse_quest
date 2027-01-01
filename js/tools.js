/* Practice tools: Skills Gym, Exam Practice, Full Papers, Mixed Review and Explore. app.js supplies the page helpers in c. */
(function (root) {
  'use strict';
  root.GQTools = function (c) {
    var G = root.GQ, MAP = root.GQMap, h = c.h, btn = c.btn, panel = c.panel;
    var gym = null, exam = null, mix = null, filter = {}, more = 8;
    var FOREVER = 4102444800000;
    function P() { return c.P(); }
    function mixUp(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
    function focusOn(id) { setTimeout(function () { var el = document.getElementById(id); if (el) el.focus(); }, 0); }
    function top() { window.scrollTo(0, 0); }
    /* Pays XP up to max times a day per subject. */
    function capped(type, xp, subj, prefix, max) {
      var p = P();
      for (var i = 1; i <= max; i++) { var key = prefix + ':' + c.today() + ':' + i; if (!p.awarded[key]) return c.gain(type, xp, subj, key); }
      return 0;
    }

    /* ---------- Skills Gym ---------- */
    function skills(id) { return root.GQGym[id] || []; }
    function gymTopic(id, skill) { var t = MAP.topics(id).filter(function (x) { return (x.gym || []).indexOf(skill) > -1; })[0]; return t ? t.id : ''; }
    function gymFor(id, topic) { var m = MAP.topics(id).filter(function (x) { return x.id === topic.id; })[0], have = skills(id).map(function (s) { return s[0]; }); return mixUp((m && m.gym || []).filter(function (g) { return have.indexOf(g) > -1; })); }
    /* The year of a skill that has not been taught yet, or '' if it is ready. Finishing a lesson in its topic opens it early. */
    function gymLater(id, skill) {
      var t = MAP.find(gymTopic(id, skill)), st = t && t.when.replace(/[abc]$/, '');
      return t && G.STAGES.indexOf(st) > G.STAGES.indexOf(P().settings.stage) && !t.lessons.some(function (l) { return P().lessons[l]; }) ? st : '';
    }
    function gymMake() {
      var list = skills(gym.subject), pool = list.filter(function (s) { return gym.skill === 'any' ? !gymLater(gym.subject, s[0]) : s[0] === gym.skill; });
      var s = pool[Math.floor(Math.random() * pool.length)] || list[0];
      gym.q = s[2](); gym.now = s[0]; gym.label = s[1]; gym.tier = s[3] && s[3].tier || ''; gym.typed = ''; gym.done = false;
    }
    function gymView(sub) {
      var list = skills(sub.id);
      if (!gym || gym.subject !== sub.id) gym = { subject: sub.id, skill: 'any', q: null, typed: '', done: false, right: 0, total: 0 };
      if (!gym.q) gymMake();
      var choose = c.select([['any', 'Mixed skills (best once you know the basics)']].concat(list.map(function (s) { var later = gymLater(sub.id, s[0]); return [s[0], s[1] + (later ? ' (later)' : '')]; })), gym.skill, function (e) { gym.skill = e.target.value; gymMake(); c.render(); });
      var answer = c.input('text', gym.typed, { id: 'gym-answer', autocomplete: 'off', autocapitalize: 'off', maxlength: 30, oninput: function (e) { gym.typed = e.target.value; } });
      var form = h('form', { onsubmit: function (e) {
        e.preventDefault();
        if (gym.done) return;
        if (!gym.typed.trim()) { c.toast('Type an answer first. A sensible guess is fine.'); return; }
        gym.done = true; gym.ok = root.GQGym.check(gym.q, gym.typed); gym.total++;
        var got = 0;
        if (gym.ok) { gym.right++; got = capped('gym', 2, sub.id, 'gym:' + sub.id, 15); }
        c.practised(sub.id, gymTopic(sub.id, gym.now)); c.save();
        if (got) c.toast('Correct. +' + got + ' XP');
        c.render(); focusOn('gym-next');
      } }, c.field('Your answer', answer), gym.done ? null : h('button', { type: 'submit', class: 'btn primary' }, 'Check'));
      return [panel('Skills Gym', '', h('p', {}, 'New numbers every time, so it never runs out. Work on paper first, then type the answer. 2 XP per correct answer, up to 30 XP a day.'), c.field('Skill', choose, list.some(function (s) { return gymLater(sub.id, s[0]); }) ? 'Skills marked \u201clater\u201d come further on in your plan. Mixed skills leaves them out until you finish a lesson on them, but you can choose one yourself.' : '')),
        panel(gym.label, 'focus', gym.tier ? h('p', { class: 'badge' }, gym.tier + ' tier') : null, h('p', { class: 'big-text pre' }, gym.q.q), form,
          gym.done ? h('div', { role: 'status' }, h('p', {}, h('strong', {}, gym.ok ? '✓ Correct.' : '✗ Not yet. The answer is ' + String(gym.q.show || gym.q.a).replace('-', '−') + '.')), h('ol', {}, gym.q.steps.map(function (s) { return h('li', {}, s); })), gym.ok ? null : h('p', { class: 'muted' }, 'Cover the steps and redo it on paper.'), btn('Next question', function () { gymMake(); c.render(); focusOn('gym-answer'); }, 'primary', { id: 'gym-next' })) : null,
          h('p', { class: 'muted' }, 'This visit: ' + gym.right + ' of ' + gym.total + ' correct.'))];
    }

    /* ---------- exam questions ---------- */
    var PACE = { maths: 1.13, 'combined-science': 1.07, history: 1.43, rs: 0.95, 'english-language': 1.4, 'english-literature': 1.35 };
    var WORDS = {
      State: 'Give a short, clear fact. No explanation needed.', Name: 'Give the name only.', Identify: 'Pick out or name the right thing.', Give: 'A short answer is enough.', List: 'Short, separate points. No explanation needed.',
      Describe: 'Say what happens or what something is like, in detail. No reasons needed.', Outline: 'Give the main points briefly.', Explain: 'Say how or why. Use \u201cbecause\u201d, \u201cso\u201d or \u201cthis means\u201d.',
      Compare: 'Give similarities and differences, side by side.', Analyse: 'Look closely at how the parts work and what they do.', Evaluate: 'Weigh the evidence, then make a judgement you can defend.', Discuss: 'Argue more than one side, then reach a justified view.',
      Calculate: 'Show your working and give the unit.', 'Work out': 'Show your working. Marks are given for method.', Prove: 'Show every step, so nobody can argue with it.', Plan: 'Write a method someone else could follow.', Suggest: 'Use what you know in a new situation.',
      Write: 'Think about audience, purpose and form before you start.', Summarise: 'Bring the main points together in your own words.', Justify: 'Support your answer with evidence.', Determine: 'Use the data given to get the answer.'
    };
    /* A question waits for its own year, and for the year its topic is taught. Finishing a lesson in the topic opens it early. */
    function ownStage(x) { return x.stage || (x.marks <= 3 ? 'y9' : x.marks <= 6 ? 'y10' : 'y11'); }
    function topicStage(x) { var t = x.topic && MAP.find(x.topic); return t ? t.when.replace(/[abc]$/, '') : 'y9'; }
    function stageOf(x) { var a = ownStage(x), b = topicStage(x); return G.STAGES.indexOf(b) > G.STAGES.indexOf(a) ? b : a; }
    function shown(items) {
      var S = P().settings, now = G.STAGES.indexOf(S.stage), begun = {};
      if (S.showAllExam || !items.length) return items;
      c.learned(items[0].subject).forEach(function (l) { begun[l.topic] = true; });
      return items.filter(function (x) { return G.STAGES.indexOf(ownStage(x)) <= now && (begun[x.topic] || G.STAGES.indexOf(topicStage(x)) <= now); });
    }
    function paperName(x) { var set = x.paper && root.GQPapers.practice.filter(function (y) { return y.id === x.paper; })[0]; return set ? set.title : ''; }
    function minutes(x) { return Math.max(2, Math.round(x.minutes || x.marks * (PACE[x.subject] || 1.2))); }
    /* Puts parts (a), (b) and (c) of a question on their own lines. */
    function asked(q) { return / \(b\) /.test(q) ? q.replace(/(\S+) (\([a-h]\)) /g, function (m, word, part) { return /^parts?$/i.test(word) ? m : word + '\n' + part + ' '; }) : q; }
    function sourcesOf(x) { return (x.src ? x.src.split(' ').map(function (i) { return root.GQSources[i]; }).filter(Boolean) : []).concat(x.sources || [], x.source ? [{ title: 'Source', text: x.source }] : []); }
    function sourceBox(s) { return h('blockquote', { class: 'extract' }, h('p', {}, h('strong', {}, s.title)), c.paragraphs(s.text)); }
    function lastTry(id) { return P().attempts.filter(function (a) { return a.id === id; }).slice(-1)[0]; }
    function newExam(x) { return { subject: x.subject, item: x, shown: false, ticks: {}, parts: {}, spag: null, saved: false, start: Date.now() }; }

    function examView(sub) {
      var all = c.examFor(sub.id), items = shown(all), rows = c.topicRows(sub.id);
      if (exam && exam.subject !== sub.id) exam = null;
      if (exam) return examPage(sub);
      var topic = filter[sub.id] || 'all', known = rows.filter(function (r) { return shown(r.exam).length; });
      if (!known.some(function (r) { return r.topic.id === topic; })) topic = 'all';
      var list = items.filter(function (x) { return topic === 'all' || x.topic === topic; });
      function order(x) { var s = P().sched[x.id]; return !s ? 1 : G.isDue(s, c.today()) ? 0 : 2; }
      /* Ready first. Questions that belong to a practice paper come last, so the paper stays fresh for a timed try. */
      list = list.map(function (x, i) { return [x, order(x), x.paper ? 1 : 0, i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2] || a[3] - b[3]; }).map(function (r) { return r[0]; });
      var hidden = all.length - items.length;
      return [panel('Exam Practice', '', h('p', {}, 'Written questions in exam style. They are original practice, not past papers. Answer on screen or on paper, then mark it honestly. 10 XP for each question you write and mark, up to 3 a day.'),
        h('div', { class: 'grid three' }, known.length > 1 ? c.field('Topic', c.select([['all', 'All topics (' + items.length + ')']].concat(known.map(function (r) { return [r.topic.id, r.topic.name + ' (' + shown(r.exam).length + ')']; })), topic, function (e) { filter[sub.id] = e.target.value; more = 8; c.render(); })) : null),
        list.length ? btn('Choose one for me', function () { var ready = list.filter(function (x) { return order(x) < 2; }), own = ready.filter(function (x) { return !x.paper; }); if (own.length) ready = own; if (!ready.length) ready = list; openExam(ready[Math.floor(Math.random() * Math.min(ready.length, 12))]); }, 'primary') : h('p', {}, 'No questions here for ' + G.STAGE_NAMES[P().settings.stage] + ' yet.'),
        P().settings.stage !== 'y11' ? c.check('Show harder questions too' + (hidden > 0 ? ' (' + hidden + ' more)' : ''), P().settings.showAllExam, function (on) { c.update(function () { P().settings.showAllExam = on; }); }) : null),
        list.length ? panel('Questions', '', h('ul', { class: 'plain' }, list.slice(0, more).map(function (x) {
          var s = P().sched[x.id], a = lastTry(x.id), d = P().drafts['exam:' + x.id];
          return h('li', { class: 'block' }, h('p', {}, h('strong', {}, x.marks + (x.marks === 1 ? ' mark' : ' marks') + '. '), x.q.length > 220 ? x.q.slice(0, 200) + '…' : x.q), h('p', { class: 'muted' }, (x.paper ? 'Part of \u201c' + paperName(x) + '\u201d. ' : x.skill ? 'Skill practice. ' : '') + (d ? 'Draft saved. ' : '') + (a ? 'Last mark ' + a.mark + ' of ' + a.max + ' on ' + c.niceDate(a.date) + '.' : s ? 'Last tried ' + s.last + '.' : 'Not tried yet.') + (s && G.isDue(s, c.today()) ? ' Ready to try again.' : '')),
            btn(d ? 'Carry on' : 'Answer this', function () { openExam(x); }, 'small', { 'aria-label': (d ? 'Carry on: ' : 'Answer this: ') + x.q.slice(0, 80) }));
        })), list.length > more ? btn('Show more questions', function () { more += 12; c.render(); }) : null) : null];
    }
    function openExam(x) { exam = newExam(x); c.render(); top(); focusOn('exam-title'); }

    /* The answer box keeps a draft on this device, so nothing is lost if the page closes. */
    function answerBox(x, rows) {
      var key = 'exam:' + x.id, d = P().drafts[key];
      return c.field('Your answer', c.area(d ? d.text : '', { id: 'answer-' + x.id, rows: rows || Math.min(16, 4 + x.marks), maxlength: 9000, oninput: function (e) {
        var p = P(); if (e.target.value.trim()) p.drafts[key] = { text: e.target.value, date: c.today() }; else delete p.drafts[key]; c.saveSoon();
      } }), 'Saved as you type.');
    }
    function draftOf(x) { var d = P().drafts['exam:' + x.id]; return d ? d.text : ''; }
    function questionText(x) {
      return [sourcesOf(x).map(sourceBox), x.diagram ? c.figure({ id: x.diagram, caption: x.caption || '' }) : null, h('p', { class: 'big-text pre' }, asked(x.q)),
        x.command && WORDS[x.command] ? h('p', { class: 'command' }, h('strong', {}, x.command + ': '), WORDS[x.command]) : null];
    }
    /* s holds the marking so far: ticks, a level and mark for each part, and spag. */
    function total(x, s) {
      var scheme = root.GQSchemes[x.scheme], spag = x.spag ? s.spag || 0 : 0, max = x.marks - (x.spag || 0);
      if (scheme) return scheme.parts.every(function (_, i) { return s.parts[i]; }) ? scheme.parts.reduce(function (a, _, i) { return a + s.parts[i].mark; }, 0) + spag : null;
      return Math.min(max, x.points.filter(function (_, i) { return s.ticks[i]; }).length) + spag;
    }
    function marking(x, s, locked, changed) {
      var scheme = root.GQSchemes[x.scheme], max = x.marks - (x.spag || 0);
      return [h('p', {}, scheme ? 'This is marked by level, not point by point. Tick what your answer really does, then choose the level that fits best.' : 'Tick a point only if your words really say it.' + (x.points.length > max ? ' The most you can score is ' + max + '.' : ''), ' These are guides, not an official mark scheme.'),
        h('ul', { class: 'plain' }, x.points.map(function (p, i) {
          return h('li', {}, h('label', { class: 'tick' }, h('input', { type: 'checkbox', checked: !!s.ticks[i], disabled: locked, onchange: function (e) { s.ticks[i] = e.target.checked; changed(); } }), h('span', {}, p)));
        })),
        scheme ? scheme.parts.map(function (part, n) {
          var now = s.parts[n], name = 'level-' + x.id + '-' + n, top = part.levels.reduce(function (a, l) { return Math.max(a, l[1]); }, 0);
          return h('fieldset', { class: 'levels' }, h('legend', {}, part.name ? part.name + ' (out of ' + top + ')' : 'Which level fits best?'), [[0, 0, 'Nothing written, or nothing that answers the question.']].concat(part.levels).map(function (l, i) {
            return h('label', { class: 'tick' }, h('input', { type: 'radio', name: name, checked: !!now && now.level === i, disabled: locked, onchange: function () { s.parts[n] = { level: i, mark: i ? l[0] + Math.floor((l[1] - l[0]) / 2) : 0 }; changed(); } }), h('span', {}, h('strong', {}, i ? 'Level ' + i + ' (' + (l[0] === l[1] ? l[1] : l[0] + ' to ' + l[1]) + '): ' : '0 marks: '), l[2]));
          }), now && now.level && part.levels[now.level - 1][0] !== part.levels[now.level - 1][1] ? c.field('Mark in this level', c.select(range(part.levels[now.level - 1][0], part.levels[now.level - 1][1]), now.mark, function (e) { now.mark = +e.target.value; changed(); }, { disabled: locked }), 'Top of the level if everything fits, bottom if only some does.') : null);
        }) : null,
        x.spag ? c.field('Spelling, punctuation, grammar and key terms (out of ' + x.spag + ')', c.select(range(0, x.spag), s.spag || 0, function (e) { s.spag = +e.target.value; changed(); }, { disabled: locked })) : null];
    }
    function range(a, b) { var out = []; for (var i = a; i <= b; i++) out.push(i); return out; }
    function models(x) {
      return [x.model ? h('details', { class: 'model' }, h('summary', {}, x.modelTop ? 'Model answer: secure, about grade 5' : 'Model answer'), c.paragraphs(x.model)) : null,
        x.modelTop ? h('details', { class: 'model' }, h('summary', {}, 'Model answer: grade 8 or 9'), c.paragraphs(x.modelTop)) : null,
        x.bandNote ? h('p', { class: 'note-line' }, h('strong', {}, 'Grade 5 and grade 7 to 9: '), x.bandNote) : null,
        x.modelTop || x.bandNote ? h('p', { class: 'muted' }, 'Exam boards give grades for a whole exam, not for one answer, so these grade labels are only a guide.') : null,
        x.note ? h('p', { class: 'mynote' }, h('strong', {}, 'My note: '), x.note) : null];
    }
    /* Saves a mark, moves the question on in the review boxes and clears the draft. */
    function record(x, mark, text) {
      var p = P(), t = c.today(), a = { id: x.id, date: t, mark: mark, max: x.marks };
      if (text) a.text = text.slice(0, 9000);
      p.attempts.push(a);
      p.sched[x.id] = G.review(p.sched[x.id], mark / x.marks >= 0.7, t, { exam: root.GQPlan.examDate(p, x.subject) });
      delete p.drafts['exam:' + x.id];
      c.practised(x.subject, x.topic);
    }
    function examPage(sub) {
      var x = exam.item, score = total(x, exam), S = P().settings, paced = S.showTimer && !exam.shown;
      return [btn('← All exam questions', function () { exam = null; c.saveNow(); c.render(); top(); }),
        h('section', { class: 'panel focus' }, h('div', { class: 'strip dots', 'aria-hidden': 'true' }), h('h2', { id: 'exam-title', tabindex: -1 }, x.marks + '-mark question'),
          questionText(x), x.hint ? h('details', {}, h('summary', {}, 'Need a way in?'), h('p', {}, x.hint)) : null,
          x.skill ? h('p', { class: 'muted' }, 'Skill practice: shorter than the question on the real paper.') : null, x.paper && !exam.shown ? h('p', { class: 'muted' }, 'This is part of \u201c' + paperName(x) + '\u201d. Leave it if you plan to do that paper under timed conditions.') : null,
          h('p', { class: 'muted' }, 'In the real exam this gets about ' + c.plural(minutes(x), 'minute') + '. ' + (x.marks >= 8 ? 'Plan for two or three of them.' : ''), paced ? h('span', {}, ' Time so far: ', h('strong', { id: 'pace', role: 'timer', 'data-start': exam.start }, '00:00')) : null),
          answerBox(x),
          exam.shown ? null : h('div', { class: 'row' }, btn('Show marking points', function () { if (draftOf(x).trim().length < 12) { c.toast('Write your answer first, or choose \u201cI wrote it on paper\u201d.'); return; } reveal(); }, 'primary'), btn('I wrote it on paper', function () { exam.paper = true; reveal(); }))),
        exam.shown ? panel('Mark it', '', marking(x, exam, exam.saved, c.render),
          h('p', {}, h('strong', {}, score === null ? 'Choose a level to get your mark.' : 'Your mark: about ' + score + ' of ' + x.marks)),
          exam.saved ? h('p', { role: 'status' }, 'Saved. Now add one point you missed to your answer, in another colour on paper.')
            : btn('Save my mark', function () {
              if (score === null) { c.toast('Choose a level first.'); return; }
              var text = exam.paper ? '' : draftOf(x);
              c.update(function () {
                var p = P(), key = 'exam:' + x.id + ':' + c.today(), got = p.awarded[key] ? 0 : capped('exam', 10, sub.id, 'exam-day', 3);
                record(x, score, text); p.awarded[key] = c.today(); exam.saved = true;
                c.toast(got ? 'Saved. +' + got + ' XP' : 'Saved.');
              });
            }, 'primary'),
          models(x), exam.saved ? c.extras.lostMarks(x, exam) : null, c.extras.editor(x, 'exam'),
          exam.saved ? h('div', { class: 'row' }, btn('Another question', function () { var next = mixUp(shown(c.examFor(sub.id)).filter(function (y) { return y.id !== x.id && (!P().sched[y.id] || G.isDue(P().sched[y.id], c.today())); }))[0]; if (next) openExam(next); else { exam = null; c.render(); } }, 'primary')) : null) : null];
      function reveal() { exam.shown = true; c.saveNow(); c.render(); }
    }
    setInterval(function () { var el = document.getElementById('pace'); if (el) el.textContent = c.clock(Math.floor((Date.now() - +el.getAttribute('data-start')) / 1000)); }, 1000);

    /* ---------- full papers ---------- */
    function paperItems(id) {
      var set = root.GQPapers.practice.filter(function (x) { return x.id === id; })[0];
      return set ? c.examFor(set.subject).filter(function (x) { return x.paper === id; }) : [];
    }
    function papersView(sub) {
      var p = P(), run = p.run && p.run.kind === 'paper' ? p.run : null, papers = root.GQPapers.list.filter(function (x) { return x.subject === sub.id; }), sets = root.GQPapers.practice.filter(function (x) { return x.subject === sub.id && paperItems(x.id).length; });
      var now = run && root.GQPapers.practice.filter(function (x) { return x.id === run.paper; })[0];
      if (now && now.subject === sub.id && paperItems(now.id).length) return run.marking ? markPaper(now, run) : writePaper(now, run);
      return [panel('Your real papers', '', h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Real exam papers' }, h('table', { class: 'narrow' }, h('thead', {}, h('tr', {}, ['Paper', 'Time', 'Marks', 'What is in it'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', {}, papers.map(function (x) { return h('tr', {}, h('th', { scope: 'row' }, x.name), h('td', {}, hours(x.minutes)), h('td', {}, x.marks), h('td', {}, x.sections.map(function (s) { return s.name; }).join('. '))); })))),
        h('p', { class: 'muted' }, 'Checked ' + c.niceDate(root.GQPapers.checked) + '. Confirm each September in Updates.'), h('div', { class: 'row' }, papers[0] && papers[0].url ? c.link('Official past papers and mark schemes', papers[0].url) : null, btn('Log a paper you have done', function () { c.go('study', sub.id, 'mocks'); }))),
        sets.length ? panel('Practice papers', '', h('p', {}, 'Written for this app in the real format. Use them to learn the timing, then move on to official past papers.'),
          run ? h('p', { class: 'note-line' }, 'You have another paper open in ' + ((c.subject(run.subject) || {}).name || 'another subject') + '. Starting one here closes it, but keeps your written answers.') : null,
          h('ul', { class: 'plain' }, sets.map(function (x) {
            var items = paperItems(x.id), last = p.mocks.filter(function (m) { return m.paper === x.title; }).slice(-1)[0];
            var marks = items.reduce(function (a, y) { return a + y.marks; }, 0);
            return h('li', { class: 'block' }, h('h3', {}, x.title), h('p', { class: 'muted' }, c.plural(items.length, 'question') + ', ' + marks + ' marks, ' + x.minutes + ' minutes.' + (x.about ? ' ' + x.about : '') + (last ? ' Last mark: ' + last.raw + ' of ' + last.max + ' on ' + c.niceDate(last.date) + '.' : '')),
              h('div', { class: 'row' }, btn('Start with the clock', function () { begin(x, true); }, 'primary', { 'aria-label': 'Start with the clock: ' + x.title }), btn('Start without a clock', function () { begin(x, false); }, '', { 'aria-label': 'Start without a clock: ' + x.title }), btn('Print it', function () { c.printNode(paperSheet(x)); }, '', { 'aria-label': 'Print it: ' + x.title })));
          }))) : null];
      function begin(x, timed) { c.startRun({ kind: 'paper', end: timed ? Date.now() + x.minutes * 60000 : FOREVER, subject: sub.id, paper: x.id, marks: {}, xp: 0 }); top(); }
    }
    function hours(m) { return (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60 ? m % 60 + ' min' : '') || '0'; }
    /* Prints each shared text once, just before the first question that uses it. */
    function withTexts(items, draw) {
      var seen = {};
      return items.map(function (x, i) {
        var fresh = sourcesOf(x).filter(function (s) { if (seen[s.title + s.text.slice(0, 40)]) return false; seen[s.title + s.text.slice(0, 40)] = true; return true; });
        return draw(x, i, fresh);
      });
    }
    function writePaper(set, run) {
      var items = paperItems(set.id), timed = run.end < FOREVER;
      return [btn('← Leave this paper', function () { c.ask('Leave this paper? Your written answers are kept as drafts.', 'Leave', function () { c.startRun(null); }); }),
        panel(set.title, '', timed ? h('p', { class: 'clock small', id: 'clock', role: 'timer' }, run.done ? 'Time is up' : c.clock(c.timeLeft())) : null, h('p', {}, set.minutes + ' minutes in the real exam. Answer here or on paper. ' + (set.rules || 'Answer every question.')), h('p', { class: 'muted' }, 'Everything you type is saved as you go.')),
        withTexts(items, function (x, i, fresh) {
          return h('section', { class: 'panel' }, h('h3', {}, 'Question ' + (i + 1), h('span', { class: 'muted' }, ' [' + x.marks + ' marks' + (x.spag ? ', including ' + x.spag + ' for spelling, punctuation and grammar' : '') + ', about ' + minutes(x) + ' minutes]')), fresh.map(sourceBox), x.diagram ? c.figure({ id: x.diagram, caption: x.caption || '' }) : null, h('p', { class: 'big-text pre' }, asked(x.q)), answerBox(x, Math.min(12, 3 + x.marks)));
        }),
        panel('Finished?', '', btn('Finish and mark it', function () { c.saveNow(); c.update(function () { run.marking = true; run.end = FOREVER; run.done = false; }); top(); }, 'primary'))];
    }
    var work = {};
    function markPaper(set, run) {
      var items = paperItems(set.id), i = 0;
      while (i < items.length && run.marks[items[i].id] !== undefined) i++;
      var max = items.reduce(function (a, x) { return a + x.marks; }, 0), got = items.reduce(function (a, x) { return a + (run.marks[x.id] || 0); }, 0);
      if (i >= items.length) {
        return [panel('Paper marked', 'scoreboard', h('p', { class: 'big' }, got + ' of ' + max), h('p', {}, Math.round(got / max * 100) + '%. This is practice marked by you, so treat it as a guide.'),
          h('ul', {}, items.map(function (x, n) { return h('li', {}, 'Question ' + (n + 1) + ': ' + run.marks[x.id] + ' of ' + x.marks); })),
          btn('Save this result', function () {
            c.update(function () {
              var p = P(), t = c.today(), sub = c.subject(set.subject);
              items.forEach(function (x) { record(x, run.marks[x.id], draftOf(x)); });
              p.mocks.push({ id: c.uid('m'), subject: set.subject, date: t, grade: null, target: null, raw: got, max: max, paper: set.title, board: sub.board || '' });
              if (set.section) p.focus['paper:' + set.section] = t;
              var xp = c.gain('paper', 40, set.subject, 'paper:' + t); c.award('first-paper'); p.run = null; work = {};
              c.toast(xp ? 'Saved. +' + xp + ' XP' : 'Saved.');
            });
            c.go('study', set.subject, 'mocks');
          }, 'primary'))];
      }
      var x = items[i], s = work[x.id] = work[x.id] || { ticks: {}, parts: {}, spag: null }, score = total(x, s), text = draftOf(x);
      return [btn('← Back to writing', function () { c.update(function () { delete run.marking; }); }),
        panel('Mark question ' + (i + 1) + ' of ' + items.length, 'focus', h('p', { class: 'big-text pre' }, asked(x.q)), text ? h('details', { open: true }, h('summary', {}, 'Your answer'), h('p', { class: 'pre' }, text)) : h('p', { class: 'muted' }, 'Nothing typed. Mark what you wrote on paper.'),
          marking(x, s, false, c.render), models(x),
          h('p', {}, h('strong', {}, score === null ? 'Choose a level to get your mark.' : 'Your mark: about ' + score + ' of ' + x.marks)),
          btn('Save and go on', function () { if (score === null) { c.toast('Choose a level first.'); return; } c.update(function () { run.marks[x.id] = score; }); top(); }, 'primary'))];
    }
    function paperSheet(set) {
      return h('div', { class: 'sheet' }, h('h1', {}, set.title), h('p', {}, set.minutes + ' minutes. ' + (set.rules || 'Answer every question.')), withTexts(paperItems(set.id), function (x, i, fresh) {
        return h('div', { class: 'sheet-block' }, fresh.map(function (s) { return h('div', { class: 'sheet-text' }, h('p', {}, h('strong', {}, s.title)), c.paragraphs(s.text)); }), h('p', { class: 'pre' }, h('strong', {}, (i + 1) + '. '), asked(x.q), h('strong', {}, '  [' + x.marks + '\u00a0' + (x.marks === 1 ? 'mark' : 'marks') + ']')));
      }));
    }

    /* ---------- Mixed Review ---------- */
    function mixPool(sub, topic) {
      var all = c.questionsFor(sub.id);
      if (!topic) return all;
      var ids = {}; c.topicRows(sub.id).forEach(function (r) { if (r.topic.id === topic) r.lessons.forEach(function (l) { l.questions.forEach(function (q) { ids[q.id] = true; }); }); });
      return all.filter(function (q) { return ids[q.id]; });
    }
    function mixStart(sub, topic) {
      var p = P(), t = c.today(), all = mixPool(sub, topic), wrong = {};
      p.errors.forEach(function (e) { if (!e.fixed && e.subject === sub.id) wrong[e.what] = true; });
      function rank(q) { var s = p.sched[q.id]; return (p.settings.errorsInMix && wrong[q.q] ? -2 : 0) + (!s ? 1 : G.isDue(s, t) ? 0 : 2); }
      var qs = mixUp(all).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 8);
      var warm = p.settings.errorsInMix && !topic ? p.errors.filter(function (e) { return e.subject === sub.id && !e.fixed && e.rule; }).slice(-2) : [];
      mix = { subject: sub.id, topic: topic || '', qs: mixUp(qs).map(c.shuffled), i: 0, pick: null, sure: null, right: 0, traps: [], warm: warm, open: {} };
      c.render();
    }
    function mixView(sub) {
      if (mix && mix.subject !== sub.id) mix = null;
      if (!mix) {
        var all = c.questionsFor(sub.id), rows = c.topicRows(sub.id).filter(function (r) { return r.strength.done; }), pick = c.select([['', 'All topics, jumbled (best for exams)']].concat(rows.map(function (r) { return [r.topic.id, r.topic.name]; })), '', function () {});
        return [panel('Mixed Review', '', h('p', {}, 'Up to 8 questions jumbled from the lessons you have finished, with ones you missed coming back sooner. Say how sure you are. 3 XP per correct answer, up to 30 XP a day.'),
          h('p', {}, c.learned(sub.id).length + ' lessons finished, ' + all.length + ' questions in the mix.'), rows.length > 1 ? c.field('Topic', pick) : null,
          all.length ? btn('Start review', function () { mixStart(sub, pick.value); }, 'primary') : h('p', {}, 'Finish a lesson first, then come back.'))];
      }
      if (mix.warm.length) {
        var e = mix.warm[0], seen = mix.open[e.id];
        return [panel('Warm-up: a mistake to beat', 'focus', h('p', { class: 'big-text' }, e.what), seen ? [h('p', {}, h('strong', {}, 'Your Next Time Rule: '), e.rule), h('div', { class: 'row' }, btn('I can do this now', function () { c.update(function () { e.fixed = true; c.gain('retest', 10, sub.id, 'fix:' + e.id); c.award('error-fix'); mix.warm.shift(); }); }, 'primary'), btn('Keep it on the list', function () { mix.warm.shift(); c.render(); }))]
          : btn('Say your Next Time Rule, then reveal', function () { mix.open[e.id] = true; c.render(); }, 'primary'))];
      }
      if (mix.i >= mix.qs.length) {
        return [panel('Review done', 'scoreboard', h('p', { class: 'big' }, mix.right + ' of ' + mix.qs.length),
          mix.traps.length ? [h('h3', {}, 'Sure but wrong: fix these first'), h('ul', {}, mix.traps.map(function (q) { return h('li', {}, q.q + ' Answer: ' + q.options[q.answer] + '.'); }))] : h('p', {}, 'No confident mistakes this time.'),
          h('div', { class: 'row' }, btn('Go again', function () { mixStart(sub, mix.topic); }, 'primary'), btn('Open Tactical Review', function () { mix = null; c.go('study', sub.id, 'errors'); })))];
      }
      var q = mix.qs[mix.i];
      function check(sure) {
        if (mix.pick === null) { c.toast('Choose an answer first.'); return; }
        mix.sure = sure; var ok = mix.pick === q.answer, p = P(), t = c.today();
        p.sched[q.id] = G.review(p.sched[q.id], ok, t, { sure: sure, exam: root.GQPlan.examDate(p, sub.id) });
        if (ok) { mix.right++; if (!p.awarded['mixq:' + q.id + ':' + t]) { p.awarded['mixq:' + q.id + ':' + t] = t; capped('mix', 3, sub.id, 'mix:' + sub.id, 10); } if (sure) p.errors.forEach(function (e) { if (e.what === q.q) e.fixed = true; }); }
        else if (sure) mix.traps.push(q);
        var l = c.lessonList(sub.id).filter(function (y) { return y.questions.some(function (z) { return z.id === q.id; }); })[0];
        c.practised(sub.id, l && l.topic);
        c.save(); c.render(); focusOn('mix-next');
      }
      var done = mix.sure !== null;
      return [panel('Question ' + (mix.i + 1) + ' of ' + mix.qs.length, 'focus', h('p', { class: 'big-text' }, q.q),
        h('div', { class: 'options' }, q.options.map(function (o, i) {
          var mark = done ? (i === q.answer ? '✓ ' : i === mix.pick ? '✗ ' : '') : (i === mix.pick ? '● ' : '');
          return btn(mark + o, function () { if (!done) { mix.pick = i; c.render(); } }, i === mix.pick ? 'primary' : '', { 'aria-pressed': String(i === mix.pick) });
        })),
        done ? h('div', { role: 'status' }, h('p', {}, h('strong', {}, mix.pick === q.answer ? (mix.sure ? 'Correct, and you knew it.' : 'Correct. You knew more than you thought.') : (mix.sure ? 'Not this one, though you felt sure. Worth a careful look.' : 'Not yet. Now you know what to revisit.'))), q.why ? h('p', {}, q.why) : null, q.note ? h('p', { class: 'mynote' }, h('strong', {}, 'My note: '), q.note) : null,
          btn('Next', function () { mix.i++; mix.pick = null; mix.sure = null; c.render(); }, 'primary', { id: 'mix-next' }), c.extras.editor(q, 'question'))
          : h('div', { class: 'row' }, btn('Check: I am sure', function () { check(true); }), btn('Check: I am not sure', function () { check(false); })),
        btn('Leave review', function () { mix = null; c.render(); }))];
    }

    /* ---------- Explore ---------- */
    function exploreView(sub) {
      var e = root.GQExplore[sub.id], rows = MAP.topics(sub.id).filter(function (t) { return (t.links || []).length; });
      return [panel('Go further', '', h('p', {}, 'These open outside the app. Try one for 15 minutes, then close it and write three things you learned.'),
        h('ul', { class: 'plain' }, e.links.map(function (l) { return h('li', { class: 'block' }, c.link(l[0], l[1]), h('p', { class: 'muted' }, l[2])); }))),
        rows.length ? panel('Free practice by topic', '', h('p', { class: 'muted' }, 'Other websites, with their own privacy rules. Some show adverts, which are marked.'), rows.map(function (t) { return c.fold('links:' + t.id, t.name, c.plural(t.links.length, 'link'), false, function () { return c.extras.linkList(t.links); }); })) : null,
        e.order ? panel('Likely topic order', '', h('p', { class: 'muted' }, 'From last year\u2019s school options booklet. It may change, so check with your teacher. The weekly plan follows it.'), h('ul', {}, e.order.map(function (o) { return h('li', {}, o); }))) : null];
    }

    return {
      reset: function () { gym = null; exam = null; mix = null; work = {}; filter = {}; },
      has: function (tool, id) {
        if (tool === 'gym') return skills(id).length > 0;
        if (tool === 'exam') return c.examFor(id).length > 0;
        if (tool === 'papers') return root.GQPapers.list.some(function (x) { return x.subject === id; });
        if (tool === 'mix') return c.questionsFor(id).length > 0 || !!root.GQLessons[id];
        if (tool === 'links') return !!root.GQExplore[id];
        return true;
      },
      shown: shown, stageOf: stageOf, gymFor: gymFor, openExam: openExam,
      openGym: function (id, skill) { gym = { subject: id, skill: skill, q: null, typed: '', done: false, right: 0, total: 0 }; c.render(); top(); },
      openMix: function (id, topic) { mixStart(c.subject(id), topic); top(); },
      views: { gym: gymView, exam: examView, papers: papersView, mix: mixView, links: exploreView }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
