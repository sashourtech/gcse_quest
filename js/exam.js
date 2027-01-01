/* Exam practice: original written questions with marking points for self-marking. Not past-paper questions.
   = subject|marks|question, then one "- marking point" per line. Newer questions live in the exam-*.js files. */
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
  /* Added in version 5: a topic and command word for each question above, and model answers.
     Three questions had fewer marks than the real paper gives (x16, x19 and x21), so the marks here replace them.
     id|topic|command|key=value ... then M for a secure model answer and N for a top one. The ids never change. */
  var more = `
x1|m-percent|Work out
x2|m-equations|Work out
x3|m-percent|Explain
x4|m-trig|Work out
x5|s-organisation|Explain|scheme=sci-6
M The small intestine is adapted to absorb digested food quickly. Its inner wall is folded into millions of tiny villi, and the cells on them have microvilli, so there is a very large surface area. The wall of a villus is only one cell thick, so molecules have a short distance to diffuse. Each villus has a good supply of blood, which carries the glucose and amino acids away and so keeps the concentration gradient steep. The intestine is also very long, which gives time for absorption. When there is less glucose in the gut than in the blood it can still be absorbed by active transport. This needs energy from respiration, so the cells have many mitochondria.
x6|s-bioenergetics|Plan|scheme=sci-6
M Put a piece of pondweed in a boiling tube of water with a little sodium hydrogencarbonate dissolved in it, so that carbon dioxide is not limiting. Stand the tube in a beaker of water to keep the temperature steady. Place a lamp 10 cm away and wait for five minutes so that the plant gets used to the light. Count the bubbles given off in one minute, or collect the gas in a syringe and measure its volume. Do this three times and find a mean. Move the lamp to 20, 30, 40 and 50 cm and repeat. Use the same piece of pondweed and the same amount of sodium hydrogencarbonate each time, and work in a dim room so that the lamp is the only light. The rate should fall as the lamp moves away, because light intensity gets less.
x7|s-rates|Explain
x8|s-bonding|Compare
x9|s-electricity|Explain
x10|e-fiction|Analyse|scheme=lang-5
M The writer presents the house as abandoned, and as if it had feelings. Saying that it "had stopped expecting anyone" makes it sound like a person who once waited for visitors and has given up, so it seems lonely as well as empty. The simile comparing the dust to "a held breath" suggests complete stillness, as though the house is waiting for something, and this makes the reader uneasy. The clock "insisted" on one time. The verb makes it seem stubborn, because it has stopped and will not accept that life has moved on. Together these choices make the house both sad and slightly sinister.
x11|e-transactional|Write
x12|l-skills|Explain|skill=yes
x13|l-unseen|Analyse|skill=yes
M The speaker shows loss through ordinary objects. Keeping "your cup upon the shelf" suggests that they cannot bear to put it away, because that would mean accepting that the person has gone. Telling the kettle "not to mind" is gently comic, but it is also lonely, since there is nobody else to talk to. A kettle cannot mind, so the speaker is really comforting themself. The plain, homely words make the grief feel private and everyday, which is more moving than a dramatic outburst.
x14|h-ger-1|Explain|scheme=his-4
x15|h-health-3|Explain|scheme=his-reasons
N One reason was the germ theory. In 1861 Louis Pasteur showed that microbes in the air cause decay, and he suggested that they cause disease too. Until then most doctors blamed bad air, so they had no reason to look for one particular cause. Robert Koch used the idea to identify the germs behind single diseases, including tuberculosis in 1882 and cholera in 1883. Once the cause of a disease was known, scientists could look for a vaccine or a drug to fight it. This led to Pasteur's vaccines for anthrax and rabies in the 1880s, and later to the first magic bullet, Salvarsan 606. Medicine improved quickly because research was at last aimed at the right target. // A second reason was the action of governments, often because of war. The 1875 Public Health Act made towns provide clean water and sewers. During the Second World War the American government paid companies to make penicillin in huge amounts, so there was enough to treat wounded soldiers in 1944. In 1948 the NHS brought modern treatment to everybody free of charge. // The two reasons worked together. Science gave governments a reason to act, because it had shown that dirt and disease were linked. In return governments gave scientists the money to turn a discovery such as penicillin into a medicine for millions. Science found the answers, and governments made sure that they reached people.
x16|h-asia-2|Evaluate|scheme=his-16|spag=4|marks=20
N I agree to a large extent. Fear of communism lay behind almost every American decision, although events in Vietnam turned that fear into war. // From 1947 the USA followed a policy of containment. When China became communist in 1949, and war broke out in Korea in 1950, American leaders saw Asia as the next battleground. By 1954 the USA was paying for most of France's war against the Vietminh. In that year Eisenhower compared the countries of the region to a row of dominoes: if Vietnam fell, its neighbours would follow. This explains why the USA supported an anti-communist government in the South, and accepted its refusal to hold the elections promised for 1956, which Ho Chi Minh would probably have won. // However, the weakness of South Vietnam mattered too. Ngo Dinh Diem gave power to his own family, favoured landlords and treated the Buddhist majority unfairly. Many peasants turned to the Vietcong. The worse his government did, the more the USA had to do itself, and by late 1963 Kennedy had sent about 16,000 advisers. Without this weakness there might have been American aid but not an American war. // The Gulf of Tonkin incident of August 1964 then gave Johnson his opportunity. After reports of attacks on American ships Congress gave him wide powers to use force, and in March 1965 the first combat troops landed at Da Nang. But this was a trigger and not a cause, because the ships were there only as part of an effort to stop the North. Johnson also feared being blamed at home for losing Vietnam, and that worry came from the same fear of communism. // Overall, fear of communism was the main reason. It explains why a small country so far away mattered to Washington at all. Diem's failures and the events at Tonkin explain when and how the USA was drawn in, but without the Cold War neither would have led to American soldiers fighting in Vietnam.
x17|h-skills|Evaluate|skill=yes
M The newsreel is useful for showing how the Nazis wanted young people to be seen. It might show smiling boys marching and camping with the Hitler Youth, which tells a historian about the image of health, loyalty and discipline that the government was selling. Its purpose was propaganda, controlled by Goebbels, so it would leave out boredom, bullying or anyone who refused to join. It is therefore much less useful for finding out what young people really felt. From my own knowledge, a law of 1936 said that every young German should belong, and joining was made compulsory in 1939, which suggests that not everyone was keen. A historian should use it with other evidence, such as diaries or interviews.
x18|r-chr-beliefs-2|Outline
x19|r-isl-practices-1|Explain|scheme=rs-6a|marks=6
M One teaching is zakah, which is one of the Five Pillars. Muslims who have more than a set amount of savings give 2.5 per cent of them each year. The word is linked with purity, because giving cleanses a person of greed and reminds them that wealth is a trust from Allah. Qur'an 9:60 lists those who may receive it, such as the poor and people in debt. // A second teaching is sadaqah, which is voluntary and can be given at any time. It does not have to be money. Many Muslims teach that a kind word or even a smile counts. It should be done to please Allah and not to win praise, so many people prefer to give quietly. // Shi'a Muslims also pay khums, one fifth of their surplus income. This shows that Muslims agree on the duty to share, but follow different rules about how to do it.
x20|r-chr-beliefs-2|Explain|scheme=rs-6a
M Many Christians believe in the resurrection of the body. They think that God will raise the dead at the end of time, as he raised Jesus. In 1 Corinthians 15 Paul compares the body to a seed that is planted and then grows into something new, so the body will be changed and not simply brought back. This is why the Apostles' Creed speaks of "the resurrection of the body". // Other Christians think of life after death as spiritual. The soul goes to be with God, and heaven is a state of being close to him and not a place. They may point to Luke 23:43, where Jesus tells the man crucified beside him that he will be with him in paradise that same day. // Catholics add a teaching about purgatory, where people who died in God's friendship are made pure before they enter heaven. Many Protestants do not accept this, because they do not find it in the Bible.
x21|r-peace|Discuss|scheme=rs-15|marks=15
N Some religious believers would agree with the statement. Quakers have held a Peace Testimony since the seventeenth century, and many worked in ambulance units instead of fighting. They point to the teaching of Jesus to "love your enemies" (Matthew 5:44) and to his warning that those who take the sword will die by the sword (Matthew 26:52). For an absolute pacifist these words have no exceptions. Killing a person made in the image of God is always wrong, and violence usually leads to more violence. // Many other Christians disagree. The just war theory, developed by Augustine and Aquinas, says that war can be right if it has a just cause, is declared by a proper authority and is fought with the right intention. Later thinkers added that it must be a last resort, must be in proportion and must not target civilians. The Catholic Church and the Church of England both accept that a country may defend itself. They would say that love of neighbour sometimes means protecting people who are being attacked. Dietrich Bonhoeffer was drawn to pacifism, yet he joined a plot against Hitler because he judged that doing nothing was worse. // Most Muslims would also disagree with the word "never". The Qur'an allows fighting against those who attack, but forbids starting hostilities (2:190). Lesser jihad has strict rules: it must be in defence, declared by a proper leader, and must not harm women, children or crops. At the same time Islam teaches that peace is better, and that the greater jihad is the struggle against one's own faults. // The strongest argument for the statement today is modern weapons. A nuclear bomb cannot tell a soldier from a child, so it is hard to see how such a war could be in proportion. This has led some Christians who accept the just war theory to say that hardly any modern war meets its conditions. The weakness of absolute pacifism is that it may leave innocent people without protection, as critics said in the 1930s. // I conclude that "never" goes too far. The sources show that peace is always the aim, and that war is at best a lesser evil. But a believer who refused to protect others from genocide would also have to answer to the command to love their neighbour. War may sometimes be right, although far less often than governments have claimed.
`;
  var now;
  more.trim().split('\n').forEach(function (l) {
    if (l[1] === ' ') { now[l[0] === 'M' ? 'model' : 'modelTop'] = l.slice(2); return; }
    var p = l.split('|'); now = out[+p[0].slice(1) - 1]; now.topic = p[1]; now.command = p[2];
    p.slice(3).forEach(function (kv) { var k = kv.split('='); now[k[0]] = k[0] === 'marks' || k[0] === 'spag' ? +k[1] : k[1]; });
  });
  root.GQExam = out;
})(typeof window !== 'undefined' ? window : globalThis);
