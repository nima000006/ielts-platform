import type { ReadingExercise, ReadingPassage, KeywordType, WordFormation } from '../../types';

export const bandScoreTable = [
  { rawScore: '39-40', bandScore: 9 },
  { rawScore: '37-38', bandScore: 8.5 },
  { rawScore: '35-36', bandScore: 8 },
  { rawScore: '33-34', bandScore: 7.5 },
  { rawScore: '30-32', bandScore: 7 },
  { rawScore: '27-29', bandScore: 6.5 },
  { rawScore: '23-26', bandScore: 6 },
  { rawScore: '19-22', bandScore: 5.5 },
  { rawScore: '15-18', bandScore: 5 },
  { rawScore: '13-14', bandScore: 4.5 },
  { rawScore: '10-12', bandScore: 4 },
  { rawScore: '8-9', bandScore: 3.5 },
  { rawScore: '6-7', bandScore: 3 },
];

export const skimmingTechnique = {
  title: 'Skimming',
  whatIs: 'Skimming refers to looking only at what is important to your purpose — reading only what is important to finding the main ideas, while reading and allows you to look for details in addition to the main ideas.',
  purpose: 'To read more in less time and get the general idea of a text without reading everything.',
  howTo: [
    'Read the first paragraph fully — this usually introduces the main topic.',
    'Read only the first sentence (topic sentence) of each subsequent paragraph.',
    'Let your eyes drop down through the rest of the paragraph looking for names, dates, or events.',
    'Read the last paragraph — it may contain a conclusion or summary.',
    'If a section greatly interests you, stop and read in detail.',
  ],
  tips: [
    'Skimming comprehension will be lower than full reading — that\'s OK.',
    'Use skimming to get the overall structure before answering questions.',
    'Do NOT skim when doing True/False/Not Given — you need detail.',
    'You are NOT trying to understand everything — just the map of the text.',
  ],
};

export const scanningTechnique = {
  title: 'Scanning',
  whatIs: 'Scanning means moving your eyes quickly over a text to find specific information — a name, a date, a fact — without reading everything.',
  purpose: 'To find a specific piece of information quickly.',
  howTo: [
    'Know exactly what you\'re looking for before you scan.',
    'Move eyes rapidly — don\'t read every word.',
    'Look for visual clues: CAPITAL LETTERS, numbers, italics, bold text.',
    'Stop when you find the target word or a synonym.',
  ],
  tips: [
    'Scanning is your primary tool for short-answer and sentence-completion questions.',
    'Train yourself to recognize synonyms — answers are often paraphrased.',
    'Do not read from the beginning — go straight to where the answer is likely.',
  ],
};

export const keywordTypes: KeywordType[] = [
  {
    type: 'type1',
    description: 'Easy-to-find keywords — words that stand out visually and are easy to scan for. These appear in the question AND the text in exactly or nearly the same form.',
    categories: [
      { name: 'Proper nouns', examples: ['London', 'Einstein', 'Amazon', 'NASA', 'Oxford University'] },
      { name: 'Numbers and dates', examples: ['1969', '2.5 million', '$300 billion', '1850s'] },
      { name: 'Punctuation words', examples: ['words in italics', 'words in bold', 'words in "quotes"'] },
      { name: 'Italic words', examples: ['species names', 'foreign terms', 'technical terms in italics'] },
    ],
  },
  {
    type: 'type2',
    description: 'Harder-to-find keywords — these require you to find paraphrases or synonyms in the text. The question uses one word; the text uses a different word with the same meaning.',
    categories: [
      { name: 'Verbs', examples: ['discovered → found out', 'increased → rose', 'prohibited → banned'] },
      { name: 'Adjectives/Adverbs', examples: ['significant → major', 'quickly → rapidly', 'unusual → extraordinary'] },
      { name: 'Noun-of-Noun phrases', examples: ['method of transportation → way of travelling', 'rate of growth → speed of development'] },
      { name: 'Wh-words (question words)', examples: ['Who → person/researcher/scientist', 'Where → location/place', 'When → year/decade/period'] },
    ],
  },
];

