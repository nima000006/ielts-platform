import { useState } from 'react';
import { speakingTopics } from '../data/unit1/speaking';
import VocabularyCard from '../components/ui/VocabularyCard';
import TipBox from '../components/ui/TipBox';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const tabs = ['Topics', 'Sample Answers', 'Vocabulary', 'Idioms', 'Development', 'Quiz'];

const partColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-800' },
  2: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-800' },
  3: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800' },
};

const partInfo: Record<number, { label: string; desc: string; time: string }> = {
  1: { label: 'Part 1', desc: 'Introduction & Interview', time: '4-5 min' },
  2: { label: 'Part 2', desc: 'Individual Long Turn', time: '3-4 min' },
  3: { label: 'Part 3', desc: 'Two-Way Discussion', time: '4-5 min' },
};

const quizQuestions: QuizQuestion[] = [
  { id: 'sq1', type: 'multiple-choice', question: 'Which sentence uses the best vocabulary for IELTS band 7?', options: [{ id: 'A', text: 'My family is very nice and good.' }, { id: 'B', text: 'We are a close-knit family with strong family ties.' }, { id: 'C', text: 'My family are a lot nice together.' }, { id: 'D', text: 'Family is very important because its good.' }], correctAnswer: 'B', explanation: '"Close-knit" and "family ties" are band 7 collocations. Option A uses only basic vocabulary (nice, good).' },
  { id: 'sq2', type: 'multiple-choice', question: 'To develop an answer in Part 2, you should:', options: [{ id: 'A', text: 'Speak as fast as possible to say more' }, { id: 'B', text: 'Use simple sentences and basic vocabulary' }, { id: 'C', text: 'Use explanation, example, contrast, and past comparison' }, { id: 'D', text: 'Memorise a script and repeat it' }], correctAnswer: 'C', explanation: 'The 7 Ways method includes: Example, Explanation, Contrast, Past comparison, Future, Quantity, and Feelings.' },
  { id: 'sq3', type: 'multiple-choice', question: 'What does "close-knit" mean?', options: [{ id: 'A', text: 'A family that knits together' }, { id: 'B', text: 'A tight, close, and supportive family unit' }, { id: 'C', text: 'A family that argues a lot' }, { id: 'D', text: 'A small family' }], correctAnswer: 'B', explanation: '"Close-knit" means united and supportive — a family or group with strong relationships.' },
  { id: 'sq4', type: 'multiple-choice', question: 'Fluency in IELTS speaking means:', options: [{ id: 'A', text: 'Speaking without any pauses whatsoever' }, { id: 'B', text: 'Speaking rapidly using complex words' }, { id: 'C', text: 'Speaking easily and naturally without excessive stops or repetition' }, { id: 'D', text: 'Never making any grammatical errors' }], correctAnswer: 'C', explanation: 'Fluency means speaking easily, naturally and at a good speed — not perfectly, but comfortably.' },
  { id: 'sq5', type: 'multiple-choice', question: 'Which is the correct hesitation phrase?', options: [{ id: 'A', text: 'Ummm, errr, you know...' }, { id: 'B', text: 'That is a really interesting question, let me think about that...' }, { id: 'C', text: 'I do not know.' }, { id: 'D', text: 'Please repeat that.' }], correctAnswer: 'B', explanation: 'Natural hesitation phrases like "That is a really interesting question..." show fluency. Overusing "ummm" and "errr" lowers your score.' },
];

