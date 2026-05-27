import { useState } from 'react';
import { speakingCriteria } from '../data/unit1/speaking';
import TipBox from '../components/ui/TipBox';
import type { SpeakingCriterion } from '../types';

const criterionColors: Record<SpeakingCriterion, { bg: string; border: string; text: string; badge: string }> = {
  fluency:      { bg: 'from-blue-500 to-blue-700',   border: 'border-blue-300 dark:border-blue-700', text: 'text-blue-700 dark:text-blue-400',   badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  lexical:      { bg: 'from-green-500 to-emerald-700', border: 'border-green-300 dark:border-green-700', text: 'text-green-700 dark:text-green-400',  badge: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  grammatical:  { bg: 'from-orange-500 to-amber-700', border: 'border-orange-300 dark:border-orange-700', text: 'text-orange-700 dark:text-orange-400', badge: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
  pronunciation:{ bg: 'from-purple-500 to-violet-700', border: 'border-purple-300 dark:border-purple-700', text: 'text-purple-700 dark:text-purple-400', badge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
};

export default function SpeakingCriteriaPage() {
  const [activeCriterion, setActiveCriterion] = useState<number>(0);

  const crit = speakingCriteria[activeCriterion];
  const colors = criterionColors[crit.criterion];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">🎯</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">IELTS Speaking Criteria</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">4 equal criteria — each worth 25% of your speaking score</p>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {speakingCriteria.map((c, i) => (
          <button
            key={c.criterion}
            onClick={() => setActiveCriterion(i)}
            className={`rounded-xl p-3 text-left transition-all border-2 ${
              activeCriterion === i
                ? `bg-gradient-to-br ${criterionColors[c.criterion].bg} border-transparent text-white shadow-lg scale-105`
                : `bg-white dark:bg-gray-800 ${criterionColors[c.criterion].border} ${criterionColors[c.criterion].text}`
            }`}
          >
            <div className="font-bold text-xs mb-0.5">25%</div>
            <div className="text-xs font-medium leading-tight">{c.label}</div>
          </button>
        ))}
      </div>

      {/* Detail Card — A5 Style */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-lg">
        {/* Header */}
        <div className={`bg-gradient-to-r ${colors.bg} px-6 py-5`}>
          <div className="text-white/70 text-xs uppercase tracking-widest mb-1">IELTS Speaking Criterion</div>
          <h2 className="text-2xl font-bold text-white">{crit.label}</h2>
        </div>

        <div className="p-6 space-y-6">
          {/* Definition */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>Definition</div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{crit.definition}</p>
          </div>

          {/* What Examiner Checks */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>What the Examiner Checks</div>
            <ul className="space-y-1.5">
              {crit.whatExaminerChecks.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="flex-shrink-0">✓</span><span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Mistakes */}
          <TipBox type="mistake" title="Common Mistakes">
            <ul className="space-y-1">
              {crit.commonMistakes.map((m, i) => <li key={i}>❌ {m}</li>)}
            </ul>
          </TipBox>

          {/* Improvement Strategies */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>Improvement Strategies</div>
            <div className="space-y-2">
              {crit.improvementStrategies.map((s, i) => (
                <div key={i} className="flex items-start gap-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl px-3 py-2">
                  <span className="text-sm flex-shrink-0">💡</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Band Descriptors */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>Band Descriptors</div>
            <div className="space-y-2">
              {crit.bandDescriptors.map(bd => (
                <div key={bd.band} className="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full h-fit flex-shrink-0 ${
                    bd.band >= 8 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    bd.band >= 7 ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    bd.band >= 6 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                  }`}>Band {bd.band}</span>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{bd.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Vocabulary */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>Key Vocabulary</div>
            <div className="flex flex-wrap gap-1.5">
              {crit.keyVocabulary.map(v => (
                <span key={v} className={`text-xs px-2 py-0.5 rounded-full ${colors.badge}`}>{v}</span>
              ))}
            </div>
          </div>

          {/* Idioms */}
          <div>
            <div className={`text-xs font-semibold uppercase tracking-wider ${colors.text} mb-2`}>Useful Idioms & Collocations</div>
            <div className="flex flex-wrap gap-1.5">
              {crit.idioms.map(id => (
                <span key={id} className="text-xs bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-800 px-2 py-0.5 rounded-full italic">"{id}"</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