export const wordFormation: WordFormation[] = [
  { affix: 'mis-', type: 'prefix', meaning: 'wrongly / badly', examples: [{ word: 'understand', formed: 'misunderstand' }, { word: 'lead', formed: 'mislead' }, { word: 'manage', formed: 'mismanage' }] },
  { affix: 'inter-', type: 'prefix', meaning: 'between / among', examples: [{ word: 'national', formed: 'international' }, { word: 'act', formed: 'interact' }, { word: 'connected', formed: 'interconnected' }] },
  { affix: 'ill-', type: 'prefix', meaning: 'not / badly', examples: [{ word: 'literate', formed: 'illiterate' }, { word: 'legal', formed: 'illegal' }, { word: 'logical', formed: 'illogical' }] },
  { affix: 're-', type: 'prefix', meaning: 'again', examples: [{ word: 'build', formed: 'rebuild' }, { word: 'consider', formed: 'reconsider' }, { word: 'define', formed: 'redefine' }] },
  { affix: 'de-', type: 'prefix', meaning: 'remove / reverse', examples: [{ word: 'forest', formed: 'deforest' }, { word: 'centralise', formed: 'decentralise' }, { word: 'hydrate', formed: 'dehydrate' }] },
  { affix: 'anti-', type: 'prefix', meaning: 'against', examples: [{ word: 'social', formed: 'antisocial' }, { word: 'biotic', formed: 'antibiotic' }, { word: 'clockwise', formed: 'anticlockwise' }] },
  { affix: 'over-', type: 'prefix', meaning: 'too much', examples: [{ word: 'work', formed: 'overwork' }, { word: 'estimate', formed: 'overestimate' }, { word: 'population', formed: 'overpopulation' }] },
  { affix: 'under-', type: 'prefix', meaning: 'not enough', examples: [{ word: 'estimate', formed: 'underestimate' }, { word: 'develop', formed: 'underdevelop' }, { word: 'fund', formed: 'underfund' }] },
  { affix: '-ise / -ize', type: 'suffix', meaning: 'to make / to become', examples: [{ word: 'modern', formed: 'modernise' }, { word: 'digital', formed: 'digitalise' }, { word: 'global', formed: 'globalise' }] },
  { affix: '-ify', type: 'suffix', meaning: 'to make / to cause', examples: [{ word: 'simple', formed: 'simplify' }, { word: 'class', formed: 'classify' }, { word: 'solid', formed: 'solidify' }] },
  { affix: '-proof', type: 'suffix', meaning: 'protected against', examples: [{ word: 'bullet', formed: 'bulletproof' }, { word: 'water', formed: 'waterproof' }, { word: 'fool', formed: 'foolproof' }] },
  { affix: '-free', type: 'suffix', meaning: 'without', examples: [{ word: 'tax', formed: 'tax-free' }, { word: 'worry', formed: 'worry-free' }, { word: 'gluten', formed: 'gluten-free' }] },
];

