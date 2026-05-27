interface BandRow { rawScore: string; bandScore: number; }

export default function BandScoreTable({ data }: { data: BandRow[] }) {
  const getBandColor = (band: number) => {
    if (band >= 8) return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
    if (band >= 7) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
    if (band >= 6) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
    if (band >= 5) return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
    return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <th className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-300">Raw Score</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-300">Band Score</th>
            <th className="text-left px-4 py-3 font-semibold text-gray-600 dark:text-gray-300">Level</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.rawScore} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <td className="px-4 py-2.5 font-medium text-gray-800 dark:text-gray-200">{row.rawScore}</td>
              <td className="px-4 py-2.5">
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${getBandColor(row.bandScore)}`}>
                  Band {row.bandScore}
                </span>
              </td>
              <td className="px-4 py-2.5 text-gray-500 dark:text-gray-400 text-xs">
                {row.bandScore >= 8 ? '🏆 Expert' : row.bandScore >= 7 ? '⭐ Good' : row.bandScore >= 6 ? '📈 Competent' : row.bandScore >= 5 ? '📚 Modest' : '🌱 Limited'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
