import { useState } from 'react';
import { grammarLessons, irregularVerbsReference } from '../data/unit1/grammar';
import TipBox from '../components/ui/TipBox';

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Tenses:      { bg: 'bg-blue-50 dark:bg-blue-900/20',   text: 'text-blue-700 dark:text-blue-300',   border: 'border-blue-200 dark:border-blue-800' },
  Agreement:   { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-800' },
  Conditionals:{ bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800' },
  Reference:   { bg: 'bg-orange-50 dark:bg-orange-900/20', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-200 dark:border-orange-800' },
};

const tabs = ['Lessons', 'Exercises', 'Irregular Verbs'];

export default function GrammarPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [expandedRule, setExpandedRule] = useState<string | null>(null);
  const [expandedMistake, setExpandedMistake] = useState<string | null>(null);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, boolean | null>>({});
  const [verbSearch, setVerbSearch] = useState('');

  const lesson = grammarLessons[activeLessonIdx];
  const colors = categoryColors[lesson?.category] || categoryColors.Tenses;

  const filteredVerbs = irregularVerbsReference.filter(v =>
    !verbSearch || v.simple.toLowerCase().includes(verbSearch.toLowerCase()) ||
    v.past.toLowerCase().includes(verbSearch.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📐</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Grammar</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Tenses, agreement, conditionals & more</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── LESSONS TAB ─────────────────────────────────────────────── */}
      {activeTab === 0 && (
        <div className="space-y-5">
          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {grammarLessons.map((l, i) => {
              const col = categoryColors[l.category] || categoryColors.Tenses;
              return (
                <button
                  key={l.id}
                  onClick={() => setActiveLessonIdx(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    activeLessonIdx === i
                      ? `${col.bg} ${col.text} ${col.border}`
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {l.title}
                </button>
              );
            })}
          </div>

          {lesson && (
            <>
              {/* Lesson card */}
              <div className={`rounded-2xl border ${colors.border} ${colors.bg} p-5`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold uppercase tracking-widest ${colors.text}`}>{lesson.category}</span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{lesson.title}</h2>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{lesson.explanation}</p>
              </div>

              {/* Rules */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">📋 Rules</h3>
                <div className="space-y-2">
                  {lesson.rules.map((rule, idx) => {
                    const key = `${lesson.id}-rule-${idx}`;
                    const isOpen = expandedRule === key;
                    return (
                      <div key={key} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <button
                          onClick={() => setExpandedRule(isOpen ? null : key)}
                          className="w-full text-left px-4 py-3 flex items-center justify-between gap-2"
                        >
                          <span className="font-semibold text-sm text-gray-800 dark:text-gray-100">{rule.rule}</span>
                          <span className="text-gray-400 text-xs flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
                            <p className="text-sm text-gray-600 dark:text-gray-400">{rule.explanation}</p>
                            <div className="space-y-1.5">
                              {rule.examples.map((ex, ei) => (
                                <div key={ei} className="flex gap-2 items-start">
                                  <span className="text-blue-400 flex-shrink-0 text-sm mt-0.5">→</span>
                                  <span className="text-sm text-gray-700 dark:text-gray-300 italic">{ex}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Common Mistakes */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">❌ Common Mistakes</h3>
                <div className="space-y-2">
                  {lesson.commonMistakes.map((m, idx) => {
                    const key = `${lesson.id}-mistake-${idx}`;
                    const isOpen = expandedMistake === key;
                    return (
                      <button
                        key={key}
                        onClick={() => setExpandedMistake(isOpen ? null : key)}
                        className="w-full text-left bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full font-medium">✗ Wrong</span>
                          <span className="text-sm text-red-500 dark:text-red-400 line-through opacity-75">{m.incorrect}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">✓ Correct</span>
                          <span className="text-sm font-medium text-green-700 dark:text-green-300">{m.correct}</span>
                        </div>
                        {isOpen && (
                          <p className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
                            💡 {m.explanation}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tips */}
              {lesson.tips.length > 0 && (
                <TipBox type="tip" title="IELTS Grammar Tips">
                  <ul className="space-y-1.5">
                    {lesson.tips.map((tip, i) => (
                      <li key={i} className="flex gap-2 items-start text-sm">
                        <span className="flex-shrink-0">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </TipBox>
              )}
            </>
          )}
        </div>
      )}

      {/* ── EXERCISES TAB ───────────────────────────────────────────── */}
      {activeTab === 1 && (
        <div className="space-y-5">
          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {grammarLessons.map((l, i) => (
              <button
                key={l.id}
                onClick={() => setActiveLessonIdx(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                  activeLessonIdx === i
                    ? 'bg-orange-500 text-white border-orange-500'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                {l.title}
              </button>
            ))}
          </div>

          {lesson && lesson.exercises.map((ex, idx) => {
            const isAnswered = exerciseAnswers[ex.id] !== undefined;
            const isCorrect = exerciseAnswers[ex.id] === true;
            return (
              <div key={ex.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full uppercase">{ex.type.replace('-', ' ')}</span>
                  <span className="text-xs text-gray-400">Exercise {idx + 1}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{ex.instruction}</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-4">{ex.question}</p>

                {!isAnswered ? (
                  <button
                    onClick={() => setExerciseAnswers(prev => ({ ...prev, [ex.id]: true }))}
                    className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium transition-colors"
                  >
                    Reveal Answer
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3">
                      <span className="text-green-500 flex-shrink-0">✓</span>
                      <div>
                        <div className="text-xs font-semibold text-green-700 dark:text-green-400 mb-1">Answer</div>
                        <p className="text-sm font-medium text-green-800 dark:text-green-300">{ex.answer}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3">
                      <span className="text-blue-500 flex-shrink-0">💡</span>
                      <p className="text-sm text-blue-700 dark:text-blue-300">{ex.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── IRREGULAR VERBS TAB ─────────────────────────────────────── */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <TipBox type="info" title="Why Irregular Verbs Matter">
            IELTS examiners penalise errors like "goed" or "teached". Knowing these 65 irregular verbs eliminates some of the most common grammar mistakes in Writing and Speaking.
          </TipBox>

          <input
            type="text"
            placeholder="Search verbs..."
            value={verbSearch}
            onChange={e => setVerbSearch(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-3 bg-gray-50 dark:bg-gray-700 px-4 py-2.5 border-b border-gray-200 dark:border-gray-700">
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Base Form</span>
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Past Simple</span>
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Past Participle</span>
            </div>
            {filteredVerbs.map((v, idx) => (
              <div
                key={v.simple}
                className={`grid grid-cols-3 px-4 py-2.5 text-sm border-b border-gray-100 dark:border-gray-700 last:border-0 ${
                  idx % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-gray-800/50'
                }`}
              >
                <span className="font-medium text-gray-900 dark:text-white">{v.simple}</span>
                <span className="text-blue-600 dark:text-blue-400">{v.past}</span>
                <span className="text-purple-600 dark:text-purple-400">{v.participle}</span>
              </div>
            ))}
            {filteredVerbs.length === 0 && (
              <div className="text-center py-8 text-gray-400">No verbs match your search.</div>
            )}
          </div>
          <p className="text-xs text-gray-400 text-right">{filteredVerbs.length} of {irregularVerbsReference.length} verbs shown</p>
        </div>
      )}
    </div>
  );
}
