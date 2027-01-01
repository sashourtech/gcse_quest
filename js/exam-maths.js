/* Maths exam practice (AQA 8300 Higher style): two half-length papers, then extra questions by topic. Original practice, not past papers.
   Each marking point is worth one mark: method first, then the answer. ^ means "to the power of". */
GQAddExam(`
= xm-1-1|maths|2|m-fractions|Work out|Work out 2 3/4 ÷ 1 5/6. Give your answer as a mixed number.
- Writes 11/4 × 6/11.
- 1 1/2.
? Top-heavy fractions first. Then flip the second one and multiply.
& paper p-maths-1a
& minutes 2
= xm-1-2|maths|3|m-number|Find|84 = 2² × 3 × 7. Write 90 as a product of its prime factors. Then find the highest common factor and the lowest common multiple of 84 and 90.
- 90 = 2 × 3² × 5.
- Highest common factor = 2 × 3 = 6.
- Lowest common multiple = 2² × 3² × 5 × 7 = 1,260.
? HCF: the primes they share. LCM: the highest power of every prime that appears.
& paper p-maths-1a
& minutes 3
= xm-1-3|maths|3|m-powers|Work out|(a) Work out the value of 16^(3/4). [2 marks] (b) Work out (6 × 10⁵) ÷ (1.5 × 10⁻²). Give your answer in standard form. [1 mark]
- (a) The fourth root of 16 is 2.
- (a) 2³ = 8.
- (b) 4 × 10⁷.
? In (b) divide the numbers, then subtract the powers: 5 - (-2).
& paper p-maths-1a
& minutes 3
= xm-1-4|maths|4|m-equations|Solve|Solve these simultaneous equations. 3x + 2y = 4 and 4x - 5y = 13.
- Multiplies so that one letter matches, for example 15x + 10y = 20 and 8x - 10y = 26.
- Adds or subtracts correctly: 23x = 46.
- x = 2.
- y = -1.
? Make the numbers in front of y match. Check both answers in the second equation.
& paper p-maths-1a
& minutes 5
= xm-1-5|maths|3|m-ratio|Work out|A bag holds red, blue and green counters. Red : blue = 2 : 3. Blue : green = 4 : 5. What fraction of the counters are green?
- Makes the blue parts equal: red : blue = 8 : 12 and blue : green = 12 : 15.
- Total parts = 8 + 12 + 15 = 35.
- 15/35 = 3/7.
? Blue is in both ratios. Change both so that blue has the same number of parts.
& paper p-maths-1a
& minutes 3
= xm-1-6|maths|3|m-sequences|Find|Here are the first five terms of a quadratic sequence. 4, 9, 18, 31, 48. Find an expression for the nth term.
- The second differences are 4, so the expression starts with 2n².
- Subtracts 2n² from each term to get 2, 1, 0, -1, -2, which is -n + 3.
- 2n² - n + 3.
? Half of the second difference goes in front of n².
& paper p-maths-1a
& minutes 4
= xm-1-7|maths|3|m-powers|Rationalise|Rationalise the denominator of 6/(3 - √3). Give your answer in the form a + √b, where a and b are whole numbers.
- Multiplies the top and bottom by (3 + √3).
- Denominator = 9 - 3 = 6.
- 3 + √3.
? Multiply by the same bracket with the sign changed. The middle terms cancel.
& paper p-maths-1a
& minutes 4
= xm-1-8|maths|4|m-circles|Find|A, B, C and D are points on a circle with centre O. The obtuse angle BOD is 140°. A is on the major arc BD and C is on the minor arc BD. Find (a) angle BAD and (b) angle BCD. Give a reason for each answer.
- Angle BAD = 70°.
- Reason: the angle at the centre is twice the angle at the circumference.
- Angle BCD = 110°.
- Reason: opposite angles of a cyclic quadrilateral add up to 180°.
? Sketch the circle. A is on the long way round from B to D, and C is on the short way. Each reason is worth a mark of its own.
& paper p-maths-1a
& minutes 5
= xm-1-9|maths|4|m-algebra|Prove|Prove that the difference between the squares of any two consecutive odd numbers is a multiple of 8.
- Uses 2n - 1 and 2n + 1 (or another correct pair) for the odd numbers.
- Expands both: 4n² + 4n + 1 and 4n² - 4n + 1.
- Subtracts to get 8n.
- Says that 8n is a multiple of 8 because n is an integer (a whole number).
? Examples do not prove it. Start with algebra for two odd numbers that are 2 apart.
& paper p-maths-1a
& minutes 5
= xm-1-10|maths|4|m-lines|Find|A is the point (2, 7) and B is the point (6, -1). Find the equation of the line that is perpendicular to AB and passes through the midpoint of AB.
- Gradient of AB = -8/4 = -2.
- Midpoint = (4, 3).
- Perpendicular gradient = 1/2.
- y = (1/2)x + 1.
? Perpendicular gradients multiply to make -1.
& paper p-maths-1a
& minutes 5
= xm-1-11|maths|4|m-probability|Work out|A bag contains 6 red beads and 4 blue beads. Two beads are taken at random without putting the first one back. Work out the probability that both beads are the same colour.
- P(both red) = 6/10 × 5/9 = 30/90.
- P(both blue) = 4/10 × 3/9 = 12/90.
- Adds the two: 42/90.
- 7/15.
? There are two ways to win: red then red, or blue then blue. The second fraction is out of 9.
& paper p-maths-1a
& minutes 5
= xm-1-12|maths|3|m-graphs|Write|(a) Write x² - 6x + 5 in the form (x - a)² - b. [2 marks] (b) Write down the coordinates of the turning point of the curve y = x² - 6x + 5. [1 mark]
- (a) Begins with (x - 3)².
- (a) (x - 3)² - 4.
- (b) (3, -4).
? Half of -6 goes in the bracket. The turning point can be read straight from part (a).
& paper p-maths-1a
& minutes 3

= xm-2-1|maths|3|m-percent|Calculate|£4,000 is put into an account that pays 2.5% compound interest a year. How much interest has been earned after 3 years? Give your answer to the nearest penny.
- Uses the multiplier 1.025.
- 4,000 × 1.025³ = 4,307.56...
- Interest = £307.56.
? The question asks for the interest, not the total.
& paper p-maths-2a
& minutes 3
= xm-2-2|maths|3|m-rates|Calculate|A solid metal block is a cuboid measuring 5 cm by 5 cm by 10 cm. Its mass is 675 g. Calculate its density in kg/m³.
- Volume = 250 cm³.
- Density = 675 ÷ 250 = 2.7 g/cm³.
- 2,700 kg/m³.
? 1 g/cm³ is the same as 1,000 kg/m³.
& paper p-maths-2a
& minutes 3
= xm-2-3|maths|4|m-statistics|Estimate|30 people were timed doing a puzzle. The table shows the time t in minutes: 0 < t ≤ 10, 4 people. 10 < t ≤ 20, 11 people. 20 < t ≤ 30, 8 people. 30 < t ≤ 50, 7 people. (a) Calculate an estimate for the mean time. [3 marks] (b) Explain why it is only an estimate. [1 mark]
- (a) Uses the midpoints 5, 15, 25 and 40.
- (a) Total = 20 + 165 + 200 + 280 = 665.
- (a) 665 ÷ 30 = 22.2 minutes (22 is fine with working).
- (b) The exact times are not known, so midpoints were used.
? The last group is wider than the others, so its midpoint is 40.
& paper p-maths-2a
& minutes 5
= xm-2-4|maths|4|m-trig|Calculate|From the top of a cliff 45 m high, the angle of depression of a boat is 28°. The boat sails directly away from the cliff until the angle of depression is 17°. How far has it sailed? Give your answer to 3 significant figures.
- Uses tan with the height 45 and one angle, for example 45 ÷ tan 28°.
- First distance = 84.6 m.
- Second distance = 45 ÷ tan 17° = 147.2 m.
- 62.6 m.
? Draw two right-angled triangles that share the cliff. The angle at the boat equals the angle of depression.
& paper p-maths-2a
& minutes 5
= xm-2-5|maths|3|m-accuracy|Calculate|A car travels 140 km, correct to the nearest 10 km, in 1.8 hours, correct to 1 decimal place. Calculate the upper bound for its average speed. Give your answer to 3 significant figures.
- Upper bound of the distance = 145 km.
- Lower bound of the time = 1.75 hours.
- 145 ÷ 1.75 = 82.9 km/h.
? The largest speed comes from the longest distance and the shortest time.
& paper p-maths-2a
& minutes 4
= xm-2-6|maths|4|m-area|Calculate|A solid cone has a radius of 6 cm and a vertical height of 8 cm. Calculate its total surface area. Give your answer to 3 significant figures. (Curved surface area of a cone = π × r × l, where l is the slant height.)
- Slant height = √(6² + 8²) = 10 cm.
- Curved surface = π × 6 × 10 = 60π.
- Base = π × 6² = 36π.
- Total = 96π = 302 cm².
? 8 cm is not the slant height. Use Pythagoras first, and do not forget the base.
& paper p-maths-2a
& minutes 5
= xm-2-7|maths|5|m-trig|Calculate|In triangle ABC, AB = 8 cm, AC = 11 cm and angle BAC = 64°. Calculate (a) the length of BC [3 marks] and (b) the area of the triangle [2 marks]. Give each answer to 3 significant figures.
- (a) Uses the cosine rule: BC² = 8² + 11² - 2 × 8 × 11 × cos 64°.
- (a) BC² = 107.8...
- (a) BC = 10.4 cm.
- (b) Area = 1/2 × 8 × 11 × sin 64°.
- (b) 39.5 cm².
? Two sides and the angle between them: cosine rule for the side, 1/2 ab sin C for the area.
& paper p-maths-2a
& minutes 6
= xm-2-8|maths|4|m-equations|Solve|A rectangle is 3 cm longer than it is wide. Its area is 50 cm². Work out its width. Give your answer to 3 significant figures.
- Forms w(w + 3) = 50, or w² + 3w - 50 = 0.
- Substitutes correctly into the quadratic formula, or completes the square.
- w = (-3 + √209) ÷ 2, or 5.728...
- 5.73 cm, with the negative answer rejected.
? "3 significant figures" is a hint that the quadratic will not factorise.
& paper p-maths-2a
& minutes 5
= xm-2-9|maths|4|m-transform|Find|OAB is a triangle. The vector OA = a and the vector OB = b. P is the point on AB such that AP : PB = 2 : 1. Find the vector OP in terms of a and b. Give your answer in its simplest form.
- AB = b - a.
- AP = (2/3)(b - a).
- OP = a + (2/3)(b - a).
- OP = (1/3)a + (2/3)b, or (1/3)(a + 2b).
? Travel from O to P along a route that you know: O to A, then part of the way to B.
& paper p-maths-2a
& minutes 5
= xm-2-10|maths|3|m-ratio|Find|y is inversely proportional to x². When x = 4, y = 5. Find the value of y when x = 10.
- Writes y = k/x².
- k = 80.
- y = 0.8.
? Find k first. "Inversely" puts x² on the bottom.
& paper p-maths-2a
& minutes 3
= xm-2-11|maths|3|m-graphs|Work out|A speed-time graph for a car is made of three straight lines. It goes from (0, 0) to (5, 12), then to (15, 12), then to (20, 0). Time is in seconds and speed is in m/s. (a) Work out the acceleration in the first 5 seconds. [1 mark] (b) Work out the total distance travelled. [2 marks]
- (a) 12 ÷ 5 = 2.4 m/s².
- (b) Uses the area under the graph, for example 30 + 120 + 30.
- (b) 180 m.
? Sketch it. Gradient gives acceleration and area gives distance.
& paper p-maths-2a
& minutes 3

= xm-t1|maths|3|m-number|Work out|One light flashes every 24 seconds. Another flashes every 36 seconds. They flash together at 9.00 am. At what time do they next flash together?
- Recognises that the lowest common multiple of 24 and 36 is needed.
- LCM = 72 seconds.
- 9.01 am and 12 seconds.
? List the multiples of 36 until you reach one that is also a multiple of 24.
= xm-t2|maths|3|m-number|Estimate|Estimate the value of (4.9² × 19.7) ÷ 0.52. You must show your working.
- Rounds each number to 1 significant figure: 5, 20 and 0.5.
- 25 × 20 = 500.
- 500 ÷ 0.5 = 1,000.
? Dividing by 0.5 doubles the number.
= xm-t3|maths|3|m-fractions|Write|Write the recurring decimal 0.454545... as a fraction in its simplest form. Show your working.
- Lets x = 0.4545... and writes 100x = 45.4545...
- Subtracts: 99x = 45.
- x = 45/99 = 5/11.
? Two digits repeat, so multiply by 100.
= xm-t4|maths|3|m-fractions|Work out|3/8 of the pupils at a school walk. 40% of the rest come by bus. What fraction of all the pupils come by bus?
- The rest = 5/8.
- 2/5 × 5/8.
- 1/4.
? "Of the rest" means that the 40% is not 40% of the whole school.
= xm-t5|maths|2|m-accuracy|Write|The length of a pencil is 7.4 cm, correct to 1 decimal place. Write down the error interval for the length, l.
- Lower bound 7.35 with ≤.
- Upper bound 7.45 with <.
? 7.35 ≤ l < 7.45 is the pattern. Think about why the second sign is different.
= xm-t6|maths|3|m-accuracy|Convert|(a) Convert 5.2 m² to cm². [1 mark] (b) Convert 90 km/h to m/s. [2 marks]
- (a) 52,000 cm².
- (b) Multiplies by 1,000 and divides by 3,600.
- (b) 25 m/s.
? 1 m² is a square 100 cm by 100 cm.
= xm-t7|maths|4|m-algebra|Rearrange|Make x the subject of y = (3x + 2)/(x - 4).
- Multiplies both sides by (x - 4): y(x - 4) = 3x + 2.
- Expands and collects the x terms on one side: xy - 3x = 4y + 2.
- Factorises: x(y - 3) = 4y + 2.
- x = (4y + 2)/(y - 3).
? x appears twice, so you need to bring the x terms together and factorise.
= xm-t8|maths|3|m-algebra|Simplify|Simplify fully (x² - 9)/(x² + 5x + 6).
- Top: (x + 3)(x - 3).
- Bottom: (x + 3)(x + 2).
- (x - 3)/(x + 2).
? Factorise first. You may only cancel brackets that multiply, never single terms.
= xm-t9|maths|5|m-equations|Solve|The line y = 2x + 1 crosses the circle x² + y² = 10 at two points. Find the coordinates of both points.
- Substitutes: x² + (2x + 1)² = 10.
- Simplifies to 5x² + 4x - 9 = 0.
- Factorises: (5x + 9)(x - 1) = 0.
- (1, 3).
- (-9/5, -13/5), or (-1.8, -2.6).
? Put the line into the circle. You should get a quadratic with two answers.
= xm-t10|maths|2|m-sequences|Decide|The nth term of a sequence is 5n - 3. Is 142 a term in the sequence? Give a reason.
- Solves 5n - 3 = 142 to get n = 29.
- Yes, because 29 is a whole number.
? Set the rule equal to 142.
= xm-t11|maths|4|m-sequences|Find|In a sequence each term after the second is the sum of the two terms before it. The first term is a and the second is b. The third term is 7 and the sixth term is 29. Find a and b.
- Third term: a + b = 7.
- Sixth term: 3a + 5b = 29.
- Solves the pair of equations.
- a = 3 and b = 4.
? Write the first six terms using a and b before you use any numbers.
= xm-t12|maths|3|m-lines|Find|The circle x² + y² = 25 passes through the point (3, 4). Find the equation of the tangent to the circle at this point.
- Gradient of the radius = 4/3.
- Gradient of the tangent = -3/4.
- y = -(3/4)x + 25/4, or 3x + 4y = 25.
? A tangent is perpendicular to the radius.
= xm-t13|maths|2|m-lines|Show|Show that the lines 3y = 6x + 5 and y - 2x = 9 are parallel.
- Rearranges both: y = 2x + 5/3 and y = 2x + 9.
- Both have gradient 2, so they are parallel.
? Get each one into the form y = mx + c.
= xm-t14|maths|2|m-graphs|Find|The graph of y = x² - 3x has been drawn. What straight line should be drawn on the same axes to solve x² - 4x + 1 = 0?
- Rearranges to x² - 3x = x - 1.
- y = x - 1.
? Change the equation until one side is exactly x² - 3x.
= xm-t15|maths|3|m-ratio|Work out|Asha and Ben share some money in the ratio 5 : 3. Asha gets £18 more than Ben. How much money did they share?
- Difference = 2 parts.
- 1 part = £9.
- 8 parts = £72.
? £18 is the difference, not the total.
= xm-t16|maths|3|m-rates|Calculate|A cyclist rides 18 km at 12 km/h and then 10 km at 20 km/h. Calculate the average speed for the whole journey.
- Times: 1.5 hours and 0.5 hours.
- Total distance 28 km in 2 hours.
- 14 km/h.
? Do not average the two speeds. Use total distance divided by total time.
= xm-t17|maths|3|m-angles|Work out|Each interior angle of a regular polygon is 156°. How many sides does it have?
- Exterior angle = 180° - 156° = 24°.
- 360° ÷ 24°.
- 15 sides.
? Exterior angles are easier. They always add up to 360°.
= xm-t18|maths|4|m-angles|Prove|ABCD is a parallelogram. Prove that triangle ABC is congruent to triangle CDA.
- AB = CD, because opposite sides of a parallelogram are equal.
- BC = DA, for the same reason.
- AC is common to both triangles.
- So the triangles are congruent (SSS).
? Three facts, a reason for each, then the name of the rule.
= xm-t19|maths|3|m-area|Calculate|A sector of a circle has a radius of 9 cm and an angle of 80°. Calculate its perimeter. Give your answer to 3 significant figures.
- Arc length = 80/360 × 2 × π × 9.
- 12.57 cm (or 4π).
- Adds two radii: 30.6 cm.
? The perimeter includes the two straight edges.
= xm-t20|maths|3|m-area|Calculate|Two bottles are mathematically similar. Their heights are 12 cm and 18 cm. The smaller one holds 320 ml. How much does the larger one hold?
- Length scale factor = 1.5.
- Volume scale factor = 1.5³ = 3.375.
- 1,080 ml.
? Volume grows by the cube of the length scale factor.
= xm-t21|maths|4|m-circles|Find|PA and PB are tangents to a circle with centre O. They touch the circle at A and B. Angle APB = 48°. Find angle OAB. Give a reason for each step.
- Angles OAP and OBP are 90°, because a tangent is perpendicular to the radius.
- Angle AOB = 360° - 90° - 90° - 48° = 132°, because angles in a quadrilateral add up to 360°.
- OA = OB, so triangle OAB is isosceles.
- Angle OAB = (180° - 132°) ÷ 2 = 24°.
? Draw both radii. You will see a quadrilateral and an isosceles triangle.
= xm-t22|maths|3|m-transform|Describe|Triangle A has corners at (1, 1), (3, 1) and (1, 2). Triangle B has corners at (-1, 1), (-1, 3) and (-2, 1). Describe fully the single transformation that maps A to B.
- Rotation.
- 90° anticlockwise.
- Centre (0, 0).
? "Fully" means three facts for a rotation. Plot the points if you are not sure.
= xm-t23|maths|3|m-probability|Work out|There are 40 students in a year group. 23 study French, 18 study Spanish and 7 study neither. A student who studies French is chosen at random. What is the probability that this student also studies Spanish?
- 40 - 7 = 33 study at least one.
- Both = 23 + 18 - 33 = 8.
- 8/23.
? Fill in a Venn diagram from the middle. The question is only about the French students, so divide by 23.
= xm-t24|maths|2|m-statistics|Compare|Class A has a median test score of 62 and an interquartile range of 14. Class B has a median of 58 and an interquartile range of 25. Compare the two classes.
- Class A did better on average, because its median is higher.
- Class A was more consistent, because its interquartile range is smaller.
? One sentence about average and one about spread. Mention the test scores, not only the numbers.
= xm-t25|maths|3|m-statistics|Work out|In a histogram the bar for 20 < t ≤ 35 has a frequency density of 1.8. The group 35 < t ≤ 40 contains 12 people. (a) How many people are in the group 20 < t ≤ 35? [1 mark] (b) What is the frequency density for 35 < t ≤ 40? [2 marks]
- (a) 15 × 1.8 = 27 people.
- (b) 12 ÷ 5.
- (b) 2.4.
? Frequency = frequency density × class width.
= xm-t26|maths|3|m-trig|Calculate|In triangle PQR, angle P = 38°, angle Q = 75° and QR = 9 cm. Calculate the length of PR. Give your answer to 3 significant figures.
- Uses the sine rule: PR/sin 75° = 9/sin 38°.
- PR = 9 × sin 75° ÷ sin 38°.
- 14.1 cm.
? QR is opposite angle P. PR is opposite angle Q.
= xm-t27|maths|3|m-percent|Calculate|A car loses 15% of its value each year. It is worth £12,000 now. After how many whole years will it first be worth less than £6,000?
- Uses the multiplier 0.85.
- Tries powers: 12,000 × 0.85⁴ is about £6,264 and 12,000 × 0.85⁵ is about £5,324.
- 5 years.
? You are looking for the first year that goes below half.
`);
GQPapers.set('p-maths-1a', 'maths', 'maths-1a', 'Maths practice: half paper, no calculator', 45, 'Half the length of a real paper, in the same style. Higher tier.', 'No calculator. Show your working for every question.');
GQPapers.set('p-maths-2a', 'maths', 'maths-2a', 'Maths practice: half paper, calculator', 45, 'Half the length of a real paper, in the same style. Higher tier.', 'You may use a calculator. Show your working for every question.');
