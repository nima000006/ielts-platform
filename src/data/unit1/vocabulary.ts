import type { VocabularyItem } from '../../types';

export const vocabularyItems: VocabularyItem[] = [
  // ─── Family & Relationships ───────────────────────────────────────────────
  { id: 'voc1', word: 'nuclear family', partOfSpeech: 'noun', definition: 'Parents and children only, no extended relatives', example: 'The average nuclear family in the US has two children.', topic: 'family', collocations: ['traditional nuclear family', 'nuclear family model'] },
  { id: 'voc2', word: 'extended family', partOfSpeech: 'noun', definition: 'A family group including grandparents, aunts, uncles and cousins', example: 'In many Asian cultures, extended families live together under one roof.', topic: 'family' },
  { id: 'voc3', word: 'dysfunctional family', partOfSpeech: 'noun', definition: 'A family with persistent conflict, misbehaviour or abuse', example: 'Growing up in a dysfunctional family can have long-term psychological effects.', topic: 'family' },
  { id: 'voc4', word: 'close-knit', partOfSpeech: 'adjective', definition: 'Having strong connections and supporting each other closely', example: 'We are a very close-knit family — we speak every day.', collocations: ['close-knit community', 'close-knit team'], topic: 'family', bandLevel: 7 },
  { id: 'voc5', word: 'sibling rivalry', partOfSpeech: 'noun', definition: 'Competition between brothers and sisters', example: 'Sibling rivalry is a common feature in many families.', topic: 'family', bandLevel: 7 },
  { id: 'voc6', word: 'hereditary', partOfSpeech: 'adjective', definition: 'Passed down genetically from parent to child', example: 'Heart disease can be hereditary, so diet matters from an early age.', topic: 'family', bandLevel: 7 },
  { id: 'voc7', word: 'family ties', partOfSpeech: 'noun', definition: 'Emotional bonds connecting family members', example: 'Family ties remain strong even when relatives live far apart.', collocations: ['strong family ties', 'maintain family ties', 'family ties and obligations'], topic: 'family' },
  { id: 'voc8', word: 'family gathering', partOfSpeech: 'noun', definition: 'An informal event where relatives come together', example: 'We have a family gathering every summer at my grandmother\'s house.', topic: 'family' },
  { id: 'voc9', word: 'to desert', partOfSpeech: 'verb', definition: 'To leave someone without help when they need you', example: 'His father deserted the family when he was only five years old.', topic: 'family', bandLevel: 7 },
  { id: 'voc10', word: 'childhood', partOfSpeech: 'noun', definition: 'The period when someone is a child', example: 'Many children in the world do not have a happy childhood.', collocations: ['happy childhood', 'difficult childhood', 'childhood memories'], topic: 'family' },
  { id: 'voc11', word: 'to care for', partOfSpeech: 'verb', definition: 'To look after someone\'s physical needs, especially if ill or elderly', example: 'In many countries, daughters are expected to care for their elderly parents.', collocations: ['care for the elderly', 'care for children', 'provide care for'], topic: 'family' },
  { id: 'voc12', word: 'widower', partOfSpeech: 'noun', definition: 'A man whose wife has died', example: 'Since his wife died, he has been a widower for ten years.', topic: 'family' },
  { id: 'voc13', word: 'family background', partOfSpeech: 'noun', definition: 'Information about a person\'s family history and upbringing', example: 'Children from disadvantaged family backgrounds may struggle at school.', topic: 'family', bandLevel: 6 },
  { id: 'voc14', word: 'separation/divorce rates', partOfSpeech: 'noun', definition: 'The proportion of marriages that end in separation or divorce', example: 'Separation/divorce rates are dramatically rising across the developed world.', topic: 'family' },

  // ─── Education ───────────────────────────────────────────────────────────
  { id: 'edu1', word: 'prestigious', partOfSpeech: 'adjective', definition: 'Highly respected and admired as very important', example: 'She won a scholarship to a prestigious university.', collocations: ['prestigious university', 'prestigious award', 'prestigious career'], topic: 'education', bandLevel: 7 },
  { id: 'edu2', word: 'all-round education', partOfSpeech: 'phrase', definition: 'Education developing many skills and subjects, not just one area', example: 'The school prides itself on providing an all-round education.', topic: 'education', bandLevel: 7 },
  { id: 'edu3', word: 'cutting-edge', partOfSpeech: 'adjective', definition: 'The most modern, advanced method or technology', example: 'The laboratory is equipped with cutting-edge technology.', topic: 'education', bandLevel: 7 },
  { id: 'edu4', word: 'invaluable', partOfSpeech: 'adjective', definition: 'So useful that it is impossible to put a value on it', example: 'The experience I gained at university was invaluable.', topic: 'education', bandLevel: 7 },
  { id: 'edu5', word: 'critical thinking', partOfSpeech: 'noun', definition: 'The ability to analyse information objectively and make reasoned judgements', example: 'Universities should develop students\' critical thinking, not just their knowledge.', collocations: ['develop critical thinking', 'critical thinking skills'], topic: 'education', bandLevel: 7 },
  { id: 'edu6', word: 'curriculum', partOfSpeech: 'noun', definition: 'The set of subjects taught at a school or university', example: 'The curriculum should include practical life skills as well as academic subjects.', collocations: ['national curriculum', 'school curriculum', 'update the curriculum'], topic: 'education' },

  // ─── Environment / Zoos ──────────────────────────────────────────────────
  { id: 'env1', word: 'conservation', partOfSpeech: 'noun', definition: 'Protection of animals, plants, and the natural environment', example: 'Wildlife conservation efforts have saved many species from extinction.', collocations: ['wildlife conservation', 'conservation efforts', 'conservation programme'], topic: 'environment' },
  { id: 'env2', word: 'extinction', partOfSpeech: 'noun', definition: 'The complete disappearance of a species', example: 'The dodo was hunted to extinction within decades.', collocations: ['face extinction', 'on the brink of extinction', 'mass extinction', 'prevent extinction'], topic: 'environment' },
  { id: 'env3', word: 'captive breeding', partOfSpeech: 'phrase', definition: 'Breeding of animals in captivity to increase their numbers', example: 'Captive breeding programmes have helped save the Arabian Oryx.', topic: 'environment', bandLevel: 7 },
  { id: 'env4', word: 'sentient', partOfSpeech: 'adjective', definition: 'Able to feel and experience emotions and sensations', example: 'Animals are sentient creatures and should not be kept in small cages.', topic: 'environment', bandLevel: 8 },
  { id: 'env5', word: 'zoochosis', partOfSpeech: 'noun', definition: 'Repetitive abnormal behaviours in zoo animals caused by confinement stress', example: 'The polar bear\'s constant pacing is a classic sign of zoochosis.', topic: 'environment', bandLevel: 9 },
  { id: 'env6', word: 'biodiversity', partOfSpeech: 'noun', definition: 'The variety of plant and animal life in a given area', example: 'Deforestation threatens biodiversity in tropical rainforests.', collocations: ['biodiversity loss', 'protect biodiversity', 'rich biodiversity'], topic: 'environment', bandLevel: 7 },
  { id: 'env7', word: 'habitat destruction', partOfSpeech: 'noun', definition: 'The process by which a natural habitat is damaged or destroyed', example: 'Habitat destruction is the primary cause of species extinction.', topic: 'environment', bandLevel: 7 },

  // ─── Less Common Vocabulary (Synonyms/Upgrades) ───────────────────────────
  { id: 'lc1', word: 'facility', partOfSpeech: 'noun', definition: 'A natural ability or skill (less common meaning)', example: 'She has an extraordinary facility for learning languages.', synonyms: ['talent', 'ability', 'gift', 'aptitude'], topic: 'general', bandLevel: 8 },
  { id: 'lc2', word: 'application', partOfSpeech: 'noun', definition: 'Sustained effort and hard work (less common meaning)', example: 'It was through sheer application that he achieved such high grades.', synonyms: ['effort', 'diligence', 'dedication', 'perseverance'], topic: 'general', bandLevel: 8 },
  { id: 'lc3', word: 'jot down', partOfSpeech: 'verb', definition: 'To write something quickly; to note', example: 'She jotted down the key points as the lecturer spoke.', synonyms: ['note', 'record', 'write down', 'document frequently'], topic: 'general', bandLevel: 7 },
  { id: 'lc4', word: 'crucially significant', partOfSpeech: 'phrase', definition: 'Extremely important', example: 'Education is crucially significant for a country\'s development.', topic: 'general', bandLevel: 8 },
  { id: 'lc5', word: 'grounded', partOfSpeech: 'adjective', definition: 'Having a stable, sensible personality not affected by success or problems', example: 'Family support keeps people grounded throughout life\'s challenges.', topic: 'family', bandLevel: 7 },
  { id: 'lc6', word: 'indispensable', partOfSpeech: 'adjective', definition: 'Absolutely essential; impossible to do without', example: 'Education is indispensable for personal and social development.', synonyms: ['essential', 'vital', 'crucial', 'fundamental'], topic: 'general', bandLevel: 8 },
  { id: 'lc7', word: 'detrimental', partOfSpeech: 'adjective', definition: 'Causing harm or damage', example: 'Excessive screen time can be detrimental to children\'s development.', synonyms: ['harmful', 'damaging', 'destructive', 'adverse'], topic: 'general', bandLevel: 7 },
  { id: 'lc8', word: 'alleviate', partOfSpeech: 'verb', definition: 'To make suffering or a problem less severe', example: 'Governments must take steps to alleviate poverty.', synonyms: ['reduce', 'ease', 'relieve', 'lessen'], topic: 'general', bandLevel: 7 },
  { id: 'lc9', word: 'exacerbate', partOfSpeech: 'verb', definition: 'To make a bad situation worse', example: 'Social media can exacerbate feelings of loneliness and isolation.', synonyms: ['worsen', 'aggravate', 'intensify', 'compound'], topic: 'general', bandLevel: 8 },
  { id: 'lc10', word: 'proliferate', partOfSpeech: 'verb', definition: 'To increase rapidly in number', example: 'Fast food chains have proliferated in cities around the world.', synonyms: ['multiply', 'spread', 'expand', 'increase rapidly'], topic: 'general', bandLevel: 8 },
  { id: 'lc11', word: 'phenomenon', partOfSpeech: 'noun', definition: 'A fact or event that can be observed; often remarkable', example: 'Social media is a global phenomenon that has transformed communication.', collocations: ['global phenomenon', 'growing phenomenon', 'remarkable phenomenon'], topic: 'general', bandLevel: 7 },
  { id: 'lc12', word: 'mitigate', partOfSpeech: 'verb', definition: 'To lessen the severity, seriousness or painfulness of something', example: 'Planting trees can help mitigate the effects of climate change.', synonyms: ['reduce', 'lessen', 'minimise', 'alleviate'], topic: 'environment', bandLevel: 8 },
];

