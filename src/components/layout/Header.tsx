import { useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const routeTitles: Record<string, { title: string; emoji: string; subtitle: string }> = {
  '/': { title: 'Dashboard', emoji: '🏠', subtitle: 'Your learning overview' },
  '/vocabulary': { title: 'Vocabulary', emoji: '📚', subtitle: 'Master IELTS word bank' },
  '/idioms': { title: 'Idioms & Phrases', emoji: '💬', subtitle: 'Natural language building blocks' },
  '/speaking-criteria': { title: 'Speaking Criteria', emoji: '🎯', subtitle: 'Band score breakdown' },
};

const sectionSubtitles: Record<string, { emoji: string; subtitle: string }> = {
  speaking:   { emoji: '🎤', subtitle: 'Part 1, 2 & 3 practice' },
  reading:    { emoji: '📖', subtitle: 'Skimming, scanning & strategies' },
  listening:  { emoji: '🎧', subtitle: 'All 4 sections covered' },
  writing:    { emoji: '✍️', subtitle: 'Task 1 & Task 2 mastery' },
  grammar:    { emoji: '📐', subtitle: 'Rules, tenses & structures' },
  vocabulary: { emoji: '📚', subtitle: 'Unit vocabulary bank' },
  idioms:     { emoji: '💬', subtitle: 'Idioms, phrasal verbs & similes' },
};

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // Derive title from path
  const pathParts = location.pathname.split('/').filter(Boolean);
  let info = routeTitles[location.pathname];

  if (!info && pathParts[0] === 'unit' && pathParts[2]) {
    const section = pathParts[2];
    const meta = sectionSubtitles[section];
    if (meta) {
      info = {
        title: section.charAt(0).toUpperCase() + section.slice(1),
        emoji: meta.emoji,
        subtitle: meta.subtitle,
      };
    }
  }

  if (!info) {
    info = { title: 'IELTS Master', emoji: '🎓', subtitle: 'Learning Platform' };
  }

  return (
    <header className="flex-shrink-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center px-4 gap-3 z-20">
      {/* Hamburger - mobile only */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
        aria-label="Open menu"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Title */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xl flex-shrink-0">{info.emoji}</span>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-gray-900 dark:text-white leading-tight truncate">{info.title}</h1>
            <p className="text-xs text-gray-400 dark:text-gray-500 leading-tight hidden sm:block truncate">{info.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 000 10A5 5 0 0012 7z" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* Avatar placeholder */}
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
          IE
        </div>
      </div>
    </header>
  );
}
