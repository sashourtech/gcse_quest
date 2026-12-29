/* Study tools: Skills Gym, Exam Practice, Mixed Review and Explore. app.js supplies the page helpers in c. */
(function (root) {
  'use strict';
  root.GQTools = function (c) {
    var G = root.GQ, h = c.h, btn = c.btn, panel = c.panel;
    var gym = null, exam = null, mix = null;
    function mixUp(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
    function focusOn(id) { setTimeout(function () { var el = document.getElementById(id); if (el) el.focus(); }, 0); }
    /* Pays XP up to max times a day per subject. */
    function capped(type, xp, subj, prefix, max) {
      var p = c.P();
      for (var i = 1; i <= max; i++) { var key = prefix + ':' + c.today() + ':' + i; if (!p.awarded[key]) return c.gain(type, xp, subj, key); }
      return 0;
    }

    function gymView(sub) {
      var list = root.GQGym[sub.id];
      if (!gym || gym.subject !== sub.id) gym = { subject: sub.id, skill: 'any', q: null, typed: '', done: false, right: 0, total: 0 };
      function make() {
        var pool = list.filter(function (s) { return gym.skill === 'any' || s[0] === gym.skill; });
        var s = pool[Math.floor(Math.random() * pool.length)];
        gym.q = s[2](); gym.label = s[1]; gym.typed = ''; gym.done = false;
      }
      if (!gym.q) make();
      var choose = c.select([['any', 'Mixed skills (best once you know the basics)']].concat(list.map(function (s) { return [s[0], s[1]]; })), gym.skill, function (e) { gym.skill = e.target.value; make(); c.render(); });
      var answer = c.input('text', gym.typed, { id: 'gym-answer', autocomplete: 'off', maxlength: 20, oninput: function (e) { gym.typed = e.target.value; } });
      var form = h('form', { onsubmit: function (e) {
        e.preventDefault();
        if (gym.done) return;
        if (!gym.typed.trim()) { c.toast('Type an answer first. A sensible guess is fine.'); return; }
        gym.done = true; gym.ok = root.GQGym.check(gym.q, gym.typed); gym.total++;
        var got = 0;
        if (gym.ok) { gym.right++; got = capped('gym', 2, sub.id, 'gym:' + sub.id, 15); c.save(); }
        if (got) c.toast('Correct. +' + got + ' XP');
        c.render(); focusOn('gym-next');
      } }, c.field('Your answer', answer), gym.done ? null : h('button', { type: 'submit', class: 'btn primary' }, 'Check'));
      return [panel('Skills Gym', '', h('p', {}, 'New numbers every time, so it never runs out. Work on paper first, then type the answer. 2 XP per correct answer, up to 30 XP a day.'), c.field('Skill', choose)),
        panel(gym.label, 'focus', h('p', { class: 'big-text' }, gym.q.q), form,
          gym.done ? h('div', { role: 'status' }, h('p', {}, h('strong', {}, gym.ok ? '✓ Correct.' : '✗ Not yet. The answer is ' + gym.q.a + '.')), h('ol', {}, gym.q.steps.map(function (s) { return h('li', {}, s); })), gym.ok ? null : h('p', { class: 'muted' }, 'Cover the steps and redo it on paper.'), btn('Next question', function () { make(); c.render(); focusOn('gym-answer'); }, 'primary', { id: 'gym-next' })) : null,
          h('p', { class: 'muted' }, 'This visit: ' + gym.right + ' of ' + gym.total + ' correct.'))];
    }

    function examView(sub) {
      var items = root.GQExam.filter(function (x) { return x.subject === sub.id; });
      if (exam && exam.subject !== sub.id) exam = null;
      if (!exam) {
        return [panel('Exam Practice', '', h('p', {}, 'Written questions in exam style. They are original practice, not past papers. Write your answer, then mark it honestly. 10 XP for each question you write and mark, up to 3 a day.'),
          h('ul', { class: 'plain' }, items.map(function (x) {
            var s = c.P().sched[x.id];
            return h('li', { class: 'block' }, h('p', {}, x.q), h('p', { class: 'muted' }, x.marks + ' marks' + (s ? ' · last tried ' + s.last + (G.isDue(s, c.today()) ? ' · ready to try again' : '') : ' · not tried yet')),
              btn('Answer this', function () { exam = { subject: sub.id, item: x, text: '', shown: false, ticks: {}, saved: false }; c.render(); focusOn('exam-answer'); }, '', { 'aria-label': 'Answer this: ' + x.q.slice(0, 80) }));
          })))];
      }
      var x = exam.item, box = c.area(exam.text, { id: 'exam-answer', rows: 10, maxlength: 4000, oninput: function (e) { exam.text = e.target.value; } });
      var score = Math.min(x.marks, x.points.filter(function (_, i) { return exam.ticks[i]; }).length);
      return [btn('← All exam questions', function () { exam = null; c.render(); }),
        panel(x.marks + '-mark question', 'focus', h('p', { class: 'big-text' }, x.q), h('p', { class: 'muted' }, 'Plan for a minute. Aim for about ' + Math.max(3, Math.round(x.marks * 1.2)) + ' minutes in total.'),
          c.field('Your answer', box),
          exam.shown ? null : btn('Show marking points', function () { if (exam.text.trim().length < 12) { c.toast('Write your answer first.'); return; } exam.shown = true; c.render(); }, 'primary')),
        exam.shown ? panel('Mark it', '', h('p', {}, 'Tick a point only if your words really say it. These are guides, not an official mark scheme.' + (x.points.length > x.marks ? ' The most you can score is ' + x.marks + '.' : '')),
          h('ul', { class: 'plain' }, x.points.map(function (p, i) {
            return h('li', {}, h('label', { class: 'tick' }, h('input', { type: 'checkbox', checked: !!exam.ticks[i], disabled: exam.saved, onchange: function (e) { exam.ticks[i] = e.target.checked; c.render(); } }), h('span', {}, p)));
          })),
          h('p', {}, h('strong', {}, 'Your mark: about ' + score + ' of ' + x.marks)),
          exam.saved ? h('p', { role: 'status' }, 'Saved. Now add one point you missed to your answer, in another colour on paper.')
            : btn('Save my mark', function () {
              c.update(function () {
                var p = c.P(); p.sched[x.id] = G.review(p.sched[x.id], score / x.marks >= 0.7, c.today()); exam.saved = true;
                var got = p.awarded['exam:' + x.id + ':' + c.today()] ? 0 : capped('exam', 10, sub.id, 'exam-day', 3);
                p.awarded['exam:' + x.id + ':' + c.today()] = c.today();
                c.toast(got ? 'Saved. +' + got + ' XP' : 'Saved.');
              });
            }, 'primary')) : null];
    }

    function mixView(sub) {
      var all = c.questionsFor(sub.id);
      if (mix && mix.subject !== sub.id) mix = null;
      if (!mix) {
        return [panel('Mixed Review', '', h('p', {}, 'Up to 8 questions jumbled from the lessons you have finished, with ones you missed coming back sooner. Say how sure you are. 3 XP per correct answer, up to 30 XP a day.'),
          h('p', {}, c.learned(sub.id).length + ' lessons finished, ' + all.length + ' questions in the mix.'),
          all.length ? btn('Start review', function () {
            var p = c.P(), t = c.today();
            var due = mixUp(all.filter(function (q) { return p.sched[q.id] && G.isDue(p.sched[q.id], t); }));
            var fresh = mixUp(all.filter(function (q) { return !p.sched[q.id]; }));
            var rest = mixUp(all.filter(function (q) { return p.sched[q.id] && !G.isDue(p.sched[q.id], t); }));
            mix = { subject: sub.id, qs: mixUp(due.concat(fresh, rest).slice(0, 8)).map(c.shuffled), i: 0, pick: null, sure: null, right: 0, traps: [] };
            c.render();
          }, 'primary') : h('p', {}, 'Finish a lesson first, then come back.'))];
      }
      if (mix.i >= mix.qs.length) {
        return [panel('Review done', 'scoreboard', h('p', { class: 'big' }, mix.right + ' of ' + mix.qs.length),
          mix.traps.length ? [h('h3', {}, 'Sure but wrong: fix these first'), h('ul', {}, mix.traps.map(function (q) { return h('li', {}, q.q + ' Answer: ' + q.options[q.answer] + '.'); }))] : h('p', {}, 'No confident mistakes this time.'),
          h('div', { class: 'row' }, btn('Go again', function () { mix = null; c.render(); }, 'primary'), btn('Open Tactical Review', function () { mix = null; c.go('study', sub.id, 'errors'); })))];
      }
      var q = mix.qs[mix.i];
      function check(sure) {
        if (mix.pick === null) { c.toast('Choose an answer first.'); return; }
        mix.sure = sure; var ok = mix.pick === q.answer;
        var p = c.P(); p.sched[q.id] = G.review(p.sched[q.id], ok, c.today());
        if (ok) { mix.right++; if (!p.awarded['mixq:' + q.id + ':' + c.today()]) { p.awarded['mixq:' + q.id + ':' + c.today()] = c.today(); capped('mix', 3, sub.id, 'mix:' + sub.id, 10); } }
        else if (sure) mix.traps.push(q);
        c.save(); c.render(); focusOn('mix-next');
      }
      var done = mix.sure !== null;
      return [panel('Question ' + (mix.i + 1) + ' of ' + mix.qs.length, 'focus', h('p', { class: 'big-text' }, q.q),
        h('div', { class: 'options' }, q.options.map(function (o, i) {
          var mark = done ? (i === q.answer ? '✓ ' : i === mix.pick ? '✗ ' : '') : (i === mix.pick ? '● ' : '');
          return btn(mark + o, function () { if (!done) { mix.pick = i; c.render(); } }, i === mix.pick ? 'primary' : '', { 'aria-pressed': String(i === mix.pick) });
        })),
        done ? h('div', { role: 'status' }, h('p', {}, h('strong', {}, mix.pick === q.answer ? (mix.sure ? 'Correct, and you knew it.' : 'Correct. You knew more than you thought.') : (mix.sure ? 'Not this one, though you felt sure. Worth a careful look.' : 'Not yet. Now you know what to revisit.'))), q.why ? h('p', {}, q.why) : null,
          btn('Next', function () { mix.i++; mix.pick = null; mix.sure = null; c.render(); }, 'primary', { id: 'mix-next' }))
          : h('div', { class: 'row' }, btn('Check: I am sure', function () { check(true); }), btn('Check: I am not sure', function () { check(false); })),
        btn('Leave review', function () { mix = null; c.render(); }))];
    }

    function exploreView(sub) {
      var e = root.GQExplore[sub.id];
      return [panel('Go further', '', h('p', {}, 'These open outside the app. Try one for 15 minutes, then close it and write three things you learned.'),
        h('ul', { class: 'plain' }, e.links.map(function (l) { return h('li', { class: 'block' }, c.link(l[0], l[1]), h('p', { class: 'muted' }, l[2])); }))),
        e.order ? panel('Likely topic order', '', h('p', { class: 'muted' }, 'From last year\u2019s school options booklet. It may change, so check with your teacher.'), h('ul', {}, e.order.map(function (o) { return h('li', {}, o); }))) : null];
    }

    return {
      reset: function () { gym = null; exam = null; mix = null; },
      has: function (tool, id) {
        if (tool === 'gym') return !!root.GQGym[id];
        if (tool === 'exam') return root.GQExam.some(function (x) { return x.subject === id; });
        if (tool === 'mix') return !!root.GQLessons[id];
        if (tool === 'links') return !!root.GQExplore[id];
        return true;
      },
      views: { gym: gymView, exam: examView, mix: mixView, links: exploreView }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