export default function SpeakingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTopic, setActiveTopic] = useState(0);
  const [bandView, setBandView] = useState<'band6' | 'band7' | 'band8'>('band7');
  const [expandedQ, setExpandedQ] = useState<number | null>(null);

  const topic = speakingTopics[activeTopic];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">🎤</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Speaking</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Master all 3 parts of the IELTS Speaking test</p>
        </div>
      </div>

      {/* Part info cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {([1, 2, 3] as const).map(part => {
          const col = partColors[part];
          const info = partInfo[part];
          return (
            <div key={part} className={`rounded-2xl border ${col.border} ${col.bg} p-3 text-center`}>
              <div className={`text-xs font-bold ${col.text} uppercase tracking-wide`}>{info.label}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-tight">{info.desc}</div>
              <div className="text-xs font-semibold text-gray-600 dark:text-gray-300 mt-1">{info.time}</div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Topic selector (shared) */}
      {activeTab < 5 && (
        <div className="flex gap-2 flex-wrap mb-5">
          {speakingTopics.map((t, i) => {
            const col = partColors[t.part];
            return (
              <button
                key={t.id}
                onClick={() => setActiveTopic(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  activeTopic === i
                    ? `${col.bg} ${col.text} ${col.border}`
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${activeTopic === i ? 'bg-white/50 dark:bg-black/20' : 'bg-gray-200 dark:bg-gray-700'}`}>P{t.part}</span>
                {t.title}
              </button>
            );
          })}
        </div>
      )}

      {/* ── TOPICS TAB ─────────────────────────────────────────────── */}
      {activeTab === 0 && topic && (
        <div className="space-y-4">
          {/* Topic header */}
          <div className={`rounded-2xl border ${partColors[topic.part].border} ${partColors[topic.part].bg} p-5`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${partColors[topic.part].text} bg-white/50 dark:bg-black/20`}>
                Part {topic.part} — {partInfo[topic.part].desc}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{topic.title}</h2>
          </div>

          {/* Questions */}
          <div>
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Questions</h3>
            <div className="space-y-2">
              {topic.questions.map((q, i) => (
                <div key={i} className="flex gap-3 items-start bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                  <span className={`w-6 h-6 rounded-full bg-gradient-to-br ${
                    topic.part === 1 ? 'from-blue-400 to-cyan-500' :
                    topic.part === 2 ? 'from-purple-400 to-indigo-500' : 'from-emerald-400 to-teal-500'
                  } text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}>{i+1}</span>
                  <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{q}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Follow-up questions */}
          {topic.followUpQuestions && topic.followUpQuestions.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Follow-Up Questions</h3>
              <div className="space-y-2">
                {topic.followUpQuestions.map((q, i) => (
                  <div key={i} className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 px-4 py-3">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tips */}
          {topic.tips && topic.tips.length > 0 && (
            <TipBox type="tip" title="Speaking Tips for This Topic">
              <ul className="space-y-1.5">
                {topic.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 items-start text-sm">
                    <span className="flex-shrink-0">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </TipBox>
          )}
        </div>
      )}

      {/* ── SAMPLE ANSWERS TAB ─────────────────────────────────────── */}
      {activeTab === 1 && topic && (
        <div className="space-y-4">
          {/* Band selector */}
          <div className="flex gap-2">
            {(['band6', 'band7', 'band8'] as const).map(band => (
              topic.sampleAnswer?.[band] && (
                <button
                  key={band}
                  onClick={() => setBandView(band)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    bandView === band
                      ? band === 'band8' ? 'bg-orange-500 text-white' : band === 'band7' ? 'bg-yellow-500 text-white' : 'bg-gray-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {band === 'band6' ? 'Band 6' : band === 'band7' ? 'Band 7 ⭐' : 'Band 8 🏆'}
                </button>
              )
            ))}
          </div>

          {topic.sampleAnswer?.[bandView] && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">
                {bandView === 'band6' ? 'Band 6 Answer' : bandView === 'band7' ? 'Band 7 Answer' : 'Band 8 Answer'}
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">
                &quot;{topic.sampleAnswer[bandView]}&quot;
              </p>
              {topic.sampleAnswer.examinerNote && (
                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400 mb-1">Examiner Note</div>
                  <p className="text-xs text-amber-700 dark:text-amber-300">{topic.sampleAnswer.examinerNote}</p>
                </div>
              )}
            </div>
          )}

          <TipBox type="info" title="Band Score Differences">
            <ul className="space-y-1.5 text-sm">
              <li>• <strong>Band 6:</strong> Simple grammar, limited vocabulary, basic connectors (and, but, because)</li>
              <li>• <strong>Band 7:</strong> Collocations, complex sentences, discourse markers, developed ideas</li>
              <li>• <strong>Band 8:</strong> Idioms used naturally, wide lexical range, fluent delivery, sophisticated structures</li>
            </ul>
          </TipBox>
        </div>
      )}

      {/* ── VOCABULARY TAB ─────────────────────────────────────────── */}
      {activeTab === 2 && topic && (
        <div className="space-y-3">
          {topic.vocabulary.length > 0 ? (
            topic.vocabulary.map(item => (
              <VocabularyCard key={item.id} item={item} />
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">No specific vocabulary for this topic yet.</div>
          )}
        </div>
      )}

      {/* ── IDIOMS TAB ─────────────────────────────────────────────── */}
      {activeTab === 3 && topic && (
        <div className="space-y-3">
          {topic.idioms.length > 0 ? (
            topic.idioms.map(idiom => (
              <div key={idiom.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">&quot;{idiom.phrase}&quot;</span>
                  {idiom.difficulty && (
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${
                      idiom.difficulty === 'easy' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      idiom.difficulty === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>{idiom.difficulty}</span>
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{idiom.meaning}</p>
                <p className="text-sm italic text-gray-400 dark:text-gray-500">&quot;{idiom.example}&quot;</p>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">No specific idioms for this topic yet.</div>
          )}
        </div>
      )}

      {/* ── ANSWER DEVELOPMENT TAB ─────────────────────────────────── */}
      {activeTab === 4 && topic && (
        <div className="space-y-4">
          <TipBox type="tip" title="The 7 Ways to Develop Any Answer">
            Never give a one-sentence answer. Examiners reward developed, extended responses. Use these 7 methods to turn any short answer into a band 7+ response.
          </TipBox>

          <div className="grid gap-3">
            {[
              { icon: '💡', label: 'Example', desc: 'Give a specific, real-world example to support your point.', template: '"For example...", "To give you an example...", "A good example of this would be..."' },
              { icon: '🔍', label: 'Explanation', desc: 'Explain WHY or HOW something is the case.', template: '"This is because...", "The reason for this is...", "This happens due to..."' },
              { icon: '↔️', label: 'Contrast', desc: 'Mention the opposite or a different perspective.', template: '"However...", "On the other hand...", "In contrast...", "Whereas..."' },
              { icon: '🕐', label: 'Past Comparison', desc: 'Compare the present situation with the past.', template: '"In the past...", "This used to be different because...", "Previously..."' },
              { icon: '🔮', label: 'Future', desc: 'Speculate about what might happen in the future.', template: '"I think in the future...", "This will probably...", "I imagine that..."' },
              { icon: '📊', label: 'Quantity', desc: 'Add numbers, statistics, or scale to your answer.', template: '"About 70% of people...", "Most people I know...", "A large number of..."' },
              { icon: '💭', label: 'Feelings', desc: 'Express your personal feelings and opinions.', template: '"Personally, I feel that...", "I honestly believe...", "In my view..."' },
            ].map((method, i) => (
              <div key={method.label} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{method.icon}</span>
                  <span className="font-bold text-gray-900 dark:text-white text-sm">{i+1}. {method.label}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{method.desc}</p>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-500 dark:text-gray-400 italic">{method.template}</p>
                </div>
              </div>
            ))}
          </div>

          {topic.answerDevelopmentMethods && topic.answerDevelopmentMethods.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">
                Applied to: {topic.title}
              </h3>
              <div className="space-y-2">
                {topic.answerDevelopmentMethods.map((method: string, i: number) => (
                  <div key={i} className="flex gap-2 items-start bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/50 rounded-xl p-3">
                    <span className="text-rose-400 flex-shrink-0 text-sm">→</span>
                    <p className="text-sm text-rose-700 dark:text-rose-300">{method}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── QUIZ TAB ───────────────────────────────────────────────── */}
      {activeTab === 5 && (
        <QuizComponent quizId="speaking-quiz-1" title="Speaking Knowledge Check" questions={quizQuestions} />
      )}
    </div>
  );
}
