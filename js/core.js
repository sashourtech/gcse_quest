/* GCSE Quest core logic. No page code here, so test.html can check it directly. */
(function (root) {
  'use strict';

  var KEYS = { progress: 'gq.progress.v1', pack: 'gq.pack.v1', safety: 'gq.safety.v1' };
  var RANKS = [['Rookie', 0], ['Prospect', 250], ['Contender', 1000], ['Tactician', 3000], ['Ace', 7000], ['Elite', 14000], ['Master', 22000], ['Grandmaster', 32000], ['Legend', 45000], ['Mythic', 60000]];
  var BOX_DAYS = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 14 };
  var PASSES_PER_MONTH = 2;
  var BAD_KEYS = ['__proto__', 'constructor', 'prototype'];

  /* ---------- dates (all YYYY-MM-DD) ---------- */
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function toNum(s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; }
  function fromNum(n) { return new Date(n * 86400000).toISOString().slice(0, 10); }
  function addDays(s, n) { return fromNum(toNum(s) + n); }
  function daysBetween(a, b) { return toNum(b) - toNum(a); }
  function isDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && fromNum(toNum(s)) === s; }

  /* ---------- defaults ---------- */
  function freshProgress() {
    return {
      version: 1, lessons: {}, demo: false, xp: 0, events: [], activeDays: [], passDays: [], stars: {}, awarded: {},
      rag: {}, sched: {}, customCards: [], customQuestions: [], errors: [], mocks: [], blurts: [],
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
      settings: { theme: 'paper', calm: false, tipDismissed: false, phase: 'auto' }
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
    function read(key) {
      try { var t = storage.getItem(key); return t ? JSON.parse(t) : null; } catch (e) { return null; }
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
      saveSafetyCopy: function (p, k) { return write(KEYS.safety, { progress: p, pack: k }); }
    };
  }

  /* ---------- cleaning untrusted data ---------- */
  function isObj(o) { return o !== null && typeof o === 'object' && !Array.isArray(o); }
  function safeKey(k) { return BAD_KEYS.indexOf(k) === -1; }
  function str(v, max) { return typeof v === 'string' ? v.slice(0, max || 500) : ''; }
  function num(v, d) { return typeof v === 'number' && isFinite(v) ? v : d; }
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
    if (!isObj(q) || !str(q.id) || !str(q.q) || !Array.isArray(q.options)) return null;
    var opts = q.options.slice(0, 6).map(function (o) { return str(o, 300); }).filter(Boolean);
    var a = num(q.answer, -1);
    if (opts.length < 2 || opts.length !== q.options.length || a % 1 !== 0 || a < 0 || a >= opts.length) return null;
    return { id: str(q.id, 60), subject: str(q.subject, 40), q: str(q.q, 600), options: opts, answer: a, why: str(q.why, 600) };
  }
  function cleanCard(c) {
    if (!isObj(c) || !str(c.id) || !str(c.front) || !str(c.back)) return null;
    return { id: str(c.id, 60), subject: str(c.subject, 40), front: str(c.front, 400), back: str(c.back, 600) };
  }
  function cleanProgress(src) {
    var p = freshProgress();
    if (!isObj(src)) return p;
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
      return isObj(s) && isDate(s.due) ? { box: Math.min(5, Math.max(1, Math.round(num(s.box, 1)))), due: s.due, last: isDate(s.last) ? s.last : '' } : null;
    });
    p.customCards = list(src.customCards, cleanCard);
    p.customQuestions = list(src.customQuestions, cleanQuestion);
    p.errors = list(src.errors, function (e) {
      return isObj(e) && str(e.id) ? { id: str(e.id, 60), date: isDate(e.date) ? e.date : '', subject: str(e.subject, 40), what: str(e.what, 600), cause: str(e.cause, 60), rule: str(e.rule, 600), fixed: e.fixed === true } : null;
    });
    p.mocks = list(src.mocks, function (m) {
      return isObj(m) && isDate(m.date) && str(m.id) ? { id: str(m.id, 60), subject: str(m.subject, 40), date: m.date, grade: Math.min(9, Math.max(1, num(m.grade, 1))), target: Math.min(9, Math.max(1, num(m.target, 7))) } : null;
    });
    p.blurts = list(src.blurts, function (b) {
      return isObj(b) && isDate(b.date) ? { date: b.date, subject: str(b.subject, 40), text: str(b.text, 4000) } : null;
    }).slice(-50);
    if (Array.isArray(src.passions)) p.passions = list(src.passions, function (t) { return str(t, 60) || null; });
    if (Array.isArray(src.rewards)) p.rewards = list(src.rewards, function (r) {
      return isObj(r) && str(r.id) ? { id: str(r.id, 60), text: str(r.text, 120), xp: Math.max(0, num(r.xp, 0)), claimed: r.claimed === true } : null;
    });
    if (Array.isArray(src.milestones)) p.milestones = list(src.milestones, function (m) {
      return isObj(m) && str(m.id) && isDate(m.date) ? { id: str(m.id, 60), label: str(m.label, 60), date: m.date, estimate: m.estimate === true } : null;
    });
    p.milestones.forEach(function (m) { if (m.id === 'options' && m.estimate && m.date === '2027-02-28') m.date = '2027-02-09'; });
    if (isObj(src.options)) {
      var o = src.options;
      p.options.ratings = map(o.ratings, function (r) {
        return isObj(r) ? { enjoy: num(r.enjoy, 0), strength: num(r.strength, 0), comfort: num(r.comfort, 0), bridge: num(r.bridge, 0) } : null;
      });
      if (Array.isArray(o.shortlist)) p.options.shortlist = list(o.shortlist, function (s) { return str(s, 40) || null; });
      p.options.science = 'combined';
      p.options.custom = list(o.custom, function (c) { return isObj(c) && /^custom-[a-z0-9-]{1,32}$/.test(c.id) ? { id: c.id, name: str(c.name, 60) } : null; });
      p.options.notes = str(o.notes, 2000);
    }
    if (isObj(src.settings)) {
      p.settings.theme = src.settings.theme === 'ink' ? 'ink' : 'paper';
      p.settings.calm = src.settings.calm === true;
      p.settings.tipDismissed = src.settings.tipDismissed === true;
      p.settings.phase = ['auto', 'options', 'training', 'final'].indexOf(src.settings.phase) > -1 ? src.settings.phase : 'auto';
    }
    return p;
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
  /* Studied days count. Standby Pass days keep the chain but add nothing. */
  function streak(p, today) {
    var d = today, count = 0;
    if (p.activeDays.indexOf(d) === -1 && p.passDays.indexOf(d) === -1) d = addDays(d, -1);
    for (var i = 0; i < 4000; i++) {
      if (p.activeDays.indexOf(d) > -1) count++;
      else if (p.passDays.indexOf(d) === -1) break;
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
    if (p.passDays.indexOf(date) > -1 || p.activeDays.indexOf(date) > -1 || passesLeft(p, date) === 0) return false;
    p.passDays.push(date);
    return true;
  }
  /* Covers missed days only if passes can cover the whole gap, so none are wasted. */
  function autoCover(p, today) {
    var covered = p.activeDays.concat(p.passDays).filter(function (d) { return d < today; }).sort();
    if (!covered.length) return [];
    var d = addDays(covered[covered.length - 1], 1), gap = [], used = {};
    while (d < today) {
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
  function review(state, correct, today) {
    var box = state ? state.box : 1;
    box = correct ? Math.min(5, box + 1) : 1;
    return { box: box, due: addDays(today, BOX_DAYS[box]), last: today };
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
  function cleanSubject(s) {
    var out = { id: s.id };
    ['name', 'board', 'specCode', 'versionLabel'].forEach(function (k) { if (str(s[k])) out[k] = str(s[k], 80); });
    if (s.tier === 'Higher' || s.tier === 'Foundation') out.tier = s.tier;
    if (isDate(s.lastChecked)) out.lastChecked = s.lastChecked;
    if (Array.isArray(s.notes)) out.notes = list(s.notes, function (n) { return str(n, 600) || null; });
    if (Array.isArray(s.links)) out.links = list(s.links, function (l) {
      return isObj(l) && str(l.label) && /^https:\/\//.test(str(l.url)) ? { label: str(l.label, 100), url: str(l.url, 400) } : null;
    });
    if (Array.isArray(s.topics)) out.topics = list(s.topics, function (t) {
      if (!isObj(t) || !ID.test(t.id) || !safeKey(t.id)) return null;
      var x = { id: t.id };
      if (str(t.name)) x.name = str(t.name, 120);
      if (str(t.tip)) x.tip = str(t.tip, 500);
      if (typeof t.retired === 'boolean') x.retired = t.retired;
      return x;
    });
    if (Array.isArray(s.questions)) out.questions = list(s.questions, cleanQuestion);
    return out;
  }
  function cleanPack(src) {
    var k = freshPack();
    if (!isObj(src)) return k;
    k.subjects = map(src.subjects, function (s) { return isObj(s) && ID.test(s.id) ? cleanSubject(s) : null; });
    k.changelog = list(src.changelog, function (c) { return isObj(c) && isDate(c.date) ? { date: c.date, text: str(c.text, 600) } : null; });
    return k;
  }
  function validateUpdate(text) {
    var data, errors = [];
    try { data = typeof text === 'string' ? JSON.parse(text.trim().replace(/^```(json)?/i, '').replace(/```$/, '')) : text; }
    catch (e) { return { ok: false, errors: ['This is not valid JSON. Copy the whole block, from the first { to the last }.'] }; }
    if (!isObj(data) || data.type !== 'gcse-quest-curriculum') errors.push('"type" must be "gcse-quest-curriculum".');
    if (!data || data.formatVersion !== 1) errors.push('"formatVersion" must be 1.');
    if (!data || !Array.isArray(data.subjects) || !data.subjects.length) errors.push('"subjects" must be a list with at least one subject.');
    if (errors.length) return { ok: false, errors: errors };
    var subjects = [];
    data.subjects.forEach(function (s, i) {
      if (!isObj(s) || !ID.test(s.id) || !safeKey(s.id)) { errors.push('Subject ' + (i + 1) + ' needs a simple "id" such as "maths".'); return; }
      var c = cleanSubject(s);
      ['topics', 'questions', 'links'].forEach(function (k) {
        if (s[k] !== undefined && (!Array.isArray(s[k]) || c[k].length !== s[k].length)) errors.push(s.id + ': some ' + k + ' are incomplete or invalid.');
      });
      subjects.push(c);
    });
    if (errors.length) return { ok: false, errors: errors };
    return {
      ok: true, errors: [], update: {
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
        else if (t.retired === true && !old.retired) lines.push(name + ': hide topic "' + old.name + '" (your rating is kept)');
        else if ((t.name && t.name !== old.name) || (t.tip && t.tip !== old.tip) || (t.retired === false && old.retired)) lines.push(name + ': update topic "' + old.name + '"');
      });
      (s.questions || []).forEach(function (q) {
        var had = (now.questions || []).some(function (x) { return x.id === q.id; });
        lines.push(name + ': ' + (had ? 'replace' : 'add') + ' question "' + q.q.slice(0, 60) + '"');
      });
      if (s.notes) { lines.push(name + ': replace update notes (' + s.notes.length + ')'); s.notes.forEach(function (n) { lines.push(name + ': note "' + n + '"'); }); }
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

  /* ---------- backup ---------- */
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
    KEYS: KEYS, RANKS: RANKS, BOX_DAYS: BOX_DAYS, PASSES_PER_MONTH: PASSES_PER_MONTH,
    iso: iso, addDays: addDays, daysBetween: daysBetween, isDate: isDate,
    freshProgress: freshProgress, freshPack: freshPack, cleanProgress: cleanProgress, cleanQuestion: cleanQuestion,
    memoryStorage: memoryStorage, createStore: createStore,
    rankFor: rankFor, award: award, star: star, streak: streak, passesUsed: passesUsed, passesLeft: passesLeft, usePass: usePass, autoCover: autoCover,
    review: review, isDue: isDue, scoreMatch: scoreMatch,
    validateUpdate: validateUpdate, previewUpdate: previewUpdate, applyUpdate: applyUpdate, mergeSubject: mergeSubject,
    makeBackup: makeBackup, parseBackup: parseBackup
  };
})(typeof window !== 'undefined' ? window : globalThis);
