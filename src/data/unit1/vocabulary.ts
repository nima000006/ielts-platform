import type { VocabularyItem } from '../../types';

export const vocabularyItems: VocabularyItem[] = [
  { id: 'v001', word: 'immediate family', partOfSpeech: 'noun phrase', definition: 'Your closest relations: parents, children, husband or wife', example: 'My immediate family are my dad, mum, and two sisters.', topic: 'family', bandLevel: 'B2', collocations: ['immediate family member', 'immediate family circle'], synonyms: ['close family', 'nuclear family'] },
  { id: 'v002', word: 'nuclear family', partOfSpeech: 'noun phrase', definition: 'A family unit made up of parents and their children only', example: 'The average nuclear family in the US is made up of parents and two children.', topic: 'family', bandLevel: 'B2', collocations: ['traditional nuclear family', 'nuclear family structure'], synonyms: ['immediate family', 'core family'] },
  { id: 'v003', word: 'extended family', partOfSpeech: 'noun phrase', definition: 'A family unit including grandparents, aunts, uncles, nephews, nieces and cousins', example: 'I have a large extended family with many nieces, nephews and cousins.', topic: 'family', bandLevel: 'B2', collocations: ['extended family network', 'extended family support'], synonyms: ['wider family', 'large family'] },
  { id: 'v004', word: 'dysfunctional family', partOfSpeech: 'noun phrase', definition: 'A family where normal functioning is impaired by conflict, misbehaviour or neglect', example: 'Cynthia came from a dysfunctional family and struggled with trust issues.', topic: 'family', bandLevel: 'C1', collocations: ['dysfunctional family background', 'come from a dysfunctional family'], synonyms: ['broken family', 'troubled family'] },
  { id: 'v005', word: 'separation', partOfSpeech: 'noun', definition: 'When a couple decide to stop living together while still legally married', example: 'Separation and divorce rates are dramatically rising in many countries.', topic: 'family', bandLevel: 'B2', collocations: ['legal separation', 'marital separation', 'trial separation'], synonyms: ['split', 'estrangement'] },
  { id: 'v006', word: 'sociable', partOfSpeech: 'adjective', definition: 'Enjoying spending time with other people; friendly and easy to talk to', example: 'She is incredibly sociable and makes friends wherever she goes.', topic: 'personality', bandLevel: 'B2', collocations: ['naturally sociable', 'sociable person', 'sociable nature'], synonyms: ['outgoing', 'gregarious', 'extroverted'] },
  { id: 'v007', word: 'well-balanced', partOfSpeech: 'adjective', definition: 'Having a sensible, rational, and stable character', example: 'Despite a difficult childhood, he grew into a well-balanced adult.', topic: 'personality', bandLevel: 'C1', collocations: ['well-balanced individual', 'emotionally well-balanced'], synonyms: ['sensible', 'grounded', 'stable'] },
  { id: 'v008', word: 'considerate', partOfSpeech: 'adjective', definition: 'Careful not to cause inconvenience or hurt to others; thoughtful', example: 'He is always considerate of other people feelings.', topic: 'personality', bandLevel: 'B2', collocations: ['considerate person', 'be considerate of', 'considerate towards others'], synonyms: ['thoughtful', 'attentive', 'kind'] },
  { id: 'v009', word: 'easygoing', partOfSpeech: 'adjective', definition: 'Relaxed and tolerant in approach or manner; not easily worried or upset', example: 'My boss is quite easygoing and does not get stressed about deadlines.', topic: 'personality', bandLevel: 'B2', collocations: ['easygoing attitude', 'easygoing personality'], synonyms: ['relaxed', 'carefree', 'laid-back'] },
  { id: 'v010', word: 'imaginative', partOfSpeech: 'adjective', definition: 'Having or showing creativity or inventiveness', example: 'She has a fertile imagination and comes up with brilliant ideas.', topic: 'personality', bandLevel: 'B2', collocations: ['highly imaginative', 'imaginative approach', 'imaginative mind'], synonyms: ['creative', 'inventive', 'innovative'] },
  { id: 'v011', word: 'self-confident', partOfSpeech: 'adjective', definition: 'Having a strong belief in own abilities and judgement', example: 'A self-confident speaker maintains eye contact and speaks clearly.', topic: 'personality', bandLevel: 'B2', collocations: ['supremely confident', 'self-confident manner'], synonyms: ['assured', 'self-assured', 'poised'] },
  { id: 'v012', word: 'insecure', partOfSpeech: 'adjective', definition: 'Not confident about oneself; uncertain and anxious', example: 'She felt insecure about speaking in public at first.', topic: 'personality', bandLevel: 'B2', collocations: ['feel insecure', 'emotionally insecure'], synonyms: ['uncertain', 'self-doubting', 'anxious'] },
  { id: 'v013', word: 'prestigious', partOfSpeech: 'adjective', definition: 'Inspiring respect and admiration; having a high reputation', example: 'She was admitted to a prestigious university after years of hard work.', topic: 'education', bandLevel: 'C1', collocations: ['prestigious university', 'prestigious award', 'prestigious institution'], synonyms: ['renowned', 'distinguished', 'eminent'], pronunciation: '/prIstIdZes/' },
  { id: 'v014', word: 'all-round education', partOfSpeech: 'noun phrase', definition: 'An education that develops all aspects of a student - academic, social, and physical', example: 'The school aims to provide an all-round education, not just exam preparation.', topic: 'education', bandLevel: 'C1', collocations: ['all-round education system', 'all-round development'], synonyms: ['holistic education', 'well-rounded education'] },
  { id: 'v015', word: 'motivation', partOfSpeech: 'noun', definition: 'A desire or willingness to do something; an incentive to act', example: 'Studying with the Open University demanded a great deal of motivation.', topic: 'education', bandLevel: 'B2', collocations: ['great deal of motivation', 'high level of motivation', 'intrinsic motivation'], synonyms: ['drive', 'determination', 'enthusiasm'] },
  { id: 'v016', word: 'time management', partOfSpeech: 'noun phrase', definition: 'The ability to use time effectively, especially at work or study', example: 'Studying and working at the same time improved her time management skills.', topic: 'education', bandLevel: 'B2', collocations: ['improve time management', 'poor time management', 'effective time management'], synonyms: ['organisation', 'scheduling', 'prioritisation'] },
  { id: 'v017', word: 'facility', partOfSpeech: 'noun', definition: 'A natural ability or talent', example: 'She has an amazing facility for writing. (talent to facility)', topic: 'work', bandLevel: 'C1', collocations: ['facility for writing', 'natural facility', 'facility for languages'], synonyms: ['talent', 'aptitude', 'knack'], lessCommonUpgrade: 'talent to facility' },
  { id: 'v018', word: 'application', partOfSpeech: 'noun', definition: 'Diligent effort and commitment; putting skills into practice', example: 'A successful business requires patience, luck, and application.', topic: 'work', bandLevel: 'C1', collocations: ['practical application', 'application of skills', 'hard work and application'], synonyms: ['effort', 'diligence', 'dedication'], lessCommonUpgrade: 'effort to application' },
  { id: 'v019', word: 'carve a niche', partOfSpeech: 'verb phrase', definition: 'To establish a specialised position or area of expertise', example: 'I managed to carve a niche for myself as a dermatologist.', topic: 'work', bandLevel: 'C1', collocations: ['carve a niche in the market', 'carve out a niche'], synonyms: ['establish oneself', 'specialise', 'find place'] },
  { id: 'v020', word: 'short-term contract', partOfSpeech: 'noun phrase', definition: 'An employment agreement lasting for a limited, specified period', example: 'I have a temporary job and am on a short-term contract.', topic: 'work', bandLevel: 'B2', collocations: ['fixed-term contract', 'short-term employment'], synonyms: ['temporary contract', 'fixed-term contract'] },
  { id: 'v021', word: 'get promoted', partOfSpeech: 'verb phrase', definition: 'To be raised to a higher rank or position in employment', example: 'I am hoping to get promoted to senior manager by the end of the year.', topic: 'work', bandLevel: 'B2', collocations: ['get promoted to', 'earn a promotion', 'promotion prospects'], synonyms: ['advance', 'move up', 'be elevated'] },
  { id: 'v022', word: 'go freelance', partOfSpeech: 'verb phrase', definition: 'To start working independently, not employed by a single company', example: 'After five years at the firm, she decided to go freelance.', topic: 'work', bandLevel: 'B2', collocations: ['go freelance', 'work freelance', 'become self-employed'], synonyms: ['become independent', 'work for oneself'] },
  { id: 'v023', word: 'lay off', partOfSpeech: 'phrasal verb', definition: 'To dismiss workers because there is no work for them to do', example: 'The company had to lay off staff due to falling revenue.', topic: 'work', bandLevel: 'B2', collocations: ['lay off staff', 'be laid off', 'mass layoffs'], synonyms: ['make redundant', 'dismiss', 'let go'] },
  { id: 'v024', word: 'prosperity', partOfSpeech: 'noun', definition: 'The state of being financially successful and thriving', example: 'The region prosperity depends on its strong manufacturing sector.', topic: 'money', bandLevel: 'C1', collocations: ['economic prosperity', 'national prosperity', 'bring prosperity'], synonyms: ['affluence', 'wealth', 'success'], pronunciation: '/prQsperIti/' },
  { id: 'v025', word: 'severe economic climate', partOfSpeech: 'noun phrase', definition: 'A period of difficult financial conditions affecting businesses and individuals', example: 'In a severe economic climate, many businesses are forced to cut corners.', topic: 'money', bandLevel: 'C1', collocations: ['tough economic climate', 'current economic climate'], synonyms: ['economic downturn', 'recession', 'financial hardship'] },
  { id: 'v026', word: 'money spinner', partOfSpeech: 'noun', definition: 'An activity or product that generates a large amount of money or profit', example: 'Tourism has become a major money spinner for coastal towns.', topic: 'money', bandLevel: 'C1', collocations: ['huge money spinner', 'become a money spinner'], synonyms: ['cash cow', 'profitable venture', 'lucrative business'] },
  { id: 'v027', word: 'peanuts', partOfSpeech: 'noun (informal)', definition: 'A very small amount of money; an insignificant sum', example: 'I worked 12-hour shifts for peanuts.', topic: 'money', bandLevel: 'B2', collocations: ['work for peanuts', 'earn peanuts', 'paid peanuts'], synonyms: ['a pittance', 'next to nothing', 'a trifle'] },
  { id: 'v028', word: 'conservation programme', partOfSpeech: 'noun phrase', definition: 'An organised effort to protect and preserve the natural environment and wildlife', example: 'Many zoos run active conservation programmes for endangered species.', topic: 'environment', bandLevel: 'C1', collocations: ['run a conservation programme', 'wildlife conservation', 'conservation effort'], synonyms: ['preservation initiative', 'environmental protection programme'] },
  { id: 'v029', word: 'captive breeding', partOfSpeech: 'noun phrase', definition: 'Breeding animals in controlled environments to help preserve endangered species', example: 'Captive breeding programmes have helped save several species from extinction.', topic: 'environment', bandLevel: 'C1', collocations: ['captive breeding programme', 'captive breeding facility'], synonyms: ['controlled breeding', 'zoo breeding programme'] },
  { id: 'v030', word: 'confinement', partOfSpeech: 'noun', definition: 'The state of being kept within limits, especially a restricted space', example: 'Critics argue that zoos subject animals to unnecessary confinement.', topic: 'environment', bandLevel: 'C1', collocations: ['solitary confinement', 'lengthy confinement', 'conditions of confinement'], synonyms: ['captivity', 'restriction', 'enclosure'] },
  { id: 'v031', word: 'psychological harm', partOfSpeech: 'noun phrase', definition: 'Damage to the mental and emotional wellbeing of a living creature', example: 'Zoos can cause psychological harm to animals by depriving them of their natural habitat.', topic: 'environment', bandLevel: 'C1', collocations: ['cause psychological harm', 'psychological distress'], synonyms: ['mental distress', 'emotional damage', 'behavioural disorder'] },
  { id: 'v032', word: 'zoological garden', partOfSpeech: 'noun phrase', definition: 'A formal name for a zoo; a place where animals are kept for display and conservation', example: 'The national zoological garden has one of the finest captive breeding programmes.', topic: 'environment', bandLevel: 'C1', collocations: ['authorised zoological garden', 'national zoological garden'], synonyms: ['zoo', 'wild park', 'safari park', 'wildlife reserve'] },
  { id: 'v033', word: 'bustling metropolis', partOfSpeech: 'noun phrase', definition: 'A large, busy city full of activity and energy', example: 'Living in a bustling metropolis means you are never far from entertainment.', topic: 'hometown', bandLevel: 'C1', collocations: ['huge bustling metropolis', 'vibrant metropolis'], synonyms: ['thriving city', 'vibrant urban centre', 'lively capital'] },
  { id: 'v034', word: 'rustic charm', partOfSpeech: 'noun phrase', definition: 'The simple, natural attractiveness associated with the countryside', example: 'Despite being close to the city, the village retains its rustic charm.', topic: 'hometown', bandLevel: 'C1', collocations: ['full of rustic charm', 'old-world rustic charm'], synonyms: ['rural appeal', 'country charm', 'pastoral beauty'] },
  { id: 'v035', word: 'outskirts', partOfSpeech: 'noun', definition: 'The outer areas of a city or town, away from the centre', example: 'They decided to move to the outskirts of the city for more space.', topic: 'hometown', bandLevel: 'B2', collocations: ['on the outskirts of', 'outer suburbs', 'city outskirts'], synonyms: ['suburbs', 'periphery', 'outer areas'] },
  { id: 'v036', word: 'infrastructure', partOfSpeech: 'noun', definition: 'The basic physical and organisational structures needed for society to function', example: 'The government must invest in infrastructure to reduce traffic congestion.', topic: 'hometown', bandLevel: 'C1', collocations: ['transport infrastructure', 'urban infrastructure', 'invest in infrastructure'], synonyms: ['facilities', 'public services', 'basic systems'] },
  { id: 'v037', word: 'commuter', partOfSpeech: 'noun', definition: 'A person who regularly travels between their home and workplace', example: 'Thousands of commuters face delays on overcrowded trains every morning.', topic: 'hometown', bandLevel: 'B2', collocations: ['daily commuter', 'commuter belt', 'long-distance commuter'], synonyms: ['daily traveller', 'rush-hour passenger'] },
  { id: 'v038', word: 'hectic pace of life', partOfSpeech: 'noun phrase', definition: 'A very busy, fast-moving lifestyle with little time to relax', example: 'Many people move to the countryside to escape the hectic pace of urban life.', topic: 'hometown', bandLevel: 'C1', collocations: ['hectic pace of life', 'fast-paced lifestyle', 'hectic schedule'], synonyms: ['frantic pace', 'busy lifestyle', 'demanding schedule'] },
  { id: 'v039', word: 'paraphrase', partOfSpeech: 'verb', definition: 'To express the meaning of something in different words', example: 'In IELTS reading, you must paraphrase synonyms to find answers quickly.', topic: 'general', bandLevel: 'C1', collocations: ['paraphrase a sentence', 'paraphrase questions', 'paraphrasing skill'], synonyms: ['rephrase', 'restate', 'put in other words'] },
  { id: 'v040', word: 'frequently', partOfSpeech: 'adverb', definition: 'Regularly; many times at short intervals', example: 'He goes somewhere frequently. (upgrade: often to frequently)', topic: 'general', bandLevel: 'B2', collocations: ['visit frequently', 'occur frequently', 'frequently used'], synonyms: ['regularly', 'often', 'repeatedly'], lessCommonUpgrade: 'often to frequently' },
  { id: 'v041', word: 'prosperous', partOfSpeech: 'adjective', definition: 'Successful in material terms; flourishing financially', example: 'She grew up in a prosperous neighbourhood with excellent schools.', topic: 'general', bandLevel: 'C1', collocations: ['prosperous economy', 'prosperous nation', 'prosperous future'], synonyms: ['thriving', 'affluent', 'successful'] },
];

