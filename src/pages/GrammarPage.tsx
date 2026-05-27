import { useState } from 'react';
import { grammarLessons } from '../data/unit1/grammar';
import TipBox from '../components/ui/TipBox';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const quizQuestions: QuizQuestion[] = [
  { id: 'gq1', type: 'multiple-choice', question: 'Choose the correct verb: "The media ___ responsible for this."', options: [{ id: 'A', text: 'are' }, { id: 'B', text: 'is' }, { id: 'C', text: 'were' }, { id: 'D', text: 'have been' }], correctAnswer: 'B', explanation: 'In formal/academic English, "the media" takes a singular verb: "the media IS responsible."' },
  { id: 'gq2', type: 'multiple-choice', question: 'Choose the CORRECT conditional sentence.', options: [{ id: 'A', text: 'If she would study harder, she would pass.' }, { id: 'B', text: 'If she studied harder, she would pass.' }, { id: 'C', text: 'If she studies harder, she would pass.' }, { id: 'D', text: 'If she study harder, she will pass.' }], correctAnswer: 'B', explanation: 'Second conditional: If + past simple → would + infinitive. NEVER "would" in the if-clause.' },
  { id: 'gq3', type: 'multiple-choice', question: '"A number of students ___ failed the test."', options: [{ id: 'A', text: 'has' }, { id: 'B', text: 'have' }, { id: 'C', text: 'is' }, { id: 'D', text: 'was' }], correctAnswer: 'B', explanation: '"A number of" means several/many → plural verb. Compare: "The number of students HAS increased."' },
  { id: 'gq4', type: 'multiple-choice', question: 'Which is the most sophisticated future form for academic writing?', options: [{ id: 'A', text: 'The population will grow.' }, { id: 'B', text: 'The population is going to grow.' }, { id: 'C', text: 'The population is predicted to grow significantly.' }, { id: 'D', text: 'The population grows.' }], correctAnswer: 'C', explanation: '"Is predicted to" is the most academic and sophisticated future form — preferred in IELTS Writing Task 2.' },
  { id: 'gq5', type: 'multiple-choice', question: 'What is the past participle of "rise"?', options: [{ id: 'A', text: 'rised' }, { id: 'B', text: 'rose' }, { id: 'C', text: 'risen' }, { id: 'D', text: 'raise' }], correctAnswer: 'C', explanation: 'rise → rose → risen. "Sea levels have RISEN by 20cm." (Note: "raise" is a different verb meaning to lift something.)' },
];

export default function GrammarPage() {
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState<'lesson' | 'exercises' | 'quiz'>('lesson');
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});

  const lesson = grammarLessons[activeLesson];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📐</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Grammar</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Essential grammar for IELTS band 7+</p>
        </div>
      </div>

      {/* Lesson Selector */}
      <div className="flex gap-2 flex-wrap mb-4">
        {grammarLessons.map((l, i) => (
          <button key={l.id} onClick={() => { setActiveLesson(i); setActiveTab('lesson'); setShowAnswers({}); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeLesson === i ? 'bg-orange-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {l.title}
          </button>
        ))}
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-1 mb-5">
        {(['lesson', 'exercises', 'quiz'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-medium capitalize transition-colors ${activeTab === t ? 'bg-orange-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {t === 'lesson' ? '📖 Lesson' : t === 'exercises' ? '✏️ Exercises' : '🧠 Quiz'}
          </button>
        ))}
      </div>

      {/* Lesson Content */}
      {activeTab === 'lesson' && (
        <div className="space-y-5 animate-fade-in">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-2 py-0.5 rounded-full">{lesson.category}</span>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mt-2 mb-2">{lesson.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{lesson.explanation}</p>
          </div>

          {/* Rules */}
          {lesson.rules.map(rule => (
            <div key={rule.rule} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">📌 {rule.rule}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{rule.explanation}</p>
              <div className="space-y-1">
                {rule.examples.map((ex, i) => (
                  <div key={i} className={`text-xs px-3 py-1.5 rounded-lg font-mono ${ex.includes('✓') ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300' : ex.includes('✗') || ex.includes('WRONG') ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300' : 'bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300'}`}>
                    {ex}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Common Mistakes */}
          <TipBox type="mistake" title="Common Mistakes">
            <div className="space-y-3">
              {lesson.commonMistakes.map((m, i) => (
                <div key={i}>
                  <div className="text-red-600 dark:text-red-400 font-mono text-xs mb-0.5">❌ {m.incorrect}</div>
                  <div className="text-green-600 dark:text-green-400 font-mono text-xs mb-0.5">✅ {m.correct}</div>
                  <div className="text-gray-500 dark:text-gray-400 text-xs">{m.explanation}</div>
                </div>
              ))}
            </div>
          </TipBox>

          {/* Examples */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">More Examples</h3>
            <div className="space-y-2">
              {lesson.examples.map((ex, i) => (
                <div key={i} className={`flex items-start gap-2 p-2 rounded-lg text-xs ${ex.isCorrect ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                  <span className="flex-shrink-0">{ex.isCorrect ? '✅' : '❌'}</span>
                  <div>
                    <span className={`font-mono ${ex.isCorrect ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>{ex.sentence}</span>
                    {ex.note && <div className="text-gray-500 dark:text-gray-400 mt-0.5">{ex.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <TipBox type="tip" title="IELTS Tips">
            <ul className="space-y-1">{lesson.tips.map((t, i) => <li key={i}>💡 {t}</li>)}</ul>
          </TipBox>
        </div>
      )}

      {/* Exercises */}
      {activeTab === 'exercises' && (
        <div className="space-y-4 animate-fade-in">
          <TipBox type="strategy" title="How to Practice">
            Try each exercise before checking the answer. Identify your pattern of errors and focus your study there.
          </TipBox>
          {lesson.exercises.map(ex => (
            <div key={ex.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="text-xs font-semibold text-orange-500 uppercase tracking-wider mb-1">{ex.type.replace('-', ' ')}</div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{ex.instruction}</p>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2 mb-3 font-mono">{ex.question}</p>
              <button onClick={() => setShowAnswers(p => ({ ...p, [ex.id]: !p[ex.id] }))}
                className="text-xs text-blue-500 hover:underline">
                {showAnswers[ex.id] ? 'Hide answer' : 'Show answer'}
              </button>
              {showAnswers[ex.id] && (
                <div className="mt-2 animate-fade-in">
                  <div className="text-sm font-bold text-green-700 dark:text-green-400 font-mono">✅ {ex.answer}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{ex.explanation}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Quiz */}
      {activeTab === 'quiz' && (
        <div className="animate-fade-in">
          <QuizComponent quizId="grammar-quiz-1" title="Grammar Quiz" questions={quizQuestions} />
        </div>
      )}
    </div>
  );
}