export const questionTypes = [
  {
    name: 'Matching Headings',
    icon: '📋',
    description: 'Match a heading from a list to the correct paragraph in the text.',
    keyTips: [
      'Read the headings FIRST to know what to look for.',
      'Skim each paragraph for the main idea — don\'t read everything.',
      'The heading should describe the WHOLE paragraph, not just one detail.',
      'Cross out headings you\'ve already used.',
      'Watch for headings that seem to match but only describe ONE sentence.',
    ],
    strategy: 'Read heading → Skim paragraph → Match main idea (not a detail)',
  },
  {
    name: 'Multiple Choice',
    icon: '🔘',
    description: 'Choose the correct answer (A, B, C or D) based on the text.',
    keyTips: [
      'Questions follow the ORDER of the text.',
      'Read the question carefully — what exactly is it asking?',
      'Eliminate obviously wrong answers first.',
      'Watch for words like "always", "never", "all" — these are usually traps.',
      'The correct answer is a paraphrase of the text, not a word-for-word copy.',
    ],
    strategy: 'Read question → Underline key words → Scan for that section → Eliminate wrong options',
  },
  {
    name: 'True / False / Not Given',
    icon: '✅',
    description: 'Decide if a statement is TRUE (matches the text), FALSE (contradicts the text), or NOT GIVEN (the text doesn\'t mention it).',
    keyTips: [
      'TRUE = the text says the SAME thing as the statement.',
      'FALSE = the text says the OPPOSITE of the statement.',
      'NOT GIVEN = the text does NOT mention this information at all.',
      'NOT GIVEN means absent — not that you don\'t know.',
      'Don\'t use your own knowledge — only what\'s in the text.',
    ],
    strategy: 'Read statement → Find relevant text → Compare carefully → If absent → NOT GIVEN',
  },
  {
    name: 'Yes / No / Not Given',
    icon: '💬',
    description: 'Similar to T/F/NG but for opinions and claims, not facts.',
    keyTips: [
      'YES = the writer agrees with the statement.',
      'NO = the writer disagrees.',
      'NOT GIVEN = the writer doesn\'t discuss it.',
      'These questions are about OPINIONS, not facts.',
    ],
    strategy: 'Identify what the writer believes → Compare with the statement',
  },
  {
    name: 'Sentence Completion',
    icon: '✏️',
    description: 'Complete sentences using words from the text (usually ONE, TWO or THREE words).',
    keyTips: [
      'Answers appear in the SAME ORDER as the text.',
      'Use EXACT words from the text — don\'t paraphrase.',
      'Check the word limit stated in the instructions.',
      'The completed sentence must be grammatically correct.',
      'Think about what type of word is missing (noun, verb, adjective).',
    ],
    strategy: 'Read sentence → Predict word type → Scan text for answer section → Use exact words',
  },
  {
    name: 'Summary Completion',
    icon: '📝',
    description: 'Fill gaps in a summary of the passage using words from a list OR from the text.',
    keyTips: [
      'A summary is a short description of the MAIN FACTS of the text.',
      'If selecting from a list: there are MORE words than gaps.',
      'If filling from text: use EXACT words from the passage.',
      'Read the whole summary first to understand context.',
    ],
    strategy: 'Read full summary → Identify gap context → Scan text → Match meaning',
  },
  {
    name: 'Short Answer Questions',
    icon: '❓',
    description: 'Answer questions in your OWN words (1–3 words from the text).',
    keyTips: [
      'Read questions FIRST, then the text.',
      'Answers appear in ORDER in the text.',
      'Use only the word limit stated — no more.',
      'Only use words from the text (no paraphrase).',
      'Change verb tense if the grammar requires it.',
    ],
    strategy: 'Read question → Find key words → Scan → Use exact or minimal words',
  },
  {
    name: 'Diagram / Table / Chart Labelling',
    icon: '🗺️',
    description: 'Label a diagram, table or chart using words from the text or a list.',
    keyTips: [
      'Study the diagram/table before reading.',
      'Identify what is already labelled to find where you are in the text.',
      'Use exact words from the text.',
      'Numbers in diagrams are good scanning targets.',
    ],
    strategy: 'Study diagram → Identify context in text → Scan for specific details → Label',
  },
];