export const intensifierCollocations = {
  positive: [
    { adverb: 'crucially', adjective: 'significant', example: 'This research is crucially significant for public health.' },
    { adverb: 'vitally', adjective: 'important', example: 'It is vitally important to stay hydrated during exercise.' },
    { adverb: 'abundantly', adjective: 'clear', example: 'It was abundantly clear that the plan had failed.' },
    { adverb: 'brutally', adjective: 'honest', example: 'He was brutally honest about her performance in the exam.' },
    { adverb: 'blissfully', adjective: 'happy', example: 'She was blissfully happy on her wedding day.' },
    { adverb: 'supremely', adjective: 'confident', example: 'The CEO was supremely confident in the boardroom.' },
    { adverb: 'perfectly', adjective: 'friendly', example: 'All the staff were perfectly friendly and helpful.' },
  ],
  negative: [
    { adverb: 'bitterly', adjective: 'cold', example: 'It was bitterly cold outside last night.' },
    { adverb: 'bitterly', adjective: 'disappointed', example: 'She was bitterly disappointed with the results.' },
    { adverb: 'notoriously', adjective: 'difficult', example: 'The exam is notoriously difficult to pass first time.' },
    { adverb: 'desperately', adjective: 'unlucky', example: 'He was desperately unlucky to miss the penalty.' },
    { adverb: 'seriously', adjective: 'injured', example: 'The cyclist was seriously injured in the accident.' },
    { adverb: 'terribly', adjective: 'sorry', example: 'I am terribly sorry for the inconvenience this has caused.' },
    { adverb: 'highly', adjective: 'unlikely', example: 'It is highly unlikely that prices will fall this year.' },
    { adverb: 'increasingly', adjective: 'anxious', example: 'Parents are becoming increasingly anxious about screen time.' },
    { adverb: 'deeply', adjective: 'depressed', example: 'After losing his job, he became deeply depressed.' },
  ],
};

