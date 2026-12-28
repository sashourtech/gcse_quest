/* Starter Curriculum Pack. Original study material, not exam board content.
   Student progress is stored separately and is never held in this file. */
(function (root) {
  'use strict';
  var subjects = {};
  var LINKS = {
    AQA: { label: 'AQA past papers and mark schemes', url: 'https://www.aqa.org.uk/find-past-papers-and-mark-schemes' },
    Edexcel: { label: 'Pearson Edexcel past papers', url: 'https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html' },
    OCR: { label: 'OCR past paper finder', url: 'https://www.ocr.org.uk/qualifications/past-paper-finder/' },
    Eduqas: { label: 'Eduqas qualifications and past papers', url: 'https://www.eduqas.co.uk/' },
    bitesize: { label: 'BBC Bitesize GCSE revision', url: 'https://www.bbc.co.uk/bitesize/levels/z98jmp3' }
  };

  /* topics: "Name|What lifts a 4-6 answer to 7-9" */
  function add(id, name, code, topics, quest) {
    subjects[id] = {
      id: id, name: name, code: code, board: '', specCode: '', versionLabel: 'Starter outline', tier: 'Higher', lastChecked: '',
      topics: topics.map(function (t, i) { var p = t.split('|'); return { id: 't' + (i + 1), name: p[0], tip: p[1] }; }),
      questions: [], cards: [], notes: [], links: [], quests: quest
    };
  }

  add('english-language', 'English Language', 'ENL', [
    'Reading for inference|4-6 finds a clue. 7-9 weighs what two clues suggest together.',
    'Language analysis|4-6 names a technique. 7-9 explains why that exact word affects the reader.',
    'Structure analysis|4-6 describes the order. 7-9 explains why the writer shifts focus at that moment.',
    'Comparing viewpoints|4-6 lists both views. 7-9 links them point by point, including how they are conveyed.',
    'Descriptive and narrative writing|4-6 adds many techniques. 7-9 controls a few for a deliberate effect.',
    'Persuasive writing and accuracy|4-6 states a view. 7-9 shapes a line of argument with varied, accurate sentences.'
  ], ['Draw a 4-panel comic showing how a writer builds tension: wide shot, close detail, pause, turn.', 'Storyboard your own story opening. Caption each panel with one precise verb.', 'From memory, sketch the structure of a text you read today and mark where the focus shifts.']);
  add('english-literature', 'English Literature', 'ENT', [
    'Shakespeare|4-6 explains what happens. 7-9 argues what Shakespeare is doing and why.',
    '19th-century novel|4-6 adds context as a fact. 7-9 uses context to sharpen the reading.',
    'Modern prose or drama|4-6 describes characters. 7-9 treats them as choices the writer made.',
    'Poetry anthology|4-6 compares themes. 7-9 compares methods and what each poet values.',
    'Unseen poetry|4-6 summarises. 7-9 offers a reading, then tests it against form and sound.',
    'Quotation recall|4-6 quotes long lines. 7-9 embeds short, flexible quotations.'
  ], ['Make a dossier card for a key character: one short quotation, one motive, one turning point.', 'Draw a 4-panel concept comic of a theme changing from start to end.', 'From memory, draw a relationship map and label each arrow with a short quotation.']);
  add('maths', 'Mathematics', 'MAT', [
    'Number and indices|4-6 applies one rule. 7-9 chains rules, including surds and bounds.',
    'Algebra and equations|4-6 solves a given equation. 7-9 forms the equation from a context.',
    'Graphs and functions|4-6 plots points. 7-9 interprets gradient, area and transformations.',
    'Ratio and proportion|4-6 shares in a ratio. 7-9 handles linked and compound change.',
    'Geometry and trigonometry|4-6 uses one theorem. 7-9 justifies each step of a multi-stage proof.',
    'Probability and statistics|4-6 reads a chart. 7-9 compares distributions in context.'
  ], ['Turn a worked example into a 4-panel strip: given, plan, working, check.', 'Draw a dossier card for one theorem: diagram, condition for use, common trap.', 'From memory, sketch y = x², then y = (x - 2)² + 3, and label the turning points.']);
  add('combined-science', 'Combined Science', 'SCI', [
    'Cells and organisation|4-6 names parts. 7-9 links structure to function in a new example.',
    'Infection and bioenergetics|4-6 recalls an equation. 7-9 explains limiting factors from data.',
    'Atoms, bonding and moles|4-6 describes bonds. 7-9 predicts properties and calculates amounts.',
    'Chemical changes and rates|4-6 states a trend. 7-9 explains it with particle collisions.',
    'Energy and electricity|4-6 substitutes values. 7-9 picks and rearranges equations, with units.',
    'Forces and waves|4-6 describes motion. 7-9 reads graphs and evaluates a method.'
  ], ['Draw a process as a 4-panel comic with cause and effect arrows.', 'Make a spy-dossier card for a particle: identity, charge, location, mission.', 'From memory, draw a required practical set-up and label the variables.']);
  add('biology', 'Biology', 'BIO', [
    'Cell biology|4-6 names organelles. 7-9 explains adaptations and calculates magnification.',
    'Organisation and transport|4-6 describes organs. 7-9 links surface area and diffusion distance.',
    'Infection and response|4-6 lists defences. 7-9 explains memory cells and evaluates trials.',
    'Bioenergetics|4-6 states equations. 7-9 interprets limiting factor graphs.',
    'Homeostasis|4-6 names hormones. 7-9 traces a negative feedback loop.',
    'Inheritance and ecology|4-6 completes a Punnett square. 7-9 evaluates sampling and evidence.'
  ], ['Draw the immune response as a 4-panel mission: detect, attack, remember, respond faster.', 'Make a dossier card for one organelle.', 'From memory, draw a reflex arc and number each stage.']);
  add('chemistry', 'Chemistry', 'CHE', [
    'Atomic structure and the periodic table|4-6 counts particles. 7-9 explains reactivity trends.',
    'Bonding and structure|4-6 names bond types. 7-9 links structure to melting point and conductivity.',
    'Quantitative chemistry|4-6 finds formula mass. 7-9 solves mole and limiting reactant problems.',
    'Chemical and energy changes|4-6 recalls reactions. 7-9 writes half equations.',
    'Rates and equilibrium|4-6 states effects. 7-9 predicts shifts and justifies them.',
    'Organic chemistry and analysis|4-6 names alkanes. 7-9 identifies unknowns from test results.'
  ], ['Draw collision theory as two panels: before and after raising the temperature.', 'Make a dossier card for one group of the periodic table.', 'From memory, draw an electrolysis cell and label what forms where.']);
  add('physics', 'Physics', 'PHY', [
    'Energy|4-6 substitutes. 7-9 tracks transfers and efficiency in unfamiliar systems.',
    'Electricity|4-6 uses V = IR. 7-9 analyses series and parallel circuits.',
    'Particles and atomic structure|4-6 recalls states. 7-9 explains pressure and half-life data.',
    'Forces and motion|4-6 reads graphs. 7-9 uses gradients, areas and resultant forces.',
    'Waves|4-6 labels a wave. 7-9 applies wave speed and explains refraction.',
    'Magnetism and space|4-6 describes fields. 7-9 applies the motor effect and red-shift.'
  ], ['Storyboard an energy transfer in 4 panels with a running energy budget.', 'Make a dossier card for one equation: meaning, units, when to use it.', 'From memory, draw a velocity-time graph story and annotate what the object does.']);
  add('art-design', 'Art and Design', 'ART', ['AO1 Develop ideas from sources|Move from copying an artist to explaining what you take and why.', 'AO2 Refine through experiments|Show choices between trials, not just more trials.', 'AO3 Record observations and insights|Annotate decisions, not descriptions.', 'AO4 Personal response|Make the final outcome clearly grow from the journey.', 'Externally set assignment|Plan backwards from the supervised time.'], ['Design a 6-panel process page: source, sketch, trial, mistake, fix, next step.', 'Make a dossier card for one artist: method, mood, what you would borrow.', 'Thumbnail three compositions from memory, then pick one and justify it.']);
  add('dt-graphics', 'Graphics / Design and Technology', 'DTG', ['Materials and properties|Justify a material against the user need.', 'Design iteration|Show how testing changed the design.', 'Communication and drawing|Choose the drawing type that best shows the idea.', 'Manufacture and sustainability|Weigh trade-offs rather than listing them.', 'Non-exam project|Evidence decisions as you go.'], ['Storyboard a user problem and your fix in 4 panels.', 'Make a product dossier: user, function, material, flaw.', 'Draw an everyday object from memory in isometric view.']);
  add('history', 'History', 'HIS', ['Cause and consequence|Rank causes and show how they connect.', 'Change and continuity|Judge pace and extent with precise evidence.', 'Source utility|Use content, origin and purpose for a stated enquiry.', 'Interpretations|Explain why historians differ.', 'Chronology|Use dates to build the argument.'], ['Draw a 6-panel timeline showing a turning point.', 'Make a dossier card for a key figure or event.', 'From memory, draw a cause web and circle the most important link.']);
  add('geography', 'Geography', 'GEO', ['Natural hazards|Compare responses using located examples.', 'Physical landscapes|Explain processes in sequence.', 'Urban issues|Weigh social, economic and environmental effects.', 'Resources|Judge sustainability for different groups.', 'Fieldwork and skills|Evaluate the method, not just the result.'], ['Draw a landform forming across 4 panels.', 'Make a case-study dossier: place, figures, causes, responses.', 'From memory, sketch and label a cross-section.']);
  add('computer-science', 'Computer Science', 'CPS', ['Algorithms|Trace, then improve, and explain the efficiency.', 'Programming|Handle edge cases and test them.', 'Data representation|Explain why, not only how to convert.', 'Systems and networks|Apply to a given scenario.', 'Security, ethics and law|Weigh competing interests.'], ['Draw a sorting algorithm as a comic with one pass per panel.', 'Make a dossier card for a cyber threat and its defence.', 'From memory, draw a flowchart for a login check.']);
  ['french|French|FRE', 'spanish|Spanish|SPA', 'german|German|GER'].forEach(function (s) {
    var p = s.split('|');
    add(p[0], p[1], p[2], ['Defined vocabulary list|Recall both ways and in sentences.', 'Grammar and tenses|Use varied tenses accurately and on purpose.', 'Listening and dictation|Link sounds to spellings.', 'Reading aloud and speaking|Develop answers with reasons.', 'Writing and translation|Check agreements and word order.'], ['Draw a 4-panel comic with one ' + p[1] + ' speech bubble per panel, from memory.', 'Make a dossier card for five words that sound alike.', 'Sketch a scene, then label it in ' + p[1] + ' without notes.']);
  });
  add('music', 'Music', 'MUS', ['Listening and appraising|Use precise terms tied to what you hear.', 'Set works or areas of study|Compare features across pieces.', 'Performance|Practise hard bars slowly first.', 'Composition|Develop one idea rather than adding many.'], ['Draw the shape of a piece as 4 panels showing texture and dynamics.']);
  add('drama', 'Drama', 'DRA', ['Devising|Justify choices by audience effect.', 'Set text|Stage a moment with voice, movement and space.', 'Live theatre evaluation|Judge how well a choice worked.', 'Performance|Refine from feedback.'], ['Storyboard blocking for a key scene in 6 panels.']);
  add('rs', 'Religious Studies', 'RST', ['Beliefs and teachings|Explain differences within a tradition.', 'Practices|Link practice to belief.', 'Ethical themes|Build a two-sided argument with a judgement.', 'Sources of authority|Apply them, do not only quote.'], ['Draw a debate as two characters you invent, one panel per argument.']);
  add('business', 'Business', 'BUS', ['Enterprise and planning|Apply to the business in the case.', 'Marketing|Link decisions to the target market.', 'Finance|Interpret figures, then judge.', 'Operations and people|Weigh short and long term.'], ['Make a dossier card for a made-up business: problem, data, decision.']);
  add('pe', 'Physical Education', 'PHE', ['Anatomy and physiology|Apply to a named movement.', 'Movement analysis|Explain levers and planes in sport.', 'Training|Justify a method for a performer.', 'Psychology and health|Evaluate with an example.'], ['Draw a movement in 4 panels and label the muscles working.']);
  add('media-film', 'Media / Film Studies', 'MED', ['Media language|Explain how a choice creates meaning.', 'Representation|Ask who benefits from the portrayal.', 'Audience and industry|Link to funding and reach.', 'Production work|Justify choices against the brief.'], ['Storyboard an opening sequence in 6 panels with shot types.']);
  add('food', 'Food Preparation and Nutrition', 'FPN', ['Nutrition and health|Adapt a meal for a stated need.', 'Food science|Explain why a method changes texture.', 'Food safety|Apply to a kitchen scenario.', 'Practical and investigation|Record, compare and conclude.'], ['Draw a recipe as a 6-panel strip and label the science in each.']);

  /* Original applied practice questions: [question, options, answer index, why] */
  function qs(id, rows) {
    subjects[id].questions = rows.map(function (r, i) { return { id: id + '-q' + (i + 1), subject: id, q: r[0], options: r[1], answer: r[2], why: r[3] }; });
  }
  qs('maths', [
    ['A price rises by 20% and then falls by 20%. What is the overall change?', ['No change', '4% decrease', '4% increase', '40% decrease'], 1, '1.2 × 0.8 = 0.96, so the price is 4% lower.'],
    ['A rectangle has length (x + 5), width (x - 2) and area 30. What is x?', ['5', '8', '3', '4'], 0, 'x² + 3x - 40 = 0 gives (x + 8)(x - 5) = 0. Length must be positive, so x = 5.'],
    ['Simplify √50 + √18.', ['√68', '8√2', '15√2', '34√2'], 1, '5√2 + 3√2 = 8√2.'],
    ['A bag has 3 red and 2 blue counters. Two are taken without replacement. What is P(both red)?', ['9/25', '3/10', '6/25', '2/5'], 1, '3/5 × 2/4 = 3/10.'],
    ['The line y = 2x + 1 is perpendicular to which line?', ['y = 2x - 3', 'y = -2x + 4', 'y = -0.5x + 7', 'y = 0.5x'], 2, 'Perpendicular gradients multiply to -1.'],
    ['A length is 8.4 cm to 1 decimal place. What is the upper bound of the perimeter of a square with that side?', ['33.6 cm', '33.8 cm', '34 cm', '33.4 cm'], 1, 'Upper bound of the side is 8.45 cm, and 4 × 8.45 = 33.8 cm.']
  ]);
  qs('english-language', [
    ['"The door did not creak. It waited." What is the strongest analysis?', ['It uses short sentences.', 'Personifying the door as waiting suggests intent, so the silence feels more threatening than a creak.', 'The door is quiet.', 'It is a simile that creates tension.'], 1, 'It names the method, explains the word choice and gives a precise effect.'],
    ['A writer moves from a crowded station to one dropped glove. Why might they do this?', ['To narrow the reader\'s focus and make one detail carry significance', 'Because gloves are common', 'To start a new chapter', 'To use a list'], 0, 'Structure questions reward the effect of a shift in focus.'],
    ['Which sentence is punctuated correctly?', ['The rain stopped, we left.', 'The rain stopped; we left.', 'The rain, stopped we left.', 'The rain stopped we; left.'], 1, 'A semicolon can join two closely linked main clauses. A comma alone cannot.'],
    ['"He said he was fine, folding the letter smaller and smaller." What can be inferred?', ['He enjoys folding.', 'The letter is large.', 'His action suggests he is more troubled than he admits.', 'He cannot read.'], 2, 'Inference weighs what is said against what is done.'],
    ['Which opening best suits a speech to governors asking for a longer library day?', ['Hey guys, libraries rock.', 'Imagine finishing school with nowhere quiet to think.', 'This is my speech about the library.', 'Libraries have books.'], 1, 'It matches audience and purpose and draws the listener into the problem.'],
    ['When comparing two writers\' viewpoints, what lifts the answer most?', ['Summarising each text in turn', 'Linking each difference in view to the methods that convey it', 'Counting techniques', 'Saying which text you like'], 1, 'Higher bands compare both ideas and methods together.']
  ]);
  qs('english-literature', [
    ['Which is the strongest thesis on a character who seeks power?', ['The character wants power.', 'The writer shows ambition as something that isolates, turning success into fear.', 'Power is a theme.', 'The character is bad.'], 1, 'A thesis argues what the writer is doing.'],
    ['How is context best used?', ['A separate history paragraph at the start', 'Woven in where it changes how a moment would be understood', 'A list of dates at the end', 'Left out always'], 1, 'Context should sharpen interpretation.'],
    ['A sonnet breaks its regular rhythm in one line. What should you do?', ['Ignore it', 'Say the poet made a mistake', 'Ask what that disruption emphasises at that point', 'Count the letters'], 2, 'Changes in form often mark changes in feeling.'],
    ['Which quotation use is best?', ['Copying a whole speech', 'Embedding a short phrase inside your own sentence', 'Quoting without comment', 'Paraphrasing only'], 1, 'Short embedded quotations keep the analysis in front.'],
    ['In a comparison of two poems, which link is strongest?', ['Both are about love.', 'Both present loss, but one uses tight form to show control while the other lets lines spill over to show its absence.', 'One is longer.', 'Both use words.'], 1, 'It compares theme, method and effect.'],
    ['On an unseen poem, what is a sensible first step?', ['List every technique', 'Form a tentative reading of the speaker and situation, then test it', 'Guess the poet', 'Count the stanzas only'], 1, 'A reading gives analysis a direction.']
  ]);
  qs('biology', [
    ['A cell image is 40 mm wide and the real cell is 0.05 mm. What is the magnification?', ['×2', '×800', '×80', '×8000'], 1, 'Magnification = image size ÷ real size = 40 ÷ 0.05 = 800.'],
    ['Why does a plant cell in very concentrated sugar solution become flaccid or plasmolysed?', ['Sugar actively enters', 'Water leaves by osmosis', 'The cell wall dissolves', 'Water enters by diffusion'], 1, 'Water moves from the more dilute side through a partially permeable membrane.'],
    ['Light intensity rises but photosynthesis rate stays level. What is the best explanation?', ['Light is still limiting', 'Another factor such as carbon dioxide or temperature is now limiting', 'Chlorophyll has gone', 'Respiration stopped'], 1, 'A plateau shows light is no longer the limiting factor.'],
    ['Why do antibiotics not treat a cold?', ['Colds are caused by viruses', 'The dose is too small', 'Colds are genetic', 'Antibiotics only treat fungi'], 0, 'Antibiotics act on bacteria. Viruses reproduce inside host cells.'],
    ['Both parents are carriers (Aa) of a recessive condition. What is the chance a child has it?', ['0%', '25%', '50%', '75%'], 1, 'Only aa shows the condition: 1 in 4.'],
    ['After a meal, blood glucose rises. What happens next in a healthy person?', ['Glucagon is released to raise it', 'Insulin is released and cells take up glucose', 'Adrenaline stores glucose', 'Nothing changes'], 1, 'This is negative feedback.']
  ]);
  qs('chemistry', [
    ['An ion has 12 protons and 10 electrons. What is its charge?', ['2-', '2+', '10+', '12-'], 1, 'Two more protons than electrons gives 2+.'],
    ['How many moles are in 36 g of water (Mr 18)?', ['0.5', '2', '18', '648'], 1, 'Moles = mass ÷ Mr = 36 ÷ 18 = 2.'],
    ['Why does diamond have a very high melting point?', ['Strong forces between small molecules', 'Many strong covalent bonds must be broken', 'It has free ions', 'It is metallic'], 1, 'It is a giant covalent structure.'],
    ['Why does a higher temperature speed up a reaction?', ['It lowers activation energy', 'Particles collide more often and more collisions have enough energy', 'Particles get bigger', 'It adds a catalyst'], 1, 'Both frequency and energy of collisions matter.'],
    ['Molten lead bromide is electrolysed. What forms at the negative electrode?', ['Bromine', 'Lead', 'Hydrogen', 'Oxygen'], 1, 'Positive lead ions move there and gain electrons.'],
    ['An unknown gas relights a glowing splint. What is it?', ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Chlorine'], 1, 'This is the test for oxygen.']
  ]);
  qs('physics', [
    ['A 2 kg trolley moves at 3 m/s. What is its kinetic energy?', ['3 J', '6 J', '9 J', '18 J'], 2, 'Ek = ½mv² = 0.5 × 2 × 9 = 9 J.'],
    ['A 12 V supply drives 0.5 A through a resistor. What is its resistance?', ['6 Ω', '24 Ω', '12.5 Ω', '0.04 Ω'], 1, 'R = V ÷ I = 12 ÷ 0.5 = 24 Ω.'],
    ['On a velocity-time graph, what does the area under the line give?', ['Acceleration', 'Distance travelled (displacement)', 'Force', 'Power'], 1, 'Velocity × time gives displacement.'],
    ['A source has a half-life of 3 hours. What fraction of nuclei remain undecayed after 9 hours?', ['1/3', '1/6', '1/8', '1/9'], 2, 'Three half-lives: ½ × ½ × ½.'],
    ['A wave has frequency 50 Hz and wavelength 4 m. What is its speed?', ['12.5 m/s', '54 m/s', '200 m/s', '46 m/s'], 2, 'v = fλ = 200 m/s.'],
    ['A skydiver falls at terminal velocity. What is true?', ['No forces act', 'Drag equals weight, so resultant force is zero', 'Weight exceeds drag', 'Acceleration is 9.8 m/s²'], 1, 'Zero resultant force means constant velocity.']
  ]);
  subjects['combined-science'].questions = [].concat(subjects.biology.questions.slice(0, 3), subjects.chemistry.questions.slice(1, 4), subjects.physics.questions.slice(0, 3))
    .map(function (q, i) { return Object.assign({}, q, { id: 'combined-science-q' + (i + 1), subject: 'combined-science' }); });

  function cards(id, rows) { subjects[id].cards = rows.map(function (r, i) { return { id: id + '-c' + (i + 1), subject: id, front: r[0], back: r[1] }; }); }
  cards('maths', [['When do you use the sine rule rather than the cosine rule?', 'When you have a matching side and angle pair.'], ['Gradients of perpendicular lines?', 'They multiply to -1.'], ['How do you find the upper bound of a value rounded to 1 d.p.?', 'Add 0.05.'], ['What does x⁻² mean?', '1 ÷ x².']]);
  cards('english-language', [['Three steps of a strong analysis point?', 'Precise evidence, what a word or method suggests, why it affects this reader.'], ['What is a structural shift?', 'A change in focus, time, place, voice or pace.'], ['When can a semicolon be used?', 'To join two closely related main clauses.']]);
  cards('english-literature', [['What makes a thesis?', 'An arguable claim about what the writer is doing and why.'], ['What is enjambment?', 'A sentence running over a line ending without punctuation.'], ['How should context be used?', 'Only where it changes or deepens the reading.']]);
  cards('biology', [['Magnification equation?', 'Image size ÷ real size.'], ['Define osmosis.', 'Diffusion of water from a dilute to a more concentrated solution through a partially permeable membrane.'], ['What is a limiting factor?', 'The factor in shortest supply that restricts the rate.']]);
  cards('chemistry', [['Moles equation?', 'Mass ÷ relative formula mass.'], ['What happens in oxidation?', 'Loss of electrons.'], ['Why do metals conduct?', 'Delocalised electrons carry charge.']]);
  cards('physics', [['Kinetic energy equation?', 'Ek = ½mv².'], ['Wave speed equation?', 'v = fλ.'], ['What is half-life?', 'The time for the number of undecayed nuclei (or count rate) to halve.']]);
  subjects['combined-science'].cards = [].concat(subjects.biology.cards, subjects.chemistry.cards, subjects.physics.cards)
    .map(function (c, i) { return Object.assign({}, c, { id: 'combined-science-c' + (i + 1), subject: 'combined-science' }); });

  /* School-neutral defaults for this family's boards. Change them in each hub. */
  function spec(id, board, code) { subjects[id].board = board; subjects[id].specCode = code; subjects[id].versionLabel = 'Board set 28 Dec 2026'; }
  spec('maths', 'AQA', '8300');
  spec('combined-science', 'AQA', '8464');
  spec('english-language', 'Eduqas', 'C700');
  spec('english-literature', 'Eduqas', 'C720');
  spec('history', 'AQA', '8145');
  spec('rs', 'OCR', 'J625');

  /* RAG checklists that follow the exam papers. New ids, so old ratings never move onto a different topic. */
  function paperTopics(id, prefix, rows) { subjects[id].topics = rows.map(function (t, i) { var p = t.split('|'); return { id: prefix + (i + 1), name: p[0], tip: p[1] }; }); }
  paperTopics('history', 'h', ['Germany 1890 to 1945|Link causes to consequences with dates.', 'Conflict and tension in Asia 1950 to 1975|Weigh the roles of states and individuals.', 'Health and the people c1000 to today|Show how factors work together.', 'Elizabethan England 1568 to 1603|Judge problems and responses with precise evidence.', 'Historic environment site for your exam year|Check which site applies.', 'Sources and interpretations|Use content and provenance for the stated enquiry.']);
  paperTopics('rs', 'r', ['Christianity beliefs and teachings|Show different Christian views.', 'Christianity practices|Link practice to belief.', 'Islam beliefs and teachings|Distinguish Sunni and Shi\'a where it matters.', 'Islam practices|Explain meaning as well as actions.', 'Relationships and families|Argue both sides with sources.', 'The existence of God|Test each argument.', 'Religion, peace and conflict|Apply teachings to cases.', 'Religious and non-religious dialogue|Reach a supported judgement.']);

  /* Built-in update notes, checked 28 December 2026 */
  var sheets = { text: 'Formulae and equation sheets are confirmed for exams from 2028 for the life of the current specifications.', url: 'https://www.gov.uk/government/consultations/proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses/outcome/decisions-proposed-changes-to-the-assessment-of-mathematics-physics-and-combined-science-gcses' };
  ['maths', 'physics', 'combined-science'].forEach(function (id) { subjects[id].notes = [sheets]; });
  subjects['art-design'].notes = [{ text: 'AQA 8201 to 8206: from summer 2027 Component 1 needs a minimum of one sustained project. Further work is optional and still marked. AO1 to AO4 are 25% each.', url: 'https://www.aqa.org.uk/news/gcse-art-design-specification-updates-for-2027' }];
  ['french', 'spanish', 'german'].forEach(function (id) {
    subjects[id].notes = [{ text: 'Reformed GCSE: defined vocabulary list, dictation in Listening and reading aloud in Speaking. Check your own board for details.', url: 'https://www.gov.uk/government/publications/gcse-french-german-and-spanish-subject-content' }];
  });

  root.GQPack = { subjects: subjects, LINKS: LINKS, core: ['english-language', 'english-literature', 'maths'], chosen: ['history', 'rs'], science: { combined: ['combined-science'], triple: ['biology', 'chemistry', 'physics'] }, checked: '2026-12-28' };
})(typeof window !== 'undefined' ? window : globalThis);
