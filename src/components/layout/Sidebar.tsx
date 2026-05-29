import { NavLink } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';
import { units } from '../../data/units';
import type { SectionType } from '../../types';

const sectionMeta: Record<SectionType, { icon: string; color: string; bg: string }> = {
  speaking:   { icon: '🎤', color: 'text-rose-600 dark:text-rose-400',   bg: 'bg-rose-50 dark:bg-rose-900/30' },
  reading:    { icon: '📖', color: 'text-blue-600 dark:text-blue-400',   bg: 'bg-blue-50 dark:bg-blue-900/30' },
  listening:  { icon: '🎧', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/30' },
  writing:    { icon: '✍️', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/30' },
  grammar:    { icon: '📐', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/30' },
  vocabulary: { icon: '📚', color: 'text-teal-600 dark:text-teal-400',   bg: 'bg-teal-50 dark:bg-teal-900/30' },
  idioms:     { icon: '💬', color: 'text-amber-600 dark:text-amber-400',  bg: 'bg-amber-50 dark:bg-amber-900/30' },
};

interface SidebarProps { onClose?: () => void; }

export default function Sidebar({ onClose }: SidebarProps) {
  const { progress } = useProgress();

  return (
    <aside className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 w-64 flex-shrink-0">

      {/* Brand */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 flex-shrink-0">
          <span className="text-white font-black text-sm">IE</span>
        </div>
        <div className="min-w-0">
          <div className="font-bold text-gray-900 dark:text-white text-sm leading-tight">IELTS Master</div>
          <div className="text-xs text-gray-400 dark:text-gray-500 leading-tight">Learning Platform</div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
            aria-label="Close menu"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Stats card */}
      <div className="mx-3 mt-4 flex-shrink-0">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 text-white shadow-lg shadow-blue-500/25">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs text-blue-100 font-medium uppercase tracking-wide">Your Progress</div>
              <div className="text-2xl font-black mt-0.5">{progress.totalPoints}<span className="text-sm font-medium ml-1 text-blue-200">pts</span></div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-2xl">🏆</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/15 rounded-lg px-2.5 py-1">
              <span className="text-sm">🔥</span>
              <span className="text-xs font-semibold">{progress.streakDays} day streak</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 rounded-lg px-2.5 py-1">
              <span className="text-sm">✓</span>
              <span className="text-xs font-semibold">{progress.completedLessons.length} done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <NavLink
          to="/"
          end
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
            }`
          }
        >
          <span className="text-lg">🏠</span>
          <span>Dashboard</span>
        </NavLink>

        {units.map(unit => (
          <div key={unit.id} className="pt-3">
            <div className="flex items-center gap-2 px-3 mb-2">
              <span className={`text-xs font-bold uppercase tracking-widest ${unit.isUnlocked ? 'text-gray-400 dark:text-gray-500' : 'text-gray-300 dark:text-gray-600'}`}>
                {unit.title}
              </span>
              {!unit.isUnlocked && (
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 px-1.5 py-0.5 rounded-md">🔒</span>
              )}
            </div>

            {unit.isUnlocked && (
              <div className="space-y-0.5">
                {unit.sections.map(section => {
                  const meta = sectionMeta[section];
                  return (
                    <NavLink
                      key={section}
                      to={`/unit/${unit.id}/${section}`}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                          isActive
                            ? `${meta.bg} ${meta.color} font-semibold`
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                        }`
                      }
                    >
                      <span className="text-base w-5 text-center flex-shrink-0">{meta.icon}</span>
                      <span className="capitalize">{section}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        ))}

        {/* Global pages */}
        <div className="pt-4 mt-2 border-t border-gray-100 dark:border-gray-800 space-y-0.5">
          <div className="px-3 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">Reference</span>
          </div>
          {[
            { to: '/vocabulary', icon: '📚', label: 'All Vocabulary', color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-900/30' },
            { to: '/idioms', icon: '💬', label: 'All Idioms', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/30' },
            { to: '/speaking-criteria', icon: '🎯', label: 'Speaking Criteria', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/30' },
          ].map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 ${
                  isActive
                    ? `${link.bg} ${link.color} font-semibold`
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                }`
              }
            >
              <span className="text-base w-5 text-center flex-shrink-0">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800 flex-shrink-0">
        <div className="text-xs text-gray-400 dark:text-gray-600 text-center">
          IELTS Master &copy; 2025
        </div>
      </div>
    </aside>
  );
}