export const collocations = [
  {
    baseWord: 'make',
    pairs: [
      { collocation: 'make a living', definition: 'Earn enough money to support yourself', example: 'It is not easy to make a living as a freelance artist.' },
      { collocation: 'make a killing', definition: 'Earn a very large sum of money quickly', example: 'Early investors made a killing when the company went public.' },
      { collocation: 'make a good impression', definition: 'Create a favourable opinion in someone mind', example: 'Always make a good impression at job interviews.' },
      { collocation: 'make a reservation', definition: 'Book a table, room or seat in advance', example: 'I would like to make a reservation for two people tonight.' },
    ],
  },
  {
    baseWord: 'take',
    pairs: [
      { collocation: 'take charge', definition: 'Assume control or responsibility', example: 'She takes charge whenever the manager is away.' },
      { collocation: 'take on staff', definition: 'Hire or employ new workers', example: 'The company will take on staff next month.' },
      { collocation: 'take early retirement', definition: 'Stop working before the standard retirement age', example: 'After 30 years of service, she decided to take early retirement.' },
      { collocation: 'take notes', definition: 'Write down key information while listening or reading', example: 'It is important to take notes during lectures.' },
    ],
  },
  {
    baseWord: 'keep',
    pairs: [
      { collocation: 'keep a record', definition: 'Store information systematically for future reference', example: 'She keeps a record of all expenses in a spreadsheet.' },
      { collocation: 'keep in touch', definition: 'Maintain regular communication with someone', example: 'They moved abroad but we still keep in touch via video calls.' },
      { collocation: 'keep an open mind', definition: 'Be willing to consider different ideas and possibilities', example: 'You should keep an open mind when evaluating new proposals.' },
    ],
  },
  {
    baseWord: 'go',
    pairs: [
      { collocation: 'go freelance', definition: 'Start working independently rather than for one employer', example: 'After five years at the firm, she decided to go freelance.' },
    ],
  },
  {
    baseWord: 'have',
    pairs: [
      { collocation: 'have boundless energy', definition: 'Have seemingly unlimited physical or mental energy', example: 'As a child, he had boundless energy and never seemed tired.' },
      { collocation: 'have good opportunities for advancement', definition: 'Have clear chances to progress in a career', example: 'I chose this job because I have good opportunities for advancement.' },
    ],
  },
];

