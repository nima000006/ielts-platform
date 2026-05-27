import { NavLink, useParams } from 'react-router-dom';
import { useProgress } from '../../context/ProgressContext';
import { units } from '../../data/units';
import type { SectionType } from '../../types';

const sectionIcons: Record<SectionType, string> = {
  speaking: '🎤',
  reading: '📖',
  listening: '🎧',
  writing: '✍️',
  grammar: '📐',
  vocabulary: '📚',
  idioms: '💬',
};

const sectionColors: Record<SectionType, string> = {
  speaking: 'text-rose-500',
  reading: 'text-blue-500',
  listening: 'text-purple-500',
  writing: 'text-green-500',
  grammar: 'text-orange-500',
  vocabulary: 'text-teal-500',
  idioms: 'text-yellow-500',
};

interface SidebarProps { onClose?: () => void; }

export default function Sidebar({ onClose }: SidebarProps) {
  const { unitId } = useParams();
  const { progress } = useProgress();
  const activeUnit = units.find(u => u.id === unitId) || units[0];

  return (
    <aside className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 w-64 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-200 dark:border-gray-700">
        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">I</div>
        <div>
          <div className="font-bold text-gray-900 dark:text-white text-sm">IELTS Master</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Learning Platform</div>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl">✕</button>
        )}
      </div>

      {/* Points */}
      <div className="mx-4 mt-4 mb-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-3 border border-blue-100 dark:border-blue-800">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Points</div>
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{progress.totalPoints} <span className="text-sm font-normal text-gray-500">pts</span></div>
        <div className="text-xs text-gray-400 mt-1">🔥 {progress.streakDays} day streak</div>
      </div>

      {/* Dashboard Link */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium mb-1 transition-colors ${isActive ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`
          }
        >
          🏠 Dashboard
        </NavLink>

        {/* Units */}
        {units.map(unit => (
          <div key={unit.id} className="mt-4">
            <div className="px-3 mb-1">
              <span className={`text-xs font-semibold uppercase tracking-wider ${unit.isUnlocked ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300 dark:text-gray-600'}`}>
                {unit.title}
              </span>
              {!unit.isUnlocked && <span className="ml-1 text-xs">🔒</span>}
            </div>
            {unit.isUnlocked && (
              <div className="space-y-0.5">
                {unit.sections.map(section => (
                  <NavLink
                    key={section}
                    to={`/unit/${unit.id}/${section}`}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`
                    }
                  >
                    <span className="text-base">{sectionIcons[section]}</span>
                    <span className="capitalize">{section}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Extra links */}
        <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4 space-y-0.5">
          <NavLink
            to="/vocabulary"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`
            }
          >
            📚 All Vocabulary
          </NavLink>
          <NavLink
            to="/idioms"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`
            }
          >
            💬 All Idioms
          </NavLink>
          <NavLink
            to="/speaking-criteria"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`
            }
          >
            🎯 Speaking Criteria
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}
