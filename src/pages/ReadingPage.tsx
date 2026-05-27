import { useState } from 'react';
import { skimmingTechnique, scanningTechnique, keywordTypes, wordFormation, questionTypes, readingPassages, readingExercises, bandScoreTable } from '../data/unit1/reading';
import TipBox from '../components/ui/TipBox';
import BandScoreTable from '../components/ui/BandScoreTable';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const tabs = ['Techniques', 'Key Words', 'Question Types', 'Passages', 'Word Formation', 'Band Score', 'Quiz'];

const quizQuestions: QuizQuestion[] = [
  { id: 'rq1', type: 'multiple-choice', question: 'What is SKIMMING used for?', options: [{ id: 'A', text: 'Finding a specific date in a text' }, { id: 'B', text: 'Understanding the general idea of a text quickly' }, { id: 'C', text: 'Reading every word carefully' }, { id: 'D', text: 'Finding synonyms' }], correctAnswer: 'B', explanation: 'Skimming = getting the general idea of a text quickly without reading everything.' },
  { id: 'rq2', type: 'multiple-choice', question: 'In T/F/NG questions, NOT GIVEN means:', options: [{ id: 'A', text: 'The statement is wrong' }, { id: 'B', text: 'You are not sure about the answer' }, { id: 'C', text: 'The text does not mention this information' }, { id: 'D', text: 'The answer is false' }], correctAnswer: 'C', explanation: 'NOT GIVEN means the information is ABSENT from the text — it\'s not mentioned, neither supported nor contradicted.' },
  { id: 'rq3', type: 'multiple-choice', question: 'The prefix "mis-" means:', options: [{ id: 'A', text: 'against' }, { id: 'B', text: 'wrongly or badly' }, { id: 'C', text: 'again' }, { id: 'D', text: 'not enough' }], correctAnswer: 'B', explanation: '"Mis-" means wrongly or badly: misunderstand, mislead, mismanage.' },
  { id: 'rq4', type: 'multiple-choice', question: 'In sentence completion, what MUST you do with your answers?', options: [{ id: 'A', text: 'Always write 3 words' }, { id: 'B', text: 'Paraphrase using your own words' }, { id: 'C', text: 'Use exact words from the text and check the word limit' }, { id: 'D', text: 'Write the full sentence' }], correctAnswer: 'C', explanation: 'Sentence completion requires EXACT words from the text within the word limit stated in the instructions.' },
  { id: 'rq5', type: 'multiple-choice', question: 'Which is a Type 1 keyword (easy to find)?', options: [{ id: 'A', text: 'A verb like "increase"' }, { id: 'B', text: 'An adjective like "significant"' }, { id: 'C', text: 'A proper noun like "Einstein"' }, { id: 'D', text: 'A noun phrase like "rate of growth"' }], correctAnswer: 'C', explanation: 'Type 1 keywords are easy to spot: proper nouns, numbers, dates, italic words. "Einstein" stands out visually.' },
];

