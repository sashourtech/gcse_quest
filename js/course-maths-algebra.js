/* Maths in full: algebra, sequences and graphs (AQA 8300, Higher tier). Original study notes. */
GQBuild('maths', `
# Year 9|Algebra in depth|algebra-depth
= algebra-language|The language of algebra and substitution|m-algebra
- An expression has no equals sign: 3x + 2. An equation is true for certain values: 3x + 2 = 11. A formula links quantities: A = lw.
- An identity is true for every value and uses ≡, as in 2(x + 3) ≡ 2x + 6.
- 3ab² means 3 × a × b × b. Only the b is squared.
- Collect like terms only. 4x and 4x² are not alike.
- When you substitute a negative number, put it in brackets.
E Find 3a² - 2b when a = -2 and b = 5.
> a² = (-2)² = 4.
> 3 × 4 = 12 and 2 × 5 = 10.
> 12 - 10 = 2.
C What is an identity?|A statement that is true for every value
C Simplify 5x + 3y - 2x + y.|3x + 4y
C What does 3ab² mean?|3 × a × b × b
Q Which is an identity?|2(x + 3) ≡ 2x + 6|2x = 6|A = lw|x + 3|It is true for all x.
Q If x = -3, then x² - 2x =|15|3|-15|-3|9 + 6.
Q 4p × 3p² =|12p³|7p³|12p²|7p²|Multiply numbers and add powers.
= factorising-harder|Factorising harder quadratics|m-algebra
- Always look for a common factor first.
- Difference of two squares: a² - b² = (a + b)(a - b).
- For ax² + bx + c (Higher), find two numbers that multiply to a × c and add to b. Split the middle term, then factorise in pairs.
- Check by expanding.
E Factorise 6x² + 7x - 3.
> 6 × -3 = -18. The numbers 9 and -2 multiply to -18 and add to 7.
> 6x² + 9x - 2x - 3 = 3x(2x + 3) - 1(2x + 3).
> (3x - 1)(2x + 3).
C Factorise x² - 49.|(x + 7)(x - 7)
C Factorise 2x² + 6x.|2x(x + 3)
C For 3x² + 10x + 8, which two numbers do you need?|6 and 4: they multiply to 24 and add to 10
Q 9x² - 25 =|(3x + 5)(3x - 5)|(9x + 5)(x - 5)|(3x - 5)²|(3x + 5)²|Difference of two squares.
Q 2x² + 5x + 3 =|(2x + 3)(x + 1)|(2x + 1)(x + 3)|(2x + 5)(x + 1)|2(x + 3)(x + 1)|Expand to check: 2x² + 2x + 3x + 3.
Q 5x² - 20, fully factorised, is|5(x + 2)(x - 2)|5(x² - 4)|5(x - 2)²|(5x - 10)²|Take out 5, then use two squares.
= triple-brackets|Expanding two and three brackets|m-algebra
- For two brackets multiply every term in one by every term in the other. You should have four products.
- (x + a)² = x² + 2ax + a². It is not x² + a².
- For three brackets (Higher), expand two of them, simplify, then multiply by the third.
- Line up like powers so that collecting terms is easy.
E Expand (x + 1)(x + 2)(x - 3).
> (x + 1)(x + 2) = x² + 3x + 2.
> Multiply by x: x³ + 3x² + 2x. Multiply by -3: -3x² - 9x - 6.
> Add: x³ - 7x - 6.
C Expand (x + 5)².|x² + 10x + 25
C Expand (x + 2)(x - 2).|x² - 4
C What is the highest power when three linear brackets are multiplied?|x³
Q (x - 4)² =|x² - 8x + 16|x² + 16|x² - 16|x² - 8x - 16|Twice -4x is -8x.
Q x(x + 2)(x + 3) =|x³ + 5x² + 6x|x³ + 6x² + 5x|x² + 5x + 6|x³ + 6|Expand the brackets, then multiply by x.
Q (2x + 1)(3x - 2) =|6x² - x - 2|6x² + x - 2|6x² - 2|5x² - x - 2|-4x + 3x = -x.
= algebraic-fractions|Algebraic fractions (Higher)|m-algebra
- To simplify, factorise the top and the bottom, then cancel a factor that both share.
- You can only cancel factors, not single terms. In (x + 2)/x nothing cancels.
- To add or subtract, make a common denominator, as with number fractions.
- To solve an equation with fractions, multiply every term by the denominators.
E Simplify (x² - 9)/(x² + 5x + 6).
> Top: (x + 3)(x - 3). Bottom: (x + 2)(x + 3).
> Cancel (x + 3).
> (x - 3)/(x + 2).
C Simplify 3x/6x².|1/(2x)
C Write 1/x + 1/y as one fraction.|(x + y)/(xy)
C Can you cancel the x in (x + 2)/x?|No, x is not a factor of the whole top
Q 2/(x + 1) + 3/x =|(5x + 3)/(x(x + 1))|5/(2x + 1)|(5x + 2)/(x(x + 1))|6/(x(x + 1))|2x + 3(x + 1) = 5x + 3.
Q If (x + 3)/4 = 5, then x =|17|2|23|8|x + 3 = 20.
Q (x² - 4)/(x + 2) =|x - 2|x + 2|x² - 2|x - 4|The top is (x + 2)(x - 2).
= functions-notation|Functions: inverse and composite (Higher)|m-algebra
- f(x) = 2x + 3 is a rule that turns an input, x, into an output. f(4) means put 4 in place of x.
- fg(x) means do g first, then f. The function nearest to x acts first.
- f⁻¹(x) is the inverse. It undoes f.
- To find it: write y = f(x), make x the subject, then swap the letters.
E f(x) = 2x + 3 and g(x) = x². Find fg(4) and f⁻¹(11).
> g(4) = 16, then f(16) = 35.
> y = 2x + 3 gives x = (y - 3)/2, so f⁻¹(x) = (x - 3)/2.
> f⁻¹(11) = 4.
C In fg(x), which function acts first?|g
C f(x) = 5x. What is f⁻¹(x)?|x/5
C f(x) = x² + 1. What is f(-2)?|5
Q f(x) = 3x - 1. f(4) =|11|13|12|7|3 × 4 - 1.
Q The inverse of f(x) = (x + 2)/5 is|5x - 2|5x + 2|(x - 2)/5|x/5 - 2|Multiply by 5, then subtract 2.
Q f(x) = x + 1 and g(x) = 2x. gf(3) =|8|7|6|9|f first gives 4, then double it.
= inequalities|Solving and showing inequalities|m-equations
- Solve like an equation. If you multiply or divide by a negative number, turn the sign round.
- On a number line an open circle means not included. A filled circle means included.
- On a graph, use a dashed line for < or > and a solid line for ≤ or ≥. Test a point to choose which side to shade.
- Quadratic inequality (Higher): find the roots, sketch the curve, then decide which part is above or below zero.
E Solve x² - 5x + 6 < 0.
> (x - 2)(x - 3) = 0 gives x = 2 and x = 3.
> The curve is U-shaped, so it is below zero between the roots.
> 2 < x < 3.
C Solve -2x > 8.|x < -4
C List the integers with -1 ≤ x < 3.|-1, 0, 1, 2
C What does an open circle mean on a number line?|That value is not included
Q 3x - 4 ≤ 11 gives|x ≤ 5|x ≥ 5|x < 5|x ≤ 7/3|3x ≤ 15.
Q x² > 16 gives|x > 4 or x < -4|x > 4 only|-4 < x < 4|x > 8|Large negatives also work.
Q The line for y > 2 should be drawn|dashed|solid|curved|vertical|y = 2 itself is not included.
= forming-equations|Forming equations from words and shapes|m-equations
- Choose a letter for the unknown and say what it stands for.
- Write each fact in terms of that letter, then join them with an equals sign.
- Common sources: perimeter, angles, ages, costs and consecutive numbers.
- After solving, reread the question. You may need the area or the larger number, not x.
E A rectangle is 5 cm longer than it is wide. Its perimeter is 38 cm. Find its area.
> Let the width be x: 2x + 2(x + 5) = 38.
> 4x + 10 = 38, so x = 7. The length is 12.
> Area = 7 × 12 = 84 cm².
C Write "3 less than twice n".|2n - 3
C A triangle has angles x, 2x and 3x. Find x.|30°
C Write three consecutive integers starting with n.|n, n + 1, n + 2
Q Three consecutive integers add to 72. The largest is|25|24|23|26|23 + 24 + 25.
Q A taxi costs £3 plus £2 a mile. A trip costs £17. How long is it?|7 miles|10 miles|8.5 miles|14 miles|2m + 3 = 17.
Q "I double a number, add 7 and get 31." The equation is|2n + 7 = 31|2(n + 7) = 31|n² + 7 = 31|7n + 2 = 31|Double first, then add.
= completing-square|Completing the square and the formula (Higher)|m-equations
- Completing the square: x² + bx = (x + b/2)² - (b/2)².
- y = (x + p)² + q has its turning point at (-p, q).
- The formula gives x = (-b ± √(b² - 4ac)) ÷ 2a. Write a, b and c down first, with their signs.
- b² - 4ac tells you the number of solutions: positive gives two, zero gives one, negative gives none.
E Solve x² + 6x + 2 = 0. Give exact answers.
> (x + 3)² - 9 + 2 = 0.
> (x + 3)² = 7, so x + 3 = ±√7.
> x = -3 + √7 or x = -3 - √7.
C Write x² + 8x in completed square form.|(x + 4)² - 16
C Where is the turning point of y = (x - 2)² + 5?|(2, 5)
C When does a quadratic have no real solutions?|When b² - 4ac is negative
Q For 2x² + 3x - 4 = 0, what are a, b and c?|2, 3, -4|2, 3, 4|3, 2, -4|2, -3, 4|Keep the signs.
Q b² - 4ac for x² - 4x + 4 is|0|32|-16|8|16 - 16, so there is one solution.
Q (x + 1)² = 9 gives|x = 2 or -4|x = 2 only|x = 8 or -10|x = 3 or -3|x + 1 = 3 or -3.
= simultaneous-quadratic|Simultaneous equations with a curve (Higher)|m-equations
- One equation is a line and the other a quadratic or a circle.
- Rearrange the linear equation, then substitute it into the curve.
- Solve the quadratic you get. There may be two, one or no solutions.
- Use the linear equation to find y for each x, and give the answers in pairs.
E Solve y = x + 1 and x² + y² = 25.
> x² + (x + 1)² = 25, so 2x² + 2x - 24 = 0 and x² + x - 12 = 0.
> (x + 4)(x - 3) = 0, so x = 3 or x = -4.
> The pairs are (3, 4) and (-4, -3).
C How many times can a line meet a circle?|0, 1 or 2
C Which equation do you rearrange first?|The linear one
C What must you give at the end?|Pairs of x and y values
Q y = x² and y = 2x + 3 meet where x =|3 and -1|-3 and 1|1 and 3|3 only|x² - 2x - 3 = 0.
Q At x = -1 on y = 2x + 3, y =|1|-1|5|2|-2 + 3.
Q A line that touches a curve at one point is|a tangent|a chord|a radius|an axis|The quadratic has one solution.
= iteration|Iteration (Higher)|m-equations
- Iteration means using a formula again and again, putting each answer back in.
- xₙ₊₁ means the next value and xₙ means the one you have now.
- On a calculator type the first value and press =. Then type the formula using ANS and keep pressing =.
- If f(x) changes sign between two values and the curve is unbroken, there is a solution between them.
- Write down each answer to more figures than you need.
E Use xₙ₊₁ = √(5 + xₙ) with x₀ = 2 to find x₁, x₂ and x₃.
> x₁ = √7 = 2.6458.
> x₂ = √7.6458 = 2.7651.
> x₃ = √7.7651 = 2.7866. The values are closing in on a solution of x² - x - 5 = 0.
C What does a change of sign show?|There is a solution between the two values
C Which calculator key helps with iteration?|ANS
C What does xₙ₊₁ mean?|The next value in the sequence
Q f(x) = x² - x - 5. f(2) and f(3) are|-3 and 1|3 and 1|-3 and -1|1 and -5|The sign changes, so a root lies between.
Q x² - x - 5 = 0 can be rearranged to|x = √(x + 5)|x = √(x - 5)|x = x² + 5|x = 5 - x²|x² = x + 5.
Q xₙ₊₁ = (xₙ + 6)/2 and x₁ = 4. x₂ =|5|8|3|7|10 ÷ 2.
= special-sequences|Special and geometric sequences|m-sequences
- Square numbers: 1, 4, 9, 16. Cube numbers: 1, 8, 27, 64. Triangular numbers: 1, 3, 6, 10, 15.
- Fibonacci type: add the previous two terms to get the next.
- Geometric: multiply by the same number each time. That number is the common ratio.
- The nth term of a geometric sequence is first term × ratio^(n - 1) (Higher).
E Find the next term and the nth term of 3, 6, 12, 24.
> The ratio is 2.
> The next term is 48.
> The nth term is 3 × 2^(n - 1).
C What is the 5th triangular number?|15
C What is the rule for a Fibonacci-type sequence?|Add the previous two terms
C What is the common ratio of 80, 40, 20?|1/2
Q The next term in 1, 8, 27, 64 is|125|81|100|128|These are cubes.
Q The next term in 2, 5, 7, 12 is|19|17|14|24|7 + 12.
Q Which sequence is geometric?|5, 10, 20, 40|5, 10, 15, 20|1, 4, 9, 16|1, 3, 6, 10|It doubles each time.
= quadratic-nth|The nth term of a quadratic sequence (Higher)|m-sequences
- Find the first differences, then the second differences. If the second differences are equal, the sequence is quadratic.
- The number in front of n² is half the second difference.
- Subtract that n² part from the sequence. The numbers left are linear, so find their nth term.
- Add the two parts and test with n = 1 and n = 2.
E Find the nth term of 3, 8, 15, 24, 35.
> First differences 5, 7, 9, 11. The second difference is 2, so start with n².
> Subtract n² (1, 4, 9, 16): this leaves 2, 4, 6, 8, which is 2n.
> The nth term is n² + 2n.
C The second difference is 6. How does the nth term start?|3n²
C How can you check an nth term?|Put in n = 1 and n = 2
C Which differences are equal in a quadratic sequence?|The second differences
Q The 4th term of 2n² + 1 is|33|65|17|9|2 × 16 + 1.
Q 4, 7, 12, 19, 28 has nth term|n² + 3|3n + 1|n² + 2n + 1|2n² + 2|1 + 3, 4 + 3, 9 + 3.
Q A second difference of 4 means the number in front of n² is|2|4|8|1|Halve it.
# Year 10|Graphs in depth|graphs-depth
= plotting-graphs|Plotting graphs from a table|m-lines
- A point is (x, y): along first, then up or down.
- Make a table, work out y for each x, plot the points and join them. Use a ruler for a line and a smooth curve for anything with x².
- x = 3 is a vertical line. y = 3 is a horizontal line.
- A line crosses the y-axis where x = 0 and the x-axis where y = 0.
E Plot y = 2x - 1 for x from -1 to 3.
> The y values are -3, -1, 1, 3 and 5.
> Plot (-1, -3), (0, -1) and so on, then join with a ruler.
> Check: it crosses the y-axis at -1 and goes up 2 for each 1 across.
C What kind of line is x = 3?|Vertical
C Where does y = 4x + 7 cross the y-axis?|(0, 7)
C Where does y = 2x - 6 cross the x-axis?|(3, 0)
Q Which point is on y = 3x - 2?|(2, 4)|(2, 8)|(1, 5)|(0, 2)|3 × 2 - 2 = 4.
Q y = 5 is|a horizontal line|a vertical line|a single point|a line through the origin|y is always 5.
Q One point does not line up with the rest of a straight line. You should|check that calculation|bend the line|rub out the axes|start a new graph|It is usually an arithmetic slip.
= line-equations|Finding the equation of a line|m-lines
- Gradient from two points = change in y ÷ change in x.
- Put the gradient and one point into y = mx + c to find c.
- To compare lines, rearrange each into y = mx + c first.
- Perpendicular lines (Higher): flip the gradient and change its sign. The two gradients multiply to -1.
E Find the line perpendicular to y = 2x + 1 through (4, 3).
> The gradient is -1/2.
> 3 = -1/2 × 4 + c, so c = 5.
> y = -½x + 5.
C What gradient is perpendicular to 3?|-1/3
C What is the gradient between (1, 2) and (4, 11)?|3
C What is the gradient of 2y = 6x + 4?|3
Q The line through (0, 4) and (2, 10) is|y = 3x + 4|y = 4x + 3|y = 6x + 4|y = 3x - 4|6 ÷ 2 = 3.
Q Which is parallel to y = 4x - 1?|2y = 8x + 5|y = -4x|4y = x|y = x/4 - 1|Divide by 2: the gradient is 4.
Q Gradients of 2/3 and -3/2 belong to lines that are|perpendicular|parallel|the same|horizontal|They multiply to -1.
= trig-graphs|Trigonometric and exponential graphs (Higher)|m-graphs
- y = sin x starts at 0, rises to 1 at 90°, falls to -1 at 270° and returns to 0 at 360°.
- y = cos x has the same wave but starts at 1. Both repeat every 360°.
- y = tan x repeats every 180° and has no value at 90° or 270°.
- An exponential graph such as y = 2ˣ passes through (0, 1), rises faster and faster, and never touches the x-axis.
- Use symmetry to find a second solution.
D trig-graphs|sin x and cos x from 0° to 360°.
E Solve sin x = 0.5 for angles from 0° to 360°.
> The calculator gives x = 30°.
> The sine curve is symmetrical about 90°, so 180 - 30 = 150.
> x = 30° or 150°.
C What is the greatest value of sin x?|1
C How often does y = tan x repeat?|Every 180°
C What is cos 0°?|1
Q cos 90° =|0|1|-1|0.5|The curve crosses the axis there.
Q cos x = 0.5 has the solution 60°. The other one up to 360° is|300°|120°|240°|150°|360 - 60.
Q y = 2ˣ crosses the y-axis at|(0, 1)|(0, 2)|(1, 0)|(0, 0)|2⁰ = 1.
= real-life-graphs|Real-life graphs|m-graphs
- Distance-time graph: the gradient is speed, and a flat part means stopped.
- Velocity-time graph: the gradient is acceleration, and the area underneath is distance.
- For filling a container, a narrow part fills quickly so the graph is steep. A wide part gives a gentle slope.
- Always read the axis titles before you interpret a gradient.
E A cyclist rides 6 km in 20 minutes, rests for 10 minutes and rides home in 30 minutes. Find the average speed for the whole trip.
> Total distance: 12 km.
> Total time: 60 minutes = 1 hour.
> 12 km/h.
C What does a flat part on a distance-time graph mean?|Not moving
C What does the gradient of a velocity-time graph show?|Acceleration
C What does the area under a velocity-time graph show?|Distance travelled
Q 15 km in 20 minutes is|45 km/h|30 km/h|5 km/h|300 km/h|There are three lots of 20 minutes in an hour.
Q Water runs steadily into a narrow bottle. The depth graph is|steep|flat|falling|empty|Depth rises quickly.
Q Velocity rises from 0 to 12 m/s in 4 s. The acceleration is|3 m/s²|48 m/s²|8 m/s²|0.33 m/s²|12 ÷ 4.
= gradient-area|Gradients of curves and areas under graphs (Higher)|m-graphs
- To estimate the gradient at a point, draw a tangent, then use two points on the tangent that are far apart.
- A chord, a line between two points on the curve, gives the average rate between them.
- To estimate area under a curve, split it into strips. Treat each as a trapezium or a triangle.
- Say what the answer means in context, with units, and whether it is too big or too small.
E Velocity at 0, 2, 4 and 6 s is 0, 5, 8 and 9 m/s. Estimate the distance.
> First strip: ½ × 2 × 5 = 5.
> Next strips: ½(5 + 8) × 2 = 13 and ½(8 + 9) × 2 = 17.
> Total 35 m. The curve bends above the straight edges, so this is an underestimate.
C What does the gradient of a tangent give?|The rate of change at that moment
C What does the gradient of a chord give?|The average rate of change
C What is the area of a trapezium?|½ × (sum of parallel sides) × height
Q A tangent passes through (1, 3) and (5, 11). Its gradient is|2|0.5|8|3.5|8 ÷ 4.
Q Trapezium strips under a hill-shaped curve give|an underestimate|an overestimate|the exact area|zero|The tops lie below the curve.
Q A strip has parallel sides 4 and 10 and width 5. Its area is|35|70|14|200|½ × 14 × 5.
= circle-equation|The equation of a circle (Higher)|m-graphs
- A circle with centre (0, 0) and radius r has the equation x² + y² = r².
- To test a point, put its coordinates in and see whether both sides match.
- A tangent is at right angles to the radius at the point where it touches.
- So find the gradient of the radius, take the negative reciprocal, then use y = mx + c.
E Find the tangent to x² + y² = 25 at (3, 4).
> The radius has gradient 4/3, so the tangent has gradient -3/4.
> 4 = -3/4 × 3 + c, so c = 25/4.
> y = -¾x + 25/4.
C What is the radius of x² + y² = 49?|7
C What angle does a tangent make with the radius?|90°
C Is (5, 12) on x² + y² = 169?|Yes, because 25 + 144 = 169
Q A circle centred on the origin passes through (6, 8). Its equation is|x² + y² = 100|x² + y² = 14|x² + y² = 10|x² + y² = 48|36 + 64 = 100.
Q The radius to (2, 5) has gradient|5/2|2/5|-2/5|-5/2|Up 5, along 2.
Q The tangent at (2, 5) has gradient|-2/5|5/2|2/5|-5/2|Negative reciprocal of 5/2.
`);
