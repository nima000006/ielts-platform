import { useState } from 'react';
import { listeningOverview, listeningQuestionTypes, listeningLessons } from '../data/unit1/listening';
import TipBox from '../components/ui/TipBox';

const tabs = ['Overview', 'Question Types', 'Strategies', 'Practice'];

const sectionColors = [
  'from-blue-400 to-cyan-500',
  'from-purple-400 to-indigo-500',
  'from-emerald-400 to-teal-500',
  'from-orange-400 to-amber-500',
];

export default function ListeningPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [expandedQType, setExpandedQType] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(new Set());
  const [showDistractors, setShowDistractors] = useState(false);

  const lesson = listeningLessons[activeLessonIdx];

  const toggleAnswer = (id: string) => {
    setRevealedAnswers(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">🎧</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Listening</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">All 4 sections — strategies, question types &amp; practice</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 flex-shrink-0 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ───────────────────────────────────────────── */}
      {activeTab === 0 && (
        <div className="space-y-5">
          {/* Format summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: '⏱️', label: 'Total Time', value: '40 min', sub: '30 + 10 transfer' },
              { icon: '❓', label: 'Questions', value: '40', sub: '1 mark each' },
              { icon: '🎙️', label: 'Sections', value: '4', sub: 'increasing difficulty' },
              { icon: '📻', label: 'Played', value: 'Once', sub: 'no replay!' },
            ].map(item => (
              <div key={item.label} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-3 text-center">
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{item.label}</div>
                <div className="text-lg font-black text-gray-900 dark:text-white">{item.value}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{item.sub}</div>
              </div>
            ))}
          </div>

          {/* Sections */}
          <div>
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">The 4 Sections</h3>
            <div className="space-y-3">
              {listeningOverview.sections.map((sec, idx) => (
                <div key={sec.number} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sectionColors[idx]} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
                      {sec.number}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm text-gray-900 dark:text-white">Section {sec.number}</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">{sec.context}</span>
                        <span className="text-xs text-gray-400">{sec.speakers === 1 ? '1 speaker' : `${sec.speakers} speakers`}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{sec.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* General tips */}
          <TipBox type="tip" title="Essential Listening Tips">
            <ul className="space-y-1.5 text-sm">
              {listeningOverview.generalStrategies?.map((tip: string, i: number) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="flex-shrink-0">•</span>
                  <span>{tip}</span>
                </li>
              )) ?? [
                <li key="0" className="flex gap-2 items-start"><span>•</span><span>Read the questions BEFORE the audio begins — use the time given.</span></li>,
                <li key="1" className="flex gap-2 items-start"><span>•</span><span>The recording is played ONCE only — never twice.</span></li>,
                <li key="2" className="flex gap-2 items-start"><span>•</span><span>Follow the order — answers appear in the same order as the questions.</span></li>,
                <li key="3" className="flex gap-2 items-start"><span>•</span><span>Watch for distractors — the speaker may say the wrong answer first, then correct it.</span></li>,
                <li key="4" className="flex gap-2 items-start"><span>•</span><span>Check your spelling — wrong spelling means a wrong answer.</span></li>,
              ]}
            </ul>
          </TipBox>
        </div>
      )}

      {/* ── QUESTION TYPES TAB ─────────────────────────────────────── */}
      {activeTab === 1 && (
        <div className="space-y-3">
          <TipBox type="info" title="Question Types">
            Different question types require different skills. Form completion and note completion are the most common. Always check the word limit — e.g., "no more than TWO words".
          </TipBox>
          {listeningQuestionTypes.map(qt => {
            const isOpen = expandedQType === qt.name;
            return (
              <div key={qt.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <button
                  onClick={() => setExpandedQType(isOpen ? null : qt.name)}
                  className="w-full text-left px-4 py-3 flex items-center gap-3"
                >
                  <span className="text-xl flex-shrink-0">{qt.icon}</span>
                  <span className="font-semibold text-sm text-gray-800 dark:text-gray-100 flex-1">{qt.name}</span>
                  <span className="text-gray-400 text-xs">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3 space-y-3">
                    <p className="text-sm text-gray-600 dark:text-gray-400">{qt.description}</p>
                    {qt.strategy && (
                      <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-lg p-3">
                        <div className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wide mb-1">Strategy</div>
                        <p className="text-sm text-purple-800 dark:text-purple-200">{qt.strategy}</p>
                      </div>
                    )}
                    {qt.keyTips && qt.keyTips.length > 0 && (
                      <ul className="space-y-1">
                        {qt.keyTips.map((tip: string, i: number) => (
                          <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className="text-purple-400 flex-shrink-0">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── STRATEGIES TAB ─────────────────────────────────────────── */}
      {activeTab === 2 && (
        <div className="space-y-4">
          {[
            {
              title: 'Prediction',
              icon: '🔮',
              color: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800',
              titleColor: 'text-indigo-700 dark:text-indigo-400',
              tips: [
                'Before the audio, look at the question and predict the type of answer — is it a name? A number? A date? A place?',
                'For form completion, think: what kind of information goes in this gap?',
                'For multiple choice, read all options and predict which is likely — then listen to confirm.',
                'If the question says "no more than TWO words", you need exactly 1 or 2 words — not a phrase.',
              ],
            },
            {
              title: 'Note-Taking',
              icon: '📝',
              color: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
              titleColor: 'text-emerald-700 dark:text-emerald-400',
              tips: [
                'Use abbreviations: w/ = with, & = and, @ = at, b/c = because, > = more than.',
                'Only note key information — nouns, numbers, names. Ignore articles and prepositions.',
                'Circle keywords in questions before listening — then listen for them.',
                'Do not try to write full sentences — quick symbols and abbreviations only.',
                'If you miss an answer, do not panic — move on and come back later.',
              ],
            },
            {
              title: 'Distractor Awareness',
              icon: '⚠️',
              color: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
              titleColor: 'text-amber-700 dark:text-amber-400',
              tips: [
                'A distractor is a word or phrase that sounds like the answer but is NOT the answer.',
                'Common pattern: speaker mentions Option A (distractor), then changes to Option B (real answer).',
                'Listen for correction phrases: "Actually...", "On second thought...", "I mean...", "Let me correct that..."',
                'In multiple choice, all options are usually mentioned — only one is the correct answer.',
                'Watch for negatives: "NOT", "except", "unlikely" — they change the meaning completely.',
              ],
            },
          ].map(block => (
            <div key={block.title} className={`rounded-2xl border ${block.color} p-5`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{block.icon}</span>
                <h3 className={`font-bold text-base ${block.titleColor}`}>{block.title}</h3>
              </div>
              <ul className="space-y-2">
                {block.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2.5 items-start text-sm text-gray-700 dark:text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-white/60 dark:bg-black/20 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i+1}</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* ── PRACTICE TAB ───────────────────────────────────────────── */}
      {activeTab === 3 && (
        <div className="space-y-5">
          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {listeningLessons.map((l, i) => (
              <button
                key={l.id}
                onClick={() => { setActiveLessonIdx(i); setRevealedAnswers(new Set()); setShowTranscript(false); setShowDistractors(false); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  activeLessonIdx === i
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                Section {l.section}: {l.title}
              </button>
            ))}
          </div>

          {lesson && (
            <>
              {/* Context */}
              <div className={`rounded-2xl border p-4 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-gradient-to-r ${sectionColors[lesson.section - 1]} text-white`}>
                    Section {lesson.section}
                  </span>
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">{lesson.questionType}</span>
                </div>
                <p className="text-sm text-purple-800 dark:text-purple-200">{lesson.context}</p>
              </div>

              {/* Prediction tips */}
              {lesson.predictionTips.length > 0 && (
                <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl p-4">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide mb-2">Before You Listen — Predict</div>
                  <ul className="space-y-1">
                    {lesson.predictionTips.map((tip, i) => (
                      <li key={i} className="text-sm text-indigo-800 dark:text-indigo-200 flex gap-2">
                        <span>🔮</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Questions */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Questions</h3>
                <div className="space-y-3">
                  {lesson.questions.map(q => {
                    const revealed = revealedAnswers.has(q.id);
                    return (
                      <div key={q.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex gap-2 items-start mb-2">
                          <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{q.number}</span>
                          <p className="text-sm text-gray-800 dark:text-gray-200">{q.questionText}</p>
                        </div>
                        {!revealed ? (
                          <button
                            onClick={() => toggleAnswer(q.id)}
                            className="ml-8 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium transition-colors"
                          >
                            Reveal Answer
                          </button>
                        ) : (
                          <div className="ml-8 space-y-2">
                            <div className="flex gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2">
                              <span className="text-green-500 text-xs font-bold flex-shrink-0">Answer:</span>
                              <span className="text-sm font-medium text-green-800 dark:text-green-300">{q.answer}</span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 italic">{q.explanation}</p>
                            {q.distractors && q.distractors.length > 0 && (
                              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
                                <div className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1">Distractors mentioned:</div>
                                <div className="flex flex-wrap gap-1.5">
                                  {q.distractors.map(d => (
                                    <span key={d} className="text-xs bg-white dark:bg-gray-800 border border-amber-200 dark:border-amber-700 px-2 py-0.5 rounded-full text-amber-700 dark:text-amber-400">
                                      ✗ {d}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transcript */}
              {lesson.transcript && (
                <div>
                  <button
                    onClick={() => setShowTranscript(v => !v)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span>📄</span>
                    <span>{showTranscript ? 'Hide' : 'Show'} Transcript</span>
                  </button>
                  {showTranscript && (
                    <div className="mt-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Transcript</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{lesson.transcript}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Distractor examples */}
              {lesson.distractorExamples && lesson.distractorExamples.length > 0 && (
                <div>
                  <button
                    onClick={() => setShowDistractors(v => !v)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors"
                  >
                    <span>⚠️</span>
                    <span>{showDistractors ? 'Hide' : 'View'} Distractor Analysis</span>
                  </button>
                  {showDistractors && (
                    <div className="mt-3 space-y-3">
                      {lesson.distractorExamples.map((ex, i) => (
                        <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-amber-200 dark:border-amber-800 p-4">
                          <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">What was said</div>
                          <p className="text-sm italic text-gray-600 dark:text-gray-400 mb-3">{ex.what_was_said}</p>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2">
                              <div className="text-xs font-bold text-red-500 mb-1">✗ Distractor</div>
                              <p className="text-xs text-red-700 dark:text-red-300">{ex.distractor}</p>
                            </div>
                            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                              <div className="text-xs font-bold text-green-500 mb-1">✓ Correct</div>
                              <p className="text-xs text-green-700 dark:text-green-300">{ex.correct_answer}</p>
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 italic">{ex.explanation}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
