import { useState } from 'react';
import {
  skimmingTechnique, scanningTechnique, keywordTypes,
  wordFormation, questionTypes, readingPassages,
  readingExercises, bandScoreTable
} from '../data/unit1/reading';
import TipBox from '../components/ui/TipBox';
import BandScoreTable from '../components/ui/BandScoreTable';

const tabs = ['Strategies', 'Keywords', 'Question Types', 'Practice', 'Band Score'];

export default function ReadingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activePassageIdx, setActivePassageIdx] = useState(0);
  const [activeExerciseIdx, setActiveExerciseIdx] = useState(0);
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(new Set());
  const [expandedQType, setExpandedQType] = useState<string | null>(null);
  const [skimExpanded, setSkimExpanded] = useState(true);
  const [scanExpanded, setScanExpanded] = useState(false);

  const exercise = readingExercises[activeExerciseIdx];
  const passage = readingPassages.find(p => p.id === exercise?.passageId);

  const toggleAnswer = (qId: string) => {
    setRevealedAnswers(prev => {
      const next = new Set(prev);
      next.has(qId) ? next.delete(qId) : next.add(qId);
      return next;
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📖</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reading</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Skimming, scanning, keywords &amp; question strategies</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── STRATEGIES TAB ─────────────────────────────────────────── */}
      {activeTab === 0 && (
        <div className="space-y-4">
          {/* Skimming */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button
              onClick={() => setSkimExpanded(v => !v)}
              className="w-full text-left px-5 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center text-white text-lg">⚡</div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{skimmingTechnique.title}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{skimmingTechnique.purpose}</div>
                </div>
              </div>
              <span className="text-gray-400 text-sm">{skimExpanded ? '▲' : '▼'}</span>
            </button>
            {skimExpanded && (
              <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-4 space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{skimmingTechnique.whatIs}</p>
                <div>
                  <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">How To Skim</div>
                  <ol className="space-y-1.5">
                    {skimmingTechnique.howTo.map((step, i) => (
                      <li key={i} className="flex gap-2.5 items-start text-sm text-gray-700 dark:text-gray-300">
                        <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                {skimmingTechnique.tips && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Tips</div>
                    <div className="space-y-1">
                      {skimmingTechnique.tips.map((tip: string, i: number) => (
                        <div key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-blue-400 flex-shrink-0">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Scanning */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button
              onClick={() => setScanExpanded(v => !v)}
              className="w-full text-left px-5 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-500 flex items-center justify-center text-white text-lg">🔍</div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{scanningTechnique.title}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{scanningTechnique.purpose}</div>
                </div>
              </div>
              <span className="text-gray-400 text-sm">{scanExpanded ? '▲' : '▼'}</span>
            </button>
            {scanExpanded && (
              <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-4 space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{scanningTechnique.whatIs}</p>
                <div>
                  <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">How To Scan</div>
                  <ol className="space-y-1.5">
                    {scanningTechnique.howTo.map((step: string, i: number) => (
                      <li key={i} className="flex gap-2.5 items-start text-sm text-gray-700 dark:text-gray-300">
                        <span className="w-5 h-5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                {scanningTechnique.tips && (
                  <div>
                    <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Tips</div>
                    <div className="space-y-1">
                      {scanningTechnique.tips.map((tip: string, i: number) => (
                        <div key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="text-purple-400 flex-shrink-0">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* General tips */}
          <TipBox type="tip" title="Top Reading Strategies">
            <ul className="space-y-1.5">
              {[
                'Always read the questions before the passage — know what you are looking for.',
                'Never spend more than 20 minutes per passage in the real exam.',
                'If stuck on a question, move on and come back — do not lose time.',
                'The answer order usually follows the passage order (except matching headings).',
                'Watch for paraphrasing — the answer will rarely use the exact words from the question.',
              ].map((tip, i) => (
                <li key={i} className="flex gap-2 items-start text-sm">
                  <span className="flex-shrink-0">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </TipBox>
        </div>
      )}

      {/* ── KEYWORDS TAB ───────────────────────────────────────────── */}
      {activeTab === 1 && (
        <div className="space-y-5">
          <TipBox type="info" title="How to Find Keywords">
            Keywords are the words in a question that tell you what to scan for in the passage. There are two types — content keywords (nouns, names, numbers) and grammar keywords (question words, negatives).
          </TipBox>

          {keywordTypes.map(kt => (
            <div key={kt.type} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">{kt.type === 'type1' ? 'Type 1: Content Keywords' : 'Type 2: Grammar Keywords'}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{kt.description}</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {kt.categories.map(cat => (
                  <div key={cat.name} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                    <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">{cat.name}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.examples.map(ex => (
                        <span key={ex} className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800 px-2 py-0.5 rounded-full">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Word formation */}
          <div>
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Word Formation (Prefixes &amp; Suffixes)</h3>
            <div className="space-y-3">
              {wordFormation.map(wf => (
                <div key={wf.affix} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-lg text-blue-600 dark:text-blue-400">{wf.affix}</span>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full capitalize">{wf.type}</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">= {wf.meaning}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {wf.examples.map(ex => (
                      <div key={ex.word} className="flex items-center gap-1 text-xs">
                        <span className="text-gray-400">{ex.word}</span>
                        <span className="text-gray-300 dark:text-gray-600">→</span>
                        <span className="font-medium text-blue-600 dark:text-blue-400">{ex.formed}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── QUESTION TYPES TAB ─────────────────────────────────────── */}
      {activeTab === 2 && (
        <div className="space-y-3">
          <TipBox type="info" title="14 IELTS Reading Question Types">
            Each question type requires a slightly different strategy. Click each one to see the approach.
          </TipBox>
          {questionTypes.map(qt => {
            const isOpen = expandedQType === qt.name;
            return (
              <div key={qt.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <button
                  onClick={() => setExpandedQType(isOpen ? null : qt.name)}
                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium">
                      {qt.icon || '📋'}
                    </span>
                    <span className="font-semibold text-sm text-gray-800 dark:text-gray-100">{qt.name}</span>
                  </div>
                  <span className="text-gray-400 text-xs flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3 space-y-3">
                    {qt.description && <p className="text-sm text-gray-600 dark:text-gray-400">{qt.description}</p>}
                    {qt.strategy && (
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Strategy</div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{qt.strategy}</p>
                      </div>
                    )}
                    {qt.keyTips && qt.keyTips.length > 0 && (
                      <div>
                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Tips</div>
                        <ul className="space-y-1">
                          {qt.keyTips.map((tip: string, i: number) => (
                            <li key={i} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="flex-shrink-0 text-blue-400">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── PRACTICE TAB ───────────────────────────────────────────── */}
      {activeTab === 3 && (
        <div className="space-y-5">
          {/* Exercise selector */}
          <div className="flex gap-2 flex-wrap">
            {readingExercises.map((ex, i) => (
              <button
                key={ex.id}
                onClick={() => { setActiveExerciseIdx(i); setRevealedAnswers(new Set()); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  activeExerciseIdx === i
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>

          {exercise && (
            <>
              {/* Passage */}
              {passage && (
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-bold text-gray-900 dark:text-white">{passage.title}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${
                      passage.difficulty === 'hard' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      passage.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    }`}>{passage.difficulty}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{passage.text}</p>
                </div>
              )}

              {/* Strategy reminder */}
              {exercise.strategy && exercise.strategy.length > 0 && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3">
                  <div className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wide mb-2">Strategy for {exercise.questionType}</div>
                  <ul className="space-y-1">
                    {exercise.strategy.map((s, i) => (
                      <li key={i} className="text-sm text-blue-800 dark:text-blue-200 flex gap-2">
                        <span className="flex-shrink-0">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Questions */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Questions</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 italic">{exercise.instructions}</p>
                <div className="space-y-3">
                  {exercise.questions.map(q => {
                    const revealed = revealedAnswers.has(q.id);
                    return (
                      <div key={q.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex items-start gap-2 mb-2">
                          <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{q.id.split('-')[1] || '?'}</span>
                          <p className="text-sm text-gray-800 dark:text-gray-200">{q.questionText}</p>
                        </div>
                        {q.options && (
                          <div className="ml-7 space-y-1 mb-2">
                            {q.options.map(opt => (
                              <div key={opt} className="text-sm text-gray-600 dark:text-gray-400">• {opt}</div>
                            ))}
                          </div>
                        )}
                        {q.keyWords.length > 0 && (
                          <div className="ml-7 flex flex-wrap gap-1 mb-2">
                            {q.keyWords.map(kw => (
                              <span key={kw} className="text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-800 px-2 py-0.5 rounded-full">
                                🔑 {kw}
                              </span>
                            ))}
                          </div>
                        )}
                        {!revealed ? (
                          <button
                            onClick={() => toggleAnswer(q.id)}
                            className="ml-7 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors"
                          >
                            Reveal Answer
                          </button>
                        ) : (
                          <div className="ml-7 space-y-2">
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2">
                              <span className="text-green-500 text-xs font-bold">Answer:</span>
                              <span className="text-sm font-medium text-green-800 dark:text-green-300">{q.answer}</span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 italic">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ── BAND SCORE TAB ─────────────────────────────────────────── */}
      {activeTab === 4 && (
        <div className="space-y-4">
          <TipBox type="info" title="IELTS Reading Band Score Conversion">
            The reading test has 40 questions. Your raw score (number correct) converts to a band score on a scale of 1–9. Academic and General Training use slightly different conversion tables.
          </TipBox>
          <BandScoreTable data={bandScoreTable} />
          <TipBox type="tip" title="Score Targets">
            <ul className="space-y-1 text-sm">
              <li>• <strong>Band 6.5</strong> — get at least 27 correct out of 40</li>
              <li>• <strong>Band 7.0</strong> — get at least 30 correct out of 40</li>
              <li>• <strong>Band 7.5</strong> — get at least 33 correct out of 40</li>
              <li>• <strong>Band 8.0</strong> — get at least 35 correct out of 40</li>
            </ul>
          </TipBox>
        </div>
      )}
    </div>
  );
}