export default function ReadingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeQType, setActiveQType] = useState(0);
  const [activeExercise, setActiveExercise] = useState(0);
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});

  const exercise = readingExercises[activeExercise];
  const passage = readingPassages.find(p => p.id === exercise?.passageId);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📖</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reading</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Academic Reading — 60 minutes, 40 questions, 3 passages</p>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${activeTab === i ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Techniques */}
      {activeTab === 0 && (
        <div className="space-y-6">
          {[skimmingTechnique, scanningTechnique].map(tech => (
            <div key={tech.title} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{tech.title}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{tech.whatIs}</p>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">📌 Purpose: {tech.purpose}</p>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">How to {tech.title}:</h3>
              <ol className="space-y-2 mb-4">
                {tech.howTo.map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-bold text-blue-500 flex-shrink-0">{i + 1}.</span><span>{step}</span>
                  </li>
                ))}
              </ol>
              <TipBox type="tip" title="Tips">
                <ul className="space-y-1">{tech.tips.map((t, i) => <li key={i}>• {t}</li>)}</ul>
              </TipBox>
            </div>
          ))}
        </div>
      )}

      {/* Keywords */}
      {activeTab === 1 && (
        <div className="space-y-5">
          {keywordTypes.map(kw => (
            <div key={kw.type} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${kw.type === 'type1' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}`}>
                  {kw.type === 'type1' ? 'Type 1 — Easy to Find' : 'Type 2 — Harder (Synonyms)'}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{kw.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {kw.categories.map(cat => (
                  <div key={cat.name} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                    <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">{cat.name}</div>
                    <div className="flex flex-wrap gap-1">
                      {cat.examples.map(ex => (
                        <span key={ex} className="text-xs bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-full">{ex}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Question Types */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {questionTypes.map((qt, i) => (
              <button key={qt.name} onClick={() => setActiveQType(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeQType === i ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {qt.icon} {qt.name}
              </button>
            ))}
          </div>
          {questionTypes[activeQType] && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{questionTypes[activeQType].icon} {questionTypes[activeQType].name}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{questionTypes[activeQType].description}</p>
              <TipBox type="strategy" title="Strategy">
                {questionTypes[activeQType].strategy}
              </TipBox>
              <TipBox type="tip" title="Key Tips">
                <ul className="space-y-1">{questionTypes[activeQType].keyTips.map((t, i) => <li key={i}>• {t}</li>)}</ul>
              </TipBox>
            </div>
          )}
        </div>
      )}

      {/* Passages & Exercises */}
      {activeTab === 3 && (
        <div className="space-y-5">
          <div className="flex gap-2 flex-wrap">
            {readingExercises.map((ex, i) => (
              <button key={ex.id} onClick={() => { setActiveExercise(i); setShowAnswer({}); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeExercise === i ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {ex.title.split('—')[0].trim()}
              </button>
            ))}
          </div>
          {passage && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">{passage.topic}</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${passage.difficulty === 'hard' ? 'bg-red-100 text-red-600' : passage.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>{passage.difficulty}</span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-3">"{passage.title}"</h3>
              <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed max-h-56 overflow-y-auto bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 whitespace-pre-line">
                {passage.text}
              </div>
            </div>
          )}
          {exercise && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">{exercise.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 italic">{exercise.instructions}</p>
              <TipBox type="strategy" title="Strategy">
                <ol className="space-y-0.5">{exercise.strategy.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </TipBox>
              <div className="space-y-4 mt-4">
                {exercise.questions.map(q => (
                  <div key={q.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">{q.questionText}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {q.keyWords.map(kw => (
                        <span key={kw} className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full">🔑 {kw}</span>
                      ))}
                    </div>
                    <button onClick={() => setShowAnswer(p => ({ ...p, [q.id]: !p[q.id] }))}
                      className="mt-3 text-xs text-blue-600 dark:text-blue-400 hover:underline">
                      {showAnswer[q.id] ? 'Hide answer' : 'Show answer'}
                    </button>
                    {showAnswer[q.id] && (
                      <div className="mt-2 animate-fade-in">
                        <div className="text-sm font-bold text-green-700 dark:text-green-400">Answer: {q.answer}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{q.explanation}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <TipBox type="tip" title="Key Tips">
                <ul className="space-y-1">{exercise.tips.map((t, i) => <li key={i}>• {t}</li>)}</ul>
              </TipBox>
            </div>
          )}
        </div>
      )}

      {/* Word Formation */}
      {activeTab === 4 && (
        <div className="space-y-4">
          <TipBox type="info" title="Why Word Formation Matters">
            Understanding prefixes and suffixes helps you guess the meaning of unknown words in the reading test — and use varied vocabulary in writing.
          </TipBox>
          <div className="grid gap-3">
            {wordFormation.map(wf => (
              <div key={wf.affix} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono font-bold text-lg text-blue-600 dark:text-blue-400">{wf.affix}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${wf.type === 'prefix' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400'}`}>{wf.type}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">= {wf.meaning}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {wf.examples.map(ex => (
                    <div key={ex.word} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-1.5 text-xs">
                      <span className="text-gray-500 dark:text-gray-400">{ex.word} →</span>
                      <span className="font-semibold text-gray-800 dark:text-gray-200 ml-1">{ex.formed}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Band Score */}
      {activeTab === 5 && (
        <div className="space-y-4">
          <TipBox type="info" title="IELTS Academic Reading — Raw Score to Band Conversion">
            Each correct answer is worth 1 mark. 40 questions total. Use this table to know what raw score you need for your target band.
          </TipBox>
          <BandScoreTable data={bandScoreTable} />
          <TipBox type="strategy" title="Score Targets">
            <div className="space-y-1">
              <div>🏆 Band 8.5-9: Need 37-40 correct (93-100%)</div>
              <div>⭐ Band 7.5-8: Need 35-38 correct (88-95%)</div>
              <div>📈 Band 7: Need 30-32 correct (75-80%)</div>
              <div>📚 Band 6.5: Need 27-29 correct (68-73%)</div>
              <div>🌱 Band 6: Need 23-26 correct (58-65%)</div>
            </div>
          </TipBox>
        </div>
      )}

      {/* Quiz */}
      {activeTab === 6 && (
        <QuizComponent quizId="reading-quiz-1" title="Reading Quiz" questions={quizQuestions} />
      )}
    </div>
  );
}
