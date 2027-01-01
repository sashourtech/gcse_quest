/* The plan: which cards, which lesson and which weak topic come next. No page code here, so test.html can check it. */
(function (root) {
  'use strict';
  var G = root.GQ;
  var WHEN = ['y9', 'y10a', 'y10b', 'y10c', 'y11a', 'y11b'];
  var WHEN_NAMES = { y9: 'Year 9', y10a: 'Year 10 autumn', y10b: 'Year 10 spring', y10c: 'Year 10 summer', y11a: 'Year 11 autumn', y11b: 'Year 11 spring' };
  /* About four weeks in five are school weeks once holidays are taken out. */
  var SCHOOL_WEEKS = 0.8;
  var NEW_SHARE = 0.25;

  function milestone(p, id) { var m = p.milestones.filter(function (x) { return x.id === id; })[0]; return m ? m.date : ''; }
  /* When each block of lessons should be finished. Everything follows from two dates: the start of Year 10 and the first exam. */
  function terms(p) {
    var y10 = milestone(p, 'y10') || '2027-09-01', exam = milestone(p, 'gcse') || G.addDays(y10, 621);
    var last = G.addDays(y10, 533), latest = G.addDays(exam, -84);
    return { y9: G.addDays(y10, -43), y10a: G.addDays(y10, 107), y10b: G.addDays(y10, 212), y10c: G.addDays(y10, 323), y11a: G.addDays(y10, 471), y11b: last < latest ? last : latest };
  }
  /* The first exam in a subject if its papers have dates, otherwise the start of the exams. */
  function examDate(p, subject) {
    var own = p.milestones.filter(function (m) { return m.paper && m.subject === subject; }).map(function (m) { return m.date; }).sort()[0];
    return own || milestone(p, 'gcse');
  }

  /* ---------- flashcards: one fair queue for every subject ---------- */
  function spread(list) {
    var by = {}, order = [], out = [], i = 0;
    list.forEach(function (c) { if (!by[c.subject]) { by[c.subject] = []; order.push(c.subject); } by[c.subject].push(c); });
    while (out.length < list.length) { order.forEach(function (s) { if (by[s][i]) out.push(by[s][i]); }); i++; }
    return out;
  }
  function urgency(p, c, today, soon) {
    var s = p.sched[c.id], late = (G.daysBetween(s.due, today) + 1) / (G.BOX_DAYS[s.box] || 1);
    return Math.min(late, 6) + (s.low || s.box === 1 ? 1 : 0) + (soon[c.subject] ? 0.75 : 0);
  }
  /* cards: every card in the deck. opts.all ignores the daily limit. */
  function dayQueue(p, cards, today, opts) {
    opts = opts || {};
    var seen = [], fresh = [], done = 0, soon = {};
    p.milestones.forEach(function (m) { var d = G.daysBetween(today, m.date); if (m.subject && d >= 0 && d <= 21) soon[m.subject] = true; });
    cards.forEach(function (c) {
      var s = p.sched[c.id];
      if (!s) fresh.push(c);
      else { if (s.last === today) done++; if (s.due <= today) seen.push(c); }
    });
    var cap = p.settings.dailyReviewCap || Infinity;
    if (p.extra && p.extra.date === today) cap += p.extra.n;
    var due = seen.length + fresh.length, room = opts.all ? due : Math.max(0, Math.min(due, cap - done));
    seen.sort(function (a, b) { return urgency(p, b, today, soon) - urgency(p, a, today, soon) || (p.sched[a.id].due < p.sched[b.id].due ? -1 : 1); });
    var newOnes = Math.min(fresh.length, Math.max(Math.ceil(room * NEW_SHARE), room - seen.length));
    var reviews = spread(seen.slice(0, room - newOnes)), news = spread(fresh).slice(0, newOnes), list = [];
    /* New cards are slipped in between reviews, so neither is left to the end. */
    var every = news.length ? reviews.length / news.length : 0, r = 0;
    news.forEach(function (c, i) { while (r < Math.round((i + 1) * every)) list.push(reviews[r++]); list.push(c); });
    while (r < reviews.length) list.push(reviews[r++]);
    return { list: list, due: due, done: done, cap: cap, waiting: due - list.length };
  }

  /* ---------- strength: what the answers show, with the student's own rating as a small part ---------- */
  var RAG = { r: 0.15, a: 0.5, g: 0.9 };
  function average(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  /* topic: { lessons: [...], exam: [...] } with the real lesson and exam objects. */
  function strength(p, topic, ragKey) {
    var done = topic.lessons.filter(function (l) { return p.lessons[l.id]; }), cards = [], quiz = [];
    done.forEach(function (l) {
      l.cards.forEach(function (c) { var s = p.sched[c.id]; cards.push(s ? Math.min(6, s.box) / 6 : 0.1); });
      var q = p.quiz[l.id];
      l.questions.forEach(function (x) {
        var s = p.sched[x.id];
        if (s) quiz.push(Math.min(5, s.box) / 5);
        else if (q) quiz.push(q.right / q.total * 0.6);
        else quiz.push(p.errors.some(function (e) { return e.what === x.q && !e.fixed; }) ? 0.1 : 0.6);
      });
    });
    var ids = {}; topic.exam.forEach(function (x) { ids[x.id] = true; });
    var marks = p.attempts.filter(function (a) { return ids[a.id]; }).slice(-4).map(function (a) { return a.mark / a.max; });
    var rag = p.rag[ragKey], parts = [[average(cards), 0.35], [average(quiz), 0.25], [average(marks), 0.3], [rag ? RAG[rag] : null, 0.1]].filter(function (x) { return x[0] !== null; });
    var weight = parts.reduce(function (a, x) { return a + x[1]; }, 0);
    var score = weight ? Math.round(parts.reduce(function (a, x) { return a + x[0] * x[1]; }, 0) / weight * 100) : null;
    var proof = cards.length + quiz.length + marks.length;
    return { score: score, done: done.length, total: topic.lessons.length, rag: rag || '', marks: marks.length, proof: proof,
      label: !proof ? (rag === 'r' ? 'Rated Red' : 'Not started') : score < 40 ? 'Needs work' : score < 70 ? 'Getting there' : 'Secure',
      unsure: proof > 0 && rag === 'g' && score < 50 };
  }
  /* rows: [{ key, strength }]. The weakest come first, topics practised lately wait, and the choice moves on each day. */
  function weakest(p, rows, today) {
    var need = rows.filter(function (r) { return r.strength.proof > 0 || r.strength.rag === 'r'; }).map(function (r) {
      var last = G.isDate(p.focus[r.key]) ? p.focus[r.key] : '', rest = last ? Math.min(60, Math.max(0, G.daysBetween(last, today))) : 60;
      return { row: r, need: 100 - (r.strength.score === null ? 15 : r.strength.score) + rest, rest: rest };
    }).filter(function (x) { return x.row.strength.label !== 'Secure' || x.rest >= 30; }).sort(function (a, b) { return b.need - a.need; });
    if (!need.length) return null;
    var day = Math.floor(G.daysBetween('2026-01-01', today)), top = need.slice(0, Math.min(3, need.length));
    return top[((day % top.length) + top.length) % top.length].row;
  }

  /* ---------- lessons: a weekly plan in the order school teaches ---------- */
  function schoolWeeks(from, to) { return Math.max(1, G.daysBetween(from, to) / 7 * SCHOOL_WEEKS); }
  /* courses: [{ id, lessons: [{ id, when }] }]. Returns every lesson in planned order, subjects mixed fairly. */
  function planOrder(courses) {
    var all = [];
    courses.forEach(function (c, n) {
      WHEN.forEach(function (w, g) {
        var ls = c.lessons.filter(function (l) { return (WHEN.indexOf(l.when) > -1 ? l.when : 'y10a') === w; });
        ls.forEach(function (l, i) { all.push({ id: l.id, subject: c.id, when: w, group: g, at: (i + 0.5) / ls.length + n / 10000 }); });
      });
    });
    return all.sort(function (a, b) { return a.group - b.group || a.at - b.at; });
  }
  function pace(p, order, today) {
    var ends = terms(p), left = 0, need = 0, now = WHEN[WHEN.length - 1];
    for (var i = WHEN.length - 1; i >= 0; i--) if (ends[WHEN[i]] >= today) now = WHEN[i];
    WHEN.forEach(function (w, g) {
      left += order.filter(function (l) { return l.group === g && !p.lessons[l.id]; }).length;
      if (ends[w] > today) need = Math.max(need, left / schoolWeeks(today, ends[w]));
    });
    if (ends.y11b <= today) need = left / schoolWeeks(today, G.addDays(today, 28));
    return { left: left, need: need, now: now, ends: ends };
  }
  function weekPlan(p, courses, today) {
    var start = G.monday(today), order = planOrder(courses), known = {}, x = pace(p, order, today);
    order.forEach(function (l) { known[l.id] = l; });
    var free = 0; for (var i = 0; i < 7; i++) if (!G.isPaused(p, G.addDays(start, i))) free++;
    var kept = p.week && p.week.start === start ? p.week.lessons.filter(function (id) { return known[id]; }) : null;
    if (!kept || (!kept.length && x.left && free >= 3)) {
      var want = free < 3 ? 0 : Math.min(x.left, p.settings.weeklyLessons, Math.max(1, Math.ceil(x.need - 0.05)));
      kept = order.filter(function (l) { return !p.lessons[l.id]; }).slice(0, want).map(function (l) { return l.id; });
    }
    var todo = kept.filter(function (id) { return !p.lessons[id]; });
    var spare = order.filter(function (l) { return !p.lessons[l.id] && kept.indexOf(l.id) === -1; })[0];
    return { start: start, lessons: kept, done: kept.length - todo.length, next: todo[0] || null, spare: spare ? spare.id : null, left: x.left, total: order.length,
      need: Math.round(x.need * 10) / 10, now: x.now, tight: x.need > p.settings.weeklyLessons + 0.05, resting: free < 3, info: known };
  }

  /* ---------- Year 11: which paper section next ---------- */
  function nextPaper(p, papers, today) {
    var rows = [];
    papers.forEach(function (paper) {
      var m = p.milestones.filter(function (x) { return x.paper === paper.id; })[0], days = m ? G.daysBetween(today, m.date) : null;
      if (days !== null && days < 0) return;
      paper.sections.forEach(function (s) {
        var last = p.focus['paper:' + s.id], gone = G.isDate(last) ? G.daysBetween(last, today) : 400;
        rows.push({ paper: paper, section: s, days: days, need: gone + (days !== null && days <= 28 ? (28 - days) * 12 : 0) });
      });
    });
    return rows.sort(function (a, b) { return b.need - a.need; })[0] || null;
  }
  function upcoming(p, today) { return p.milestones.filter(function (m) { return m.date >= today; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }); }

  /* The school year a pupil should be in, counted from the Year 10 start date. */
  function stageFor(p, today) {
    var y10 = milestone(p, 'y10') || '2027-09-01';
    return today < y10 ? 'y9' : today < G.addDays(y10, 365) ? 'y10' : 'y11';
  }

  root.GQPlan = { WHEN: WHEN, WHEN_NAMES: WHEN_NAMES, terms: terms, examDate: examDate, dayQueue: dayQueue, strength: strength, weakest: weakest, planOrder: planOrder, weekPlan: weekPlan, nextPaper: nextPaper, upcoming: upcoming, stageFor: stageFor, milestone: milestone };
})(typeof window !== 'undefined' ? window : globalThis);
