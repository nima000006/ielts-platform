import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { units } from '../data/units';
import { vocabularyItems } from '../data/unit1/vocabulary';
import { idioms } from '../data/unit1/idioms';
import type { SectionType } from '../types';

const sectionMeta: Record<SectionType, { icon: string; color: string; gradient: string; description: string }> = {
  speaking:   { icon: '🎤', color: 'text-rose-600',   gradient: 'from-rose-400 to-pink-500',     description: 'Part 1, 2 & 3 topics with sample answers' },
  reading:    { icon: '📖', color: 'text-blue-600',   gradient: 'from-blue-400 to-cyan-500',     description: 'Skimming, scanning & question types' },
  listening:  { icon: '🎧', color: 'text-purple-600', gradient: 'from-violet-400 to-purple-500', description: 'All 4 sections with strategies' },
  writing:    { icon: '✍️', color: 'text-emerald-600', gradient: 'from-emerald-400 to-teal-500', description: 'Task 1 & Task 2 with templates' },
  grammar:    { icon: '📐', color: 'text-orange-600', gradient: 'from-orange-400 to-amber-500',  description: 'Tenses, SVA, conditionals & more' },
  vocabulary: { icon: '📚', color: 'text-teal-600',   gradient: 'from-teal-400 to-cyan-500',     description: 'Band-scored words with collocations' },
  idioms:     { icon: '💬', color: 'text-amber-600',  gradient: 'from-amber-400 to-yellow-500',  description: 'Idioms, phrasal verbs & similes' },
};

const tips = [
  'Use collocations naturally — say "make a decision", not "do a decision".',
  'In Speaking Part 2, spend 1 minute planning before you talk.',
  'The IELTS examiner notes 5 key things: your vocabulary, grammar, fluency, coherence, and pronunciation.',
  'In Reading, always read the questions before the passage to know what to scan for.',
  'Band 7+ essays require complex sentences AND a range of vocabulary.',
  'Paraphrase the question in your Writing Task 2 introduction — never copy it word-for-word.',
  'Use hesitation fillers naturally: "That is a good question..." or "Let me think about that..."',
];

const dailyTip = tips[new Date().getDate() % tips.length];

export default function Dashboard() {
  const { progress } = useProgress();
  const totalWords = vocabularyItems.length;
  const totalIdioms = idioms.length;
  const masteredWords = progress.vocabularyMastered.length;
  const masteredIdioms = progress.idiomsMastered.length;
  const vocabPct = Math.round((masteredWords / totalWords) * 100);
  const idiomPct = Math.round((masteredIdioms / totalIdioms) * 100);

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto space-y-6 pb-8">

      {/* Welcome banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl p-5 md:p-6 text-white shadow-xl shadow-blue-500/20">
        <div className="relative z-10">
          <div className="text-sm font-medium text-blue-200 mb-1">Welcome back 👋</div>
          <h1 className="text-2xl md:text-3xl font-black mb-2">IELTS Master</h1>
          <p className="text-sm text-blue-100 mb-4 max-w-md">Your personal IELTS learning platform. Track progress, build vocabulary, and master every section.</p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/unit/unit1/speaking"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
            >
              🎤 Continue Speaking
            </Link>
            <Link
              to="/vocabulary"
              className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 text-sm font-semibold px-4 py-2 rounded-xl transition-colors"
            >
              📚 Study Vocabulary
            </Link>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
        <div className="absolute -right-4 -bottom-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Points', value: progress.totalPoints, icon: '🏆', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
          { label: 'Day Streak', value: progress.streakDays, icon: '🔥', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
          { label: 'Words Mastered', value: `${masteredWords}/${totalWords}`, icon: '📚', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/20' },
          { label: 'Lessons Done', value: progress.completedLessons.length, icon: '✅', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 border border-gray-100 dark:border-gray-800`}>
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className={`text-xl font-black ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Daily tip */}
      <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
        <div className="text-2xl flex-shrink-0">💡</div>
        <div>
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-1">Daily IELTS Tip</div>
          <p className="text-sm text-amber-800 dark:text-amber-200">{dailyTip}</p>
        </div>
      </div>

      {/* Progress bars */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">📚</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Vocabulary Progress</span>
            </div>
            <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{vocabPct}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full transition-all duration-700" style={{ width: `${vocabPct}%` }} />
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">{masteredWords} of {totalWords} words mastered</div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">💬</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Idioms Progress</span>
            </div>
            <span className="text-sm font-bold text-amber-600 dark:text-amber-400">{idiomPct}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-700" style={{ width: `${idiomPct}%` }} />
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">{masteredIdioms} of {totalIdioms} idioms mastered</div>
        </div>
      </div>

      {/* Units */}
      <div>
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Course Units</h2>
        <div className="space-y-3">
          {units.map(unit => (
            <div key={unit.id} className={`bg-white dark:bg-gray-900 rounded-2xl border ${unit.isUnlocked ? 'border-gray-200 dark:border-gray-800' : 'border-dashed border-gray-200 dark:border-gray-700 opacity-60'} overflow-hidden`}>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Unit {unit.number}</span>
                      {!unit.isUnlocked && <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full">🔒 Locked</span>}
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base">{unit.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{unit.description}</p>
                  </div>
                  {unit.isUnlocked && (
                    <div className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-full font-semibold flex-shrink-0">
                      Active
                    </div>
                  )}
                </div>

                {unit.isUnlocked && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2">
                    {unit.sections.map(section => {
                      const meta = sectionMeta[section];
                      return (
                        <Link
                          key={section}
                          to={`/unit/${unit.id}/${section}`}
                          className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                        >
                          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-150`}>
                            <span className="text-base">{meta.icon}</span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400 capitalize font-medium text-center leading-tight">{section}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick reference links */}
      <div>
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Quick Reference</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { to: '/vocabulary', icon: '📚', label: 'All Vocabulary', desc: `${totalWords} IELTS words`, gradient: 'from-teal-400 to-cyan-500' },
            { to: '/idioms', icon: '💬', label: 'All Idioms', desc: `${totalIdioms} idioms & phrases`, gradient: 'from-amber-400 to-yellow-500' },
            { to: '/speaking-criteria', icon: '🎯', label: 'Speaking Criteria', desc: '4 band descriptors', gradient: 'from-rose-400 to-pink-500' },
          ].map(card => (
            <Link
              key={card.to}
              to={card.to}
              className="flex items-center gap-3 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 hover:shadow-md dark:hover:shadow-black/20 transition-all duration-200 group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform duration-150 flex-shrink-0`}>
                {card.icon}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{card.label}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{card.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
