/* Skills Gym: calculation questions made fresh each time, with worked steps. */
(function (root) {
  'use strict';
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function P(a) { return a[Math.floor(Math.random() * a.length)]; }
  function n(x) { return Math.round(x * 1000) / 1000; }
  function Q(q, a, steps) { return { q: q, a: n(a), steps: steps }; }
  function sup(x) { return String(x).split('').map(function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }).join(''); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  var maths = [
    ['percent', 'Percentage change', function () { var p = R(2, 19) * 5, base = R(2, 40) * 20, up = Math.random() < 0.5, m = up ? 1 + p / 100 : 1 - p / 100; return Q((up ? 'Increase ' : 'Decrease ') + base + ' by ' + p + '%.', base * m, ['Multiplier: ' + n(m) + '.', base + ' × ' + n(m) + ' = ' + n(base * m) + '.']); }],
    ['reverse', 'Reverse percentages', function () { var p = P([10, 20, 25, 50]), o = R(2, 30) * 20, v = o * (1 + p / 100); return Q('After a ' + p + '% increase a value is ' + n(v) + '. What was it before?', o, ['Multiplier: ' + n(1 + p / 100) + '.', 'Divide: ' + n(v) + ' ÷ ' + n(1 + p / 100) + ' = ' + o + '.']); }],
    ['linear', 'Linear equations', function () { var x = R(-9, 12), a = R(3, 9), c = R(1, a - 1), b = R(-15, 15), d = (a - c) * x + b; var t = function (v) { return v < 0 ? '− ' + (-v) : '+ ' + v; }; return Q('Solve ' + a + 'x ' + t(b) + ' = ' + c + 'x ' + t(d) + '. x = ?', x, ['Take ' + c + 'x from both sides: ' + (a - c) + 'x ' + t(b) + ' = ' + d + '.', 'Then ' + (a - c) + 'x = ' + (d - b) + ', so x = ' + x + '.']); }],
    ['quadratic', 'Quadratics by factorising', function () { var r = R(1, 9), s = R(1, 9), b = r + s, c = r * s; return Q('x² − ' + b + 'x + ' + c + ' = 0. Give the larger solution.', Math.max(r, s), ['Find two numbers that multiply to ' + c + ' and add to ' + b + ': ' + r + ' and ' + s + '.', '(x − ' + r + ')(x − ' + s + ') = 0.']); }],
    ['simultaneous', 'Simultaneous equations', function () { var x = R(1, 9), y = R(1, 9), a = R(2, 5); return Q(a + 'x + y = ' + (a * x + y) + ' and x + y = ' + (x + y) + '. x = ?', x, ['Subtract the second from the first: ' + (a - 1) + 'x = ' + (a * x - x) + '.', 'x = ' + x + '.']); }],
    ['sequence', 'Sequences', function () { var d = R(2, 9), a = R(-5, 12), k = R(20, 60); return Q('A sequence starts ' + [0, 1, 2, 3].map(function (i) { return a + i * d; }).join(', ') + '. Find term ' + k + '.', a + (k - 1) * d, ['The difference is ' + d + ', so the nth term is ' + d + 'n ' + (a < d ? '− ' + (d - a) : '+ ' + (a - d)) + '.', 'Put n = ' + k + '.']); }],
    ['ratio', 'Ratio', function () { var a = R(1, 5), b = R(a + 1, 9), u = R(3, 15); return Q('Share ' + (a + b) * u + ' in the ratio ' + a + ':' + b + '. What is the larger share?', b * u, [(a + b) + ' parts, so one part is ' + u + '.', b + ' × ' + u + ' = ' + b * u + '.']); }],
    ['pythagoras', 'Pythagoras', function () { var t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = R(1, 4), hyp = Math.random() < 0.5; return hyp ? Q('A right-angled triangle has shorter sides ' + t[0] * k + ' cm and ' + t[1] * k + ' cm. Hypotenuse in cm?', t[2] * k, ['c² = a² + b².', '√(' + Math.pow(t[0] * k, 2) + ' + ' + Math.pow(t[1] * k, 2) + ') = ' + t[2] * k + '.']) : Q('Hypotenuse ' + t[2] * k + ' cm, one side ' + t[0] * k + ' cm. Other side in cm?', t[1] * k, ['b² = c² − a².', '√(' + Math.pow(t[2] * k, 2) + ' − ' + Math.pow(t[0] * k, 2) + ') = ' + t[1] * k + '.']); }],
    ['trig', 'Trigonometry', function () { var h = R(5, 30), ang = P([30, 45, 60, 20, 35, 50, 70]), v = h * Math.sin(ang * Math.PI / 180); return { q: 'Hypotenuse ' + h + ' cm, angle ' + ang + '°. Length of the opposite side in cm, to 1 decimal place?', a: Math.round(v * 10) / 10, steps: ['opposite = hypotenuse × sin(angle).', h + ' × sin ' + ang + '° = ' + v.toFixed(1) + '.'] }; }],
    ['circle', 'Circles', function () { var r = R(2, 15), area = Math.random() < 0.5, v = area ? Math.PI * r * r : 2 * Math.PI * r; return { q: (area ? 'Area' : 'Circumference') + ' of a circle with radius ' + r + ' cm, to 1 decimal place?', a: Math.round(v * 10) / 10, steps: [area ? 'A = πr².' : 'C = 2πr.', 'Answer: ' + v.toFixed(1) + '.'] }; }],
    ['prob', 'Probability', function () { var r = R(2, 6), b = R(2, 6), t = r + b, num = r * (r - 1), den = t * (t - 1), g = gcd(num, den); return { q: 'A bag has ' + r + ' red and ' + b + ' blue counters. Two are taken without replacement. P(both red)? Type a fraction such as 3/10.', a: num / g + '/' + den / g, steps: [r + '/' + t + ' × ' + (r - 1) + '/' + (t - 1) + '.', '= ' + num + '/' + den + ' = ' + num / g + '/' + den / g + '.'] }; }],
    ['mean', 'Averages', function () { var m = R(5, 25), d = [R(1, 4), R(1, 4)], list = [m - d[0], m + d[0], m - d[1], m + d[1], m]; return Q('Find the mean of ' + list.join(', ') + '.', m, ['Total = ' + 5 * m + '.', '÷ 5 = ' + m + '.']); }],
    ['standard', 'Standard form', function () { var a = R(11, 99) / 10, p = R(3, 6); return Q('Write ' + n(a) + ' × 10' + sup(p) + ' as an ordinary number.', a * Math.pow(10, p), ['Multiply by 10, ' + p + ' times.']); }],
    ['indices', 'Indices', function () { var a = R(2, 9), b = R(2, 9), c = R(1, 6); return Q('x' + sup(a) + ' × x' + sup(b) + ' ÷ x' + sup(c) + ' simplifies to x to the power of what?', a + b - c, ['Add powers when multiplying, subtract when dividing.', a + ' + ' + b + ' − ' + c + '.']); }]
  ];
  var science = [
    ['speed', 'Speed', function () { var v = R(2, 30), t = R(3, 40); return Q('A runner covers ' + v * t + ' m in ' + t + ' s. Speed in m/s?', v, ['speed = distance ÷ time.', v * t + ' ÷ ' + t + '.']); }],
    ['accel', 'Acceleration', function () { var a = R(1, 8), t = R(2, 10), u = R(0, 10); return Q('Velocity rises from ' + u + ' to ' + (u + a * t) + ' m/s in ' + t + ' s. Acceleration in m/s²?', a, ['a = change in velocity ÷ time.', (a * t) + ' ÷ ' + t + '.']); }],
    ['force', 'Force', function () { var m = R(2, 80), a = R(2, 9); return Q('Force needed to accelerate ' + m + ' kg at ' + a + ' m/s², in N?', m * a, ['F = ma.', m + ' × ' + a + '.']); }],
    ['weight', 'Weight', function () { var m = R(2, 90); return Q('Weight of a ' + m + ' kg object, using g = 9.8 N/kg?', m * 9.8, ['W = mg.', m + ' × 9.8.']); }],
    ['ke', 'Kinetic energy', function () { var m = R(2, 40) * 2, v = R(2, 12); return Q('Kinetic energy of ' + m + ' kg moving at ' + v + ' m/s, in J?', 0.5 * m * v * v, ['Ek = ½mv².', '0.5 × ' + m + ' × ' + v * v + '.']); }],
    ['gpe', 'Gravitational energy', function () { var m = R(2, 60), h = R(2, 25); return Q('A ' + m + ' kg load is raised ' + h + ' m. Gain in gravitational potential energy in J (g = 9.8)?', m * 9.8 * h, ['Ep = mgh.', m + ' × 9.8 × ' + h + '.']); }],
    ['power', 'Power', function () { var p = R(2, 90) * 10, t = R(2, 60); return Q(p * t + ' J is transferred in ' + t + ' s. Power in W?', p, ['P = E ÷ t.']); }],
    ['ohm', 'Ohm\u2019s law', function () { var i = R(1, 8) / 2, r = R(2, 40); return Q('A current of ' + i + ' A flows through ' + r + ' Ω. Potential difference in V?', i * r, ['V = IR.', i + ' × ' + r + '.']); }],
    ['wave', 'Wave speed', function () { var f = R(2, 60) * 5, l = R(1, 12) / 2; return Q('Frequency ' + f + ' Hz, wavelength ' + l + ' m. Wave speed in m/s?', f * l, ['v = fλ.', f + ' × ' + l + '.']); }],
    ['density', 'Density', function () { var d = R(2, 90) / 10, v = R(2, 50) * 10; return Q('A sample has mass ' + n(d * v) + ' g and volume ' + v + ' cm³. Density in g/cm³?', d, ['ρ = m ÷ V.']); }],
    ['moles', 'Moles', function () { var s = P([['water', 18], ['carbon dioxide', 44], ['sodium chloride', 58.5], ['methane', 16], ['calcium carbonate', 100]]), k = R(1, 12) / 2; return Q('How many moles are in ' + n(k * s[1]) + ' g of ' + s[0] + ' (Mr ' + s[1] + ')?', k, ['moles = mass ÷ Mr.']); }],
    ['magnify', 'Magnification', function () { var real = P([0.01, 0.02, 0.05, 0.1]), mag = P([100, 200, 400, 1000]); return Q('An image is ' + n(real * mag) + ' mm wide and the real object is ' + real + ' mm. Magnification?', mag, ['magnification = image ÷ real.']); }]
  ];
  /* A question may set tol, the largest difference allowed. Otherwise it is 0.05% of the answer, and never as much as 1 for a whole number. */
  function check(q, typed) {
    var t = String(typed).replace(/[\s,£×x%°=]/g, '').replace('−', '-');
    if (typeof q.a === 'string') return t === q.a;
    if (!/^-?\d*\.?\d+$/.test(t)) return false;
    var gap = Math.abs(q.a) * 0.0005;
    return Math.abs(Number(t) - q.a) <= (q.tol || (q.a % 1 ? Math.max(0.001, gap) : Math.min(0.5, gap))) + 1e-9;
  }
  root.GQGym = { maths: maths, 'combined-science': science, check: check };
})(typeof window !== 'undefined' ? window : globalThis);
