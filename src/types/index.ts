// ─── Core Data Types ───────────────────────────────────────────────────────

export type SectionType =
  | 'speaking'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'grammar'
  | 'vocabulary'
  | 'idioms';

export interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  topic: string;
  sections: SectionType[];
  isUnlocked: boolean;
}

export interface Lesson {
  id: string;
  unitId: string;
  section: SectionType;
  title: string;
  description: string;
  estimatedMinutes: number;
  isCompleted?: boolean;
}

// ─── Vocabulary & Idioms ───────────────────────────────────────────────────

export interface VocabularyItem {
  id: string;
  word: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  pronunciation?: string;
  collocations?: string[];
  synonyms?: string[];
  antonym?: string;
  topic?: string;
  bandLevel?: 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  lessCommonUpgrade?: string;
}

export interface Idiom {
  id: string;
  phrase: string;
  meaning: string;
  example: string;
  topic?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface PhrasalVerb {
  id: string;
  phrase: string;
  meaning: string;
  example: string;
  topic?: string;
}

// ─── Quiz ─────────────────────────────────────────────────────────────────

export type QuizQuestionType = 'multiple-choice' | 'fill-blank' | 'true-false' | 'matching';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  question: string;
  options?: QuizOption[];
  correctAnswer: string;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

// ─── Speaking ─────────────────────────────────────────────────────────────

export type SpeakingCriterion = 'fluency' | 'lexical' | 'grammatical' | 'pronunciation';

export interface SpeakingCriteriaDetail {
  criterion: SpeakingCriterion;
  label: string;
  definition: string;
  whatExaminerChecks: string[];
  commonMistakes: string[];
  improvementStrategies: string[];
  bandDescriptors: BandDescriptor[];
  keyVocabulary: string[];
  idioms: string[];
}

export interface BandDescriptor {
  band: number;
  description: string;
}

export interface SpeakingTopic {
  id: string;
  title: string;
  part: 1 | 2 | 3;
  questions: string[];
  sampleAnswer?: SampleAnswer;
  vocabulary: VocabularyItem[];
  idioms: Idiom[];
  tips: string[];
  followUpQuestions?: string[];
  answerDevelopmentMethods?: string[];
}

export interface SampleAnswer {
  band6?: string;
  band7: string;
  band8: string;
  examinerNote?: string;
}

// ─── Reading ─────────────────────────────────────────────────────────────

export type ReadingQuestionType =
  | 'matching-headings'
  | 'multiple-choice'
  | 'short-answer'
  | 'true-false-notgiven'
  | 'yes-no-notgiven'
  | 'sentence-completion'
  | 'summary-completion'
  | 'table-completion'
  | 'diagram-labelling'
  | 'matching-information'
  | 'matching-nouns'
  | 'matching-sentence-endings';

export interface ReadingPassage {
  id: string;
  title: string;
  source?: string;
  text: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ReadingQuestion {
  id: string;
  type: ReadingQuestionType;
  questionText: string;
  options?: string[];
  answer: string;
  explanation: string;
  keyWords: string[];
  paragraphRef?: string;
}

export interface ReadingExercise {
  id: string;
  passageId: string;
  questionType: ReadingQuestionType;
  title: string;
  instructions: string;
  questions: ReadingQuestion[];
  tips: string[];
  strategy: string[];
  skills: string[];
}

export interface KeywordType {
  type: 'type1' | 'type2';
  description: string;
  categories: { name: string; examples: string[] }[];
}

// ─── Listening ───────────────────────────────────────────────────────────

export type ListeningSection = 1 | 2 | 3 | 4;

export interface ListeningLesson {
  id: string;
  title: string;
  section: ListeningSection;
  questionType: string;
  context: string;
  transcript: string;
  questions: ListeningQuestion[];
  strategies: string[];
  distractorExamples: DistractorExample[];
  noteTakingTips: string[];
  predictionTips: string[];
}

export interface ListeningQuestion {
  id: string;
  number: number;
  questionText: string;
  answer: string;
  explanation: string;
  distractors?: string[];
}

export interface DistractorExample {
  what_was_said: string;
  distractor: string;
  correct_answer: string;
  explanation: string;
}

// ─── Writing ─────────────────────────────────────────────────────────────

export type WritingTask = 'task1' | 'task2';

export interface WritingLesson {
  id: string;
  task: WritingTask;
  questionType: string;
  title: string;
  description: string;
  structure: WritingStructureStep[];
  templates: WritingTemplate[];
  linkingWords: LinkingWordCategory[];
  sampleQuestion: string;
  sampleEssay: SampleEssay;
  bandDescriptors: WritingBandDescriptor[];
  commonMistakes: string[];
  tips: string[];
}

export interface WritingStructureStep {
  step: number;
  name: string;
  description: string;
  example: string;
  linkingPhrases?: string[];
}

export interface WritingTemplate {
  name: string;
  template: string;
  notes: string;
}

export interface LinkingWordCategory {
  category: string;
  words: string[];
}

export interface SampleEssay {
  question: string;
  band6?: string;
  band7: string;
  band8?: string;
  examinerComment?: string;
}

export interface WritingBandDescriptor {
  criterion: string;
  band9: string;
  band8: string;
  band7: string;
  band6?: string;
}

// ─── Grammar ─────────────────────────────────────────────────────────────

export interface GrammarLesson {
  id: string;
  title: string;
  category: string;
  explanation: string;
  rules: GrammarRule[];
  examples: GrammarExample[];
  commonMistakes: GrammarMistake[];
  exercises: GrammarExercise[];
  tips: string[];
}

export interface GrammarRule {
  rule: string;
  explanation: string;
  examples: string[];
}

export interface GrammarExample {
  sentence: string;
  note?: string;
  isCorrect: boolean;
}

export interface GrammarMistake {
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface GrammarExercise {
  id: string;
  type: 'fill-blank' | 'correct-error' | 'rewrite' | 'multiple-choice';
  instruction: string;
  question: string;
  answer: string;
  explanation: string;
}

// ─── Progress ────────────────────────────────────────────────────────────

export interface UserProgress {
  completedLessons: string[];
  quizScores: Record<string, number>;
  vocabularyMastered: string[];
  idiomsMastered: string[];
  lastVisited: Record<string, string>;
  streakDays: number;
  totalPoints: number;
}

// ─── Prefix/Suffix ───────────────────────────────────────────────────────

export interface WordFormation {
  affix: string;
  type: 'prefix' | 'suffix';
  meaning: string;
  examples: { word: string; formed: string }[];
}
