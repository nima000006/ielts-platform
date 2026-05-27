import type { Idiom, PhrasalVerb } from '../../types';

export const idioms: Idiom[] = [
  // ─── Money & Business ─────────────────────────────────────────────────────
  { id: 'id1', phrase: 'costs an arm and a leg', meaning: 'Is very expensive', example: 'Private education in this country costs an arm and a leg — most families can\'t afford it.', topic: 'money', difficulty: 'easy' },
  { id: 'id2', phrase: 'peanuts', meaning: 'A very small amount of money', example: 'He\'s paid peanuts for all the work he does — it\'s really unfair.', topic: 'money', difficulty: 'easy' },
  { id: 'id3', phrase: 'make a killing', meaning: 'To make a very large profit', example: 'She made a killing on the stock market — she invested early and sold at the peak.', topic: 'money', difficulty: 'medium' },
  { id: 'id4', phrase: 'money spinner', meaning: 'Something that generates a lot of profit', example: 'Tourism has become a major money spinner for the local economy.', topic: 'money', difficulty: 'medium' },
  { id: 'id5', phrase: 'cut corners', meaning: 'To do something the cheapest or easiest way, usually at the cost of quality', example: 'The builders cut corners to save money, and now the roof is leaking.', topic: 'money', difficulty: 'medium' },
  { id: 'id6', phrase: 'we are in the soup', meaning: 'We are in a very difficult or unpleasant situation', example: 'If we don\'t meet this deadline, we are really in the soup.', topic: 'general', difficulty: 'hard' },

  // ─── Family & Relationships ────────────────────────────────────────────────
  { id: 'id7', phrase: 'run in the family', meaning: 'A quality or trait appears in multiple generations of a family', example: 'Musical talent seems to run in the family — both her grandfather and father were musicians.', topic: 'family', difficulty: 'easy' },
  { id: 'id8', phrase: 'blood is thicker than water', meaning: 'Family relationships are stronger than other relationships', example: 'When the crisis hit, her friends disappeared but her family stayed. Blood is thicker than water.', topic: 'family', difficulty: 'easy' },
  { id: 'id9', phrase: 'the apple of someone\'s eye', meaning: 'The person someone loves most', example: 'Their youngest daughter was the apple of their eye.', topic: 'family', difficulty: 'easy' },
  { id: 'id10', phrase: 'a chip off the old block', meaning: 'A child who is very similar to their parent', example: 'He\'s just like his father — a real chip off the old block.', topic: 'family', difficulty: 'medium' },

  // ─── Education ──────────────────────────────────────────────────────────
  { id: 'id11', phrase: 'hit the books', meaning: 'To study intensively', example: 'Exams start next week so I really need to hit the books.', topic: 'education', difficulty: 'easy' },
  { id: 'id12', phrase: 'pass with flying colours', meaning: 'To pass an exam with very high marks', example: 'She passed her IELTS exam with flying colours — Band 8.5!', topic: 'education', difficulty: 'easy' },
  { id: 'id13', phrase: 'learn the ropes', meaning: 'To learn the basics of a new job or activity', example: 'It took a few weeks to learn the ropes at my new workplace.', topic: 'education', difficulty: 'easy' },
  { id: 'id14', phrase: 'back to the drawing board', meaning: 'To start planning something again because the previous plan failed', example: 'The experiment failed completely — it\'s back to the drawing board.', topic: 'education', difficulty: 'medium' },

  // ─── Environment ────────────────────────────────────────────────────────
  { id: 'id15', phrase: 'on the brink of extinction', meaning: 'Very close to dying out completely', example: 'Without immediate action, many species will be on the brink of extinction within decades.', topic: 'environment', difficulty: 'medium' },
  { id: 'id16', phrase: 'a double-edged sword', meaning: 'Something that has both advantages and disadvantages', example: 'Technology is a double-edged sword — it connects us but also isolates us.', topic: 'general', difficulty: 'medium' },
  { id: 'id17', phrase: 'in the wild', meaning: 'In a natural habitat, not in captivity', example: 'Tigers are far more majestic in the wild than behind bars in a zoo.', topic: 'environment', difficulty: 'easy' },

  // ─── General / Speaking ─────────────────────────────────────────────────
  { id: 'id18', phrase: 'off the top of my head', meaning: 'From memory, without checking; a quick estimate', example: 'Off the top of my head, I\'d say the population of this city is around two million.', topic: 'speaking', difficulty: 'easy' },
  { id: 'id19', phrase: 'on the tip of my tongue', meaning: 'You know a word but can\'t quite recall it at that moment', example: 'The word is on the tip of my tongue — oh yes! "exacerbate"!', topic: 'speaking', difficulty: 'easy' },
  { id: 'id20', phrase: 'to put it another way', meaning: 'To express the same idea differently; to rephrase', example: 'To put it another way, globalisation has both united and divided the world.', topic: 'speaking', difficulty: 'medium' },
  { id: 'id21', phrase: 'it goes without saying', meaning: 'It is so obvious that it does not need to be stated', example: 'It goes without saying that education is vital for a country\'s development.', topic: 'general', difficulty: 'medium' },
  { id: 'id22', phrase: 'at the end of the day', meaning: 'Ultimately; when everything is considered', example: 'At the end of the day, it\'s the government\'s responsibility to protect its citizens.', topic: 'general', difficulty: 'easy' },
  { id: 'id23', phrase: 'as far as I\'m concerned', meaning: 'In my opinion; from my point of view', example: 'As far as I\'m concerned, everyone deserves access to free healthcare.', topic: 'speaking', difficulty: 'easy' },
];