export const readingPassages: ReadingPassage[] = [
  {
    id: 'p1',
    title: "Let's Go Bats",
    source: 'IELTS Academic Reading',
    topic: 'Biology / Nature',
    difficulty: 'medium',
    text: `Bats have a problem: how to find their way around in the dark. They have evolved a remarkable solution to this problem — echolocation, which uses sound rather than light to create a picture of the world.

A Bats have a problem: how to find their way around in the dark. They have a number of solutions. You might say that a "bat is a problem" of making sure they find their way without running into any obstacles. The bat has evolved an elegant but simple solution: echolocation. Using light is not appropriate in the dark, and it doesn't work anyway at night. The bat uses sound instead, so why not just use echolocation? Bats are not the only creatures to have evolved this ability. Dolphins and some whales use echolocation too, as do some species of shrew and cave-dwelling birds.

B Bats have an uncanny sense of obstacles in their path. They have been reported to avoid obstacles in experiments even when blindfolded. One report tells of a totally blind boy who could ride his tricycle, using the sense of touch, and that he could use bat-like sounds to sense the presence of obstacles in the dark; he could detect obstacles in the dark. The sensation may be called "facial vision", even though it has nothing to do with faces. Blind people, without even being aware of the system, can often have a similar ability to sense the presence of obstacles through other sounds.

C Given the questions of how to manoeuvre in the dark, what solutions might an engineer consider? The first one that might occur to him is to use a lantern or a searchlight. Bats use light to manoeuvre (some bacteria have the power to manufacture their own light, but the amounts of energy required are prohibitive). Using light requires a light source — a small fraction of light that can be seen by insects in the dark; a male's eyes are exposed directly to the light source itself. However, using light to find one's way around requires vastly more energy; since light on a dark night, if the light source is to illuminate the path, then if it is to be used as a signal to others — in any event, whether or not not to illuminate the path, then the energy signal is the energy expense — no animal apart from the deep-sea fish has manufactured light in amounts substantial enough to take the place of light.

D What else might the engineer think of? Well, blind humans sometimes seem to have an uncanny sense of obstacles in their path. It has been reported that blind people have sometimes reported an uncanny sense of obstacles in their path, that it feels a bit like the sense of touch, although the sensation comes on the face, not from the hands. The sensation of facial vision, it turns out, is not actually a vision at all. In fact, facial vision is nothing to do with the face. Blind people, without even being aware of the system, can often sense the presence of obstacles through other sounds, using echolocation. Blind people, without even being aware that they are doing it, will exploit the echoes of their own footsteps and of other sounds, to sense the presence of obstacles. Sonar was invented before this was discovered, and engineers had already built instruments to measure the depth of the sea under a ship.

E The Sonar and Radar pioneers didn't know it then, but all the world now knows that bats, or rather natural selection working on bats, had perfected the system tens of millions of years earlier, and their 'radar' achieves feats of detection and navigation that would strike an engineer dumb with admiration. It is technically incorrect to talk about bat "radar" since they don't use radio waves; it is sonar. But the underlying mathematical theories of radar and sonar are very similar, and much of our scientific knowledge of radar has come from studying bats.`,
  },
  {
    id: 'p2',
    title: 'The Importance of Language',
    source: 'IELTS Summary Completion Practice',
    topic: 'Language / Linguistics',
    difficulty: 'easy',
    text: `Language is one fundamental invention that has had a major impact on all aspects of life. Language is very 3 [original/difficult/easy] as that of language. Language is very 3 [yet] to use. However, its sophistication is often overlooked.

The wheel is one invention that has had a major impact on all aspects of life, but no impact has been as 2 [admired] as that of language. Language is very 3 [original] yet 4 [easy / fundamental / material] to use. However, its sophistication is often overlooked.`,
  },
  {
    id: 'p3',
    title: 'Stepwells',
    source: 'IELTS Academic Reading',
    topic: 'History / Architecture',
    difficulty: 'hard',
    text: `India's stepwells are architectural marvels that date back hundreds of years, combining extraordinary engineering with stunning artistic decoration.

Hundreds of these step-wells can be found along the ancient trade routes of India. Many have since fallen into disrepair, but there are still some fine examples of the type known as "Naumrana ki Baori" which is located just off the Jaipur-Delhi highway 74 kilometres east of Ajmer, Rajasthan.

In Patan, the state's most ancient city, there is Rani ki Vav (Queen's stepwell) which is perhaps the finest current example. It was built by Queen Udayamati during the 11th century, but became silted up following a flood during the 13th century. But the Archaeological Survey of India began restoring it in the 1960s, and today it is in pristine condition. At 65 metres long, 20 metres wide and 27 metres deep, Rani Ki Vav features 500 sculptures carved into niches throughout the monument. Incredibly, in January 2001, this ancient structure survived an earthquake that measured 7.6 on the Richter scale.

Another example is the Surya Kund in Modhera, northern Gujarat, built by King Bhima I in 1026 to honour the sun god Surya. It actually resembles a tank (kund means reservoir or pond) rather than a well, but displays the hallmarks of stepwell architecture, including four sides of steps that descend to the bottom in a stunning geometrical formation. The terraces house 108 small, intricately carved shrines between the sets of steps.

Today, following years of neglect, many of these monuments to medieval engineering have been saved by the Archaeological Survey of India, which has recognised the importance of preserving them as part of the country's rich history. Tourists flock to wells in far-flung corners of north-western India to gaze in wonder at these architectural marvels from hundreds of years ago, which serve as a reminder of both the ingenuity and artistry of ancient civilisations and of the value of water to human existence.`,
  },
];

