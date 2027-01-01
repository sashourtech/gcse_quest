/* Drawings for lessons, made from simple shapes so they work offline and can be printed.
   To add one: draw('id', width, height, 'What it shows, for screen readers', function (d) { d.line(...); d.text(...); });
   Then use  D id|caption  in a lesson. */
(function (root) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', all = {};
  var INK = '#1b2430', BLUE = '#1d4ed8', RED = '#b42318', GREEN = '#166534', AMBER = '#92400e', PURPLE = '#6d28d9', GREY = '#4b5563';
  var PB = '#dbeafe', PR = '#fee2e2', PG = '#dcfce7', PA = '#ffedd5', PP = '#ede9fe', PY = '#fef9c3', PGREY = '#eef0f3', NONE = 'none';
  function pen(svg) {
    function el(tag, a, text) { var n = document.createElementNS(NS, tag), k; for (k in a) if (a[k] !== undefined && a[k] !== null) n.setAttribute(k, a[k]); if (text !== undefined) n.textContent = text; svg.appendChild(n); return n; }
    function style(o, fill) { o = o || {}; return { fill: o.fill || fill || NONE, stroke: o.stroke === undefined ? INK : o.stroke, 'stroke-width': o.w || 2, 'stroke-dasharray': o.dash, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: o.opacity }; }
    var d = {
      line: function (x1, y1, x2, y2, o) { el('line', Object.assign(style(o), { x1: x1, y1: y1, x2: x2, y2: y2 })); },
      path: function (p, o) { el('path', Object.assign(style(o), { d: p })); },
      poly: function (pts, o) { el('polygon', Object.assign(style(o), { points: pts })); },
      circle: function (x, y, r, o) { el('circle', Object.assign(style(o), { cx: x, cy: y, r: r })); },
      oval: function (x, y, rx, ry, o) { el('ellipse', Object.assign(style(o), { cx: x, cy: y, rx: rx, ry: ry, transform: o && o.turn ? 'rotate(' + o.turn + ' ' + x + ' ' + y + ')' : undefined })); },
      rect: function (x, y, w, h, o) { el('rect', Object.assign(style(o), { x: x, y: y, width: w, height: h, rx: o && o.r || 0 })); },
      /* o.a: start, middle or end. o.s: size. o.b: bold. o.c: colour. Use \n for a new line. */
      text: function (x, y, t, o) {
        o = o || {}; var s = o.s || 15;
        String(t).split('\n').forEach(function (line, i) { el('text', { x: x, y: y + i * (s + 3), 'text-anchor': o.a || 'middle', 'font-size': s, 'font-weight': o.b ? 700 : 400, 'font-style': o.i ? 'italic' : undefined, fill: o.c || INK, 'font-family': 'system-ui, sans-serif' }, line.replace(/ {2,}/g, '\u00a0\u00a0\u00a0 ')); });
      },
      arrow: function (x1, y1, x2, y2, o) {
        o = o || {}; var a = Math.atan2(y2 - y1, x2 - x1), n = o.head || 9, c = o.stroke || INK;
        d.line(x1, y1, x2 - Math.cos(a) * n * 0.7, y2 - Math.sin(a) * n * 0.7, o); tip(x2, y2, a, n, c);
        if (o.both) tip(x1, y1, a + Math.PI, n, c);
      },
      tip: function (x, y, deg, c, n) { tip(x, y, deg * Math.PI / 180, n || 9, c || INK); },
      /* Axes from the corner x, y. */
      axes: function (x, y, w, h, xName, yName) {
        d.arrow(x, y, x + w, y, {}); d.arrow(x, y, x, y - h, {});
        if (xName) d.text(x + w / 2, y + 22, xName, { s: 14 });
        if (yName) el('text', { x: x - 12, y: y - h / 2, 'text-anchor': 'middle', 'font-size': 14, fill: INK, 'font-family': 'system-ui, sans-serif', transform: 'rotate(-90 ' + (x - 12) + ' ' + (y - h / 2) + ')' }, yName);
      },
      curve: function (fn, from, to, step, o) { var p = '', x; for (x = from; x <= to + 1e-9; x += step) { var q = fn(x); p += (p ? ' L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); } d.path(p, o); }
    };
    function tip(x, y, a, n, c) { el('polygon', { points: [[x, y], [x - n * Math.cos(a - 0.45), y - n * Math.sin(a - 0.45)], [x - n * Math.cos(a + 0.45), y - n * Math.sin(a + 0.45)]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: c, stroke: c }); }
    return d;
  }
  function draw(id, w, h, label, fn) { all[id] = { w: w, h: h, label: label, fn: fn }; }

  /* ---------- Religious studies ---------- */
  draw('trinity', 440, 350, 'The Shield of the Trinity. The Father is God, the Son is God and the Holy Spirit is God. The Father is not the Son, the Son is not the Holy Spirit, and the Holy Spirit is not the Father.', function (d) {
    d.line(75, 65, 365, 65); d.line(75, 65, 220, 290); d.line(365, 65, 220, 290);
    d.line(75, 65, 220, 140, { stroke: BLUE }); d.line(365, 65, 220, 140, { stroke: BLUE }); d.line(220, 290, 220, 140, { stroke: BLUE });
    [[75, 65, 'Father'], [365, 65, 'Son'], [220, 290, 'Holy\nSpirit']].forEach(function (p) { d.circle(p[0], p[1], 44, { fill: '#fff' }); d.text(p[0], p[2].indexOf('\n') > 0 ? p[1] - 4 : p[1] + 5, p[2], { b: 1, s: 16 }); });
    d.circle(220, 140, 36, { fill: PB, stroke: BLUE }); d.text(220, 146, 'God', { b: 1, s: 17 });
    [[220, 65, 'is not'], [130, 190, 'is not'], [310, 190, 'is not']].forEach(function (p) { d.rect(p[0] - 26, p[1] - 12, 52, 24, { fill: '#fff', stroke: NONE }); d.text(p[0], p[1] + 5, p[2]); });
    [[150, 104], [290, 104], [220, 212]].forEach(function (p) { d.rect(p[0] - 11, p[1] - 12, 22, 24, { fill: '#fff', stroke: NONE }); d.text(p[0], p[1] + 5, 'is', { c: BLUE, b: 1 }); });
  });
  draw('rakat', 440, 205, 'Four positions in prayer. One, standing upright. Two, bowing with hands on the knees. Three, prostrating with the forehead on the ground. Four, sitting back on the heels.', function (d) {
    var o = { w: 5, stroke: BLUE };
    d.line(10, 152, 430, 152, { stroke: GREY });
    d.circle(55, 42, 11, { fill: PB, stroke: BLUE, w: 3 }); d.path('M55 56 L55 104 L51 149 M55 104 L60 149 M55 66 L68 82 L48 84', o);
    d.path('M150 149 L150 100 L192 96 M186 98 L160 122', o); d.circle(206, 95, 11, { fill: PB, stroke: BLUE, w: 3 });
    d.path('M246 148 L278 148 L272 116 L306 134 L312 148', o); d.circle(324, 139, 11, { fill: PB, stroke: BLUE, w: 3 });
    d.path('M366 148 L404 148 L374 138 L376 92 M376 104 L398 138', o); d.circle(377, 78, 11, { fill: PB, stroke: BLUE, w: 3 });
    [[58, '1 Standing', 'qiyam'], [170, '2 Bowing', 'ruku'], [286, '3 Prostrating', 'sujud'], [390, '4 Sitting', 'jalsa']].forEach(function (p) { d.text(p[0], 174, p[1], { b: 1, s: 14 }); d.text(p[0], 194, p[2], { s: 14, i: 1 }); });
  });
  draw('hajj-route', 440, 260, 'The Hajj route in order: from Makkah to Mina, on to Arafat, back to Muzdalifah at night, then Mina, and finally Makkah again.', function (d) {
    var y = 120;
    [[55, 'Makkah', PB], [175, 'Mina', PG], [290, 'Muzdalifah', PP], [390, 'Arafat', PA]].forEach(function (p) { d.circle(p[0], y, 17, { fill: p[2] }); d.text(p[0], y - 26, p[1], { b: 1, s: 14 }); });
    function hop(x1, x2, up, n) { var m = (x1 + x2) / 2, h = up ? -78 : 62; d.path('M' + x1 + ' ' + (y + (up ? -44 : 20)) + ' Q ' + m + ' ' + (y + h + (up ? -14 : 14)) + ' ' + x2 + ' ' + (y + (up ? -44 : 20)), { stroke: up ? BLUE : RED, w: 2.5 }); d.tip(x2, y + (up ? -44 : 20), up ? (x2 > x1 ? 50 : 130) : (x2 > x1 ? -50 : -130), up ? BLUE : RED, 11); var ny = y + (up ? -65 : 48); d.circle(m, ny, 11, { fill: '#fff', stroke: up ? BLUE : RED }); d.text(m, ny + 5, n, { b: 1, s: 14 }); }
    hop(62, 168, true, 1); hop(182, 390, true, 2); hop(384, 296, false, 3); hop(284, 184, false, 4); hop(168, 62, false, 5);
    d.text(12, 210, '1 Tawaf and Sa\u2019y, then travel to Mina.  2 Stand at Arafat.', { a: 'start', s: 14 }); d.text(12, 230, '3 Night at Muzdalifah.  4 Stone the pillars at Mina.', { a: 'start', s: 14 }); d.text(12, 250, '5 Return to Makkah for tawaf.', { a: 'start', s: 14 });
  });

  /* ---------- Biology ---------- */
  draw('cells', 440, 330, 'Three cells. The animal cell has a nucleus, cytoplasm, membrane, mitochondria and ribosomes. The plant cell also has a cell wall, chloroplasts and a permanent vacuole. The bacterial cell has a cell wall, a loop of DNA and plasmids, with no nucleus.', function (d) {
    function mito(x, y, t) { d.oval(x, y, 10, 5, { fill: PA, stroke: AMBER, turn: t }); }
    function dots(list) { list.forEach(function (p) { d.circle(p[0], p[1], 1.8, { fill: INK, stroke: NONE }); }); }
    function num(x, y, n, tx, ty) { if (tx) d.line(x, y, tx, ty, { w: 1.2, stroke: GREY }); d.circle(x, y, 9.5, { fill: '#fff', w: 1.5 }); d.text(x, y + 5, n, { s: 13, b: 1 }); }
    d.text(72, 18, 'Animal', { b: 1 }); d.text(218, 18, 'Plant', { b: 1 }); d.text(372, 18, 'Bacterial', { b: 1 });
    d.path('M22 90 C18 45 70 30 104 44 C140 58 136 110 122 146 C108 178 50 182 32 152 C22 134 24 112 22 90 Z', { fill: PR, stroke: RED });
    d.circle(76, 104, 21, { fill: PP, stroke: PURPLE }); mito(46, 76, 30); mito(104, 148, -20); dots([[98, 72], [106, 80], [54, 146], [46, 138], [64, 152]]);
    d.rect(160, 32, 116, 152, { fill: PG, stroke: GREEN, w: 5, r: 4 }); d.rect(166, 38, 104, 140, { stroke: RED, w: 1.5, r: 3 }); d.rect(190, 74, 58, 74, { fill: '#fff', stroke: BLUE, r: 12 });
    d.circle(196, 57, 13, { fill: PP, stroke: PURPLE }); [[250, 56, 20], [180, 164, 0], [258, 160, 80], [178, 108, 90]].forEach(function (p) { d.oval(p[0], p[1], 11, 6, { fill: '#4d9a5d', stroke: GREEN, turn: p[2] }); }); mito(222, 164, 0); dots([[228, 50], [222, 58], [258, 96], [258, 110]]);
    d.rect(318, 66, 104, 66, { fill: PY, stroke: AMBER, w: 5, r: 33 }); d.path('M342 98 C346 76 366 90 374 84 C390 74 396 104 380 108 C368 112 366 104 356 112 C346 118 340 110 342 98 Z', { stroke: PURPLE }); d.circle(400, 88, 6, { stroke: PURPLE }); dots([[350, 122], [364, 122], [392, 118], [402, 106], [336, 116]]); d.path('M422 99 C430 88 434 110 438 99', { stroke: AMBER });
    num(76, 104, 1); num(118, 118, 2); num(20, 172, 3, 30, 146); num(24, 60, 4, 42, 72); num(120, 60, 5, 104, 78);
    num(288, 192, 6, 276, 180); num(286, 50, 7, 256, 56); num(219, 110, 8);
    num(362, 158, 9, 362, 110); num(406, 158, 10, 401, 95);
    d.text(12, 226, '1 nucleus   2 cytoplasm   3 cell membrane', { a: 'start', s: 14 }); d.text(12, 248, '4 mitochondrion   5 ribosomes', { a: 'start', s: 14 }); d.text(12, 270, '6 cell wall   7 chloroplast   8 permanent vacuole', { a: 'start', s: 14 }); d.text(12, 292, '9 loop of DNA   10 plasmid', { a: 'start', s: 14 }); d.text(12, 316, 'Plant and bacterial cells also have 2, 3 and 5.', { a: 'start', s: 14, i: 1 });
  });
  draw('heart', 440, 340, 'The heart. Blood low in oxygen enters the right atrium from the vena cava, passes to the right ventricle and leaves in the pulmonary artery to the lungs. Blood rich in oxygen enters the left atrium from the pulmonary vein, passes to the left ventricle and leaves in the aorta to the body. The left ventricle has the thickest wall.', function (d) {
    d.rect(118, 92, 204, 206, { fill: PGREY, r: 46, w: 3 });
    d.rect(134, 108, 70, 62, { fill: PB, stroke: BLUE, r: 12 }); d.rect(134, 192, 84, 92, { fill: PB, stroke: BLUE, r: 14 }); d.rect(238, 108, 68, 62, { fill: PR, stroke: RED, r: 12 }); d.rect(238, 192, 56, 82, { fill: PR, stroke: RED, r: 14 });
    d.text(169, 136, 'right\natrium', { s: 14 }); d.text(176, 232, 'right\nventricle', { s: 14 }); d.text(272, 136, 'left\natrium', { s: 14 }); d.text(266, 228, 'left\nventricle', { s: 13 });
    d.arrow(174, 168, 174, 196, { stroke: BLUE, w: 3 }); d.arrow(266, 168, 266, 196, { stroke: RED, w: 3 });
    d.arrow(40, 138, 134, 138, { stroke: BLUE, w: 5, head: 13 }); d.text(8, 112, 'vena cava', { a: 'start', b: 1, s: 14 }); d.text(8, 162, 'from the body', { a: 'start', s: 13 });
    d.path('M207 206 C216 160 216 112 198 62', { stroke: BLUE, w: 5 }); d.tip(194, 50, -99, BLUE, 14); d.text(188, 22, 'pulmonary artery', { b: 1, s: 14, a: 'end' }); d.text(188, 40, 'to the lungs', { s: 13, a: 'end' });
    d.arrow(400, 138, 306, 138, { stroke: RED, w: 5, head: 13 }); d.text(432, 112, 'pulmonary vein', { a: 'end', b: 1, s: 14 }); d.text(432, 162, 'from the lungs', { a: 'end', s: 13 });
    d.path('M247 206 C226 160 226 112 244 62', { stroke: RED, w: 5 }); d.tip(249, 50, -78, RED, 14); d.text(262, 22, 'aorta', { b: 1, s: 14, a: 'start' }); d.text(262, 40, 'to the body', { s: 13, a: 'start' });
    d.line(308, 246, 332, 262, { stroke: GREY, w: 1.5 }); d.text(334, 262, 'thick wall, to', { a: 'start', s: 13 }); d.text(334, 278, 'pump furthest', { a: 'start', s: 13 });
    d.text(20, 328, 'Blue: low in oxygen', { a: 'start', s: 14, c: BLUE }); d.text(424, 328, 'Red: rich in oxygen', { a: 'end', s: 14, c: RED });
  });
  draw('leaf', 440, 290, 'A slice through a leaf from top to bottom: waxy cuticle, upper epidermis, palisade mesophyll packed with chloroplasts, spongy mesophyll with air spaces and a vein, then the lower epidermis with stomata between guard cells.', function (d) {
    var i, x;
    d.rect(14, 20, 260, 8, { fill: PY, stroke: AMBER }); for (i = 0; i < 5; i++) d.rect(14 + i * 52, 28, 52, 24, { fill: '#fff' });
    for (i = 0; i < 10; i++) { x = 14 + i * 26; d.rect(x, 52, 26, 72, { fill: PG, stroke: GREEN, r: 6 }); [64, 80, 96, 112].forEach(function (y, n) { d.circle(x + (n % 2 ? 17 : 9), y, 4, { fill: '#4d9a5d', stroke: GREEN, w: 1 }); }); }
    [[36, 146], [84, 150], [44, 186], [96, 190], [220, 146], [256, 164], [214, 192], [252, 204]].forEach(function (p) { d.oval(p[0], p[1], 20, 14, { fill: PG, stroke: GREEN }); d.circle(p[0] - 7, p[1], 3.5, { fill: '#4d9a5d', stroke: GREEN, w: 1 }); d.circle(p[0] + 7, p[1] + 2, 3.5, { fill: '#4d9a5d', stroke: GREEN, w: 1 }); });
    d.circle(152, 170, 31, { fill: '#fff' }); d.path('M124 168 L180 168', {}); d.text(152, 160, 'xylem', { s: 12 }); d.text(152, 186, 'phloem', { s: 12 });
    [[14, 70], [84, 22], [146, 128]].forEach(function (p) { d.rect(p[0], 222, p[1] === 22 ? 0 : p[1] - 14, 22, { fill: '#fff', stroke: p[1] === 22 ? NONE : INK }); });
    d.oval(80, 233, 9, 12, { fill: PG, stroke: GREEN }); d.oval(132, 233, 9, 12, { fill: PG, stroke: GREEN }); d.rect(92, 224, 28, 18, { fill: '#fff', stroke: NONE });
    d.arrow(106, 268, 106, 222, { stroke: BLUE }); d.text(114, 272, 'carbon dioxide in', { a: 'start', s: 13, c: BLUE });
    [[24, 'waxy cuticle'], [44, 'upper epidermis'], [90, 'palisade mesophyll'], [160, 'spongy mesophyll'], [178, 'and air spaces'], [226, 'lower epidermis'], [244, 'with stomata']].forEach(function (p) { d.text(300, p[0] + 5, p[1], { a: 'start', s: 14 }); });
    [24, 40, 88, 160, 228].forEach(function (y) { d.line(276, y, 295, y, { w: 1.3, stroke: GREY }); });
  });
  draw('limiting', 440, 270, 'Rate of photosynthesis against light intensity. The line rises at first, when light is the limiting factor, then levels off, when something else such as carbon dioxide is limiting. With more carbon dioxide it levels off higher.', function (d) {
    d.axes(50, 220, 370, 200, 'light intensity', 'rate of photosynthesis');
    d.curve(function (x) { return [50 + x, 220 - 100 * (1 - Math.exp(-x / 42))]; }, 0, 350, 5, { stroke: BLUE, w: 3 }); d.curve(function (x) { return [50 + x, 220 - 165 * (1 - Math.exp(-x / 69))]; }, 0, 350, 5, { stroke: GREEN, w: 3, dash: '9 5' });
    d.text(400, 110, 'normal carbon dioxide', { a: 'end', s: 14, c: BLUE }); d.text(400, 46, 'more carbon dioxide', { a: 'end', s: 14, c: GREEN });
    d.line(84, 212, 84, 166, { stroke: GREY, w: 1.3 }); d.text(92, 208, 'A: light is limiting', { a: 'start', s: 14 }); d.arrow(300, 158, 300, 126, { stroke: GREY, w: 1.5 }); d.text(300, 176, 'B: something else is limiting', { s: 14 });
  });
  draw('carbon-cycle', 440, 330, 'The carbon cycle. Plants take carbon dioxide from the air by photosynthesis. Plants, animals and decomposers return it by respiration. Animals gain carbon by feeding. Dead material goes to decomposers or, over millions of years, fossil fuels. Burning fossil fuels returns carbon dioxide to the air.', function (d) {
    function box(x, y, w, t, f) { d.rect(x, y, w, 40, { fill: f, r: 8 }); d.text(x + w / 2, y + 25, t, { b: 1, s: 14 }); }
    box(110, 12, 220, 'carbon dioxide in the air', PB); box(12, 172, 86, 'plants', PG); box(168, 172, 96, 'animals', PR); box(100, 276, 122, 'decomposers', PA); box(328, 230, 104, 'fossil fuels', PGREY);
    d.arrow(120, 54, 40, 170, { stroke: GREEN, w: 3 }); d.text(8, 102, 'photo-\nsynthesis', { a: 'start', s: 14, c: GREEN });
    d.arrow(76, 170, 156, 56, { stroke: RED }); d.text(128, 126, 'respiration', { a: 'start', s: 14, c: RED }); d.arrow(214, 170, 214, 56, { stroke: RED });
    d.arrow(100, 192, 166, 192); d.text(133, 184, 'feeding', { s: 13 }); d.arrow(56, 214, 118, 274); d.arrow(214, 214, 176, 274); d.text(6, 266, 'death and waste', { a: 'start', s: 13 });
    d.path('M224 300 C300 304 296 150 262 56', { stroke: RED }); d.tip(260, 52, -110, RED); d.text(292, 206, 'respiration', { a: 'start', s: 14, c: RED });
    d.arrow(388, 228, 316, 56, { stroke: AMBER, w: 3 }); d.text(434, 90, 'combustion', { a: 'end', s: 14, c: AMBER }); d.path('M222 312 C300 330 360 316 378 274', { dash: '6 5' }); d.tip(380, 270, -70); d.text(434, 322, 'millions of years', { a: 'end', s: 13 });
  });
  draw('punnett', 440, 270, 'A Punnett square for two carriers, big F small f and big F small f. The four boxes are FF, Ff, Ff and ff. One in four, ff, has the condition. Two in four are carriers.', function (d) {
    d.text(200, 22, 'parent 1', { b: 1 }); d.text(155, 52, 'F', { b: 1, s: 20 }); d.text(245, 52, 'f', { b: 1, s: 20 }); d.text(36, 148, 'parent 2', { b: 1 }); d.text(92, 114, 'F', { b: 1, s: 20 }); d.text(92, 194, 'f', { b: 1, s: 20 });
    [[110, 66, 'FF', '#fff', 'unaffected'], [200, 66, 'Ff', PY, 'carrier'], [110, 146, 'Ff', PY, 'carrier'], [200, 146, 'ff', PR, 'affected']].forEach(function (p) { d.rect(p[0], p[1], 90, 80, { fill: p[3] }); d.text(p[0] + 45, p[1] + 38, p[2], { b: 1, s: 22 }); d.text(p[0] + 45, p[1] + 62, p[4], { s: 14 }); });
    d.text(306, 100, '1 in 4: FF', { a: 'start' }); d.text(306, 126, '2 in 4: Ff', { a: 'start' }); d.text(306, 152, '1 in 4: ff', { a: 'start', b: 1 }); d.text(306, 178, 'Chance of being', { a: 'start', s: 14 }); d.text(306, 196, 'affected: 25%', { a: 'start', s: 14 });
    d.text(200, 256, 'Each child is a new, separate chance.', { s: 14, i: 1 });
  });
  draw('reflex-arc', 440, 210, 'A reflex arc: stimulus, receptor, sensory neurone, relay neurone in the spinal cord, motor neurone, effector, response. Neurones meet at synapses.', function (d) {
    function box(x, y, w, t, f) { d.rect(x, y, w, 46, { fill: f, r: 8 }); d.text(x + w / 2, t.indexOf('\n') > 0 ? y + 19 : y + 28, t, { s: 14, b: 1 }); }
    box(8, 22, 96, 'stimulus', PY); box(130, 22, 96, 'receptor', PB); box(252, 22, 100, 'sensory\nneurone', PG); box(330, 88, 102, 'relay\nneurone', PP); box(252, 154, 100, 'motor\nneurone', PG); box(130, 154, 96, 'effector', PR); box(8, 154, 96, 'response', PY);
    d.arrow(104, 45, 129, 45); d.arrow(226, 45, 251, 45); d.arrow(353, 50, 380, 87); d.arrow(380, 135, 353, 172); d.arrow(251, 177, 227, 177); d.arrow(129, 177, 105, 177);
    d.text(320, 108, 'spinal cord', { a: 'end', s: 14 }); d.text(320, 126, 'or brain', { a: 'end', s: 14 }); d.text(12, 118, 'The message does not wait\nfor a decision.', { a: 'start', s: 14, i: 1 });
  });

  /* ---------- Chemistry ---------- */
  function ring(d, x, y, r, n, mark, start, c) { for (var i = 0; i < n; i++) { var a = (start || 0) + i * 2 * Math.PI / n, px = x + r * Math.cos(a), py = y + r * Math.sin(a); if (mark === 'x') { d.line(px - 4, py - 4, px + 4, py + 4, { stroke: c || RED, w: 2.4 }); d.line(px - 4, py + 4, px + 4, py - 4, { stroke: c || RED, w: 2.4 }); } else d.circle(px, py, 4, { fill: c || BLUE, stroke: c || BLUE }); } }
  draw('atom', 440, 250, 'A sodium atom. The nucleus holds 11 protons and 12 neutrons. Electrons are in shells of 2, 8 and 1.', function (d) {
    d.circle(140, 125, 22, { fill: PR, stroke: RED }); d.text(140, 122, '11 p', { s: 13, b: 1 }); d.text(140, 137, '12 n', { s: 13, b: 1 });
    [46, 76, 106].forEach(function (r) { d.circle(140, 125, r, { w: 1.4, stroke: GREY }); }); ring(d, 140, 125, 46, 2, 'x', 0.5); ring(d, 140, 125, 76, 8, 'x', 0.2); ring(d, 140, 125, 106, 1, 'x', -0.6);
    d.line(164, 125, 262, 60, { w: 1.2, stroke: GREY }); d.text(268, 54, 'nucleus: protons (+1)', { a: 'start', s: 14 }); d.text(268, 72, 'and neutrons (0)', { a: 'start', s: 14 }); d.line(231, 67, 262, 112, { w: 1.2, stroke: GREY }); d.text(268, 116, 'electrons (\u22121) in shells', { a: 'start', s: 14 }); d.text(268, 150, 'sodium: 2, 8, 1', { a: 'start', b: 1 }); d.text(268, 176, 'One outer electron,', { a: 'start', s: 14 }); d.text(268, 194, 'so it is in Group 1', { a: 'start', s: 14 });
  });
  draw('ionic', 440, 312, 'Sodium has one outer electron and chlorine has seven. The electron moves from sodium to chlorine. This makes a sodium ion with a charge of plus one and a chloride ion with a charge of minus one, each with a full outer shell.', function (d) {
    d.circle(110, 74, 44, { w: 1.6 }); d.text(110, 80, 'Na', { b: 1, s: 18 }); ring(d, 110, 74, 44, 1, 'x', 0);
    d.circle(310, 74, 50, { w: 1.6 }); d.text(310, 80, 'Cl', { b: 1, s: 18 }); for (var i = 0; i < 8; i++) if (i !== 4) { var a = i * Math.PI / 4; d.circle(310 + 50 * Math.cos(a), 74 + 50 * Math.sin(a), 4, { fill: BLUE, stroke: BLUE }); }
    d.path('M160 66 C190 40 222 40 250 64', { stroke: RED }); d.tip(254, 68, 45, RED); d.text(206, 34, '1 electron', { s: 14, c: RED });
    d.arrow(212, 136, 212, 168, { w: 3, head: 12 });
    function ion(x, name, n, charge, extra) { d.path('M' + (x - 66) + ' 176 h-10 v106 h10', {}); d.path('M' + (x + 66) + ' 176 h10 v106 h-10', {}); d.circle(x, 229, 44, { w: 1.6 }); d.text(x, 235, name, { b: 1, s: 18 }); for (var k = 0; k < 8; k++) { var b = k * Math.PI / 4; if (extra && k === 4) ring(d, x + 44 * Math.cos(b), 229 + 44 * Math.sin(b), 0, 1, 'x', 0); else if (extra) d.circle(x + 44 * Math.cos(b), 229 + 44 * Math.sin(b), 4, { fill: BLUE, stroke: BLUE }); else ring(d, x + 44 * Math.cos(b), 229 + 44 * Math.sin(b), 0, 1, 'x', 0); } d.text(x + 90, 186, charge, { b: 1, s: 18 }); }
    ion(110, 'Na', 8, '+'); ion(310, 'Cl', 8, '\u2212', true); d.text(212, 304, 'Only the outer shells are shown.', { s: 14, i: 1 });
  });
  draw('covalent', 440, 230, 'A water molecule. Oxygen shares one pair of electrons with each of two hydrogen atoms and keeps two pairs of its own, so every atom has a full outer shell.', function (d) {
    d.circle(220, 112, 62, { w: 2, fill: PR, stroke: RED }); d.circle(132, 112, 42, { w: 2, stroke: BLUE }); d.circle(308, 112, 42, { w: 2, stroke: BLUE });
    d.text(220, 119, 'O', { b: 1, s: 22 }); d.text(118, 119, 'H', { b: 1, s: 20 }); d.text(322, 119, 'H', { b: 1, s: 20 });
    [[166, 104], [274, 104], [212, 61], [228, 61], [212, 163], [228, 163]].forEach(function (p) { ring(d, p[0], p[1], 0, 1, 'x', 0); }); [[166, 122], [274, 122]].forEach(function (p) { d.circle(p[0], p[1], 4, { fill: BLUE, stroke: BLUE }); });
    d.line(166, 132, 150, 186, { w: 1.2, stroke: GREY }); d.text(146, 204, 'shared pair: one covalent bond', { s: 14 }); d.line(228, 54, 280, 30, { w: 1.2, stroke: GREY }); d.text(284, 32, 'pair not shared', { a: 'start', s: 14 });
    d.text(12, 24, '\u00d7 from oxygen', { a: 'start', s: 14, c: RED }); d.text(12, 44, '\u2022 from hydrogen', { a: 'start', s: 14, c: BLUE });
  });
  draw('carbon', 440, 272, 'Diamond: every carbon atom has four strong bonds in a rigid network. Graphite: every carbon atom has three strong bonds, forming flat layers of hexagons with weak forces between the layers and free electrons.', function (d) {
    d.text(100, 22, 'Diamond', { b: 1, s: 16 }); d.text(322, 22, 'Graphite', { b: 1, s: 16 });
    var top = [[100, 48], [50, 92], [150, 92], [100, 104], [24, 152], [76, 152], [126, 152], [176, 152], [50, 196], [150, 196], [100, 184]], bonds = [[0, 3], [1, 3], [2, 3], [3, 10], [1, 4], [1, 5], [2, 6], [2, 7], [10, 5], [10, 6], [4, 8], [5, 8], [6, 9], [7, 9]];
    bonds.forEach(function (b) { d.line(top[b[0]][0], top[b[0]][1], top[b[1]][0], top[b[1]][1], { w: 2.4 }); }); top.forEach(function (p) { d.circle(p[0], p[1], 8, { fill: GREY }); });
    d.text(100, 228, '4 bonds each: very hard,', { s: 14 }); d.text(100, 246, 'does not conduct', { s: 14 });
    [50, 114, 178].forEach(function (y) { var i, x; for (i = 0; i < 4; i++) { x = 244 + i * 40; d.path('M' + x + ' ' + (y + 8) + ' l12 -14 h16 l12 14 l-12 14 h-16 z', { w: 2.2 }); } for (i = 0; i < 4; i++) { x = 244 + i * 40; [[x, y + 8], [x + 12, y - 6], [x + 28, y - 6], [x + 40, y + 8], [x + 28, y + 22], [x + 12, y + 22]].forEach(function (p) { d.circle(p[0], p[1], 4.5, { fill: GREY, w: 1.4 }); }); } });
    [90, 154].forEach(function (y) { d.line(258, y - 8, 258, y + 12, { dash: '3 4', w: 1.5 }); d.line(390, y - 8, 390, y + 12, { dash: '3 4', w: 1.5 }); d.text(324, y + 6, 'weak forces', { s: 13, c: AMBER }); });
    d.text(324, 228, '3 bonds each: soft, layers', { s: 14 }); d.text(324, 246, 'slide, free electrons conduct', { s: 14 });
  });
  draw('electrolysis', 440, 290, 'Electrolysis. Two electrodes dip into a molten or dissolved ionic compound. Positive ions move to the negative electrode, the cathode, and gain electrons. Negative ions move to the positive electrode, the anode, and lose electrons.', function (d) {
    d.path('M104 116 V258 Q104 270 116 270 H324 Q336 270 336 258 V116', { w: 3 }); d.path('M106 150 H334 V257 Q334 268 323 268 H117 Q106 268 106 257 Z', { fill: PB, stroke: NONE });
    d.rect(146, 92, 16, 146, { fill: GREY }); d.rect(278, 92, 16, 146, { fill: GREY }); d.path('M154 92 V38 H204 M286 92 V38 H236', {}); d.line(204, 22, 204, 54, { w: 2.5 }); d.line(216, 28, 216, 48, { w: 5 }); d.line(224, 22, 224, 54, { w: 2.5 }); d.line(236, 28, 236, 48, { w: 5 });
    d.text(192, 24, '+', { b: 1, s: 20, c: RED }); d.text(250, 24, '\u2212', { b: 1, s: 20, c: BLUE });
    d.text(136, 100, 'anode (+)', { a: 'end', b: 1 }); d.text(304, 100, 'cathode (\u2212)', { a: 'start', b: 1 });
    d.circle(204, 192, 13, { fill: '#fff', stroke: BLUE }); d.text(204, 198, '\u2212', { b: 1, s: 18, c: BLUE }); d.arrow(190, 192, 166, 192, { stroke: BLUE }); d.circle(238, 220, 13, { fill: '#fff', stroke: RED }); d.text(238, 226, '+', { b: 1, s: 18, c: RED }); d.arrow(252, 220, 276, 220, { stroke: RED });
    d.text(97, 180, 'negative ions\nlose electrons\n(oxidation)', { a: 'end', s: 13, c: BLUE }); d.text(344, 180, 'positive ions\ngain electrons\n(reduction)', { a: 'start', s: 13, c: RED });
  });
  draw('reaction-profile', 440, 270, 'Two reaction profiles. Exothermic: products have less energy than reactants, so energy is given out. Endothermic: products have more energy than reactants, so energy is taken in. In both, the activation energy is the height from the reactants to the top of the curve.', function (d) {
    function one(x, title, up) {
      var a = up ? 176 : 122, b = up ? 122 : 176, top = 52;
      d.text(x + 112, 18, title, { b: 1 }); d.axes(x + 24, 226, 178, 190, 'progress of reaction', x < 50 ? 'energy' : '');
      d.line(x + 30, a, x + 66, a, { stroke: BLUE, w: 3 }); d.path('M' + (x + 66) + ' ' + a + ' C ' + (x + 88) + ' ' + a + ' ' + (x + 86) + ' ' + top + ' ' + (x + 106) + ' ' + top + ' C ' + (x + 128) + ' ' + top + ' ' + (x + 126) + ' ' + b + ' ' + (x + 148) + ' ' + b, { stroke: BLUE, w: 3 }); d.line(x + 148, b, x + 194, b, { stroke: BLUE, w: 3 });
      d.text(x + 28, a + 18, 'reactants', { a: 'start', s: 13 }); d.text(x + 198, b + (up ? -8 : 18), 'products', { a: 'end', s: 13 });
      d.line(x + 66, a, x + 178, a, { dash: '4 4', w: 1.2, stroke: GREY }); d.arrow(x + 106, a - 1, x + 106, top + 2, { stroke: RED, w: 1.8, both: true, head: 8 }); d.text(x + 112, top - 8, 'activation energy', { s: 13, b: 1, c: RED }); d.arrow(x + 172, a, x + 172, b, { stroke: GREEN, w: 2.4, head: 9 }); d.text(x + 178, (a + b) / 2 + 5, up ? 'in' : 'out', { a: 'start', s: 14, b: 1, c: GREEN });
    }
    one(4, 'Exothermic', false); one(222, 'Endothermic', true);
  });
  draw('rate-graph', 440, 260, 'Volume of gas against time. The faster reaction has a steeper line and levels off sooner. The slower reaction levels off later at the same volume, because the same amounts reacted.', function (d) {
    d.axes(50, 212, 370, 192, 'time', 'volume of gas');
    d.curve(function (x) { return [50 + x, 212 - 140 * (1 - Math.exp(-x / 34))]; }, 0, 345, 5, { stroke: RED, w: 3 }); d.curve(function (x) { return [50 + x, 212 - 140 * (1 - Math.exp(-x / 92))]; }, 0, 345, 5, { stroke: BLUE, w: 3, dash: '9 5' });
    d.text(96, 62, 'faster: steeper', { a: 'start', s: 14, c: RED }); d.text(152, 164, 'slower: takes longer', { a: 'start', s: 14, c: BLUE }); d.text(410, 60, 'flat: reaction has finished', { a: 'end', s: 14 });
  });
  draw('fractionating', 440, 330, 'A fractionating column, hot at the bottom and cooler at the top. From the top down the fractions are LPG, petrol, kerosene, diesel oil, heavy fuel oil and bitumen. Small molecules leave at the top and large ones at the bottom.', function (d) {
    d.path('M150 40 Q150 18 185 18 Q220 18 220 40 V300 H150 Z', { fill: PGREY, w: 3 });
    [['LPG', 'heating and cooking', PB], ['petrol', 'cars', PB], ['kerosene', 'aircraft', PG], ['diesel oil', 'lorries and cars', PG], ['heavy fuel oil', 'ships', PA], ['bitumen', 'road surfaces', PR]].forEach(function (f, i) { var y = 42 + i * 48; if (i && i < 6) d.line(150, y - 22, i % 2 ? 200 : 220, y - 22, { w: 1.4 }); d.arrow(220, y, 252, y, {}); d.rect(254, y - 19, 178, 40, { fill: f[2], r: 6 }); d.text(262, y - 3, f[0], { a: 'start', b: 1, s: 14 }); d.text(262, y + 13, f[1], { a: 'start', s: 12.5 }); });
    d.arrow(84, 268, 148, 268, { w: 4, head: 12 }); d.text(10, 256, 'hot crude\noil vapour', { a: 'start', s: 14 }); d.text(140, 44, 'cooler', { a: 'end', b: 1, c: BLUE }); d.text(140, 312, 'about 350 \u00b0C', { a: 'end', b: 1, c: RED, s: 14 });
    d.arrow(128, 228, 128, 60, { stroke: GREY }); d.text(118, 128, 'smaller\nmolecules,\nlower\nboiling\npoints', { a: 'end', s: 14 });
  });
  draw('chromatogram', 440, 280, 'A paper chromatogram. The start line is drawn in pencil. A spot has moved 6 cm and the solvent front 8 cm, so the Rf value is 6 divided by 8, which is 0.75.', function (d) {
    d.rect(110, 16, 150, 240, { fill: '#fff' }); d.line(110, 226, 260, 226, { dash: '5 3' }); d.line(110, 46, 260, 46, { stroke: BLUE, w: 2.5 });
    d.oval(150, 91, 9, 11, { fill: '#f59e0b', stroke: AMBER }); d.oval(150, 160, 9, 11, { fill: '#93c5fd', stroke: BLUE }); d.circle(150, 226, 4, { fill: INK }); d.oval(215, 91, 9, 11, { fill: '#f59e0b', stroke: AMBER }); d.circle(215, 226, 4, { fill: INK });
    d.text(150, 246, 'mixture', { s: 13 }); d.text(215, 246, 'pure', { s: 13 }); d.text(102, 50, 'solvent front', { a: 'end', s: 14, c: BLUE }); d.text(102, 230, 'pencil line', { a: 'end', s: 14 });
    d.arrow(282, 226, 282, 91, { both: true, stroke: AMBER }); d.text(292, 164, '6 cm', { a: 'start', b: 1, c: AMBER }); d.line(226, 91, 282, 91, { w: 1, dash: '3 3', stroke: GREY }); d.arrow(346, 226, 346, 46, { both: true, stroke: BLUE }); d.text(356, 140, '8 cm', { a: 'start', b: 1, c: BLUE }); d.line(260, 46, 346, 46, { w: 1, dash: '3 3', stroke: GREY }); d.line(260, 226, 346, 226, { w: 1, dash: '3 3', stroke: GREY });
    d.text(284, 268, 'Rf = 6 \u00f7 8 = 0.75', { a: 'start', b: 1, s: 16 });
  });
  draw('alkanes', 440, 190, 'Displayed formulae of methane, CH4, ethane, C2H6, and propane, C3H8. Each line is one covalent bond.', function (d) {
    function mol(x, n, name, f) { var y = 78, i; for (i = 0; i < n; i++) { var cx = x + i * 38; d.line(cx, y - 32, cx, y + 32); d.text(cx, y - 36, 'H', { b: 1, s: 16 }); d.text(cx, y + 48, 'H', { b: 1, s: 16 }); d.line(cx - 26, y, cx + 26, y); } for (i = 0; i < n; i++) { d.rect(x + i * 38 - 9, y - 11, 18, 22, { fill: '#fff', stroke: NONE }); d.text(x + i * 38, y + 6, 'C', { b: 1, s: 17 }); } d.text(x - 34, y + 6, 'H', { b: 1, s: 16 }); d.text(x + (n - 1) * 38 + 34, y + 6, 'H', { b: 1, s: 16 }); d.text(x + (n - 1) * 19, 156, name, { b: 1 }); d.text(x + (n - 1) * 19, 176, f); }
    mol(56, 1, 'methane', 'CH\u2084'); mol(160, 2, 'ethane', 'C\u2082H\u2086'); mol(302, 3, 'propane', 'C\u2083H\u2088');
  });

  /* ---------- Maths ---------- */
  draw('trig-graphs', 440, 250, 'Graphs of sine and cosine from 0 to 360 degrees. Sine starts at 0, peaks at 1 at 90 degrees, crosses at 180 and is minus 1 at 270. Cosine starts at 1, crosses at 90 and 270 and is minus 1 at 180.', function (d) {
    var x0 = 48, y0 = 118, sx = 1, sy = 80; [1, -1].forEach(function (v) { d.line(x0, y0 - v * sy, x0 + 370, y0 - v * sy, { w: 1, stroke: '#cbd5e1' }); d.text(x0 - 8, y0 - v * sy + 5, v < 0 ? '\u22121' : '1', { a: 'end', s: 14 }); }); [90, 180, 270, 360].forEach(function (v) { d.line(x0 + v, y0 - sy, x0 + v, y0 + sy, { w: 1, stroke: '#cbd5e1' }); d.text(x0 + v, y0 + sy + 20, v + '\u00b0', { s: 14 }); });
    d.arrow(x0, y0, x0 + 385, y0); d.arrow(x0, y0 + sy + 6, x0, 14); d.text(x0 - 8, y0 + 5, '0', { a: 'end', s: 14 });
    d.curve(function (t) { return [x0 + t * sx, y0 - sy * Math.sin(t * Math.PI / 180)]; }, 0, 360, 5, { stroke: BLUE, w: 3 }); d.curve(function (t) { return [x0 + t * sx, y0 - sy * Math.cos(t * Math.PI / 180)]; }, 0, 360, 5, { stroke: RED, w: 3, dash: '9 5' });
    d.text(x0 + 128, 30, 'y = sin x', { b: 1, c: BLUE, a: 'start' }); d.text(x0 + 300, 30, 'y = cos x', { b: 1, c: RED, a: 'start' }); d.text(230, 242, 'Both repeat every 360\u00b0.', { s: 14 });
  });
  draw('right-triangle', 440, 240, 'A right-angled triangle with the angle x at the bottom left. The hypotenuse is opposite the right angle, the opposite side faces the angle x, and the adjacent side is next to it.', function (d) {
    d.poly('60,190 300,190 300,50', { fill: PB, w: 3 }); d.rect(282, 172, 18, 18, {}); d.path('M104 190 A44 44 0 0 0 98 168', { stroke: RED, w: 2.5 }); d.text(122, 180, 'x', { b: 1, s: 18, c: RED, i: 1 });
    d.text(150, 106, 'hypotenuse', { b: 1, s: 16 }); d.text(180, 214, 'adjacent (next to x)', { b: 1, s: 16 }); d.text(312, 118, 'opposite', { b: 1, s: 16, a: 'start' }); d.text(312, 138, '(facing x)', { a: 'start' }); d.text(20, 28, 'sin x = O \u00f7 H', { a: 'start' }); d.text(154, 28, 'cos x = A \u00f7 H', { a: 'start' }); d.text(292, 28, 'tan x = O \u00f7 A', { a: 'start' });
  });
  draw('exact-triangles', 440, 240, 'Two triangles. The first has angles 45, 45 and 90 degrees with sides 1, 1 and root 2. The second has angles 30, 60 and 90 degrees with sides 1, root 3 and 2.', function (d) {
    d.poly('30,190 160,190 30,60', { fill: PB, w: 3 }); d.rect(30, 174, 16, 16, {}); d.text(18, 130, '1', { b: 1, s: 17 }); d.text(95, 212, '1', { b: 1, s: 17 }); d.text(112, 116, '\u221a2', { b: 1, s: 18 }); d.text(126, 184, '45\u00b0', { s: 14 }); d.text(47, 98, '45\u00b0', { s: 14 });
    d.poly('250,190 340,190 250,34', { fill: PG, w: 3 }); d.rect(250, 174, 16, 16, {}); d.text(234, 118, '\u221a3', { b: 1, s: 18 }); d.text(296, 212, '1', { b: 1, s: 17 }); d.text(312, 106, '2', { b: 1, s: 18 }); d.text(312, 184, '60\u00b0', { s: 14 }); d.text(267, 90, '30\u00b0', { s: 14 });
    d.text(372, 70, 'sin 30\u00b0 = \u00bd\ncos 60\u00b0 = \u00bd\ntan 45\u00b0 = 1\ntan 60\u00b0 = \u221a3', { s: 14 }); d.text(95, 236, 'half a square', { s: 14, i: 1 }); d.text(300, 236, 'half an equilateral triangle', { s: 14, i: 1 });
  });
  draw('circle-parts', 440, 230, 'Two circles. The first shows a radius from the centre to the edge, a diameter right across, a chord joining two points and a tangent touching the circle once. The second shows a sector like a slice of pizza, a segment cut off by a chord, and an arc, which is part of the edge.', function (d) {
    d.circle(110, 110, 78, { w: 2.5 }); d.circle(110, 110, 3, { fill: INK }); d.line(32, 110, 188, 110, { stroke: BLUE, w: 2.5 }); d.text(70, 126, 'diameter', { s: 14, c: BLUE }); d.line(110, 110, 150, 43, { stroke: RED, w: 2.5 }); d.text(122, 78, 'radius', { a: 'end', s: 14, c: RED }); d.line(50, 160, 170, 160, { stroke: GREEN, w: 2.5 }); d.text(110, 154, 'chord', { s: 14, c: GREEN }); d.line(20, 188, 200, 188, { stroke: PURPLE, w: 2.5 }); d.text(110, 208, 'tangent', { s: 14, c: PURPLE });
    d.path('M325 110 L403 110 A78 78 0 0 0 364 42.5 Z', { fill: PA, stroke: AMBER }); d.path('M262 156 A78 78 0 0 0 388 156 Z', { fill: PG, stroke: GREEN }); d.circle(325, 110, 78, { w: 2.5 }); d.circle(325, 110, 3, { fill: INK }); d.text(366, 88, 'sector', { s: 14 }); d.text(325, 176, 'segment', { s: 14 }); d.path('M250.4 87 A78 78 0 0 1 300 36', { stroke: RED, w: 6 }); d.text(262, 40, 'arc', { b: 1, c: RED, a: 'end' });
  });
  draw('circle-theorems', 440, 420, 'Four circle theorems. The angle at the centre is twice the angle at the edge. The angle in a semicircle is 90 degrees. Angles in the same segment are equal. Opposite angles of a cyclic quadrilateral add to 180 degrees.', function (d) {
    function pt(cx, cy, r, a) { a = a * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
    function join(list, o) { d.path('M' + list.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L'), o); }
    var r = 74, a, b, c, e;
    d.circle(110, 90, r, { w: 2.2 }); a = pt(110, 90, r, 215); b = pt(110, 90, r, 325); c = pt(110, 90, r, 90); join([a, c, b], { stroke: BLUE, w: 2.5 }); join([a, [110, 90], b], { stroke: RED, w: 2.5 }); d.circle(110, 90, 3, { fill: INK }); d.text(110, 46, 'x', { b: 1, c: BLUE, i: 1, s: 17 }); d.text(110, 118, '2x', { b: 1, c: RED, i: 1, s: 17 }); d.text(110, 188, 'centre = 2 \u00d7 edge', { s: 14, b: 1 });
    d.circle(330, 90, r, { w: 2.2 }); a = pt(330, 90, r, 180); b = pt(330, 90, r, 0); c = pt(330, 90, r, 62); join([a, b, c, a], { stroke: BLUE, w: 2.5 }); d.circle(330, 90, 3, { fill: INK }); d.path('M353.6 31.4 L360.3 42.5 L371.4 35.8', { stroke: RED, w: 2 }); d.text(352, 66, '90\u00b0', { b: 1, c: RED }); d.text(330, 188, 'angle in a semicircle = 90\u00b0', { s: 14, b: 1 });
    d.circle(110, 296, r, { w: 2.2 }); a = pt(110, 296, r, 212); b = pt(110, 296, r, 328); c = pt(110, 296, r, 118); e = pt(110, 296, r, 58); join([a, c, b], { stroke: BLUE, w: 2.5 }); join([a, e, b], { stroke: GREEN, w: 2.5 }); d.text(82, 256, 'x', { b: 1, i: 1, s: 17, c: BLUE }); d.text(143, 258, 'x', { b: 1, i: 1, s: 17, c: GREEN }); d.text(110, 394, 'same segment: equal', { s: 14, b: 1 });
    d.circle(330, 296, r, { w: 2.2 }); a = pt(330, 296, r, 125); b = pt(330, 296, r, 35); c = pt(330, 296, r, 318); e = pt(330, 296, r, 205); join([a, b, c, e, a], { stroke: BLUE, w: 2.5 }); d.text(300, 262, 'a', { b: 1, i: 1, s: 17, c: RED }); d.text(368, 334, 'c', { b: 1, i: 1, s: 17, c: RED }); d.text(374, 272, 'b', { b: 1, i: 1, s: 17, c: GREEN }); d.text(285, 322, 'd', { b: 1, i: 1, s: 17, c: GREEN }); d.text(330, 394, 'a + c = 180\u00b0,  b + d = 180\u00b0', { s: 14, b: 1 });
    d.text(220, 416, 'Give the reason in words every time.', { s: 14, i: 1 });
  });
  draw('parallel-angles', 440, 200, 'Two parallel lines crossed by a third line. Corresponding angles are equal, alternate angles are equal and co-interior angles add to 180 degrees.', function (d) {
    d.line(20, 60, 250, 60, { w: 2.5 }); d.line(20, 140, 250, 140, { w: 2.5 }); d.line(80, 190, 190, 14, { w: 2.5 }); d.tip(228, 60, 0, INK); d.tip(228, 140, 0, INK);
    d.text(188, 52, 'a', { b: 1, i: 1, s: 18, c: RED }); d.text(138, 132, 'b', { b: 1, i: 1, s: 18, c: RED }); d.text(140, 80, 'c', { b: 1, i: 1, s: 18, c: BLUE }); d.text(182, 80, 'd', { b: 1, i: 1, s: 18, c: GREEN });
    d.text(270, 48, 'a = b  corresponding', { a: 'start', c: RED }); d.text(270, 84, 'c = b  alternate', { a: 'start', c: BLUE }); d.text(270, 120, 'd + b = 180\u00b0', { a: 'start', c: GREEN }); d.text(270, 140, 'co-interior', { a: 'start', c: GREEN });
  });
  draw('parabola', 440, 260, 'The graph of y equals x squared minus 2x minus 3. It crosses the x-axis at the roots, minus 1 and 3, crosses the y-axis at minus 3 and has its turning point at 1, minus 4.', function (d) {
    var X = function (x) { return 200 + x * 42; }, Y = function (y) { return 90 - y * 26; };
    [-3, -2, -1, 1, 2, 3, 4].forEach(function (v) { d.line(X(v), 86, X(v), 94, { w: 1.4 }); d.text(X(v) + (v === -1 ? -10 : v === 3 ? 12 : 0), 110, v < 0 ? '\u2212' + (-v) : v, { s: 13 }); });
    d.arrow(50, 90, 412, 90); d.arrow(200, 236, 200, 12); d.text(420, 95, 'x', { i: 1 }); d.text(212, 20, 'y', { i: 1 }); d.curve(function (x) { return [X(x), Y(x * x - 2 * x - 3)]; }, -1.8, 3.8, 0.1, { stroke: BLUE, w: 3 });
    [[-1, 0], [3, 0], [0, -3], [1, -4]].forEach(function (p) { d.circle(X(p[0]), Y(p[1]), 5, { fill: RED, stroke: RED }); }); d.text(X(-1) - 14, 76, 'root', { a: 'end', b: 1, s: 14 }); d.text(X(3) + 16, 76, 'root', { a: 'start', b: 1, s: 14 }); d.text(190, Y(-3) + 5, '\u22123', { a: 'end', s: 14 }); d.text(X(1) + 14, Y(-4) + 16, 'turning point (1, \u22124)', { a: 'start', b: 1, s: 14 }); d.text(12, 250, 'y = x\u00b2 \u2212 2x \u2212 3 = (x + 1)(x \u2212 3)', { a: 'start', s: 14 });
  });
  draw('histogram', 440, 270, 'A histogram of journey times. 0 to 10 minutes has frequency density 2, so frequency 20. 10 to 15 has density 5, so frequency 25. 15 to 30 has density 1, so frequency 15.', function (d) {
    var x = function (v) { return 60 + v * 11.5; }, y = function (v) { return 216 - v * 34; };
    [1, 2, 3, 4, 5].forEach(function (v) { d.line(60, y(v), 410, y(v), { w: 1, stroke: '#cbd5e1' }); d.text(52, y(v) + 5, v, { a: 'end', s: 14 }); }); d.rect(x(0), y(2), 115, 68, { fill: PB, stroke: BLUE }); d.rect(x(10), y(5), 57.5, 170, { fill: PG, stroke: GREEN }); d.rect(x(15), y(1), 172.5, 34, { fill: PA, stroke: AMBER });
    d.arrow(60, 216, 424, 216); d.arrow(60, 216, 60, 18); [0, 10, 15, 30].forEach(function (v) { d.text(x(v), 234, v, { s: 14 }); }); d.text(240, 258, 'time (minutes)', { s: 14 }); d.text(66, 16, 'frequency density', { a: 'start', s: 14 });
    d.text(x(5), 188, '10 \u00d7 2 = 20', { s: 14 }); d.text(x(12.5), 120, '5 \u00d7 5\n= 25', { s: 14 }); d.text(x(22.5), 205, '15 \u00d7 1 = 15', { s: 14 });
  });
  draw('box-plot', 440, 200, 'A box plot. The lowest value is 12, the lower quartile 20, the median 26, the upper quartile 34 and the highest value 48. The box holds the middle half of the data.', function (d) {
    var x = function (v) { return 20 + (v - 5) * 8.6; }; d.line(x(12), 84, x(20), 84); d.line(x(34), 84, x(48), 84); d.rect(x(20), 58, x(34) - x(20), 52, { fill: PB, stroke: BLUE, w: 2.5 }); d.line(x(26), 58, x(26), 110, { stroke: RED, w: 3 }); [12, 48].forEach(function (v) { d.line(x(v), 70, x(v), 98); });
    d.line(20, 140, 420, 140); [10, 20, 30, 40, 50].forEach(function (v) { d.line(x(v), 136, x(v), 146); d.text(x(v), 162, v, { s: 14 }); });
    d.text(x(12), 58, 'lowest', { s: 14 }); d.text(x(48), 58, 'highest', { s: 14 }); d.text(x(18), 46, 'LQ', { b: 1, s: 14 }); d.text(x(26), 46, 'median', { b: 1, s: 14, c: RED }); d.text(x(35), 46, 'UQ', { b: 1, s: 14 }); d.arrow(x(20), 122, x(34), 122, { both: true, stroke: GREEN }); d.text(x(35) + 6, 127, 'interquartile range', { a: 'start', s: 13, c: GREEN }); d.text(220, 188, 'A quarter of the data is in each of the four parts.', { s: 14, i: 1 });
  });
  draw('venn-sets', 440, 230, 'A Venn diagram with two overlapping circles, A and B. The overlap is A intersection B. Everything in either circle is A union B. Outside both circles is neither.', function (d) {
    d.rect(30, 24, 270, 176, { w: 2.5 }); d.circle(130, 112, 66, { fill: PB, stroke: BLUE, w: 2.5 }); d.circle(200, 112, 66, { fill: PG, stroke: GREEN, w: 2.5, opacity: 0.75 }); d.circle(130, 112, 66, { stroke: BLUE, w: 2.5 });
    d.text(84, 44, 'A', { b: 1, s: 18, c: BLUE }); d.text(248, 44, 'B', { b: 1, s: 18, c: GREEN }); d.text(98, 118, '7', { b: 1, s: 18 }); d.text(165, 118, '3', { b: 1, s: 18 }); d.text(232, 118, '5', { b: 1, s: 18 }); d.text(280, 190, '2', { b: 1, s: 18 }); d.text(24, 20, '\u03be', { s: 18 });
    d.text(312, 60, 'A \u2229 B: both, 3', { a: 'start' }); d.text(312, 88, 'A \u222a B: either', { a: 'start' }); d.text(312, 106, 'or both, 15', { a: 'start' }); d.text(312, 134, 'A\u2032: not in A, 7', { a: 'start' }); d.text(312, 162, 'total: 17', { a: 'start' });
  });
  draw('transform', 440, 250, 'Four transformations of a triangle. A translation slides it, a reflection flips it over a line, a rotation turns it about a point and an enlargement changes its size from a centre.', function (d) {
    function panel(x, y, t) { d.rect(x, y, 206, 112, { stroke: '#cbd5e1', w: 1.4 }); d.text(x + 8, y + 18, t, { a: 'start', b: 1, s: 14 }); }
    panel(8, 6, 'Translation'); panel(224, 6, 'Reflection'); panel(8, 130, 'Rotation'); panel(224, 130, 'Enlargement');
    d.poly('30,90 60,90 30,50', { fill: PB, stroke: BLUE }); d.poly('136,74 166,74 136,34', { fill: PR, stroke: RED }); d.arrow(66, 70, 128, 56, { stroke: GREY });
    d.poly('262,96 304,96 304,52', { fill: PB, stroke: BLUE }); d.poly('392,96 350,96 350,52', { fill: PR, stroke: RED }); d.line(327, 22, 327, 112, { dash: '6 4', w: 2 });
    d.poly('110,186 150,186 150,158', { fill: PB, stroke: BLUE }); d.poly('110,186 110,226 138,226', { fill: PR, stroke: RED }); d.circle(110, 186, 4, { fill: INK }); d.path('M162 190 A52 52 0 0 1 150 218', { stroke: GREY }); d.tip(147, 222, 130, GREY); d.text(168, 216, '90\u00b0', { a: 'start', s: 14 });
    d.poly('286,214 306,214 306,196', { fill: PB, stroke: BLUE }); d.poly('330,206 390,206 390,152', { fill: PR, stroke: RED, opacity: 0.9 }); d.line(264, 218, 390, 152, { dash: '4 4', w: 1.2, stroke: GREY }); d.line(264, 218, 390, 206, { dash: '4 4', w: 1.2, stroke: GREY }); d.circle(264, 218, 4, { fill: INK });
  });

  /* ---------- Physics ---------- */
  draw('circuit-symbols', 440, 424, 'Circuit symbols: cell, battery, open switch, lamp, fixed resistor, variable resistor, fuse, diode, LED, thermistor, LDR, ammeter and voltmeter.', function (d) {
    var list = ['cell', 'battery', 'switch (open)', 'lamp', 'resistor', 'variable resistor', 'fuse', 'diode', 'LED', 'thermistor', 'LDR', 'ammeter', 'voltmeter'];
    list.forEach(function (n, i) {
      var x = 74 + (i % 3) * 146, y = 38 + Math.floor(i / 3) * 84, w = 46;
      function wires(g) { d.line(x - w, y, x - g, y); d.line(x + g, y, x + w, y); }
      if (n === 'cell') { wires(5); d.line(x - 5, y - 16, x - 5, y + 16); d.line(x + 5, y - 9, x + 5, y + 9, { w: 5 }); }
      else if (n === 'battery') { wires(24); d.line(x - 24, y - 16, x - 24, y + 16); d.line(x - 15, y - 9, x - 15, y + 9, { w: 5 }); d.line(x - 9, y, x + 9, y, { dash: '4 4' }); d.line(x + 15, y - 16, x + 15, y + 16); d.line(x + 24, y - 9, x + 24, y + 9, { w: 5 }); }
      else if (n === 'switch (open)') { wires(18); d.line(x - 18, y, x + 14, y - 16); d.circle(x - 18, y, 3, { fill: '#fff' }); d.circle(x + 18, y, 3, { fill: '#fff' }); }
      else if (n === 'lamp') { wires(15); d.circle(x, y, 15); d.line(x - 10.6, y - 10.6, x + 10.6, y + 10.6); d.line(x - 10.6, y + 10.6, x + 10.6, y - 10.6); }
      else if (n === 'ammeter' || n === 'voltmeter') { wires(15); d.circle(x, y, 15); d.text(x, y + 6, n === 'ammeter' ? 'A' : 'V', { b: 1, s: 17 }); }
      else if (n === 'diode' || n === 'LED') { wires(12); d.line(x - 12, y, x + 12, y); d.poly((x - 11) + ',' + (y - 12) + ' ' + (x - 11) + ',' + (y + 12) + ' ' + (x + 11) + ',' + y, { fill: '#fff' }); d.line(x + 11, y - 12, x + 11, y + 12); if (n === 'LED') { d.arrow(x + 4, y - 14, x + 14, y - 26, { head: 7 }); d.arrow(x + 14, y - 12, x + 24, y - 24, { head: 7 }); } }
      else if (n === 'LDR') { wires(15); d.rect(x - 15, y - 7, 30, 14, {}); d.circle(x, y, 22, { w: 1.6 }); d.arrow(x - 36, y - 26, x - 19, y - 15, { head: 7 }); d.arrow(x - 26, y - 32, x - 11, y - 21, { head: 7 }); }
      else { wires(22); d.rect(x - 22, y - 9, 44, 18, {}); if (n === 'fuse') d.line(x - 22, y, x + 22, y); if (n === 'variable resistor') d.arrow(x - 22, y + 18, x + 22, y - 20, {}); if (n === 'thermistor') d.path('M' + (x - 26) + ' ' + (y + 18) + ' h12 L' + (x + 20) + ' ' + (y - 18), {}); }
      d.text(x, y + 42, n, { s: 14 });
    });
  });
  draw('iv-graphs', 440, 200, 'Current against potential difference. Resistor at constant temperature: a straight line through the origin. Filament lamp: an S-shaped curve that flattens. Diode: no current until about 0.7 volts one way, then a steep rise.', function (d) {
    [[76, 'resistor', function (t) { return [t * 54, t * 54]; }], [220, 'filament lamp', function (t) { return [t * 58, 56 * Math.tanh(t * 1.8) / Math.tanh(1.8)]; }], [364, 'diode', function (t) { return t < 0.3 ? [t * 54, 0] : [t * 54, Math.min(60, 190 * Math.pow(t - 0.3, 2.2))]; }]].forEach(function (g, i) {
      var x = g[0], y = 88; d.arrow(x - 62, y, x + 64, y, { w: 1.6 }); d.arrow(x, y + 62, x, y - 66, { w: 1.6 }); d.text(x + 60, y + 18, 'V', { s: 14, i: 1 }); d.text(x + 12, y - 58, 'I', { s: 14, i: 1 }); d.curve(function (t) { var p = g[2](t); return [x + p[0], y - p[1]]; }, -1, i === 2 ? 0.88 : 1, 0.02, { stroke: [BLUE, RED, GREEN][i], w: 3 }); d.text(x, 178, g[1], { b: 1 });
    });
  });
  draw('states', 440, 210, 'Particles in a solid are in a regular pattern and vibrate. In a liquid they are close together but free to move past each other. In a gas they are far apart and move quickly in all directions.', function (d) {
    var i, j; [8, 154, 300].forEach(function (x) { d.rect(x, 12, 132, 120, { w: 2 }); });
    for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) d.circle(20 + i * 21.5, 122 - j * 21.5, 9.5, { fill: PB, stroke: BLUE, w: 1.6 });
    [[166, 121], [187, 122], [208, 118], [229, 122], [250, 120], [272, 122], [175, 100], [197, 101], [218, 97], [240, 101], [262, 99], [167, 80], [189, 79], [212, 76], [233, 79], [256, 77], [274, 84]].forEach(function (p) { d.circle(p[0], p[1], 9.5, { fill: PG, stroke: GREEN, w: 1.6 }); });
    [[322, 36, 1, 1], [388, 30, -1, 1], [352, 76, 1, -1], [412, 88, -1, -1], [326, 112, 1, -1]].forEach(function (p) { d.circle(p[0], p[1], 9.5, { fill: PR, stroke: RED, w: 1.6 }); d.arrow(p[0] + p[2] * 9, p[1] + p[3] * 9, p[0] + p[2] * 22, p[1] + p[3] * 20, { head: 7, w: 1.5 }); });
    [[74, 'Solid', 'fixed pattern,\nvibrating'], [220, 'Liquid', 'touching,\nsliding past'], [366, 'Gas', 'far apart,\nfast, random']].forEach(function (p) { d.text(p[0], 152, p[1], { b: 1 }); d.text(p[0], 172, p[2], { s: 14 }); });
  });
  draw('heating-curve', 440, 270, 'Temperature against time as a solid is heated. Temperature rises in the solid, stays level while it melts, rises in the liquid, stays level while it boils, then rises in the gas.', function (d) {
    d.axes(50, 222, 372, 204, 'time', 'temperature'); d.path('M50 210 L104 168 L172 168 L242 88 L334 88 L394 40', { stroke: RED, w: 3.5 });
    d.text(74, 208, 'solid', { a: 'start', s: 14 }); d.text(142, 186, 'melting', { b: 1, s: 14 }); d.text(214, 134, 'liquid', { a: 'start', s: 14 }); d.text(286, 78, 'boiling', { b: 1, s: 14 }); d.text(384, 72, 'gas', { a: 'start', s: 14 });
    d.line(50, 168, 104, 168, { dash: '4 4', w: 1.2, stroke: GREY }); d.line(50, 88, 242, 88, { dash: '4 4', w: 1.2, stroke: GREY }); d.text(56, 162, 'melting point', { a: 'start', s: 12.5 }); d.text(56, 82, 'boiling point', { a: 'start', s: 12.5 }); d.text(424, 166, 'On the flat parts energy\nseparates particles and the\ntemperature stays the same.', { a: 'end', s: 13 });
  });
  draw('radiation', 440, 220, 'Alpha is stopped by paper. Beta passes through paper and is stopped by a few millimetres of aluminium. Gamma passes through both and is only reduced by thick lead.', function (d) {
    d.rect(150, 24, 8, 146, { fill: PY }); d.rect(246, 24, 16, 146, { fill: PGREY }); d.rect(350, 24, 40, 146, { fill: '#9ca3af' }); d.text(154, 190, 'paper'); d.text(254, 190, 'aluminium'); d.text(370, 190, 'thick lead');
    d.text(10, 53, '\u03b1 alpha', { a: 'start', b: 1, c: RED }); d.arrow(78, 48, 149, 48, { stroke: RED, w: 3 }); d.text(10, 101, '\u03b2 beta', { a: 'start', b: 1, c: BLUE }); d.arrow(78, 96, 245, 96, { stroke: BLUE, w: 3 }); d.text(10, 149, '\u03b3 gamma', { a: 'start', b: 1, c: GREEN }); d.path('M84 144 H352', { stroke: GREEN, w: 3 }); d.arrow(352, 144, 430, 144, { stroke: GREEN, w: 1.5, dash: '5 4' }); d.text(220, 212, 'Gamma is made weaker, not fully stopped.', { s: 14, i: 1 });
  });
  draw('wave', 440, 230, 'A transverse wave. Amplitude is measured from the rest line to a peak. Wavelength is measured from one peak to the next.', function (d) {
    d.line(30, 118, 410, 118, { dash: '6 4', stroke: GREY, w: 1.5 }); d.curve(function (x) { return [30 + x, 118 - 52 * Math.sin(x / 160 * 2 * Math.PI)]; }, 0, 370, 4, { stroke: BLUE, w: 3.5 });
    d.arrow(70, 48, 230, 48, { both: true, stroke: RED }); d.line(70, 42, 70, 64, { w: 1.2, stroke: RED }); d.line(230, 42, 230, 64, { w: 1.2, stroke: RED }); d.text(150, 38, 'wavelength (\u03bb)', { b: 1, c: RED }); d.arrow(230, 117, 230, 67, { both: true, stroke: GREEN }); d.text(254, 74, 'amplitude', { a: 'start', b: 1, c: GREEN }); d.text(70, 88, 'peak', { s: 14 }); d.text(150, 190, 'trough', { s: 14 }); d.text(402, 138, 'rest line', { s: 13, c: GREY }); d.arrow(40, 212, 130, 212, { w: 2 }); d.text(140, 217, 'the wave and its energy travel this way', { a: 'start', s: 14 });
  });
  draw('em-spectrum', 440, 210, 'The electromagnetic spectrum from longest to shortest wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Frequency and energy increase from radio to gamma.', function (d) {
    ['radio', 'micro-\nwave', 'infra-\nred', 'visible', 'ultra-\nviolet', 'X-ray', 'gamma'].forEach(function (n, i) { var x = 10 + i * 60; d.rect(x, 66, 60, 54, { fill: [PGREY, PY, PR, '#fff', PP, PB, PG][i] }); d.text(x + 30, n.indexOf('\n') > 0 ? 88 : 98, n, { b: 1, s: 14 }); });
    ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#3b82f6', '#6d28d9'].forEach(function (c, i) { d.rect(191 + i * 9.7, 110, 9.7, 9, { fill: c, stroke: NONE }); });
    d.curve(function (x) { return [10 + x, 34 - 14 * Math.sin(Math.pow(x / 420, 2.4) * 44)]; }, 0, 420, 0.7, { stroke: BLUE, w: 1.6 }); d.text(12, 144, 'long wavelength', { a: 'start', s: 14 }); d.text(428, 144, 'short wavelength', { a: 'end', s: 14 }); d.arrow(12, 166, 428, 166, { stroke: RED, w: 3 }); d.text(220, 190, 'frequency and energy increase', { b: 1, c: RED });
  });
  draw('refraction', 440, 230, 'Light slows down as it enters glass and bends towards the normal. As it leaves the glass it speeds up and bends away from the normal.', function (d) {
    d.rect(120, 66, 220, 96, { fill: PB, stroke: BLUE }); d.line(180, 20, 180, 112, { dash: '5 4', stroke: GREY }); d.line(222, 118, 222, 212, { dash: '5 4', stroke: GREY }); d.arrow(112, 14, 150, 43, { stroke: RED, w: 3 }); d.line(148, 41, 180, 66, { stroke: RED, w: 3 }); d.arrow(180, 66, 203, 118, { stroke: RED, w: 3 }); d.line(201, 114, 222, 162, { stroke: RED, w: 3 }); d.arrow(222, 162, 284, 210, { stroke: RED, w: 3 });
    d.text(188, 32, 'normal', { a: 'start', s: 14, c: GREY }); d.text(98, 30, 'air', { a: 'end' }); d.text(330, 90, 'glass', { a: 'end', b: 1 }); d.text(330, 112, 'slower: bends\ntowards\nthe normal', { a: 'end', s: 13 }); d.text(296, 196, 'faster: bends away', { a: 'start', s: 13 });
  });
  draw('spring', 440, 260, 'Force against extension for a spring. The line is straight through the origin up to the limit of proportionality, then curves. The gradient of the straight part is the spring constant.', function (d) {
    d.axes(56, 214, 360, 192, 'extension (m)', 'force (N)'); d.line(56, 214, 236, 78, { stroke: BLUE, w: 3.5 }); d.path('M236 78 C270 52 320 44 392 42', { stroke: BLUE, w: 3.5 }); d.circle(236, 78, 6, { fill: RED, stroke: RED }); d.text(246, 100, 'limit of proportionality', { a: 'start', b: 1, s: 14, c: RED }); d.text(170, 164, 'straight: gradient = spring constant', { a: 'start', s: 14 });
  });
  draw('motion-graph', 440, 270, 'A velocity-time graph. Velocity rises from 0 to 8 metres per second in 4 seconds, stays at 8 until 10 seconds, then falls to 0 at 14 seconds. The area under the graph is the distance travelled, 80 metres.', function (d) {
    var x = function (t) { return 58 + t * 24; }, y = function (v) { return 218 - v * 20; };
    [2, 4, 6, 8].forEach(function (v) { d.line(58, y(v), 408, y(v), { w: 1, stroke: '#cbd5e1' }); d.text(50, y(v) + 5, v, { a: 'end', s: 14 }); }); d.poly([[0, 0], [4, 8], [10, 8], [14, 0]].map(function (p) { return x(p[0]) + ',' + y(p[1]); }).join(' '), { fill: PB, stroke: NONE }); d.path('M' + x(0) + ' ' + y(0) + ' L' + x(4) + ' ' + y(8) + ' L' + x(10) + ' ' + y(8) + ' L' + x(14) + ' ' + y(0), { stroke: BLUE, w: 3.5 }); d.axes(58, 218, 366, 200, '', ''); [0, 4, 10, 14].forEach(function (t) { d.text(x(t), 236, t, { s: 14 }); }); d.text(240, 260, 'time (s)', { s: 14 }); d.text(66, 28, 'velocity (m/s)', { a: 'start', s: 14 });
    d.text(x(7), y(8) - 10, 'steady speed', { s: 14 }); d.text(x(2) + 22, y(3), 'speeding\nup', { a: 'start', s: 13 }); d.text(x(12) - 22, y(3), 'slowing\ndown', { a: 'end', s: 13 }); d.text(x(7), y(5), 'area = distance', { b: 1, s: 14 }); d.text(x(7), y(4), '16 + 48 + 16 = 80 m', { s: 14 });
  });
  draw('magnet-field', 440, 290, 'Magnetic field lines. They leave the north pole of a bar magnet and enter the south pole. A coil carrying a current has the same shape of field outside, and a strong straight field inside.', function (d) {
    function arcs(cx, cy, half, list) { list.forEach(function (h) { [-1, 1].forEach(function (s) { d.path('M' + (cx - half) + ' ' + (cy + s * 6) + ' C ' + (cx - half - h * 0.7) + ' ' + (cy + s * h * 1.3) + ' ' + (cx + half + h * 0.7) + ' ' + (cy + s * h * 1.3) + ' ' + (cx + half) + ' ' + (cy + s * 6), { stroke: BLUE, w: 1.8 }); var my = cy + s * (6 * 0.25 + h * 1.3 * 0.75); d.tip(cx + 5, my, 0, BLUE, 10); }); }); d.arrow(cx - half, cy, cx - half - 46, cy, { stroke: BLUE, w: 1.8 }); d.arrow(cx + half + 46, cy, cx + half + 2, cy, { stroke: BLUE, w: 1.8 }); }
    arcs(108, 116, 52, [40, 72]); d.rect(56, 100, 52, 32, { fill: '#fecaca', w: 2.5 }); d.rect(108, 100, 52, 32, { fill: '#bfdbfe', w: 2.5 }); d.text(82, 122, 'N', { b: 1, s: 18 }); d.text(134, 122, 'S', { b: 1, s: 18 }); d.text(108, 226, 'bar magnet', { b: 1 });
    arcs(330, 116, 52, [40, 72]); d.rect(278, 98, 104, 36, { fill: '#fff', stroke: NONE }); [106, 116, 126].forEach(function (y) { d.arrow(382, y, 276, y, { stroke: BLUE, w: 1.6, head: 8 }); }); for (var i = 0; i < 6; i++) d.path('M' + (286 + i * 17) + ' 138 C ' + (276 + i * 17) + ' 120 ' + (284 + i * 17) + ' 96 ' + (294 + i * 17) + ' 94', { stroke: AMBER, w: 3.5 }); d.text(330, 226, 'coil with a current', { b: 1 });
    d.text(220, 256, 'Lines go from north to south outside.', { s: 14 }); d.text(220, 276, 'Closer lines mean a stronger field.', { s: 14 });
  });
  draw('motor', 440, 260, 'A coil between a north and a south pole. The current flows in opposite directions on the two sides, so one side is pushed up and the other down, and the coil turns. A split-ring commutator swaps the current every half turn.', function (d) {
    d.rect(14, 70, 76, 80, { fill: '#fecaca', w: 2.5 }); d.text(52, 119, 'N', { b: 1, s: 26 }); d.rect(350, 70, 76, 80, { fill: '#bfdbfe', w: 2.5 }); d.text(388, 119, 'S', { b: 1, s: 26 }); [84, 128].forEach(function (y) { d.arrow(92, y, 346, y, { stroke: BLUE, w: 1.3, dash: '5 4' }); }); d.text(220, 78, 'field', { s: 13, c: BLUE });
    d.path('M206 188 V162 H124 L158 96 H282 L316 162 H234 V188', { stroke: AMBER, w: 5 }); d.tip(130, 150, 117, AMBER, 15); d.tip(289, 110, -117, AMBER, 15); d.arrow(141, 126, 141, 34, { stroke: RED, w: 4, head: 14 }); d.text(154, 48, 'force up', { a: 'start', b: 1, c: RED }); d.arrow(299, 130, 299, 218, { stroke: RED, w: 4, head: 14 }); d.text(314, 214, 'force down', { a: 'start', b: 1, c: RED });
    d.path('M204 190 A17 17 0 0 0 204 222', { w: 6, stroke: GREY }); d.path('M236 190 A17 17 0 0 1 236 222', { w: 6, stroke: GREY }); d.text(176, 206, 'split-ring', { a: 'end', s: 14 }); d.text(176, 223, 'commutator', { a: 'end', s: 14 }); d.text(220, 250, 'Amber arrows show the current.', { s: 14 });
  });
  draw('sankey', 440, 240, 'A Sankey diagram for a lamp. 100 joules go in. 20 joules leave as useful light and 80 joules are wasted by heating the surroundings. The width of each arrow shows the amount of energy.', function (d) {
    d.path('M20 40 H300 V28 L328 50 L300 72 V60 H206 C254 60 286 92 286 140 V160 H304 L246 204 L188 160 H206 V140 H20 Z', { fill: PA, stroke: AMBER }); d.text(100, 84, 'electrical energy\n100 J', { b: 1 }); d.text(336, 46, 'useful light', { a: 'start', b: 1 }); d.text(336, 66, '20 J', { a: 'start' }); d.text(300, 116, 'wasted, heating the', { a: 'start', s: 14 }); d.text(300, 134, 'surroundings: 80 J', { a: 'start', s: 14 }); d.text(20, 228, 'Efficiency = 20 \u00f7 100 = 0.2, or 20%', { a: 'start', s: 14 });
  });

  /* ---------- Practice exam sources ---------- */
  draw('cartoon-vietnam', 440, 320, 'A cartoon. A worried man in a tall hat marked USA stands up to his waist in a swamp marked Vietnam. He holds a rifle above his head. A signpost marked Victory points further into the swamp, where the water is darker. Behind him, bags marked with dollar signs are sinking, and only his footprints show the way back to dry land.', function (d) {
    d.rect(0, 0, 440, 320, { fill: '#fff', stroke: NONE });
    d.path('M0 170 C60 160 90 170 116 196 L116 320 L0 320 Z', { fill: PA, stroke: AMBER });
    [[28, 184], [54, 180], [80, 192]].forEach(function (p, i) { d.oval(p[0], p[1], 9, 4, { fill: AMBER, stroke: NONE, turn: i % 2 ? -14 : 14 }); });
    /* the man: arms, body, head and hat, with a rifle held over his head */
    d.path('M182 158 L152 112 L156 40', { stroke: BLUE, w: 8 }); d.path('M218 158 L250 112 L246 36', { stroke: BLUE, w: 8 }); d.path('M118 42 L298 28 M118 42 L98 54 L107 62 L136 46', { w: 5 });
    d.path('M174 250 L174 160 C174 148 186 142 200 142 C214 142 226 148 226 160 L226 250 Z', { fill: PB, stroke: BLUE, w: 3 }); d.line(200, 144, 200, 240, { stroke: BLUE, w: 1.5 });
    d.circle(200, 116, 24, { fill: '#fff', w: 3 }); d.circle(192, 115, 2.6, { fill: INK }); d.circle(208, 115, 2.6, { fill: INK }); d.path('M191 130 C196 124 204 124 209 130', { w: 2.5 }); d.path('M184 109 L194 104 M216 109 L206 104', { w: 2.5 }); d.path('M232 100 C237 107 237 112 232 113 C227 112 227 107 232 100 Z', { fill: PB, stroke: BLUE, w: 1.5 });
    d.rect(178, 50, 44, 42, { fill: '#fff', w: 2.5 }); d.rect(178, 80, 44, 12, { fill: RED }); d.rect(166, 91, 68, 7, { fill: BLUE, w: 2 }); d.text(200, 72, 'USA', { b: 1, s: 16 });
    /* the swamp covers him to the waist and gets darker further in */
    d.path('M114 202 C200 194 330 200 440 194 L440 320 L114 320 Z', { fill: PG, stroke: GREEN }); d.path('M312 199 C350 201 400 198 440 194 L440 320 L330 320 C314 280 306 240 312 199 Z', { fill: '#86b594', stroke: NONE });
    [[200, 206, 40], [200, 215, 56]].forEach(function (r) { d.path('M' + (r[0] - r[2]) + ' ' + r[1] + ' C ' + (r[0] - r[2] / 2) + ' ' + (r[1] + 8) + ' ' + (r[0] + r[2] / 2) + ' ' + (r[1] + 8) + ' ' + (r[0] + r[2]) + ' ' + r[1], { stroke: GREEN }); });
    d.line(362, 108, 362, 226, { stroke: AMBER, w: 7 }); d.poly('304,72 402,72 430,94 402,116 304,116', { fill: PY, w: 2.5 }); d.text(360, 100, 'VICTORY', { b: 1, s: 18 });
    [[146, 262, -12], [268, 254, 10]].forEach(function (b) { d.path('M' + (b[0] - 20) + ' ' + b[1] + ' C ' + (b[0] - 24) + ' ' + (b[1] - 22) + ' ' + (b[0] - 8) + ' ' + (b[1] - 28) + ' ' + (b[0] - 6) + ' ' + (b[1] - 36) + ' L ' + (b[0] + 6) + ' ' + (b[1] - 36) + ' C ' + (b[0] + 8) + ' ' + (b[1] - 28) + ' ' + (b[0] + 24) + ' ' + (b[1] - 22) + ' ' + (b[0] + 20) + ' ' + b[1] + ' Z', { fill: PA, stroke: AMBER, w: 2.5 }); d.text(b[0], b[1] - 5, '$', { b: 1, s: 19 }); d.path('M' + (b[0] - 30) + ' ' + b[1] + ' C ' + (b[0] - 10) + ' ' + (b[1] + 8) + ' ' + (b[0] + 10) + ' ' + (b[1] + 8) + ' ' + (b[0] + 30) + ' ' + b[1], { stroke: GREEN }); });
    d.text(208, 306, 'VIETNAM', { b: 1, s: 28, c: GREEN }); d.path('M408 246 L404 212 M408 246 L412 208 M408 246 L420 218', { stroke: GREEN, w: 3 }); d.path('M392 292 L388 260 M392 292 L396 256 M392 292 L404 266', { stroke: GREEN, w: 3 });
  });

  root.GQDiagrams = all;
  /* Returns a new drawing, or null if the id is not known. */
  root.GQDiagram = function (id) {
    var g = all[id]; if (!g || typeof document === 'undefined') return null;
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + g.w + ' ' + g.h); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', g.label); svg.setAttribute('focusable', 'false');
    g.fn(pen(svg)); return svg;
  };
})(typeof window !== 'undefined' ? window : globalThis);
