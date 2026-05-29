import { useState } from 'react';
import { useProgress } from '../../context/ProgressContext';
import type { VocabularyItem } from '../../types';

interface Props { item: VocabularyItem; }

const posColors: Record<string, string> = {
  noun: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  verb: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  adjective: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  adverb: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  phrase: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  collocation: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
};

const bandColors: Record<string, string> = {
  A2: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  B1: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300',
  B2: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  C1: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  C2: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

export default function VocabularyCard({ item }: Props) {
  const [expanded, setExpanded] = useState(false);
  const { masterVocabulary, progress } = useProgress();
  const mastered = progress.vocabularyMastered.includes(item.id);

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl border transition-all duration-200 ${
        mastered ? 'border-green-300 dark:border-green-700' : 'border-gray-200 dark:border-gray-700'
      } hover:shadow-md`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-gray-900 dark:text-white text-base">{item.word}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${posColors[item.partOfSpeech] ?? posColors.noun}`}>
                {item.partOfSpeech}
              </span>
              {item.bandLevel && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${bandColors[item.bandLevel] ?? ''}`}>
                  {item.bandLevel}
                </span>
              )}
              {mastered && <span className="text-green-500 text-sm font-medium">Mastered</span>}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.definition}</p>
          </div>
          <button
            onClick={() => setExpanded(e => !e)}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm flex-shrink-0"
          >
            {expanded ? '▲' : '▼'}
          </button>
        </div>

        <div className="mt-2 text-sm italic text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
          &quot;{item.example}&quot;
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
          {item.collocations && item.collocations.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Common Collocations</div>
              <div className="flex flex-wrap gap-1">
                {item.collocations.map(c => (
                  <span key={c} className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full">{c}</span>
                ))}
              </div>
            </div>
          )}
          {item.synonyms && item.synonyms.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Synonyms</div>
              <div className="flex flex-wrap gap-1">
                {item.synonyms.map(s => (
                  <span key={s} className="text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          )}
          {item.antonym && (
            <div>
              <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Antonym</div>
              <span className="text-xs bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 px-2 py-0.5 rounded-full">{item.antonym}</span>
            </div>
          )}
          {item.lessCommonUpgrade && (
            <div className="text-xs bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 rounded-lg px-3 py-2">
              <span className="font-semibold">Band upgrade: </span>{item.lessCommonUpgrade}
            </div>
          )}
          <button
            onClick={() => masterVocabulary(item.id)}
            className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
              mastered
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {mastered ? 'Mastered!' : 'Mark as Mastered +5pts'}
          </button>
        </div>
      )}
    </div>
  );
}