export const readingExercises: ReadingExercise[] = [
  {
    id: 'ex1',
    passageId: 'p1',
    questionType: 'sentence-completion',
    title: 'Sentence Completion — Bee Waggle Dance',
    instructions: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
    questions: [
      {
        id: 'q1',
        type: 'sentence-completion',
        questionText: 'Von Frisch discovered the difference between dance types by changing the position of the __________.',
        options: [],
        answer: 'food source',
        explanation: 'The passage states "Von Frisch discovered the difference between dance types by changing the position of the food source."',
        keyWords: ['Von Frisch', 'discovered', 'dance types', 'position'],
      },
      {
        id: 'q2',
        type: 'sentence-completion',
        questionText: 'The dance outside the hive points in the direction of the __________.',
        options: [],
        answer: 'food (outside)',
        explanation: 'The passage mentions the dance outside the hive indicates the location of the food.',
        keyWords: ['dance', 'outside', 'hive', 'direction'],
      },
      {
        id: 'q3',
        type: 'sentence-completion',
        questionText: 'The __________ from the vertical shows the angle of the food from the sun.',
        options: [],
        answer: 'angle',
        explanation: 'The angle of the dance from vertical represents the angle of the food source from the sun.',
        keyWords: ['angle', 'vertical', 'sun', 'food'],
      },
    ],
    tips: [
      'Always check the word limit — "NO MORE THAN TWO WORDS" means 1 or 2 words maximum.',
      'Answers come from the text EXACTLY — don\'t paraphrase.',
      'Identify what TYPE of word fits the gap (noun, verb, adjective).',
      'The answers follow the ORDER of information in the passage.',
    ],
    strategy: [
      '1. Read the instructions carefully — note the word limit.',
      '2. Read all the sentences before reading the text.',
      '3. Underline key words in each sentence.',
      '4. Scan the text for those key words or synonyms.',
      '5. Find the answer and check it fits grammatically.',
      '6. Check your spelling — spelling must be correct.',
    ],
    skills: ['scanning', 'synonyms', 'grammar awareness', 'word limit compliance'],
  },
  {
    id: 'ex2',
    passageId: 'p2',
    questionType: 'summary-completion',
    title: 'Summary Completion — The Importance of Language',
    instructions: 'Complete the summary using the list of words (A–G). Write the correct letter in boxes 1–4.',
    questions: [
      {
        id: 'sq1',
        type: 'sentence-completion',
        questionText: 'The wheel is one invention that has had a major impact on 1 __________ aspects of life.',
        options: [],
        answer: 'A (difficult / all)',
        explanation: 'The original text says it has had a major impact on "all aspects of life".',
        keyWords: ['wheel', 'invention', 'impact', 'aspects'],
      },
      {
        id: 'sq2',
        type: 'sentence-completion',
        questionText: 'Its impact has been as 2 __________ as that of language.',
        options: [],
        answer: 'D (admired)',
        explanation: 'Language has been admired for its impact — matching the context of the summary.',
        keyWords: ['impact', 'language'],
      },
    ],
    tips: [
      'In summary completion with a word list, there are ALWAYS more words than gaps.',
      'Read the whole summary first to understand the context.',
      'Match the meaning — not just the grammar.',
      'Cross out words you have used.',
    ],
    strategy: [
      '1. Read the summary title and all gaps.',
      '2. Predict what type of word/meaning is needed.',
      '3. Look at the word list and eliminate obvious wrong ones.',
      '4. Scan the original text to confirm your choice.',
      '5. Re-read the completed sentence to check it makes sense.',
    ],
    skills: ['reading for detail', 'matching synonyms', 'contextual understanding'],
  },
  {
    id: 'ex3',
    passageId: 'p3',
    questionType: 'short-answer',
    title: 'Short Answer Questions — Stepwells',
    instructions: 'Answer the questions using NO MORE THAN THREE WORDS from the passage.',
    questions: [
      {
        id: 'sa1',
        type: 'short-answer',
        questionText: 'What is the name of the stepwell built in 1026 to honour the sun?',
        options: [],
        answer: 'Surya Kund',
        explanation: 'The passage states: "Another example is the Surya Kund in Modhera, northern Gujarat, built by King Bhima I in 1026 to honour the sun god Surya."',
        keyWords: ['1026', 'sun', 'built'],
      },
      {
        id: 'sa2',
        type: 'short-answer',
        questionText: 'What natural event did the Rani ki Vav survive in 2001?',
        options: [],
        answer: 'earthquake',
        explanation: 'The text states "in January 2001, this ancient structure survived an earthquake."',
        keyWords: ['2001', 'survived', 'structure'],
      },
    ],
    tips: [
      'Use words from the passage — do NOT write your own answer.',
      'Use the minimum number of words needed.',
      'Questions follow the same order as information in the text.',
      'If the question asks "What", the answer is usually a noun or noun phrase.',
    ],
    strategy: [
      '1. Read the question and underline key words.',
      '2. Scan the passage for those key words.',
      '3. Read that section carefully.',
      '4. Extract only the words that answer the question.',
      '5. Check word count and spelling.',
    ],
    skills: ['scanning', 'identifying specific information', 'word economy'],
  },
];
