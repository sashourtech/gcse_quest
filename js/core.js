/* GCSE Quest core logic. No page code here, so test.html can check it directly. */
(function (root) {
  'use strict';

  var KEYS = { progress: 'gq.progress.v1', pack: 'gq.pack.v1', safety: 'gq.safety.v1', damaged: 'gq.damaged.v1', look: 'gq.look.v1' };
  /* Raise this when saved data needs a one-time change. Saves already on this number are never altered. */
  var CURRENT_SCHEMA = 3;
  var RANKS = [['Rookie', 0], ['Prospect', 250], ['Contender', 1000], ['Tactician', 3000], ['Ace', 7000], ['Elite', 14000], ['Master', 22000], ['Grandmaster', 32000], ['Legend', 45000], ['Mythic', 60000]];
  var BOX_DAYS = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 14, 6: 30, 7: 60, 8: 120 };
  var MAX_BOX = 8;
  var STAGES = ['y9', 'y10', 'y11'];
  var STAGE_NAMES = { y9: 'Year 9', y10: 'Year 10', y11: 'Year 11' };
  /* Set texts switched on to begin with, and the texts each one would compete with. Change these if school says otherwise. */
  var FIRST_TEXTS = [['text-carol', 'text-jekyll'], ['text-macbeth', 'text-romeo']];
  var PASSES_PER_MONTH = 2;
  var LONGEST_PAUSE = 60;
  var BAD_KEYS = ['__proto__', 'constructor', 'prototype'];

  /* ---------- dates (all YYYY-MM-DD) ---------- */
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function toNum(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; }
  function fromNum(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function addDays(s, n) { return fromNum(toNum(s) + n); }
  function daysBetween(a, b) { return toNum(b) - toNum(a); }
  function isDate(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var n = toNum(s);
    return isFinite(n) && fromNum(n) === s;
  }
  /* 1970-01-01 was a Thursday, so this gives the Monday of any week. */
  function monday(s) { var n = toNum(s); return fromNum(n - ((n + 3) % 7 + 7) % 7); }

  /* ---------- defaults ---------- */
  function freshProgress() {
    return {
      version: 1, schemaVersion: CURRENT_SCHEMA, lessons: {}, demo: false, xp: 0, events: [], activeDays: [], passDays: [], stars: {}, awarded: {},
      rag: {}, sched: {}, customCards: [], customQuestions: [], errors: [], mocks: [], blurts: [],
      quiz: {}, drafts: {}, attempts: [], edits: {}, customPacks: [], nea: {}, pauseRanges: [], focus: {},
      week: null, weeks: {}, totals: { cards: 0 }, extra: null, run: null, lastBackup: '', backupSnooze: '',
      passions: ['Sketching and illustration', 'Storytelling', 'Design', 'Creative tech'],
      rewards: [
        { id: 'r1', text: 'Choose a film night', xp: 250, claimed: false },
        { id: 'r2', text: 'New sketching supplies', xp: 1000, claimed: false }
      ],
      milestones: [
        { id: 'options', label: 'Options deadline', date: '2027-02-09', estimate: true },
        { id: 'y10', label: 'Year 10 starts', date: '2027-09-01', estimate: true },
        { id: 'mocks', label: 'Mock exams', date: '2028-11-13', estimate: true },
        { id: 'gcse', label: 'GCSE exams begin', date: '2029-05-14', estimate: true }
      ],
      options: { ratings: {}, shortlist: ['history', 'art-design', 'computer-science'], science: 'combined', custom: [], notes: '' },
      settings: { theme: 'paper', calm: false, tipDismissed: false, phase: 'auto', stage: 'y9', stageAsked: '', optionsAsked: false, accent: 'blue', dailyReviewCap: 20, weeklyLessons: 6, hideOptions: false, showAllExam: false, showTimer: false, errorsInMix: true, texts: FIRST_TEXTS.map(function (x) { return x[0]; }) }
    };
  }
  function freshPack() { return { version: 1, subjects: {}, changelog: [] }; }

  /* ---------- storage ---------- */
  function memoryStorage() {
    var m = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
      setItem: function (k, v) { m[k] = String(v); },
      removeItem: function (k) { delete m[k]; }
    };
  }
  function createStore(storage) {
    function raw(key) { try { return storage.getItem(key); } catch (e) { return null; } }
    function read(key) {
      try { var t = raw(key); return t ? JSON.parse(t) : null; } catch (e) { return null; }
    }
    function write(key, val) {
      try { storage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
    }
    return {
      hasProgress: function () { return read(KEYS.progress) !== null; },
      loadProgress: function () { var p = read(KEYS.progress); return p ? cleanProgress(p) : null; },
      saveProgress: function (p) { return write(KEYS.progress, p); },
      loadPack: function () { var p = read(KEYS.pack); return p ? cleanPack(p) : freshPack(); },
      savePack: function (p) { return write(KEYS.pack, p); },
      saveSafetyCopy: function (p, k, today) { return write(KEYS.safety, { date: today || '', progress: p, pack: k }); },
      loadSafetyCopy: function () {
        var c = read(KEYS.safety);
        if (!isObj(c) || !isObj(c.progress)) return null;
        return { date: isDate(c.date) ? c.date : '', progress: cleanProgress(c.progress), pack: cleanPack(c.pack) };
      },
      clearSafetyCopy: function () { try { storage.removeItem(KEYS.safety); } catch (e) {} },
      /* Once a day, keeps a copy of the save as it was when the app opened. A fuller copy is never replaced by an emptier one within 30 days. */
      saveDailyCopy: function (p, k, today) {
        if (p.demo) return false;
        var c = read(KEYS.safety), old = isObj(c) && isObj(c.progress) ? num(c.progress.xp, 0) : -1;
        if (old >= 0 && c.date === today) return false;
        if (old > p.xp && isDate(c.date) && daysBetween(c.date, today) < 30) return false;
        return write(KEYS.safety, { date: today, progress: p, pack: k });
      },
      /* True when something is saved but it cannot be read. */
      isDamaged: function () { var t = raw(KEYS.progress); return !!t && !isObj(read(KEYS.progress)); },
      /* Puts unreadable data to one side, so nothing is thrown away. */
      setAsideDamaged: function () { try { storage.setItem(KEYS.damaged, raw(KEYS.progress)); return true; } catch (e) { return false; } },
      damagedText: function () { return raw(KEYS.damaged) || raw(KEYS.progress) || ''; },
      clearDamaged: function () { try { storage.removeItem(KEYS.damaged); } catch (e) {} },
      saveLook: function (s) { return write(KEYS.look, { theme: s.theme, calm: s.calm, accent: s.accent }); }
    };
  }

  /* ---------- cleaning untrusted data ---------- */
  function isObj(o) { return o !== null && typeof o === 'object' && !Array.isArray(o); }
  function safeKey(k) { return BAD_KEYS.indexOf(k) === -1; }
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max || 500) : ''; }
  function num(v, d) { return typeof v === 'number' && isFinite(v) ? v : d; }
  function between(v, lo, hi, d) { return Math.min(hi, Math.max(lo, num(v, d))); }
  function oneOf(v, choices, d) { return choices.indexOf(v) > -1 ? v : d; }
  function list(v, fn) {
    if (!Array.isArray(v)) return [];
    return v.slice(0, 5000).map(fn).filter(function (x) { return x !== null; });
  }
  function map(v, fn) {
    var out = {};
    if (!isObj(v)) return out;
    Object.keys(v).forEach(function (k) {
      if (!safeKey(k)) return;
      var x = fn(v[k]);
      if (x !== null) out[k] = x;
    });
    return out;
  }
  function cleanQuestion(q) {
    if (!isObj(q) || !str(q.id) || !safeKey(q.id) || !str(q.q) || !Array.isArray(q.options)) return null;
    var opts = q.options.slice(0, 6).map(function (o) { return str(o, 300); }).filter(Boolean);
    var a = num(q.answer, -1);
    if (opts.length < 2 || opts.length !== q.options.length || a % 1 !== 0 || a < 0 || a >= opts.length) return null;
    return { id: str(q.id, 60), subject: str(q.subject, 40), q: str(q.q, 600), options: opts, answer: a, why: str(q.why, 600) };
  }
  function cleanCard(c) {
    if (!isObj(c) || !str(c.id) || !safeKey(c.id) || !str(c.front) || !str(c.back)) return null;
    return { id: str(c.id, 60), subject: str(c.subject, 40), front: str(c.front, 400), back: str(c.back, 600) };
  }
  function cleanProgress(src) {
    var p = freshProgress();
    if (!isObj(src)) return p;
    /* Saves made before schemaVersion existed count as version 1 and are changed once, below. */
    var was = Math.max(1, Math.round(num(src.schemaVersion, 1)));
    p.schemaVersion = Math.max(CURRENT_SCHEMA, was);
    p.demo = src.demo === true;
    p.xp = Math.max(0, num(src.xp, 0));
    p.events = list(src.events, function (e) {
      return isObj(e) && isDate(e.date) ? { date: e.date, type: str(e.type, 20), subject: str(e.subject, 40), xp: num(e.xp, 0) } : null;
    });
    ['activeDays', 'passDays'].forEach(function (k) { p[k] = list(src[k], function (d) { return isDate(d) ? d : null; }); });
    p.stars = map(src.stars, function (d) { return isDate(d) ? d : null; });
    p.awarded = map(src.awarded, function (d) { return isDate(d) ? d : null; });
    p.lessons = map(src.lessons, function (d) { return isDate(d) ? d : null; });
    p.rag = map(src.rag, function (v) { return v === 'r' || v === 'a' || v === 'g' ? v : null; });
    p.sched = map(src.sched, function (s) {
      if (!isObj(s) || !isDate(s.due)) return null;
      var x = { box: Math.min(MAX_BOX, Math.max(1, Math.round(num(s.box, 1)))), due: s.due, last: isDate(s.last) ? s.last : '' };
      if (s.low === true) x.low = true;
      return x;
    });
    p.customCards = list(src.customCards, cleanCard);
    p.customQuestions = list(src.customQuestions, cleanQuestion);
    p.errors = list(src.errors, function (e) {
      return isObj(e) && str(e.id) ? { id: str(e.id, 60), date: isDate(e.date) ? e.date : '', subject: str(e.subject, 40), what: str(e.what, 600), cause: str(e.cause, 60), rule: str(e.rule, 600), fixed: e.fixed === true } : null;
    });
    p.mocks = list(src.mocks, function (m) {
      if (!isObj(m) || !isDate(m.date) || !str(m.id)) return null;
      /* Papers logged with marks only have no grade. Older entries always had one. */
      var marks = typeof m.raw === 'number' && typeof m.max === 'number' && isFinite(m.raw) && isFinite(m.max) && m.max > 0;
      var x = { id: str(m.id, 60), subject: str(m.subject, 40), date: m.date, grade: m.grade === null && marks ? null : between(m.grade, 1, 9, 1), target: m.target === null ? null : between(m.target, 1, 9, 7) };
      if (marks) { x.max = Math.min(1000, m.max); x.raw = Math.min(x.max, Math.max(0, m.raw)); }
      ['paper', 'board', 'boundary'].forEach(function (k) { if (str(m[k])) x[k] = str(m[k], 160); });
      if (m.tier === 'Higher' || m.tier === 'Foundation') x.tier = m.tier;
      if (Array.isArray(m.losers)) x.losers = m.losers.slice(0, 3).map(function (l) { return str(l, 200); }).filter(Boolean);
      return x;
    });
    p.blurts = list(src.blurts, function (b) {
      return isObj(b) && isDate(b.date) ? { date: b.date, subject: str(b.subject, 40), text: str(b.text, 4000) } : null;
    }).slice(-50);
    if (Array.isArray(src.passions)) p.passions = list(src.passions, function (t) { return str(t, 60) || null; });
    if (Array.isArray(src.rewards)) p.rewards = list(src.rewards, function (r) {
      return isObj(r) && str(r.id) ? { id: str(r.id, 60), text: str(r.text, 120), xp: Math.max(0, num(r.xp, 0)), claimed: r.claimed === true } : null;
    });
    if (Array.isArray(src.milestones)) p.milestones = list(src.milestones, function (m) {
      if (!isObj(m) || !str(m.id) || !isDate(m.date)) return null;
      var x = { id: str(m.id, 60), label: str(m.label, 80), date: m.date, estimate: m.estimate === true };
      if (str(m.paper)) x.paper = str(m.paper, 40);
      if (str(m.subject)) x.subject = str(m.subject, 40);
      if (m.kind === 'nea' || m.kind === 'mock') x.kind = m.kind;
      return x;
    });
    if (isObj(src.options)) {
      var o = src.options;
      p.options.ratings = map(o.ratings, function (r) {
        return isObj(r) ? { enjoy: num(r.enjoy, 0), strength: num(r.strength, 0), comfort: num(r.comfort, 0), bridge: num(r.bridge, 0) } : null;
      });
      if (Array.isArray(o.shortlist)) p.options.shortlist = list(o.shortlist, function (s) { return str(s, 40) || null; });
      p.options.science = oneOf(o.science, ['combined', 'triple'], 'combined');
      p.options.custom = list(o.custom, function (c) { return isObj(c) && /^custom-[a-z0-9-]{1,32}$/.test(c.id) ? { id: c.id, name: str(c.name, 60) } : null; });
      p.options.notes = str(o.notes, 2000);
    }
    if (isObj(src.settings)) {
      p.settings.theme = src.settings.theme === 'ink' ? 'ink' : 'paper';
      p.settings.calm = src.settings.calm === true;
      p.settings.tipDismissed = src.settings.tipDismissed === true;
      p.settings.phase = oneOf(src.settings.phase, ['auto', 'options', 'training', 'final'], 'auto');
      p.settings.stage = oneOf(src.settings.stage, STAGES, 'y9');
      p.settings.stageAsked = str(src.settings.stageAsked, 10);
      p.settings.accent = oneOf(src.settings.accent, ['blue', 'sage', 'plum'], 'blue');
      p.settings.dailyReviewCap = src.settings.dailyReviewCap === 0 ? 0 : Math.round(between(src.settings.dailyReviewCap, 10, 60, 20));
      p.settings.weeklyLessons = Math.round(between(src.settings.weeklyLessons, 2, 12, 6));
      ['hideOptions', 'optionsAsked', 'showAllExam', 'showTimer'].forEach(function (k) { p.settings[k] = src.settings[k] === true; });
      p.settings.errorsInMix = src.settings.errorsInMix !== false;
      if (Array.isArray(src.settings.texts)) p.settings.texts = list(src.settings.texts, function (x) { return isId(x) ? x : null; }).slice(0, 12);
    }
    /* Version 6 switches on the two likely set texts once. A choice already made is kept, and a text switched off later stays off. */
    if (was < 3) FIRST_TEXTS.forEach(function (kind) { if (!kind.some(function (id) { return p.settings.texts.indexOf(id) > -1; })) p.settings.texts.push(kind[0]); });
    p.quiz = map(src.quiz, function (q) { return isObj(q) && isDate(q.date) ? { right: between(q.right, 0, 50, 0), total: between(q.total, 1, 50, 3), date: q.date } : null; });
    p.drafts = map(src.drafts, function (d) { return isObj(d) && str(d.text) ? { text: str(d.text, 9000), date: isDate(d.date) ? d.date : '' } : null; });
    p.attempts = list(src.attempts, function (a) {
      if (!isObj(a) || !str(a.id) || !isDate(a.date)) return null;
      var x = { id: str(a.id, 80), date: a.date, max: between(a.max, 1, 200, 1), mark: 0 };
      x.mark = between(a.mark, 0, x.max, 0);
      if (str(a.text)) x.text = str(a.text, 9000);
      return x;
    });
    p.edits = map(src.edits, cleanEdit);
    p.customPacks = list(src.customPacks, function (k) { var v = checkPack(k); if (!v.ok) return null; v.pack.on = k.on !== false; if (isDate(k.added)) v.pack.added = k.added; return v.pack; });
    p.nea = map(src.nea, cleanNea);
    p.pauseRanges = list(src.pauseRanges, cleanPause);
    p.focus = map(src.focus, function (f) { return str(f, 120) || null; });
    p.week = isObj(src.week) && isDate(src.week.start) ? { start: src.week.start, lessons: list(src.week.lessons, function (i) { return str(i, 80) || null; }).slice(0, 40) } : null;
    p.weeks = map(src.weeks, function (w) { return isObj(w) ? { xp: Math.max(0, num(w.xp, 0)), days: between(w.days, 0, 7, 0), n: map(w.n, function (c) { return typeof c === 'number' && isFinite(c) ? c : null; }) } : null; });
    p.totals = { cards: Math.max(0, num(isObj(src.totals) ? src.totals.cards : 0, 0)) };
    p.extra = isObj(src.extra) && isDate(src.extra.date) ? { date: src.extra.date, n: between(src.extra.n, 0, 500, 0) } : null;
    p.run = cleanRun(src.run);
    p.lastBackup = isDate(src.lastBackup) ? src.lastBackup : '';
    p.backupSnooze = isDate(src.backupSnooze) ? src.backupSnooze : '';
    if (was < 2) {
      p.options.science = 'combined';
      p.milestones.forEach(function (m) { if (m.id === 'options' && m.estimate && m.date === '2027-02-28') m.date = '2027-02-09'; });
      p.totals.cards = Math.max(p.totals.cards, Object.keys(p.awarded).filter(function (k) { return k.indexOf('card:') === 0; }).length);
    }
    return p;
  }
  function cleanEdit(e) {
    if (!isObj(e)) return null;
    var x = { kind: oneOf(e.kind, ['card', 'question', 'exam'], 'card'), verification: e.verification === 'teacher-checked' ? 'teacher-checked' : 'draft', date: isDate(e.date) ? e.date : '' };
    ['front', 'back', 'q', 'why', 'note'].forEach(function (k) { if (str(e[k])) x[k] = str(e[k], 1200); });
    return x;
  }
  /* Lays the student's own wording over a built-in item. The built-in item itself is never changed. */
  function withEdits(p, item) {
    var e = p.edits[item.id];
    if (!e) return item;
    var out = Object.assign({}, item);
    ['front', 'back', 'q', 'why'].forEach(function (k) { if (e[k] && typeof item[k] === 'string') out[k] = e[k]; });
    if (e.note) out.note = e.note;
    out.verification = e.verification;
    out.base = item;
    return out;
  }
  function cleanNea(n) {
    if (!isObj(n)) return null;
    var x = { aos: {}, notes: [] };
    ['AO1', 'AO2', 'AO3', 'AO4'].forEach(function (a) { x.aos[a] = oneOf(isObj(n.aos) ? n.aos[a] : '', ['todo', 'doing', 'ready'], 'todo'); });
    x.notes = list(n.notes, function (i) {
      return isObj(i) && str(i.id) && str(i.text) ? { id: str(i.id, 60), kind: oneOf(i.kind, ['artist', 'page', 'feedback'], 'page'), date: isDate(i.date) ? i.date : '', text: str(i.text, 1500), done: i.done === true } : null;
    });
    return x;
  }
  function cleanPause(r) {
    if (!isObj(r) || !isDate(r.from) || !isDate(r.to) || r.to < r.from) return null;
    var to = daysBetween(r.from, r.to) > LONGEST_PAUSE ? addDays(r.from, LONGEST_PAUSE) : r.to;
    return { id: str(r.id, 60) || 'b' + r.from, from: r.from, to: to, label: str(r.label, 60) };
  }
  function cleanRun(r) {
    if (!isObj(r) || typeof r.end !== 'number' || !isFinite(r.end)) return null;
    var x = { kind: oneOf(r.kind, ['sprint', 'break', 'exam', 'paper'], 'sprint'), end: r.end, subject: str(r.subject, 40), xp: between(r.xp, 0, 60, 0) };
    ['pomodoro', 'done', 'marking'].forEach(function (k) { if (r[k] === true) x[k] = true; });
    if (str(r.paper)) x.paper = str(r.paper, 60);
    if (isObj(r.marks)) x.marks = map(r.marks, function (m) { return typeof m === 'number' && isFinite(m) ? Math.max(0, m) : null; });
    return x;
  }

  /* Keeps the save small over the years. Day-by-day records older than ten weeks become weekly totals. XP, stars and progress are untouched. */
  function compact(p, today) {
    var old = addDays(today, -7), roll = addDays(monday(today), -70), dayKey = /(\d{4}-\d{2}-\d{2})/;
    Object.keys(p.awarded).forEach(function (k) {
      var m = k.match(dayKey);
      if (m && m[1] < old) delete p.awarded[k];
    });
    var keep = [], seen = {};
    p.events.forEach(function (e) {
      if (e.date >= roll) { keep.push(e); return; }
      var w = monday(e.date), t = p.weeks[w] = p.weeks[w] || { xp: 0, days: 0, n: {} };
      t.xp += e.xp; t.n[e.type] = (t.n[e.type] || 0) + 1;
      if (!seen[e.date]) { seen[e.date] = true; t.days = Math.min(7, t.days + 1); }
    });
    p.events = keep;
    var texts = 0;
    for (var i = p.attempts.length - 1; i >= 0; i--) if (p.attempts[i].text && ++texts > 60) delete p.attempts[i].text;
    if (p.attempts.length > 1500) p.attempts = p.attempts.slice(-1500);
    Object.keys(p.drafts).forEach(function (k) { if (p.drafts[k].date && daysBetween(p.drafts[k].date, today) > 120) delete p.drafts[k]; });
    return p;
  }
  /* Totals for the week that starts on the given Monday. */
  function weekTotals(p, start) {
    var end = addDays(start, 6), t = { xp: 0, days: 0, n: {} }, seen = {}, kept = p.weeks[start];
    if (kept) t = { xp: kept.xp, days: kept.days, n: Object.assign({}, kept.n) };
    p.events.forEach(function (e) {
      if (e.date < start || e.date > end) return;
      t.xp += e.xp; t.n[e.type] = (t.n[e.type] || 0) + 1;
      if (!seen[e.date]) { seen[e.date] = true; t.days = Math.min(7, t.days + 1); }
    });
    return t;
  }

  /* ---------- XP, rank, streak ---------- */
  function rankFor(xp) {
    var i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1][1]) i++;
    var next = RANKS[i + 1] || null;
    return {
      name: RANKS[i][0], index: i, floor: RANKS[i][1],
      next: next ? next[0] : null, nextAt: next ? next[1] : null,
      pct: next ? Math.floor((xp - RANKS[i][1]) / (next[1] - RANKS[i][1]) * 100) : 100
    };
  }
  /* Adds XP and marks the day as studied. With a key, the same action pays once. */
  function award(p, type, xp, today, subject, key) {
    if (key) {
      if (p.awarded[key]) return { xp: 0, rankUp: null };
      p.awarded[key] = today;
    }
    var before = rankFor(p.xp).index;
    p.xp += xp;
    if (type === 'cards') p.totals.cards++;
    p.events.push({ date: today, type: type, subject: subject || '', xp: xp });
    if (p.events.length > 5000) p.events = p.events.slice(-5000);
    if (p.activeDays.indexOf(today) === -1) p.activeDays.push(today);
    var after = rankFor(p.xp);
    var st = streak(p, today);
    if (st >= 7) star(p, 'streak-7', today);
    if (st >= 30) star(p, 'streak-30', today);
    return { xp: xp, rankUp: after.index > before ? after.name : null };
  }
  function star(p, id, today) {
    if (p.stars[id]) return false;
    p.stars[id] = today;
    return true;
  }
  function isPaused(p, date) { return p.pauseRanges.some(function (r) { return date >= r.from && date <= r.to; }); }
  /* Studied days count. Standby Pass days and planned breaks keep the chain but add nothing. */
  function streak(p, today) {
    var d = today, count = 0;
    if (p.activeDays.indexOf(d) === -1 && p.passDays.indexOf(d) === -1) d = addDays(d, -1);
    for (var i = 0; i < 4000; i++) {
      if (p.activeDays.indexOf(d) > -1) count++;
      else if (p.passDays.indexOf(d) === -1 && !isPaused(p, d)) break;
      d = addDays(d, -1);
    }
    return count;
  }
  function passesUsed(p, date) {
    var m = date.slice(0, 7);
    return p.passDays.filter(function (d) { return d.slice(0, 7) === m; }).length;
  }
  function passesLeft(p, date) { return Math.max(0, PASSES_PER_MONTH - passesUsed(p, date)); }
  function usePass(p, date) {
    if (p.passDays.indexOf(date) > -1 || p.activeDays.indexOf(date) > -1 || isPaused(p, date) || passesLeft(p, date) === 0) return false;
    p.passDays.push(date);
    return true;
  }
  /* Covers missed days only if passes can cover the whole gap, so none are wasted. Days inside a planned break need no pass. */
  function autoCover(p, today) {
    var covered = p.activeDays.concat(p.passDays).filter(function (d) { return d < today; }).sort();
    if (!covered.length) return [];
    var d = addDays(covered[covered.length - 1], 1), gap = [], used = {};
    while (d < today) {
      if (isPaused(p, d)) { d = addDays(d, 1); continue; }
      var m = d.slice(0, 7);
      used[m] = (used[m] || 0) + 1;
      if (used[m] + passesUsed(p, d) > PASSES_PER_MONTH) return [];
      gap.push(d);
      d = addDays(d, 1);
    }
    gap.forEach(function (g) { p.passDays.push(g); });
    return gap;
  }

  /* ---------- Leitner boxes ---------- */
  /* As the exams get close the gap shrinks, so every card comes round again in time. */
  function gapFor(box, daysToExam) {
    var gap = BOX_DAYS[box];
    if (typeof daysToExam === 'number' && daysToExam > 0) gap = Math.min(gap, Math.max(1, Math.floor(daysToExam * 0.4)));
    return gap;
  }
  /* how: { sure: false } is a right answer given without much confidence, so it stays in its box. { exam: date } brings reviews in before the exams. */
  function review(state, correct, today, how) {
    var box = state ? state.box : 1;
    box = !correct ? 1 : how && how.sure === false ? box : Math.min(MAX_BOX, box + 1);
    var out = { box: box, due: addDays(today, gapFor(box, how && how.exam ? daysBetween(today, how.exam) : null)), last: today };
    if (correct && how && how.sure === false) out.low = true;
    return out;
  }
  function isDue(state, today) { return !state || state.due <= today; }

  /* ---------- Rival Match ---------- */
  function scoreMatch(questions, picks) {
    var correct = 0, missed = [];
    questions.forEach(function (q, i) {
      if (picks[i] === q.answer) correct++; else missed.push(q);
    });
    var total = questions.length;
    var pct = total ? Math.round(correct / total * 100) : 0;
    return { correct: correct, total: total, pct: pct, missed: missed, star: total >= 5 && correct * 5 >= total * 4 };
  }

  /* ---------- curriculum packs ---------- */
  var ID = /^[a-z0-9-]{1,40}$/;
  var MAX_FILE = 2000000;
  function isId(v) { return typeof v === 'string' && ID.test(v) && safeKey(v); }
  function isHttps(u) { return /^https:\/\/[^\s"'<>]+$/.test(str(u, 400)); }
  /* Accepts a block copied from a chat, with or without its ``` fence. */
  function readJson(text) {
    if (typeof text !== 'string') return { data: text };
    if (text.length > MAX_FILE) return { error: 'This file is too large. The limit is 2 MB.' };
    try { return { data: JSON.parse(text.trim().replace(/^```(json)?/i, '').replace(/```$/, '')) }; }
    catch (e) { return { error: 'This is not valid JSON. Copy the whole block, from the first { to the last }.' }; }
  }
  function repeated(ids) { return ids.filter(function (x, i) { return ids.indexOf(x) !== i; }); }
  function cleanSubject(s) {
    var out = { id: s.id };
    ['name', 'board', 'specCode', 'versionLabel'].forEach(function (k) { if (str(s[k])) out[k] = str(s[k], 80); });
    var tier = { higher: 'Higher', foundation: 'Foundation', both: 'Both' }[str(s.tier, 12).toLowerCase()];
    if (tier) out.tier = tier;
    if (isDate(s.lastChecked)) out.lastChecked = s.lastChecked;
    /* nea: true gives a subject its own coursework tab. */
    if (typeof s.nea === 'boolean') out.nea = s.nea;
    /* A note is plain text, or text with an official page and the date it was last checked. */
    if (Array.isArray(s.notes)) out.notes = list(s.notes, function (n) {
      if (!isObj(n)) return str(n, 600) || null;
      if (!str(n.text) || (n.url && !isHttps(n.url))) return null;
      var x = { text: str(n.text, 600) };
      if (n.url) x.url = str(n.url, 400);
      if (isDate(n.checked)) x.checked = n.checked;
      return x;
    });
    if (Array.isArray(s.archivedUnits)) out.archivedUnits = list(s.archivedUnits, function (u) { return isId(u) ? u : null; });
    if (Array.isArray(s.links)) out.links = list(s.links, function (l) {
      return isObj(l) && str(l.label) && isHttps(l.url) ? { label: str(l.label, 100), url: str(l.url, 400) } : null;
    });
    if (Array.isArray(s.topics)) out.topics = list(s.topics, function (t) {
      if (!isObj(t) || !isId(t.id)) return null;
      var x = { id: t.id };
      if (str(t.name)) x.name = str(t.name, 120);
      if (str(t.tip)) x.tip = str(t.tip, 500);
      if (typeof t.retired === 'boolean') x.retired = t.retired;
      if (typeof t.archived === 'boolean') x.retired = t.archived;
      return x;
    });
    if (Array.isArray(s.questions)) out.questions = list(s.questions, function (q) {
      var x = cleanQuestion(q);
      if (x && typeof q.archived === 'boolean') x.archived = q.archived;
      return x;
    });
    return out;
  }
  function cleanPack(src) {
    var k = freshPack();
    if (!isObj(src)) return k;
    k.subjects = map(src.subjects, function (s) { return isObj(s) && isId(s.id) ? cleanSubject(s) : null; });
    k.changelog = list(src.changelog, function (c) { return isObj(c) && isDate(c.date) ? { date: c.date, text: str(c.text, 600) } : null; });
    return k;
  }
  function validateUpdate(text) {
    var got = readJson(text), data = got.data, errors = [];
    if (got.error) return { ok: false, errors: [got.error] };
    if (!isObj(data) || data.type !== 'gcse-quest-curriculum') errors.push('"type" must be "gcse-quest-curriculum".');
    if (!data || data.formatVersion !== 1) errors.push('"formatVersion" must be 1.');
    if (!data || !Array.isArray(data.subjects) || !data.subjects.length) errors.push('"subjects" must be a list with at least one subject.');
    if (errors.length) return { ok: false, errors: errors };
    var subjects = [];
    data.subjects.forEach(function (s, i) {
      if (!isObj(s) || !isId(s.id)) { errors.push('Subject ' + (i + 1) + ' needs a simple "id" such as "maths".'); return; }
      var c = cleanSubject(s);
      ['topics', 'questions', 'links', 'notes', 'archivedUnits'].forEach(function (k) {
        if (s[k] !== undefined && (!Array.isArray(s[k]) || c[k].length !== s[k].length)) errors.push(s.id + ': some ' + k + ' are incomplete or invalid. Links must start https://');
      });
      ['topics', 'questions'].forEach(function (k) {
        repeated((c[k] || []).map(function (x) { return x.id; })).forEach(function (id) { errors.push(s.id + ': the id "' + id + '" is used twice in ' + k + '.'); });
      });
      subjects.push(c);
    });
    /* Lessons, flashcards and exam questions in the same file become a study pack, so nothing is silently dropped. */
    var study = data.subjects.filter(function (s) { return isObj(s) && (s.lessons || s.cards || s.exam); }), pack = null;
    if (study.length) {
      var made = checkPack({ type: 'gcse-quest-pack', formatVersion: 1, id: isId(data.id) ? data.id : 'update-' + slug(str(data.label, 60) || 'curriculum').slice(0, 30), title: str(data.label, 100) || 'Curriculum update',
        subjects: study.map(function (s) { return { id: s.id, name: s.name, lessons: s.lessons, cards: s.cards, exam: s.exam }; }) });
      if (made.ok) pack = made.pack; else errors = errors.concat(made.errors);
    }
    if (errors.length) return { ok: false, errors: errors };
    return {
      ok: true, errors: [], pack: pack, update: {
        label: str(data.label, 160) || 'Curriculum update', subjects: subjects,
        changelog: list(data.changelog, function (c) { return str(c, 600) || null; })
      }
    };
  }
  /* base = built-in subjects. Returns plain-English change lines. */
  function previewUpdate(base, pack, update) {
    var lines = [];
    update.subjects.forEach(function (s) {
      var now = mergeSubject(base[s.id], pack.subjects[s.id]) || { id: s.id, topics: [], questions: [] };
      var name = now.name || s.name || s.id;
      if (!base[s.id] && !pack.subjects[s.id]) lines.push(name + ': new subject');
      ['name', 'board', 'specCode', 'versionLabel', 'tier', 'lastChecked'].forEach(function (k) {
        if (s[k] && s[k] !== now[k]) lines.push(name + ': ' + k + ' "' + (now[k] || 'blank') + '" becomes "' + s[k] + '"');
      });
      (s.topics || []).forEach(function (t) {
        var old = (now.topics || []).filter(function (x) { return x.id === t.id; })[0];
        if (!old) lines.push(name + ': add topic "' + (t.name || t.id) + '"');
        else if (t.retired === true && !old.retired) lines.push(name + ': hide topic "' + (old.name || t.id) + '" (your rating is kept)');
        else if ((t.name && t.name !== old.name) || (t.tip && t.tip !== old.tip) || (t.retired === false && old.retired)) lines.push(name + ': update topic "' + old.name + '"');
      });
      (s.questions || []).forEach(function (q) {
        var had = (now.questions || []).some(function (x) { return x.id === q.id; });
        lines.push(name + ': ' + (had ? 'replace' : 'add') + ' question "' + q.q.slice(0, 60) + '"');
      });
      if (s.archivedUnits) lines.push(name + ': units switched off: ' + (s.archivedUnits.join(', ') || 'none'));
      if (s.notes) { lines.push(name + ': replace update notes (' + s.notes.length + ')'); s.notes.forEach(function (n) { lines.push(name + ': note "' + (n.text || n) + '"' + (n.url ? ' goes to ' + n.url : '')); }); }
      if (s.links) { lines.push(name + ': replace quick-links (' + s.links.length + ')'); s.links.forEach(function (l) { lines.push(name + ': link "' + l.label + '" goes to ' + l.url); }); }
    });
    return lines;
  }
  function mergeById(a, b) {
    var out = (a || []).map(function (x) { return Object.assign({}, x); });
    (b || []).forEach(function (y) {
      var i = out.map(function (x) { return x.id; }).indexOf(y.id);
      if (i > -1) out[i] = Object.assign(out[i], y); else out.push(Object.assign({}, y));
    });
    return out;
  }
  function mergeSubject(base, over) {
    if (!base && !over) return null;
    var out = Object.assign({ topics: [], questions: [], notes: [], links: [] }, base || {}, over || {});
    out.topics = mergeById(base && base.topics, over && over.topics);
    out.topics.forEach(function (t) { if (!t.name) t.name = t.id; });
    out.questions = mergeById(base && base.questions, over && over.questions);
    return out;
  }
  /* Takes and returns pack data only. It is never given the progress record. */
  function applyUpdate(pack, update, today) {
    var k = cleanPack(JSON.parse(JSON.stringify(pack)));
    update.subjects.forEach(function (s) {
      var old = k.subjects[s.id] || { id: s.id };
      var next = Object.assign({}, old, s);
      if (s.topics || old.topics) next.topics = mergeById(old.topics, s.topics);
      if (s.questions || old.questions) next.questions = mergeById(old.questions, s.questions);
      k.subjects[s.id] = next;
    });
    k.changelog.unshift({ date: today, text: update.label + (update.changelog.length ? ': ' + update.changelog.join('; ') : '') });
    return k;
  }

  /* ---------- study packs: lessons, flashcards, quiz and exam questions added by the family ---------- */
  function slug(s) { return String(s).toLowerCase().replace(/&/g, ' and ').replace(/[\u2018\u2019']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, ''); }
  function checkPack(data) {
    var errors = [], counts = { lessons: 0, cards: 0, questions: 0, exam: 0 };
    function bad(where, what) { if (errors.length < 30) errors.push(where + ': ' + what); }
    function words(v, max, where, what, optional) {
      if (typeof v !== 'string' || !v.trim()) { if (!optional || (v !== undefined && typeof v !== 'string')) bad(where, 'needs ' + what + '.'); return ''; }
      if (v.length > max) bad(where, what + ' is too long (' + v.length + ' characters, limit ' + max + ').');
      return v.trim().slice(0, max);
    }
    /* Blank optional fields count as left out. */
    function has(v) { return v !== undefined && v !== null && v !== ''; }
    function rows(v, where, what) {
      if (!has(v)) return [];
      if (!Array.isArray(v)) { bad(where, what + ' must be a list.'); return []; }
      if (v.length > 400) bad(where, 'too many ' + what + ' (limit 400).');
      return v.slice(0, 400);
    }
    function ident(x, where, fallback) {
      if (!has(x.id)) return fallback;
      if (!isId(x.id)) { bad(where, 'the id must use only small letters, numbers and hyphens.'); return fallback; }
      return x.id;
    }
    function card(c, i, where) {
      var at = where + ', flashcard ' + (i + 1);
      if (!isObj(c)) { bad(at, 'is not complete.'); return null; }
      counts.cards++;
      return { id: ident(c, at, 'c' + (i + 1)), front: words(c.front, 400, at, 'a front'), back: words(c.back, 600, at, 'a back') };
    }
    function question(q, i, where) {
      var at = where + ', question ' + (i + 1);
      if (!isObj(q)) { bad(at, 'is not complete.'); return null; }
      counts.questions++;
      var opts = rows(q.options, at, 'options').map(function (o) { return words(o, 300, at, 'text in every option'); });
      if (opts.length < 2 || opts.length > 6) bad(at, 'needs 2 to 6 options.');
      if (repeated(opts).length) bad(at, 'has two options that are the same.');
      if (typeof q.answer !== 'number' || q.answer % 1 !== 0 || q.answer < 0 || q.answer >= opts.length) bad(at, '"answer" must be the number of the right option, counting from 0.');
      return { id: ident(q, at, 'q' + (i + 1)), q: words(q.q, 600, at, 'a question'), options: opts, answer: q.answer, why: words(q.why, 600, at, 'a reason', true) };
    }
    function lesson(l, i, where) {
      var at = where + ', lesson ' + (i + 1) + (isObj(l) && typeof l.title === 'string' ? ' (' + l.title.slice(0, 40) + ')' : '');
      if (!isObj(l)) { bad(at, 'is not complete.'); return null; }
      counts.lessons++;
      var out = { id: ident(l, at, 'l' + (i + 1)), title: words(l.title, 120, at, 'a title'), points: rows(l.points, at, 'points').map(function (p) { return words(p, 900, at, 'text in every key point'); }), example: null };
      if (!out.points.length) bad(at, 'needs at least one key point.');
      if (has(l.unit)) out.unit = words(l.unit, 80, at, 'a unit name');
      if (has(l.topic)) { if (isId(l.topic)) out.topic = l.topic; else bad(at, 'the topic must be a topic id.'); }
      if (has(l.stage)) { if (STAGES.indexOf(l.stage) > -1) out.stage = l.stage; else bad(at, 'stage must be y9, y10 or y11.'); }
      if (has(l.example)) {
        if (!isObj(l.example)) bad(at, 'the example needs "q" and "steps".');
        else out.example = { q: words(l.example.q, 900, at, 'a question in the example'), steps: rows(l.example.steps, at, 'example steps').map(function (x) { return words(x, 600, at, 'text in every step'); }) };
      }
      out.cards = rows(l.cards, at, 'cards').map(function (c, n) { return card(c, n, at); }).filter(Boolean);
      out.questions = rows(l.questions, at, 'questions').map(function (q, n) { return question(q, n, at); }).filter(Boolean);
      return out;
    }
    function examItem(x, i, where) {
      var at = where + ', exam question ' + (i + 1);
      if (!isObj(x)) { bad(at, 'is not complete.'); return null; }
      counts.exam++;
      var out = { id: ident(x, at, 'x' + (i + 1)), q: words(x.q, 1500, at, 'a question'), marks: x.marks, points: rows(x.points, at, 'points').map(function (p) { return words(p, 600, at, 'text in every marking point'); }) };
      if (typeof x.marks !== 'number' || x.marks % 1 !== 0 || x.marks < 1 || x.marks > 60) bad(at, 'marks must be a whole number from 1 to 60.');
      if (!out.points.length) bad(at, 'needs at least one marking point.');
      if (has(x.stage)) { if (STAGES.indexOf(x.stage) > -1) out.stage = x.stage; else bad(at, 'stage must be y9, y10 or y11.'); }
      if (has(x.topic)) { if (isId(x.topic)) out.topic = x.topic; else bad(at, 'the topic must be a topic id.'); }
      [['command', 40], ['hint', 600], ['bandNote', 900], ['source', 4000], ['model', 5000], ['modelTop', 5000]].forEach(function (k) { if (has(x[k[0]])) out[k[0]] = words(x[k[0]], k[1], at, k[0]); });
      return out;
    }
    if (!isObj(data) || data.type !== 'gcse-quest-pack') return { ok: false, errors: ['"type" must be "gcse-quest-pack".'] };
    if (data.formatVersion !== undefined && data.formatVersion !== 1) bad('Pack', '"formatVersion" must be 1.');
    var out = { type: 'gcse-quest-pack', formatVersion: 1, id: '', title: words(data.title, 100, 'Pack', 'a title'), subjects: [] };
    if (isId(data.id)) out.id = data.id; else bad('Pack', 'needs a simple "id" such as "macbeth-quotes".');
    if (has(data.source)) out.source = words(data.source, 200, 'Pack', 'a source');
    if (!Array.isArray(data.subjects) || !data.subjects.length) bad('Pack', '"subjects" must be a list with at least one subject.');
    else data.subjects.slice(0, 30).forEach(function (s, i) {
      if (!isObj(s) || !isId(s.id)) { bad('Subject ' + (i + 1), 'needs a simple "id" such as "maths".'); return; }
      var x = { id: s.id };
      if (typeof s.name === 'string' && s.name) x.name = s.name.slice(0, 60);
      x.lessons = rows(s.lessons, s.id, 'lessons').map(function (l, n) { return lesson(l, n, s.id); }).filter(Boolean);
      x.cards = rows(s.cards, s.id, 'cards').map(function (c, n) { return card(c, n, s.id); }).filter(Boolean);
      x.questions = rows(s.questions, s.id, 'questions').map(function (q, n) { return question(q, n, s.id); }).filter(Boolean);
      x.exam = rows(s.exam, s.id, 'exam').map(function (e, n) { return examItem(e, n, s.id); }).filter(Boolean);
      [['lessons', x.lessons], ['cards', x.cards], ['questions', x.questions], ['exam', x.exam]].concat(x.lessons.reduce(function (a, l) { return a.concat([['cards in ' + l.title, l.cards], ['questions in ' + l.title, l.questions]]); }, [])).forEach(function (k) {
        repeated(k[1].map(function (y) { return y.id; })).forEach(function (id) { bad(s.id, 'the id "' + id + '" is used twice in ' + k[0] + '.'); });
      });
      out.subjects.push(x);
    });
    if (!errors.length && !(counts.lessons + counts.cards + counts.questions + counts.exam)) bad('Pack', 'has nothing in it yet.');
    return errors.length ? { ok: false, errors: errors } : { ok: true, errors: [], pack: out, counts: counts };
  }
  /* Reads a pasted pack: JSON, or the plain-text form described in CONTENT_FORMAT.md. */
  function readPack(text) {
    if (typeof text === 'string' && text.length > MAX_FILE) return { ok: false, errors: ['This file is too large. The limit is 2 MB.'] };
    var plain = typeof text === 'string' && !/^\s*(```(json)?\s*)?[{[]/i.test(text);
    if (plain) { var made = packFromText(text); return made.errors.length ? { ok: false, errors: made.errors } : checkPack(made.data); }
    var got = readJson(text);
    return got.error ? { ok: false, errors: [got.error] } : checkPack(got.data);
  }
  function packFromText(text) {
    var data = { type: 'gcse-quest-pack', formatVersion: 1, subjects: [] }, errors = [], sub = null, unit = '', les = null, ex = null;
    function needSub(n) { if (!sub) { errors.push('Line ' + n + ': put a line such as "subject: history" first.'); return false; } return true; }
    text.replace(/^\s*```[a-z]*|```\s*$/g, '').split(/\r?\n/).forEach(function (raw, i) {
      var line = raw.trim(), n = i + 1; if (!line || errors.length > 20) return;
      var head = line.match(/^(pack|subject|source)\s*:\s*(.+)$/i), tag = line[0], rest = line.slice(1).trim(), p = rest.split('|').map(function (x) { return x.trim(); });
      if (head) {
        var key = head[1].toLowerCase();
        if (key === 'pack') { data.title = head[2]; data.id = slug(head[2]); }
        else if (key === 'source') data.source = head[2];
        else { sub = { id: slug(head[2]), lessons: [], cards: [], questions: [], exam: [] }; data.subjects.push(sub); les = null; ex = null; unit = ''; }
        return;
      }
      if (!needSub(n)) return;
      if (tag === '#') { unit = rest; les = null; ex = null; }
      else if (tag === '=') { les = { id: slug(rest), title: rest, points: [], cards: [], questions: [] }; if (unit) les.unit = unit; sub.lessons.push(les); ex = null; }
      else if (tag === '-') { if (ex) ex.points.push(rest); else if (les) les.points.push(rest); else errors.push('Line ' + n + ': a "-" line needs a lesson (=) or an exam question (X) above it.'); }
      else if (/^E\s/.test(line)) { if (les) les.example = { q: rest, steps: [] }; else errors.push('Line ' + n + ': an example needs a lesson above it.'); }
      else if (tag === '>') { if (les && les.example) les.example.steps.push(rest); else errors.push('Line ' + n + ': a ">" step needs an example (E) above it.'); }
      else if (/^C\s/.test(line)) { if (p.length !== 2 || !p[0] || !p[1]) errors.push('Line ' + n + ': a flashcard is written "C question | answer".'); else (les && !ex ? les : sub).cards.push({ front: p[0], back: p[1] }); }
      else if (/^Q\s/.test(line)) { if (p.length < 4) errors.push('Line ' + n + ': a quiz question is written "Q question | right answer | wrong | wrong | wrong | reason".'); else (les && !ex ? les : sub).questions.push({ q: p[0], options: p.slice(1, -1), answer: 0, why: p[p.length - 1] }); }
      else if (/^X\s/.test(line)) { if (p.length < 2 || !/^\d+$/.test(p[0])) errors.push('Line ' + n + ': an exam question is written "X marks | question".'); else { ex = { marks: +p[0], q: p.slice(1).join(' | '), points: [] }; sub.exam.push(ex); } }
      else errors.push('Line ' + n + ': start each line with one of # = - E > C Q X.');
    });
    if (!data.title) errors.unshift('Start with a line such as "pack: My history cards".');
    return { data: data, errors: errors };
  }
  /* Turns a stored pack into lessons, cards and exam items with their own ids, so they can never clash with built-in ones. */
  function openPack(pack) {
    return pack.subjects.map(function (s) {
      var pre = 'pk-' + pack.id + '-' + s.id + '-', units = [];
      function tag(x, id) { return Object.assign({}, x, { id: id, subject: s.id }); }
      s.lessons.forEach(function (l) {
        var name = l.unit || pack.title, u = units.filter(function (y) { return y.name === name; })[0];
        if (!u) { u = { stage: 'My packs', name: name, id: 'pk-' + slug(pack.id + '-' + name), lessons: [], pack: pack.id }; units.push(u); }
        var id = pre + l.id;
        u.lessons.push(Object.assign({}, l, { id: id, pack: pack.id, cards: l.cards.map(function (c) { return tag(c, id + '-' + c.id); }), questions: l.questions.map(function (q) { return tag(q, id + '-' + q.id); }) }));
      });
      return { subject: s.id, name: s.name || '', units: units,
        cards: s.cards.map(function (c) { return tag(c, pre + 'card-' + c.id); }), questions: s.questions.map(function (q) { return tag(q, pre + 'quiz-' + q.id); }), exam: s.exam.map(function (x) { return Object.assign(tag(x, pre + 'exam-' + x.id), { pack: pack.id }); }) };
    });
  }

  /* ---------- backup ---------- */
  function backupDue(p, today) {
    if (p.demo || (p.backupSnooze && p.backupSnooze > today)) return false;
    var first = p.lastBackup || p.activeDays.slice().sort()[0];
    return !!first && daysBetween(first, today) >= 14;
  }
  function makeBackup(p, pack, today) {
    return JSON.stringify({ type: 'gcse-quest-backup', formatVersion: 1, exported: today, progress: p, pack: pack }, null, 1);
  }
  function parseBackup(text) {
    var d;
    try { d = JSON.parse(text); } catch (e) { return { ok: false, error: 'This file is not valid JSON.' }; }
    if (!isObj(d) || d.type !== 'gcse-quest-backup' || d.formatVersion !== 1) return { ok: false, error: 'This is not a GCSE Quest backup file.' };
    var p = d.progress;
    if (!isObj(p) || typeof p.xp !== 'number' || !Array.isArray(p.activeDays) || !isObj(p.rag) || !isObj(p.settings)) return { ok: false, error: 'The backup is damaged or incomplete, so nothing was changed.' };
    return { ok: true, progress: cleanProgress(p), pack: cleanPack(d.pack), exported: str(d.exported, 10) };
  }

  root.GQ = {
    VERSION: 'gcse-quest-v6', KEYS: KEYS, RANKS: RANKS, BOX_DAYS: BOX_DAYS, MAX_BOX: MAX_BOX, PASSES_PER_MONTH: PASSES_PER_MONTH, LONGEST_PAUSE: LONGEST_PAUSE,
    CURRENT_SCHEMA: CURRENT_SCHEMA, FIRST_TEXTS: FIRST_TEXTS, STAGES: STAGES, STAGE_NAMES: STAGE_NAMES,
    iso: iso, addDays: addDays, daysBetween: daysBetween, isDate: isDate, isHttps: isHttps, monday: monday, slug: slug,
    freshProgress: freshProgress, freshPack: freshPack, cleanProgress: cleanProgress, cleanQuestion: cleanQuestion, cleanPack: cleanPack, cleanPause: cleanPause,
    compact: compact, weekTotals: weekTotals, withEdits: withEdits, isPaused: isPaused, backupDue: backupDue,
    checkPack: checkPack, readPack: readPack, openPack: openPack, gapFor: gapFor,
    memoryStorage: memoryStorage, createStore: createStore,
    rankFor: rankFor, award: award, star: star, streak: streak, passesUsed: passesUsed, passesLeft: passesLeft, usePass: usePass, autoCover: autoCover,
    review: review, isDue: isDue, scoreMatch: scoreMatch,
    validateUpdate: validateUpdate, previewUpdate: previewUpdate, applyUpdate: applyUpdate, mergeSubject: mergeSubject,
    makeBackup: makeBackup, parseBackup: parseBackup
  };
})(typeof window !== 'undefined' ? window : globalThis);
