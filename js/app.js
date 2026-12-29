/* GCSE Quest screens. All text is placed with textContent, never as raw HTML. */
(function () {
  'use strict';
  var G = window.GQ, PK = window.GQPack, LS = window.GQLessons, lessonId = null, picked = {};
  var view, store, P, pack, memoryOnly = false;
  var tab = 'home', subjectId = null, tool = 'checklist';
  var timer = null, match = null, cardFlip = false, pending = null;
  function today() { return G.iso(new Date()); }
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  /* ---------- small page helpers ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'value') el.value = v;
      else if (k === 'checked' || k === 'disabled' || k === 'selected') el[k] = true;
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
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
  function field(label, control) { return h('label', { class: 'field' }, h('span', {}, label), control); }
  function input(type, value, attrs) { return h('input', Object.assign({ type: type, value: value === undefined ? '' : value }, attrs || {})); }
  function area(value, attrs) { var t = h('textarea', Object.assign({ rows: 3 }, attrs || {})); t.value = value || ''; return t; }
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
  function banner(kicker, title) {
    return h('div', { class: 'banner speed' }, h('div', { class: 'banner-box' }, h('span', { class: 'kicker' }, kicker), h('strong', {}, title)));
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('show'); }, 3500);
  }
  function ask(message, yesLabel, onYes) {
    var d = document.getElementById('dialog');
    d.textContent = '';
    var back = document.activeElement;
    function close() { d.hidden = true; if (back && back.focus) back.focus(); }
    var no = btn('Cancel', close);
    d.appendChild(h('div', { class: 'dialog-box', role: 'alertdialog', 'aria-modal': 'true', 'aria-label': message }, h('p', {}, message),
      h('div', { class: 'row' }, btn(yesLabel, function () { close(); onYes(); }, 'primary'), no)));
    d.onkeydown = function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var f = d.querySelectorAll('button'); e.preventDefault(); (document.activeElement === f[0] ? f[1] : f[0]).focus(); }
    };
    d.hidden = false; no.focus();
  }

  /* ---------- state ---------- */
  function save() {
    var ok = store.saveProgress(P) && store.savePack(pack);
    if (!ok && !memoryOnly) toast('Saving failed. Export a backup now.');
  }
  function update(fn) { if (fn) fn(); save(); render(); }
  function gain(type, xp, subj, key) {
    var r = G.award(P, type, xp, today(), subj, key);
    if (r.rankUp) { var b = document.getElementById('rankup'); b.textContent = ''; b.appendChild(banner('Rank up', r.rankUp)); b.appendChild(btn('Continue', function () { b.hidden = true; }, 'primary')); b.hidden = false; }
    return r.xp;
  }
  function award(id) { if (G.star(P, id, today())) toast('Merit Star earned: ' + starName(id)); }
  function subject(id) {
    var base = PK.subjects[id], over = pack.subjects[id];
    var custom = P.options.custom.filter(function (c) { return c.id === id; })[0];
    if (custom && !base) base = { id: id, name: custom.name, code: 'CUS', topics: [], questions: [], cards: [], notes: [], links: [], quests: ['Draw the key idea as a 4-panel strip from memory.'], board: '', specCode: '', versionLabel: '', tier: 'Higher', lastChecked: '' };
    if (!base && !over) return null;
    var m = G.mergeSubject(base, over);
    m.code = m.code || id.slice(0, 3).toUpperCase(); m.cards = m.cards || []; m.quests = m.quests || ['Draw the key idea as a 4-panel strip from memory.'];
    m.tier = m.tier || 'Higher';
    m.notes = (m.notes || []).map(function (n) { return typeof n === 'string' ? { text: n } : n; });
    return m;
  }
  function allIds() {
    var ids = Object.keys(PK.subjects);
    Object.keys(pack.subjects).forEach(function (i) { if (ids.indexOf(i) === -1) ids.push(i); });
    P.options.custom.forEach(function (c) { if (ids.indexOf(c.id) === -1) ids.push(c.id); });
    return ids;
  }
  function myIds() {
    var ids = PK.core.concat(PK.science.combined, PK.chosen);
    P.options.shortlist.forEach(function (i) { if (ids.indexOf(i) === -1 && subject(i)) ids.push(i); });
    return ids;
  }
  function topics(id) { return subject(id).topics.filter(function (t) { return !t.retired; }); }
  function lessonList(id) { return (LS[id] || []).reduce(function (a, u) { return a.concat(u.lessons); }, []); }
  function learned(id) { return lessonList(id).filter(function (l) { return P.lessons[l.id]; }); }
  function cardsFor(id) { return subject(id).cards.concat(learned(id).reduce(function (a, l) { return a.concat(l.cards); }, []), P.customCards.filter(function (c) { return c.subject === id; })); }
  function dueCards(id) { return cardsFor(id).filter(function (c) { return G.isDue(P.sched[c.id], today()); }); }
  function questionsFor(id) { return subject(id).questions.concat(learned(id).reduce(function (a, l) { return a.concat(l.questions); }, []), P.customQuestions.filter(function (c) { return c.subject === id; })); }
  function redTopics() {
    var out = [];
    myIds().forEach(function (id) { topics(id).forEach(function (t) { if (P.rag[id + ':' + t.id] === 'r') out.push({ id: id, topic: t, subject: subject(id).name }); }); });
    return out;
  }
  function starName(id) {
    var names = { 'first-briefing': 'First Daily Briefing', 'first-sprint': 'First Focus Sprint', 'first-blurt': 'Closed-book Recall', 'cards-25': '25 Card Reviews', 'error-fix': 'Comeback: error re-tested', 'streak-7': '7-day Streak', 'streak-30': '30-day Streak', 'first-mock': 'First Mock Logged', 'rag-10': '10 Topics Rated', shortlist: 'Options Shortlist', backup: 'Backup Saved' };
    if (names[id]) return names[id];
    if (id.indexOf('boss-') === 0) { var sub = subject(id.slice(5)); return 'Boss Chapter: ' + (sub ? sub.name : id.slice(5)); }
    return id;
  }
  function phase() {
    if (P.settings.phase !== 'auto') return P.settings.phase;
    var y10 = ms('y10'), gc = ms('gcse'), t = today();
    if (y10 && t < y10) return 'options';
    if (gc && G.daysBetween(t, gc) <= 240) return 'final';
    return 'training';
  }
  function ms(id) { var m = P.milestones.filter(function (x) { return x.id === id; })[0]; return m ? m.date : null; }
  var PHASES = { options: 'Options Arc (choosing GCSEs)', training: 'Year 10 Training Arc (building the courses)', final: 'Final Exam Arc (Year 11 revision)' };
  function go(t, sid, tl) { lessonId = null; picked = {}; tab = t; if (sid !== undefined) subjectId = sid; if (tl) tool = tl; match = null; cardFlip = false; render(); window.scrollTo(0, 0); var m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }

  /* ---------- demo ---------- */
  function demoProgress() {
    var p = G.freshProgress(), t = today();
    p.demo = true;
    [6, 5, 4, 2, 1].forEach(function (n, i) { G.award(p, 'sprint', 60, G.addDays(t, -n), 'maths'); G.award(p, 'cards', 20, G.addDays(t, -n), i % 2 ? 'combined-science' : 'history'); });
    p.passDays = [G.addDays(t, -3)];
    p.rag = { 'maths:t2': 'a', 'maths:t1': 'g', 'maths:t5': 'r', 'english-language:t2': 'a', 'history:h3': 'r' };
    p.errors = [{ id: 'e-demo', date: G.addDays(t, -2), subject: 'maths', what: 'Added the percentages instead of multiplying.', cause: 'Method or concept', rule: 'Write each change as a multiplier first.', fixed: false }];
    p.mocks = [{ id: 'm1', subject: 'maths', date: G.addDays(t, -40), grade: 5, target: 8 }, { id: 'm2', subject: 'maths', date: G.addDays(t, -5), grade: 6, target: 8 }];
    p.stars['first-sprint'] = G.addDays(t, -6);
    return p;
  }

  /* ---------- Home ---------- */
  function home() {
    var t = today(), rank = G.rankFor(P.xp), ph = phase(), out = [];
    if (!P.settings.tipDismissed && !window.matchMedia('(display-mode: standalone)').matches && !navigator.standalone) {
      out.push(panel('Add to your iPad Home Screen', 'tip',
        h('ol', {}, h('li', {}, 'Open this page in Safari.'), h('li', {}, 'Tap Share, then Add to Home Screen.'), h('li', {}, 'Switch on "Open as Web App", then tap Add.'), h('li', {}, 'Always open GCSE Quest from that icon.')),
        h('p', {}, 'Do this before entering your own progress. Safari can clear website data after 7 days without a visit, and the Home Screen app keeps its own separate save. Back up regularly too.'),
        btn('Got it', function () { update(function () { P.settings.tipDismissed = true; }); })));
    }
    out.push(banner('Current phase', PHASES[ph]));
    out.push(h('div', { class: 'grid four' }, P.milestones.map(function (m) {
      var n = G.daysBetween(t, m.date);
      return h('article', { class: 'panel count' }, h('h3', {}, m.label), h('p', { class: 'big' }, n >= 0 ? String(n) : 'Passed'), h('p', {}, n >= 0 ? (n === 1 ? 'day to go' : 'days to go') : ''),
        field('Date' + (m.estimate ? ' (estimate)' : ''), input('date', m.date, { 'aria-label': m.label + ' date', onchange: function (e) { if (G.isDate(e.target.value)) update(function () { m.date = e.target.value; m.estimate = false; }); } })));
    })));

    var b = P.briefing && P.briefing.date === t ? P.briefing : (P.briefing = { date: t, done: {} });
    var ids = myIds(), dayN = Math.floor(G.daysBetween('2026-01-01', t));
    var sprintId = ids[dayN % ids.length];
    var due = ids.filter(function (i) { return dueCards(i).length; });
    var cardId = due.length ? due[dayN % due.length] : sprintId;
    var red = redTopics()[0];
    var tasks = [
      { k: 'sprint', title: '1 recall sprint', text: 'Focus Timer for ' + subject(sprintId).name + ', then blurt from memory.', done: has(t, 'sprint') || has(t, 'blurt'), go: function () { go('study', sprintId, 'timer'); } },
      { k: 'cards', title: '1 flashcard review', text: subject(cardId).name + ': ' + dueCards(cardId).length + ' cards due.', done: has(t, 'cards') || due.length === 0, go: function () { go('study', cardId, 'cards'); } },
      ph === 'options' && !red
        ? { k: 'weak', title: '1 options task', text: 'Rate one subject in the Options Arc.', done: !!P.awarded['rate:' + t], go: function () { go('options'); } }
        : { k: 'weak', title: '1 weak-topic task', text: red ? red.subject + ': ' + red.topic.name : 'Rate your topics to find a Red one.', done: has(t, 'weak') || (!red && !!P.awarded['rate:' + t]), go: function () { go('study', red ? red.id : sprintId, 'checklist'); } }
    ];
    var all = tasks.every(function (x) { return x.done; });
    if (all && !P.awarded['brief:' + t] && P.activeDays.indexOf(t) > -1) { gain('briefing', 30, '', 'brief:' + t); award('first-briefing'); save(); }
    out.push(panel('Daily Briefing', 'dossier', h('p', { class: 'stamp' }, icon('stamp'), all ? 'Complete' : 'Mission dossier'),
      h('ul', { class: 'tasks' }, tasks.map(function (x) {
        return h('li', {}, h('div', {}, h('strong', {}, (x.done ? '✓ ' : '○ ') + x.title), h('span', {}, x.text)),
          x.k === 'weak' && red && !x.done ? btn('Mark practised', function () { update(function () { gain('weak', 10, red.id, 'weak:' + t); }); }) : null,
          btn(x.done ? 'Again' : 'Start', x.go, x.done ? '' : 'primary', { 'aria-label': (x.done ? 'Again: ' : 'Start: ') + x.title }));
      })), h('p', { class: 'muted' }, 'Finish all three for a 30 XP bonus.')));
    rank = G.rankFor(P.xp);

    var st = G.streak(P, t);
    out.push(h('div', { class: 'grid two' },
      panel('Rank and XP', '', h('p', { class: 'rank' }, icon('crest'), rank.name, h('small', {}, ' ' + P.xp + ' XP')),
        h('progress', { max: 100, value: rank.pct, 'aria-label': 'Progress to next rank' }),
        h('p', {}, rank.next ? (rank.nextAt - P.xp) + ' XP to ' + rank.next : 'Top rank reached.'),
        h('p', { class: 'muted' }, G.RANKS.map(function (r) { return r[0]; }).join(' → ')), xpGuide()),
      panel('Study Streak', '', h('p', { class: 'big' }, st + (st === 1 ? ' day' : ' days')),
        h('div', { class: 'pass' }, icon('ticket'), h('span', {}, 'Standby Passes left this month: ' + G.passesLeft(P, t) + ' of ' + G.PASSES_PER_MONTH)),
        h('p', { class: 'muted' }, 'Rest is part of training. Passes cover missed days automatically when they can cover the whole gap.'),
        btn('Use a Standby Pass today', function () { update(function () { toast(G.usePass(P, t) ? 'Standby Pass used. Rest well.' : 'No pass needed or none left.'); }); }))));

    var stars = Object.keys(P.stars);
    out.push(panel('Merit Stars', '', stars.length
      ? h('ul', { class: 'stars' }, stars.map(function (i) { return h('li', { class: 'badge' }, icon('star'), starName(i)); }))
      : h('p', {}, 'No stars yet. Finish a focus sprint to earn your first.')));

    var tagIn = input('text', '', { maxlength: 60 }), rIn = input('text', '', { maxlength: 120 }), rXp = input('number', 500, { min: 0, step: 50 });
    out.push(h('div', { class: 'grid two' },
      panel('My Passions', '', h('ul', { class: 'chips' }, P.passions.map(function (tag, i) {
        return h('li', {}, btn(tag + '  ✕', function () { update(function () { P.passions.splice(i, 1); }); }, 'chip', { 'aria-label': 'Remove ' + tag }));
      })), field('Add a passion', tagIn), btn('Add', function () { if (tagIn.value.trim()) update(function () { P.passions.push(tagIn.value.trim()); }); })),
      panel('Real-World Rewards', '', h('p', { class: 'muted' }, 'Agree these together with a parent.'), h('ul', { class: 'plain' }, P.rewards.map(function (r, i) {
        return h('li', {}, h('span', {}, h('strong', {}, r.text), ' at ' + r.xp + ' XP ', r.claimed ? '(enjoyed)' : P.xp >= r.xp ? '(unlocked)' : '(locked)'),
          h('span', { class: 'row' }, P.xp >= r.xp && !r.claimed ? btn('Mark enjoyed', function () { update(function () { r.claimed = true; }); }) : null,
            btn('Remove', function () { update(function () { P.rewards.splice(i, 1); }); }, '', { 'aria-label': 'Remove ' + r.text })));
      })), field('Reward', rIn), field('XP needed', rXp), btn('Add reward', function () { if (rIn.value.trim()) update(function () { P.rewards.push({ id: uid('r'), text: rIn.value.trim(), xp: Math.max(0, +rXp.value || 0), claimed: false }); }); }))));
    out.push(backupPanel());
    return out;
  }
  var XP_WAYS = [['Finish a lesson', '15 XP, once per lesson'], ['Mixed Review', '3 XP per correct answer, up to 30 a day in each subject'], ['Skills Gym', '2 XP per correct answer, up to 30 a day in maths and in science'], ['Exam Practice', '10 XP per question you write and mark, up to 3 a day'], ['Focus Timer', '25, 30 or 45 minutes gives 15, 20 or 30 XP'], ['Flashcards', '2 XP per card, once per card per day'], ['Rival Match', '5 XP per correct answer, first match of the day in each subject'], ['Blurting, fix a mistake, weak topic, Creative Quest, log a mock', '10 XP each'], ['Add a mistake to Tactical Review', '5 XP'], ['All three Daily Briefing tasks', '30 XP bonus']];
  function xpGuide() {
    return h('details', {}, h('summary', {}, 'How to earn XP'), h('ul', {}, XP_WAYS.map(function (w) { return h('li', {}, h('strong', {}, w[0] + ': '), w[1] + '.'); })),
      h('p', { class: 'muted' }, 'XP rewards effort and practice. It is not a grade.'));
  }
  function has(date, type) { return P.events.some(function (e) { return e.date === date && e.type === type; }); }

  /* ---------- backup ---------- */
  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = h('a', { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function shareFile(name, blob, fallback) {
    var file;
    try { file = new File([blob], name, { type: blob.type }); } catch (e) { file = null; }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(function (e) { if (e.name !== 'AbortError') fallback(); });
    } else fallback();
  }
  function exportBackup() {
    award('backup'); save();
    var name = 'gcse-quest-backup-' + today() + '.json', text = G.makeBackup(P, pack, today());
    shareFile(name, new Blob([text], { type: 'application/json' }), function () { download(name, text, 'application/json'); });
    render();
  }
  function restore(file) {
    var r = new FileReader();
    r.onload = function () {
      var res = G.parseBackup(String(r.result));
      if (!res.ok) { toast(res.error); return; }
      ask('Replace what is on this device with the backup from ' + (res.exported || 'an unknown date') + ' (' + res.progress.xp + ' XP)?', 'Restore', function () {
        store.saveSafetyCopy(P, pack); tools.reset(); P = res.progress; pack = res.pack; applyTheme(); update(); toast('Backup restored.');
      });
    };
    r.readAsText(file);
  }
  function backupPanel() {
    var file = input('file', '', { accept: '.json,application/json', onchange: function (e) { if (e.target.files[0]) restore(e.target.files[0]); e.target.value = ''; } });
    return panel('Backup and restore', '', h('p', {}, 'Your progress lives only on this device. On iPad, choose "Save to Files" in the Share Sheet.'),
      btn('Export Backup (.json)', exportBackup, 'primary'), field('Restore Backup (.json)', file));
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
            }, on ? 'primary' : '', { 'aria-pressed': String(on), 'aria-label': (on ? 'Remove from shortlist: ' : 'Add to shortlist: ') + sub.name }));
        })),
        field('Add a custom subject', custom), btn('Add subject', function () {
          var n = custom.value.trim(); if (!n) return;
          update(function () { O.custom.push({ id: uid('custom'), name: n }); });
        })),
      panel('My Options Shortlist', '', h('p', {}, 'Take this to Options Evening.'),
        field('Notes and questions of my own', area(O.notes, { maxlength: 2000, onchange: function (e) { O.notes = e.target.value; save(); } })),
        h('div', { class: 'row' }, btn('Print shortlist', function () { printNode(sheet()); }, 'primary'), btn('Save shortlist as text', function () {
          var text = sheetText(); shareFile('my-options-shortlist.txt', new Blob([text], { type: 'text/plain' }), function () { download('my-options-shortlist.txt', text, 'text/plain'); });
        })))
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
  function link(label, url) { return /^https:\/\//.test(url || '') ? h('a', { href: url, target: '_blank', rel: 'noopener', class: 'link' }, label) : null; }

  /* ---------- Study hubs ---------- */
  var EMBLEMS = ['M20 4l16 32H4z', 'M20 4a16 16 0 100 32 16 16 0 000-32zm0 9a7 7 0 110 14 7 7 0 010-14z', 'M6 6h28v28H6zM6 6l28 28', 'M20 3l17 17-17 17L3 20z', 'M4 30L14 10l8 14 5-9 9 15z', 'M20 3l15 9v16l-15 9-15-9V12z'];
  function hubs() {
    var mine = myIds(), others = allIds().filter(function (i) { return mine.indexOf(i) === -1; });
    function cover(id, n) {
      var sub = subject(id), ts = topics(id), green = ts.filter(function (t) { return P.rag[id + ':' + t.id] === 'g'; }).length;
      return h('button', { type: 'button', class: 'cover', onclick: function () { go('study', id, LS[id] ? 'lessons' : 'checklist'); } },
        h('span', { class: 'strip dots', 'aria-hidden': 'true' }),
        h('span', { class: 'vol' }, 'VOL. ' + String(n + 1).padStart(2, '0') + ' · ' + sub.code),
        s('svg', { viewBox: '0 0 40 40', 'class': 'emblem', 'aria-hidden': 'true' }, s('path', { d: EMBLEMS[n % EMBLEMS.length], 'fill-rule': 'evenodd' })),
        h('span', { class: 'cover-title' }, sub.name),
        h('progress', { max: ts.length || 1, value: green, 'aria-label': green + ' of ' + ts.length + ' topics Green' }),
        h('span', { class: 'muted' }, green + '/' + ts.length + ' Green · ' + dueCards(id).length + ' cards due'));
    }
    return [banner('Study Studio', 'Subject Hubs: Grade 7 to 9'), h('div', { class: 'grid covers' }, mine.map(cover)),
      panel('Other subjects', '', h('div', { class: 'row' }, others.map(function (i) { return btn(subject(i).name, function () { go('study', i, 'checklist'); }); })))];
  }
  var tools = window.GQTools({ h: h, btn: btn, panel: panel, field: field, input: input, area: area, select: select, link: link, toast: toast, gain: gain, save: save, update: update, render: render, go: go, today: today, questionsFor: questionsFor, learned: learned, shuffled: shuffled, P: function () { return P; } });
  var TOOLS = [['lessons', 'Lessons'], ['mix', 'Mixed Review'], ['gym', 'Skills Gym'], ['exam', 'Exam Practice'], ['links', 'Explore'], ['checklist', 'Spec checklist'], ['timer', 'Focus Timer'], ['cards', 'Flashcards'], ['match', 'Rival Match'], ['errors', 'Tactical Review'], ['mocks', 'Mocks vs Target'], ['quest', 'Creative Quest']];
  function study() {
    if (!subjectId || !subject(subjectId)) return hubs();
    var sub = subject(subjectId);
    if ((tool === 'lessons' && !LS[subjectId]) || !tools.has(tool, subjectId)) tool = 'checklist';
    var body = { mix: tools.views.mix, gym: tools.views.gym, exam: tools.views.exam, links: tools.views.links, lessons: lessonsView, checklist: checklist, timer: timerView, cards: cardsView, match: matchView, errors: errorsView, mocks: mocksView, quest: questView }[tool](sub);
    return [btn('← All Subject Hubs', function () { go('study', null); }),
      h('div', { class: 'title' }, h('div', { class: 'strip dots', 'aria-hidden': 'true' }), h('h2', {}, sub.name), h('p', { class: 'muted' }, [sub.board || 'Board not chosen', sub.specCode, untiered(sub.id) ? '' : sub.tier + ' tier'].filter(Boolean).join(' · '))),
      h('nav', { class: 'subtabs', 'aria-label': 'Study tools' }, TOOLS.filter(function (t) { return (t[0] !== 'lessons' || LS[subjectId]) && tools.has(t[0], subjectId); }).map(function (t) { return btn(t[1], function () { go('study', subjectId, t[0]); }, tool === t[0] ? 'primary' : '', { 'aria-current': tool === t[0] ? 'page' : null }); })),
      body];
  }
  function untiered(id) { return ['english-language', 'english-literature', 'history', 'rs'].indexOf(id) > -1; }
  function setSpec(id, k, v) {
    update(function () { pack.subjects[id] = Object.assign({ id: id }, pack.subjects[id]); pack.subjects[id][k] = v; });
  }
  function checklist(sub) {
    var t = today();
    var links = [sub.board && PK.LINKS[sub.board], PK.LINKS.bitesize].filter(Boolean).concat(sub.links);
    var lName = input('text', '', { maxlength: 100 }), lUrl = input('url', '', { placeholder: 'https://' }), tName = input('text', '', { maxlength: 120 });
    return [
      panel('My specification', '', h('div', { class: 'grid three' },
        field('Exam board', select([['', 'Not chosen'], 'AQA', 'Edexcel', 'OCR', 'Eduqas', 'Custom'], sub.board, function (e) { setSpec(sub.id, 'board', e.target.value); })),
        field('Specification code', input('text', sub.specCode, { maxlength: 30, onchange: function (e) { setSpec(sub.id, 'specCode', e.target.value); } })),
        untiered(sub.id) ? null : field('Tier', select(['Higher', 'Foundation'], sub.tier, function (e) { setSpec(sub.id, 'tier', e.target.value); }))),
        sub.tier === 'Foundation' ? h('p', { class: 'warn' }, 'In tiered subjects, Foundation tier is capped at grade 5. Speak to the teacher if you are aiming for 7 to 9.') : null),
      sub.notes.length ? panel('Update notes', 'note', sub.notes.map(function (n) { return h('p', {}, n.text + ' ', link('Official page', n.url)); })) : null,
      panel('RAG checklist', '', h('p', { class: 'muted' }, 'Starter outline, not the official specification. Red: cannot do yet. Amber: with help. Green: from memory, unaided.'),
        h('ul', { class: 'topics' }, topics(sub.id).map(function (tp) {
          var key = sub.id + ':' + tp.id;
          return h('li', {}, h('div', {}, h('strong', {}, tp.name), h('p', {}, h('em', {}, 'Grade 7 to 9: '), tp.tip || '')),
            h('div', { class: 'rag', role: 'group', 'aria-label': 'Rating for ' + tp.name }, [['r', 'Red'], ['a', 'Amber'], ['g', 'Green']].map(function (c) {
              return btn((P.rag[key] === c[0] ? '✓ ' : '') + c[1], function () { update(function () { P.rag[key] = c[0]; P.awarded['rate:' + today()] = today(); if (Object.keys(P.rag).length >= 10) award('rag-10'); }); }, 'rag-' + c[0] + (P.rag[key] === c[0] ? ' sel' : ''), { 'aria-pressed': String(P.rag[key] === c[0]) });
            })));
        })),
        field('Add a topic from your specification', tName), btn('Add topic', function () {
          var n = tName.value.trim(); if (!n) return;
          update(function () { var o = pack.subjects[sub.id] = Object.assign({ id: sub.id }, pack.subjects[sub.id]); o.topics = (o.topics || []).concat([{ id: uid('my'), name: n, tip: 'Explain it, apply it to a new example, then check the mark scheme.' }]); });
        })),
      panel('Past papers and revision links', '', h('ul', { class: 'plain' }, links.map(function (l) { return h('li', {}, link(l.label, l.url)); })), sub.board ? null : h('p', {}, 'Choose an exam board to see its past-paper page.'),
        field('Link name', lName), field('Web address', lUrl), btn('Add link', function () {
          if (!lName.value.trim() || !/^https:\/\//.test(lUrl.value)) { toast('Add a name and an address starting https://'); return; }
          update(function () { var o = pack.subjects[sub.id] = Object.assign({ id: sub.id }, pack.subjects[sub.id]); o.links = (o.links || []).concat([{ label: lName.value.trim(), url: lUrl.value }]); });
        }))
    ];
  }

  /* ---------- lessons ---------- */
  function openLesson(id) { lessonId = id; picked = {}; render(); window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true }); }
  function lessonsView(sub) {
    var all = lessonList(sub.id), l = all.filter(function (x) { return x.id === lessonId; })[0];
    if (!l) {
      var next = all.filter(function (x) { return !P.lessons[x.id]; })[0];
      return [panel('Your course', '', h('p', {}, learned(sub.id).length + ' of ' + all.length + ' lessons done. Finishing a lesson adds its flashcards to your deck.'),
        h('progress', { max: all.length, value: learned(sub.id).length, 'aria-label': 'Lessons done' }),
        next ? btn('Continue: ' + next.title, function () { openLesson(next.id); }, 'primary') : h('p', {}, 'Every lesson is done. Keep your flashcards going.')),
        LS[sub.id].map(function (u) {
          return panel(u.stage + ' · ' + u.name, '', h('div', { class: 'row' }, u.lessons.map(function (x) {
            return btn((P.lessons[x.id] ? '✓ ' : '') + x.title, function () { openLesson(x.id); });
          })));
        })];
    }
    var answered = l.questions.filter(function (q) { return picked[q.id] !== undefined; }).length, done = P.lessons[l.id];
    return [btn('← All lessons', function () { openLesson(null); }),
      panel(l.title, 'focus', h('h3', {}, 'Key points'), h('ul', {}, l.points.map(function (p) { return h('li', {}, p); })),
        h('h3', {}, 'Worked example'), h('p', { class: 'big-text' }, l.example.q), h('ol', {}, l.example.steps.map(function (x) { return h('li', {}, x); }))),
      panel('Quick check', 'focus', h('p', { class: 'muted' }, 'Cover the lesson and try these from memory.'), l.questions.map(function (q, n) {
        var order = mix(q), choice = picked[q.id];
        return h('div', { class: 'question' }, h('p', { class: 'big-text' }, (n + 1) + '. ' + q.q), h('div', { class: 'options' }, order.map(function (i) {
          var mark = choice === undefined ? '' : i === q.answer ? '✓ ' : i === choice ? '✗ ' : '';
          return btn(mark + q.options[i], function () { if (picked[q.id] === undefined) { picked[q.id] = i; render(); } }, '', { 'aria-pressed': String(choice === i) });
        })), choice === undefined ? null : h('p', { role: 'status' }, (choice === q.answer ? 'Correct. ' : 'Not yet. ') + q.why));
      }),
      done ? h('p', { class: 'badge' }, 'Lesson done. ' + l.cards.length + ' flashcards are in your deck.')
        : btn('Finish lesson and add flashcards (+15 XP)', function () {
          update(function () {
            P.lessons[l.id] = today(); gain('lesson', 15, sub.id, 'lesson:' + l.id);
            l.questions.forEach(function (q) { if (picked[q.id] !== q.answer && !P.errors.some(function (e) { return e.what === q.q && !e.fixed; })) P.errors.push({ id: uid('e'), date: today(), subject: sub.id, what: q.q, cause: 'Not yet sorted', rule: '', fixed: false }); });
          });
          toast(l.cards.length + ' flashcards added.');
        }, 'primary', { disabled: answered < l.questions.length }),
      !done && answered < l.questions.length ? h('p', { class: 'muted' }, 'Answer all three to finish.') : null,
      done ? btn('Open flashcards', function () { go('study', sub.id, 'cards'); }) : null)];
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

  /* ---------- timer ---------- */
  var MODES = [['25', '25 min focus + 5 min break', 15], ['30', '30 min Exam Sprint', 20], ['45', '45 min Exam Sprint', 30]];
  function timeLeft() { return Math.max(0, Math.ceil((timer.end - Date.now()) / 1000)); }
  function clock(n) { return String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); }
  function tick() {
    if (!timer || timer.done) return;
    var left = timeLeft(), el = document.getElementById('clock');
    if (el) el.textContent = clock(left);
    if (left === 0) {
      if (timer.isBreak) { timer = null; toast('Break over.'); }
      else {
        timer.done = true;
        gain('sprint', timer.xp, timer.subject); award('first-sprint'); save();
        toast('Sprint complete. Now blurt what you remember.');
      }
      render();
    }
  }
  function timerView(sub) {
    var mode = h('select', {}, MODES.map(function (m) { return h('option', { value: m[0] }, m[1] + ' (' + m[2] + ' XP)'); }));
    var blurt = area('', { rows: 8, maxlength: 4000 });
    var running = timer && !timer.done;
    return [panel('Focus Timer', '', running
      ? [h('p', {}, (timer.isBreak ? 'Break' : 'Sprint') + ' · ' + subject(timer.subject).name), h('p', { id: 'clock', class: 'clock', role: 'timer' }, clock(timeLeft())), btn('Stop', function () { timer = null; render(); })]
      : [field('Length', mode), btn('Start', function () { var m = MODES.filter(function (x) { return x[0] === mode.value; })[0]; timer = { end: Date.now() + m[0] * 60000, xp: m[2], subject: sub.id, pomodoro: m[0] === '25' }; render(); }, 'primary'),
        timer && timer.done && timer.pomodoro ? btn('Start 5 min break', function () { timer = { end: Date.now() + 300000, subject: sub.id, isBreak: true }; render(); }) : null]),
      panel('Closed-book Blurting', '', h('p', {}, 'Close your books. Write everything you remember about one topic. Then check your notes and add what you missed in another colour on paper, or note it below.'),
        field('My recall', blurt), btn('Save recall (+10 XP)', function () {
          if (blurt.value.trim().length < 20) { toast('Write a little more first.'); return; }
          update(function () { P.blurts.push({ date: today(), subject: sub.id, text: blurt.value.trim() }); P.blurts = P.blurts.slice(-50); var got = gain('blurt', 10, sub.id, 'blurt:' + sub.id + ':' + today()); award('first-blurt'); toast(got ? 'Saved. +10 XP' : 'Saved.'); });
        }, 'primary'),
        P.blurts.filter(function (b) { return b.subject === sub.id; }).slice(-3).reverse().map(function (b) { return h('details', {}, h('summary', {}, 'Recall from ' + b.date), h('p', { class: 'pre' }, b.text)); }))];
  }

  /* ---------- flashcards ---------- */
  function cardsView(sub) {
    var due = dueCards(sub.id), all = cardsFor(sub.id), c = due[0];
    var notes = area('', { rows: 5, maxlength: 6000 });
    var front = input('text', '', { maxlength: 400 }), back = area('', { maxlength: 600 });
    function rate(ok) {
      var t = today();
      cardFlip = false;
      update(function () {
        P.sched[c.id] = G.review(P.sched[c.id], ok, t);
        gain('cards', 2, sub.id, 'card:' + c.id + ':' + t);
        if (Object.keys(P.awarded).filter(function (k) { return k.indexOf('card:') === 0; }).length >= 25) award('cards-25');
      });
    }
    return [panel('Leitner Flashcards', 'focus', h('p', { class: 'muted' }, due.length + ' due of ' + all.length + '. Boxes return after 1, 2, 4, 7 and 14 days.'),
      c ? h('div', { class: 'flash' }, h('p', { class: 'kicker' }, 'Box ' + ((P.sched[c.id] || {}).box || 1)), h('p', { class: 'big-text' }, c.front),
        cardFlip ? [h('hr'), h('p', { class: 'big-text' }, c.back), h('div', { class: 'row' }, btn('Got it', function () { rate(true); }, 'primary'), btn('Not yet', function () { rate(false); }))]
          : btn('Say your answer, then reveal', function () { cardFlip = true; render(); }, 'primary'))
        : h('p', {}, all.length ? 'All caught up. Come back when cards are due.' : 'No cards yet. Add your first one below.')),
      panel('Make cards from my notes', '', h('p', {}, 'After a school lesson, type one card per line as: question | answer'),
        field('My notes', notes), btn('Make cards', function () {
          var made = notes.value.split('\n').map(function (line) { var i = line.indexOf('|'); return i < 0 ? null : [line.slice(0, i).trim(), line.slice(i + 1).trim()]; }).filter(function (x) { return x && x[0] && x[1]; });
          if (!made.length) { toast('Use the form: question | answer'); return; }
          update(function () { made.forEach(function (m) { P.customCards.push({ id: uid('card'), subject: sub.id, front: m[0].slice(0, 400), back: m[1].slice(0, 600) }); }); });
          toast(made.length + (made.length === 1 ? ' card made.' : ' cards made.'));
        })),
      panel('Add a card', '', field('Question', front), field('Answer', back), btn('Add card', function () {
        if (!front.value.trim() || !back.value.trim()) { toast('Fill in both sides.'); return; }
        update(function () { P.customCards.push({ id: uid('card'), subject: sub.id, front: front.value.trim(), back: back.value.trim() }); });
      }))];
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

  /* ---------- Tactical Review ---------- */
  var CAUSES = ['Knowledge gap', 'Method or concept', 'Misread the question', 'Missed command word', 'Ran out of time', 'Careless slip', 'Not yet sorted'];
  function errorsView(sub) {
    var what = area('', { maxlength: 600 }), rule = area('', { maxlength: 600 }), cause = select(CAUSES, 'Knowledge gap', function () {});
    var mine = P.errors.filter(function (e) { return e.subject === sub.id; }).slice().reverse();
    var counts = {}; mine.forEach(function (e) { counts[e.cause] = (counts[e.cause] || 0) + 1; });
    return [panel('Log a lost mark', '', h('p', {}, 'Play it back like match footage: what happened, why, and what you will do next time.'),
      field('What happened', what), field('Root cause', cause), field('Next Time Rule', rule), btn('Add to review (+5 XP)', function () {
        if (!what.value.trim() || !rule.value.trim()) { toast('Add what happened and your rule.'); return; }
        update(function () { var id = uid('e'); P.errors.push({ id: id, date: today(), subject: sub.id, what: what.value.trim(), cause: cause.value, rule: rule.value.trim(), fixed: false }); gain('error', 5, sub.id, 'err:' + id); });
      }, 'primary')),
      panel('Tactical Review', '', Object.keys(counts).length ? h('p', {}, 'Pattern: ' + Object.keys(counts).map(function (k) { return k + ' ×' + counts[k]; }).join(', ')) : h('p', {}, 'Nothing logged yet.'),
        h('ul', { class: 'plain' }, mine.map(function (e) {
          var box = h('input', { type: 'checkbox', checked: e.fixed, onchange: function (ev) { update(function () { e.fixed = ev.target.checked; if (e.fixed) { gain('retest', 10, sub.id, 'fix:' + e.id); award('error-fix'); } }); } });
          return h('li', { class: 'block' }, h('strong', {}, e.what), h('p', { class: 'muted' }, e.date),
            field('Root cause', select(CAUSES, e.cause, function (ev) { update(function () { e.cause = ev.target.value; }); })),
            field('Next Time Rule', area(e.rule, { maxlength: 600, onchange: function (ev) { e.rule = ev.target.value; save(); } })),
            h('label', { class: 'check' }, box, h('span', {}, 'Re-tested and got it')));
        })))];
  }

  /* ---------- mocks ---------- */
  function mocksView(sub) {
    var date = input('date', today()), grades = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    var last = P.mocks.filter(function (m) { return m.subject === sub.id; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var grade = select(grades, 6, function () {}), target = select(grades, last.length ? last[last.length - 1].target : 8, function () {});
    return [panel('Log a mock', '', h('div', { class: 'grid three' }, field('Date', date), field('Grade achieved', grade), field('Target grade', target)), btn('Save mock (+10 XP)', function () {
      if (!G.isDate(date.value)) { toast('Choose a date.'); return; }
      update(function () { var id = uid('m'); P.mocks.push({ id: id, subject: sub.id, date: date.value, grade: +grade.value, target: +target.value }); gain('mock', 10, sub.id, 'mock:' + sub.id + ':' + date.value); award('first-mock'); });
    }, 'primary')),
      panel('Mock vs Target', '', last.length ? [chart(last), h('table', {}, h('thead', {}, h('tr', {}, ['Date', 'Grade', 'Target', ''].map(function (x) { return h('th', { scope: 'col' }, x || h('span', { class: 'sr' }, 'Remove')); }))),
        h('tbody', {}, last.map(function (m) { return h('tr', {}, h('td', {}, m.date), h('td', {}, m.grade), h('td', {}, m.target), h('td', {}, btn('Remove', function () { update(function () { P.mocks.splice(P.mocks.indexOf(m), 1); }); }))); })))] : h('p', {}, 'No mocks logged yet.'))];
  }
  function chart(rows) {
    var W = 320, H = 190, x = function (i) { return rows.length === 1 ? W / 2 : 34 + i * (W - 50) / (rows.length - 1); }, y = function (g) { return 14 + (9 - g) * 18; };
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'chart', role: 'img', 'aria-label': 'Grades over time: ' + rows.map(function (r) { return r.date + ' grade ' + r.grade + ' target ' + r.target; }).join('; ') });
    for (var g = 1; g <= 9; g++) svg.appendChild(s('g', {}, s('line', { x1: 24, x2: W - 6, y1: y(g), y2: y(g), 'class': 'gridline' }), s('text', { x: 6, y: y(g) + 4 }, String(g))));
    ['target', 'grade'].forEach(function (k) {
      svg.appendChild(s('polyline', { points: rows.map(function (r, i) { return x(i) + ',' + y(r[k]); }).join(' '), 'class': 'line-' + k }));
      rows.forEach(function (r, i) { svg.appendChild(s('circle', { cx: x(i), cy: y(r[k]), r: k === 'grade' ? 5 : 3, 'class': 'dot-' + k })); });
    });
    return h('figure', {}, svg, h('figcaption', {}, 'Solid line: grade. Dashed line: target.'));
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
    var sub = subject(id);
    return 'You are helping a family in England check a GCSE specification.\nSubject: ' + sub.name + '\nExam board: ' + (sub.board || 'not yet chosen') + '\nSpecification code: ' + (sub.specCode || 'not yet known') + '\nTier: ' + sub.tier + '\nExams: Summer 2029. Today: ' + today() + '.\n\n' +
      '1. Using only official sources (the exam board, gov.uk and Ofqual), say whether this specification will be examined in Summer 2029 and list any changes. Give a link for each claim. If you cannot verify something, say so.\n' +
      '2. Give the main specification topics, a short "what lifts a grade 4-6 answer to 7-9" tip for each, and up to 6 original practice questions. Do not copy past-paper questions.\n' +
      '3. Then give ONE JSON block in exactly this shape, using British English:\n' +
      JSON.stringify({ type: 'gcse-quest-curriculum', formatVersion: 1, label: sub.name + ' spec check', subjects: [{ id: id, board: sub.board || 'AQA', specCode: 'CODE', versionLabel: 'version and date', lastChecked: today(), notes: ['one change per line'], links: [{ label: 'Official specification', url: 'https://...' }], topics: [{ id: 'spec-1', name: 'Topic', tip: '7-9 tip' }], questions: [{ id: id + '-new-1', q: 'Question', options: ['A', 'B', 'C', 'D'], answer: 0, why: 'Reason' }] }], changelog: ['what changed'] }, null, 2) +
      '\n"answer" counts from 0. Existing topic ids: ' + sub.topics.map(function (t) { return t.id + ' = ' + t.name; }).join('; ') + '. Reuse an id to rename a topic. Do not include any personal information.';
  }
  var promptSubject = 'maths';
  function updates() {
    var month = new Date().getMonth(), box = area('', { rows: 8, spellcheck: 'false' }), out = area('', { rows: 8, readonly: 'readonly' });
    if (!subject(promptSubject)) promptSubject = 'maths';
    out.value = promptFor(promptSubject);
    var file = input('file', '', { accept: '.json,application/json', onchange: function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { box.value = String(r.result); preview(box.value); }; r.readAsText(f); } });
    var result = h('div', { id: 'preview', 'aria-live': 'polite' });
    function preview(text) {
      var v = G.validateUpdate(text); result.textContent = ''; pending = null;
      if (!v.ok) { result.appendChild(h('div', { class: 'warn' }, h('p', {}, 'Nothing was changed.'), h('ul', {}, v.errors.map(function (e) { return h('li', {}, e); })))); return; }
      var base = {}; allIds().forEach(function (i) { base[i] = PK.subjects[i]; });
      var lines = G.previewUpdate(PK.subjects, pack, v.update);
      pending = v.update;
      result.appendChild(h('div', {}, h('h3', {}, 'Preview: ' + v.update.label), lines.length ? h('ul', {}, lines.map(function (l) { return h('li', {}, l); })) : h('p', {}, 'No differences found.'),
        h('p', {}, 'Your XP, streaks, RAG ratings, flashcards, Tactical Review and theme stay as they are.'),
        lines.length ? btn('Apply update', function () { update(function () { pack = G.applyUpdate(pack, pending, today()); pending = null; }); toast('Curriculum updated. Progress unchanged.'); }, 'primary') : null));
    }
    return [banner('Built for 2027 to 2029', 'Update Manager'),
      month === 8 ? h('p', { class: 'warn' }, 'September check: confirm each specification with the school and exam board.') : null,
      panel('Spec Health', '', h('p', { class: 'muted' }, 'Check every September. "Due" means not checked since the last 1 September.'), h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Spec health table' }, h('table', {},
        h('thead', {}, h('tr', {}, ['Subject', 'Board', 'Spec code', 'Version label', 'Last checked', 'Status'].map(function (x) { return h('th', { scope: 'col' }, x); }))),
        h('tbody', {}, myIds().map(function (i) {
          var x = subject(i);
          return h('tr', {}, h('th', { scope: 'row' }, x.name), h('td', {}, x.board || 'Not chosen'), h('td', {}, x.specCode || 'Not set'),
            h('td', {}, input('text', x.versionLabel, { 'aria-label': x.name + ' version label', onchange: function (e) { setSpec(i, 'versionLabel', e.target.value); } })),
            h('td', {}, x.lastChecked || 'Never'), h('td', {}, needsCheck(x.lastChecked) ? h('span', { class: 'badge' }, 'Due') : 'OK', btn('Checked today', function () { setSpec(i, 'lastChecked', today()); }, '', { 'aria-label': 'Mark ' + x.name + ' checked today' })));
        }))))),
      panel('AI Spec-Check prompt', '', field('Subject', select(allIds().map(function (i) { return [i, subject(i).name]; }), promptSubject, function (e) { promptSubject = e.target.value; render(); })),
        btn('Copy AI Spec-Check & Topic Pack Prompt', function () {
          function fail() { out.select(); toast('Select the text below and copy it.'); }
          if (navigator.clipboard) navigator.clipboard.writeText(out.value).then(function () { toast('Prompt copied.'); }, fail); else fail();
        }, 'primary'), field('Prompt text', out), h('p', {}, 'AI answers can be wrong. A parent should open the official links before applying anything.')),
      panel('Apply Curriculum Update (.json)', '', field('Choose a file', file), field('Or paste the JSON here', box), btn('Preview changes', function () { preview(box.value); }), result),
      panel('Revision Changelog', '', pack.changelog.length ? h('ul', {}, pack.changelog.map(function (c) { return h('li', {}, c.date + ': ' + c.text); })) : h('p', {}, 'No updates applied yet. Starter pack checked ' + PK.checked + '.'))];
  }

  /* ---------- Parent view ---------- */
  function parent() {
    var t = today(), from = G.addDays(t, -6);
    var week = P.events.filter(function (e) { return e.date >= from && e.date <= t; });
    var sessions = week.filter(function (e) { return ['sprint', 'match', 'blurt', 'quest'].indexOf(e.type) > -1; }).length;
    var days = P.activeDays.filter(function (d) { return d >= from; }).length;
    var used = P.passDays.filter(function (d) { return d >= from; }).length;
    var mocks = P.milestones.filter(function (m) { return m.id === 'mocks' && m.date >= t; })[0];
    var reds = redTopics();
    return [banner('Calm weekly overview', 'Parent Support View'),
      h('div', { class: 'grid four' }, [['Study actions', sessions], ['Days studied of 7', days], ['Passes used (7 days)', used], ['Current streak', G.streak(P, t)]].map(function (x) { return h('article', { class: 'panel count' }, h('h3', {}, x[0]), h('p', { class: 'big' }, x[1])); })),
      panel('Streak health', '', h('p', {}, days >= 3 ? 'A steady week. Rest days are healthy.' : 'A quieter week. That happens, and restarting small works well.')),
      panel('Upcoming mocks', '', h('p', {}, mocks ? mocks.label + ': ' + mocks.date + (mocks.estimate ? ' (estimate)' : '') + ', in ' + G.daysBetween(t, mocks.date) + ' days.' : 'No upcoming mock date set.')),
      panel('Red topics', '', reds.length ? h('ul', {}, reds.map(function (r) { return h('li', {}, r.subject + ': ' + r.topic.name); })) : h('p', {}, 'No Red topics marked.')),
      panel('Three conversation starters', '', h('ol', {},
        h('li', {}, 'Effort: "What did you stick with this week, even when it was tricky?"'),
        h('li', {}, 'Rest: "What helps you switch off, and are you getting enough of it?"'),
        h('li', {}, 'Error recovery: "Is there a mistake you would handle differently next time?"')),
        h('p', { class: 'muted' }, 'This view shows patterns, not judgements. She can see it too.'))];
  }

  /* ---------- Guide ---------- */
  function guide() {
    var phaseSel = select([['auto', 'Automatic from my dates'], ['options', 'Options Arc'], ['training', 'Year 10 Training Arc'], ['final', 'Final Exam Arc']], P.settings.phase, function (e) { update(function () { P.settings.phase = e.target.value; }); });
    return [banner('Field manual', 'Guide and settings'),
      panel('How to study here', '', h('ul', {},
        h('li', {}, 'A good week: little and often. One lesson, a Mixed Review and some flashcards on most days beats one long cram.'),
        h('li', {}, 'Before you start, pick one goal. Afterwards, ask what worked and what to do next time.'),
        h('li', {}, 'RAG: rate honestly, then work on Red and Amber first.'),
        h('li', {}, 'Blurting: recall with the book closed, then check.'),
        h('li', {}, 'Flashcards: answer before you reveal. Leitner boxes space the reviews.'),
        h('li', {}, 'Past papers: mark with the official mark scheme and note why marks were lost.'),
        h('li', {}, 'Tactical Review: name the type of error and write a Next Time Rule.'))),
      panel('XP and ranks', '', h('p', {}, G.RANKS.map(function (r) { return r[0] + ' ' + r[1]; }).join(' · ')), xpGuide()),
      panel('Trusted UK links', '', h('ul', { class: 'plain' }, [['National Careers Service', 'https://nationalcareers.service.gov.uk/'], ['National curriculum in England', 'https://www.gov.uk/national-curriculum'], ['Ofqual', 'https://www.gov.uk/government/organisations/ofqual'], PK.LINKS.bitesize && [PK.LINKS.bitesize.label, PK.LINKS.bitesize.url]].map(function (l) { return h('li', {}, link(l[0], l[1])); }))),
      panel('Settings', '', field('Phase', phaseSel), btn('Show Home Screen tip again', function () { P.settings.tipDismissed = false; save(); go('home'); })),
      backupPanel(),
      panel('Start Fresh', '', h('p', {}, 'Removes the demo or your own progress from this device. Curriculum updates and theme are kept.'), btn('Start Fresh', startFresh, 'danger'))];
  }
  function startFresh() {
    ask('Start fresh? All progress on this device will be cleared. Export a backup first if you want to keep it.', 'Start Fresh', function () {
      store.saveSafetyCopy(P, pack);
      var keep = P.settings; P = G.freshProgress(); P.settings.theme = keep.theme; P.settings.calm = keep.calm; P.settings.tipDismissed = keep.tipDismissed;
      timer = null; match = null; tools.reset(); update(); toast('Fresh start.');
    });
  }

  /* ---------- shell ---------- */
  var TABS = [['home', 'Home'], ['options', 'Options Arc'], ['study', 'Study Hubs'], ['updates', 'Updates'], ['parent', 'Parent View'], ['guide', 'Guide']];
  function applyTheme() {
    var d = document.documentElement;
    d.setAttribute('data-theme', P.settings.theme);
    d.setAttribute('data-calm', String(P.settings.calm));
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', P.settings.theme === 'ink' ? '#0B1020' : '#F8F7F3');
  }
  function render() {
    applyTheme();
    var focused = document.activeElement, fl = focused && view.contains(focused) ? (focused.getAttribute('aria-label') || focused.textContent) : null, ftag = focused && focused.tagName, y = window.scrollY;
    view.textContent = '';
    if (memoryOnly) append(view, h('p', { class: 'warn' }, 'This browser is blocking saving, so progress will be lost when you close the page. Open the live link in Safari.'));
    if (P.demo) append(view, h('div', { class: 'demo' }, h('p', {}, 'Demo Profile: all figures are made up.'), btn('Start Fresh', startFresh, 'primary')));
    append(view, { home: home, options: options, study: study, updates: updates, parent: parent, guide: guide }[tab]());
    document.querySelectorAll('#tabs button').forEach(function (b) { if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    var th = document.getElementById('theme'), ca = document.getElementById('calm');
    th.textContent = P.settings.theme === 'ink' ? 'Night Ink: on' : 'Night Ink: off'; th.setAttribute('aria-pressed', String(P.settings.theme === 'ink'));
    ca.textContent = P.settings.calm ? 'Calm: on' : 'Calm: off'; ca.setAttribute('aria-pressed', String(P.settings.calm));
    window.scrollTo(0, y);
    if (fl && ftag === 'BUTTON') { var again = Array.prototype.filter.call(view.querySelectorAll('button'), function (b) { return (b.getAttribute('aria-label') || b.textContent) === fl; })[0]; if (again) again.focus({ preventScroll: true }); }
  }
  function init() {
    view = document.getElementById('view');
    var storage;
    try { storage = window.localStorage; storage.setItem('gq.test', '1'); storage.removeItem('gq.test'); }
    catch (e) { storage = G.memoryStorage(); memoryOnly = true; }
    store = G.createStore(storage);
    pack = store.loadPack();
    P = store.loadProgress();
    if (!P) { P = store.hasProgress() ? G.freshProgress() : demoProgress(); }
    G.autoCover(P, today());
    save();
    var nav = document.getElementById('tabs');
    TABS.forEach(function (t) { var b = btn(t[1], function () { go(t[0], t[0] === 'study' ? null : undefined); }); b.dataset.tab = t[0]; nav.appendChild(b); });
    document.getElementById('theme').addEventListener('click', function () { P.settings.theme = P.settings.theme === 'ink' ? 'paper' : 'ink'; save(); render(); });
    document.getElementById('calm').addEventListener('click', function () { P.settings.calm = !P.settings.calm; save(); render(); });
    setInterval(tick, 500);
    var lastDay = today();
    document.addEventListener('visibilitychange', function () { if (document.hidden) return; tick(); if (today() !== lastDay) { lastDay = today(); G.autoCover(P, lastDay); update(); } });
    render();
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  init();
})();
