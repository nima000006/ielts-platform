import type { Unit } from '../types';

export const units: Unit[] = [
  {
    id: 'unit1',
    number: 1,
    title: 'Unit 1',
    description: 'Family, Relationships & Society',
    topic: 'Family, Relationships, Education, Environment',
    sections: ['speaking', 'reading', 'listening', 'writing', 'grammar', 'vocabulary', 'idioms'],
    isUnlocked: true,
  },
  // Future units — add JSON files in src/data/unitN/ and unlock here
  {
    id: 'unit2',
    number: 2,
    title: 'Unit 2',
    description: 'Work & Technology',
    topic: 'Careers, Technology, Communication',
    sections: ['speaking', 'reading', 'listening', 'writing', 'grammar', 'vocabulary', 'idioms'],
    isUnlocked: false,
  },
  {
    id: 'unit3',
    number: 3,
    title: 'Unit 3',
    description: 'Health & Lifestyle',
    topic: 'Health, Diet, Sport, Medicine',
    sections: ['speaking', 'reading', 'listening', 'writing', 'grammar', 'vocabulary', 'idioms'],
    isUnlocked: false,
  },
];
