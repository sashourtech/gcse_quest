/* The course map: every topic, when school is likely to teach it, and which lessons, practice and links belong to it.
     # subject
     * topic-id|name|when|older rating ids|what lifts a grade 4 to 6 answer to 7 to 9
     = lessons in order. Add @y10a to one that belongs to a different term
     g Skills Gym skills
     L label|https://link|note
     + lesson-id|diagram-id|caption     adds a drawing to an older lesson
   when is y9, y10a, y10b, y10c, y11a or y11b (a autumn, b spring, c summer).
   A lesson that names its own topic does not need to be listed here. */
(function (root) {
  'use strict';
  var text = `
# maths
* m-number|Number skills|y9|t1|4 to 6 applies one method. 7 to 9 chooses the method and proves the answer is sensible.
= factors, estimation
g hcf
L BBC Bitesize: highest common factor and lowest common multiple|https://www.bbc.co.uk/bitesize/topics/z2k7g82/articles/zscn46f
L Corbettmaths: LCM and HCF|https://corbettmaths.com/2019/09/02/lowest-common-multiples-lcm-and-highest-common-factors-hcf-practice-questions/
L Corbettmaths: product of primes|https://corbettmaths.com/2019/09/02/product-of-primes-lcm-hcf-practice-questions/
* m-fractions|Fractions, decimals and percentages|y9|t1|4 to 6 converts one at a time. 7 to 9 moves between forms and turns recurring decimals into fractions.
= fractions
g fractions recurring
L BBC Bitesize: adding, subtracting, multiplying and dividing fractions|https://www.bbc.co.uk/bitesize/topics/z2k7g82/articles/zt36b7h
L Corbettmaths: adding fractions|https://corbettmaths.com/2018/04/04/adding-fractions/
L Corbettmaths: recurring decimals|https://corbettmaths.com/2018/04/04/recurring-decimals/
* m-powers|Powers, roots, standard form and surds|y9|t1|4 to 6 applies one rule. 7 to 9 chains rules, including fractional and negative powers.
= indices, standard-form, surds-bounds@y10a
g indices standard surds
L BBC Bitesize: laws of indices|https://www.bbc.co.uk/bitesize/topics/z2k7g82/articles/zf4s9ty
L Corbettmaths: laws of indices|https://corbettmaths.com/2018/04/04/laws-of-indices-2/
L Corbettmaths: standard form|https://corbettmaths.com/2019/08/29/standard-form-practice-questions/
L Corbettmaths: surds|https://corbettmaths.com/2019/08/29/surds-practice-questions/
* m-accuracy|Rounding, bounds and units|y10a|t1|4 to 6 rounds. 7 to 9 combines upper and lower bounds correctly.
= units@y9
g bounds
L BBC Bitesize: rounding numbers|https://www.bbc.co.uk/bitesize/topics/z2k7g82/articles/z7nqs82
L Corbettmaths: limits of accuracy|https://corbettmaths.com/2018/04/04/limits-of-accuracy/
L Corbettmaths: converting areas and volumes|https://corbettmaths.com/2019/09/09/converting-units-for-areas-volumes-practice-questions/
* m-algebra|Algebraic expressions|y9|t2|4 to 6 follows a method. 7 to 9 chooses between methods and proves results.
= expanding, rearranging@y10a, proof@y11a
g expand inverse
L BBC Bitesize: expanding brackets|https://www.bbc.co.uk/bitesize/topics/zq4j39q/articles/zkxk6rd
L Corbettmaths: expanding two brackets|https://corbettmaths.com/2018/04/04/expanding-two-brackets/
L Corbettmaths: factorising quadratics|https://corbettmaths.com/2018/04/04/factorising-quadratics/
L Corbettmaths: changing the subject|https://corbettmaths.com/2018/04/04/changing-the-subject/
L Corbettmaths: algebraic proof|https://corbettmaths.com/2019/09/09/algebraic-proof-practice-questions/
* m-equations|Equations and inequalities|y9|t2|4 to 6 solves a given equation. 7 to 9 forms the equation from a context.
= linear-equations, simultaneous, quadratics
g linear quadratic simultaneous
L BBC Bitesize: solving harder linear equations|https://www.bbc.co.uk/bitesize/topics/zq4j39q/articles/zbjgqyc
L Corbettmaths: solving equations|https://corbettmaths.com/2019/08/28/solving-equations-practice-questions/
L Corbettmaths: simultaneous equations|https://corbettmaths.com/2019/09/05/simultaneous-equations-practice-questions/
L Corbettmaths: solving quadratics|https://corbettmaths.com/2018/04/04/solving-quadratics/
L Corbettmaths: inequalities|https://corbettmaths.com/2019/08/29/inequalities-practice-questions/
* m-sequences|Sequences|y9|t2|4 to 6 finds a linear rule. 7 to 9 finds quadratic rules and explains why.
= sequences
g sequence quadnth
L BBC Bitesize: sequences|https://www.bbc.co.uk/bitesize/topics/zq4j39q/articles/zwwcmbk
L Corbettmaths: nth term|https://corbettmaths.com/2019/09/05/sequences-nth-term-practice-questions/
L Corbettmaths: quadratic nth term|https://corbettmaths.com/2019/09/02/quadratic-nth-term-practice-questions/
* m-lines|Straight-line graphs|y9|t3|4 to 6 reads m and c. 7 to 9 uses gradients to solve geometry.
= linear, coordinate@y10a
g gradient line
L BBC Bitesize: equations of lines and gradient|https://www.bbc.co.uk/bitesize/topics/zq4j39q/articles/zqq96rd
L Corbettmaths: equation of a line|https://corbettmaths.com/2019/08/29/equation-of-a-line-practice-questions/
L Corbettmaths: perpendicular lines|https://corbettmaths.com/2022/10/16/perpendicular-lines-practice-questions/
* m-graphs|Curves and real-life graphs|y10c|t3|4 to 6 plots points. 7 to 9 interprets gradient, area and transformations.
= inequalities-graphs@y10a, functions
+ inequalities-graphs|parabola|A quadratic graph. The roots are where it meets the x-axis.
L BBC Bitesize: using and interpreting graphs|https://www.bbc.co.uk/bitesize/guides/zpk7pbk/revision/1
L Corbettmaths: drawing quadratics|https://corbettmaths.com/2019/09/05/drawing-quadratics-practice-questions/
L Corbettmaths: rates of change|https://corbettmaths.com/2019/09/02/rates-of-change-practice-questions/
L Corbettmaths: trigonometric graphs|https://corbettmaths.com/2018/04/04/trigonometric-graphs-2/
* m-ratio|Ratio and proportion|y10a|t4|4 to 6 shares in a ratio. 7 to 9 handles linked ratios and writes them as equations.
= ratio, bounds-ratio, proportion@y10b
g ratio proportion
L BBC Bitesize: sharing in a ratio|https://www.bbc.co.uk/bitesize/topics/zwrdycw/articles/zcm9xg8
L Corbettmaths: ratios and equations|https://corbettmaths.com/2025/12/19/ratios-and-equations-practice-questions/
L Corbettmaths: direct and inverse proportion|https://corbettmaths.com/2019/09/02/direct-and-inverse-proportion-practice-questions/
* m-percent|Percentage change and growth|y10a|t4|4 to 6 finds one change. 7 to 9 uses multipliers for repeated and reverse change.
= fractions-percent, reverse-percent
g percent reverse compound
L BBC Bitesize: percentage change|https://www.bbc.co.uk/bitesize/topics/zwrdycw/articles/zxghrmn
L Corbettmaths: percentage change|https://corbettmaths.com/2019/09/02/percentage-change-practice-questions/
L Corbettmaths: reverse percentages|https://corbettmaths.com/2019/09/04/reverse-percentages-practice-questions/
L Corbettmaths: compound interest|https://corbettmaths.com/2019/09/02/compound-interest-practice-questions/
* m-rates|Speed, density, pressure and rates|y10b|t4|4 to 6 uses the formula. 7 to 9 converts units and links the rate to a gradient.
= 
g sdt pressure
L BBC Bitesize: units of measure|https://www.bbc.co.uk/bitesize/guides/z8bk2nb/revision/1
L Corbettmaths: speed, distance and time|https://corbettmaths.com/2018/04/04/speed/
L Corbettmaths: density|https://corbettmaths.com/2018/04/04/density-2/
L Corbettmaths: pressure|https://corbettmaths.com/2018/04/04/pressure-2/
* m-angles|Angles, polygons and congruence|y9|t5|4 to 6 finds the angle. 7 to 9 gives a full reason for every step.
= angles, congruence
g polygon
+ angles|parallel-angles|Angles made by a line that crosses two parallel lines
L BBC Bitesize: angles in parallel lines|https://www.bbc.co.uk/bitesize/topics/z8bksg8/articles/zrrqg2p
L Corbettmaths: angles in parallel lines|https://corbettmaths.com/2018/04/04/angles-in-parallel-lines/
L Corbettmaths: angles in polygons|https://corbettmaths.com/2018/04/04/angles-in-polygons-2/
L Corbettmaths: bearings|https://corbettmaths.com/2018/04/04/bearings-2/
L Corbettmaths: congruent triangles|https://corbettmaths.com/2018/04/04/congruent-triangles-2/
* m-area|Perimeter, area and volume|y10b|t5|4 to 6 uses one formula. 7 to 9 combines shapes and works backwards.
= circles
g circle volume sector similar
L BBC Bitesize: area of circles and sectors|https://www.bbc.co.uk/bitesize/topics/z8bksg8/articles/zhnb6rd
L Corbettmaths: area of a circle|https://corbettmaths.com/2018/04/04/area-of-a-circle/
L Corbettmaths: area of a sector|https://corbettmaths.com/2018/04/04/area-of-a-sector/
L Corbettmaths: volume of a prism|https://corbettmaths.com/2019/09/09/volume-of-a-prism-practice-questions/
L Corbettmaths: volume of a cone|https://corbettmaths.com/2019/09/09/volume-of-a-cone-practice-questions/
* m-trig|Pythagoras and trigonometry|y9|t5|4 to 6 uses one theorem. 7 to 9 chooses the right rule in a multi-step problem.
= pythagoras, trigonometry, trig-advanced@y11a
g pythagoras trig sinrule
+ trigonometry|right-triangle|Name the sides from the angle that you are using.
L BBC Bitesize: right-angled trigonometry|https://www.bbc.co.uk/bitesize/topics/z8bksg8/articles/zck7rmn
L Corbettmaths: Pythagoras|https://corbettmaths.com/2019/09/02/pythagoras-practice-questions/
L Corbettmaths: trigonometry|https://corbettmaths.com/2019/08/29/trigonometry-practice-questions/
L Corbettmaths: sine rule and cosine rule|https://corbettmaths.com/2019/09/09/sine-rule-and-cosine-rule-practice-questions/
* m-circles|Circle theorems|y10c|t5|4 to 6 recalls a theorem. 7 to 9 justifies each step and links two or more.
= circle-theorems
g circlerules
+ circle-theorems|circle-theorems|Four of the circle theorems
L BBC Bitesize: circle theorems|https://www.bbc.co.uk/bitesize/topics/z8bksg8/articles/zpsgtcw
L Corbettmaths: circle theorems|https://corbettmaths.com/2018/04/04/circle-theorems-2/
* m-transform|Transformations, constructions and vectors|y9|t5|4 to 6 describes the change. 7 to 9 combines changes and proves results with vectors.
= transformations, constructions
g vector
+ transformations|transform|Four ways to move or change a shape
L BBC Bitesize: enlargement|https://www.bbc.co.uk/bitesize/topics/z8bksg8/articles/zvg8ywx
L Corbettmaths: mixed transformations|https://corbettmaths.com/2026/03/09/transformations-mixture-practice-questions/
L Corbettmaths: constructions|https://corbettmaths.com/2018/04/04/constructions-2/
L Corbettmaths: loci|https://corbettmaths.com/2018/04/04/loci-2/
L Corbettmaths: column vectors|https://corbettmaths.com/2021/07/12/column-vectors-practice-questions/
* m-probability|Probability|y9|t6|4 to 6 reads a diagram. 7 to 9 sets up the diagram and works with conditions.
= probability, venn@y10c
g prob expected
+ venn|venn-sets|Venn diagrams: what each shaded part means
L BBC Bitesize: tree diagrams|https://www.bbc.co.uk/bitesize/topics/z9v4p39/articles/zk7m46f
L Corbettmaths: tree diagrams|https://corbettmaths.com/2019/09/05/tree-diagrams-practice-questions/
L Corbettmaths: conditional probability|https://corbettmaths.com/2019/09/04/conditional-probability-practice-questions/
* m-statistics|Statistics|y9|t6|4 to 6 reads a chart. 7 to 9 compares distributions in context.
= averages, data@y10c
g mean tablemean
+ data|box-plot|How to read a box plot
L BBC Bitesize: averages from a grouped table|https://www.bbc.co.uk/bitesize/topics/zcfrtyc/articles/zxsy239
L Corbettmaths: averages and range|https://corbettmaths.com/2019/08/28/mean-mode-median-range-practice-questions/
L Corbettmaths: estimated mean|https://corbettmaths.com/2019/08/28/estimated-mean-practice-questions/
L Corbettmaths: cumulative frequency and box plots|https://corbettmaths.com/2019/09/02/cumulative-frequency-and-box-plot-practice-questions/
L Corbettmaths: scatter graphs|https://corbettmaths.com/2019/08/29/scatter-graphs-practice-questions/

# combined-science
* s-cells|Biology: cells|y9|t1|4 to 6 names parts. 7 to 9 links structure to function in a new example.
= cells, microscopy, mitosis
g magnify masschange
L BBC Bitesize: cell biology|https://www.bbc.co.uk/bitesize/topics/z2mttv4
L Physics and Maths Tutor: cell biology|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/cell-biology/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-organisation|Biology: organisation|y9|t1|4 to 6 describes organs. 7 to 9 links surface area, distance and gradient.
= organisation, circulation, health
L BBC Bitesize: organisation|https://www.bbc.co.uk/bitesize/topics/zwj22nb
L Physics and Maths Tutor: organisation|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/organisation/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-infection|Biology: infection and response|y9|t2|4 to 6 lists defences. 7 to 9 explains memory cells and judges trials.
= infection
L BBC Bitesize: infection and response|https://www.bbc.co.uk/bitesize/topics/z9kww6f
L Physics and Maths Tutor: infection and response|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/infection-and-response/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-bioenergetics|Biology: bioenergetics|y10a|t2|4 to 6 recalls equations. 7 to 9 explains limiting factors from data.
= bio-energy@y9
L BBC Bitesize: bioenergetics|https://www.bbc.co.uk/bitesize/topics/zgr997h
L Physics and Maths Tutor: bioenergetics|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/bioenergetics/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-homeostasis|Biology: homeostasis and response|y10b||4 to 6 names hormones. 7 to 9 traces a negative feedback loop.
= homeostasis, nervous, hormones
+ nervous|reflex-arc|The path of a reflex
L BBC Bitesize: homeostasis and response|https://www.bbc.co.uk/bitesize/topics/zyybb82
L Physics and Maths Tutor: homeostasis and response|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/homeostasis-and-response/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-inheritance|Biology: inheritance and evolution|y11a||4 to 6 completes a Punnett square. 7 to 9 explains the mechanism and weighs the evidence.
= inheritance
g cross
L BBC Bitesize: inheritance, variation and evolution|https://www.bbc.co.uk/bitesize/topics/zppffcw
L Physics and Maths Tutor: inheritance, variation and evolution|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/inheritance-variation-evolution/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-ecology|Biology: ecology|y10c||4 to 6 describes a cycle. 7 to 9 evaluates sampling and predicts change.
= ecology, ecology-sampling
g quadrat
L BBC Bitesize: ecology|https://www.bbc.co.uk/bitesize/topics/zxxhh39
L Physics and Maths Tutor: ecology|https://www.physicsandmathstutor.com/biology-revision/gcse-aqa/ecology/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-atoms|Chemistry: atoms and the periodic table|y9|t3|4 to 6 counts particles. 7 to 9 explains trends with electrons.
= atoms, separating, history-atom
g particles
+ atoms|atom|A sodium atom
L BBC Bitesize: atomic structure and the periodic table|https://www.bbc.co.uk/bitesize/topics/zcckk2p
L Physics and Maths Tutor: atomic structure and the periodic table|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/atomic-structure-and-periodic-table|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-bonding|Chemistry: bonding and structure|y9|t3|4 to 6 names bonds. 7 to 9 predicts properties from structure.
= bonding
L BBC Bitesize: bonding, structure and properties|https://www.bbc.co.uk/bitesize/topics/z33rrwx
L Physics and Maths Tutor: bonding, structure and properties|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/bonding-structure-properties-of-matter/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-quantitative|Chemistry: quantitative chemistry|y9|t3|4 to 6 finds a formula mass. 7 to 9 links moles, equations and limiting reactants.
= moles
g mr moles concentration
L BBC Bitesize: quantitative chemistry|https://www.bbc.co.uk/bitesize/topics/zsnyy4j
L Physics and Maths Tutor: quantitative chemistry|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/quantitative-chemistry/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-chemical-changes|Chemistry: chemical changes|y10a|t4|4 to 6 recalls reactions. 7 to 9 explains them with electrons and half equations.
= chemical-changes, acids, electrolysis
L BBC Bitesize: chemical changes|https://www.bbc.co.uk/bitesize/topics/zt6ppbk
L Physics and Maths Tutor: chemical changes|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/chemical-changes/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-energy-changes|Chemistry: energy changes|y10c||4 to 6 labels a profile. 7 to 9 calculates and explains bond energies.
= 
g bond
L BBC Bitesize: energy changes|https://www.bbc.co.uk/bitesize/topics/z27xxfr
L Physics and Maths Tutor: energy changes|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/energy-changes/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-rates|Chemistry: rates and equilibrium|y10b|t4|4 to 6 states a trend. 7 to 9 explains it with collisions and predicts shifts.
= rates, rates-practical
g rate
L BBC Bitesize: rate and extent of chemical change|https://www.bbc.co.uk/bitesize/topics/zwdqqhv
L Physics and Maths Tutor: rate and extent of chemical change|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/rate-and-extent-of-chemical-change/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-organic|Chemistry: organic chemistry|y10c||4 to 6 names alkanes. 7 to 9 links molecule size to properties and use.
= organic-analysis
g alkane
+ organic-analysis|alkanes|The first two alkanes, and one alkene
L BBC Bitesize: organic chemistry|https://www.bbc.co.uk/bitesize/topics/z9488mn
L Physics and Maths Tutor: organic chemistry|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/organic-chemistry/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-analysis|Chemistry: chemical analysis|y11a||4 to 6 recalls tests. 7 to 9 uses results to identify and judge purity.
= 
g rf
L BBC Bitesize: chemical analysis|https://www.bbc.co.uk/bitesize/topics/zgbccj6
L Physics and Maths Tutor: chemical analysis|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/chemical-analysis/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-atmosphere|Chemistry: the atmosphere|y11b||4 to 6 lists gases. 7 to 9 weighs the evidence and its limits.
= atmosphere-resources
L BBC Bitesize: chemistry of the atmosphere|https://www.bbc.co.uk/bitesize/topics/zysvv9q
L Physics and Maths Tutor: chemistry of the atmosphere|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/chemistry-of-atmosphere/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-resources|Chemistry: using resources|y11b||4 to 6 describes a process. 7 to 9 compares choices with a life cycle assessment.
= water
L BBC Bitesize: using resources|https://www.bbc.co.uk/bitesize/topics/zptnng8
L Physics and Maths Tutor: using resources|https://www.physicsandmathstutor.com/chemistry-revision/gcse-aqa/using-resources/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-energy|Physics: energy|y9|t5|4 to 6 substitutes values. 7 to 9 tracks transfers and picks the right equation.
= energy, efficiency
g ke gpe efficiency shc power
+ efficiency|sankey|A Sankey diagram shows useful and wasted energy.
L BBC Bitesize: energy|https://www.bbc.co.uk/bitesize/topics/z89ddxs
L Physics and Maths Tutor: energy|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/energy/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-electricity|Physics: electricity|y9|t5|4 to 6 uses V = IR. 7 to 9 analyses whole circuits and explains graphs.
= electricity, mains
g ohm charge epower
L BBC Bitesize: electricity|https://www.bbc.co.uk/bitesize/topics/zcg44qt
L Physics and Maths Tutor: electricity|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/electricity/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-particles|Physics: particle model|y9||4 to 6 recalls states. 7 to 9 explains energy changes without a temperature change.
= particles
g density latent
+ particles|states|Particles in a solid, a liquid and a gas
L BBC Bitesize: particle model of matter|https://www.bbc.co.uk/bitesize/topics/z3ybb82
L Physics and Maths Tutor: particle model of matter|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/particle-model-of-matter/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-nuclear|Physics: atomic structure and radiation|y10a||4 to 6 names radiation. 7 to 9 matches properties to uses and risks.
= radiation
g halflife
L BBC Bitesize: atomic structure|https://www.bbc.co.uk/bitesize/topics/zshssrd
L Physics and Maths Tutor: atomic structure|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/atomic-structure/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-forces|Physics: forces|y11a|t6|4 to 6 describes motion. 7 to 9 reads graphs, resolves forces and judges a method.
= forces, newton, springs
g speed accel force weight work spring motion momentum
L BBC Bitesize: forces|https://www.bbc.co.uk/bitesize/topics/ztmttv4
L Physics and Maths Tutor: forces|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/forces/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-waves|Physics: waves|y10b|t6|4 to 6 labels a wave. 7 to 9 applies wave speed and explains refraction.
= waves, em-spectrum
g wave
+ waves|refraction|Refraction: light bends when it changes speed.
L BBC Bitesize: waves|https://www.bbc.co.uk/bitesize/topics/z2j22nb
L Physics and Maths Tutor: waves|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/waves/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.
* s-magnetism|Physics: magnetism|y11b||4 to 6 describes fields. 7 to 9 applies the motor effect to a new device.
= magnetism
g wireforce
L BBC Bitesize: magnetism and electromagnetism|https://www.bbc.co.uk/bitesize/topics/zwkww6f
L Physics and Maths Tutor: magnetism and electromagnetism|https://www.physicsandmathstutor.com/physics-revision/gcse-aqa/magnetism-and-electromagnetism/|Exam questions with answers. Use the sets marked H for Higher. A few questions are for separate science only.

# history
* h-y9|The twentieth century (Year 9)|y9||Use precise dates and names, then say why they mattered.
= ww2, migration-rights, cold-war
L BBC Bitesize: the Cold War, 1948 to 1960|https://www.bbc.co.uk/bitesize/guides/zxds4j6/revision/1
* h-skills|Sources, interpretations and exam craft|y9|h6|Use what the source says and where it comes from for the stated enquiry.
= source-skills, causation, twelve-marker@y10b
L The National Archives: education|https://www.nationalarchives.gov.uk/education/|Real sources. Practise asking who made it, when and why.
* h-asia-1|Asia: conflict in Korea|y10a|h2|Weigh the roles of states and individuals.
= korea
L BBC Bitesize: the Korean War|https://www.bbc.co.uk/bitesize/guides/zxds4j6/revision/2
L National Army Museum: Korean War|https://www.nam.ac.uk/explore/korean-war|Read this for the British part in the war.
* h-asia-2|Asia: escalation in Vietnam|y10a|h2|Explain how one decision led to the next.
= vietnam
L BBC Bitesize: the Vietnam War|https://www.bbc.co.uk/bitesize/guides/zyh9mnb/revision/1|The nearest Bitesize page. It covers less than your course.
* h-asia-3|Asia: the ending of conflict in Vietnam|y10a|h2|Balance military, political and public reasons.
= vietnam-end, timeline-asia
L BBC Bitesize: the Vietnam War|https://www.bbc.co.uk/bitesize/guides/zyh9mnb/revision/1|The nearest Bitesize page. It covers less than your course.
* h-ger-1|Germany: the growth of democracy|y10b|h1|Link causes to consequences with dates.
= kaiser, weimar
L BBC Bitesize: Germany before the First World War|https://www.bbc.co.uk/bitesize/guides/z36wycw/revision/1
L BBC Bitesize: Weimar Germany, 1918 to 1924|https://www.bbc.co.uk/bitesize/guides/z8vt9qt/revision/1
L BBC Bitesize: quiz on Germany and the growth of democracy|https://www.bbc.co.uk/bitesize/topics/zskcg82/articles/zymf46f
* h-ger-2|Germany: the Depression and Hitler|y10b|h1|Show how several causes worked together.
= hitler-power
L BBC Bitesize: Hitler into power, 1929 to 1934|https://www.bbc.co.uk/bitesize/guides/zckbmnb/revision/1
L BBC Bitesize: quiz on Germany and the Depression|https://www.bbc.co.uk/bitesize/topics/zskcg82/articles/z3y9239
* h-ger-3|Germany: life under the Nazis|y10b|h1|Show how experiences differed between groups and over time.
= nazi-life, timeline-germany
L BBC Bitesize: life in Nazi Germany, 1933 to 1939|https://www.bbc.co.uk/bitesize/guides/zp3p82p/revision/1
L BBC Bitesize: the Second World War and Germany|https://www.bbc.co.uk/bitesize/guides/z3h7bk7/revision/1
L BBC Bitesize: quiz on life under the Nazis|https://www.bbc.co.uk/bitesize/topics/zskcg82/articles/z7xvkhv
* h-eliz-1|Elizabeth: court and Parliament|y10c|h4|Judge problems and responses with precise evidence.
= court
L BBC Bitesize: the early rule of Elizabeth I|https://www.bbc.co.uk/bitesize/guides/zqt9xsg/revision/1
L BBC Bitesize: quiz on court and Parliament|https://www.bbc.co.uk/bitesize/topics/zxgvfrd/articles/zs4xywx
* h-eliz-2|Elizabeth: life in the time|y10c|h4|Say who gained, who did not, and why.
= armada-society
L BBC Bitesize: life in Elizabethan England|https://www.bbc.co.uk/bitesize/guides/zy68tyc/revision/1
L BBC Bitesize: quiz on life in Elizabethan times|https://www.bbc.co.uk/bitesize/topics/zxgvfrd/articles/z9n9239
* h-eliz-3|Elizabeth: troubles at home and abroad|y10c|h4|Link religion, plots and foreign policy.
= plots
L BBC Bitesize: challenges to the rule of Elizabeth I|https://www.bbc.co.uk/bitesize/guides/zcnqsg8/revision/1
L BBC Bitesize: quiz on troubles at home and abroad|https://www.bbc.co.uk/bitesize/topics/zxgvfrd/articles/zjskmbk
* h-site|Elizabeth: the historic environment|y11b|h5|Connect features of the site to the wider history.
= 
L Historic England: Burghley Almshouses, Stamford|https://historicengland.org.uk/listing/the-list/list-entry/1360415|The official record of the building.
L Burghley House: Lord Burghley's Hospital|https://burghley.co.uk/about-us/the-estate/charitable-trusts/lord-burghleys-hospital|The history of the almshouses, with an early draft of the rules.
* h-health-1|Health: medicine stands still|y11a|h3|Explain why ideas lasted, not only what they were.
= medieval-medicine
L BBC Bitesize: medieval medicine|https://www.bbc.co.uk/bitesize/guides/z3xb3j6/revision/1
* h-health-2|Health: the beginnings of change|y11a|h3|Separate new knowledge from new treatment.
= renaissance-medicine
L BBC Bitesize: Renaissance medicine|https://www.bbc.co.uk/bitesize/guides/z8yd8hv/revision/1
* h-health-3|Health: a revolution in medicine|y11a|h3|Show how factors work together.
= nineteenth-medicine
L BBC Bitesize: a revolution in medicine|https://www.bbc.co.uk/bitesize/guides/z6kt6g8/revision/1
L BBC Bitesize: medicine and the Industrial Revolution|https://www.bbc.co.uk/bitesize/guides/zf7yf82/revision/1
* h-health-4|Health: modern medicine|y11b|h3|Compare the pace of change across periods.
= modern-medicine, factors-medicine
L BBC Bitesize: into the twentieth century|https://www.bbc.co.uk/bitesize/guides/zcn94xs/revision/1
L BBC Bitesize: modern medicine|https://www.bbc.co.uk/bitesize/guides/z7cm2v4/revision/1

# rs
* r-y9|Buddhism, philosophy and ethics (Year 9)|y9||Explain ideas in your own words, then test them.
= buddha, eightfold, philosophy
L BBC Bitesize: the Buddha and his teachings|https://www.bbc.co.uk/bitesize/guides/zj4g4qt/revision/1
* r-exam|Answering RS questions|y9||Meet the exact demand of each question type.
= answering, question-types
* r-chr-beliefs-1|Christianity beliefs: God, creation and evil|y10a|r1|Show different Christian views and where they come from.
= god, creation, christian-sources
L BBC Bitesize: the nature of God in Christianity|https://www.bbc.co.uk/bitesize/guides/zf626yc/revision/1
* r-chr-beliefs-2|Christianity beliefs: Jesus, salvation and life after death|y10a|r1|Link one belief to another.
= jesus, afterlife
L BBC Bitesize: the nature of Jesus|https://www.bbc.co.uk/bitesize/guides/z43f3k7/revision/1
L BBC Bitesize: salvation in Christianity|https://www.bbc.co.uk/bitesize/guides/zdwj382/revision/1
* r-isl-beliefs-1|Islam beliefs: Allah, prophets and books|y10a|r3|Distinguish Sunni and Shi\u2019a where it matters.
= tawhid, prophets
L BBC Bitesize: key beliefs in Islam|https://www.bbc.co.uk/bitesize/guides/zr4r97h/revision/1
L BBC Bitesize: authority in Islam|https://www.bbc.co.uk/bitesize/guides/zkdkw6f/revision/1
* r-isl-beliefs-2|Islam beliefs: angels, destiny and life after death|y10a|r3|Explain how a belief shapes daily life.
= akhirah, islam-sources
L BBC Bitesize: key beliefs in Islam|https://www.bbc.co.uk/bitesize/guides/zr4r97h/revision/1
* r-existence|The existence of God|y10b|r6|Test each argument and its best reply.
= existence, arguments-god
L BBC Bitesize: the design argument|https://www.bbc.co.uk/bitesize/guides/zv2fgwx/revision/3|Written for a different exam board, but the argument is the same.
* r-peace|Religion, peace and conflict|y10c|r7|Apply teachings to real cases.
= peace, ethics-peace
L BBC Bitesize: Christianity, peace and conflict|https://www.bbc.co.uk/bitesize/topics/znrdjsg/articles/z2s8tcw
L BBC Bitesize: Islam, peace and conflict|https://www.bbc.co.uk/bitesize/topics/zf4j7yc/articles/zxxs8p3
* r-chr-practices-1|Christianity practices: worship, sacraments and prayer|y10c|r2|Link practice to belief.
= worship
L BBC Bitesize: practices in Christianity|https://www.bbc.co.uk/bitesize/guides/zdcbcj6/revision/1
* r-chr-practices-2|Christianity practices: festivals, church and mission|y10c|r2|Compare denominations fairly.
= church
L BBC Bitesize: practices in Christianity|https://www.bbc.co.uk/bitesize/guides/zdcbcj6/revision/1
* r-isl-practices-1|Islam practices: worship and the pillars|y11a|r4|Explain meaning as well as actions.
= pillars
L BBC Bitesize: practices in Islam|https://www.bbc.co.uk/bitesize/guides/zhnhsrd/revision/1
* r-isl-practices-2|Islam practices: festivals, pilgrimage and jihad|y11a|r4|Correct common misunderstandings with precise terms.
= sawm-hajj
L BBC Bitesize: practices in Islam|https://www.bbc.co.uk/bitesize/guides/zhnhsrd/revision/1
* r-relationships|Relationships and families|y11a|r5|Argue both sides with sources.
= relationships, relationships-views
L BBC Bitesize: Christianity, relationships and families|https://www.bbc.co.uk/bitesize/topics/znrdjsg/articles/zssy46f
L BBC Bitesize: Islam, relationships and families|https://www.bbc.co.uk/bitesize/topics/zf4j7yc/articles/z3ygwsg
* r-dialogue|Dialogue between religious and non-religious views|y11b|r8|Reach a supported judgement.
= dialogue
L BBC Bitesize: Christianity, religious and non-religious beliefs|https://www.bbc.co.uk/bitesize/topics/znrdjsg/articles/z3fx9ty
L BBC Bitesize: Islam, religious and non-religious beliefs|https://www.bbc.co.uk/bitesize/topics/zf4j7yc/articles/z3vt8p3

# english-language
* e-fiction|Reading fiction (Component 1, Section A)|y9|t1 t2 t3|4 to 6 names a technique. 7 to 9 explains why that exact choice affects the reader.
= inference, language, word-choice, methods, structure@y10a, evaluate@y10a, unseen-fiction@y10a
L BBC Bitesize: analysing fiction|https://www.bbc.co.uk/bitesize/topics/znw4tcw
* e-creative|Creative writing (Component 1, Section B)|y10b|t5|4 to 6 adds many techniques. 7 to 9 controls a few for a deliberate effect.
= creative
L BBC Bitesize: writing fiction|https://www.bbc.co.uk/bitesize/guides/zpr7xsg/revision/1
* e-accuracy|Vocabulary, sentences and accuracy|y9|t6|4 to 6 is mostly correct. 7 to 9 varies sentences on purpose.
= punctuation, vocabulary
L BBC Bitesize: spelling, punctuation and grammar|https://www.bbc.co.uk/bitesize/topics/z9s6cxs
* e-nonfiction|Reading non-fiction (Component 2, Section A)|y10c|t4|4 to 6 lists both views. 7 to 9 links them point by point, including how they are conveyed.
= synthesis, compare
L BBC Bitesize: analysing non-fiction|https://www.bbc.co.uk/bitesize/topics/zvmwfdm
L BBC Bitesize: how to compare texts|https://www.bbc.co.uk/bitesize/guides/z2s9dmn/revision/1
* e-transactional|Writing for a purpose (Component 2, Section B)|y11a|t6|4 to 6 states a view. 7 to 9 shapes a line of argument with varied, accurate sentences.
= transactional, speech-writing
L BBC Bitesize: writing non-fiction|https://www.bbc.co.uk/bitesize/guides/z8tg4j6/revision/1
* e-spoken|Spoken language|y10c||4 to 6 informs. 7 to 9 plans for the audience and handles questions well.
= 
L BBC Bitesize: spoken language|https://www.bbc.co.uk/bitesize/topics/zdvpkhv

# english-literature
* l-skills|Essay craft and quotations|y9|t6|4 to 6 quotes long lines. 7 to 9 embeds short quotations in an argument.
= thesis, quotations, essay-shape@y10a
* l-anthology|Poetry anthology|y10a|t4|4 to 6 compares themes. 7 to 9 compares methods and what each poet values.
= poetry, comparing-poems
L Eduqas: notes on the new poetry anthology|https://resources.eduqas.co.uk/Pages/ResourceSingle.aspx?rIid=2197|From the exam board. BBC Bitesize still covers the older anthology, so its poems are not the ones you need.
* l-nineteenth|Nineteenth-century novel|y10b|t2|4 to 6 adds context as a fact. 7 to 9 uses context to sharpen the reading.
= gothic@y9, nineteenth
L BBC Bitesize: nineteenth-century prose|https://www.bbc.co.uk/bitesize/topics/zfgvqyc
L BBC Bitesize: Charles Dickens|https://www.bbc.co.uk/bitesize/topics/zpvsdnb
* l-modern|Modern prose or drama|y10c|t3|4 to 6 describes characters. 7 to 9 treats them as choices the writer made.
= prose-drama, characters
L BBC Bitesize: modern drama|https://www.bbc.co.uk/bitesize/topics/zwkrxg8|Choose your own text once school names it.
L BBC Bitesize: modern prose|https://www.bbc.co.uk/bitesize/topics/z7tmg2p
* l-unseen|Unseen poetry|y10c|t5|4 to 6 summarises. 7 to 9 offers a reading, then tests it against form and sound.
= poetry-form, unseen
L BBC Bitesize: writing about poetry|https://www.bbc.co.uk/bitesize/topics/z3dcg82
* l-shakespeare|Shakespeare|y11a|t1|4 to 6 explains what happens. 7 to 9 argues what Shakespeare is doing and why.
= shakespeare, verse, tragedy
L BBC Bitesize: Shakespeare|https://www.bbc.co.uk/bitesize/topics/z84b239|Choose your own play once school names it.
`;
  var PK = root.GQPack, LS = root.GQLessons, by = {}, byTopic = {}, info = {}, extras = {}, subject = '', topic = null, order = 0;
  function add(id, when) { info[id] = { rank: order++, when: when || topic.when }; topic.lessons.push(id); }
  text.trim().split('\n').forEach(function (line) {
    var tag = line[0], rest = line.slice(2), p = rest.split('|');
    if (!line.trim()) return;
    if (tag === '#') { subject = rest.trim(); by[subject] = []; }
    else if (tag === '*') { topic = { id: p[0], name: p[1], when: p[2], from: p[3] ? p[3].split(' ') : [], tip: p[4], lessons: [], links: [], gym: [], subject: subject }; by[subject].push(topic); byTopic[topic.id] = topic; }
    else if (tag === '=') rest.split(',').forEach(function (x) { var y = x.trim().split('@'); if (y[0]) add(subject + '-' + y[0], y[1]); });
    else if (tag === 'g') topic.gym = rest.trim().split(/\s+/);
    else if (tag === 'L') topic.links.push([p[0], p[1], p[2] || '']);
    else if (tag === '+') { var e = extras[subject + '-' + p[0]] = extras[subject + '-' + p[0]] || {}; (e.diagrams = e.diagrams || []).push({ id: p[1], caption: p[2] || '' }); }
  });
  Object.keys(by).forEach(function (s) {
    var where = {}; by[s].forEach(function (t) { t.lessons.forEach(function (id) { where[id] = t.id; }); });
    LS[s].forEach(function (u) { u.lessons.forEach(function (l) {
      if (where[l.id]) l.topic = where[l.id];
      else if (l.topic && byTopic[l.topic]) { topic = byTopic[l.topic]; order = 0; info[l.id] = { rank: 0, when: topic.when }; topic.lessons.push(l.id); }
    }); });
    /* Rank by topic, then by place in the topic. */
    by[s].forEach(function (t, i) { t.lessons.forEach(function (id, n) { info[id].rank = i * 1000 + n; }); });
    /* The checklist follows this map. Older, broader topics are kept but hidden, so nothing that was rated is lost. */
    PK.subjects[s].topics = by[s].map(function (t) { return { id: t.id, name: t.name, tip: t.tip }; }).concat(PK.subjects[s].topics.map(function (t) { return Object.assign({}, t, { retired: true }); }));
  });
  /* A rating given to an older, broader topic is copied to the finer topics inside it. The old rating stays too. */
  function carryRatings(p) {
    var worst = { r: 0, a: 1, g: 2 };
    Object.keys(by).forEach(function (s) { by[s].forEach(function (t) {
      var key = s + ':' + t.id; if (p.rag[key]) return;
      var old = t.from.map(function (f) { return p.rag[s + ':' + f]; }).filter(Boolean).sort(function (a, b) { return worst[a] - worst[b]; })[0];
      if (old) p.rag[key] = old;
    }); });
    return p;
  }
  root.GQMap = {
    topics: function (s) { return by[s] || []; }, find: function (id) { return byTopic[id] || null; },
    rank: function (l) { return info[l.id] ? info[l.id].rank : 1e6; }, when: function (l) { return info[l.id] ? info[l.id].when : ''; },
    extra: function (l) { return extras[l.id] || {}; }, carryRatings: carryRatings, extras: extras
  };
})(typeof window !== 'undefined' ? window : globalThis);
