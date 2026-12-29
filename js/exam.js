/* Exam practice: original written questions with marking points for self-marking. Not past-paper questions.
   = subject|marks|question, then one "- marking point" per line. */
(function (root) {
  'use strict';
  var text = `
= maths|3|A jacket costs £64 after a 20% reduction. Work out the original price. Show your method.
- Recognise that £64 is 80% of the original (multiplier 0.8).
- Divide 64 by 0.8.
- Answer £80.
= maths|4|A rectangle is (x + 3) cm by (x − 1) cm. Its area is 45 cm². Find x.
- Form (x + 3)(x − 1) = 45.
- Expand and rearrange to x² + 2x − 48 = 0.
- Factorise to (x + 8)(x − 6) = 0.
- Give x = 6, rejecting −8 because a length must be positive.
= maths|3|Sam says a 30% increase followed by a 30% decrease leaves a price unchanged. Is Sam right? Explain.
- Use multipliers 1.3 and 0.7.
- 1.3 × 0.7 = 0.91.
- Say Sam is wrong: there is a 9% decrease overall.
= maths|3|A ladder 5 m long leans against a wall with its foot 1.4 m from the wall. How high up the wall does it reach?
- Use Pythagoras: h² = 5² − 1.4².
- h² = 23.04.
- h = 4.8 m.
= combined-science|6|Explain how the small intestine is adapted to absorb the products of digestion.
- Villi and microvilli give a large surface area.
- Walls are one cell thick, giving a short diffusion distance.
- A good blood supply keeps a steep concentration gradient.
- It is very long, giving more time and area for absorption.
- Glucose and amino acids can be taken up by active transport.
- Active transport uses energy from respiration (many mitochondria).
= combined-science|6|Describe a method to investigate how light intensity affects the rate of photosynthesis using pondweed.
- Change light intensity by moving a lamp to measured distances.
- Measure the rate by counting bubbles or collecting gas volume in a set time.
- Allow the plant time to adjust at each distance.
- Control temperature, for example with a water bath or screen.
- Control carbon dioxide using the same amount of sodium hydrogencarbonate.
- Repeat at each distance and calculate a mean.
= combined-science|4|Explain why increasing temperature increases the rate of a reaction.
- Particles have more kinetic energy and move faster.
- They collide more often.
- A greater proportion of collisions have at least the activation energy.
- So there are more successful collisions each second.
= combined-science|4|Compare the structure and properties of diamond and graphite.
- Both are giant covalent structures of carbon with high melting points.
- In diamond each carbon bonds to four others, so it is very hard.
- In graphite each carbon bonds to three others, in layers that slide, so it is soft.
- Graphite has delocalised electrons and conducts electricity; diamond does not.
= combined-science|4|Explain why the National Grid transmits electricity at a very high potential difference.
- Step-up transformers raise the potential difference.
- For the same power, this lowers the current.
- A lower current means less heating in the cables, so less energy is wasted.
- Step-down transformers reduce it to a safer level for homes.
= english-language|5|Original extract: "The house had stopped expecting anyone. Dust lay on the piano lid like a held breath, and the hall clock, loyal to no one, insisted on a quarter past four." How does the writer use language to present the house?
- Zoom in on a precise word or phrase, for example "stopped expecting".
- Identify personification and say what it suggests: the house seems abandoned and disappointed.
- Analyse the simile "like a held breath": stillness and waiting.
- Analyse "insisted": time is stuck or stubborn.
- Link the choices to the effect on the reader: loneliness or unease.
= english-language|4|Write the opening two or three sentences of a speech persuading your year group to volunteer. Then mark it.
- The audience is clearly addressed in a suitable tone.
- There is a deliberate hook, such as a question or a vivid image.
- The purpose is clear.
- Sentences are varied and accurately punctuated.
= english-literature|6|Choose a character from a text you are studying. How does the writer present a change in them? Write one developed paragraph.
- A clear point that answers the question and names the writer's purpose.
- A short, accurate quotation embedded in your sentence.
- Close analysis of at least one word or method.
- Comparison with an earlier or later moment to show change.
- Relevant context woven in only where it helps.
- A link back to the question.
= english-literature|4|Original lines: "I kept your cup upon the shelf / and told the kettle not to mind." How does the speaker show loss?
- The kept cup suggests the speaker cannot let go.
- Speaking to the kettle shows loneliness or an attempt to seem calm.
- "told... not to mind" may really be the speaker reassuring themself.
- A comment on the plain, domestic language making grief feel everyday.
= history|4|Explain how the Treaty of Versailles caused problems for the Weimar government.
- Reparations added to economic pressure.
- Loss of land and industry hurt the economy.
- Military limits and the war guilt clause caused anger.
- The government was blamed for signing, which weakened support.
= history|8|Explain two reasons why medicine improved quickly in the nineteenth and twentieth centuries.
- First reason clearly stated, for example germ theory.
- Precise evidence for it, such as Pasteur or Koch.
- Explanation of how it led to change.
- Second reason clearly stated, for example government action or war.
- Precise evidence for it, such as the 1875 Public Health Act.
- Explanation of how it led to change.
- A link between the two reasons.
= history|8|"Fear of communism was the main reason the USA became involved in Vietnam." How far do you agree?
- Explain containment and the domino theory.
- Precise evidence, such as support for the French or for South Vietnam.
- A second factor, such as the weakness of the South Vietnamese government.
- A third factor, such as the Gulf of Tonkin incident or politics at home.
- Show how factors connect.
- A clear, supported judgement.
= history|4|How would you judge the usefulness of a 1938 Nazi newsreel for studying young people in Germany?
- Comment on what the content shows.
- Comment on its purpose as propaganda.
- Use own knowledge, for example about the Hitler Youth.
- Judge usefulness for this enquiry, including a limit.
= rs|3|Give three ways Christians may show love of neighbour.
- One valid way, such as giving to charity.
- A second different way.
- A third different way.
= rs|4|Explain two Muslim teachings about charity.
- First teaching, for example zakah as a pillar.
- Develop it: purifies wealth and supports those in need.
- Second teaching, for example sadaqah as voluntary giving.
- Develop it: any kind act given freely to please God.
= rs|6|Explain two Christian views about life after death. Refer to a source of wisdom.
- First view stated, such as resurrection of the body.
- Developed with a reason or example.
- Second view stated, such as a spiritual resurrection or ideas about purgatory.
- Developed with a reason or example.
- A relevant source, such as John 14 or 1 Corinthians 15.
- Source linked to the view it supports.
= rs|12|"War can never be right for a religious believer." Discuss this statement.
- Arguments for the statement, such as pacifism and "love your enemies".
- Arguments against, such as just war theory or lesser jihad with strict rules.
- Sources of wisdom used accurately.
- Different views within a religion.
- Analysis of which argument is stronger and why.
- A justified conclusion.
`;
  var out = [], item;
  text.trim().split('\n').forEach(function (l) {
    if (l[0] === '=') { var p = l.slice(2).split('|'); item = { id: 'x' + (out.length + 1), subject: p[0], marks: +p[1], q: p.slice(2).join('|'), points: [] }; out.push(item); }
    else if (l[0] === '-') item.points.push(l.slice(2));
  });
  root.GQExam = out;
})(typeof window !== 'undefined' ? window : globalThis);
