/* GCSE Quest screens. All text is placed with textContent, never as raw HTML. */
(function () {
  'use strict';
  var G = window.GQ, PL = window.GQPlan, PK = window.GQPack, LS = window.GQLessons, MAP = window.GQMap;

  /* If files from two versions are ever mixed, fetch clean copies once and start again. */
  var stamp = document.querySelector('meta[name="app-version"]');
  if (!G || !PL || !MAP || !window.GQTools || !window.GQExtras || !stamp || stamp.getAttribute('content') !== G.VERSION) {
    var tried = false;
    try { tried = sessionStorage.getItem('gq.fresh') === '1'; sessionStorage.setItem('gq.fresh', '1'); } catch (e) { tried = true; }
    if (!tried && /^http/.test(location.protocol)) {
      var files = Array.prototype.map.call(document.scripts, function (x) { return x.src; }).filter(Boolean).concat('./index.html', 'css/styles.css');
      Promise.all(files.map(function (f) { return fetch(f, { cache: 'reload' }).catch(function () {}); })).then(function () { location.reload(); });
      return;
    }
    if (!G || !PL || !MAP || !window.GQTools || !window.GQExtras) { document.getElementById('view').textContent = 'GCSE Quest is updating. Please close it, wait ten minutes and open it again. Your progress is safe.'; return; }
  }

  var view, store, P, pack, memoryOnly = false, damaged = false, memo = {};
  var tab = 'home', subjectId = null, tool = 'checklist', lessonId = null, picked = {};
  var match = null, cardFlip = false, pending = null, opened = {};
  function today() { return G.iso(new Date()); }
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function niceDate(d, withYear) {
    var x = new Date(d + 'T12:00:00'), days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return days[x.getDay()] + ' ' + x.getDate() + ' ' + months[x.getMonth()] + (withYear === false ? '' : ' ' + x.getFullYear());
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many || one + 's'); }

  /* ---------- small page helpers ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'value') el.value = v;
      else if (k === 'checked' || k === 'disabled' || k === 'selected' || k === 'open') el[k] = true;
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else if (typeof c === 'object') el.appendChild(c);
    else if (String(c).indexOf('^(') > -1 && !/^(option|textarea)$/i.test(el.tagName)) powers(el, String(c));
    else el.appendChild(document.createTextNode(String(c)));
  }
  /* 27^(2/3) is drawn with a raised power, and read aloud as "to the power". */
  function powers(el, text) {
    text.split(/\^\(([^()]{1,20})\)/).forEach(function (part, i) {
      if (i % 2) append(el, [h('span', { class: 'sr' }, ' to the power '), h('sup', {}, part.replace(/-/g, '\u2212'))]);
      else if (part) el.appendChild(document.createTextNode(part));
    });
  }
  var NS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  var ICONS = {
    star: 'M12 2l2.6 6.6L22 9l-5.5 4.7L18.2 21 12 17.1 5.8 21l1.7-7.3L2 9l7.4-.4z',
    crest: 'M12 2l8 3v7c0 5-3.5 8.3-8 10-4.5-1.7-8-5-8-10V5z M8 11l4-3 4 3-4 5z',
    ticket: 'M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4z M15 7v2 M15 11v2 M15 15v2',
    stamp: 'M9 3h6l-1 8h4v4H6v-4h4z M5 19h14'
  };
  function icon(name) { return s('svg', { viewBox: '0 0 24 24', 'class': 'ic ic-' + name, 'aria-hidden': 'true', focusable: 'false' }, s('path', { d: ICONS[name] })); }
  function btn(label, fn, cls, extra) { return h('button', Object.assign({ type: 'button', class: 'btn ' + (cls || ''), onclick: fn }, extra || {}), label); }
  function field(label, control, hint) { return h('label', { class: 'field' }, h('span', {}, label), control, hint ? h('small', { class: 'muted' }, hint) : null); }
  function input(type, value, attrs) { return h('input', Object.assign({ type: type, value: value === undefined ? '' : value }, attrs || {})); }
  function area(value, attrs) { var t = h('textarea', Object.assign({ rows: 3 }, attrs || {})); t.value = value || ''; return t; }
  function check(label, on, fn) { return h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: on, onchange: function (e) { fn(e.target.checked); } }), h('span', {}, label)); }
  function select(options, value, onchange, attrs) {
    return h('select', Object.assign({ onchange: onchange }, attrs || {}), options.map(function (o) {
      var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
      return h('option', { value: v, selected: String(v) === String(value) }, l);
    }));
  }
  function panel(title, cls) {
    var el = h('section', { class: 'panel ' + (cls || '') }, h('div', { class: 'strip dots', 'aria-hidden': 'true' }), title ? h('h2', {}, title) : null);
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  /* A panel that opens and closes, and remembers which. */
  function fold(key, title, note, open, body) {
    if (opened[key] === undefined) opened[key] = !!open;
    var box = h('details', { class: 'panel fold', open: opened[key] }, h('summary', {}, h('h2', {}, title), note ? h('span', { class: 'muted' }, note) : null));
    function fill() { if (!box.dataset.full) { box.dataset.full = '1'; append(box, body()); } }
    if (opened[key]) fill();
    box.addEventListener('toggle', function () { opened[key] = box.open; if (box.open) fill(); });
    return box;
  }
  function banner(kicker, title) {
    return h('div', { class: 'banner speed' }, h('div', { class: 'banner-box' }, h('span', { class: 'kicker' }, kicker), h('strong', {}, title)));
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, Math.max(3500, msg.length * 70));
  }
  function ask(message, yesLabel, onYes, extra) {
    var d = document.getElementById('dialog'), back = document.activeElement, label = back && (back.getAttribute('aria-label') || back.textContent);
    d.textContent = '';
    function close() {
      d.hidden = true;
      /* The screen may have been redrawn, so look for the same button again. */
      if (back && document.contains(back)) back.focus();
      else { var again = Array.prototype.filter.call(view.querySelectorAll('button'), function (b) { return (b.getAttribute('aria-label') || b.textContent) === label; })[0]; (again || document.getElementById('main')).focus(); }
    }
    var no = btn('Cancel', close);
    d.appendChild(h('div', { class: 'dialog-box', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': message }, h('p', {}, message),
      h('div', { class: 'row' }, extra ? btn(extra[0], extra[1]) : null, btn(yesLabel, function () { d.hidden = true; onYes(); close(); }, 'primary'), no)));
    d.onkeydown = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        var f = Array.prototype.slice.call(d.querySelectorAll('button')), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    };
    d.hidden = false; no.focus();
  }

  /* ---------- state ---------- */
  function save() {
    if (damaged) return false;
    memo = {};
    var ok = store.saveProgress(P) && store.savePack(pack);
    /* The main save comes first. If space runs out, the automatic copy makes way for it. */
    if (!ok && !memoryOnly) { store.clearSafetyCopy(); ok = store.saveProgress(P) && store.savePack(pack); }
    if (!ok && !memoryOnly) toast('Saving failed because this device is out of space for the app. Export a backup now.');
    var now = [P.settings.theme, P.settings.calm, P.settings.accent].join();
    if (now !== look) { look = now; store.saveLook(P.settings); }
    return ok || memoryOnly;
  }
  var later = null, look = '';
  function saveSoon() { clearTimeout(later); later = setTimeout(function () { later = null; save(); }, 700); }
  function saveNow() { if (later) { clearTimeout(later); later = null; save(); } }
  function update(fn) { if (fn) fn(); save(); render(); }
  function gain(type, xp, subj, key) {
    var r = G.award(P, type, xp, today(), subj, key);
    if (r.rankUp) {
      var b = document.getElementById('rankup'); b.textContent = '';
      b.appendChild(h('p', {}, h('strong', {}, 'Rank up: ' + r.rankUp)));
      b.appendChild(btn('Close', function () { b.hidden = true; document.getElementById('main').focus({ preventScroll: true }); }, '', { 'aria-label': 'Close the rank-up message' })); b.hidden = false;
    }
    return r.xp;
  }
  function award(id) { if (G.star(P, id, today())) toast('Merit Star earned: ' + starName(id)); }
  function subject(id) {
    if (memo['s:' + id]) return memo['s:' + id];
    var base = PK.subjects[id], over = pack.subjects[id];
    var custom = P.options.custom.filter(function (c) { return c.id === id; })[0], made = packParts(id);
    if (!base && (custom || made.length)) base = { id: id, name: custom ? custom.name : made[0].name || id, code: 'CUS', topics: [], questions: [], cards: [], notes: [], links: [], quests: ['Draw the key idea as a 4-panel strip from memory.'], board: '', specCode: '', versionLabel: '', tier: 'Higher', lastChecked: '' };
    if (!base && !over) return null;
    var m = G.mergeSubject(base, over);
    m.code = m.code || id.slice(0, 3).toUpperCase(); m.cards = m.cards || []; m.quests = m.quests || ['Draw the key idea as a 4-panel strip from memory.'];
    m.tier = m.tier || 'Higher'; m.name = m.name || id;
    m.notes = (m.notes || []).map(function (n) { return typeof n === 'string' ? { text: n } : n; });
    return (memo['s:' + id] = m);
  }
  function allIds() {
    var ids = Object.keys(PK.subjects);
    function add(i) { if (ids.indexOf(i) === -1) ids.push(i); }
    Object.keys(pack.subjects).forEach(add);
    P.options.custom.forEach(function (c) { add(c.id); });
    P.customPacks.forEach(function (k) { if (k.on) k.subjects.forEach(function (x) { add(x.id); }); });
    return ids;
  }
  function myIds() {
    if (memo.mine) return memo.mine;
    var ids = PK.core.concat(PK.science.combined, PK.chosen);
    P.options.shortlist.forEach(function (i) { if (ids.indexOf(i) === -1 && subject(i)) ids.push(i); });
    P.customPacks.forEach(function (k) { if (k.on) k.subjects.forEach(function (x) { if (ids.indexOf(x.id) === -1) ids.push(x.id); }); });
    return (memo.mine = ids);
  }
  function topics(id) { return subject(id).topics.filter(function (t) { return !t.retired; }); }

  /* ---------- content that is switched on ---------- */
  function packParts(id) {
    if (!memo.packs) memo.packs = P.customPacks.filter(function (k) { return k.on; }).reduce(function (a, k) { return a.concat(G.openPack(k)); }, []);
    return memo.packs.filter(function (x) { return x.subject === id; });
  }
  function fromPacks(id, what) { return packParts(id).reduce(function (a, x) { return a.concat(x[what]); }, []); }
  function unitId(u) { return u.id || G.slug(u.name); }
  function unitOn(id, u) {
    if (u.optional) return P.settings.texts.indexOf(unitId(u)) > -1;
    return (subject(id).archivedUnits || []).indexOf(unitId(u)) === -1;
  }
  function units(id) {
    if (!memo['u:' + id]) memo['u:' + id] = (LS[id] || []).filter(function (u) { return unitOn(id, u); }).concat(fromPacks(id, 'units'));
    return memo['u:' + id];
  }
  function lessonList(id) {
    if (!memo['l:' + id]) {
      var all = units(id).reduce(function (a, u) { return a.concat(u.lessons); }, []);
      memo['l:' + id] = all.map(function (l, i) { return [l, MAP.rank(l), i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; }).map(function (x) { return x[0]; });
    }
    return memo['l:' + id];
  }
  function learned(id) { return lessonList(id).filter(function (l) { return P.lessons[l.id]; }); }
  function live(q) { return !q.archived; }
  function mine(x) { return G.withEdits(P, x); }
  function cardsFor(id) {
    if (!memo['c:' + id]) memo['c:' + id] = subject(id).cards.concat(learned(id).reduce(function (a, l) { return a.concat(l.cards); }, []), fromPacks(id, 'cards'), P.customCards.filter(function (c) { return c.subject === id; })).map(mine);
    return memo['c:' + id];
  }
  function questionsFor(id) { return subject(id).questions.filter(live).concat(learned(id).reduce(function (a, l) { return a.concat(l.questions); }, []), fromPacks(id, 'questions'), P.customQuestions.filter(function (c) { return c.subject === id; })).map(mine); }
  function examFor(id) {
    if (!memo['x:' + id]) {
      var off = {};
      (LS[id] || []).forEach(function (u) { if (!unitOn(id, u)) off[unitId(u)] = true; });
      memo['x:' + id] = window.GQExam.filter(function (x) { return x.subject === id && !(x.unit && off[x.unit]); }).concat(fromPacks(id, 'exam')).map(mine);
    }
    return memo['x:' + id];
  }
  function deck() { return myIds().reduce(function (a, id) { return a.concat(cardsFor(id)); }, []); }
  function queue() { return memo.queue || (memo.queue = PL.dayQueue(P, deck(), today())); }
  function dueCount(id) { return cardsFor(id).filter(function (c) { return G.isDue(P.sched[c.id], today()); }).length; }

  /* One row per topic: its lessons, exam questions and how strong it looks. */
  function topicRows(id) {
    if (memo['t:' + id]) return memo['t:' + id];
    var ls = lessonList(id), ex = examFor(id);
    return (memo['t:' + id] = topics(id).map(function (t) {
      var row = { id: id, topic: t, key: id + ':' + t.id, subject: subject(id).name, lessons: ls.filter(function (l) { return l.topic === t.id; }), exam: ex.filter(function (x) { return x.topic === t.id; }) };
      row.strength = PL.strength(P, row, row.key);
      return row;
    }));
  }
  function allRows() { return myIds().reduce(function (a, id) { return a.concat(topicRows(id)); }, []); }
  function weakRow() { if (memo.weak === undefined) memo.weak = PL.weakest(P, allRows(), today()); return memo.weak; }
  function courses() {
    return myIds().map(function (id) { return { id: id, lessons: lessonList(id).map(function (l) { return { id: l.id, when: MAP.when(l) || l.stage && { y9: 'y9', y10: 'y10a', y11: 'y11a' }[l.stage] || 'y10a' }; }) }; }).filter(function (c) { return c.lessons.length; });
  }
  function week() {
    if (memo.week) return memo.week;
    var w = PL.weekPlan(P, courses(), today());
    if (!P.demo && (!P.week || P.week.start !== w.start || P.week.lessons.join() !== w.lessons.join())) { P.week = { start: w.start, lessons: w.lessons }; if (!damaged) store.saveProgress(P); }
    return (memo.week = w);
  }
  function findLesson(id) {
    var found = null;
    myIds().concat(allIds()).some(function (sid) { return lessonList(sid).some(function (l) { if (l.id === id) { found = { lesson: l, subject: sid }; return true; } return false; }); });
    return found;
  }
  function redTopics() { return allRows().filter(function (r) { return P.rag[r.key] === 'r'; }); }
  function starName(id) {
    var names = { 'first-briefing': 'First Daily Briefing', 'first-sprint': 'First Focus Sprint', 'first-blurt': 'Closed-book Recall', 'cards-25': '25 Card Reviews', 'error-fix': 'Comeback: error re-tested', 'streak-7': '7-day Streak', 'streak-30': '30-day Streak', 'first-mock': 'First Mock Logged', 'first-paper': 'First Full Paper', 'rag-10': '10 Topics Rated', 'week-done': 'A Full Week of Lessons', shortlist: 'Options Shortlist', backup: 'Backup Saved' };
    if (names[id]) return names[id];
    if (id.indexOf('boss-') === 0) { var sub = subject(id.slice(5)); return 'Boss Chapter: ' + (sub ? sub.name : id.slice(5)); }
    return id;
  }
  function phase() {
    if (P.settings.phase !== 'auto') return P.settings.phase;
    var y10 = PL.milestone(P, 'y10'), gc = PL.milestone(P, 'gcse'), t = today();
    if (y10 && t < y10) return 'options';
    if (gc && G.daysBetween(t, gc) <= 240) return 'final';
    return 'training';
  }
  var PHASES = { options: 'Options Arc (choosing GCSEs)', training: 'Year 10 Training Arc (building the courses)', final: 'Final Exam Arc (Year 11 revision)' };
  function go(t, sid, tl) { saveNow(); lessonId = null; picked = {}; tab = t; if (sid !== undefined) subjectId = sid; if (tl) tool = tl; match = null; cardFlip = false; render(); window.scrollTo(0, 0); var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }
  function openLesson(id) {
    saveNow(); lessonId = id; picked = {};
    if (id) { var f = findLesson(id); if (f) { tab = 'study'; subjectId = f.subject; tool = 'lessons'; } }
    render(); window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true });
  }
  /* Records that a topic was practised today, so tomorrow's suggestion moves on. */
  function practised(subj, topicId) { if (topicId) P.focus[subj + ':' + topicId] = today(); P.awarded['weakdone:' + today()] = today(); }
  function has(date, type) { return P.events.some(function (e) { return e.date === date && (Array.isArray(type) ? type.indexOf(e.type) > -1 : e.type === type); }); }

  /* ---------- demo ---------- */
  function demoProgress() {
    var p = G.freshProgress(), t = today();
    p.demo = true;
    [6, 5, 4, 2, 1].forEach(function (n, i) { G.award(p, 'sprint', 60, G.addDays(t, -n), 'maths'); G.award(p, 'cards', 20, G.addDays(t, -n), i % 2 ? 'combined-science' : 'history'); });
    p.passDays = [G.addDays(t, -3)];
    p.rag = { 'maths:m-algebra': 'a', 'maths:m-number': 'g', 'maths:m-trig': 'r', 'english-language:e-fiction': 'a', 'history:h-ger-1': 'r' };
    p.errors = [{ id: 'e-demo', date: G.addDays(t, -2), subject: 'maths', what: 'Added the percentages instead of multiplying.', cause: 'Method or concept', rule: 'Write each change as a multiplier first.', fixed: false }];
    p.mocks = [{ id: 'm1', subject: 'maths', date: G.addDays(t, -40), grade: 5, target: 8 }, { id: 'm2', subject: 'maths', date: G.addDays(t, -5), grade: 6, target: 8 }];
    p.stars['first-sprint'] = G.addDays(t, -6);
    return p;
  }

  /* ---------- Home ---------- */
  function notices() {
    var t = today(), out = [], should = PL.stageFor(P, t), order = G.STAGES;
    if (!P.settings.tipDismissed && !window.matchMedia('(display-mode: standalone)').matches && !navigator.standalone) {
      out.push(panel('Add to your iPad Home Screen', 'tip',
        h('ol', {}, h('li', {}, 'Open this page in Safari.'), h('li', {}, 'Tap Share, then Add to Home Screen.'), h('li', {}, 'Switch on \"Open as Web App\", then tap Add.'), h('li', {}, 'Always open GCSE Quest from that icon.')),
        h('p', {}, 'Do this before entering your own progress. Safari can clear website data after 7 days without a visit, and the Home Screen app keeps its own separate save. Back up regularly too.'),
        btn('Got it', function () { update(function () { P.settings.tipDismissed = true; }); })));
    }
    if (G.backupDue(P, t)) {
      out.push(h('div', { class: 'notice' }, h('p', {}, h('strong', {}, 'Time for a backup. '), P.lastBackup ? 'The last one was ' + niceDate(P.lastBackup) + '.' : 'You have not made one yet.'),
        h('div', { class: 'row' }, btn('Export backup', exportBackup, 'primary'), btn('Remind me in a week', function () { update(function () { P.backupSnooze = G.addDays(t, 7); }); }))));
    }
    if (!P.demo && order.indexOf(should) > order.indexOf(P.settings.stage) && P.settings.stageAsked !== should) {
      out.push(h('div', { class: 'notice' }, h('p', {}, h('strong', {}, 'Ready for ' + G.STAGE_NAMES[should] + '? '), 'Moving up shows longer exam questions first. Nothing is removed.'),
        h('div', { class: 'row' }, btn('Move to ' + G.STAGE_NAMES[should], function () { update(function () { P.settings.stage = should; P.settings.stageAsked = should; }); toast('You are now on ' + G.STAGE_NAMES[should] + '. Check your exam boards in Updates.'); }, 'primary'),
          btn('Not yet', function () { update(function () { P.settings.stageAsked = should; }); }))));
    }
    var chosen = PL.milestone(P, 'options');
    if (!P.demo && chosen && chosen < t && !P.settings.hideOptions && !P.settings.optionsAsked) {
      out.push(h('div', { class: 'notice' }, h('p', {}, h('strong', {}, 'Options all chosen? '), 'You can put the Options tab away. It comes back from the Guide.'),
        h('div', { class: 'row' }, btn('Hide the Options tab', function () { update(function () { P.settings.hideOptions = true; P.settings.optionsAsked = true; }); }, 'primary'), btn('Keep it', function () { update(function () { P.settings.optionsAsked = true; }); }))));
    }
    var rest = P.pauseRanges.filter(function (r) { return t >= r.from && t <= r.to; })[0];
    if (rest) out.push(h('div', { class: 'notice' }, h('p', {}, h('strong', {}, 'Planned break until ' + niceDate(rest.to) + '. '), 'Your streak is safe. Anything you do still counts.')));
    return out;
  }
  /* A long queue is normal once the course is big, so past 40 it is described and not counted. */
  var MANY = 40;
  function cardStatus(q) {
    if (q.list.length) return plural(q.list.length, 'card') + ' to do, all subjects mixed. About ' + Math.max(1, Math.round(q.list.length * 0.4)) + ' minutes.';
    if (q.waiting > 0) return q.waiting > MANY ? q.done + ' done today. The rest can wait. Stop here, or do 10 more.' : q.done + ' done today, ' + q.waiting + ' can wait. Rest, or do 10 more.';
    return q.done ? 'All caught up for today.' : 'No cards due. Finish a lesson to add some.';
  }
  function moreCards() { update(function () { var t = today(); P.extra = { date: t, n: (P.extra && P.extra.date === t ? P.extra.n : 0) + 10 }; }); go('review'); }
  var PRACTICE = ['weak', 'exam', 'gym', 'mix', 'paper', 'match'];
  function tasksToday() {
    var t = today(), q = queue(), w = week(), weak = weakRow(), out = [], next = w.next && findLesson(w.next), did = has(t, 'lesson');
    out.push({ k: 'cards', title: 'Flashcards', text: cardStatus(q), done: !q.list.length, go: function () { if (!q.list.length && q.waiting > 0) moreCards(); else go('review'); }, label: !q.list.length && q.waiting > 0 ? 'Do 10 more' : null, idle: !q.list.length && !q.waiting });
    if (next) out.push({ k: 'lesson', title: did ? 'Another lesson' : 'Next lesson', text: subject(next.subject).name + ': ' + next.lesson.title + '. About 15 minutes.', done: did, go: function () { openLesson(next.lesson.id); } });
    else {
      var spare = w.spare && findLesson(w.spare);
      out.push({ k: 'lesson', title: 'Next lesson', text: w.resting ? 'No lessons planned this week. Enjoy the break.' : spare ? 'This week\u2019s lessons are done. Rest, or start next week early.' : 'Every lesson is done. Keep your cards and papers going.', done: true, go: function () { if (spare) openLesson(spare.lesson.id); }, label: spare ? 'Start next' : null, idle: !spare });
    }
    if (weak) {
      var why = weak.strength.proof ? weak.strength.label + ' (' + weak.strength.score + ' of 100)' : 'You rated this Red';
      out.push({ k: 'weak', title: 'Practise a weak spot', text: weak.subject + ': ' + weak.topic.name + '. ' + why + '.', done: P.awarded['weakdone:' + t] === t || has(t, PRACTICE), go: function () { practise(weak); } });
    } else out.push({ k: 'weak', title: 'Practise a weak spot', text: 'Finish a lesson or rate your topics, and this will choose one for you.', done: has(t, PRACTICE) || !!P.awarded['rate:' + t], go: function () { go('study', myIds()[2] || myIds()[0], 'checklist'); } });
    return out;
  }
  /* Picks the kind of practice that fits the topic, and varies it from day to day. */
  function practise(row) {
    var odd = Math.floor(G.daysBetween('2026-01-01', today())) % 2, t = today();
    var ex = tools.shown(row.exam).filter(function (x) { return G.isDue(P.sched[x.id], t); }), gym = tools.gymFor(row.id, row.topic), qs = questionsFor(row.id).filter(function (q) { return row.lessons.some(function (l) { return l.questions.some(function (y) { return y.id === q.id; }) && P.lessons[l.id]; }); });
    var ways = [];
    if (gym.length) ways.push(function () { go('study', row.id, 'gym'); tools.openGym(row.id, gym[0]); });
    if (ex.length) ways.push(function () { go('study', row.id, 'exam'); tools.openExam(ex[Math.floor(Math.random() * ex.length)]); });
    if (qs.length >= 3) ways.push(function () { go('study', row.id, 'mix'); tools.openMix(row.id, row.topic.id); });
    if (!ways.length) { var l = row.lessons.filter(function (x) { return !P.lessons[x.id]; })[0] || row.lessons[0]; if (l) openLesson(l.id); else go('study', row.id, 'checklist'); return; }
    ways[odd % ways.length]();
  }
  function home() {
    var t = today(), out = notices(), ph = phase(), tasks = tasksToday(), w = week();
    var all = tasks.every(function (x) { return x.done; });
    if (all && !P.demo && !P.awarded['brief:' + t] && P.activeDays.indexOf(t) > -1) { gain('briefing', 30, '', 'brief:' + t); award('first-briefing'); save(); }
    out.push(panel('Today', 'dossier', h('p', { class: 'stamp' }, icon('stamp'), all ? 'Complete' : niceDate(t, false)),
      h('ul', { class: 'tasks' }, tasks.map(function (x) {
        return h('li', {}, h('div', {}, h('strong', {}, (x.done ? '✓ ' : '○ ') + x.title), h('span', {}, x.text)),
          x.idle ? null : btn(x.label || (x.done ? 'Again' : 'Start'), x.go, x.done ? '' : 'primary', { 'aria-label': (x.label || (x.done ? 'Again' : 'Start')) + ': ' + x.title }));
      })), h('p', { class: 'muted' }, 'Finish all three for a 30 XP bonus.')));

    var paper = (ph === 'final' || P.settings.stage === 'y11') && PL.nextPaper(P, window.GQPapers.list, t);
    out.push(panel('This week', '',
      w.lessons.length ? h('ul', { class: 'plain ticks' }, w.lessons.map(function (id) {
        var f = findLesson(id), done = P.lessons[id];
        return f ? h('li', {}, h('span', {}, (done ? '✓ ' : '○ ') + subject(f.subject).name + ': ' + f.lesson.title), btn(done ? 'Look again' : 'Open', function () { openLesson(id); }, 'small', { 'aria-label': (done ? 'Look again: ' : 'Open: ') + f.lesson.title })) : null;
      })) : h('p', {}, w.resting ? 'A planned break, so no lessons this week.' : 'No lessons left in the plan.'),
      paper ? h('p', {}, h('strong', {}, 'Paper section this week: '), paper.paper.subjectName + ', ' + paper.paper.name + ', ' + paper.section.name + ' (' + paper.section.minutes + ' minutes). ', btn('Open papers', function () { go('study', paper.paper.subject, 'papers'); }, 'small')) : null,
      w.left ? h('p', { class: 'muted' }, planText(w)) : null));

    var soon = PL.upcoming(P, t).slice(0, 4);
    out.push(panel('Next dates', '', h('ul', { class: 'dates' }, soon.map(function (m) {
      var n = G.daysBetween(t, m.date);
      return h('li', {}, h('strong', { class: 'big' }, String(n)), h('span', {}, (n === 1 ? 'day to ' : 'days to ') + m.label), h('small', { class: 'muted' }, niceDate(m.date) + (m.estimate ? ', estimate' : '')));
    })), btn('All dates and breaks', function () { go('dates'); })));

    var rank = G.rankFor(P.xp), st = G.streak(P, t);
    out.push(h('div', { class: 'grid two' },
      panel('Rank and XP', '', h('p', { class: 'rank' }, icon('crest'), rank.name, h('small', {}, ' ' + P.xp + ' XP')),
        h('progress', { max: 100, value: rank.pct, 'aria-label': 'Progress to next rank' }),
        h('p', {}, rank.next ? (rank.nextAt - P.xp) + ' XP to ' + rank.next : 'Top rank reached.'), xpGuide()),
      panel('Study Streak', '', h('p', { class: 'big' }, st + (st === 1 ? ' day' : ' days')),
        h('div', { class: 'pass' }, icon('ticket'), h('span', {}, 'Standby Passes left this month: ' + G.passesLeft(P, t) + ' of ' + G.PASSES_PER_MONTH)),
        h('p', { class: 'muted' }, 'Rest is part of training. Passes cover missed days by themselves when they can cover the whole gap. For a holiday, plan a break instead.'),
        h('div', { class: 'row' }, btn('Use a Standby Pass today', function () { update(function () { toast(G.usePass(P, t) ? 'Standby Pass used. Rest well.' : 'No pass needed or none left.'); }); }), btn('Plan a break', function () { go('dates'); })))));

    out.push(fold('home-more', 'Stars, passions and rewards', plural(Object.keys(P.stars).length, 'star'), false, extrasPanel));
    out.push(backupPanel());
    return out;
  }
  function planText(w) {
    var end = PL.WHEN_NAMES[w.now];
    var text = w.left + ' of ' + w.total + ' lessons left. To keep up with school you need about ' + (w.need < 1 ? 'one' : w.need) + ' a week for now (' + end + ').';
    return text + (w.tight ? ' That is more than your limit of ' + P.settings.weeklyLessons + '. Raise the limit in the Guide, or tick off lessons you already know.' : '');
  }
  function extrasPanel() {
    var stars = Object.keys(P.stars), tagIn = input('text', '', { maxlength: 60 }), rIn = input('text', '', { maxlength: 120 }), rXp = input('number', 500, { min: 0, step: 50 });
    return [h('h3', {}, 'Merit Stars'), stars.length
      ? h('ul', { class: 'stars' }, stars.map(function (i) { return h('li', { class: 'badge' }, icon('star'), starName(i)); }))
      : h('p', {}, 'No stars yet. Finish a focus sprint to earn your first.'),
    h('h3', {}, 'My Passions'), h('ul', { class: 'chips' }, P.passions.map(function (tag, i) {
      return h('li', {}, btn(tag + '  ✕', function () { update(function () { P.passions.splice(i, 1); }); }, 'chip', { 'aria-label': 'Remove ' + tag }));
    })), field('Add a passion', tagIn), btn('Add', function () { if (tagIn.value.trim()) update(function () { P.passions.push(tagIn.value.trim()); }); }),
    h('h3', {}, 'Real-World Rewards'), h('p', { class: 'muted' }, 'Agree these together with a parent.'), h('ul', { class: 'plain' }, P.rewards.map(function (r, i) {
      return h('li', {}, h('span', {}, h('strong', {}, r.text), ' at ' + r.xp + ' XP ', r.claimed ? '(enjoyed)' : P.xp >= r.xp ? '(unlocked)' : '(locked)'),
        h('span', { class: 'row' }, P.xp >= r.xp && !r.claimed ? btn('Mark enjoyed', function () { update(function () { r.claimed = true; }); }) : null,
          btn('Remove', function () { update(function () { P.rewards.splice(i, 1); }); }, '', { 'aria-label': 'Remove ' + r.text })));
    })), field('Reward', rIn), field('XP needed', rXp), btn('Add reward', function () { if (rIn.value.trim()) update(function () { P.rewards.push({ id: uid('r'), text: rIn.value.trim(), xp: Math.max(0, +rXp.value || 0), claimed: false }); }); })];
  }
  var XP_WAYS = [['Finish a lesson', '15 XP, once per lesson'], ['Flashcards', '2 XP per card, once per card per day'], ['Exam Practice', '10 XP per question you write and mark, up to 3 a day'], ['Finish a paper section', '40 XP, once a day'], ['Mixed Review', '3 XP per correct answer, up to 30 a day in each subject'], ['Skills Gym', '2 XP per correct answer, up to 30 a day in maths and in science'], ['Focus Timer', '25, 30 or 45 minutes gives 15, 20 or 30 XP'], ['Rival Match', '5 XP per correct answer, first match of the day in each subject'], ['Blurting, fix a mistake, Creative Quest, log a mock', '10 XP each'], ['Add a mistake to Tactical Review', '5 XP'], ['All three tasks in Today', '30 XP bonus']];
  function xpGuide() {
    return h('details', {}, h('summary', {}, 'How to earn XP'), h('ul', {}, XP_WAYS.map(function (w) { return h('li', {}, h('strong', {}, w[0] + ': '), w[1] + '.'); })),
      h('p', { class: 'muted' }, 'Ranks: ' + G.RANKS.map(function (r) { return r[0] + ' ' + r[1]; }).join(', ') + '. XP rewards effort and practice. It is not a grade.'));
  }

  /* ---------- the mixed flashcard deck ---------- */
  function reviewView() {
    var q = queue(), c = q.list[0];
    var total = q.list.length + q.done;
    if (!c) {
      return [btn('← Home', function () { go('home'); }), panel('Flashcards', 'focus',
        h('p', { class: 'big-text' }, q.waiting > MANY ? plural(q.done, 'card') + ' done today.' : q.waiting > 0 ? q.done + ' of ' + (q.done + q.waiting) + ' due cards done today.' : q.done ? 'All caught up. ' + plural(q.done, 'card') + ' done today.' : 'No cards due today.'),
        q.waiting > 0 ? [h('p', {}, 'That is your daily limit. The rest will wait, most urgent first. Rest, or do 10 more.'), h('div', { class: 'row' }, btn('Rest now', function () { go('home'); }, 'primary'), btn('Do 10 more', moreCards))]
          : h('p', {}, 'Finish a lesson to add its cards to your deck.'))];
    }
    return [btn('← Home', function () { go('home'); }), panel('Flashcards', 'focus',
      h('p', { class: 'muted' }, 'Card ' + (q.done + 1) + ' of ' + total + ' today. All subjects are mixed, with the most urgent first.' + (q.waiting > MANY ? ' The rest can wait for another day.' : q.waiting > 0 ? ' ' + q.waiting + ' more can wait for another day.' : '')),
      h('progress', { max: total, value: q.done, 'aria-label': q.done + ' of ' + total + ' done' }), flash(c))];
  }
  function flash(c) {
    var st = P.sched[c.id];
    return h('div', { class: 'flash' }, h('p', { class: 'kicker' }, subject(c.subject).name + ' · ' + (st ? 'Box ' + st.box + ' of ' + G.MAX_BOX : 'New card')), h('p', { class: 'big-text' }, c.front),
      cardFlip ? [h('hr'), h('p', { class: 'big-text' }, c.back), c.note ? h('p', { class: 'mynote' }, h('strong', {}, 'My note: '), c.note) : null, c.verification === 'teacher-checked' ? h('p', { class: 'badge' }, 'Teacher checked') : null,
        h('div', { class: 'row' }, btn('Got it', function () { rateCard(c, true, true); }, 'primary', { id: 'rate-yes' }), btn('Got it, but unsure', function () { rateCard(c, true, false); }), btn('Not yet', function () { rateCard(c, false); })),
        h('p', { class: 'muted' }, st ? 'Got it: back in ' + days(Math.min(G.MAX_BOX, st.box + 1), c) + '. Unsure: back in ' + days(st.box, c) + '. Not yet: tomorrow.' : 'Got it: back in 2 days. Anything else: tomorrow.'),
        extras.editor(c, 'card')]
        : btn('Say your answer, then reveal', function () { cardFlip = true; render(); var y = document.getElementById('rate-yes'); if (y) y.focus(); }, 'primary', { id: 'flip' }));
  }
  function days(box, c) { var d = G.gapFor(box, G.daysBetween(today(), PL.examDate(P, c.subject))); return d === 1 ? '1 day' : d + ' days'; }
  function rateCard(c, ok, sure) {
    var t = today();
    cardFlip = false;
    update(function () {
      P.sched[c.id] = G.review(P.sched[c.id], ok, t, { sure: sure, exam: PL.examDate(P, c.subject) });
      gain('cards', 2, c.subject, 'card:' + c.id + ':' + t);
      if (P.totals.cards >= 25) award('cards-25');
    });
    var f = document.getElementById('flip'); if (f) f.focus();
  }

  /* ---------- backup ---------- */
  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function shareFile(name, blob, fallback, done) {
    var file;
    try { file = new File([blob], name, { type: blob.type }); } catch (e) { file = null; }
    function plain() { fallback(); if (done) done(); }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).then(function () { if (done) done(); }, function (e) { if (e.name !== 'AbortError') plain(); });
    } else plain();
  }
  function exportBackup() {
    saveNow();
    var name = 'gcse-quest-backup-' + today() + '.json', was = P.lastBackup;
    P.lastBackup = today();
    var text = G.makeBackup(P, pack, today());
    P.lastBackup = was;
    shareFile(name, new Blob([text], { type: 'application/json' }), function () { download(name, text, 'application/json'); }, function () { update(function () { P.lastBackup = today(); P.backupSnooze = ''; award('backup'); }); });
  }
  function takeOver(res, message) {
    tools.reset(); damaged = false; P = res.progress; pack = res.pack; MAP.carryRatings(P); G.compact(P, today()); memo = {}; applyTheme();
    if (!save()) toast('There was not enough space to keep this. Try again after closing other apps.'); else toast(message);
    go('home');
  }
  function restore(file) {
    var r = new FileReader();
    r.onload = function () {
      var res = G.parseBackup(String(r.result));
      if (!res.ok) { toast(res.error); return; }
      ask('Replace what is on this device with the backup from ' + (G.isDate(res.exported) ? niceDate(res.exported) : 'an unknown date') + ' (' + res.progress.xp + ' XP)?', 'Restore', function () {
        if (!damaged) store.saveSafetyCopy(P, pack, today());
        takeOver(res, 'Backup restored.');
      });
    };
    r.readAsText(file);
  }
  function restoreField() { return field('Restore Backup (.json)', input('file', '', { accept: '.json,application/json', onchange: function (e) { if (e.target.files[0]) restore(e.target.files[0]); e.target.value = ''; } })); }
  function backupPanel() {
    return panel('Backup and restore', '', h('p', {}, 'Your progress lives only on this device. On iPad, choose \"Save to Files\" in the Share Sheet. ', P.lastBackup ? 'Last backup: ' + niceDate(P.lastBackup) + '.' : 'No backup yet.'),
      btn('Export Backup (.json)', exportBackup, 'primary'), restoreField());
  }

  /* ---------- Options Arc ---------- */
  function matchScore(r) {
    if (!r || !r.enjoy || !r.strength || !r.comfort || !r.bridge) return null;
    return Math.round((r.enjoy * 35 + r.strength * 30 + r.comfort * 15 + r.bridge * 20) / 5);
  }
  function options() {
    var O = P.options, t = today();
    var core = PK.core.concat(PK.science.combined);
    var rest = allIds().filter(function (i) { return PK.core.indexOf(i) === -1 && PK.chosen.indexOf(i) === -1 && ['combined-science', 'biology', 'chemistry', 'physics'].indexOf(i) === -1; });
    var custom = input('text', '', { maxlength: 60 });
    return [
      banner('Options Arc', 'Choose your GCSE options'),
      panel('England context (checked 28 December 2026)', '',
        h('p', {}, 'The EBacc has been removed as a school performance measure from 2025 to 2026. A revised national curriculum is due to be taught from September 2028, and updated GCSEs from September 2029 and 2030. Pupils starting Year 10 in 2027 should be on current specifications, although boards can still amend them. Your school sets its own option rules.'),
        link('Government announcement on the timetable', 'https://www.gov.uk/government/news/new-curriculum-will-make-school-unmissable')),
      panel('Your pathway: what is fixed and what you choose', '',
        h('p', {}, 'Based on last year\u2019s school options booklet for the Blue pathway. Your pathway is expected, not confirmed, and this year\u2019s rules may differ.'),
        h('p', {}, h('strong', {}, 'Everyone takes:')), h('ul', { class: 'chips' }, core.map(function (i) { return h('li', { class: 'badge' }, subject(i).name); })),
        h('p', {}, h('strong', {}, 'Already decided:')), h('ul', { class: 'chips' }, PK.chosen.map(function (i) { return h('li', { class: 'badge' }, subject(i).name); })),
        h('p', {}, h('strong', {}, 'Still to choose: 2 more subjects, plus a reserve.'), ' That makes 9 GCSEs.'),
        h('ul', {}, h('li', {}, 'You cannot take both Art and Design and Photography.'), h('li', {}, 'Business had a limit of 4 groups and Photography 1 group, so choose your reserve carefully.'), h('li', {}, 'Last year the deadline was 10 February. The date in this app is an estimate until school confirms it.'), h('li', {}, 'Science is Combined Science, worth 2 GCSE grades.'))),
      panel('Passion-Link Matcher', '', h('p', {}, 'Score 1 (low) to 5 (high). The match is a conversation starter, not a verdict.'),
        h('div', { class: 'grid three' }, rest.map(function (id) {
          var sub = subject(id), r = O.ratings[id] || {}, on = O.shortlist.indexOf(id) > -1, sc = matchScore(r);
          return h('article', { class: 'mini' + (on ? ' on' : '') }, h('h3', {}, sub.name),
            [['enjoy', 'Enjoyment'], ['strength', 'Strength'], ['comfort', 'Comfort with exam/coursework mix'], ['bridge', 'Creative or career bridge']].map(function (k) {
              return field(k[1], select([[0, 'Choose'], 1, 2, 3, 4, 5], r[k[0]] || 0, function (e) {
                update(function () { O.ratings[id] = Object.assign({}, O.ratings[id]); O.ratings[id][k[0]] = +e.target.value; P.awarded['rate:' + t] = t; });
              }));
            }),
            h('p', { class: 'score' }, sc === null ? 'Rate all four to see a match.' : 'Match: ' + sc + '%'),
            btn(on ? '✓ On shortlist' : 'Add to shortlist', function () {
              update(function () { if (on) O.shortlist.splice(O.shortlist.indexOf(id), 1); else O.shortlist.push(id); if (O.shortlist.length >= 3) award('shortlist'); });
            }, on ? 'primary' : '', { 'aria-pressed': String(on), 'aria-label': (on ? 'On shortlist: ' : 'Add to shortlist: ') + sub.name + (on ? '. Press to remove' : '') }));
        })),
        field('Add a custom subject', custom), btn('Add subject', function () {
          var n = custom.value.trim(); if (!n) return;
          update(function () { O.custom.push({ id: uid('custom'), name: n }); });
        })),
      panel('My Options Shortlist', '', h('p', {}, 'Take this to Options Evening.'),
        field('Notes and questions of my own', area(O.notes, { maxlength: 2000, onchange: function (e) { O.notes = e.target.value; save(); } })),
        h('div', { class: 'row' }, btn('Print shortlist', function () { printNode(sheet()); }, 'primary'), btn('Save shortlist as text', function () {
          var text = sheetText(); shareFile('my-options-shortlist.txt', new Blob([text], { type: 'text/plain' }), function () { download('my-options-shortlist.txt', text, 'text/plain'); });
        }))),
      panel('Finished choosing?', '', h('p', {}, 'Keep only your chosen subjects on the shortlist, then put this tab away. You can bring it back from the Guide.'), btn('Hide the Options tab', function () { P.settings.hideOptions = true; P.settings.optionsAsked = true; save(); go('home'); }))
    ];
  }
  var QUESTIONS = ['Exam board', 'Specification code', 'Tier', 'Coursework or non-exam %', 'What does a week of this course look like?'];
  function shortRows() {
    return P.options.shortlist.filter(subject).map(function (i) { return { name: subject(i).name, score: matchScore(P.options.ratings[i]) }; });
  }
  function sheet() {
    return h('div', { class: 'sheet' }, h('h1', {}, 'My Options Shortlist'), shortRows().map(function (r) {
      return h('div', { class: 'sheet-block' }, h('h2', {}, r.name + (r.score === null ? '' : ' (match ' + r.score + '%)')), h('ul', {}, QUESTIONS.map(function (q) { return h('li', {}, q + ': ______________________'); })));
    }), h('p', {}, P.options.notes));
  }
  function sheetText() {
    return 'My Options Shortlist\n\n' + shortRows().map(function (r) { return r.name + '\n' + QUESTIONS.map(function (q) { return '  ' + q + ': ____________'; }).join('\n'); }).join('\n\n') + '\n\n' + P.options.notes + '\n';
  }
  function printNode(node) {
    var a = document.getElementById('print-area'); a.textContent = ''; a.appendChild(node); window.print();
  }
  function link(label, url) { return G.isHttps(url || '') ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', class: 'link' }, label) : null; }

  /* ---------- Study hubs ---------- */
  var EMBLEMS = ['M20 4l16 32H4z', 'M20 4a16 16 0 100 32 16 16 0 000-32zm0 9a7 7 0 110 14 7 7 0 010-14z', 'M6 6h28v28H6zM6 6l28 28', 'M20 3l17 17-17 17L3 20z', 'M4 30L14 10l8 14 5-9 9 15z', 'M20 3l15 9v16l-15 9-15-9V12z'];
  function hubs() {
    var ids = myIds(), others = allIds().filter(function (i) { return ids.indexOf(i) === -1; });
    function cover(id, n) {
      var sub = subject(id), all = lessonList(id).length, done = learned(id).length, due = dueCount(id);
      return h('button', { type: 'button', class: 'cover', onclick: function () { go('study', id, all ? 'lessons' : 'checklist'); } },
        h('span', { class: 'strip dots', 'aria-hidden': 'true' }),
        h('span', { class: 'vol' }, 'VOL. ' + String(n + 1).padStart(2, '0') + ' · ' + sub.code),
        s('svg', { viewBox: '0 0 40 40', 'class': 'emblem', 'aria-hidden': 'true' }, s('path', { d: EMBLEMS[n % EMBLEMS.length], 'fill-rule': 'evenodd' })),
        h('span', { class: 'cover-title' }, sub.name),
        all ? h('progress', { max: all, value: done, 'aria-label': done + ' of ' + all + ' lessons done' }) : null,
        h('span', { class: 'muted' }, (all ? done + '/' + all + ' lessons · ' : '') + (due > MANY ? 'over ' + MANY + ' cards' : plural(due, 'card')) + ' due'));
    }
    return [banner('Study Studio', 'Subject Hubs: Grade 7 to 9'), h('div', { class: 'grid covers' }, ids.map(cover)),
      others.length ? panel('Other subjects', '', h('div', { class: 'row' }, others.map(function (i) { return btn(subject(i).name, function () { go('study', i, 'checklist'); }); }))) : null];
  }
  var helpers = { h: h, s: s, append: append, btn: btn, panel: panel, fold: fold, banner: banner, field: field, input: input, area: area, check: check, select: select, link: link, toast: toast, ask: ask, gain: gain, award: award, save: save, saveSoon: saveSoon, saveNow: saveNow, update: update, render: render, go: go, today: today, uid: uid, niceDate: niceDate, plural: plural,
    subject: subject, myIds: myIds, allIds: allIds, topics: topics, lessonList: lessonList, topicRows: topicRows, allRows: allRows, questionsFor: questionsFor, examFor: examFor, learned: learned, shuffled: shuffled, practised: practised, openLesson: openLesson, practise: practise, week: week, queue: queue,
    printNode: printNode, download: download, shareFile: shareFile, exportBackup: exportBackup, P: function () { return P; }, pack: function () { return pack; }, setPack: function (k) { pack = k; }, forget: function () { memo = {}; } };
  var extras = window.GQExtras(helpers);
  helpers.extras = extras;
  var tools = window.GQTools(helpers);
  helpers.tools = tools;
  var GROUPS = [['learn', 'Learn', ['lessons', 'links']], ['practise', 'Practise', ['mix', 'gym', 'exam', 'papers', 'match', 'quest']], ['remember', 'Remember', ['cards', 'timer']], ['track', 'Track', ['checklist', 'errors', 'mocks', 'nea']]];
  var TOOL_NAMES = { lessons: 'Lessons', links: 'Explore', mix: 'Mixed Review', gym: 'Skills Gym', exam: 'Exam Practice', papers: 'Full Papers', match: 'Rival Match', quest: 'Creative Quest', cards: 'Flashcards', timer: 'Recall and Timer', checklist: 'Checklist', errors: 'Tactical Review', mocks: 'Mocks and Papers', nea: 'Coursework' };
  function hasTool(t, id) {
    if (t === 'lessons') return lessonList(id).length > 0 || (LS[id] || []).length > 0;
    if (t === 'nea') return extras.hasNea(id);
    return tools.has(t, id);
  }
  function study() {
    if (!subjectId || !subject(subjectId)) return hubs();
    var sub = subject(subjectId);
    if (!hasTool(tool, subjectId)) tool = 'checklist';
    var views = { lessons: lessonsView, checklist: checklist, timer: timerView, cards: cardsView, match: matchView, quest: questView, errors: extras.views.errors, mocks: extras.views.mocks, nea: extras.views.nea, mix: tools.views.mix, gym: tools.views.gym, exam: tools.views.exam, papers: tools.views.papers, links: tools.views.links };
    var group = GROUPS.filter(function (g) { return g[2].indexOf(tool) > -1; })[0], here = group[2].filter(function (t) { return hasTool(t, subjectId); });
    return [h('div', { class: 'title' }, h('div', { class: 'title-row' }, h('h2', {}, sub.name), btn('← All subjects', function () { go('study', null); }, 'small')),
        h('p', { class: 'muted' }, [sub.board || 'Board not chosen', sub.specCode, untiered(sub.id) ? '' : sub.tier === 'Both' ? 'Both tiers' : sub.tier + ' tier'].filter(Boolean).join(' · ')),
        h('nav', { class: 'groups', 'aria-label': 'Kinds of study tool' }, GROUPS.map(function (g) {
          var first = g[2].filter(function (t) { return hasTool(t, subjectId); });
          return first.length ? btn(g[1], function () { go('study', subjectId, first[0]); }, g === group ? 'primary' : '', { 'aria-current': g === group ? 'true' : null }) : null;
        })),
        here.length > 1 ? h('nav', { class: 'subtabs', 'aria-label': group[1] + ' tools' }, here.map(function (t) { return btn(TOOL_NAMES[t], function () { go('study', subjectId, t); }, 'small' + (tool === t ? ' on' : ''), { 'aria-current': tool === t ? 'page' : null }); })) : null),
      views[tool](sub)];
  }
  function untiered(id) { return ['english-language', 'english-literature', 'history', 'rs'].indexOf(id) > -1; }
  function setSpec(id, k, v) {
    update(function () { pack.subjects[id] = Object.assign({ id: id }, pack.subjects[id]); pack.subjects[id][k] = v; });
  }
  var CLASS = { 'Needs work': 'low', 'Getting there': 'mid', Secure: 'high', 'Rated Red': 'low', 'Not started': 'none' };
  function meter(st) {
    return h('span', { class: 'meter ' + CLASS[st.label] }, h('span', { class: 'bar', 'aria-hidden': 'true' }, h('span', { style: 'width:' + (st.proof ? Math.max(4, st.score) : 0) + '%' })), h('span', {}, st.label + (st.proof ? ' (' + st.score + ')' : '')));
  }
  function checklist(sub) {
    var rows = topicRows(sub.id), links = [sub.board && PK.LINKS[sub.board], PK.LINKS.bitesize].filter(Boolean).concat(sub.links);
    var lName = input('text', '', { maxlength: 100 }), lUrl = input('url', '', { placeholder: 'https://' }), tName = input('text', '', { maxlength: 120 });
    return [
      panel('Topics: what the evidence says', '', h('p', { class: 'muted' }, 'The bar comes mostly from your cards, quizzes and exam marks, and a little from your own rating. Red: cannot do yet. Amber: with help. Green: from memory, unaided.'),
        h('ul', { class: 'topics' }, rows.map(function (r) {
          var tp = r.topic, key = r.key, st = r.strength;
          return h('li', {}, h('div', {}, h('strong', {}, tp.name), meter(st), r.lessons.length ? h('small', { class: 'muted' }, st.done + ' of ' + plural(st.total, 'lesson') + ' done' + (st.marks ? ', ' + plural(st.marks, 'exam mark') + ' logged' : '')) : null,
              st.unsure ? h('p', { class: 'note-line' }, 'You rated this Green, but recent answers say it needs another look.') : null,
              tp.tip ? h('p', {}, h('em', {}, 'Grade 7 to 9: '), tp.tip) : null),
            h('div', {}, h('div', { class: 'rag', role: 'group', 'aria-label': 'Rating for ' + tp.name }, [['r', 'Red'], ['a', 'Amber'], ['g', 'Green']].map(function (c) {
              return btn((P.rag[key] === c[0] ? '✓ ' : '') + c[1], function () { update(function () { P.rag[key] = c[0]; P.awarded['rate:' + today()] = today(); if (Object.keys(P.rag).length >= 10) award('rag-10'); }); }, 'small rag-' + c[0] + (P.rag[key] === c[0] ? ' sel' : ''), { 'aria-pressed': String(P.rag[key] === c[0]), 'aria-label': c[1] + ': ' + tp.name });
            })), r.lessons.length || r.exam.length ? btn('Practise', function () { practise(r); }, 'small', { 'aria-label': 'Practise: ' + tp.name }) : null));
        })),
        field('Add a topic from your specification', tName), h('div', { class: 'row' }, btn('Add topic', function () {
          var n = tName.value.trim(); if (!n) return;
          update(function () { var o = pack.subjects[sub.id] = Object.assign({ id: sub.id }, pack.subjects[sub.id]); o.topics = (o.topics || []).concat([{ id: uid('my'), name: n, tip: 'Explain it, apply it to a new example, then check the mark scheme.' }]); });
        }), btn('Print a revision sheet', function () { printNode(extras.revisionSheet(sub)); }))),
      panel('My specification', '', h('div', { class: 'grid three' },
        field('Exam board', select([['', 'Not chosen'], 'AQA', 'Edexcel', 'OCR', 'Eduqas', 'Custom'], sub.board, function (e) { setSpec(sub.id, 'board', e.target.value); })),
        field('Specification code', input('text', sub.specCode, { maxlength: 30, onchange: function (e) { setSpec(sub.id, 'specCode', e.target.value); } })),
        untiered(sub.id) ? null : field('Tier', select(['Higher', 'Foundation', 'Both'], sub.tier, function (e) { setSpec(sub.id, 'tier', e.target.value); }))),
        sub.tier === 'Foundation' ? h('p', { class: 'warn' }, 'In tiered subjects, Foundation tier is capped at grade 5. Speak to the teacher if you are aiming for 7 to 9.') : null),
      extras.arrangements(sub),
      panel('Past papers and revision links', '', h('ul', { class: 'plain' }, links.map(function (l) { return h('li', {}, link(l.label, l.url)); })), sub.board ? null : h('p', {}, 'Choose an exam board to see its past-paper page.'),
        field('Link name', lName), field('Web address', lUrl), btn('Add link', function () {
          if (!lName.value.trim() || !G.isHttps(lUrl.value)) { toast('Add a name and an address starting https://'); return; }
          update(function () { var o = pack.subjects[sub.id] = Object.assign({ id: sub.id }, pack.subjects[sub.id]); o.links = (o.links || []).concat([{ label: lName.value.trim(), url: lUrl.value }]); });
        }))
    ];
  }

  /* ---------- lessons ---------- */
  function lessonsView(sub) {
    var all = lessonList(sub.id), l = all.filter(function (x) { return x.id === lessonId; })[0];
    if (l) return lessonPage(sub, l);
    var w = week(), next = all.filter(function (x) { return !P.lessons[x.id] && w.lessons.indexOf(x.id) > -1; })[0] || all.filter(function (x) { return !P.lessons[x.id]; }).sort(function (a, b) { return PL.WHEN.indexOf(MAP.when(a) || 'y10a') - PL.WHEN.indexOf(MAP.when(b) || 'y10a'); })[0];
    var rows = topicRows(sub.id).filter(function (r) { return r.lessons.length; }), placed = {};
    rows.forEach(function (r) { r.lessons.forEach(function (x) { placed[x.id] = true; }); });
    rows = rows.map(function (r, i) { return [r, PL.WHEN.indexOf(whenOf(r)), i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; }).map(function (x) { return x[0]; });
    var loose = units(sub.id).map(function (u) { return { u: u, ls: u.lessons.filter(function (x) { return !placed[x.id]; }) }; }).filter(function (x) { return x.ls.length; });
    return [panel('Your course', '', h('p', {}, learned(sub.id).length + ' of ' + all.length + ' lessons done. Finishing a lesson adds its flashcards to your deck.'),
      h('progress', { max: all.length || 1, value: learned(sub.id).length, 'aria-label': 'Lessons done' }),
      next ? btn('Continue: ' + next.title, function () { openLesson(next.id); }, 'primary') : h('p', {}, all.length ? 'Every lesson is done. Keep your flashcards going.' : 'No lessons switched on.')),
      extras.unitChooser(sub, LS[sub.id] || []),
      rows.map(function (r) {
        var here = next && r.lessons.indexOf(next) > -1;
        return fold('topic:' + r.key, r.topic.name, (r.lessons.some(function (l) { return (MAP.when(l) || 'y10a') !== whenOf(r); }) ? 'From ' : '') + PL.WHEN_NAMES[whenOf(r)] + ' · ' + r.strength.done + ' of ' + r.strength.total + ' done · ' + r.strength.label, here, function () {
          return [lessonButtons(r.lessons), h('div', { class: 'row' }, r.strength.done || r.exam.length ? btn('Practise this topic', function () { practise(r); }, 'small', { 'aria-label': 'Practise this topic: ' + r.topic.name }) : null), extras.topicLinks(r.topic)];
        });
      }),
      loose.map(function (x) { return fold('unit:' + sub.id + unitId(x.u), x.u.name, x.u.stage, true, function () { return lessonButtons(x.ls); }); })];
  }
  function whenOf(r) { return r.lessons.map(function (l) { return MAP.when(l) || 'y10a'; }).sort(function (a, b) { return PL.WHEN.indexOf(a) - PL.WHEN.indexOf(b); })[0]; }
  function lessonButtons(ls) {
    return h('ul', { class: 'lessonlist' }, ls.map(function (x) {
      var q = P.quiz[x.id];
      return h('li', {}, btn((P.lessons[x.id] ? '✓ ' : '') + x.title + (q && q.right < 2 ? ' (check ' + q.right + '/' + q.total + ')' : ''), function () { openLesson(x.id); }));
    }));
  }
  function figure(d) {
    var pic = window.GQDiagram(d.id);
    return pic ? h('figure', { class: 'diagram' }, pic, d.caption ? h('figcaption', {}, d.caption) : null) : null;
  }
  /* In longer texts // starts a new paragraph and / with a space each side starts a new line of verse. */
  function paragraphs(text) {
    return String(text).split(/\s*\/\/\s*/).map(function (x) {
      return h('p', {}, x.split(' / ').map(function (line, i) { return i ? [h('br'), line] : line; }));
    });
  }
  helpers.figure = figure; helpers.paragraphs = paragraphs;
  function lessonPage(sub, l) {
    var qs = l.questions.map(mine), answered = qs.filter(function (q) { return picked[q.id] !== undefined; }).length, done = P.lessons[l.id];
    var right = qs.filter(function (q) { return picked[q.id] === q.answer; }).length, extra = MAP.extra(l);
    var topic = topics(sub.id).filter(function (t) { return t.id === l.topic; })[0], when = MAP.when(l);
    function finish(known) {
      var t = today();
      update(function () {
        P.lessons[l.id] = P.lessons[l.id] || t; if (!known) gain('lesson', 15, sub.id, 'lesson:' + l.id);
        if (qs.length && !known) {
          P.quiz[l.id] = { right: right, total: qs.length, date: t };
          qs.forEach(function (q) {
            var ok = picked[q.id] === q.answer;
            P.sched[q.id] = G.review(P.sched[q.id], ok, t);
            if (!ok && !P.errors.some(function (e) { return e.what === q.q && !e.fixed; })) P.errors.push({ id: uid('e'), date: t, subject: sub.id, what: q.q, cause: 'Not yet sorted', rule: '', fixed: false });
          });
          if (l.topic) P.focus[sub.id + ':' + l.topic] = t;
        }
        var w = week(); if (w.lessons.length && w.done === w.lessons.length) award('week-done');
      });
      toast(known ? 'Ticked off. Its flashcards are in your deck, so you will soon see if it has stuck.' : right < 2 && qs.length ? 'Lesson done. This one needs another look, so its questions will come back tomorrow.' : plural(l.cards.length, 'flashcard') + ' added.');
    }
    return [btn('← All lessons', function () { openLesson(null); }),
      panel(l.title, 'focus', h('p', { class: 'muted' }, [topic && topic.name, when && PL.WHEN_NAMES[when]].filter(Boolean).join(' · ')),
        h('h3', {}, 'Key points'), h('ul', { class: 'points' }, l.points.map(function (p) { return h('li', {}, p); })),
        (l.diagrams || []).concat(extra.diagrams || []).map(figure),
        (l.texts || []).map(function (x) { return h('blockquote', { class: 'extract' }, h('p', {}, h('strong', {}, x.title)), paragraphs(x.text)); }),
        l.quotes ? [h('h3', {}, 'Words to learn'), h('ul', { class: 'quotes' }, l.quotes.map(function (q) { return h('li', {}, h('q', {}, q.text), q.source ? h('cite', {}, ' ' + q.source) : null); }))] : null,
        l.example && l.example.q ? [h('h3', {}, 'Worked example'), h('p', { class: 'big-text' }, l.example.q), h('ol', {}, l.example.steps.map(function (x) { return h('li', {}, x); }))] : null,
        l.mistakes ? [h('h3', {}, 'Watch out'), h('ul', {}, l.mistakes.map(function (x) { return h('li', {}, x); }))] : null,
        extras.lessonLinks(l, topic)),
      panel('Quick check', 'focus', qs.length ? h('p', { class: 'muted' }, 'Cover the lesson and try these from memory.') : null, qs.map(function (q, n) {
        var order = mix(q), choice = picked[q.id];
        return h('div', { class: 'question' }, h('p', { class: 'big-text' }, (n + 1) + '. ' + q.q), h('div', { class: 'options' }, order.map(function (i) {
          var mark = choice === undefined ? '' : i === q.answer ? '✓ ' : i === choice ? '✗ ' : '';
          return btn(mark + q.options[i], function () { if (picked[q.id] === undefined) { picked[q.id] = i; render(); } }, '', { 'aria-pressed': String(choice === i) });
        })), choice === undefined ? null : h('div', {}, h('p', { role: 'status' }, (choice === q.answer ? 'Correct. ' : 'Not yet. ') + q.why), q.note ? h('p', { class: 'mynote' }, h('strong', {}, 'My note: '), q.note) : null, extras.editor(q, 'question')));
      }),
      done ? [h('p', { class: 'badge' }, 'Lesson done. ' + plural(l.cards.length, 'flashcard') + (l.cards.length === 1 ? ' is' : ' are') + ' in your deck.'),
        answered === qs.length && qs.length && !(P.quiz[l.id] && P.quiz[l.id].date === today() && P.quiz[l.id].right >= right) ? btn('Save this check: ' + right + ' of ' + qs.length, function () { finish(); }, 'primary') : null]
        : btn('Finish lesson and add flashcards (+15 XP)', function () { finish(); }, 'primary', { disabled: answered < qs.length }),
      !done && answered < qs.length ? h('p', { class: 'muted' }, 'Answer every question to finish.') : null,
      h('div', { class: 'row' }, done ? btn('Open flashcards', function () { go('study', sub.id, 'cards'); }) : btn('I already know this', function () { ask('Tick this off without the check? Its flashcards join your deck, and you earn no XP for it.', 'Tick it off', function () { finish(true); }); }), nextLesson(sub, l)))];
  }
  function nextLesson(sub, l) {
    var all = lessonList(sub.id), i = all.indexOf(l), n = all.slice(i + 1).concat(all.slice(0, i)).filter(function (x) { return !P.lessons[x.id]; })[0];
    return P.lessons[l.id] && n ? btn('Next lesson: ' + n.title, function () { openLesson(n.id); }) : null;
  }
  /* A steady shuffle for each visit, so answers do not move when the screen redraws. */
  var orders = {};
  function mix(q) {
    if (!orders[q.id]) {
      var o = q.options.map(function (_, i) { return i; });
      for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = o[i]; o[i] = o[j]; o[j] = x; }
      orders[q.id] = o;
    }
    return orders[q.id];
  }

  /* ---------- timer: the finishing time is saved, so closing the app does not lose it ---------- */
  var MODES = [['25', '25 min focus + 5 min break', 15], ['30', '30 min Exam Sprint', 20], ['45', '45 min Exam Sprint', 30]];
  function timeLeft() { return Math.max(0, Math.ceil((P.run.end - Date.now()) / 1000)); }
  function clock(n) { return (n >= 3600 ? Math.floor(n / 3600) + ':' : '') + String(Math.floor(n / 60) % 60).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); }
  function tick() {
    if (!P || damaged || !P.run || P.run.done) return;
    var left = timeLeft(), el = document.getElementById('clock');
    if (el) el.textContent = clock(left);
    if (left > 0) return;
    /* A timer that ran out long ago, with the app closed, is simply cleared. */
    if (P.run.kind !== 'paper' && Date.now() - P.run.end > 3 * 3600000) { P.run = null; save(); return; }
    if (P.run.kind === 'break') { P.run = null; toast('Break over.'); }
    else if (P.run.kind === 'sprint') { P.run.done = true; gain('sprint', P.run.xp, P.run.subject); award('first-sprint'); toast('Sprint complete. Now write down what you remember.'); }
    else { P.run.done = true; toast('Time is up. Finish your sentence, then mark your work.'); }
    save();
    /* Do not redraw while something is being typed. */
    if (!/TEXTAREA|INPUT/.test((document.activeElement || {}).tagName || '')) render();
  }
  function startRun(run) { P.run = run; save(); render(); }
  helpers.startRun = startRun; helpers.clock = clock; helpers.timeLeft = timeLeft;
  function timerView(sub) {
    var mode = h('select', {}, MODES.map(function (m) { return h('option', { value: m[0] }, m[1] + ' (' + m[2] + ' XP)'); }));
    var key = 'blurt:' + sub.id, draft = P.drafts[key];
    var blurt = area(draft ? draft.text : '', { rows: 8, maxlength: 4000, oninput: function (e) { if (e.target.value.trim()) P.drafts[key] = { text: e.target.value, date: today() }; else delete P.drafts[key]; saveSoon(); } });
    var run = P.run && (P.run.kind === 'sprint' || P.run.kind === 'break') ? P.run : null, going = run && !run.done;
    return [panel('Focus Timer', '', going
      ? [h('p', {}, (run.kind === 'break' ? 'Break' : 'Sprint') + ' · ' + ((subject(run.subject) || {}).name || '')), h('p', { id: 'clock', class: 'clock', role: 'timer' }, clock(timeLeft())), btn('Stop', function () { startRun(null); })]
      : [h('p', {}, 'Put your phone in another room, pick one task, then start.'), field('Length', mode), btn('Start', function () { var m = MODES.filter(function (x) { return x[0] === mode.value; })[0]; startRun({ kind: 'sprint', end: Date.now() + m[0] * 60000, xp: m[2], subject: sub.id, pomodoro: m[0] === '25' }); }, 'primary'),
        run && run.done && run.pomodoro ? btn('Start 5 min break', function () { startRun({ kind: 'break', end: Date.now() + 300000, subject: sub.id, xp: 0 }); }) : null]),
      panel('Closed-book Blurting', '', h('p', {}, 'Close your books. Write everything you remember about one topic. Then check your notes and add what you missed in another colour on paper, or note it below.'),
        field('My recall', blurt), btn('Save recall (+10 XP)', function () {
          if (blurt.value.trim().length < 20) { toast('Write a little more first.'); return; }
          update(function () { delete P.drafts[key]; P.blurts.push({ date: today(), subject: sub.id, text: blurt.value.trim() }); P.blurts = P.blurts.slice(-50); var got = gain('blurt', 10, sub.id, 'blurt:' + sub.id + ':' + today()); award('first-blurt'); toast(got ? 'Saved. +10 XP' : 'Saved.'); });
        }, 'primary'),
        P.blurts.filter(function (b) { return b.subject === sub.id; }).slice(-3).reverse().map(function (b) { return h('details', {}, h('summary', {}, 'Recall from ' + b.date), h('p', { class: 'pre' }, b.text)); }))];
  }

  /* ---------- flashcards in one subject ---------- */
  function cardsView(sub) {
    var all = cardsFor(sub.id), q = PL.dayQueue(P, all, today(), { all: true }), c = q.list[0], own = P.customCards.filter(function (x) { return x.subject === sub.id; });
    var notes = area('', { rows: 5, maxlength: 6000 });
    var front = input('text', '', { maxlength: 400 }), back = area('', { maxlength: 600 });
    return [panel('Flashcards: ' + sub.name, 'focus', h('p', { class: 'muted' }, q.list.length + ' due of ' + all.length + '. Boxes return after 1, 2, 4, 7, 14, 30, 60 and 120 days, and sooner as exams get close.'),
      h('p', {}, btn('Better: all subjects mixed', function () { go('review'); }, 'small')),
      c ? flash(c) : h('p', {}, all.length ? 'All caught up. Come back when cards are due.' : 'No cards yet. Add your first one below.')),
      panel('Make cards from my notes', '', h('p', {}, 'After a school lesson, type one card per line as: question | answer'),
        field('My notes', notes), btn('Make cards', function () {
          var made = notes.value.split('\n').map(function (line) { var i = line.indexOf('|'); return i < 0 ? null : [line.slice(0, i).trim(), line.slice(i + 1).trim()]; }).filter(function (x) { return x && x[0] && x[1]; });
          if (!made.length) { toast('Use the form: question | answer'); return; }
          update(function () { made.forEach(function (m) { P.customCards.push({ id: uid('card'), subject: sub.id, front: m[0].slice(0, 400), back: m[1].slice(0, 600) }); }); });
          toast(made.length + (made.length === 1 ? ' card made.' : ' cards made.'));
        }),
        field('Or one card: question', front), field('Answer', back), btn('Add card', function () {
          if (!front.value.trim() || !back.value.trim()) { toast('Fill in both sides.'); return; }
          update(function () { P.customCards.push({ id: uid('card'), subject: sub.id, front: front.value.trim(), back: back.value.trim() }); });
        })),
      own.length ? fold('own:' + sub.id, 'Cards I made', plural(own.length, 'card'), false, function () {
        return h('ul', { class: 'plain' }, own.map(function (x) {
          return h('li', { class: 'block' }, field('Question', input('text', x.front, { maxlength: 400, onchange: function (e) { if (e.target.value.trim()) { x.front = e.target.value.trim(); save(); } } })), field('Answer', area(x.back, { maxlength: 600, onchange: function (e) { if (e.target.value.trim()) { x.back = e.target.value.trim(); save(); } } })),
            btn('Delete card', function () { ask('Delete this card?', 'Delete', function () { update(function () { P.customCards.splice(P.customCards.indexOf(x), 1); delete P.sched[x.id]; }); }); }, 'small', { 'aria-label': 'Delete card: ' + x.front.slice(0, 60) }));
        }));
      }) : null];
  }

  /* ---------- Rival Match ---------- */
  function matchView(sub) {
    var qs = questionsFor(sub.id);
    if (match && match.subject !== sub.id) match = null;
    var out = [banner('Rival Match / Boss Chapter', sub.name)];
    if (!match) {
      out.push(panel('Kick-off', '', h('p', {}, qs.length + ' original practice questions available, up to 10 per match. Finished lessons add more. Score 80% or more on at least 5 for a Merit Star. XP counts on the first match of each day.'),
        qs.length ? btn('Start match', function () { match = { subject: sub.id, qs: qs.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10).map(shuffled), picks: [], i: 0, result: null }; render(); }, 'primary') : h('p', {}, 'Add some questions below first.')));
      out.push(addQuestion(sub));
    } else if (!match.result) {
      var q = match.qs[match.i];
      out.push(panel('Question ' + (match.i + 1) + ' of ' + match.qs.length, 'focus', h('p', { class: 'big-text' }, q.q),
        h('div', { class: 'options' }, q.options.map(function (o, i) {
          return btn(o, function () {
            match.picks[match.i] = i; match.i++;
            if (match.i >= match.qs.length) finishMatch(sub);
            render();
          });
        })), btn('Leave match', function () { match = null; render(); })));
    } else {
      var r = match.result;
      out.push(panel('Final score', 'scoreboard', h('div', { class: 'board' }, h('div', {}, h('span', {}, 'You'), h('strong', {}, r.correct)), h('div', {}, h('span', {}, 'Missed'), h('strong', {}, r.total - r.correct))),
        h('p', {}, r.pct + '% · +' + match.xp + ' XP' + (r.star ? ' · Boss Chapter cleared' : ' · Review the misses, then rematch')),
        h('h3', {}, 'Mark-scheme reflection'),
        h('ul', { class: 'plain' }, match.qs.map(function (q, i) { var ok = match.picks[i] === q.answer; return h('li', { class: 'block' }, h('strong', {}, (ok ? '✓ ' : '✗ ') + q.q), h('p', {}, 'Answer: ' + q.options[q.answer]), q.why ? h('p', { class: 'muted' }, q.why) : null); })),
        h('div', { class: 'row' }, btn('Rematch', function () { match = null; render(); }, 'primary'), btn('Open Tactical Review', function () { go('study', sub.id, 'errors'); }))));
    }
    return out;
  }
  /* Mix the answer order so position gives nothing away. */
  function shuffled(q) {
    var order = q.options.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = order[i]; order[i] = order[j]; order[j] = x; }
    return Object.assign({}, q, { options: order.map(function (n) { return q.options[n]; }), answer: order.indexOf(q.answer) });
  }
  function finishMatch(sub) {
    var r = G.scoreMatch(match.qs, match.picks), t = today();
    match.result = r;
    match.xp = gain('match', r.correct * 5, sub.id, 'match:' + sub.id + ':' + t);
    if (r.star) award('boss-' + sub.id);
    r.missed.forEach(function (q) {
      if (!P.errors.some(function (e) { return e.what === q.q && !e.fixed; })) P.errors.push({ id: uid('e'), date: t, subject: sub.id, what: q.q, cause: 'Not yet sorted', rule: '', fixed: false });
    });
    save();
  }
  function addQuestion(sub) {
    var q = area('', { maxlength: 600 }), o = [0, 1, 2, 3].map(function () { return input('text', '', { maxlength: 300 }); }), why = area('', { maxlength: 600 });
    var right = select([[0, 'A'], [1, 'B'], [2, 'C'], [3, 'D']], 0, function () {});
    return panel('Add a question', '', field('Question', q), o.map(function (x, i) { return field('Option ' + 'ABCD'[i], x); }), field('Correct option', right), field('Why (from the mark scheme)', why), btn('Add question', function () {
      var opts = o.map(function (x) { return x.value.trim(); });
      if (!q.value.trim() || opts.some(function (x) { return !x; })) { toast('Fill in the question and all four options.'); return; }
      update(function () { P.customQuestions.push({ id: uid('q'), subject: sub.id, q: q.value.trim(), options: opts, answer: +right.value, why: why.value.trim() }); });
      toast('Question added.');
    }));
  }

  /* ---------- Creative Quest and panel sheets ---------- */
  function sheetSvg(kind, title) {
    var svg = s('svg', { xmlns: NS, viewBox: '0 0 794 1123', width: 794, height: 1123, 'class': 'panel-sheet', role: 'img', 'aria-label': 'Blank ' + kind + ' revision sheet' });
    svg.appendChild(s('rect', { x: 0, y: 0, width: 794, height: 1123, fill: '#ffffff' }));
    function box(x, y, w, hh, label) {
      svg.appendChild(s('rect', { x: x, y: y, width: w, height: hh, fill: 'none', stroke: '#111827', 'stroke-width': 3 }));
      if (label) svg.appendChild(s('text', { x: x + 10, y: y + 24, fill: '#111827', 'font-family': 'system-ui, sans-serif', 'font-size': 16, 'font-weight': 700 }, label));
    }
    svg.appendChild(s('text', { x: 40, y: 56, fill: '#111827', 'font-family': 'system-ui, sans-serif', 'font-size': 26, 'font-weight': 800 }, 'MANGA REVISION PANEL SHEET'));
    svg.appendChild(s('text', { x: 40, y: 88, fill: '#111827', 'font-family': 'system-ui, sans-serif', 'font-size': 18 }, title + '    Topic: ______________    Date: ________'));
    var i;
    if (kind === '4-panel') for (i = 0; i < 4; i++) box(40 + (i % 2) * 362, 110 + Math.floor(i / 2) * 490, 352, 480, String(i + 1));
    else if (kind === '6-panel') for (i = 0; i < 6; i++) box(40 + (i % 2) * 362, 110 + Math.floor(i / 2) * 328, 352, 318, String(i + 1));
    else {
      box(40, 110, 714, 90, 'DOSSIER: key idea, figure or quotation'); box(40, 214, 350, 420, 'SKETCH'); box(404, 214, 350, 200, 'KEY FACTS'); box(404, 428, 350, 206, 'HOW IT WORKS');
      box(40, 648, 714, 210, 'EXAM LINK: a question this answers'); box(40, 872, 714, 210, 'RECALL CHECK: what did I miss?');
    }
    return svg;
  }
  function sheetString(kind, title) { return new XMLSerializer().serializeToString(sheetSvg(kind, title)); }
  function savePng(kind, title) {
    var img = new Image(), name = 'revision-sheet-' + kind.toLowerCase().replace(/ /g, '-') + '.png';
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = 1588; c.height = 2246;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) {
        if (!b) { toast('Could not make the image. Use Download SVG.'); return; }
        shareFile(name, b, function () { download(name, b, 'image/png'); });
      }, 'image/png');
    };
    img.onerror = function () { toast('Could not make the image. Use Download SVG.'); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sheetString(kind, title));
  }
  var sheetKind = '4-panel';
  function questView(sub) {
    var t = today();
    return [panel('Creative Passion Quest', '', h('p', {}, 'Sketch-Note / Storyboard prompts. Draw from memory first, then check and correct.'),
      h('ul', { class: 'plain' }, sub.quests.map(function (q, i) {
        var done = P.awarded['quest:' + sub.id + i + ':' + t];
        return h('li', {}, h('span', {}, q), btn(done ? '✓ Done today' : 'I did it (+10 XP)', function () { update(function () { gain('quest', 10, sub.id, 'quest:' + sub.id + i + ':' + t); }); }, '', { disabled: !!done }));
      }))),
      panel('Manga Revision Panel Sheet', '', field('Layout', select(['4-panel', '6-panel', 'Dossier Card'], sheetKind, function (e) { sheetKind = e.target.value; render(); })),
        h('div', { class: 'row' }, btn('Save image (PNG)', function () { savePng(sheetKind, sub.name); }, 'primary'), btn('Download SVG', function () { download('revision-sheet.svg', sheetString(sheetKind, sub.name), 'image/svg+xml'); }), btn('Print', function () { printNode(sheetSvg(sheetKind, sub.name)); })),
        h('div', { class: 'preview' }, sheetSvg(sheetKind, sub.name)))];
  }

  /* ---------- Update Manager ---------- */
  function needsCheck(last) {
    var d = new Date(), sept = (d.getMonth() >= 8 ? d.getFullYear() : d.getFullYear() - 1) + '-09-01';
    return !last || last < sept;
  }
  function promptFor(id) {
    var sub = subject(id), exam = PL.milestone(P, 'gcse').slice(0, 4) || '2029';
    return 'You are helping a family in England check a GCSE specification.\nSubject: ' + sub.name + '\nExam board: ' + (sub.board || 'not yet chosen') + '\nSpecification code: ' + (sub.specCode || 'not yet known') + '\nTier: ' + (untiered(id) ? 'not tiered' : sub.tier) + '\nExams: Summer ' + exam + '. Today: ' + today() + '.\n\n' +
      '1. Using only official sources (the exam board, gov.uk and Ofqual), say whether this specification will be examined in Summer ' + exam + ' and list any changes. Give a link for each claim. If you cannot verify something, say so.\n' +
      '2. Give any topics that are new or have changed, a short \"what lifts a grade 4-6 answer to 7-9\" tip for each, and up to 6 original practice questions. Do not copy past-paper questions.\n' +
      '3. Then give ONE JSON block in exactly this shape, using British English. Leave out any part you do not need:\n' +
      JSON.stringify({ type: 'gcse-quest-curriculum', formatVersion: 1, label: sub.name + ' spec check', subjects: [{ id: id, board: sub.board || 'AQA', specCode: 'CODE', tier: 'Higher', versionLabel: 'version and date', lastChecked: today(), notes: [{ text: 'one change per note', url: 'https://...', checked: today() }], links: [{ label: 'Official specification', url: 'https://...' }], topics: [{ id: 'spec-1', name: 'Topic', tip: '7-9 tip', archived: false }], lessons: [{ id: 'spec-1', title: 'Lesson title', topic: 'spec-1', points: ['key point'], example: { q: 'Question', steps: ['step'] }, cards: [{ front: 'question', back: 'answer' }], questions: [{ q: 'Question', options: ['A', 'B', 'C', 'D'], answer: 0, why: 'Reason' }] }], exam: [{ marks: 4, q: 'Exam-style question', points: ['marking point'] }] }], changelog: ['what changed'] }, null, 2) +
      '\n\"answer\" counts from 0. Existing topic ids: ' + topics(id).map(function (t) { return t.id + ' = ' + t.name; }).join('; ') + '. Reuse an id to rename a topic. Set archived to true to hide one that is no longer examined. Do not include any personal information.';
  }
  var promptSubject = 'maths', pasted = '', showing = false;
  function updates() {
    var month = new Date().getMonth(), box = area(pasted, { rows: 8, spellcheck: 'false', oninput: function (e) { pasted = e.target.value; showing = false; } }), out = area('', { rows: 8, readonly: 'readonly' });
    if (!subject(promptSubject)) promptSubject = 'maths';
    out.value = promptFor(promptSubject);
    var file = input('file', '', { accept: '.json,application/json', onchange: function (e) { var f = e.target.files[0]; if (!f) return; if (f.size > 2000000) { toast('This file is too large. The limit is 2 MB.'); return; } var r = new FileReader(); r.onload = function () { pasted = box.value = String(r.result); preview(pasted); }; r.readAsText(f); } });
    var result = h('div', { id: 'preview', 'aria-live': 'polite' });
    function preview(text) {
      var v = G.validateUpdate(text); result.textContent = ''; pending = null; showing = true;
      if (!v.ok) { result.appendChild(h('div', { class: 'warn' }, h('p', {}, 'Nothing was changed.'), h('ul', {}, v.errors.map(function (e) { return h('li', {}, e); })))); return; }
      var lines = G.previewUpdate(PK.subjects, pack, v.update);
      if (v.pack) lines = lines.concat(extras.packLines(v.pack));
      pending = v;
      result.appendChild(h('div', {}, h('h3', {}, 'Preview: ' + v.update.label), lines.length ? h('ul', {}, lines.map(function (l) { return h('li', {}, l); })) : h('p', {}, 'No differences found.'),
        h('p', {}, 'Your XP, streaks, RAG ratings, flashcards, Tactical Review and theme stay as they are.'),
        lines.length ? [P.lastBackup === today() || P.demo ? null : h('div', { class: 'notice' }, h('p', {}, h('strong', {}, 'Safety first. '), 'You have not made a backup today.'), btn('Download safety backup first', exportBackup, 'primary')),
          btn('Apply update', apply, P.lastBackup === today() || P.demo ? 'primary' : '')] : null));
    }
    function apply() {
      if (!pending) return;
      var oldPack = pack, oldPacks = P.customPacks.slice();
      if (!P.demo) store.saveSafetyCopy(P, pack, today());
      pack = G.applyUpdate(pack, pending.update, today());
      if (pending.pack) extras.keepPack(pending.pack);
      if (!save()) { pack = oldPack; P.customPacks = oldPacks; save(); toast('There was not enough space, so nothing was changed.'); }
      else { toast('Curriculum updated. Progress unchanged.'); pasted = ''; }
      pending = null; showing = false; render();
    }
    if (showing && pasted) preview(pasted);
    return [banner('Built for 2027 to 2029', 'Update Manager'),
      month === 8 ? h('p', { class: 'warn' }, 'September check: confirm each specification with the school and exam board.') : null,
      panel('Spec Health', '', h('p', { class: 'muted' }, 'Check every September. \"Due\" means not checked since the last 1 September.'), h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Spec health table' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Subject', 'Board', 'Spec code', 'Version label', 'Last checked', 'Status'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', {}, myIds().map(function (i) {
          var x = subject(i);
          return h('tr', {}, h('th', { scope: 'row' }, x.name), h('td', {}, x.board || 'Not chosen'), h('td', {}, x.specCode || 'Not set'),
            h('td', {}, input('text', x.versionLabel, { 'aria-label': x.name + ' version label', onchange: function (e) { setSpec(i, 'versionLabel', e.target.value); } })),
            h('td', {}, x.lastChecked ? niceDate(x.lastChecked) : 'Never'), h('td', {}, needsCheck(x.lastChecked) ? h('span', { class: 'badge' }, 'Due') : 'OK', btn('Checked today', function () { setSpec(i, 'lastChecked', today()); }, '', { 'aria-label': 'Mark ' + x.name + ' checked today' })));
        }))))),
      extras.packsPanel(),
      panel('Ask an AI to check a specification', '', field('Subject', select(allIds().map(function (i) { return [i, subject(i).name]; }), promptSubject, function (e) { promptSubject = e.target.value; render(); })),
        btn('Copy AI Spec-Check & Topic Pack Prompt', function () { extras.copy(out); }, 'primary'), field('Prompt text', out), h('p', {}, 'AI answers can be wrong. A parent should open the official links before applying anything.')),
      panel('Apply Curriculum Update (.json)', '', h('p', {}, 'For board changes and new topics. Lessons, flashcards and exam questions in the same file are added as a study pack.'), field('Choose a file', file), field('Or paste the JSON here', box), btn('Preview changes', function () { preview(box.value); }), result),
      panel('Revision Changelog', '', pack.changelog.length ? h('ul', {}, pack.changelog.map(function (c) { return h('li', {}, niceDate(c.date) + ': ' + c.text); })) : h('p', {}, 'No updates applied yet. Starter pack checked ' + niceDate(PK.checked) + '.'))];
  }

  /* ---------- Parent view ---------- */
  var KINDS = [['lesson', 'Lessons finished'], ['cards', 'Flashcards reviewed'], ['answers', 'Quiz answers right'], ['exam', 'Exam answers marked'], ['paper', 'Paper sections'], ['sprint', 'Focus sprints'], ['blurt', 'Recall writing'], ['other', 'Other tasks']];
  function kindOf(type) { return type === 'mix' || type === 'gym' || type === 'match' ? 'answers' : KINDS.some(function (k) { return k[0] === type; }) ? type : type === 'briefing' ? null : 'other'; }
  function weekKinds(start) {
    var w = G.weekTotals(P, start), out = { days: w.days, xp: w.xp };
    KINDS.forEach(function (k) { out[k[0]] = 0; });
    Object.keys(w.n).forEach(function (t) { var k = kindOf(t); if (k) out[k] += w.n[t]; });
    return out;
  }
  helpers.weekKinds = weekKinds; helpers.KINDS = KINDS;
  function parent() {
    var t = today(), mon = G.monday(t), w = week(), now = weekKinds(mon), last = weekKinds(G.addDays(mon, -7)), rows = allRows();
    var actions = KINDS.reduce(function (a, k) { return a + now[k[0]]; }, 0);
    var tests = P.attempts.filter(function (a) { return a.date >= G.addDays(t, -27); }), got = tests.reduce(function (a, x) { return a + x.mark; }, 0), of = tests.reduce(function (a, x) { return a + x.max; }, 0);
    var soon = PL.upcoming(P, t).slice(0, 5), worst = rows.filter(function (r) { return r.strength.label === 'Needs work' || r.strength.label === 'Rated Red'; }).sort(function (a, b) { return (a.strength.score || 0) - (b.strength.score || 0); });
    return [banner('Calm weekly overview', 'Parent Support View'),
      h('div', { class: 'grid four' }, [['Study actions this week', actions], ['Days studied this week', now.days], ['Lessons this week', now.lesson + (w.lessons.length ? ' of ' + w.lessons.length : '')], ['Current streak', G.streak(P, t)]].map(function (x) { return h('article', { class: 'panel count' }, h('h2', {}, x[0]), h('p', { class: 'big' }, x[1])); })),
      panel('Is the plan on track?', '', h('p', {}, w.left ? planText(w) : 'Every lesson is finished. The work now is cards, papers and weak topics.'),
        h('p', {}, w.resting ? 'This is a planned break.' : now.days >= 3 || last.days >= 4 ? 'A steady rhythm. Rest days are healthy.' : 'A quieter spell. That happens, and restarting small works well.')),
      panel('What was done', '', h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Work done each week' }, h('table', { class: 'narrow' }, h('thead', {}, h('tr', {}, ['', 'This week', 'Last week'].map(function (x) { return h('th', { scope: 'col' }, x || h('span', { class: 'sr' }, 'Kind of work')); }))),
        h('tbody', {}, KINDS.map(function (k) { return h('tr', {}, h('th', { scope: 'row' }, k[1]), h('td', {}, now[k[0]]), h('td', {}, last[k[0]])); })))),
        h('p', {}, tests.length ? 'Exam-style answers in the last four weeks: ' + got + ' of ' + of + ' marks (' + Math.round(got / of * 100) + '%), marked by the student.' : 'No exam-style answers marked in the last four weeks.'),
        btn('Print this week\u2019s recap', function () { printNode(extras.weeklyRecap()); })),
      panel('How secure each subject looks', '', h('p', { class: 'muted' }, 'From cards, quizzes and marks. It shows memory and practice so far, not a predicted grade.'), h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'How secure each subject looks' }, h('table', { class: 'narrow' }, h('thead', {}, h('tr', {}, ['Subject', 'Secure', 'Getting there', 'Needs work', 'Not started'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', {}, myIds().filter(function (i) { return topicRows(i).length; }).map(function (i) {
          var n = {}; topicRows(i).forEach(function (r) { var l = r.strength.label === 'Rated Red' ? 'Needs work' : r.strength.label; n[l] = (n[l] || 0) + 1; });
          return h('tr', {}, h('th', { scope: 'row' }, subject(i).name), ['Secure', 'Getting there', 'Needs work', 'Not started'].map(function (l) { return h('td', {}, n[l] || 0); }));
        }))))),
      panel('Topics to be kind about', '', worst.length ? h('ul', {}, worst.slice(0, 8).map(function (r) { return h('li', {}, r.subject + ': ' + r.topic.name); })) : h('p', {}, 'Nothing is flagged at the moment.'), extras.causes(P.errors)),
      panel('Coming up', '', soon.length ? h('ul', {}, soon.map(function (m) { return h('li', {}, m.label + ': ' + niceDate(m.date) + (m.estimate ? ' (estimate)' : '') + ', in ' + plural(G.daysBetween(t, m.date), 'day') + '.'); })) : h('p', {}, 'No dates set.')),
      panel('Three conversation starters', '', h('ol', {},
        h('li', {}, 'Effort: \"What did you stick with this week, even when it was tricky?\"'),
        h('li', {}, 'Rest: \"What helps you switch off, and are you getting enough of it?\"'),
        h('li', {}, 'Error recovery: \"Is there a mistake you would handle differently next time?\"')),
        h('p', { class: 'muted' }, 'This view shows patterns, not judgements. The student can see it too.'))];
  }

  /* ---------- Guide ---------- */
  function guide() {
    var S = P.settings, copy = store.loadSafetyCopy();
    function set(k, v, replan) { update(function () { S[k] = v; if (replan) P.week = null; }); }
    return [banner('Field manual', 'Guide and settings'),
      panel('Settings', '', h('div', { class: 'grid three' },
        field('School year', select(G.STAGES.map(function (x) { return [x, G.STAGE_NAMES[x]]; }), S.stage, function (e) { set('stage', e.target.value); }), 'Year 9 shows short exam questions, Year 10 adds longer ones, Year 11 shows them all.'),
        field('Flashcards a day', select([[10, '10'], [15, '15'], [20, '20'], [25, '25'], [30, '30'], [40, '40'], [50, '50'], [60, '60'], [0, 'No limit']], S.dailyReviewCap, function (e) { set('dailyReviewCap', +e.target.value); }), 'Try 20 in Year 9, 25 in Year 10 and 30 to 40 in Year 11.'),
        field('Most lessons in a week', select([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], S.weeklyLessons, function (e) { set('weeklyLessons', +e.target.value, true); }), 'The plan sets fewer when fewer are needed.'),
        field('Phase', select([['auto', 'Automatic from my dates'], ['options', 'Options Arc'], ['training', 'Year 10 Training Arc'], ['final', 'Final Exam Arc']], S.phase, function (e) { set('phase', e.target.value); })),
        field('Accent colour', select([['blue', 'Ink Blue'], ['sage', 'Sage'], ['plum', 'Warm Plum']], S.accent, function (e) { set('accent', e.target.value); }))),
        check('Show the Options tab', !S.hideOptions, function (on) { set('hideOptions', !on); }),
        check('Show a pacing clock on exam questions', S.showTimer, function (on) { set('showTimer', on); }),
        check('Bring unfixed mistakes into Mixed Review', S.errorsInMix, function (on) { set('errorsInMix', on); }),
        h('div', { class: 'row' }, btn('Dates and breaks', function () { go('dates'); }), btn('Show Home Screen tip again', function () { P.settings.tipDismissed = false; save(); go('home'); }))),
      panel('How to study here', '', h('ul', {},
        h('li', {}, 'A good week: little and often. Do the three tasks in Today on most days. It beats one long cram.'),
        h('li', {}, 'Before you start, pick one goal. Afterwards, ask what worked and what to do next time.'),
        h('li', {}, 'Lessons: read, cover, then answer from memory. If you score under 2 out of 3, the questions come back tomorrow.'),
        h('li', {}, 'Flashcards: answer before you reveal. Boxes space the reviews from one day up to four months.'),
        h('li', {}, 'Blurting: recall with the book closed, then check.'),
        h('li', {}, 'Exam Practice: write first, on screen or on paper. Then mark it honestly and read the model answer.'),
        h('li', {}, 'Past papers: mark with the official mark scheme and note why marks were lost.'),
        h('li', {}, 'Tactical Review: name the type of error and write a Next Time Rule.')), xpGuide()),
      panel('Trusted UK links', '', h('ul', { class: 'plain' }, [['National Careers Service', 'https://nationalcareers.service.gov.uk/'], ['National curriculum in England', 'https://www.gov.uk/national-curriculum'], ['Ofqual', 'https://www.gov.uk/government/organisations/ofqual'], PK.LINKS.bitesize && [PK.LINKS.bitesize.label, PK.LINKS.bitesize.url]].map(function (l) { return h('li', {}, link(l[0], l[1])); }))),
      backupPanel(),
      copy ? panel('Automatic safety copy', '', h('p', {}, 'The app keeps one copy on this device from ' + (copy.date ? niceDate(copy.date) : 'an earlier day') + ' (' + copy.progress.xp + ' XP), in case a save goes wrong or you start fresh by mistake. It is not a replacement for a backup file.'),
        btn('Go back to the safety copy', function () { ask('Replace what you see now with the copy from ' + (copy.date ? niceDate(copy.date) : 'an earlier day') + ' (' + copy.progress.xp + ' XP)?', 'Go back', function () { takeOver(copy, 'Safety copy restored.'); }); })) : null,
      panel('Start Fresh', '', h('p', {}, 'Removes the demo or your own progress from this device. Curriculum updates and settings are kept.'), btn('Start Fresh', startFresh, 'danger'))];
  }
  function startFresh() {
    ask('Start fresh? All progress on this device will be cleared. Export a backup first if you want to keep it.', 'Start Fresh', function () {
      if (!P.demo) store.saveSafetyCopy(P, pack, today());
      var keep = P.settings, packs = P.customPacks; P = G.freshProgress(); P.settings = keep; P.customPacks = packs;
      match = null; tools.reset(); update(); toast('Fresh start.');
    });
  }

  /* ---------- if the saved progress cannot be read ---------- */
  function recovery() {
    var copy = store.loadSafetyCopy();
    return [banner('Nothing has been deleted', 'Your save needs help'),
      panel('What happened', '', h('p', {}, 'GCSE Quest could not read the progress saved on this device. It has stopped, so nothing gets overwritten. Choose one of these.')),
      copy ? panel('1. Use the automatic copy', '', h('p', {}, 'From ' + (copy.date ? niceDate(copy.date) : 'an earlier day') + ', with ' + copy.progress.xp + ' XP and ' + plural(Object.keys(copy.progress.lessons).length, 'lesson') + ' done.'), btn('Use this copy', function () { store.setAsideDamaged(); takeOver(copy, 'Your progress is back.'); }, 'primary')) : null,
      panel((copy ? '2' : '1') + '. Restore a backup file', '', restoreField()),
      panel('Keep the damaged save', '', h('p', {}, 'Save it as a file, in case someone can repair it later.'), btn('Save the damaged data', function () { var x = store.damagedText(); shareFile('gcse-quest-damaged.txt', new Blob([x], { type: 'text/plain' }), function () { download('gcse-quest-damaged.txt', x, 'text/plain'); }); })),
      panel('Start again', '', h('p', {}, 'Only do this if you have nothing to restore. The damaged data is put to one side, not deleted.'), btn('Start again from zero', function () {
        ask('Start again with no progress?', 'Start again', function () { store.setAsideDamaged(); takeOver({ progress: G.freshProgress(), pack: pack }, 'Fresh start.'); });
      }, 'danger'))];
  }

  /* ---------- shell ---------- */
  var TABS = [['home', 'Home'], ['study', 'Study Hubs'], ['options', 'Options Arc'], ['updates', 'Updates'], ['parent', 'Parent View'], ['guide', 'Guide']];
  var PAPER = { paper: '#F8F7F3', ink: '#0B1020' };
  function applyTheme() {
    var d = document.documentElement;
    d.setAttribute('data-theme', P.settings.theme);
    d.setAttribute('data-calm', String(P.settings.calm));
    d.setAttribute('data-accent', P.settings.accent);
    var m = document.querySelector('meta[name=\"theme-color\"]'); if (m) m.setAttribute('content', PAPER[P.settings.theme]);
  }
  function drawTabs() {
    var nav = document.getElementById('tabs'), show = TABS.filter(function (t) { return t[0] !== 'options' || !P.settings.hideOptions; });
    var now = show.map(function (t) { return t[0]; }).join();
    if (nav.dataset.now !== now) {
      nav.dataset.now = now; nav.textContent = '';
      show.forEach(function (t) { var b = btn(t[1], function () { if (!damaged) go(t[0], t[0] === 'study' ? null : undefined); }); b.dataset.tab = t[0]; nav.appendChild(b); });
    }
    var at = { review: 'home', dates: 'home' }[tab] || tab;
    nav.querySelectorAll('button').forEach(function (b) { if (b.dataset.tab === at) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  }
  function render() {
    memo = {};
    applyTheme();
    var focused = document.activeElement, fl = focused && view.contains(focused) ? (focused.getAttribute('aria-label') || focused.textContent) : null, ftag = focused && focused.tagName, y = window.scrollY;
    view.textContent = '';
    if (memoryOnly) append(view, h('p', { class: 'warn' }, 'This browser is blocking saving, so progress will be lost when you close the page. Open the live link in Safari.'));
    if (P.demo && !damaged) append(view, h('div', { class: 'demo' }, h('p', {}, 'Demo Profile: all figures are made up.'), btn('Start Fresh', startFresh, 'primary')));
    append(view, damaged ? recovery() : { home: home, review: reviewView, dates: extras.views.dates, options: options, study: study, updates: updates, parent: parent, guide: guide }[tab]());
    drawTabs();
    var th = document.getElementById('theme'), ca = document.getElementById('calm');
    th.textContent = P.settings.theme === 'ink' ? 'Night Ink: on' : 'Night Ink: off'; th.setAttribute('aria-pressed', String(P.settings.theme === 'ink'));
    ca.textContent = P.settings.calm ? 'Calm: on' : 'Calm: off'; ca.setAttribute('aria-pressed', String(P.settings.calm));
    window.scrollTo(0, y);
    if (fl && ftag === 'BUTTON') { var again = Array.prototype.filter.call(view.querySelectorAll('button'), function (b) { return (b.getAttribute('aria-label') || b.textContent) === fl; })[0]; if (again) again.focus({ preventScroll: true }); }
  }

  /* ---------- offline copy and updates: a new version waits until the student is ready ---------- */
  function offline() {
    if (!('serviceWorker' in navigator) || location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    var wanted = false, box = document.getElementById('notice');
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (wanted) location.reload(); });
    navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.type === 'other-version' && e.source) offer(e.source); });
    function offer(worker) {
      box.textContent = '';
      append(box, [h('p', {}, 'Update ready. Refresh when you\u2019ve finished this set.'), h('div', { class: 'row' }, btn('Refresh now', function () { saveNow(); wanted = true; worker.postMessage({ type: 'take-over' }); }, 'primary'), btn('Later', function () { box.hidden = true; }))]);
      box.hidden = false;
    }
    /* The new worker compares its version with this page. The same version takes over quietly, a different one waits. */
    function meet(worker) { worker.postMessage({ type: 'hello', version: G.VERSION }); }
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      if (reg.waiting && navigator.serviceWorker.controller) meet(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (w) w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) meet(w); });
      });
      document.addEventListener('visibilitychange', function () { if (!document.hidden) reg.update().catch(function () {}); });
    }).catch(function () {});
  }
  function init() {
    view = document.getElementById('view');
    var storage;
    try { storage = window.localStorage; storage.setItem('gq.test', '1'); storage.removeItem('gq.test'); }
    catch (e) { storage = G.memoryStorage(); memoryOnly = true; }
    store = G.createStore(storage);
    pack = store.loadPack();
    damaged = store.isDamaged();
    P = damaged ? G.freshProgress() : store.loadProgress() || demoProgress();
    if (!damaged) {
      MAP.carryRatings(P); G.compact(P, today()); G.autoCover(P, today());
      store.saveDailyCopy(P, pack, today());
      save();
    }
    document.getElementById('theme').addEventListener('click', function () { P.settings.theme = P.settings.theme === 'ink' ? 'paper' : 'ink'; save(); render(); });
    document.getElementById('calm').addEventListener('click', function () { P.settings.calm = !P.settings.calm; save(); render(); });
    setInterval(tick, 500);
    var lastDay = today();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { saveNow(); return; }
      tick();
      if (today() !== lastDay && !damaged) { lastDay = today(); G.compact(P, lastDay); G.autoCover(P, lastDay); store.saveDailyCopy(P, pack, lastDay); update(); }
    });
    window.addEventListener('pagehide', saveNow);
    /* If the app is open twice, follow the newer save instead of overwriting it. */
    window.addEventListener('storage', function (e) {
      if (e.key !== G.KEYS.progress && e.key !== G.KEYS.pack || damaged || later) return;
      var newer = store.loadProgress(); if (newer) { P = newer; pack = store.loadPack(); render(); }
    });
    render();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
    offline();
  }
  init();
})();
