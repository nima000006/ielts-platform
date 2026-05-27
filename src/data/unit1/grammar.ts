import type { GrammarLesson } from '../../types';

export const grammarLessons: GrammarLesson[] = [
  {
    id: 'gr1',
    title: 'Subject–Verb Agreement',
    category: 'Agreement',
    explanation: 'A sentence has a subject and a verb. They must AGREE — singular subjects take singular verbs; plural subjects take plural verbs. This sounds simple but IELTS tests many tricky cases.',
    rules: [
      {
        rule: 'Collective nouns — singular verb in formal English',
        explanation: 'Words like media, staff, data, criteria refer to groups but are treated as SINGULAR in formal/academic English.',
        examples: [
          'The media IS responsible for shaping public opinion. ✓',
          'The data SHOWS a clear trend. ✓',
          'The staff IS unhappy about the changes. ✓',
          'The criteria FOR selection IS strict. ✓',
        ],
      },
      {
        rule: 'Both, any, each, either, neither + of + plural noun → singular verb',
        explanation: 'When these words precede "of + plural noun", the verb is SINGULAR.',
        examples: [
          'Both OF THEM are guilty. ✓  (but: "Both are guilty" — plural)',
          'Each OF THE students IS responsible. ✓',
          'Neither OF THE solutions IS perfect. ✓',
          'Either OF THEM IS acceptable. ✓',
        ],
      },
      {
        rule: 'A number of + plural noun → plural verb',
        explanation: '"A number of" means "several/many" — use a plural verb.',
        examples: [
          'A number of students HAVE failed the exam. ✓',
          'A number of factors WERE considered. ✓',
        ],
      },
      {
        rule: 'The number of + plural noun → singular verb',
        explanation: '"The number of" refers to a specific quantity — use a singular verb.',
        examples: [
          'The number of students HAS increased. ✓',
          'The number of applicants IS growing. ✓',
        ],
      },
      {
        rule: 'Relative clause — verb agrees with the noun BEFORE the relative pronoun',
        explanation: 'In a relative clause (who, which, that), the verb agrees with its immediate subject.',
        examples: [
          'It is I who AM responsible. ✓',
          'She is one of those people who ARE always late. ✓',
          'He is the only one of the students who HAS passed. ✓',
        ],
      },
      {
        rule: 'Collective nouns for institutions/organisations — often singular',
        explanation: 'Army, college, company, IBM, Sony, the United Nations — use singular OR plural depending on whether you focus on the group or its individual members.',
        examples: [
          'The committee HAS decided. ✓ (as a whole)',
          'The committee HAVE different opinions. ✓ (as individuals)',
          'The United Nations IS holding a summit. ✓',
        ],
      },
      {
        rule: 'Plural words that look singular (or vice versa)',
        explanation: 'Some words ending in -s are singular; some without -s are plural.',
        examples: [
          'News IS often depressing. ✓ (singular)',
          'Mathematics IS my favourite subject. ✓ (singular)',
          'The police ARE investigating. ✓ (plural)',
          'Trousers ARE in the wardrobe. ✓ (plural)',
        ],
      },
    ],
    examples: [
      { sentence: 'The media are reporting the story differently.', note: 'Informal BrE — acceptable', isCorrect: true },
      { sentence: 'The media is reporting the story differently.', note: 'Formal — preferred in academic writing', isCorrect: true },
      { sentence: 'The data show a clear trend.', note: 'Technically correct (data is plural of datum)', isCorrect: true },
      { sentence: 'The data shows a clear trend.', note: 'Now widely accepted in modern usage', isCorrect: true },
      { sentence: 'Each of the students have submitted their work.', note: 'WRONG — should be "has"', isCorrect: false },
      { sentence: 'A number of people is waiting.', note: 'WRONG — should be "are"', isCorrect: false },
    ],
    commonMistakes: [
      { incorrect: 'The media are always biased.', correct: 'The media is always biased. (formal)', explanation: 'In academic writing, treat "media" as singular.' },
      { incorrect: 'Each of the students have their own locker.', correct: 'Each of the students has their own locker.', explanation: '"Each of" is followed by a singular verb.' },
      { incorrect: 'The number of problems have increased.', correct: 'The number of problems has increased.', explanation: '"The number of" takes a singular verb.' },
      { incorrect: 'A number of issue is unresolved.', correct: 'A number of issues are unresolved.', explanation: '"A number of" takes a plural verb; "issues" is plural.' },
    ],
    exercises: [
      { id: 'gex1', type: 'fill-blank', instruction: 'Fill in the correct form of the verb.', question: 'The media _____ (be) responsible for shaping public opinion.', answer: 'is', explanation: '"Media" takes a singular verb in formal English.' },
      { id: 'gex2', type: 'fill-blank', instruction: 'Fill in the correct form of the verb.', question: 'A number of students _____ (fail) the examination last year.', answer: 'failed', explanation: '"A number of students" → plural verb.' },
      { id: 'gex3', type: 'correct-error', instruction: 'Correct the error in this sentence.', question: 'The number of immigrants have doubled in the last decade.', answer: 'The number of immigrants has doubled in the last decade.', explanation: '"The number of" takes a singular verb.' },
      { id: 'gex4', type: 'multiple-choice', instruction: 'Choose the correct verb form.', question: 'Neither of the two options _____ satisfactory.\nA) are  B) is  C) were  D) have been', answer: 'B) is', explanation: '"Neither of + plural noun" takes a singular verb.' },
      { id: 'gex5', type: 'correct-error', instruction: 'Correct the error in this sentence.', question: 'Both of them is responsible for the mistake.', answer: 'Both of them are responsible for the mistake.', explanation: '"Both of them" → plural verb.' },
    ],
    tips: [
      'When in doubt: find the TRUE subject (remove prepositional phrases) and ask: singular or plural?',
      '"A number of" = several/many → plural verb',
      '"The number of" = one specific quantity → singular verb',
      'Collective nouns (media, staff, data, criteria) → singular in formal/academic writing',
      '"Each", "every", "either", "neither" → singular verb',
    ],
  },
  {
    id: 'gr2',
    title: 'Conditionals',
    category: 'Conditionals',
    explanation: 'Conditionals express real or hypothetical situations and their results. IELTS writing and speaking tasks often require you to speculate and hypothesise — conditionals are essential for scoring high.',
    rules: [
      {
        rule: 'Zero Conditional — General truths and facts',
        explanation: 'If + present simple → present simple. Used for facts that are always true.',
        examples: [
          'If you heat water to 100°C, it boils.',
          'If animals lose their habitat, they die out.',
          'When pollution increases, air quality deteriorates.',
        ],
      },
      {
        rule: 'First Conditional — Real future possibility',
        explanation: 'If + present simple → will + infinitive. For realistic future situations.',
        examples: [
          'If governments invest in renewable energy, carbon emissions will fall.',
          'If she studies hard, she will pass the IELTS exam.',
          'Unless we act now, the situation will worsen.',
        ],
      },
      {
        rule: 'Second Conditional — Hypothetical / unlikely present or future',
        explanation: 'If + past simple → would + infinitive. For imaginary or unlikely situations.',
        examples: [
          'If zoos were abolished, many endangered species would face extinction.',
          'If I had more time, I would travel more.',
          'If the government invested in education, crime rates would decrease.',
        ],
      },
      {
        rule: 'Third Conditional — Hypothetical past',
        explanation: 'If + past perfect → would have + past participle. For imagining a different past.',
        examples: [
          'If scientists had discovered this earlier, thousands of lives would have been saved.',
          'If she had studied harder, she would have passed.',
          'Had the government acted sooner, the crisis would have been avoided.',
        ],
      },
      {
        rule: 'Mixed Conditional — Mix of past condition + present result',
        explanation: 'If + past perfect → would + infinitive. For past conditions affecting the present.',
        examples: [
          'If humans hadn\'t discovered antibiotics, life expectancy would be much shorter today.',
          'If she had emigrated, she wouldn\'t be working here now.',
        ],
      },
    ],
    examples: [
      { sentence: 'If the government were to ban single-use plastics, environmental pollution would decline significantly.', note: 'Hypothetical — formal second conditional using "were to"', isCorrect: true },
      { sentence: 'Had the authorities responded more quickly, the damage would have been minimised.', note: 'Third conditional inverted — very sophisticated', isCorrect: true },
      { sentence: 'If I would study harder, I would pass.', note: 'WRONG — never use "would" in the if-clause', isCorrect: false },
      { sentence: 'Unless governments would act, things will get worse.', note: 'WRONG — "unless" + present simple, not "would"', isCorrect: false },
    ],
    commonMistakes: [
      { incorrect: 'If I would have more money, I would travel.', correct: 'If I had more money, I would travel.', explanation: 'Never use "would" in the if-clause of a second conditional.' },
      { incorrect: 'If she would study, she would pass.', correct: 'If she studied, she would pass.', explanation: 'Use past simple in the if-clause.' },
      { incorrect: 'If we will act now, it will help.', correct: 'If we act now, it will help.', explanation: 'First conditional: present simple in the if-clause, not future.' },
    ],
    exercises: [
      { id: 'gex6', type: 'fill-blank', instruction: 'Complete the conditional sentence.', question: 'If governments _____ (invest) more in education, crime rates _____ (fall).', answer: 'invested / would fall', explanation: 'Hypothetical situation → second conditional.' },
      { id: 'gex7', type: 'correct-error', instruction: 'Correct the error.', question: 'If she would work harder, she would achieve her goals.', answer: 'If she worked harder, she would achieve her goals.', explanation: 'Never "would" in the if-clause.' },
      { id: 'gex8', type: 'rewrite', instruction: 'Rewrite using an inverted conditional (more formal).', question: 'If the scientists had not discovered penicillin, millions would have died.', answer: 'Had the scientists not discovered penicillin, millions would have died.', explanation: 'Inverted third conditional: Had + subject + past participle…' },
    ],
    tips: [
      'Second conditional = your opinion / speculation → perfect for speaking Part 3 and writing',
      'Avoid "would" in the if-clause — it is always wrong',
      'For more formal writing, use "were to": "If the government were to abolish zoos…"',
      'Inversion makes conditionals more sophisticated: "Had she studied…" instead of "If she had studied…"',
    ],
  },
  {
    id: 'gr3',
    title: 'Irregular Verbs',
    category: 'Verb Forms',
    explanation: 'Irregular verbs do not follow the regular -ed pattern in past simple and past participle. Mastering these is essential for grammatical accuracy.',
    rules: [
      {
        rule: 'Common irregular verbs — three forms: Simple Form / Simple Past / Past Participle',
        explanation: 'You must memorise these. They appear in reading, listening, writing and speaking.',
        examples: [
          'run / ran / run',
          'write / wrote / written',
          'speak / spoke / spoken',
          'understand / understood / understood',
          'take / took / taken',
          'give / gave / given',
          'find / found / found',
          'think / thought / thought',
          'know / knew / known',
          'see / saw / seen',
          'become / became / become',
          'begin / began / begun',
          'choose / chose / chosen',
          'fall / fell / fallen',
          'grow / grew / grown',
          'rise / rose / risen',
          'withdraw / withdrew / withdrawn',
          'shake / shook / shaken',
          'shrink / shrank / shrunk',
          'spread / spread / spread',
          'upset / upset / upset',
          'weave / wove / woven',
          'wear / wore / worn',
          'wake / woke / woken',
        ],
      },
    ],
    examples: [
      { sentence: 'The population has grown significantly over the past decade.', note: 'grow → grew → grown', isCorrect: true },
      { sentence: 'Sea levels have risen by 20cm since 1900.', note: 'rise → rose → risen', isCorrect: true },
      { sentence: 'Scientists have found evidence of ancient civilisations.', note: 'find → found → found', isCorrect: true },
      { sentence: 'The government has took steps to reduce pollution.', note: 'WRONG — should be "taken"', isCorrect: false },
      { sentence: 'They have wrote a report on climate change.', note: 'WRONG — should be "written"', isCorrect: false },
    ],
    commonMistakes: [
      { incorrect: 'The company has grew rapidly.', correct: 'The company has grown rapidly.', explanation: 'Past participle of "grow" is "grown", not "grew".' },
      { incorrect: 'She has went to university.', correct: 'She has gone to university.', explanation: 'Past participle of "go" is "gone", not "went".' },
      { incorrect: 'The number of people have rose.', correct: 'The number of people has risen.', explanation: 'Past participle of "rise" is "risen".' },
    ],
    exercises: [
      { id: 'gex9', type: 'fill-blank', instruction: 'Fill in the correct past participle.', question: 'The Arctic ice has _____ (shrink) dramatically in recent decades.', answer: 'shrunk', explanation: 'shrink → shrank → shrunk' },
      { id: 'gex10', type: 'fill-blank', instruction: 'Fill in the correct past participle.', question: 'Scientists have _____ (choose) a new method of analysis.', answer: 'chosen', explanation: 'choose → chose → chosen' },
    ],
    tips: [
      'Learn irregular verbs in groups by their pattern: sing/ring/bring, grow/know/throw/blow',
      'Perfect tenses always use past participle (has/have/had + past participle)',
      'Past simple uses the second form: She wrote the report yesterday.',
      'Past participle uses the third form: The report has been written.',
    ],
  },
  {
    id: 'gr4',
    title: 'Future Forms',
    category: 'Tenses',
    explanation: 'English has many ways to express the future. Choosing the right form shows grammatical sophistication — essential for IELTS band 7+.',
    rules: [
      {
        rule: 'will — prediction, spontaneous decision, promise',
        explanation: 'Use "will" for general predictions, promises, or decisions made at the moment of speaking.',
        examples: [
          'I think renewable energy WILL replace fossil fuels by 2050.',
          '"The phone is ringing." "I\'LL get it."',
          'I promise I WILL study harder.',
        ],
      },
      {
        rule: 'going to — plan or evidence-based prediction',
        explanation: 'Use "going to" for plans decided before speaking, or predictions based on current evidence.',
        examples: [
          'The government IS GOING TO introduce new education reforms next year.',
          'Look at those clouds — it\'S GOING TO rain.',
          'I\'M GOING TO apply to three universities.',
        ],
      },
      {
        rule: 'Present Continuous — fixed future arrangement',
        explanation: 'Use present continuous for arrangements that are fixed and scheduled.',
        examples: [
          'She\'S MEETING the examiner tomorrow at 9am.',
          'They\'RE LAUNCHING the new product next week.',
        ],
      },
      {
        rule: 'bound to / certain to / sure to — strong prediction',
        explanation: 'Express inevitability or very high probability.',
        examples: [
          'Technology IS BOUND TO transform the workplace in coming years.',
          'The population IS CERTAIN TO grow unless birth rates fall.',
          'This policy IS SURE TO face opposition.',
        ],
      },
      {
        rule: 'likely to / unlikely to — probability',
        explanation: 'Express degrees of probability in a sophisticated way.',
        examples: [
          'Obesity rates ARE LIKELY TO continue rising unless action is taken.',
          'Young people ARE UNLIKELY TO support this policy.',
          'It IS HIGHLY LIKELY THAT temperatures will rise by 2°C.',
        ],
      },
      {
        rule: 'predicted to / expected to / supposed to — formal prediction',
        explanation: 'Used especially in academic writing for reporting future predictions.',
        examples: [
          'The global population IS PREDICTED TO reach 10 billion by 2050.',
          'Sea levels ARE EXPECTED TO rise by at least 30cm.',
          'The report IS SUPPOSED TO be published next month.',
        ],
      },
      {
        rule: 'be about to — immediate future',
        explanation: 'Something happening very soon.',
        examples: [
          'The lecture IS ABOUT TO begin — please take your seats.',
          'The economy IS ABOUT TO enter a recession.',
        ],
      },
    ],
    examples: [
      { sentence: 'Climate change is predicted to cause significant disruption to agriculture.', note: 'Formal — excellent for writing', isCorrect: true },
      { sentence: 'Urban populations are likely to grow significantly over the next 50 years.', note: 'Sophisticated hedging', isCorrect: true },
      { sentence: 'Technology is bound to revolutionise healthcare in the coming decades.', note: 'Strong confident prediction', isCorrect: true },
      { sentence: 'I will to study tomorrow.', note: 'WRONG — "will" + bare infinitive (no "to")', isCorrect: false },
      { sentence: 'The exam is going to starts soon.', note: 'WRONG — "going to" + bare infinitive', isCorrect: false },
    ],
    commonMistakes: [
      { incorrect: 'I will to go to university next year.', correct: 'I will go to university next year.', explanation: '"will" is followed by the bare infinitive (no "to").' },
      { incorrect: 'She is going to studies medicine.', correct: 'She is going to study medicine.', explanation: '"going to" + bare infinitive.' },
      { incorrect: 'Technology will be bound to change society.', correct: 'Technology is bound to change society.', explanation: '"bound to" already expresses certainty — don\'t add "will".' },
    ],
    exercises: [
      { id: 'gex11', type: 'fill-blank', instruction: 'Complete with an appropriate future form. More than one answer may be possible.', question: 'According to experts, global temperatures _____ (rise) by 2°C by the end of the century.', answer: 'are predicted to rise / are expected to rise / will rise', explanation: 'Multiple future forms are possible; formal academic forms score higher.' },
      { id: 'gex12', type: 'rewrite', instruction: 'Rewrite using a more sophisticated future form.', question: 'Many people think that robots will take human jobs.', answer: 'Robots are widely predicted to replace many human jobs in the coming decades.', explanation: 'Adding "widely" and using "predicted to" makes this more academic and sophisticated.' },
    ],
    tips: [
      'In IELTS writing essays, use: is predicted to / is expected to / is likely to for academic tone',
      'Don\'t only use "will" — this is very basic; vary with the structures above',
      'For speaking Part 3 (speculating about the future): "I imagine…", "I reckon…", "It seems likely that…"',
      'Hedging (slightly uncertain language) is GOOD: "is likely to", "may well", "could potentially"',
    ],
  },
];
