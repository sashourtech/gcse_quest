/* Turns compact course text into lessons. Line types: # stage|unit, = id|title, - key point,
   E worked example, > step, C front|back (flashcard), Q question|correct|wrong|wrong|wrong|reason. */
(function (root) {
  'use strict';
  root.GQBuild = function (subject, text) {
    var units = [], unit, l;
    text.split('\n').forEach(function (raw) {
      var line = raw.trim(); if (!line) return;
      var tag = line[0], p = line.slice(2).split('|');
      if (tag === '#') { unit = { stage: p[0], name: p[1], lessons: [] }; units.push(unit); }
      else if (tag === '=') { l = { id: subject + '-' + p[0], title: p[1], points: [], example: { q: '', steps: [] }, cards: [], questions: [] }; unit.lessons.push(l); }
      else if (tag === '-') l.points.push(line.slice(2));
      else if (tag === 'E') l.example.q = line.slice(2);
      else if (tag === '>') l.example.steps.push(line.slice(2));
      else if (tag === 'C') l.cards.push({ id: l.id + '-c' + (l.cards.length + 1), subject: subject, front: p[0], back: p[1] });
      else if (tag === 'Q') l.questions.push({ id: l.id + '-q' + (l.questions.length + 1), subject: subject, q: p[0], options: p.slice(1, 5), answer: 0, why: p[5] });
    });
    root.GQLessons[subject] = (root.GQLessons[subject] || []).concat(units);
  };
})(typeof window !== 'undefined' ? window : globalThis);
