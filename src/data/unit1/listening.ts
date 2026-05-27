import type { ListeningLesson, DistractorExample } from '../../types';

export const listeningOverview = {
  format: {
    totalTime: '30 minutes listening + 10 minutes transfer time',
    questions: 40,
    sections: 4,
    marks: 'Each correct answer = 1 mark',
  },
  sections: [
    {
      number: 1,
      description: 'A conversation between TWO people set in an everyday social context (e.g., booking tickets to the theatre).',
      context: 'Everyday / Social',
      speakers: 2,
    },
    {
      number: 2,
      description: 'A monologue set in an everyday social context (e.g., a welcome talk for new students).',
      context: 'Everyday / Social',
      speakers: 1,
    },
    {
      number: 3,
      description: 'A conversation between up to FOUR people set in an educational or training context (e.g., a group of students discussing a research assignment).',
      context: 'Educational / Training',
      speakers: 4,
    },
    {
      number: 4,
      description: 'A monologue on an academic subject (e.g., a university lecture on wildlife conservation).',
      context: 'Academic',
      speakers: 1,
    },
  ],
  markingTips: [
    'Your spelling is incorrect — you WILL lose the mark.',
    'Your answer is not grammatically correct.',
    'You write the incorrect number of words.',
    'Read the instructions: "ONE WORD ONLY" / "ONE WORD AND/OR A NUMBER" / "NO MORE THAN TWO WORDS".',
    'If you write more words than instructed, your answer will be marked wrong even if it contains the correct information.',
  ],
  generalStrategies: [
    'Read the questions BEFORE the recording plays.',
    'Underline key words in the question to know what to listen for.',
    'Answers come in the SAME ORDER as the questions.',
    'If you miss an answer, move on — don\'t get stuck.',
    'Use the 10 minutes transfer time to check spelling carefully.',
    'Predict the type of answer: name? number? date? adjective?',
  ],
};

export const listeningQuestionTypes = [
  {
    name: 'Form Completion',
    icon: '📋',
    description: 'Fill in a form with personal information or details.',
    commonIn: 'Section 1',
    strategy: [
      '1. Read ALL fields in the form before the recording starts.',
      '2. Know what information to listen for: Name → proper noun; Date → number; Address → proper noun + number.',
      '3. Think about SPELLING — names and places are tricky.',
      '4. Listen for corrections: "Oh, sorry, I said £25 — actually it\'s £52."',
      '5. Watch the word limit carefully.',
    ],
    keyTips: [
      'Listen for CORRECTIONS — the first answer given is often a distractor.',
      'Proper nouns may be spelled out: "That\'s B-R-O-W-N".',
      'Numbers are commonly checked twice in the recording.',
    ],
    distractors: [
      { what_was_said: '"I\'d like two tickets." "Sorry — make that three."', distractor: '2', correct_answer: '3', explanation: 'The speaker corrected themselves — always wait for confirmation.' },
    ],
  },
  {
    name: 'Table Completion',
    icon: '📊',
    description: 'Complete a table with missing information from categories.',
    commonIn: 'Sections 1–3',
    strategy: [
      '1. Read column headers — they tell you WHAT to listen for.',
      '2. Predict word type: if column says "Location" → listen for a place name.',
      '3. Use existing filled cells to locate your position in the recording.',
      '4. Remember the answers are in order left-to-right, top-to-bottom.',
    ],
    keyTips: [
      'Column headers are your clue — "Price" means you\'ll hear a number with a currency.',
      'Use empty cells you already know to orient yourself.',
      'Common distractors: speaker mentions one price then changes it.',
    ],
    distractors: [],
  },
  {
    name: 'Multiple Choice',
    icon: '🔘',
    description: 'Choose the correct answer from A, B or C (or sometimes more).',
    commonIn: 'Sections 1–4',
    strategy: [
      '1. Read ALL options before the recording plays.',
      '2. Listen for the MAIN point — distractors try to mislead you.',
      '3. "No, wait…" or "Actually…" signals a change of mind → new answer.',
      '4. The correct answer is often a PARAPHRASE of what was said.',
    ],
    keyTips: [
      'Wrong answers are usually MENTIONED but not correct.',
      'Extreme words (always, never, only, all) are usually wrong.',
      'Listen for the word "but" or "however" — it signals the REAL answer.',
    ],
    distractors: [
      { what_was_said: '"I really like the blue blouse but I think I\'ll go for the red one as it will match my skirt better."', distractor: 'blue blouse', correct_answer: 'red blouse', explanation: 'The word "but" signals the speaker changed their mind — always listen past "but".' },
    ],
  },
  {
    name: 'Sentence Completion',
    icon: '✏️',
    description: 'Complete sentences using words from the recording.',
    commonIn: 'Sections 1–4',
    strategy: [
      '1. Read the sentence carefully — predict what TYPE of word is needed.',
      '2. The answers come in ORDER.',
      '3. Complete sentences must be grammatically correct.',
      '4. Use exact words from the recording — don\'t paraphrase.',
      '5. Think about synonyms in the question vs. what is actually said.',
    ],
    keyTips: [
      'Think about synonyms: "study" in question = "research" in recording.',
      'The completed sentence must be grammatically correct.',
      'Don\'t include unnecessary articles or prepositions.',
    ],
    distractors: [],
  },
  {
    name: 'Note Completion',
    icon: '📓',
    description: 'Fill in missing words in a set of notes.',
    commonIn: 'Sections 2–4',
    strategy: [
      '1. Read the notes to understand the structure and topic.',
      '2. Note the word limit carefully.',
      '3. Think about what part of speech is needed.',
      '4. Listen for paraphrasing — notes don\'t repeat exact words.',
    ],
    keyTips: [
      'The notes may use abbreviations or symbols — interpret them.',
      'Answers don\'t need full sentences — just the key words.',
    ],
    distractors: [],
  },
  {
    name: 'Flowchart Completion',
    icon: '🔄',
    description: 'Complete a flowchart showing the steps of a process.',
    commonIn: 'Section 3',
    strategy: [
      '1. Study the flowchart — understand the sequence of steps.',
      '2. Identify what stage of the process each gap is at.',
      '3. Listen for sequence words: first, then, next, after that, finally.',
      '4. Write NO MORE THAN TWO WORDS for each answer.',
    ],
    keyTips: [
      'The flowchart goes in ORDER — follow the arrows.',
      'Sequence words in the recording help you follow along.',
      'Academic flowcharts often describe scientific or educational processes.',
    ],
    distractors: [],
  },
  {
    name: 'Map / Plan / Diagram Labelling',
    icon: '🗺️',
    description: 'Label a map, building plan or diagram using words from the recording or a list.',
    commonIn: 'Sections 1–2',
    strategy: [
      '1. Study the map/plan before the recording — identify what is already labelled.',
      '2. Note compass directions if visible: north, south, east, west.',
      '3. Listen for prepositions of place: opposite, next to, between, near the entrance.',
      '4. Match the spoken description to the visual layout.',
    ],
    keyTips: [
      'Use already-labelled places as reference points.',
      'Prepositions of place are critical: "It\'s opposite the library and next to the car park."',
    ],
    distractors: [],
  },
];

