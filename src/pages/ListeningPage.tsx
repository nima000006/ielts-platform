import { useState } from 'react';
import { listeningOverview, listeningQuestionTypes, listeningLessons } from '../data/unit1/listening';
import TipBox from '../components/ui/TipBox';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const tabs = ['Overview', 'Question Types', 'Practice Lessons', 'Quiz'];

const quizQuestions: QuizQuestion[] = [
  { id: 'lq1', type: 'multiple-choice', question: 'How long is the IELTS listening test?', options: [{ id: 'A', text: '30 minutes' }, { id: 'B', text: '40 minutes' }, { id: 'C', text: '30 minutes listening + 10 minutes transfer' }, { id: 'D', text: '60 minutes' }], correctAnswer: 'C', explanation: 'The IELTS Listening test is 30 minutes of recordings + 10 minutes to transfer answers to the answer sheet.' },
  { id: 'lq2', type: 'multiple-choice', question: 'What is Section 4 of the IELTS Listening test?', options: [{ id: 'A', text: 'A social conversation between two people' }, { id: 'B', text: 'A monologue on an academic subject' }, { id: 'C', text: 'A group of students discussing a project' }, { id: 'D', text: 'A formal interview' }], correctAnswer: 'B', explanation: 'Section 4 is always a monologue on an academic subject — typically a university lecture.' },
  { id: 'lq3', type: 'multiple-choice', question: 'In listening tests, a DISTRACTOR is:', options: [{ id: 'A', text: 'Background noise' }, { id: 'B', text: 'A word or phrase mentioned but NOT the correct answer' }, { id: 'C', text: 'A difficult question' }, { id: 'D', text: 'An incorrect recording' }], correctAnswer: 'B', explanation: 'A distractor is information mentioned in the recording that seems like the answer but is NOT correct — usually corrected by the speaker.' },
  { id: 'lq4', type: 'multiple-choice', question: 'If the instructions say "Write NO MORE THAN TWO WORDS", which answer is correct?', options: [{ id: 'A', text: 'interior design' }, { id: 'B', text: 'interior design business' }, { id: 'C', text: 'interior' }, { id: 'D', text: 'both A and C' }], correctAnswer: 'D', explanation: '"NO MORE THAN TWO WORDS" means 1 or 2 words maximum. Both "interior" (1 word) and "interior design" (2 words) are valid. "interior design business" (3 words) would be WRONG.' },
  { id: 'lq5', type: 'multiple-choice', question: 'The signal word that usually introduces the CORRECT answer after a distractor is:', options: [{ id: 'A', text: '"and"' }, { id: 'B', text: '"but" or "however"' }, { id: 'C', text: '"because"' }, { id: 'D', text: '"although"' }], correctAnswer: 'B', explanation: '"But" and "however" signal a change of mind or correction — the answer after these words is usually the correct one.' },
];

