import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { units } from '../data/units';
import type { SectionType } from '../types';

const sectionMeta: Record<SectionType, { icon: string; color: string; desc: string }> = {
  speaking: { icon: '🎤', color: 'from-rose-400 to-pink-600', desc: 'Criteria, topics & sample answers' },
  reading:  { icon: '📖', color: 'from-blue-400 to-blue-600', desc: 'Skimming, scanning & question types' },
  listening:{ icon: '🎧', color: 'from-purple-400 to-purple-600', desc: 'Strategies, transcripts & exercises' },
  writing:  { icon: '✍️', color: 'from-green-400 to-emerald-600', desc: 'Essays, templates & band descriptors' },
  grammar:  { icon: '📐', color: 'from-orange-400 to-amber-600', desc: 'Rules, examples & exercises' },
  vocabulary:{ icon: '📚', color: 'from-teal-400 to-cyan-600', desc: 'Words, collocations & flashcards' },
  idioms:   { icon: '💬', color: 'from-yellow-400 to-yellow-600', desc: 'Idioms & phrasal verbs' },
};

const stats = [
  { label: 'Vocabulary', icon: '📚', path: '/vocabulary' },
  { label: 'Idioms', icon: '💬', path: '/idioms' },
  { label: 'Speaking Criteria', icon: '🎯', path: '/speaking-criteria' },
];

export default function Dashboard() {
  const { progress } = useProgress();
  const unit1 = units[0];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-6 text-white">
        <div className="text-2xl font-bold mb-1">Welcome to IELTS Master 🎓</div>
        <p className="text-blue-100 text-sm mb-4">Your complete offline IELTS preparation platform. Study, practice, and achieve your target band score.</p>
        <div className="flex flex-wrap gap-4">
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
            <div className="text-2xl font-bold">{progress.totalPoints}</div>
            <div className="text-xs text-blue-100">Points Earned</div>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
            <div className="text-2xl font-bold">{progress.completedLessons.length}</div>
            <div className="text-xs text-blue-100">Lessons Done</div>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
            <div className="text-2xl font-bold">{progress.vocabularyMastered.length}</div>
            <div className="text-xs text-blue-100">Words Mastered</div>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
            <div className="text-2xl font-bold">{progress.idiomsMastered.length}</div>
            <div className="text-xs text-blue-100">Idioms Mastered</div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {stats.map(s => (
            <Link key={s.path} to={s.path} className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 hover:shadow-md transition-shadow">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-medium text-gray-800 dark:text-gray-200 text-sm">{s.label}</span>
              <span className="ml-auto text-gray-400">→</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Units */}
      <div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Course Units</h2>
        <div className="space-y-4">
          {units.map(unit => (
            <div key={unit.id} className={`bg-white dark:bg-gray-800 border rounded-2xl overflow-hidden ${unit.isUnlocked ? 'border-gray-200 dark:border-gray-700' : 'border-gray-100 dark:border-gray-800 opacity-60'}`}>
              <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 dark:text-white">{unit.title}: {unit.description}</span>
                    {!unit.isUnlocked && <span className="text-gray-400 text-sm">🔒 Coming Soon</span>}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{unit.topic}</p>
                </div>
              </div>
              {unit.isUnlocked && (
                <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {unit.sections.map(section => {
                    const meta = sectionMeta[section];
                    return (
                      <Link
                        key={section}
                        to={`/unit/${unit.id}/${section}`}
                        className="group flex flex-col items-center gap-1 p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-sm transition-all text-center"
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform`}>
                          {meta.icon}
                        </div>
                        <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 capitalize">{section}</div>
                        <div className="text-xs text-gray-400 leading-tight hidden sm:block">{meta.desc}</div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* IELTS Info */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-5">
        <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">📋 IELTS Test Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div>
            <div className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Academic Module</div>
            <ul className="space-y-1">
              <li>📖 Reading: 60 min — 40 questions — 3 passages</li>
              <li>🎧 Listening: 30+10 min — 40 questions — 4 sections</li>
              <li>✍️ Writing: 60 min — Task 1 (150w) + Task 2 (250w)</li>
              <li>🎤 Speaking: 11-14 min — 3 parts — face to face</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Band Score Guide</div>
            <ul className="space-y-1">
              <li>🏆 Band 9 — Expert user</li>
              <li>⭐ Band 8 — Very good user</li>
              <li>📈 Band 7 — Good user</li>
              <li>📚 Band 6 — Competent user</li>
              <li>🌱 Band 5 — Modest user</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