export const listeningLessons: ListeningLesson[] = [
  {
    id: 'll1',
    title: 'Section 1: Crime Report Form',
    section: 1,
    questionType: 'Form Completion',
    context: 'A woman named Louise Taylor is reporting a theft to a police officer. She is providing personal details and information about what was stolen.',
    transcript: `Police Officer: Good afternoon. Can I have your name, please?
Louise: Yes, it's Louise Taylor.
Officer: Thank you. And your nationality?
Louise: I'm Canadian.
Officer: Date of birth?
Louise: 14th December 1977.
Officer: And your occupation?
Louise: I'm an interior designer.
Officer: What was your reason for being here?
Louise: Business. I came to buy an antique — antique number 2.
Officer: How long are you staying?
Louise: Two months.
Officer: Your current address?
Louise: 3 Park Apartments, number 15.
Officer: Now, the items stolen — can you tell me what was taken?
Louise: Yes. A wallet containing approximately £250. A smartphone — that's a Samsung. And a 5, 10 September...
Officer: And the time and place of theft?
Louise: Outside the supermarket — it was about 4pm. Some boys asked for the time and then they ran off.
Officer: Description of the suspect?
Louise: He was about 12, slim build with a T-shirt with a picture of a tiger. He had blonde hair.
Officer: And your crime reference number is 879358236B.`,
    questions: [
      { id: 'lq1', number: 1, questionText: 'Nationality', answer: 'Canadian', explanation: 'Louise clearly states "I\'m Canadian."' },
      { id: 'lq2', number: 2, questionText: 'Occupation', answer: 'interior designer', explanation: 'She says "I\'m an interior designer."' },
      { id: 'lq3', number: 3, questionText: 'Current address', answer: 'Park Apartments (No 15)', explanation: 'She gives the address as "3 Park Apartments, number 15."' },
      { id: 'lq4', number: 5, questionText: 'Date of theft', answer: '10 September', explanation: 'She mentions "5, 10 September" — the answer is 10 September.' },
      { id: 'lq5', number: 9, questionText: 'Hair colour of suspect', answer: 'blonde', explanation: 'She describes "He had blonde hair."' },
    ],
    strategies: [
      'Listen for spelling of names: "Is that T-A-Y-L-O-R? Yes, that\'s right."',
      'Numbers are often corrected: "£25 — sorry, £250."',
      'Listen carefully for street names — they are often spelled out.',
      'Dates: "14th December" = 14/12.',
      'Descriptions come in a fixed order: age → build → clothing → hair.',
    ],
    distractorExamples: [
      {
        what_was_said: '"A wallet containing approximately £25... Sorry — £250."',
        distractor: '£25',
        correct_answer: '£250',
        explanation: 'Always wait for the speaker to finish — corrections are very common in Section 1.',
      },
    ],
    noteTakingTips: [
      'Use abbreviations while listening: M = male, F = female, approx. = approximately',
      'Write numbers as digits: 14/12/1977 not "fourteenth December nineteen seventy seven"',
      'Circle items you\'re unsure about to check in transfer time',
    ],
    predictionTips: [
      'The field "Nationality" → listen for a country or adjective (Canadian, French, Japanese)',
      'The field "Occupation" → listen for a job title (teacher, engineer, doctor)',
      'The field "Date of birth" → listen for a day + month + year',
    ],
  },
  {
    id: 'll2',
    title: 'Section 3: Research Project Discussion',
    section: 3,
    questionType: 'Multiple Choice + Sentence Completion',
    context: 'Two students — Susie and Luke — are discussing their research project about sleep and dreams with their professor.',
    transcript: `Susie: OK so we need to decide on our research question. So how about "Is there a relationship between hours of sleep and number of dreams?"
Luke: OK. Then we need to think about who we'll do the study on. About 12 people?
Susie: I don't really know any. What about history students?
Luke: Yes, they might have interesting dreams! Or literature students?
Susie: OK, forget that idea. Then we have to think about our methodology. So we could use observation, but that doesn't seem appropriate.
Luke: No, it needs to be self-reporting, I think. And we could ask them to answer questions online.
Susie: But in this case, paper might be better as they'd be doing it straight after they wake up.
Luke: Right. And we'll have to check the ethical guidelines for this sort of research.
Susie: Right. And we'll have to expand our research...
Luke: And then when we've collected all our data we have to analyse it and calculate the correlation between our two variables — hours of sleeping and number of dreams.
Susie: And the final thing is to think about our research and evaluate it.`,
    questions: [
      { id: 'lq6', number: 23, questionText: 'What is the research question about?', answer: 'Is there a relationship between hours of sleep and number of dreams?', explanation: 'Susie proposes this specific research question at the start.' },
      { id: 'lq7', number: 24, questionText: 'How many participants will be involved?', answer: 'About 12', explanation: 'Luke suggests "About 12 people?"' },
      { id: 'lq8', number: 26, questionText: 'Why is paper preferred over online questionnaires?', answer: 'They would be doing it straight after they wake up', explanation: 'Susie explains the practical reason for preferring paper.' },
      { id: 'lq9', number: 29, questionText: 'The course was structured in 29 _______ .', answer: 'modules', explanation: 'From the audio script, the answer synonym is "structured = made up of" and the answer is "modules".' },
      { id: 'lq10', number: 30, questionText: 'She enjoyed meeting other _______ at 30.', answer: 'summer school students', explanation: 'The key synonym: "summer schools" paraphrases "meeting other students at summer school".' },
    ],
    strategies: [
      'In Section 3, listen for changes of opinion — "Actually…", "No, wait…", "I think instead…"',
      'Listen for agreement signals: "Right", "OK", "Good idea"',
      'Don\'t be distracted by the WRONG answer being mentioned FIRST',
      'Questions 23–30 follow the ORDER of the conversation',
    ],
    distractorExamples: [
      {
        what_was_said: '"We could use observation, but that doesn\'t seem appropriate. No, it needs to be self-reporting."',
        distractor: 'observation',
        correct_answer: 'self-reporting',
        explanation: '"But" signals rejection of the first idea — the correct answer comes AFTER "but".',
      },
      {
        what_was_said: '"Another thing was that I got very good at time management because I had to fit time for studying around a full-time job." → "got very good at" = "improved"',
        distractor: 'time management techniques',
        correct_answer: 'time management',
        explanation: 'The answer is paraphrased: "improved" in the question matches "got very good at" in the recording.',
      },
    ],
    noteTakingTips: [
      'Use symbols: → = leads to, ≠ = doesn\'t match, ? = unsure',
      'Write key content words only — not every word',
      'Circle answers you\'re unsure about and return in transfer time',
    ],
    predictionTips: [
      'Before the recording: read all questions and predict answer types',
      'Question 23 has "what" → answer will be a noun or noun phrase',
      'Question 24 has "how many" → answer will be a number',
    ],
  },
];