export const lessCommonVocabulary = [
  { basic: 'talent', advanced: 'facility', example: 'She has an amazing facility for languages.' },
  { basic: 'effort', advanced: 'application', example: 'Success requires patience, luck, and application.' },
  { basic: 'often', advanced: 'frequently', example: 'He frequently visits his parents on weekends.' },
  { basic: 'important', advanced: 'vital / crucial / pivotal', example: 'It is vital that students develop critical thinking skills.' },
  { basic: 'very (adj)', advanced: 'crucially / vitally / desperately', example: 'This is crucially significant for public health.' },
  { basic: 'smart', advanced: 'astute / shrewd / perceptive', example: 'She is an astute businesswoman with great foresight.' },
  { basic: 'help', advanced: 'facilitate / alleviate / remedy', example: 'Better roads would facilitate economic growth.' },
  { basic: 'get better', advanced: 'improve / enhance / flourish', example: 'Her English has improved considerably over six months.' },
  { basic: 'bad', advanced: 'severe / detrimental / adverse', example: 'Pollution has a detrimental effect on public health.' },
  { basic: 'good', advanced: 'beneficial / advantageous / favourable', example: 'Regular exercise is beneficial for mental health.' },
  { basic: 'use', advanced: 'utilise / employ / harness', example: 'We should utilise renewable energy wherever possible.' },
  { basic: 'think', advanced: 'consider / contemplate / deliberate', example: 'Policy makers must contemplate long-term consequences.' },
];

