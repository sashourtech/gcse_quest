/* More Skills Gym questions. Each one is made fresh, with worked steps.
   A skill is [id, name, make, info]. info can hold tier: 'Higher'. The topic that a skill belongs to is set in course-map.js. */
(function (root) {
  'use strict';
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function P(a) { return a[Math.floor(Math.random() * a.length)]; }
  function n(x) { return Math.round(x * 1000) / 1000; }
  function dp(x, d) { var k = Math.pow(10, d); return Math.round((x + (x < 0 ? -1 : 1) * 1e-9) * k) / k; }
  function Q(q, a, steps) { return { q: q, a: typeof a === 'number' ? n(a) : a, steps: steps }; }
  /* For answers rounded to d decimal places. */
  function QR(q, v, d, steps, tol) { var a = dp(v, d), out = { q: q, a: a, show: a.toFixed(d), steps: steps }; if (tol) out.tol = tol; return out; }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function sign(v) { return v < 0 ? '− ' + (-v) : '+ ' + v; }
  function neg(v) { return v < 0 ? '−' + (-v) : String(v); }
  function group(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function sin(d) { return Math.sin(d * Math.PI / 180); }
  function cos(d) { return Math.cos(d * Math.PI / 180); }
  var HIGHER = { tier: 'Higher' };

  var maths = [
    ['hcf', 'Highest common factor and lowest common multiple', function () {
      var g = R(2, 12), a, b; do { a = R(2, 9); b = R(2, 9); } while (a === b || gcd(a, b) > 1);
      var x = g * a, y = g * b, low = Math.random() < 0.5;
      return Q('Find the ' + (low ? 'lowest common multiple' : 'highest common factor') + ' of ' + x + ' and ' + y + '.', low ? g * a * b : g, [x + ' = ' + g + ' × ' + a + ' and ' + y + ' = ' + g + ' × ' + b + '.', low ? 'Lowest common multiple = ' + g + ' × ' + a + ' × ' + b + ' = ' + g * a * b + '.' : 'They share ' + g + ', and ' + a + ' and ' + b + ' have no other common factor.']);
    }],
    ['fractions', 'Adding and dividing fractions', function () {
      var a, b, c, d, top, bot, add = Math.random() < 0.5;
      do { b = R(2, 9); d = R(2, 9); a = R(1, b - 1); c = R(1, d - 1); top = add ? a * d + c * b : a * d; bot = add ? b * d : b * c; } while (b === d || gcd(a, b) > 1 || gcd(c, d) > 1 || top % bot === 0);
      var g = gcd(top, bot);
      return Q('Work out ' + a + '/' + b + (add ? ' + ' : ' ÷ ') + c + '/' + d + '. Give one fraction in its simplest form, such as 7/12. It may be top-heavy.', top / g + '/' + bot / g, add ? ['Use the denominator ' + b * d + ': ' + a * d + '/' + b * d + ' + ' + c * b + '/' + b * d + '.', '= ' + top + '/' + bot + (g > 1 ? ' = ' + top / g + '/' + bot / g : '') + '.'] : ['Turn the second fraction over and multiply: ' + a + '/' + b + ' × ' + d + '/' + c + '.', '= ' + top + '/' + bot + (g > 1 ? ' = ' + top / g + '/' + bot / g : '') + '.']);
    }],
    ['recurring', 'Recurring decimals', function () {
      var two = Math.random() < 0.6, k, m = two ? 99 : 9; do { k = two ? R(10, 98) : R(1, 8); } while (two && k % 11 === 0);
      var g = gcd(k, m), digits = String(k), dec = '0.' + (digits + digits + digits).slice(0, two ? 6 : 3) + '...';
      return Q('Write the recurring decimal ' + dec + ' as a fraction in its simplest form, such as 4/11.', k / g + '/' + m / g, ['Call it x. Then ' + (two ? '100x' : '10x') + ' − x = ' + k + ', so ' + m + 'x = ' + k + '.', 'x = ' + k + '/' + m + (g > 1 ? ' = ' + k / g + '/' + m / g : '') + '.']);
    }, HIGHER],
    ['surds', 'Simplifying surds', function () {
      var k = R(2, 9), m = P([2, 3, 5, 6, 7, 10, 11]);
      return Q('√' + k * k * m + ' = k√' + m + '. What is k?', k, ['Find a square number that goes into ' + k * k * m + ': ' + k * k + ' × ' + m + '.', '√' + k * k + ' = ' + k + '.']);
    }, HIGHER],
    ['bounds', 'Upper and lower bounds', function () {
      var kind = P([[1, 'the nearest whole number', 0], [0.1, '1 decimal place', 1], [10, 'the nearest 10', 0]]), v = kind[0] === 10 ? R(3, 60) * 10 : kind[0] === 1 ? R(12, 95) : R(21, 99) / 10, up = Math.random() < 0.5;
      return Q('A length is ' + v.toFixed(kind[2]) + ' cm, correct to ' + kind[1] + '. What is the ' + (up ? 'upper' : 'lower') + ' bound in cm?', up ? v + kind[0] / 2 : v - kind[0] / 2, ['Half of the rounding unit is ' + n(kind[0] / 2) + '.', v.toFixed(kind[2]) + (up ? ' + ' : ' − ') + n(kind[0] / 2) + ' = ' + n(up ? v + kind[0] / 2 : v - kind[0] / 2) + '.']);
    }],
    ['expand', 'Expanding two brackets', function () {
      var a, b; do { a = R(-9, 9); b = R(-9, 9); } while (!a || !b || a + b === 0);
      var mid = Math.random() < 0.5;
      return Q('Expand (x ' + sign(a) + ')(x ' + sign(b) + '). The answer is x² + bx + c. What is ' + (mid ? 'b' : 'c') + '?', mid ? a + b : a * b, ['Multiply every term: x² ' + sign(b) + 'x ' + sign(a) + 'x ' + sign(a * b) + '.', 'b = ' + neg(a + b) + ' and c = ' + neg(a * b) + '.']);
    }],
    ['inverse', 'Functions', function () {
      var a = R(2, 7), b = R(-9, 9) || 4, x = R(-5, 9), inv = Math.random() < 0.6, y = a * x + b;
      return inv ? Q('f(x) = ' + a + 'x ' + sign(b) + '. Find f⁻¹(' + neg(y) + ').', x, ['Undo each step in reverse order.', neg(y) + ' ' + sign(-b) + ' = ' + neg(y - b) + ', then ÷ ' + a + ' = ' + neg(x) + '.']) : Q('f(x) = ' + a + 'x ' + sign(b) + ' and g(x) = x². Find gf(' + neg(x) + ').', y * y, ['Work from the inside: f(' + neg(x) + ') = ' + neg(y) + '.', 'g(' + neg(y) + ') = ' + y * y + '.']);
    }, HIGHER],
    ['quadnth', 'Quadratic sequences', function () {
      var a = R(1, 4), b = R(-4, 5) || 1, c = R(-5, 9) || 2, t = function (k) { return a * k * k + b * k + c; }, k = R(8, 15);
      return Q('A quadratic sequence starts ' + [1, 2, 3, 4, 5].map(t).map(neg).join(', ') + '. Find term ' + k + '.', t(k), ['The second difference is ' + 2 * a + ', so the rule starts with ' + (a === 1 ? '' : a) + 'n².', 'Take that away from each term to find the rest: ' + (b === 1 ? '' : b === -1 ? '−' : neg(b)) + 'n ' + sign(c) + '.', 'Put n = ' + k + ': ' + neg(t(k)) + '.']);
    }, HIGHER],
    ['gradient', 'Gradient between two points', function () {
      var m = P([-4, -3, -2, -1, -0.5, 0.5, 1, 2, 3, 4]), dx = R(1, 4) * 2, x = R(-5, 5), y = R(-6, 8);
      return Q('Find the gradient of the line through (' + neg(x) + ', ' + neg(y) + ') and (' + neg(x + dx) + ', ' + neg(y + m * dx) + ').', m, ['Change in y: ' + neg(m * dx) + '. Change in x: ' + dx + '.', neg(m * dx) + ' ÷ ' + dx + ' = ' + neg(m) + '.']);
    }],
    ['line', 'Equation of a line', function () {
      var m = P([-3, -2, 2, 3, 4, 5]), c = R(-9, 9) || 3, x = R(1, 6), par = Math.random() < 0.5, other = c + R(1, 6) || c + 7;
      return Q(par ? 'A line is parallel to y = ' + neg(m) + 'x ' + sign(other) + ' and passes through (' + x + ', ' + neg(m * x + c) + '). Its equation is y = mx + c. What is c?' : 'A line has gradient ' + neg(m) + ' and passes through (' + x + ', ' + neg(m * x + c) + '). Its equation is y = mx + c. What is c?', c, [(par ? 'Parallel lines have the same gradient, so m = ' : 'm = ') + neg(m) + '.', neg(m * x + c) + ' = ' + neg(m) + ' × ' + x + ' + c.', 'c = ' + neg(c) + '.']);
    }],
    ['proportion', 'Direct and inverse proportion', function () {
      var k = R(2, 9), x = R(2, 6), z = R(7, 12), inv = Math.random() < 0.5;
      if (inv) { k = x * z * R(1, 4); return Q('y is inversely proportional to x. When x = ' + x + ', y = ' + k / x + '. Find y when x = ' + z + '.', k / z, ['y = k ÷ x, so k = ' + x + ' × ' + k / x + ' = ' + k + '.', k + ' ÷ ' + z + ' = ' + n(k / z) + '.']); }
      return Q('y is directly proportional to x. When x = ' + x + ', y = ' + k * x + '. Find y when x = ' + z + '.', k * z, ['y = kx, so k = ' + k * x + ' ÷ ' + x + ' = ' + k + '.', k + ' × ' + z + ' = ' + k * z + '.']);
    }],
    ['compound', 'Compound growth and decay', function () {
      var p = R(4, 60) * 100, r = P([2, 3, 4, 5, 10, 12, 15]), y = R(2, 5), up = Math.random() < 0.5, m = up ? 1 + r / 100 : 1 - r / 100;
      return QR((up ? '£' + group(p) + ' is invested at ' + r + '% compound interest a year. What is it worth' : 'A car worth £' + group(p) + ' loses ' + r + '% of its value each year. What is it worth') + ' after ' + y + ' years, to the nearest penny?', p * Math.pow(m, y), 2, ['Multiplier: ' + n(m) + '.', p + ' × ' + n(m) + ' to the power ' + y + ' = £' + dp(p * Math.pow(m, y), 2).toFixed(2) + '.'], 0.011);
    }],
    ['sdt', 'Speed, distance and time', function () {
      var mins = P([15, 20, 30, 40, 45, 75, 90, 100, 150]), v = R(2, 9) * 12, d = v * mins / 60, find = P(['s', 'd', 't']);
      if (find === 's') return Q('A car travels ' + n(d) + ' km in ' + mins + ' minutes. What is its average speed in km/h?', v, ['Change the time to hours: ' + mins + ' ÷ 60.', n(d) + ' ÷ (' + mins + ' ÷ 60) = ' + v + '.']);
      if (find === 'd') return Q('A train travels at ' + v + ' km/h for ' + mins + ' minutes. How many kilometres does it travel?', d, ['Change the time to hours: ' + mins + ' ÷ 60.', v + ' × ' + mins + ' ÷ 60 = ' + n(d) + '.']);
      return Q('How many minutes does it take to travel ' + n(d) + ' km at ' + v + ' km/h?', mins, ['Time in hours = ' + n(d) + ' ÷ ' + v + '.', 'Multiply by 60 to get minutes: ' + mins + '.']);
    }],
    ['pressure', 'Pressure and density', function () {
      var a = R(2, 20), p = R(2, 60) * 5, d = R(12, 90) / 10, v = R(2, 40) * 10;
      return Math.random() < 0.5 ? Q('A force of ' + a * p + ' N acts on an area of ' + a + ' m². What is the pressure in N/m²?', p, ['pressure = force ÷ area.', a * p + ' ÷ ' + a + ' = ' + p + '.']) : Q('A metal has a density of ' + d + ' g/cm³. What is the mass in grams of ' + v + ' cm³ of it?', d * v, ['mass = density × volume.', d + ' × ' + v + ' = ' + n(d * v) + '.']);
    }],
    ['polygon', 'Angles in polygons', function () {
      var s = P([5, 6, 8, 9, 10, 12, 15, 18, 20]), ext = 360 / s, kind = R(1, 3);
      if (kind === 1) return Q('What is the sum of the interior angles of a polygon with ' + s + ' sides, in degrees?', (s - 2) * 180, ['It splits into ' + (s - 2) + ' triangles.', (s - 2) + ' × 180 = ' + (s - 2) * 180 + '.']);
      if (kind === 2) return Q('What is the size of one interior angle of a regular polygon with ' + s + ' sides, in degrees?', 180 - ext, ['Exterior angle = 360 ÷ ' + s + ' = ' + ext + '°.', '180 − ' + ext + ' = ' + (180 - ext) + '.']);
      return Q('Each exterior angle of a regular polygon is ' + ext + '°. How many sides does it have?', s, ['Exterior angles add up to 360°.', '360 ÷ ' + ext + ' = ' + s + '.']);
    }],
    ['volume', 'Volume', function () {
      var r = R(2, 9), hh = R(3, 15), kind = P(['cylinder', 'cone', 'sphere', 'prism']);
      if (kind === 'prism') { var b = R(2, 12) * 2, t = R(3, 10); return Q('A prism has a triangular end with base ' + b + ' cm and height ' + t + ' cm. The prism is ' + hh + ' cm long. What is its volume in cm³?', b * t / 2 * hh, ['Area of the end: ½ × ' + b + ' × ' + t + ' = ' + b * t / 2 + '.', b * t / 2 + ' × ' + hh + ' = ' + b * t / 2 * hh + '.']); }
      var v = kind === 'cylinder' ? Math.PI * r * r * hh : kind === 'cone' ? Math.PI * r * r * hh / 3 : 4 / 3 * Math.PI * r * r * r;
      return QR('Find the volume in cm³ of a ' + kind + ' with radius ' + r + ' cm' + (kind === 'sphere' ? '' : ' and height ' + hh + ' cm') + ', to 1 decimal place.', v, 1, [kind === 'cylinder' ? 'V = πr²h.' : kind === 'cone' ? 'V = ⅓πr²h.' : 'V = 4/3 × πr³.', 'Answer: ' + dp(v, 1).toFixed(1) + '.']);
    }],
    ['sector', 'Arcs and sectors', function () {
      var r = R(3, 14), a = P([30, 45, 60, 72, 80, 100, 120, 135, 150]), arc = Math.random() < 0.5, v = a / 360 * (arc ? 2 * Math.PI * r : Math.PI * r * r);
      return QR('A sector has radius ' + r + ' cm and angle ' + a + '°. Find its ' + (arc ? 'arc length in cm' : 'area in cm²') + ', to 1 decimal place.', v, 1, ['It is ' + a + '/360 of a circle.', a + '/360 × ' + (arc ? '2 × π × ' + r : 'π × ' + r + '²') + ' = ' + dp(v, 1).toFixed(1) + '.']);
    }],
    ['similar', 'Similar shapes', function () {
      var k = P([2, 3, 4, 5]), a = R(3, 20), vol = Math.random() < 0.5, l = R(2, 6);
      return Q('Two similar solids have lengths of ' + l + ' cm and ' + l * k + ' cm. The ' + (vol ? 'volume' : 'surface area') + ' of the smaller one is ' + a + (vol ? ' cm³' : ' cm²') + '. What is the ' + (vol ? 'volume' : 'surface area') + ' of the larger one?', a * Math.pow(k, vol ? 3 : 2), ['Length scale factor: ' + k + '.', (vol ? 'Volume' : 'Area') + ' scale factor: ' + k + (vol ? '³' : '²') + ' = ' + Math.pow(k, vol ? 3 : 2) + '.', a + ' × ' + Math.pow(k, vol ? 3 : 2) + ' = ' + a * Math.pow(k, vol ? 3 : 2) + '.']);
    }, HIGHER],
    ['sinrule', 'Sine rule and cosine rule', function () {
      var A = R(35, 80), B = R(35, 80), a = R(5, 18), b = R(5, 18), kind = R(1, 3), v;
      if (kind === 1) { v = a * sin(B) / sin(A); return QR('In triangle ABC, angle A = ' + A + '°, angle B = ' + B + '° and a = ' + a + ' cm. Find b in cm, to 1 decimal place. (Side a is opposite angle A.)', v, 1, ['b ÷ sin B = a ÷ sin A.', 'b = ' + a + ' × sin ' + B + '° ÷ sin ' + A + '° = ' + dp(v, 1).toFixed(1) + '.']); }
      if (kind === 2) { v = Math.sqrt(a * a + b * b - 2 * a * b * cos(A)); return QR('Two sides of a triangle are ' + a + ' cm and ' + b + ' cm. The angle between them is ' + A + '°. Find the third side in cm, to 1 decimal place.', v, 1, ['a² = b² + c² − 2bc cos A.', '√(' + a * a + ' + ' + b * b + ' − 2 × ' + a + ' × ' + b + ' × cos ' + A + '°) = ' + dp(v, 1).toFixed(1) + '.']); }
      v = 0.5 * a * b * sin(A); return QR('Two sides of a triangle are ' + a + ' cm and ' + b + ' cm. The angle between them is ' + A + '°. Find its area in cm², to 1 decimal place.', v, 1, ['Area = ½ab sin C.', '½ × ' + a + ' × ' + b + ' × sin ' + A + '° = ' + dp(v, 1).toFixed(1) + '.']);
    }, HIGHER],
    ['circlerules', 'Circle theorems', function () {
      var a = R(25, 85), kind = R(1, 4);
      if (kind === 1) return Q('An angle at the circumference of a circle is ' + a + '°. What is the angle at the centre that stands on the same arc?', 2 * a, ['The angle at the centre is twice the angle at the circumference.', '2 × ' + a + ' = ' + 2 * a + '.']);
      if (kind === 2) return Q('ABCD is a cyclic quadrilateral. Angle A is ' + a + '°. What is angle C?', 180 - a, ['Opposite angles of a cyclic quadrilateral add up to 180°.', '180 − ' + a + ' = ' + (180 - a) + '.']);
      if (kind === 3) return Q('AB is a diameter of a circle and C is a point on the circumference. Angle CAB is ' + a + '°. What is angle CBA?', 90 - a, ['The angle in a semicircle is 90°.', '90 − ' + a + ' = ' + (90 - a) + '.']);
      return Q('Tangents from P touch a circle, centre O, at A and B. Angle APB is ' + a + '°. What is angle AOB?', 180 - a, ['A radius meets a tangent at 90°, so OAPB has two right angles.', '360 − 90 − 90 − ' + a + ' = ' + (180 - a) + '.']);
    }, HIGHER],
    ['vector', 'Column vectors', function () {
      var a = [R(-6, 8), R(-6, 8)], b = [R(-6, 8), R(-6, 8)], p = R(2, 4), q = P([-3, -2, 2, 3]), i = R(0, 1);
      return Q('a = (' + a.map(neg).join(', ') + ') and b = (' + b.map(neg).join(', ') + ') are column vectors, written top number first. What is the ' + (i ? 'bottom' : 'top') + ' number of ' + p + 'a ' + (q < 0 ? '− ' + -q : '+ ' + q) + 'b?', p * a[i] + q * b[i], [p + ' × ' + neg(a[i]) + ' = ' + neg(p * a[i]) + ' and ' + neg(q) + ' × ' + neg(b[i]) + ' = ' + neg(q * b[i]) + '.', 'Add them: ' + neg(p * a[i] + q * b[i]) + '.']);
    }],
    ['expected', 'Expected results', function () {
      var p = P([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6]), t = R(2, 25) * 20;
      return Q('The probability that a biased spinner lands on red is ' + p + '. It is spun ' + t + ' times. About how many reds would you expect?', p * t, ['Expected number = probability × number of trials.', p + ' × ' + t + ' = ' + n(p * t) + '.']);
    }],
    ['tablemean', 'Mean from a frequency table', function () {
      var v = [0, 1, 2, 3], f, t, s; do { f = v.map(function () { return R(1, 9); }); t = f.reduce(function (a, b) { return a + b; }); s = v.reduce(function (a, x, i) { return a + x * f[i]; }, 0); } while (s * 100 % t);
      return Q('Number of pets: ' + v.join(', ') + '. Frequency: ' + f.join(', ') + '. Work out the mean number of pets.', s / t, ['Multiply each value by its frequency and add: ' + s + '.', 'Divide by the total frequency: ' + s + ' ÷ ' + t + ' = ' + n(s / t) + '.']);
    }]
  ];

  var AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, Ca: 40, Cu: 63.5, Fe: 56 };
  var science = [
    ['masschange', 'Percentage change in mass', function () {
      var m = R(20, 60) / 10, c = P([-24, -18, -15, -12, -10, -8, -5, 5, 8, 10, 12, 15, 20]), e = m * (1 + c / 100);
      return QR('A potato cylinder has a mass of ' + m.toFixed(1) + ' g. After an hour in sugar solution it is ' + e.toFixed(3) + ' g. What is the percentage change in mass? Give a loss as a negative number.', c, 0, ['Change = ' + e.toFixed(3) + ' − ' + m.toFixed(1) + ' = ' + n(e - m) + ' g.', 'Divide by the starting mass and multiply by 100: ' + c + '%.']);
    }],
    ['cross', 'Genetic crosses', function () {
      var k = P([['Bb', 'Bb', 25, 'bb'], ['Bb', 'bb', 50, 'bb'], ['BB', 'bb', 100, 'Bb'], ['Bb', 'BB', 50, 'Bb'], ['Bb', 'Bb', 50, 'Bb'], ['Bb', 'bb', 50, 'Bb']]);
      return Q('Two parents have the genotypes ' + k[0] + ' and ' + k[1] + '. What percentage of their offspring would you expect to be ' + k[3] + '?', k[2], ['Draw a Punnett square with ' + k[0].split('').join(' and ') + ' along one side and ' + k[1].split('').join(' and ') + ' along the other.', k[2] / 25 + ' of the 4 boxes ' + (k[2] === 25 ? 'is ' : 'are ') + k[3] + ', which is ' + k[2] + '%.']);
    }],
    ['quadrat', 'Estimating a population', function () {
      var q = P([0.25, 0.5, 1]), m = R(2, 14) / 2, w = R(2, 9) * 5, l = R(2, 9) * 10;
      return Q('A field is ' + l + ' m by ' + w + ' m. The mean number of clover plants in a ' + q + ' m² quadrat is ' + m + '. Estimate the number of clover plants in the field.', l * w / q * m, ['Area of the field: ' + l * w + ' m².', 'Quadrats that would fit: ' + l * w + ' ÷ ' + q + ' = ' + l * w / q + '.', l * w / q + ' × ' + m + ' = ' + l * w / q * m + '.']);
    }],
    ['particles', 'Protons, neutrons and electrons', function () {
      var e = P([['lithium', 3, 7], ['carbon', 6, 12], ['carbon', 6, 14], ['oxygen', 8, 16], ['fluorine', 9, 19], ['sodium', 11, 23], ['aluminium', 13, 27], ['chlorine', 17, 35], ['chlorine', 17, 37], ['potassium', 19, 39], ['iron', 26, 56]]), what = R(1, 3), ion = { lithium: 1, sodium: 1, potassium: 1, fluorine: -1, chlorine: -1, oxygen: -2, aluminium: 3 }[e[0]];
      if (what === 3 && ion) return Q('An ion of ' + e[0] + ' has a charge of ' + Math.abs(ion) + (ion > 0 ? '+' : '−') + '. The atomic number is ' + e[1] + '. How many electrons does the ion have?', e[1] - ion, ['The atom has ' + e[1] + ' electrons.', ion > 0 ? 'It has lost ' + ion + '.' : 'It has gained ' + -ion + '.', 'So the ion has ' + (e[1] - ion) + '.']);
      return Q('An atom of ' + e[0] + ' has atomic number ' + e[1] + ' and mass number ' + e[2] + '. How many ' + (what === 1 ? 'neutrons' : 'electrons') + ' does it have?', what === 1 ? e[2] - e[1] : e[1], what === 1 ? ['neutrons = mass number − atomic number.', e[2] + ' − ' + e[1] + ' = ' + (e[2] - e[1]) + '.'] : ['An atom has as many electrons as protons.', 'The atomic number is ' + e[1] + '.']);
    }],
    ['mr', 'Relative formula mass', function () {
      var f = P([['H₂O', { H: 2, O: 1 }], ['CO₂', { C: 1, O: 2 }], ['CH₄', { C: 1, H: 4 }], ['NH₃', { N: 1, H: 3 }], ['CaCO₃', { Ca: 1, C: 1, O: 3 }], ['MgO', { Mg: 1, O: 1 }], ['MgCl₂', { Mg: 1, Cl: 2 }], ['H₂SO₄', { H: 2, S: 1, O: 4 }], ['NaOH', { Na: 1, O: 1, H: 1 }], ['Ca(OH)₂', { Ca: 1, O: 2, H: 2 }], ['CuSO₄', { Cu: 1, S: 1, O: 4 }], ['Fe₂O₃', { Fe: 2, O: 3 }], ['Mg(NO₃)₂', { Mg: 1, N: 2, O: 6 }]]), els = Object.keys(f[1]), t = els.reduce(function (a, e) { return a + AR[e] * f[1][e]; }, 0);
      return Q('Find the relative formula mass of ' + f[0] + '. (' + els.map(function (e) { return e + ' = ' + AR[e]; }).join(', ') + '.)', t, [els.map(function (e) { return f[1][e] + ' × ' + AR[e]; }).join(' + ') + '.', '= ' + t + '.']);
    }],
    ['concentration', 'Concentration', function () {
      var c = R(2, 40) * 2, v = P([100, 200, 250, 500]), m = c * v / 1000;
      return Math.random() < 0.6 ? Q(n(m) + ' g of salt is dissolved to make ' + v + ' cm³ of solution. What is the concentration in g/dm³?', c, [v + ' cm³ = ' + v / 1000 + ' dm³.', n(m) + ' ÷ ' + v / 1000 + ' = ' + c + '.']) : Q('A solution has a concentration of ' + c + ' g/dm³. What mass of solute in grams is in ' + v + ' cm³?', m, [v + ' cm³ = ' + v / 1000 + ' dm³.', c + ' × ' + v / 1000 + ' = ' + n(m) + '.']);
    }],
    ['bond', 'Bond energies', function () {
      var k = P([['H₂ + Cl₂ → 2HCl', [['H to H', 436, 1], ['Cl to Cl', 243, 1]], [['H to Cl', 432, 2]]], ['H₂ + Br₂ → 2HBr', [['H to H', 436, 1], ['Br to Br', 193, 1]], [['H to Br', 366, 2]]], ['N₂ + 3H₂ → 2NH₃', [['N to N triple bond', 945, 1], ['H to H', 436, 3]], [['N to H', 391, 6]]], ['2H₂ + O₂ → 2H₂O', [['H to H', 436, 2], ['O to O double bond', 498, 1]], [['O to H', 464, 4]]]]);
      function sum(a) { return a.reduce(function (t, x) { return t + x[1] * x[2]; }, 0); }
      function list(a) { return a.map(function (x) { return x[2] + ' × ' + x[1]; }).join(' + '); }
      var i = sum(k[1]), o = sum(k[2]);
      return Q(k[0] + '. Bond energies in kJ/mol: ' + k[1].concat(k[2]).map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') + '. Find the overall energy change in kJ/mol. Give an exothermic change as a negative number.', i - o, ['Breaking: ' + list(k[1]) + ' = ' + i + '.', 'Making: ' + list(k[2]) + ' = ' + o + '.', i + ' − ' + o + ' = ' + neg(i - o) + '.']);
    }, HIGHER],
    ['rate', 'Rate of reaction', function () {
      var r = R(3, 40) / 10, t = R(2, 12) * 5;
      return Q(n(r * t) + ' cm³ of gas is collected in ' + t + ' seconds. What is the mean rate of reaction in cm³/s?', r, ['rate = amount of product ÷ time.', n(r * t) + ' ÷ ' + t + ' = ' + r + '.']);
    }],
    ['alkane', 'Formulae of hydrocarbons', function () {
      var c = R(2, 20), kind = R(1, 2), s = R(2, 4);
      if (kind === 1) return Q('An alkane has ' + c + ' carbon atoms. How many hydrogen atoms does it have?', 2 * c + 2, ['Alkanes follow the formula CnH2n+2.', '2 × ' + c + ' + 2 = ' + (2 * c + 2) + '.']);
      c = R(8, 16); return Q('An alkane with ' + c + ' carbon atoms and ' + (2 * c + 2) + ' hydrogen atoms is cracked. One product is an alkene with ' + s + ' carbon atoms and ' + 2 * s + ' hydrogen atoms. The other is an alkane. How many carbon atoms does it have?', c - s, ['No atoms are lost.', c + ' − ' + s + ' = ' + (c - s) + '.']);
    }],
    ['rf', 'Rf values', function () {
      var s = R(4, 20) / 2, r = P([0.2, 0.25, 0.3, 0.4, 0.45, 0.6, 0.7, 0.75, 0.8]);
      return Q('In chromatography the solvent moves ' + s + ' cm and a spot moves ' + n(s * r) + ' cm. What is the Rf value of the spot?', r, ['Rf = distance moved by the spot ÷ distance moved by the solvent.', n(s * r) + ' ÷ ' + s + ' = ' + r + '.']);
    }],
    ['efficiency', 'Efficiency', function () {
      var t = R(2, 40) * 100, p = P([15, 20, 25, 30, 40, 60, 75, 80, 90]);
      return Math.random() < 0.6 ? Q('A device is supplied with ' + group(t) + ' J and usefully transfers ' + group(t * p / 100) + ' J. What is its efficiency as a percentage?', p, ['efficiency = useful output ÷ total input.', t * p / 100 + ' ÷ ' + t + ' × 100 = ' + p + '.']) : Q('A motor is ' + p + '% efficient. It is supplied with ' + group(t) + ' J. How many joules are wasted?', t - t * p / 100, ['Useful: ' + p / 100 + ' × ' + t + ' = ' + t * p / 100 + ' J.', 'Wasted: ' + t + ' − ' + t * p / 100 + ' = ' + (t - t * p / 100) + ' J.']);
    }],
    ['shc', 'Specific heat capacity', function () {
      var m = P([['water', 4200], ['aluminium', 900], ['copper', 385], ['iron', 450]]), k = R(1, 10) / 2, t = R(2, 16) * 5;
      return Q('How many joules are needed to heat ' + k + ' kg of ' + m[0] + ' by ' + t + ' °C? (Specific heat capacity: ' + group(m[1]) + ' J/kg °C.)', k * m[1] * t, ['energy = mass × specific heat capacity × temperature change.', k + ' × ' + m[1] + ' × ' + t + ' = ' + k * m[1] * t + '.']);
    }],
    ['charge', 'Charge, current and time', function () {
      var i = R(1, 24) / 4, t = R(1, 10) * (Math.random() < 0.5 ? 60 : 10), q = i * t;
      return Math.random() < 0.5 ? Q('A current of ' + i + ' A flows for ' + (t % 60 ? t + ' s' : t / 60 + ' min') + '. How much charge flows, in coulombs?', q, ['charge = current × time, with the time in seconds.', i + ' × ' + t + ' = ' + n(q) + '.']) : Q(n(q) + ' C of charge flows in ' + t + ' s. What is the current in amps?', i, ['current = charge ÷ time.', n(q) + ' ÷ ' + t + ' = ' + i + '.']);
    }],
    ['epower', 'Electrical power', function () {
      var i = R(2, 26) / 2, r = R(2, 30);
      return Math.random() < 0.6 ? Q('An appliance works on 230 V and draws ' + i + ' A. What is its power in watts?', 230 * i, ['power = potential difference × current.', '230 × ' + i + ' = ' + 230 * i + '.']) : Q('A current of ' + i + ' A flows through a ' + r + ' Ω resistor. What is the power in watts?', i * i * r, ['power = current² × resistance.', i + '² × ' + r + ' = ' + n(i * i * r) + '.']);
    }],
    ['latent', 'Specific latent heat', function () {
      var ice = Math.random() < 0.5, m = R(1, 20) / 10, l = ice ? 334000 : 2260000;
      return Q('How many joules are needed to ' + (ice ? 'melt ' : 'boil away ') + m + ' kg of ' + (ice ? 'ice at 0 °C' : 'water at 100 °C') + '? (Specific latent heat: ' + group(l) + ' J/kg.)', Math.round(m * l), ['energy = mass × specific latent heat.', m + ' × ' + group(l) + ' = ' + group(Math.round(m * l)) + '.']);
    }],
    ['halflife', 'Half-life', function () {
      var h = R(2, 15), k = R(2, 5), e = R(2, 12) * 5, find = R(1, 3), s = e * Math.pow(2, k);
      if (find === 1) return Q('A source has an activity of ' + group(s) + ' Bq and a half-life of ' + h + ' hours. What is its activity after ' + h * k + ' hours, in Bq?', e, [h * k + ' ÷ ' + h + ' = ' + k + ' half-lives.', 'Halve ' + s + ' ' + k + ' times: ' + e + '.']);
      if (find === 2) return Q('The activity of a source falls from ' + group(s) + ' Bq to ' + e + ' Bq in ' + h * k + ' hours. What is its half-life in hours?', h, ['Count the halvings: ' + k + '.', h * k + ' ÷ ' + k + ' = ' + h + '.']);
      return Q('A source has a half-life of ' + h + ' days. How many days does it take for its activity to fall from ' + group(s) + ' Bq to ' + e + ' Bq?', h * k, ['Count the halvings: ' + k + '.', k + ' × ' + h + ' = ' + h * k + '.']);
    }],
    ['work', 'Work done', function () {
      var f = R(2, 60) * 5, d = R(2, 30);
      return Math.random() < 0.6 ? Q('A force of ' + f + ' N moves a box ' + d + ' m in the direction of the force. How much work is done, in joules?', f * d, ['work done = force × distance.', f + ' × ' + d + ' = ' + f * d + '.']) : Q(group(f * d) + ' J of work is done in moving a box ' + d + ' m. What force was used, in newtons?', f, ['force = work done ÷ distance.', f * d + ' ÷ ' + d + ' = ' + f + '.']);
    }],
    ['spring', 'Springs', function () {
      var k = R(4, 40) * 5, e = R(2, 20) / 100;
      return Math.random() < 0.5 ? Q('A spring has a spring constant of ' + k + ' N/m. What force in newtons stretches it by ' + n(e * 100) + ' cm?', k * e, ['Change the extension to metres: ' + e + ' m.', 'force = spring constant × extension = ' + k + ' × ' + e + ' = ' + n(k * e) + '.']) : Q('A force of ' + n(k * e) + ' N stretches a spring by ' + e + ' m. What is the spring constant in N/m?', k, ['spring constant = force ÷ extension.', n(k * e) + ' ÷ ' + e + ' = ' + k + '.']);
    }],
    ['motion', 'Motion with v² − u² = 2as', function () {
      var a = R(1, 6), u = P([0, 0, 2, 4, 5]), s = R(2, 30), v2 = u * u + 2 * a * s, r = Math.sqrt(v2);
      if (r === Math.floor(r)) return Q('A car starts at ' + u + ' m/s and accelerates at ' + a + ' m/s² for ' + s + ' m. What is its final velocity in m/s?', r, ['v² = u² + 2as.', 'v² = ' + u * u + ' + 2 × ' + a + ' × ' + s + ' = ' + v2 + '.', 'v = ' + r + '.']);
      return QR('A car starts at ' + u + ' m/s and accelerates at ' + a + ' m/s² for ' + s + ' m. What is its final velocity in m/s, to 1 decimal place?', r, 1, ['v² = u² + 2as.', 'v² = ' + u * u + ' + 2 × ' + a + ' × ' + s + ' = ' + v2 + '.', 'v = ' + dp(r, 1).toFixed(1) + '.']);
    }],
    ['momentum', 'Momentum', function () {
      var m = R(1, 9), v = R(2, 12), m2 = R(1, 9), join = Math.random() < 0.5;
      return join ? QR((m === 8 ? 'An ' : 'A ') + m + ' kg trolley moving at ' + v + ' m/s hits a still ' + m2 + ' kg trolley. They stick together. What is their speed in m/s, to 1 decimal place?', m * v / (m + m2), 1, ['Momentum before: ' + m + ' × ' + v + ' = ' + m * v + ' kg m/s.', 'Total mass: ' + (m + m2) + ' kg.', m * v + ' ÷ ' + (m + m2) + ' = ' + dp(m * v / (m + m2), 1).toFixed(1) + '.']) : Q('What is the momentum of a ' + m * 100 + ' kg car moving at ' + v + ' m/s, in kg m/s?', m * 100 * v, ['momentum = mass × velocity.', m * 100 + ' × ' + v + ' = ' + m * 100 * v + '.']);
    }, HIGHER],
    ['wireforce', 'Force on a wire', function () {
      var b = R(1, 6) / 10, i = R(2, 16) / 2, l = P([0.2, 0.4, 0.5, 0.6, 0.8, 1.2]);
      return Q('A wire ' + l + ' m long carries ' + i + ' A at right angles to a magnetic field of ' + b + ' T. What is the force on it, in newtons?', b * i * l, ['force = magnetic flux density × current × length.', b + ' × ' + i + ' × ' + l + ' = ' + n(b * i * l) + '.']);
    }, HIGHER]
  ];
  root.GQGym.maths = root.GQGym.maths.concat(maths);
  root.GQGym['combined-science'] = root.GQGym['combined-science'].concat(science);
})(typeof window !== 'undefined' ? window : globalThis);