export default function ListeningPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeQType, setActiveQType] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});

  const lesson = listeningLessons[activeLesson];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">🎧</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Listening</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">4 sections • 40 questions • 30+10 minutes</p>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${activeTab === i ? 'bg-purple-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 0 && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Duration', value: '30+10 min', icon: '⏱️' },
              { label: 'Questions', value: '40', icon: '❓' },
              { label: 'Sections', value: '4', icon: '📋' },
              { label: 'Marks Each', value: '1', icon: '✅' },
            ].map(s => (
              <div key={s.label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Sections */}
          <div className="grid gap-3">
            {listeningOverview.sections.map(sec => (
              <div key={sec.number} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">{sec.number}</div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">Section {sec.number} — {sec.context}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{sec.description}</div>
                  <div className="text-xs text-purple-600 dark:text-purple-400 mt-1">Speakers: {sec.speakers}</div>
                </div>
              </div>
            ))}
          </div>

          <TipBox type="warning" title="Marking Rules — Read Carefully!">
            <ul className="space-y-1">
              {listeningOverview.markingTips.map((t, i) => <li key={i}>• {t}</li>)}
            </ul>
          </TipBox>
          <TipBox type="strategy" title="General Strategies">
            <ul className="space-y-1">
              {listeningOverview.generalStrategies.map((s, i) => <li key={i}>• {s}</li>)}
            </ul>
          </TipBox>
        </div>
      )}

      {/* Question Types */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {listeningQuestionTypes.map((qt, i) => (
              <button key={qt.name} onClick={() => setActiveQType(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeQType === i ? 'bg-purple-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {qt.icon} {qt.name}
              </button>
            ))}
          </div>
          {listeningQuestionTypes[activeQType] && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 animate-fade-in">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{listeningQuestionTypes[activeQType].name}</h2>
                <span className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded-full">Common in {listeningQuestionTypes[activeQType].commonIn}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{listeningQuestionTypes[activeQType].description}</p>
              <TipBox type="strategy" title="Strategy">
                <ol className="space-y-1">{listeningQuestionTypes[activeQType].strategy.map((s, i) => <li key={i}>{s}</li>)}</ol>
              </TipBox>
              <TipBox type="tip" title="Key Tips">
                <ul className="space-y-1">{listeningQuestionTypes[activeQType].keyTips.map((t, i) => <li key={i}>• {t}</li>)}</ul>
              </TipBox>
              {listeningQuestionTypes[activeQType].distractors.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">⚠️ Distractor Examples</h3>
                  {listeningQuestionTypes[activeQType].distractors.map((d, i) => (
                    <div key={i} className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-3 text-sm mb-2">
                      <div className="italic text-gray-600 dark:text-gray-400 mb-2">Recording says: "{d.what_was_said}"</div>
                      <div className="flex flex-wrap gap-3 text-xs">
                        <span className="text-red-600 dark:text-red-400">❌ Distractor: {d.distractor}</span>
                        <span className="text-green-600 dark:text-green-400">✅ Correct: {d.correct_answer}</span>
                      </div>
                      <div className="text-gray-500 dark:text-gray-400 mt-1">{d.explanation}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Practice Lessons */}
      {activeTab === 2 && (
        <div className="space-y-5">
          <div className="flex gap-2 flex-wrap">
            {listeningLessons.map((l, i) => (
              <button key={l.id} onClick={() => { setActiveLesson(i); setShowTranscript(false); setShowAnswers({}); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeLesson === i ? 'bg-purple-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                Section {lesson.section}: {l.title.split(':')[1]?.trim() || l.title}
              </button>
            ))}
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 text-xs font-bold px-2 py-0.5 rounded-full">Section {lesson.section}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.questionType}</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{lesson.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{lesson.context}</p>

            {/* Strategies */}
            <TipBox type="strategy" title="Before You Listen — Strategies">
              <ul className="space-y-1">{lesson.strategies.map((s, i) => <li key={i}>• {s}</li>)}</ul>
            </TipBox>

            {/* Prediction Tips */}
            <TipBox type="tip" title="Prediction Tips">
              <ul className="space-y-1">{lesson.predictionTips.map((t, i) => <li key={i}>• {t}</li>)}</ul>
            </TipBox>

            {/* Questions */}
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-4 mb-2">Practice Questions</h3>
            <div className="space-y-3">
              {lesson.questions.map(q => (
                <div key={q.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                  <div className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">Q{q.number}</div>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{q.questionText}</p>
                  <button onClick={() => setShowAnswers(p => ({ ...p, [q.id]: !p[q.id] }))}
                    className="text-xs text-blue-500 dark:text-blue-400 mt-2 hover:underline">
                    {showAnswers[q.id] ? 'Hide answer' : 'Show answer'}
                  </button>
                  {showAnswers[q.id] && (
                    <div className="mt-2 animate-fade-in">
                      <div className="text-sm font-bold text-green-700 dark:text-green-400">✅ {q.answer}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{q.explanation}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Distractors */}
            {lesson.distractorExamples.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">⚠️ Watch Out for Distractors</h3>
                {lesson.distractorExamples.map((d, i) => (
                  <div key={i} className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-xl p-3 text-sm">
                    <div className="italic text-gray-600 dark:text-gray-400 mb-2">"{d.what_was_said}"</div>
                    <div className="flex gap-4 text-xs">
                      <span className="text-red-600">❌ Distractor: {d.distractor}</span>
                      <span className="text-green-600">✅ Answer: {d.correct_answer}</span>
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 text-xs mt-1">{d.explanation}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Transcript */}
            <div className="mt-4">
              <button onClick={() => setShowTranscript(t => !t)}
                className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 hover:underline font-medium">
                {showTranscript ? '▲ Hide' : '▼ Show'} Audio Transcript
              </button>
              {showTranscript && (
                <pre className="mt-2 text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 whitespace-pre-wrap animate-fade-in leading-relaxed">
                  {lesson.transcript}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiz */}
      {activeTab === 3 && (
        <QuizComponent quizId="listening-quiz-1" title="Listening Quiz" questions={quizQuestions} />
      )}
    </div>
  );
}