export const collocations = [
  { base: 'make', words: ['a decision', 'a mistake', 'progress', 'a difference', 'a profit', 'friends', 'an effort', 'an impression', 'a contribution'] },
  { base: 'do', words: ['research', 'homework', 'damage', 'business', 'good', 'harm', 'exercise', 'the dishes', 'a course'] },
  { base: 'take', words: ['action', 'responsibility', 'advantage of', 'part in', 'a risk', 'into account', 'measures', 'steps'] },
  { base: 'have', words: ['an impact on', 'a negative effect on', 'an influence on', 'access to', 'a responsibility to', 'no choice but to'] },
  { base: 'give', words: ['rise to', 'priority to', 'an example', 'consideration to', 'support to'] },
];

export const lessCommonVocabulary = [
  { basic: 'good', advanced: ['beneficial', 'advantageous', 'invaluable', 'indispensable', 'constructive'] },
  { basic: 'bad', advanced: ['detrimental', 'harmful', 'adverse', 'damaging', 'counterproductive'] },
  { basic: 'big', advanced: ['substantial', 'significant', 'considerable', 'enormous', 'immense', 'staggering'] },
  { basic: 'important', advanced: ['crucial', 'vital', 'indispensable', 'paramount', 'pivotal', 'fundamental'] },
  { basic: 'increase', advanced: ['surge', 'soar', 'escalate', 'proliferate', 'skyrocket', 'rise sharply'] },
  { basic: 'decrease', advanced: ['decline', 'plummet', 'dwindle', 'diminish', 'drop sharply', 'plunge'] },
  { basic: 'say', advanced: ['argue', 'contend', 'assert', 'claim', 'maintain', 'suggest', 'propose'] },
  { basic: 'think', advanced: ['believe', 'maintain', 'consider', 'be of the opinion that', 'be convinced that'] },
  { basic: 'show', advanced: ['demonstrate', 'illustrate', 'indicate', 'reveal', 'highlight', 'underscore'] },
  { basic: 'use', advanced: ['utilise', 'employ', 'implement', 'exploit', 'harness', 'deploy'] },
];
