interface TipBoxProps {
  type?: 'tip' | 'warning' | 'info' | 'strategy' | 'mistake';
  title?: string;
  children: React.ReactNode;
}

const styles = {
  tip:      { bg: 'bg-green-50 dark:bg-green-900/20',   border: 'border-green-300 dark:border-green-700',   icon: '💡', titleColor: 'text-green-800 dark:text-green-300' },
  warning:  { bg: 'bg-amber-50 dark:bg-amber-900/20',   border: 'border-amber-300 dark:border-amber-700',   icon: '⚠️', titleColor: 'text-amber-800 dark:text-amber-300' },
  info:     { bg: 'bg-blue-50 dark:bg-blue-900/20',     border: 'border-blue-300 dark:border-blue-700',     icon: 'ℹ️', titleColor: 'text-blue-800 dark:text-blue-300' },
  strategy: { bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-300 dark:border-purple-700', icon: '🎯', titleColor: 'text-purple-800 dark:text-purple-300' },
  mistake:  { bg: 'bg-red-50 dark:bg-red-900/20',       border: 'border-red-300 dark:border-red-700',       icon: '❌', titleColor: 'text-red-800 dark:text-red-300' },
};

export default function TipBox({ type = 'tip', title, children }: TipBoxProps) {
  const s = styles[type];
  return (
    <div className={`${s.bg} ${s.border} border rounded-xl p-4 my-3`}>
      <div className={`flex items-center gap-2 font-semibold text-sm mb-1 ${s.titleColor}`}>
        <span>{s.icon}</span>
        <span>{title || type.charAt(0).toUpperCase() + type.slice(1)}</span>
      </div>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
    </div>
  );
}
