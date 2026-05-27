import { useState } from 'react';
import { speakingTopics } from '../data/unit1/speaking';
import VocabularyCard from '../components/ui/VocabularyCard';
import TipBox from '../components/ui/TipBox';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const tabs = ['Topics', 'Sample Answers', 'Vocabulary', 'Idioms', 'Quiz'];

const quizQuestions: QuizQuestion[] = [
  { id: 'sq1', type: 'multiple-choice', question: 'Which of the following is a COLLOCATION for "family"?', options: [{ id: 'A', text: 'do a family' }, { id: 'B', text: 'close-knit family' }, { id: 'C', text: 'make a family' }, { id: 'D', text: 'take a family' }], correctAnswer: 'B', explanation: '"Close-knit family" is the correct collocation meaning a family with strong, supportive bonds.' },
  { id: 'sq2', type: 'multiple-choice', question: 'To get a band 7+ in speaking, you should:', options: [{ id: 'A', text: 'Speak as fast as possible' }, { id: 'B', text: 'Use only simple sentences' }, { id: 'C', text: 'Develop ideas with examples, contrast and explanation' }, { id: 'D', text: 'Memorise a script' }], correctAnswer: 'C', explanation: 'Band 7+ requires you to develop ideas with examples, contrast, past comparisons and future predictions — the 7 Ways method.' },
  { id: 'sq3', type: 'multiple-choice', question: 'What does the idiom "run in the family" mean?', options: [{ id: 'A', text: 'Going for a jog with relatives' }, { id: 'B', text: 'A trait appearing in multiple generations' }, { id: 'C', text: 'Competing with family members' }, { id: 'D', text: 'A family tradition of running' }], correctAnswer: 'B', explanation: '"Run in the family" means a quality or trait that appears across multiple generations — e.g. musical talent runs in the family.' },
  { id: 'sq4', type: 'multiple-choice', question: 'Fluency in IELTS speaking means:', options: [{ id: 'A', text: 'Speaking without any pauses' }, { id: 'B', text: 'Speaking rapidly with lots of complex words' }, { id: 'C', text: 'Speaking easily, naturally without lots of stops or repetition' }, { id: 'D', text: 'Never making grammatical errors' }], correctAnswer: 'C', explanation: 'Fluency = speaking easily and naturally at a good speed without lots of stops, pauses or repetition.' },
  { id: 'sq5', type: 'multiple-choice', question: 'Which sentence uses the best vocabulary for IELTS band 7?', options: [{ id: 'A', text: 'My family is very nice and good.' }, { id: 'B', text: 'We are a close-knit family with strong family ties.' }, { id: 'C', text: 'My family are a lot nice together.' }, { id: 'D', text: 'Family is very important because it\'s good.' }], correctAnswer: 'B', explanation: '"Close-knit" and "family ties" are band 7 collocations. Option A uses only basic vocabulary (nice, good).' },
];

export default function SpeakingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTopic, setActiveTopic] = useState(0);
  const [bandView, setBandView] = useState<'band6' | 'band7' | 'band8'>('band7');

  const topic = speakingTopics[activeTopic];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🎤</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Speaking</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Master all 3 parts of the IELTS Speaking test</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === i ? 'bg-rose-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Topics Tab */}
      {activeTab === 0 && (
        <div className="space-y-6">
          {/* Topic Selector */}
          <div className="flex gap-2 flex-wrap">
            {speakingTopics.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActiveTopic(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeTopic === i ? 'bg-rose-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-rose-50 dark:hover:bg-rose-900/20'}`}
              >
                Part {t.part} — {t.title}
              </button>
            ))}
          </div>

          {/* Topic Content */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-xs font-bold px-2 py-0.5 rounded-full">Part {topic.part}</span>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{topic.title}</h2>
            </div>

            {/* Questions */}
            <div className="mb-5">
              <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Example Questions</h3>
              <ul className="space-y-2">
                {topic.questions.map((q, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="text-rose-400 font-bold mt-0.5">Q{i + 1}.</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 7 Ways to Develop */}
            {topic.answerDevelopmentMethods && (
              <TipBox type="strategy" title="7 Ways to Develop Your Answer">
                <ul className="space-y-1">
                  {topic.answerDevelopmentMethods.map((m, i) => (
                    <li key={i} className="text-sm">{m}</li>
                  ))}
                </ul>
              </TipBox>
            )}

            {/* Tips */}
            <TipBox type="tip" title="Speaking Tips">
              <ul className="space-y-1">
                {topic.tips.map((t, i) => <li key={i}>• {t}</li>)}
              </ul>
            </TipBox>

            {/* Follow-up */}
            {topic.followUpQuestions && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Part 3 Follow-up Questions</h3>
                <ul className="space-y-1.5">
                  {topic.followUpQuestions.map((q, i) => (
                    <li key={i} className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
                      💬 {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sample Answers Tab */}
      {activeTab === 1 && (
        <div className="space-y-5">
          <div className="flex gap-2 flex-wrap">
            {speakingTopics.map((t, i) => (
              <button key={t.id} onClick={() => setActiveTopic(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeTopic === i ? 'bg-rose-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {t.title}
              </button>
            ))}
          </div>

          {topic.sampleAnswer && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{topic.title} — Sample Answers</h2>
              <div className="flex gap-2 mb-4">
                {(['band6', 'band7', 'band8'] as const).map(b => (
                  topic.sampleAnswer?.[b] && (
                    <button key={b} onClick={() => setBandView(b)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${bandView === b ? (b === 'band8' ? 'bg-green-500 text-white' : b === 'band7' ? 'bg-blue-500 text-white' : 'bg-yellow-500 text-white') : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                      {b === 'band6' ? 'Band 6' : b === 'band7' ? 'Band 7' : 'Band 8+'}
                    </button>
                  )
                ))}
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">
                {topic.sampleAnswer[bandView] || 'No sample for this band.'}
              </div>
              {topic.sampleAnswer.examinerNote && (
                <TipBox type="info" title="Examiner Note">
                  {topic.sampleAnswer.examinerNote}
                </TipBox>
              )}
            </div>
          )}
        </div>
      )}

      {/* Vocabulary Tab */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <TipBox type="tip" title="How to Use This Vocabulary">
            Learn words in context — not in isolation. Notice the collocations (natural word combinations) and try to use them in your practice answers.
          </TipBox>
          <div className="grid gap-3">
            {speakingTopics.flatMap(t => t.vocabulary).map(item => (
              <VocabularyCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* Idioms Tab */}
      {activeTab === 3 && (
        <div className="space-y-4">
          <TipBox type="strategy" title="Using Idioms in Speaking">
            Use 1-2 idioms per answer — don't force them. They should sound NATURAL. Idioms score high on Lexical Resource when used appropriately.
          </TipBox>
          <div className="grid gap-3">
            {speakingTopics.flatMap(t => t.idioms).map(idiom => (
              <div key={idiom.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💬</span>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-sm">"{idiom.phrase}"</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1"><span className="font-medium">Meaning:</span> {idiom.meaning}</div>
                    <div className="text-sm italic text-gray-500 dark:text-gray-400 mt-1 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-1.5">"{idiom.example}"</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quiz Tab */}
      {activeTab === 4 && (
        <QuizComponent quizId="speaking-quiz-1" title="Speaking Quiz" questions={quizQuestions} />
      )}
    </div>
  );
}