export const phrasalVerbs: PhrasalVerb[] = [
  // ─── Cope & Deal ──────────────────────────────────────────────────────────
  { id: 'pv1', verb: 'deal with', meaning: 'To take action to handle a situation or problem', example: 'It can be difficult to deal with the pressures of modern life.' },
  { id: 'pv2', verb: 'cope with', meaning: 'To manage a difficult situation successfully', example: 'Many elderly people struggle to cope with loneliness.' },
  { id: 'pv3', verb: 'grapple with', meaning: 'To struggle to deal with or understand a problem', example: 'Governments are still grappling with the consequences of climate change.' },
  { id: 'pv4', verb: 'catch up with', meaning: 'To reach the same level as someone else; to meet someone after a period of time', example: 'I need to catch up with the work I missed during my illness.' },

  // ─── Emotions & Communication ────────────────────────────────────────────
  { id: 'pv5', verb: 'bottle up', meaning: 'To keep emotions or problems to yourself without expressing them', example: 'He always bottles up his feelings, which causes problems later.' },
  { id: 'pv6', verb: 'wrap up', meaning: 'To finish or conclude something', example: 'Let\'s wrap up this discussion and move on to the next topic.' },
  { id: 'pv7', verb: 'come up with', meaning: 'To produce or think of an idea or plan', example: 'She came up with a brilliant solution to the funding problem.' },

  // ─── Development ─────────────────────────────────────────────────────────
  { id: 'pv8', verb: 'beef up', meaning: 'To increase or strengthen something', example: 'The government needs to beef up security at airports.' },
  { id: 'pv9', verb: 'build up', meaning: 'To develop or increase gradually', example: 'It takes years to build up a good reputation.' },
  { id: 'pv10', verb: 'set up', meaning: 'To establish or create something', example: 'She set up a charity to help homeless people.' },
  { id: 'pv11', verb: 'carry out', meaning: 'To do or perform a task, especially an official one', example: 'Scientists carried out extensive research before publishing their findings.' },
  { id: 'pv12', verb: 'bring about', meaning: 'To cause something to happen', example: 'Technology has brought about dramatic changes in the way we communicate.' },
];