export const personalityAdjectives = [
  { positive: 'sociable', negative: 'unsociable', meaning: 'enjoying / avoiding social interaction' },
  { positive: 'reliable', negative: 'unreliable', meaning: 'can / cannot be depended upon' },
  { positive: 'sensible', negative: 'foolish', meaning: 'shows / lacks good judgement' },
  { positive: 'sensitive', negative: 'insensitive', meaning: 'aware / unaware of others feelings' },
  { positive: 'honest', negative: 'dishonest', meaning: 'truthful / deceptive' },
  { positive: 'imaginative', negative: 'unimaginative', meaning: 'creative / lacking creativity' },
  { positive: 'responsible', negative: 'irresponsible', meaning: 'accountable / careless' },
  { positive: 'patient', negative: 'impatient', meaning: 'calm in waiting / easily frustrated' },
  { positive: 'self-confident', negative: 'insecure', meaning: 'believes in / doubts own abilities' },
  { positive: 'friendly', negative: 'unfriendly', meaning: 'warm / cold towards others' },
  { positive: 'mature', negative: 'immature', meaning: 'behaves / does not behave like an adult' },
  { positive: 'extroverted', negative: 'introverted', meaning: 'energised by / prefers to avoid social situations' },
  { positive: 'considerate', negative: 'inconsiderate', meaning: 'thoughtful / thoughtless about others' },
  { positive: 'easygoing', negative: 'high-maintenance', meaning: 'relaxed and flexible / demanding and difficult' },
  { positive: 'outgoing', negative: 'shy', meaning: 'confident in social settings / nervous and reserved' },
  { positive: 'optimistic', negative: 'pessimistic', meaning: 'expects the best / expects the worst' },
];

