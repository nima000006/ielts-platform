import { useState } from 'react';
import { speakingCriteria } from '../data/unit1/speaking';
import type { SpeakingCriterion } from '../types';

const criterionMeta: Record<SpeakingCriterion, { icon: string; color: string; bg: string; border: string; gradient: string }> = {
  fluency:      { icon: '🌊', color: 'text-blue-700 dark:text-blue-300',    bg: 'bg-blue-50 dark:bg-blue-900/20',    border: 'border-blue-200 dark:border-blue-800',   gradient: 'from-blue-400 to-cyan-500' },
  lexical:      { icon: '📚', color: 'text-emerald-700 dark:text-emerald-300', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800', gradient: 'from-emerald-400 to-teal-500' },
  grammatical:  { icon: '📐', color: 'text-purple-700 dark:text-purple-300', bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800', gradient: 'from-purple-400 to-indigo-500' },
  pronunciation:{ icon: '🎙️', color: 'text-rose-700 dark:text-rose-300',    bg: 'bg-rose-50 dark:bg-rose-900/20',    border: 'border-rose-200 dark:border-rose-800',   gradient: 'from-rose-400 to-pink-500' },
};

const bandColors: Record<number, string> = {
  9: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  8: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  7: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
  6: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  5: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
};

export default function SpeakingCriteriaPage() {
  const [activeCriterion, setActiveCriterion] = useState<SpeakingCriterion>('fluency');
  const [activeSection, setActiveSection] = useState<'overview' | 'bands' | 'vocabulary' | 'mistakes' | 'strategies'>('overview');

  const crit = speakingCriteria.find(c => c.criterion === activeCriterion);
  const meta = criterionMeta[activeCriterion];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">🎯</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Speaking Criteria</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">The 4 criteria your examiner assesses — each worth 25%</p>
        </div>
      </div>

      {/* Overview cards — the 4 criteria */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {speakingCriteria.map(c => {
          const m = criterionMeta[c.criterion];
          const isActive = activeCriterion === c.criterion;
          return (
            <button
              key={c.criterion}
              onClick={() => { setActiveCriterion(c.criterion); setActiveSection('overview'); }}
              className={`rounded-2xl border p-3 text-center transition-all duration-200 ${
                isActive
                  ? `${m.bg} ${m.border} shadow-md`
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-sm'
              }`}
            >
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-lg shadow-sm mx-auto mb-2`}>
                {m.icon}
              </div>
              <div className={`text-xs font-bold leading-tight ${isActive ? m.color : 'text-gray-700 dark:text-gray-300'}`}>
                {c.label}
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">25%</div>
            </button>
          );
        })}
      </div>

      {crit && (
        <>
          {/* Section navigation */}
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
            {(['overview', 'bands', 'vocabulary', 'mistakes', 'strategies'] as const).map(sec => (
              <button
                key={sec}
                onClick={() => setActiveSection(sec)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  activeSection === sec
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
              >
                {sec === 'overview' ? '📋 Overview' :
                 sec === 'bands' ? '🏆 Band Scores' :
                 sec === 'vocabulary' ? '📚 Key Vocab' :
                 sec === 'mistakes' ? '❌ Mistakes' : '💡 Strategies'}
              </button>
            ))}
          </div>

          {/* ── OVERVIEW ───────────────────────────────────────────── */}
          {activeSection === 'overview' && (
            <div className="space-y-4">
              <div className={`rounded-2xl border ${meta.border} ${meta.bg} p-5`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-xl shadow-sm`}>
                    {meta.icon}
                  </div>
                  <div>
                    <h2 className={`text-lg font-bold ${meta.color}`}>{crit.label}</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">25% of your Speaking score</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{crit.definition}</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">What the Examiner Checks</h3>
                <ul className="space-y-2">
                  {crit.whatExaminerChecks.map((item, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-sm text-gray-700 dark:text-gray-300">
                      <span className={`w-5 h-5 rounded-full bg-gradient-to-br ${meta.gradient} text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5`}>{i+1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {crit.idioms && crit.idioms.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
                  <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">Useful Idioms &amp; Expressions</h3>
                  <div className="flex flex-wrap gap-2">
                    {crit.idioms.map(idiom => (
                      <span key={idiom} className={`text-xs px-3 py-1.5 rounded-full border font-medium ${meta.border} ${meta.color} ${meta.bg}`}>
                        &quot;{idiom}&quot;
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── BAND SCORES ────────────────────────────────────────── */}
          {activeSection === 'bands' && (
            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 mb-2">
                <span className="text-lg">🎯</span>
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  Most university requirements are <strong>Band 6.5–7.0</strong>. Aim for consistent Band 7 performance across all four criteria.
                </p>
              </div>
              {crit.bandDescriptors.map(bd => (
                <div key={bd.band} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-sm font-black px-3 py-1 rounded-full ${bandColors[bd.band] || bandColors[5]}`}>
                      Band {bd.band}
                    </span>
                    {bd.band === 9 && <span className="text-xs text-gray-400">Expert user</span>}
                    {bd.band === 8 && <span className="text-xs text-gray-400">Very good</span>}
                    {bd.band === 7 && <span className="text-xs text-gray-400">Good user — target level</span>}
                    {bd.band === 6 && <span className="text-xs text-gray-400">Competent</span>}
                    {bd.band === 5 && <span className="text-xs text-gray-400">Modest</span>}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{bd.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* ── KEY VOCABULARY ─────────────────────────────────────── */}
          {activeSection === 'vocabulary' && (
            <div className="space-y-3">
              <div className={`rounded-xl border ${meta.border} ${meta.bg} p-3 mb-2`}>
                <p className={`text-sm font-medium ${meta.color}`}>
                  Using these words and phrases correctly will directly demonstrate your {crit.label} to the examiner.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {crit.keyVocabulary.map(word => (
                  <span key={word} className="text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-xl font-medium hover:shadow-sm transition-all">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* ── COMMON MISTAKES ────────────────────────────────────── */}
          {activeSection === 'mistakes' && (
            <div className="space-y-3">
              {crit.commonMistakes.map((mistake, i) => (
                <div key={i} className="flex gap-3 items-start bg-white dark:bg-gray-800 rounded-xl border border-red-100 dark:border-red-900/50 p-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">✗</div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{mistake}</p>
                </div>
              ))}
            </div>
          )}

          {/* ── IMPROVEMENT STRATEGIES ─────────────────────────────── */}
          {activeSection === 'strategies' && (
            <div className="space-y-3">
              {crit.improvementStrategies.map((strategy, i) => (
                <div key={i} className={`flex gap-3 items-start rounded-xl border ${meta.border} ${meta.bg} p-4`}>
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${meta.gradient} text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5`}>{i+1}</div>
                  <p className={`text-sm ${meta.color}`}>{strategy}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
