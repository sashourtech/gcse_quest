/* Record-keeping screens: mistakes, papers log, coursework, dates and breaks, study packs, edits and printed sheets. */
(function (root) {
  'use strict';
  root.GQExtras = function (c) {
    var G = root.GQ, MAP = root.GQMap, PL = root.GQPlan, h = c.h, btn = c.btn, panel = c.panel, field = c.field;
    function P() { return c.P(); }
    function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }

    /* ---------- change or flag a card or question. The built-in wording is never altered. ---------- */
    var PARTS = { card: [['front', 'Front'], ['back', 'Back']], question: [['q', 'Question'], ['why', 'Reason']], exam: [['q', 'Question']] };
    function editor(item, kind) {
      var p = P(), id = item.id, base = item.base || item, e = p.edits[id];
      if (p.customCards.some(function (x) { return x.id === id; }) || p.customQuestions.some(function (x) { return x.id === id; })) return null;
      return h('details', { class: 'editor' }, h('summary', {}, e ? (e.verification === 'teacher-checked' ? 'Teacher checked. Change it' : 'Changed by you. Change it') : 'Change or flag this'), (function () {
        var boxes = PARTS[kind].map(function (k) { return [k[0], c.area(item[k[0]] || '', { rows: 2, maxlength: 1200 }), k[1]]; }), note = c.area(e && e.note || '', { rows: 2, maxlength: 1200 }), ok = h('input', { type: 'checkbox', checked: !!e && e.verification === 'teacher-checked' });
        return [h('p', { class: 'muted' }, 'If a teacher explains this differently, put it in your words. Your version is kept when the app updates.'), boxes.map(function (b) { return field(b[2], b[1]); }), field('My note', note), h('label', { class: 'check' }, ok, h('span', {}, 'A teacher has checked this')),
          h('div', { class: 'row' }, btn('Save my version', function () {
            var x = { kind: kind, verification: ok.checked ? 'teacher-checked' : 'draft', date: c.today() };
            boxes.forEach(function (b) { var v = b[1].value.trim(); if (v && v !== base[b[0]]) x[b[0]] = v; });
            if (note.value.trim()) x.note = note.value.trim();
            c.update(function () { if (Object.keys(x).length > 3 || ok.checked) p.edits[id] = x; else delete p.edits[id]; });
            c.toast('Saved.');
          }, 'small'), e ? btn('Reset to built-in wording', function () { c.update(function () { delete p.edits[id]; }); c.toast('Built-in wording is back.'); }, 'small') : null)];
      })());
    }

    /* ---------- Tactical Review ---------- */
    var CAUSES = ['Knowledge gap', 'Method or concept', 'Misread the question', 'Missed command word', 'Ran out of time', 'Careless slip', 'Not yet sorted'];
    var CURES = { 'Knowledge gap': 'Redo the lesson, then the flashcards.', 'Method or concept': 'Copy a worked example, cover it, then do two more.', 'Misread the question': 'Underline what is asked before you write.', 'Missed command word': 'Say what the command word wants before you start.', 'Ran out of time': 'Practise with the pacing clock on.', 'Careless slip': 'Leave two minutes to check units, signs and copied numbers.' };
    function topCauses(errors) {
      var n = {}; errors.filter(function (e) { return e.cause && e.cause !== 'Not yet sorted'; }).forEach(function (e) { n[e.cause] = (n[e.cause] || 0) + 1; });
      return Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }).slice(0, 3).map(function (k) { return { cause: k, n: n[k], cure: CURES[k] || '' }; });
    }
    function causes(errors) {
      var best = topCauses(errors);
      return best.length ? h('div', {}, h('h3', {}, 'Most common reasons for lost marks'), h('ol', {}, best.map(function (x) { return h('li', {}, h('strong', {}, x.cause + ' ×' + x.n + '. '), x.cure); }))) : null;
    }
    function errorsView(sub) {
      var what = c.area('', { maxlength: 600 }), rule = c.area('', { maxlength: 600 }), cause = c.select(CAUSES, 'Knowledge gap', function () {});
      var all = P().errors.filter(function (e) { return e.subject === sub.id; }).slice().reverse(), open = all.filter(function (e) { return !e.fixed; }), fixed = all.filter(function (e) { return e.fixed; });
      function row(e) {
        var box = h('input', { type: 'checkbox', checked: e.fixed, onchange: function (ev) { c.update(function () { e.fixed = ev.target.checked; if (e.fixed) { c.gain('retest', 10, sub.id, 'fix:' + e.id); c.award('error-fix'); } }); } });
        return h('li', { class: 'block' }, h('strong', {}, e.what), h('p', { class: 'muted' }, e.date ? c.niceDate(e.date) : ''),
          field('Root cause', c.select(CAUSES, e.cause, function (ev) { c.update(function () { e.cause = ev.target.value; }); }, { 'aria-label': 'Root cause: ' + e.what.slice(0, 60) })),
          field('Next Time Rule', c.area(e.rule, { maxlength: 600, 'aria-label': 'Next Time Rule: ' + e.what.slice(0, 60), onchange: function (ev) { e.rule = ev.target.value; c.save(); } })),
          h('label', { class: 'check' }, box, h('span', {}, 'Re-tested and got it')));
      }
      return [panel('Log a lost mark', '', h('p', {}, 'Play it back like match footage: what happened, why, and what you will do next time.'),
        field('What happened', what), field('Root cause', cause), field('Next Time Rule', rule), btn('Add to review (+5 XP)', function () {
          if (!what.value.trim() || !rule.value.trim()) { c.toast('Add what happened and your rule.'); return; }
          c.update(function () { addError(sub.id, what.value.trim(), cause.value, rule.value.trim()); });
        }, 'primary')),
        panel('Tactical Review', '', causes(all) || h('p', {}, all.length ? 'Choose a root cause for each mistake, and patterns will show here.' : 'Nothing logged yet.'),
          c.check('Bring unfixed mistakes into Mixed Review', P().settings.errorsInMix, function (on) { c.update(function () { P().settings.errorsInMix = on; }); }),
          open.length ? h('ul', { class: 'plain' }, open.map(row)) : null),
        fixed.length ? c.fold('fixed:' + sub.id, 'Fixed', c.plural(fixed.length, 'mistake') + ' beaten', false, function () { return h('ul', { class: 'plain' }, fixed.map(row)); }) : null];
    }
    function addError(subj, what, cause, rule) { var id = c.uid('e'); P().errors.push({ id: id, date: c.today(), subject: subj, what: what.slice(0, 600), cause: cause || 'Not yet sorted', rule: rule || '', fixed: false }); c.gain('error', 5, subj, 'err:' + id); }
    function lostMarks(x, s) {
      var missed = x.points.filter(function (_, i) { return !s.ticks[i]; });
      if (!missed.length) return null;
      var cause = c.select(CAUSES, 'Knowledge gap', function () {}), rule = c.input('text', '', { maxlength: 300 });
      if (s.logged) return h('p', { role: 'status' }, 'Added to Tactical Review.');
      return h('details', {}, h('summary', {}, 'Turn a lost mark into a rule'), field('Why did you lose it?', cause), field('Next Time Rule', rule), btn('Add to Tactical Review', function () {
        if (!rule.value.trim()) { c.toast('Write your rule first.'); return; }
        c.update(function () { s.logged = true; addError(x.subject, 'Lost marks on: ' + x.q.slice(0, 200) + ' Missed: ' + missed[0], cause.value, rule.value.trim()); });
      }, 'small'));
    }

    /* ---------- mocks and past papers ---------- */
    function mocksView(sub) {
      var p = P(), papers = root.GQPapers.list.filter(function (x) { return x.subject === sub.id; }), grades = [['', 'Not known']].concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (g) { return [g, String(g)]; }));
      var list = p.mocks.filter(function (m) { return m.subject === sub.id; }).sort(byDate), target = list.filter(function (m) { return m.target; }).slice(-1)[0];
      var name = c.input('text', '', { maxlength: 160, list: 'paper-names', placeholder: papers[0] ? papers[0].name + ', June 2024' : '' }), date = c.input('date', c.today()), raw = c.input('number', '', { min: 0, max: 1000, inputmode: 'numeric' }), max = c.input('number', papers[0] ? papers[0].marks : '', { min: 1, max: 1000, inputmode: 'numeric' }), bound = c.input('text', '', { maxlength: 160 });
      var grade = c.select(grades, '', function () {}), aim = c.select(grades, target ? target.target : 8, function () {}), tier = c.select([['', 'No tiers'], ['Higher', 'Higher'], ['Foundation', 'Foundation']], sub.tier === 'Foundation' ? 'Foundation' : root.GQPack.subjects[sub.id] && ['maths', 'combined-science'].indexOf(sub.id) > -1 ? 'Higher' : '', function () {});
      var losers = [0, 1, 2].map(function () { return c.input('text', '', { maxlength: 200 }); });
      return [panel('Log a mock or past paper', '', h('div', { class: 'grid three' }, field('Paper', name), field('Date', date), field('Tier', tier), field('Marks', raw), field('Out of', max), field('Target grade', aim), field('Grade, if you know it', grade), field('Where the grade boundary came from', bound, 'For example: school, or AQA June 2025.')),
        h('datalist', { id: 'paper-names' }, papers.map(function (x) { return h('option', { value: x.name }); })),
        h('p', { class: 'muted' }, 'Grade boundaries change every year, so the app never guesses a grade.'),
        h('h3', {}, 'What cost the most marks?'), losers.map(function (x, i) { return field('Number ' + (i + 1), x); }),
        btn('Save (+10 XP)', function () {
          var r = raw.value === '' ? null : +raw.value, m = max.value === '' ? null : +max.value;
          if (!G.isDate(date.value)) { c.toast('Choose a date.'); return; }
          if (r === null && !grade.value) { c.toast('Add your marks, or a grade.'); return; }
          if (r !== null && (!m || r > m || r < 0)) { c.toast('Check the marks: they cannot be more than the total.'); return; }
          c.update(function () {
            var x = { id: c.uid('m'), subject: sub.id, date: date.value, grade: grade.value ? +grade.value : null, target: aim.value ? +aim.value : null };
            if (r !== null) { x.raw = r; x.max = m; } else if (x.target === null) x.target = 8;
            if (name.value.trim()) x.paper = name.value.trim(); if (bound.value.trim()) x.boundary = bound.value.trim(); if (tier.value) x.tier = tier.value; if (sub.board) x.board = sub.board;
            var lost = losers.map(function (l) { return l.value.trim(); }).filter(Boolean); if (lost.length) x.losers = lost;
            p.mocks.push(x); c.gain('mock', 10, sub.id, 'mock:' + sub.id + ':' + date.value); c.award('first-mock');
          });
          c.toast('Saved.');
        }, 'primary')),
        panel('Mocks and papers so far', '', list.length ? [list.some(function (m) { return m.grade; }) ? chart(list.filter(function (m) { return m.grade; })) : null, h('ul', { class: 'plain' }, list.slice().reverse().map(function (m) {
          return h('li', { class: 'block' }, h('strong', {}, (m.paper || 'Mock') + ', ' + c.niceDate(m.date)), h('p', {}, [m.max ? m.raw + ' of ' + m.max + ' marks (' + Math.round(m.raw / m.max * 100) + '%)' : '', m.grade ? 'Grade ' + m.grade : '', m.target ? 'target ' + m.target : '', m.tier ? m.tier + ' tier' : '', m.boundary ? 'boundary from ' + m.boundary : ''].filter(Boolean).join(', ') + '.'),
            (m.losers || []).map(function (l) { var logged = p.errors.some(function (e) { return e.what === l && e.subject === sub.id; }); return h('p', {}, 'Lost marks: ' + l + ' ', logged ? h('span', { class: 'muted' }, '(in Tactical Review)') : btn('Add to Tactical Review', function () { c.update(function () { addError(sub.id, l, 'Not yet sorted', ''); }); c.toast('Added. Give it a cause and a rule.'); }, 'small', { 'aria-label': 'Add to Tactical Review: ' + l })); }),
            btn('Remove', function () { c.ask('Remove this result?', 'Remove', function () { c.update(function () { p.mocks.splice(p.mocks.indexOf(m), 1); }); }); }, 'small', { 'aria-label': 'Remove: ' + (m.paper || 'mock') + ' ' + m.date }));
        }))] : h('p', {}, 'Nothing logged yet.'))];
    }
    function chart(rows) {
      var s = c.s, W = 320, H = 190, x = function (i) { return rows.length === 1 ? W / 2 : 34 + i * (W - 50) / (rows.length - 1); }, y = function (g) { return 14 + (9 - g) * 18; };
      var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'chart', role: 'img', 'aria-label': 'Grades over time: ' + rows.map(function (r) { return r.date + ' grade ' + r.grade + (r.target ? ' target ' + r.target : ''); }).join('; ') });
      for (var g = 1; g <= 9; g++) svg.appendChild(s('g', {}, s('line', { x1: 24, x2: W - 6, y1: y(g), y2: y(g), 'class': 'gridline' }), s('text', { x: 6, y: y(g) + 4 }, String(g))));
      ['target', 'grade'].forEach(function (k) {
        var pts = rows.map(function (r, i) { return r[k] ? [x(i), y(r[k])] : null; }).filter(Boolean);
        svg.appendChild(s('polyline', { points: pts.map(function (q) { return q.join(','); }).join(' '), 'class': 'line-' + k }));
        pts.forEach(function (q) { svg.appendChild(s('circle', { cx: q[0], cy: q[1], r: k === 'grade' ? 5 : 3, 'class': 'dot-' + k })); });
      });
      return h('figure', {}, svg, h('figcaption', {}, 'Solid line: grade. Dashed line: target.'));
    }

    /* ---------- dates, exam timetable and planned breaks ---------- */
    function datesView() {
      var p = P(), t = c.today(), label = c.input('text', '', { maxlength: 80 }), date = c.input('date', ''), from = c.input('date', t), to = c.input('date', ''), why = c.input('text', '', { maxlength: 60, placeholder: 'For example: summer holiday' });
      var subj = c.select([['', 'No subject']].concat(c.myIds().map(function (i) { return [i, c.subject(i).name]; })), '', function () {}), kind = c.select([['', 'Other date'], ['mock', 'Mock exam'], ['nea', 'Coursework deadline']], '', function () {});
      var plain = p.milestones.filter(function (m) { return !m.paper; }).sort(byDate);
      return [btn('← Home', function () { c.go('home'); }),
        panel('Dates that matter', '', h('ul', { class: 'plain' }, plain.map(function (m) {
          var n = G.daysBetween(t, m.date), fixed = m.id === 'y10' || m.id === 'gcse';
          return h('li', { class: 'block' }, h('div', { class: 'grid three' }, field('Name', c.input('text', m.label, { maxlength: 80, onchange: function (e) { if (e.target.value.trim()) c.update(function () { m.label = e.target.value.trim(); }); } })),
            field('Date' + (m.estimate ? ' (estimate)' : ''), c.input('date', m.date, { 'aria-label': m.label + ' date', onchange: function (e) { if (G.isDate(e.target.value)) c.update(function () { m.date = e.target.value; m.estimate = false; if (fixed) p.week = null; }); } }))),
            h('p', { class: 'muted' }, (n > 0 ? c.plural(n, 'day') + ' to go.' : n === 0 ? 'Today.' : 'Passed.') + (fixed ? ' The weekly plan is built from this date.' : '') + (m.subject ? ' ' + (c.subject(m.subject) || {}).name + '.' : '')),
            fixed ? null : btn('Remove', function () { c.ask('Remove \u201c' + m.label + '\u201d?', 'Remove', function () { c.update(function () { p.milestones.splice(p.milestones.indexOf(m), 1); }); }); }, 'small', { 'aria-label': 'Remove: ' + m.label }));
        })), h('h3', {}, 'Add a date'), h('div', { class: 'grid three' }, field('Name', label), field('Date', date), field('Kind', kind), field('Subject', subj)), btn('Add date', function () {
          if (!label.value.trim() || !G.isDate(date.value)) { c.toast('Add a name and a date.'); return; }
          var m = { id: c.uid('d'), label: label.value.trim(), date: date.value, estimate: false }; if (subj.value) m.subject = subj.value; if (kind.value) m.kind = kind.value;
          c.update(function () { p.milestones.push(m); });
        }, 'primary')),
        panel('Planned breaks', '', h('p', {}, 'A holiday, illness or exam rest. Your streak is protected and no Standby Passes are used. Up to ' + G.LONGEST_PAUSE + ' days each.'),
          p.pauseRanges.length ? h('ul', { class: 'plain' }, p.pauseRanges.slice().sort(function (a, b) { return a.from < b.from ? 1 : -1; }).map(function (r) {
            return h('li', {}, h('span', {}, h('strong', {}, r.label || 'Break'), ': ' + c.niceDate(r.from) + ' to ' + c.niceDate(r.to)), h('span', { class: 'row' }, t > r.from && t <= r.to ? btn('I am back', function () { c.update(function () { r.to = G.addDays(t, -1); p.week = null; }); }, 'small') : null, btn('Remove', function () { c.update(function () { p.pauseRanges.splice(p.pauseRanges.indexOf(r), 1); p.week = null; }); }, 'small', { 'aria-label': 'Remove break from ' + r.from })));
          })) : null,
          h('div', { class: 'grid three' }, field('From', from), field('To', to), field('Reason', why)), btn('Plan this break', function () {
            var r = G.cleanPause({ id: c.uid('b'), from: from.value, to: to.value, label: why.value.trim() });
            if (!r) { c.toast('Choose both dates, with the end on or after the start.'); return; }
            c.update(function () { p.pauseRanges.push(r); p.week = null; });
            c.toast(r.to !== to.value ? 'Saved, up to the ' + G.LONGEST_PAUSE + '-day limit.' : 'Break saved. Enjoy it.');
          }, 'primary')),
        panel('My exam papers', '', h('p', {}, 'Fill these in when school gives you the timetable, usually in the spring of Year 11. The countdown and paper practice then follow your real dates.'),
          h('ul', { class: 'plain' }, root.GQPapers.list.filter(function (x) { return c.myIds().indexOf(x.subject) > -1; }).map(function (x) {
            var m = p.milestones.filter(function (y) { return y.paper === x.id; })[0], title = x.subjectName + ' ' + x.name;
            return h('li', {}, h('span', {}, h('strong', {}, title), h('small', { class: 'muted' }, ' ' + x.minutes + ' minutes, ' + x.marks + ' marks')), c.input('date', m ? m.date : '', { 'aria-label': title + ' date', class: 'short', onchange: function (e) {
              var v = e.target.value;
              c.update(function () {
                p.milestones = p.milestones.filter(function (y) { return y.paper !== x.id; });
                if (G.isDate(v)) p.milestones.push({ id: 'paper-' + x.id, label: title, date: v, estimate: false, paper: x.id, subject: x.subject });
              });
            } }));
          })))];
    }

    /* ---------- coursework: words only, so the save stays small ---------- */
    var AOS = [['AO1', 'Develop ideas by investigating artists and other sources'], ['AO2', 'Refine work by experimenting with materials, techniques and processes'], ['AO3', 'Record ideas, observations and insights as the work grows'], ['AO4', 'Present a personal response that connects with your sources']];
    var LOGS = [['artist', 'Artist and photographer notes', 'Who, what you notice, and what you might borrow'], ['page', 'Sketchbook pages and shoot list', 'What to make or photograph next'], ['feedback', 'Teacher feedback and action points', 'What was said, and what you will do about it']];
    function hasNea(id) { var s = c.subject(id); return !!(s && s.nea); }
    function neaView(sub) {
      var p = P(), n = p.nea[sub.id] || { aos: { AO1: 'todo', AO2: 'todo', AO3: 'todo', AO4: 'todo' }, notes: [] }, t = c.today();
      function keep(fn) { c.update(function () { fn(); p.nea[sub.id] = n; }); }
      var dates = p.milestones.filter(function (m) { return m.kind === 'nea' && m.subject === sub.id; }).sort(byDate), label = c.input('text', '', { maxlength: 80 }), date = c.input('date', '');
      return [panel('Coursework portfolio', '', h('p', {}, 'Keep words here and pictures elsewhere. Photos are too big for this app, so leave them in the iPad\u2019s Photos or your cloud storage and write down where they are.'),
        h('ul', { class: 'plain' }, AOS.map(function (a) { return h('li', {}, h('span', {}, h('strong', {}, a[0] + ': '), a[1]), c.select([['todo', 'Not started'], ['doing', 'In progress'], ['ready', 'Ready']], n.aos[a[0]], function (e) { keep(function () { n.aos[a[0]] = e.target.value; }); }, { 'aria-label': a[0] + ' progress', class: 'short' })); }))),
        panel('Coursework dates', '', dates.length ? h('ul', { class: 'plain' }, dates.map(function (m) { var d = G.daysBetween(t, m.date); return h('li', {}, h('span', {}, h('strong', {}, m.label), ': ' + c.niceDate(m.date) + (d >= 0 ? ', in ' + c.plural(d, 'day') : ', passed')), btn('Remove', function () { c.update(function () { p.milestones.splice(p.milestones.indexOf(m), 1); }); }, 'small', { 'aria-label': 'Remove: ' + m.label })); })) : h('p', {}, 'No coursework dates yet. Any you add here also show on Home.'),
          h('div', { class: 'grid three' }, field('What is due', label), field('Date', date)), btn('Add date', function () { if (!label.value.trim() || !G.isDate(date.value)) { c.toast('Add what is due and a date.'); return; } c.update(function () { p.milestones.push({ id: c.uid('n'), label: label.value.trim(), date: date.value, estimate: false, subject: sub.id, kind: 'nea' }); }); })),
        LOGS.map(function (l) {
          var box = c.area('', { rows: 3, maxlength: 1500 }), mine = n.notes.filter(function (x) { return x.kind === l[0]; }).slice().reverse();
          return panel(l[1], '', field('Add a note', box, l[2]), btn('Save note', function () { if (!box.value.trim()) return; keep(function () { n.notes.push({ id: c.uid('n'), kind: l[0], date: t, text: box.value.trim(), done: false }); }); }, '', { 'aria-label': 'Save note: ' + l[1] }),
            mine.length ? h('ul', { class: 'plain' }, mine.map(function (x) {
              return h('li', { class: 'block' }, h('p', { class: 'pre' }, x.text), h('p', { class: 'muted' }, x.date ? c.niceDate(x.date) : ''), h('div', { class: 'row' }, l[0] === 'artist' ? null : c.check('Done', x.done, function (on) { keep(function () { x.done = on; }); }), btn('Delete', function () { c.ask('Delete this note?', 'Delete', function () { keep(function () { n.notes.splice(n.notes.indexOf(x), 1); }); }); }, 'small', { 'aria-label': 'Delete note: ' + x.text.slice(0, 40) })));
            })) : null);
        })];
    }

    /* ---------- exam arrangements a family can edit each September ---------- */
    function arrangements(sub) {
      var notes = sub.notes;
      function keep(list) { c.update(function () { var k = c.pack(); k.subjects[sub.id] = Object.assign({ id: sub.id }, k.subjects[sub.id], { notes: list }); }); }
      var text = c.area('', { rows: 2, maxlength: 600 }), url = c.input('url', '', { placeholder: 'https://' });
      return c.fold('arr:' + sub.id, 'Exam arrangements', notes.length ? c.plural(notes.length, 'note') : 'none yet', notes.length > 0, function () {
        return [h('p', { class: 'muted' }, 'Rules such as formula sheets can change. Check these each September and edit them here.'), notes.map(function (n, i) {
          return h('div', { class: 'question' }, field('Note ' + (i + 1), c.area(n.text, { rows: 3, maxlength: 600, onchange: function (e) { var l = notes.slice(); l[i] = Object.assign({}, n, { text: e.target.value.trim() || n.text }); keep(l); } })), h('p', { class: 'muted' }, 'Last checked: ' + (n.checked ? c.niceDate(n.checked) : 'not recorded') + '.'),
            h('div', { class: 'row' }, n.url ? c.link('Official page', n.url) : null, btn('Checked today', function () { var l = notes.slice(); l[i] = Object.assign({}, n, { checked: c.today() }); keep(l); }, 'small', { 'aria-label': 'Checked today: note ' + (i + 1) }), btn('Remove', function () { c.ask('Remove this note?', 'Remove', function () { var l = notes.slice(); l.splice(i, 1); keep(l); }); }, 'small', { 'aria-label': 'Remove note ' + (i + 1) })));
        }), field('Add a note', text), field('Official page', url), btn('Add note', function () {
          if (!text.value.trim()) return;
          if (url.value && !G.isHttps(url.value)) { c.toast('The address must start https://'); return; }
          var n = { text: text.value.trim(), checked: c.today() }; if (url.value) n.url = url.value; keep(notes.concat([n]));
        }, 'small')];
      });
    }

    /* ---------- which units are studied ---------- */
    function unitChooser(sub, built) {
      var extra = built.filter(function (u) { return u.optional; }), core = built.filter(function (u) { return !u.optional; }), S = P().settings, off = sub.archivedUnits || [];
      function idOf(u) { return u.id || G.slug(u.name); }
      return [extra.length ? c.fold('texts:' + sub.id, 'My set texts', extra.filter(function (u) { return S.texts.indexOf(idOf(u)) > -1; }).length + ' switched on', !extra.some(function (u) { return S.texts.indexOf(idOf(u)) > -1; }), function () {
        return [h('p', {}, 'A Christmas Carol and Macbeth are switched on to start with. Check both with your English teacher. Switch on your modern play when you know what it is, and switch off anything you do not study. Only the texts that are on join your lessons, cards and weekly plan.'), extra.map(function (u) {
          var id = idOf(u); return c.check(u.name + ' (' + u.stage + ')', S.texts.indexOf(id) > -1, function (on) { c.update(function () { S.texts = S.texts.filter(function (x) { return x !== id; }); if (on) S.texts.push(id); P().week = null; }); });
        })];
      }) : null,
      core.length > 1 ? c.fold('off:' + sub.id, 'Units school does not teach', off.length ? off.length + ' switched off' : 'all switched on', false, function () {
        return [h('p', {}, 'Switch a unit off to hide its lessons, cards and questions. Your work in it is kept, and comes back if you switch it on again.'), core.map(function (u) {
          var id = idOf(u); return c.check(u.name, off.indexOf(id) === -1, function (on) { c.update(function () { var k = c.pack(); k.subjects[sub.id] = Object.assign({ id: sub.id }, k.subjects[sub.id], { archivedUnits: off.filter(function (x) { return x !== id; }).concat(on ? [] : [id]) }); P().week = null; }); });
        })];
      }) : null];
    }

    /* ---------- links ---------- */
    function linkList(links) { return h('ul', { class: 'plain' }, links.map(function (l) { return h('li', { class: 'block' }, c.link(l[0], l[1]), l[2] ? h('p', { class: 'muted' }, l[2]) : null); })); }
    function topicLinks(topic) { var t = MAP.find(topic.id); return t && (t.links || []).length ? h('div', {}, h('h3', {}, 'Practise more, free'), linkList(t.links)) : null; }
    function lessonLinks(l, topic) {
      var own = l.links || MAP.extra(l).links || [], t = topic && MAP.find(topic.id), all = own.length ? own : t && t.links || [];
      return all.length ? h('details', {}, h('summary', {}, 'Practise more on other free sites'), linkList(all)) : null;
    }

    /* ---------- study packs ---------- */
    var packText = '', packShow = false;
    function countLine(pack) {
      var n = { lesson: 0, flashcard: 0, 'quiz question': 0, 'exam question': 0 };
      pack.subjects.forEach(function (s) { n.lesson += s.lessons.length; n.flashcard += s.cards.length; n['quiz question'] += s.questions.length; n['exam question'] += s.exam.length; s.lessons.forEach(function (l) { n.flashcard += l.cards.length; n['quiz question'] += l.questions.length; }); });
      return Object.keys(n).filter(function (k) { return n[k]; }).map(function (k) { return c.plural(n[k], k); }).join(', ');
    }
    function packLines(pack) { return pack.subjects.map(function (s) { return 'Study pack for ' + ((c.subject(s.id) || {}).name || s.name || s.id) + ': ' + countLine({ subjects: [s] }); }); }
    function keepPack(pack) {
      var p = P(), old = p.customPacks.filter(function (k) { return k.id === pack.id; })[0];
      pack.on = true; pack.added = c.today();
      if (old) p.customPacks[p.customPacks.indexOf(old)] = pack; else p.customPacks.push(pack);
      p.week = null;
    }
    function packPrompt() {
      return 'You are helping a family in England make a GCSE study pack for a private revision app. Ask me for the subject, exam board, topic and my class notes if I have not given them. Then reply with ONE plain text block in exactly this format, in British English:\n\n' +
        'pack: Short title\nsource: where the facts came from\nsubject: history\n# Unit name\n= Lesson title\n- A key point in one clear sentence (4 to 7 of these)\nE A worked example or exam-style question\n> Step one of the answer\n> Step two\nC Flashcard question | Flashcard answer\nQ Quiz question | right answer | wrong | wrong | wrong | why it is right\nX 8 | Exam-style question worth 8 marks\n- A marking point\n\n' +
        'Rules: the right quiz answer always comes first. Do not use the | sign inside a sentence. Use one of these subject names: ' + c.allIds().join(', ') + '. Check facts against the exam board or a trusted source, and say which ones you are not sure of. Write original questions and do not copy past papers. Keep quotations short and exact. Do not include any names or personal information.';
    }
    function packsPanel() {
      var p = P(), box = c.area(packText, { rows: 8, spellcheck: 'false', oninput: function (e) { packText = e.target.value; packShow = false; } }), out = h('div', { 'aria-live': 'polite' }), ask = c.area(packPrompt(), { rows: 5, readonly: 'readonly' });
      function preview() {
        out.textContent = ''; packShow = true;
        var v = G.readPack(packText);
        if (!v.ok) { out.appendChild(h('div', { class: 'warn' }, h('p', {}, 'Nothing was added. Fix these and try again:'), h('ul', {}, v.errors.slice(0, 12).map(function (e) { return h('li', {}, e); })))); return; }
        var old = p.customPacks.filter(function (k) { return k.id === v.pack.id; })[0];
        out.appendChild(h('div', {}, h('h3', {}, v.pack.title), h('p', {}, countLine(v.pack) + '.' + (old ? ' This replaces the pack you already have with the same name. Progress on matching items is kept.' : '')), h('ul', {}, packLines(v.pack).map(function (l) { return h('li', {}, l); })),
          btn(old ? 'Replace the pack' : 'Add this pack', function () {
            var before = p.customPacks.slice();
            keepPack(v.pack);
            if (!c.save()) { p.customPacks = before; c.save(); c.toast('There was not enough space on this device, so the pack was not added.'); return; }
            packText = ''; packShow = false; c.render(); c.toast('Pack added. Find it in Study Hubs.');
          }, 'primary')));
      }
      if (packShow && packText) setTimeout(preview, 0);
      return panel('Study packs', '', h('p', {}, 'Add your own lessons, flashcards, quiz and exam questions from one file. Packs are saved on this device and go into your backup.'),
        p.customPacks.length ? h('ul', { class: 'plain' }, p.customPacks.map(function (k) {
          return h('li', { class: 'block' }, h('strong', {}, k.title), h('p', { class: 'muted' }, countLine(k) + (k.source ? '. Source: ' + k.source : '') + (k.added ? '. Added ' + c.niceDate(k.added) : '') + '.'), h('div', { class: 'row' }, c.check('Switched on', k.on !== false, function (on) { c.update(function () { k.on = on; p.week = null; }); }),
            btn('Export', function () { var x = JSON.parse(JSON.stringify(k)); delete x.on; delete x.added; var text = JSON.stringify(x, null, 1), name = 'gcse-quest-pack-' + k.id + '.json'; c.shareFile(name, new Blob([text], { type: 'application/json' }), function () { c.download(name, text, 'application/json'); }); }, 'small', { 'aria-label': 'Export: ' + k.title }),
            btn('Delete', function () { c.ask('Delete the pack \u201c' + k.title + '\u201d? Its lessons and cards go too.', 'Delete', function () { c.update(function () { p.customPacks.splice(p.customPacks.indexOf(k), 1); p.week = null; }); }); }, 'small', { 'aria-label': 'Delete: ' + k.title })));
        })) : null,
        field('Choose a file', c.input('file', '', { accept: '.json,.txt,application/json,text/plain', onchange: function (e) { var f = e.target.files[0]; if (!f) return; if (f.size > 2000000) { c.toast('This file is too large. The limit is 2 MB.'); return; } var r = new FileReader(); r.onload = function () { packText = String(r.result); box.value = packText; preview(); }; r.readAsText(f); } })),
        field('Or paste the pack here', box), btn('Preview the pack', preview), out,
        h('details', {}, h('summary', {}, 'Make a pack with a free AI chat'), h('p', {}, 'Copy this, paste it into the chat, then paste its reply above. AI can be wrong, so check the facts before you add it.'), btn('Copy the pack prompt', function () { copy(ask); }), field('Prompt text', ask)));
    }
    function copy(el) {
      function fail() { el.select(); c.toast('Select the text below and copy it.'); }
      if (navigator.clipboard) navigator.clipboard.writeText(el.value).then(function () { c.toast('Prompt copied.'); }, fail); else fail();
    }

    /* ---------- printed sheets ---------- */
    function revisionSheet(sub) {
      var p = P(), t = c.today(), rows = c.topicRows(sub.id), weak = rows.filter(function (r) { return p.rag[r.key] === 'r' || p.rag[r.key] === 'a' || r.strength.label === 'Needs work'; }), rules = p.errors.filter(function (e) { return e.subject === sub.id && !e.fixed && e.rule; }).slice(-8);
      var next = PL.upcoming(p, t).filter(function (m) { return m.subject === sub.id; })[0] || PL.upcoming(p, t)[0];
      return h('div', { class: 'sheet' }, h('h1', {}, sub.name + ': revision sheet'), h('p', {}, 'Printed ' + c.niceDate(t) + '.' + (next ? ' Next: ' + next.label + ', ' + c.niceDate(next.date) + (next.estimate ? ' (estimate)' : '') + '.' : '')),
        h('h2', {}, 'Work on these first'), weak.length ? h('table', {}, h('thead', {}, h('tr', {}, ['Topic', 'My rating', 'Evidence', 'Done'].map(function (x) { return h('th', {}, x); }))), h('tbody', {}, weak.slice(0, 14).map(function (r) { return h('tr', {}, h('td', {}, r.topic.name), h('td', {}, { r: 'Red', a: 'Amber', g: 'Green' }[p.rag[r.key]] || 'Not rated'), h('td', {}, r.strength.label), h('td', {}, '☐')); }))) : h('p', {}, 'No Red or Amber topics yet.'),
        h('h2', {}, 'My Next Time Rules'), rules.length ? h('ul', {}, rules.map(function (e) { return h('li', {}, e.rule); })) : h('p', {}, 'No open rules.'),
        h('h2', {}, 'From memory'), h('p', {}, 'Write three things you must know for this subject, then check.'), h('p', {}, '1. ______________________________________________'), h('p', {}, '2. ______________________________________________'), h('p', {}, '3. ______________________________________________'));
    }
    function weeklyRecap() {
      var p = P(), t = c.today(), mon = G.monday(t), k = c.weekKinds(mon), w = c.week(), weak = c.allRows().filter(function (r) { return r.strength.label === 'Needs work' || r.strength.label === 'Rated Red'; }).slice(0, 5), since = p.errors.filter(function (e) { return e.date >= mon; });
      var left = w.lessons.filter(function (id) { return !p.lessons[id]; }).map(title).filter(Boolean), did = Object.keys(p.lessons).filter(function (id) { return p.lessons[id] >= mon; }).map(title).filter(Boolean);
      function title(id) { var out = ''; c.myIds().some(function (s) { return c.lessonList(s).some(function (l) { if (l.id === id) { out = c.subject(s).name + ': ' + l.title; return true; } return false; }); }); return out; }
      return h('div', { class: 'sheet' }, h('h1', {}, 'Weekly recap'), h('p', {}, 'Week starting ' + c.niceDate(mon) + '. Studied on ' + c.plural(k.days, 'day') + '.'),
        h('table', {}, h('tbody', {}, c.KINDS.map(function (x) { return h('tr', {}, h('th', {}, x[1]), h('td', {}, k[x[0]])); }))),
        h('h2', {}, 'Lessons finished'), did.length ? h('ul', {}, did.slice(0, 12).map(function (x) { return h('li', {}, x); })) : h('p', {}, 'None this week.'),
        h('h2', {}, 'Mistakes'), since.length ? [h('p', {}, c.plural(since.length, 'mistake') + ' logged, ' + since.filter(function (e) { return e.fixed; }).length + ' already fixed.'), causes(since)] : h('p', {}, 'None logged.'),
        h('h2', {}, 'Next'), h('ul', { class: 'plain' }, left.concat(weak.map(function (r) { return 'Practise ' + r.subject + ': ' + r.topic.name; })).slice(0, 10).map(function (x) { return h('li', {}, '☐ ' + x); })));
    }

    return { editor: editor, causes: causes, topCauses: topCauses, lostMarks: lostMarks, hasNea: hasNea, arrangements: arrangements, unitChooser: unitChooser, linkList: linkList, topicLinks: topicLinks, lessonLinks: lessonLinks, packLines: packLines, keepPack: keepPack, packsPanel: packsPanel, copy: copy, revisionSheet: revisionSheet, weeklyRecap: weeklyRecap,
      views: { errors: errorsView, mocks: mocksView, nea: neaView, dates: datesView } };
  };
})(typeof window !== 'undefined' ? window : globalThis);
