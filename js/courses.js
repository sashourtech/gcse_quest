/* Turns compact course text into lessons and exam questions, so new content needs no code.

   Lessons, one item per line:
     # stage|unit            a new unit. Optional extras: # stage|unit|unit-id|optional
     = id|title             a new lesson. Optional extra: = id|title|topic-id
     - key point
     E worked example, then > for each step
     C front|back           flashcard
     Q question|correct|wrong|wrong|wrong|reason
     D diagram-id|caption    a drawing from diagrams.js
     ! common mistake
     " quotation|source
     T title|text            something to read. Use // for a new paragraph
     L label|https://link

   Exam questions:
     = id|subject|marks|topic-id|command word|question
     - marking point
     ? hint                  B Grade 5 compared with Grade 7 to 9
     S title|source text     M model answer, secure     N model answer, top grades
     & key value             for example & scheme his-effects, & paper p-his-1a, & minutes 12, & stage y10
     ~ source-id|title|text  a text several questions share. Each one then says & src source-id */
(function (root) {
  'use strict';
  function lines(text, fn) { text.split('\n').forEach(function (raw) { var line = raw.trim(); if (line) fn(line, line[0], line.slice(2).split('|')); }); }
  root.GQBuild = function (subject, text) {
    var units = [], unit, l;
    lines(text, function (line, tag, p) {
      if (tag === '#') {
        unit = { stage: p[0], name: p[1], lessons: [] };
        if (p[2]) unit.id = p[2];
        if (p[3] === 'optional') unit.optional = true;
        units.push(unit);
      }
      else if (tag === '=') {
        l = { id: subject + '-' + p[0], title: p[1], points: [], example: { q: '', steps: [] }, cards: [], questions: [] };
        if (p[2]) l.topic = p[2];
        unit.lessons.push(l);
      }
      else if (tag === '-') l.points.push(line.slice(2));
      else if (tag === 'E') l.example.q = line.slice(2);
      else if (tag === '>') l.example.steps.push(line.slice(2));
      else if (tag === 'C') l.cards.push({ id: l.id + '-c' + (l.cards.length + 1), subject: subject, front: p[0], back: p[1] });
      else if (tag === 'Q') l.questions.push({ id: l.id + '-q' + (l.questions.length + 1), subject: subject, q: p[0], options: p.slice(1, 5), answer: 0, why: p[5] });
      else if (tag === 'D') (l.diagrams = l.diagrams || []).push({ id: p[0], caption: p[1] || '' });
      else if (tag === '!') (l.mistakes = l.mistakes || []).push(line.slice(2));
      else if (tag === '"') (l.quotes = l.quotes || []).push({ text: p[0], source: p[1] || '' });
      else if (tag === 'T') (l.texts = l.texts || []).push({ title: p[0], text: p.slice(1).join('|') });
      else if (tag === 'L') (l.links = l.links || []).push([p[0], p[1]]);
      else throw new Error('Unknown line in ' + subject + ': ' + line.slice(0, 60));
    });
    root.GQLessons[subject] = (root.GQLessons[subject] || []).concat(units);
  };
  root.GQAddExam = function (text) {
    var x, NUM = ['minutes', 'spag'];
    root.GQSources = root.GQSources || {};
    lines(text, function (line, tag, p) {
      if (tag === '=') { x = { id: p[0], subject: p[1], marks: +p[2], topic: p[3], command: p[4], q: p.slice(5).join('|'), points: [] }; if (!x.topic) delete x.topic; if (!x.command) delete x.command; root.GQExam.push(x); }
      else if (tag === '~') root.GQSources[p[0]] = { title: p[1], text: p.slice(2).join('|') };
      else if (tag === '-') x.points.push(line.slice(2));
      else if (tag === '?') x.hint = line.slice(2);
      else if (tag === 'B') x.bandNote = line.slice(2);
      else if (tag === 'S') (x.sources = x.sources || []).push({ title: p[0], text: p.slice(1).join('|') });
      else if (tag === 'M') x.model = line.slice(2);
      else if (tag === 'N') x.modelTop = line.slice(2);
      else if (tag === '&') { var i = line.indexOf(' ', 2), k = line.slice(2, i), v = line.slice(i + 1); x[k] = NUM.indexOf(k) > -1 ? +v : v; }
      else throw new Error('Unknown exam line: ' + line.slice(0, 60));
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
