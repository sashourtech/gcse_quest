/* Maths course: original lessons written for this app, matched to AQA GCSE Mathematics 8300 topic areas.
   Each lesson: key points, one worked example, flashcards and three questions.
   In every question the FIRST option is the correct one; the app shuffles them on screen. */
(function (root) {
  'use strict';
  var units = [];
  function unit(stage, name) { units.push({ stage: stage, name: name, lessons: [] }); }
  function lesson(id, title, points, example, cards, questions) {
    units[units.length - 1].lessons.push({
      id: 'maths-' + id, title: title, points: points, example: { q: example[0], steps: example.slice(1) },
      cards: cards.map(function (c, i) { return { id: 'maths-' + id + '-c' + (i + 1), subject: 'maths', front: c[0], back: c[1] }; }),
      questions: questions.map(function (q, i) { return { id: 'maths-' + id + '-q' + (i + 1), subject: 'maths', q: q[0], options: q[1], answer: 0, why: q[2] }; })
    });
  }

  unit('Year 9', 'Term 1: Graphs and standard form');
  lesson('linear', 'Straight-line graphs', [
    'A straight line can be written y = mx + c. m is the gradient and c is where it crosses the y-axis.',
    'Gradient = change in y ÷ change in x. A line sloping down has a negative gradient.',
    'Parallel lines have the same gradient. Perpendicular gradients multiply to -1 (Higher).'
  ], ['Find the line through (1, 3) and (4, 12).', 'Gradient = (12 - 3) ÷ (4 - 1) = 3.', 'Put (1, 3) into y = 3x + c: 3 = 3 + c, so c = 0.', 'The line is y = 3x.'],
  [['In y = mx + c, what is m?', 'The gradient.'], ['In y = mx + c, what is c?', 'The y-intercept.'], ['How do you find a gradient from two points?', 'Change in y divided by change in x.']], [
    ['What is the gradient of y = 7 - 2x?', ['-2', '7', '2', '-7'], 'The number multiplying x is -2.'],
    ['Which line is parallel to y = 4x + 1?', ['y = 4x - 6', 'y = -4x + 1', 'y = x + 4', 'y = 0.25x + 1'], 'Parallel lines share the gradient 4.'],
    ['A line passes through (0, -1) and (2, 5). What is its equation?', ['y = 3x - 1', 'y = 2x - 1', 'y = 3x + 5', 'y = -x + 3'], 'Gradient 6 ÷ 2 = 3 and the intercept is -1.']]);
  lesson('standard-form', 'Standard form', [
    'Standard form is A × 10ⁿ where 1 ≤ A < 10 and n is a whole number.',
    'Large numbers have a positive power. Numbers between 0 and 1 have a negative power.',
    'To multiply, multiply the A parts and add the powers. Then check A is still between 1 and 10.'
  ], ['Work out (3 × 10⁴) × (5 × 10³).', '3 × 5 = 15 and 10⁴ × 10³ = 10⁷.', '15 × 10⁷ is not standard form because 15 is not below 10.', 'Answer: 1.5 × 10⁸.'],
  [['What range must A be in for A × 10ⁿ?', 'At least 1 and less than 10.'], ['Write 0.004 in standard form.', '4 × 10⁻³.'], ['How do you multiply powers of 10?', 'Add the powers.']], [
    ['Write 52 000 in standard form.', ['5.2 × 10⁴', '52 × 10³', '5.2 × 10³', '0.52 × 10⁵'], 'A must be between 1 and 10.'],
    ['What is 6.1 × 10⁻² as an ordinary number?', ['0.061', '0.0061', '610', '0.61'], 'Move the digits two places smaller.'],
    ['Work out (8 × 10⁶) ÷ (2 × 10⁻²).', ['4 × 10⁸', '4 × 10⁴', '6 × 10⁸', '4 × 10⁻¹²'], '8 ÷ 2 = 4 and 6 - (-2) = 8.']]);

  unit('Year 9', 'Term 2: Algebraic expressions');
  lesson('sequences', 'Sequences and the nth term', [
    'A linear sequence goes up or down by the same amount each time.',
    'nth term = (common difference) × n + (the term before the first).',
    'A quadratic sequence has a constant second difference. Half of it is the number in front of n² (Higher).'
  ], ['Find the nth term of 5, 8, 11, 14.', 'The difference is 3, so start with 3n.', '3n gives 3, 6, 9, 12. Each real term is 2 more.', 'nth term = 3n + 2.'],
  [['What makes a sequence linear?', 'A constant difference between terms.'], ['Second difference is 6. What is the n² coefficient?', '3.'], ['Name the first five square numbers.', '1, 4, 9, 16, 25.']], [
    ['What is the nth term of 7, 12, 17, 22?', ['5n + 2', '5n + 7', '7n + 5', 'n + 5'], 'Difference 5, and 7 - 5 = 2.'],
    ['Is 100 a term of 3n + 1?', ['Yes, the 33rd term', 'No', 'Yes, the 34th term', 'Yes, the 99th term'], '3n + 1 = 100 gives n = 33.'],
    ['What is the nth term of 3, 8, 15, 24?', ['n² + 2n', 'n² + 2', '2n² + 1', '5n - 2'], 'Second difference 2 gives n², and the leftovers are 2, 4, 6, 8.']]);
  lesson('expanding', 'Expanding and factorising', [
    'Expanding removes brackets. With two brackets, multiply every term in one by every term in the other.',
    'Factorising puts brackets back. Always take out common factors first.',
    'For x² + bx + c, find two numbers that multiply to c and add to b.'
  ], ['Factorise x² - x - 12.', 'Find two numbers that multiply to -12 and add to -1.', 'They are -4 and 3.', 'Answer: (x - 4)(x + 3).'],
  [['Expand (a + b)².', 'a² + 2ab + b².'], ['Factorise a² - b².', '(a - b)(a + b), the difference of two squares.'], ['To factorise x² + bx + c you need two numbers that...', 'multiply to c and add to b.']], [
    ['Expand (x + 4)(x - 3).', ['x² + x - 12', 'x² - 12', 'x² + 7x - 12', 'x² - x - 12'], '4x - 3x = x.'],
    ['Factorise x² - 49.', ['(x - 7)(x + 7)', '(x - 7)²', 'x(x - 49)', '(x + 7)²'], 'It is a difference of two squares.'],
    ['Factorise 2x² + 7x + 3.', ['(2x + 1)(x + 3)', '(2x + 3)(x + 1)', '2(x + 3)(x + 1)', '(2x + 7)(x + 3)'], 'Expanding gives 2x² + 6x + x + 3.']]);
  lesson('indices', 'Laws of indices', [
    'Same base: multiply by adding powers, divide by subtracting powers.',
    'A power of a power: multiply the powers. Anything non-zero to the power 0 is 1.',
    'A negative power means reciprocal. A fractional power means a root (Higher).'
  ], ['Work out 27^(2/3).', 'The denominator 3 means cube root: ∛27 = 3.', 'The numerator 2 means square: 3² = 9.', 'Answer: 9.'],
  [['aᵐ × aⁿ = ?', 'aᵐ⁺ⁿ.'], ['What is a⁰ (a ≠ 0)?', '1.'], ['What is a⁻ⁿ?', '1 ÷ aⁿ.'], ['What is a^(1/2)?', 'The square root of a.']], [
    ['Simplify x⁵ × x³ ÷ x².', ['x⁶', 'x¹³', 'x¹⁰', 'x³'], '5 + 3 - 2 = 6.'],
    ['What is 5⁻²?', ['1/25', '-25', '-10', '1/10'], 'Reciprocal of 5².'],
    ['What is 16^(3/4)?', ['8', '12', '64', '6'], 'Fourth root of 16 is 2, and 2³ = 8.']]);

  unit('Year 9', 'Term 3: Geometry 1');
  lesson('angles', 'Angles and polygons', [
    'Angles on a line add to 180°, around a point 360°, in a triangle 180°.',
    'With parallel lines: alternate angles are equal, corresponding angles are equal, co-interior angles add to 180°.',
    'Exterior angles of any polygon add to 360°. Interior sum = (n - 2) × 180°.'
  ], ['A regular polygon has interior angle 150°. How many sides?', 'Exterior angle = 180 - 150 = 30°.', 'Sides = 360 ÷ 30.', 'Answer: 12 sides.'],
  [['Sum of exterior angles of a polygon?', '360°.'], ['Interior angle sum of an n-sided polygon?', '(n - 2) × 180°.'], ['What do co-interior angles add to?', '180°.']], [
    ['What is the interior angle sum of a hexagon?', ['720°', '540°', '1080°', '360°'], '4 × 180 = 720.'],
    ['Each exterior angle of a regular polygon is 40°. How many sides?', ['9', '8', '10', '40'], '360 ÷ 40 = 9.'],
    ['Each interior angle of a regular octagon is...', ['135°', '45°', '120°', '144°'], '6 × 180 ÷ 8 = 135.']]);
  lesson('congruence', 'Congruence and similarity', [
    'Congruent shapes are identical. Triangles are congruent by SSS, SAS, ASA or RHS.',
    'Similar shapes have equal angles and sides in the same ratio.',
    'With length scale factor k, area scales by k² and volume by k³ (Higher).'
  ], ['Two similar solids have heights 4 cm and 10 cm. The small volume is 32 cm³. Find the large volume.', 'Length scale factor = 10 ÷ 4 = 2.5.', 'Volume scale factor = 2.5³ = 15.625.', 'Volume = 32 × 15.625 = 500 cm³.'],
  [['Name the four congruence conditions.', 'SSS, SAS, ASA and RHS.'], ['Area scale factor if lengths scale by k?', 'k².'], ['Volume scale factor if lengths scale by k?', 'k³.']], [
    ['Which is NOT a test for congruent triangles?', ['AAA', 'SSS', 'SAS', 'RHS'], 'AAA shows similarity, not size.'],
    ['Similar triangles have bases 6 cm and 15 cm. A side of 4 cm on the small one matches what length?', ['10 cm', '13 cm', '8 cm', '9 cm'], 'Scale factor 2.5.'],
    ['Similar shapes have lengths in ratio 1 : 3. The small area is 5 cm². The large area is...', ['45 cm²', '15 cm²', '135 cm²', '25 cm²'], '5 × 3².']]);
  lesson('constructions', 'Constructions and loci', [
    'Use a sharp pencil, ruler and compasses, and leave your construction arcs showing.',
    'Points the same distance from two points lie on the perpendicular bisector of the line joining them.',
    'Points the same distance from two lines lie on the angle bisector. A fixed distance from a point is a circle.'
  ], ['Construct the perpendicular bisector of AB.', 'Open compasses to more than half of AB.', 'Draw arcs above and below from A, then from B with the same width.', 'Join the two crossing points with a ruler.'],
  [['Locus equidistant from two points?', 'The perpendicular bisector.'], ['Locus equidistant from two lines?', 'The angle bisector.'], ['Locus 3 cm from a point?', 'A circle of radius 3 cm.']], [
    ['A tree must be equally far from two gates. Where can it go?', ['On the perpendicular bisector of the line between the gates', 'On a circle round one gate', 'On the angle bisector at a gate', 'Only at the midpoint'], 'Every point on the bisector is equidistant.'],
    ['Why leave construction arcs on your answer?', ['They show your method and earn marks', 'They make it neater', 'They are not needed', 'To measure angles'], 'Examiners need to see the construction.'],
    ['What is the locus of points 2 cm from a straight line segment?', ['Two parallel lines joined by semicircles', 'One parallel line', 'A circle', 'A rectangle with square corners'], 'The ends are rounded.']]);

  unit('Year 9', 'Term 4: Equations and inequalities');
  lesson('linear-equations', 'Linear equations and inequalities', [
    'Do the same operation to both sides until the unknown is alone.',
    'With the unknown on both sides, collect it on one side first.',
    'For inequalities, reverse the sign if you multiply or divide by a negative number.'
  ], ['Solve 5x - 4 = 2x + 11.', 'Subtract 2x: 3x - 4 = 11.', 'Add 4: 3x = 15.', 'x = 5. Check: 21 = 21.'],
  [['When does an inequality sign flip?', 'When multiplying or dividing by a negative.'], ['On a number line, what does an open circle mean?', 'The value is not included.'], ['How can you check a solution?', 'Substitute it back into both sides.']], [
    ['Solve 3(x - 2) = 12.', ['x = 6', 'x = 4', 'x = 14/3', 'x = 2'], 'x - 2 = 4.'],
    ['Solve -2x > 8.', ['x < -4', 'x > -4', 'x > 4', 'x < 4'], 'Dividing by -2 reverses the sign.'],
    ['I think of a number, double it and add 7. The result is three times the number minus 2. What is it?', ['9', '5', '11', '7'], '2n + 7 = 3n - 2.']]);
  lesson('simultaneous', 'Simultaneous equations', [
    'Elimination: make one unknown have the same size coefficient, then add or subtract.',
    'Substitution: replace one unknown using the other equation.',
    'On a graph, the solution is where the two lines cross.'
  ], ['Solve 2x + y = 11 and x - y = 4.', 'Add the equations: 3x = 15, so x = 5.', 'Substitute: 2(5) + y = 11, so y = 1.', 'Check in x - y: 5 - 1 = 4.'],
  [['What does the solution look like on a graph?', 'The point where the graphs cross.'], ['Two methods for simultaneous equations?', 'Elimination and substitution.'], ['When do you subtract to eliminate?', 'When the matching coefficients have the same sign.']], [
    ['Solve x + y = 10 and x - y = 2.', ['x = 6, y = 4', 'x = 4, y = 6', 'x = 8, y = 2', 'x = 5, y = 5'], 'Adding gives 2x = 12.'],
    ['2 pens and 1 pad cost £5. 4 pens and 3 pads cost £12. What does one pad cost?', ['£2', '£1.50', '£3', '£1'], 'Double the first: 4 pens + 2 pads = £10.'],
    ['Solve y = x + 2 and y = x² (both pairs).', ['(2, 4) and (-1, 1)', '(1, 3) and (-2, 4)', '(2, 4) only', '(4, 2) and (1, -1)'], 'x² - x - 2 = 0 gives x = 2 or -1.']]);
  lesson('quadratics', 'Solving quadratic equations', [
    'Make one side zero, then factorise. If two brackets multiply to zero, one of them is zero.',
    'The formula x = (-b ± √(b² - 4ac)) ÷ 2a solves any quadratic with real roots (Higher).',
    'Completing the square writes x² + bx + c as (x + b/2)² plus a number and shows the turning point (Higher).'
  ], ['Complete the square for x² + 6x + 2.', 'Halve 6 to get 3: (x + 3)² = x² + 6x + 9.', 'Subtract the extra 7.', '(x + 3)² - 7, so the turning point is (-3, -7).'],
  [['State the quadratic formula.', 'x = (-b ± √(b² - 4ac)) ÷ 2a.'], ['Turning point of y = (x + p)² + q?', '(-p, q).'], ['If (x - 2)(x + 5) = 0, what is x?', '2 or -5.']], [
    ['Solve x² - 5x + 6 = 0.', ['x = 2 or 3', 'x = -2 or -3', 'x = 1 or 6', 'x = 5 or 6'], '(x - 2)(x - 3) = 0.'],
    ['What is the turning point of y = (x - 4)² + 1?', ['(4, 1)', '(-4, 1)', '(1, 4)', '(4, -1)'], 'The square is smallest when x = 4.'],
    ['How many real solutions has x² + 2x + 5 = 0?', ['None', 'One', 'Two', 'Three'], 'b² - 4ac = 4 - 20 is negative.']]);

  unit('Year 9', 'Term 5: Geometry 2 and probability');
  lesson('pythagoras', "Pythagoras' theorem", [
    'In a right-angled triangle, a² + b² = c², where c is the hypotenuse.',
    'To find the hypotenuse, add the squares. To find a shorter side, subtract.',
    'Give a sensible accuracy and check the hypotenuse is the longest side.'
  ], ['A right triangle has hypotenuse 13 cm and one side 5 cm. Find the other.', '13² - 5² = 169 - 25 = 144.', '√144 = 12.', 'Answer: 12 cm.'],
  [["State Pythagoras' theorem.", 'a² + b² = c² with c the hypotenuse.'], ['Which side is the hypotenuse?', 'The longest side, opposite the right angle.'], ['Name two Pythagorean triples.', '3, 4, 5 and 5, 12, 13.']], [
    ['Sides 6 cm and 8 cm meet at a right angle. What is the hypotenuse?', ['10 cm', '14 cm', '48 cm', '100 cm'], '36 + 64 = 100.'],
    ['A 10 m ladder has its foot 6 m from a wall. How high does it reach?', ['8 m', '4 m', '11.7 m', '16 m'], '100 - 36 = 64.'],
    ['What is the distance from (1, 2) to (7, 10)?', ['10', '14', '8', '100'], 'Across 6, up 8.']]);
  lesson('transformations', 'Transformations', [
    'Translation moves a shape by a vector. Reflection needs a mirror line.',
    'Rotation needs a centre, an angle and a direction.',
    'Enlargement needs a centre and scale factor. A negative factor puts the image on the other side of the centre (Higher).'
  ], ['Describe the move that takes (2, 3) to (5, -1).', 'Across: 5 - 2 = 3.', 'Up or down: -1 - 3 = -4.', 'Translation by the vector (3, -4).'],
  [['What three things describe a rotation?', 'Centre, angle and direction.'], ['What describes an enlargement?', 'Centre and scale factor.'], ['Which transformations keep shapes congruent?', 'Translation, reflection and rotation.']], [
    ['Reflect (4, 1) in the line y = x.', ['(1, 4)', '(-4, 1)', '(4, -1)', '(-1, -4)'], 'The coordinates swap.'],
    ['Rotate (3, 0) by 90° anticlockwise about the origin.', ['(0, 3)', '(0, -3)', '(-3, 0)', '(3, 3)'], 'The positive x-axis turns to the positive y-axis.'],
    ['Enlarge (2, 1) by scale factor 3, centre the origin.', ['(6, 3)', '(5, 4)', '(6, 1)', '(2, 3)'], 'Multiply both coordinates by 3.']]);
  lesson('probability', 'Probability and frequency trees', [
    'Probability runs from 0 to 1. The chances of all outcomes add to 1.',
    'For independent events, multiply along the branches. For alternative routes, add.',
    'Without replacement, the second set of probabilities changes (Higher and Foundation).'
  ], ['A coin is tossed and a fair die rolled. P(head and 6)?', 'P(head) = 1/2 and P(6) = 1/6.', 'The events are independent, so multiply.', 'Answer: 1/12.'],
  [['When do you multiply probabilities?', 'For one event AND another along a branch.'], ['When do you add probabilities?', 'For mutually exclusive alternatives (OR).'], ['What is P(not A)?', '1 - P(A).']], [
    ['P(rain) = 0.35. What is P(no rain)?', ['0.65', '0.35', '1.35', '0.75'], '1 - 0.35.'],
    ['A fair coin is tossed twice. P(exactly one head)?', ['1/2', '1/4', '3/4', '1/3'], 'HT or TH out of four.'],
    ['A bag has 4 red and 1 blue. Two are taken without replacement. P(one of each)?', ['2/5', '8/25', '1/5', '4/5'], '4/5 × 1/4 + 1/5 × 4/4 = 2/5.']]);

  unit('Year 9', 'Term 6: Statistics and trigonometry');
  lesson('averages', 'Averages and spread', [
    'Mean = total ÷ how many. Median is the middle value in order. Mode is the most common.',
    'Range measures spread. The interquartile range ignores extreme values (Higher).',
    'To compare data, quote an average AND a spread, then say what they mean in context.'
  ], ['Four tests average 60. A fifth score makes the mean 64. What was it?', 'Total of four = 4 × 60 = 240.', 'Total of five = 5 × 64 = 320.', 'Fifth score = 80.'],
  [['How do you find the median?', 'Order the data and take the middle value.'], ['Which average is pulled most by outliers?', 'The mean.'], ['What two things should a comparison include?', 'An average and a measure of spread, in context.']], [
    ['What is the median of 8, 2, 9, 4?', ['6', '5.5', '9', '4'], 'Ordered: 2, 4, 8, 9, so (4 + 8) ÷ 2.'],
    ['Class A has range 12 and class B range 30. What does this show?', ['A has more consistent scores', 'A scored higher', 'B has more pupils', 'B scored higher'], 'A smaller range means less spread.'],
    ['The mean of 6 numbers is 9. One number, 4, is removed. The new mean is...', ['10', '9', '8', '11'], '(54 - 4) ÷ 5 = 10.']]);
  lesson('trigonometry', 'Right-angled trigonometry', [
    'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent.',
    'Label the sides from the angle you are using, then choose the ratio.',
    'To find an angle, use the inverse function. Check your calculator is in degrees.'
  ], ['A right triangle has hypotenuse 10 cm and a 30° angle. Find the opposite side.', 'Opposite and hypotenuse, so use sine.', 'x = 10 × sin 30°.', 'x = 5 cm.'],
  [['sin θ = ?', 'Opposite ÷ hypotenuse.'], ['cos θ = ?', 'Adjacent ÷ hypotenuse.'], ['tan θ = ?', 'Opposite ÷ adjacent.'], ['Exact value of sin 30°?', '1/2.']], [
    ['Which ratio links the opposite and adjacent sides?', ['tan', 'sin', 'cos', 'none'], 'tan = opposite ÷ adjacent.'],
    ['Hypotenuse 8 cm, angle 60°. What is the adjacent side?', ['4 cm', '6.9 cm', '8 cm', '16 cm'], '8 × cos 60° = 4.'],
    ['Opposite 7 cm and adjacent 7 cm. What is the angle?', ['45°', '30°', '60°', '90°'], 'tan θ = 1.']]);

  unit('Years 10 and 11', 'Number');
  lesson('fractions-percent', 'Percentages and growth', [
    'Turn a percentage change into a multiplier: +15% is 1.15 and -15% is 0.85.',
    'Repeated change uses a power: amount × multiplierⁿ.',
    'To find the original value, divide by the multiplier.'
  ], ['A coat costs £68 after a 15% reduction. Find the original price.', 'The multiplier is 0.85.', 'Original = 68 ÷ 0.85.', 'Answer: £80.'],
  [['Multiplier for a 7% increase?', '1.07.'], ['Multiplier for a 30% decrease?', '0.7.'], ['How do you reverse a percentage change?', 'Divide by the multiplier.']], [
    ['£200 earns 5% compound interest for 2 years. What is the total?', ['£220.50', '£220', '£210', '£240'], '200 × 1.05².'],
    ['After a 20% rise a ticket costs £36. What was it before?', ['£30', '£28.80', '£43.20', '£16'], '36 ÷ 1.2.'],
    ['A car loses 10% of its value each year. After 3 years it is worth what fraction of the start?', ['0.729', '0.7', '0.81', '0.9'], '0.9³.']]);
  lesson('surds-bounds', 'Surds and bounds', [
    '√(ab) = √a × √b. Simplify by taking out the largest square factor.',
    'Rationalise a denominator by multiplying top and bottom by the surd (Higher).',
    'A value rounded to a unit can be out by half that unit either way. Use bounds to find limits.'
  ], ['Rationalise 6 ÷ √3.', 'Multiply top and bottom by √3.', '6√3 ÷ 3.', 'Answer: 2√3.'],
  [['√a × √b = ?', '√(ab).'], ['Bounds of 40 to the nearest 10?', '35 ≤ x < 45.'], ['For the greatest value of a ÷ b use...', 'the upper bound of a and the lower bound of b.']], [
    ['Simplify √72.', ['6√2', '36√2', '2√18', '8√9'], '72 = 36 × 2.'],
    ['Expand (√5 + 2)(√5 - 2).', ['1', '9', '3', '5 - 4√5'], '5 - 4 = 1.'],
    ['Distance 100 m (nearest 10 m), time 20 s (nearest second). What is the upper bound of the speed?', ['105 ÷ 19.5', '105 ÷ 20.5', '100 ÷ 20', '95 ÷ 20.5'], 'Largest distance over smallest time.']]);

  unit('Years 10 and 11', 'Algebra');
  lesson('functions', 'Graph shapes and transformations', [
    'Know the shapes of quadratic, cubic and reciprocal graphs, and exponential graphs (Higher).',
    'y = f(x) + a moves the graph up by a. y = f(x + a) moves it LEFT by a (Higher).',
    'y = -f(x) reflects in the x-axis and y = f(-x) reflects in the y-axis (Higher).'
  ], ['y = x² is moved to y = (x - 2)² + 3. Describe the move.', 'x - 2 moves the graph 2 to the right.', '+3 moves it 3 up.', 'The turning point goes from (0, 0) to (2, 3).'],
  [['What does f(x) + 4 do?', 'Moves the graph up 4.'], ['What does f(x + 4) do?', 'Moves the graph left 4.'], ['What shape is y = 1/x?', 'A reciprocal curve in two separate branches.']], [
    ['The graph y = f(x) passes through (1, 5). Which point is on y = f(x) - 2?', ['(1, 3)', '(1, 7)', '(-1, 5)', '(3, 5)'], 'Down 2.'],
    ['Where does y = x² - 9 cross the x-axis?', ['x = -3 and 3', 'x = 9 only', 'x = -9 and 9', 'It does not'], 'x² = 9.'],
    ['y = 3 × 2ˣ. What is y when x = 0?', ['3', '0', '6', '1'], '2⁰ = 1.']]);
  lesson('rearranging', 'Rearranging and algebraic fractions', [
    'To change the subject, undo operations in reverse order.',
    'If the new subject appears twice, collect those terms and factorise.',
    'Simplify an algebraic fraction only after factorising top and bottom (Higher).'
  ], ['Make x the subject of y = (x + 2) ÷ (x - 1).', 'y(x - 1) = x + 2, so xy - y = x + 2.', 'xy - x = y + 2, so x(y - 1) = y + 2.', 'x = (y + 2) ÷ (y - 1).'],
  [['What if the subject appears twice?', 'Collect the terms and factorise.'], ['When can you cancel in a fraction?', 'Only common factors of the whole top and bottom.'], ['Make t the subject of v = u + at.', 't = (v - u) ÷ a.']], [
    ['Make r the subject of A = πr² (r positive).', ['r = √(A ÷ π)', 'r = A ÷ 2π', 'r = √A - π', 'r = (A ÷ π)²'], 'Divide by π, then square root.'],
    ['Simplify (x² - 4) ÷ (x + 2).', ['x - 2', 'x + 2', 'x² - 2', 'x - 4'], 'Top factorises to (x - 2)(x + 2).'],
    ['Write 1/x + 1/(2x) as one fraction.', ['3/(2x)', '2/(3x)', '1/(3x)', '2/(2x)'], '2/(2x) + 1/(2x).']]);

  unit('Years 10 and 11', 'Ratio and proportion');
  lesson('ratio', 'Ratio', [
    'Add the parts, find the value of one part, then multiply.',
    'If you are given the difference, divide it by the difference in parts.',
    'To join two ratios, make the shared quantity the same number of parts.'
  ], ['a : b = 2 : 3 and b : c = 4 : 5. Find a : c.', 'Make b equal to 12.', 'a : b = 8 : 12 and b : c = 12 : 15.', 'a : c = 8 : 15.'],
  [['First step when sharing in a ratio?', 'Add the parts.'], ['Write 2 : 5 as fractions of the whole.', '2/7 and 5/7.'], ['How do you join two ratios?', 'Match the shared quantity.']], [
    ['Share £60 in the ratio 2 : 3.', ['£24 and £36', '£20 and £40', '£30 and £30', '£12 and £48'], 'One part is £12.'],
    ['Red : blue is 3 : 7. There are 20 more blue than red. How many red?', ['15', '35', '12', '6'], '4 parts = 20, so 3 parts = 15.'],
    ['A map scale is 1 : 25 000. What is 6 cm in real life?', ['1.5 km', '15 km', '150 m', '0.25 km'], '150 000 cm = 1.5 km.']]);
  lesson('proportion', 'Proportion and compound measures', [
    'Direct proportion: y = kx. Inverse proportion: y = k ÷ x. Find k first.',
    'Speed = distance ÷ time. Density = mass ÷ volume. Pressure = force ÷ area.',
    'y can be proportional to x² or √x. Use the same method (Higher).'
  ], ['y is proportional to x². y = 18 when x = 3. Find y when x = 5.', 'y = kx², so 18 = 9k and k = 2.', 'y = 2 × 25.', 'Answer: 50.'],
  [['Formula for inverse proportion?', 'y = k ÷ x.'], ['Density = ?', 'Mass ÷ volume.'], ['Pressure = ?', 'Force ÷ area.']], [
    ['4 workers take 6 days. How long would 3 workers take at the same rate?', ['8 days', '4.5 days', '5 days', '7 days'], '24 worker-days ÷ 3.'],
    ['A 150 g block has volume 20 cm³. What is its density?', ['7.5 g/cm³', '3000 g/cm³', '0.13 g/cm³', '130 g/cm³'], '150 ÷ 20.'],
    ['A journey of 90 km takes 1 hour 15 minutes. What is the average speed?', ['72 km/h', '78 km/h', '112.5 km/h', '60 km/h'], '90 ÷ 1.25.']]);

  unit('Years 10 and 11', 'Geometry');
  lesson('circles', 'Circles, area and volume', [
    'Circumference = πd. Area = πr². A sector is a fraction angle ÷ 360 of the circle.',
    'Prism volume = cross-section area × length.',
    'Cone and pyramid volume = one third × base area × height.'
  ], ['Find the area of a 90° sector with radius 6 cm, in terms of π.', 'Whole circle = π × 36 = 36π.', '90 ÷ 360 = 1/4.', 'Area = 9π cm².'],
  [['Area of a circle?', 'πr².'], ['Circumference of a circle?', 'πd or 2πr.'], ['Volume of a prism?', 'Cross-section area × length.']], [
    ['A circle has diameter 10 cm. What is its area?', ['25π cm²', '100π cm²', '10π cm²', '5π cm²'], 'Radius 5.'],
    ['A cylinder has radius 3 cm and height 7 cm. What is its volume?', ['63π cm³', '21π cm³', '42π cm³', '147π cm³'], 'π × 9 × 7.'],
    ['A semicircle has radius 4 cm. What is its perimeter?', ['(4π + 8) cm', '4π cm', '(8π + 8) cm', '8π cm'], 'Half circumference plus the diameter.']]);
  lesson('circle-theorems', 'Circle theorems (Higher)', [
    'The angle at the centre is twice the angle at the circumference from the same arc.',
    'The angle in a semicircle is 90°. Angles in the same segment are equal.',
    'Opposite angles of a cyclic quadrilateral add to 180°. A tangent meets a radius at 90°.'
  ], ['An angle at the circumference is 35°. Find the angle at the centre on the same arc.', 'Name the theorem: angle at the centre is twice the angle at the circumference.', '2 × 35.', 'Answer: 70°.'],
  [['Angle in a semicircle?', '90°.'], ['Opposite angles in a cyclic quadrilateral?', 'Add to 180°.'], ['Angle between tangent and radius?', '90°.']], [
    ['One angle of a cyclic quadrilateral is 110°. What is the opposite angle?', ['70°', '110°', '55°', '250°'], '180 - 110.'],
    ['The angle at the centre is 124°. The angle at the circumference on the same arc is...', ['62°', '124°', '248°', '56°'], 'Half.'],
    ['Two tangents are drawn from one outside point. What is true of their lengths?', ['They are equal', 'One is twice the other', 'They add to the radius', 'Nothing'], 'Tangents from a point are equal.']]);
  lesson('trig-advanced', 'Sine rule, cosine rule and vectors (Higher)', [
    'Sine rule: a ÷ sin A = b ÷ sin B. Use it with a matching side and angle pair.',
    'Cosine rule: a² = b² + c² - 2bc cos A. Use it for two sides and the angle between, or three sides.',
    'Vectors are parallel if one is a multiple of the other.'
  ], ['Sides 3 and 5 enclose 60°. Find the third side.', 'a² = 9 + 25 - 2 × 3 × 5 × cos 60°.', 'a² = 34 - 15 = 19.', 'a = √19.'],
  [['State the cosine rule.', 'a² = b² + c² - 2bc cos A.'], ['Area of a triangle with two sides and the angle between?', '½ab sin C.'], ['When are two vectors parallel?', 'When one is a scalar multiple of the other.']], [
    ['You know three sides and want an angle. What do you use?', ['Cosine rule', 'Sine rule', "Pythagoras only", 'Area formula'], 'No matching pair yet.'],
    ['Find the area: sides 8 and 5, angle between them 30°.', ['10', '20', '40', '17.3'], '½ × 8 × 5 × 0.5.'],
    ['Which vector is parallel to (2, -3)?', ['(-4, 6)', '(3, -2)', '(4, 6)', '(-3, 2)'], 'It is -2 times (2, -3).']]);

  unit('Years 10 and 11', 'Probability and statistics');
  lesson('venn', 'Venn diagrams and conditional probability', [
    'In a Venn diagram fill the overlap first, then work outwards.',
    'A ∩ B means both. A ∪ B means either or both. A′ means not A.',
    'Conditional probability changes the total to the group you are told about (Higher).'
  ], ['30 pupils: 18 like art, 15 like music, 7 like both. P(likes art, given likes music)?', 'Only the 15 music pupils count.', '7 of them also like art.', 'Answer: 7/15.'],
  [['What does A ∩ B mean?', 'In both A and B.'], ['What does A ∪ B mean?', 'In A or B or both.'], ['What changes in conditional probability?', 'The total becomes the given group.']], [
    ['30 pupils: 18 like art, 15 like music, 7 like both. How many like neither?', ['4', '3', '7', '12'], '30 - (11 + 7 + 8).'],
    ['In the same group, how many like art only?', ['11', '18', '8', '7'], '18 - 7.'],
    ['In the same group, P(likes music, given likes art)?', ['7/18', '7/15', '7/30', '15/30'], 'The total is the 18 art pupils.']]);
  lesson('data', 'Charts, histograms and sampling', [
    'In a histogram, frequency density = frequency ÷ class width, and area shows frequency (Higher).',
    'Cumulative frequency graphs give the median and quartiles (Higher).',
    'A random sample gives everyone an equal chance. A line of best fit shows a trend, not proof of cause.'
  ], ['A class 10 ≤ t < 30 has frequency 50. Find its frequency density.', 'Class width = 30 - 10 = 20.', '50 ÷ 20.', 'Frequency density = 2.5.'],
  [['Frequency density = ?', 'Frequency ÷ class width.'], ['Does correlation prove cause?', 'No.'], ['What is a random sample?', 'Every member has an equal chance of being chosen.']], [
    ['A bar has class width 5 and frequency density 4. What is the frequency?', ['20', '9', '1.25', '4'], 'Area = 5 × 4.'],
    ['Why is surveying only a sports club about exercise a problem?', ['The sample is biased', 'The sample is too random', 'You cannot chart it', 'It is not a problem'], 'Members likely exercise more than others.'],
    ['Predicting far beyond the plotted data is...', ['unreliable, because the trend may not continue', 'always accurate', 'called sampling', 'the same as interpolation'], 'This is extrapolation.']]);

  root.GQLessons = { maths: units };
})(typeof window !== 'undefined' ? window : globalThis);