export const relationshipsSampleQuestions = [
  'Do you get along well with your siblings?',
  'What do you have in common with your parents?',
  'In what ways do you take after your parents?',
  'What kinds of people do you have difficulty getting along with? Why?',
  'Do you ever tell lies? To whom? What about?',
  'What things do people usually lie about?',
  'Why do you think people lie?',
  'Who in your family has been most successful? Why?',
  'Are friends important for you?',
  'Do you have any friends from your childhood?',
  'How often do you go out with your friends?',
  'What makes someone a special friend?',
  'Did you have a lot of friends as a child?',
  'How do you think friendship today is different from the past?',
  'Do you think friends could be closer to us than family members?',
];

export const relationshipsExpressions = [
  { expression: 'They are happily married for about 10 years.', category: 'marriage' },
  { expression: 'From my perspective, marriage is of great importance.', category: 'marriage' },
  { expression: 'They got married two years ago.', category: 'marriage' },
  { expression: 'They are separated.', category: 'separation' },
  { expression: 'They separated last year.', category: 'separation' },
  { expression: 'Separation and divorce rates are dramatically rising.', category: 'separation' },
  { expression: 'Her parents divorced when she was a child.', category: 'divorce' },
  { expression: 'They tried to split us up.', category: 'conflict' },
];
