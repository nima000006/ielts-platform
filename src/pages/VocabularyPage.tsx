import { useState } from 'react';
import { vocabularyItems, collocations, lessCommonVocabulary } from '../data/unit1/vocabulary';
import VocabularyCard from '../components/ui/VocabularyCard';
import Flashcard from '../components/ui/Flashcard';
import TipBox from '../components/ui/TipBox';
import { useProgress } from '../context/ProgressContext';

const tabs = ['All Words', 'Flashcards', 'Collocations', 'Upgrade Vocabulary'];
const topics = ['all', 'family', 'personality', 'education', 'work', 'money', 'environment', 'general'];

export default function VocabularyPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTopic, setActiveTopic] = useState('all');
  const [searchQ, setSearchQ] = useState('');
  const [flashIdx, setFlashIdx] = useState(0);
  const { masterVocabulary } = useProgress();

  const filtered = vocabularyItems.filter(v => {
    const matchTopic = activeTopic === 'all' || v.topic === activeTopic;
    const matchSearch = !searchQ || v.word.toLowerCase().includes(searchQ.toLowerCase()) || v.definition.toLowerCase().includes(searchQ.toLowerCase());
    return matchTopic && matchSearch;
  });

  const flashcardItems = vocabularyItems.filter(v => activeTopic === 'all' || v.topic === activeTopic);
  const currentFlash = flashcardItems[flashIdx];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📚</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Vocabulary</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{vocabularyItems.length} words across all topics</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Topic filter */}
      {activeTab !== 2 && activeTab !== 3 && (
        <div className="flex gap-2 flex-wrap mb-4">
          {topics.map(t => (
            <button
              key={t}
              onClick={() => { setActiveTopic(t); setFlashIdx(0); }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize ${
                activeTopic === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* All Words */}
      {activeTab === 0 && (
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Search words or definitions..."
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400">{filtered.length} words found</p>
          {filtered.map(item => (
            <VocabularyCard key={item.id} item={item} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400 dark:text-gray-500">
              <div className="text-4xl mb-2">🔍</div>
              <p>No words found. Try a different search or topic.</p>
            </div>
          )}
        </div>
      )}

      {/* Flashcards */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <TipBox type="tip" title="How to use Flashcards">
            Tap or click the card to reveal the definition. Use the arrows to navigate. Mark words as mastered to track your progress.
          </TipBox>
          {currentFlash ? (
            <>
              <div className="text-center text-xs text-gray-400 dark:text-gray-500 mb-2">
                {flashIdx + 1} / {flashcardItems.length}
              </div>
              <Flashcard
                front={currentFlash.word}
                back={`${currentFlash.definition}

"${currentFlash.example}"`}
              />
              <div className="flex items-center justify-center gap-3 mt-4">
                <button
                  onClick={() => setFlashIdx(i => Math.max(0, i - 1))}
                  disabled={flashIdx === 0}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium disabled:opacity-40 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  ← Prev
                </button>
                <button
                  onClick={() => masterVocabulary(currentFlash.id)}
                  className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors"
                >
                  Mark Mastered
                </button>
                <button
                  onClick={() => setFlashIdx(i => Math.min(flashcardItems.length - 1, i + 1))}
                  disabled={flashIdx === flashcardItems.length - 1}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium disabled:opacity-40 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Next →
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-400 dark:text-gray-500">No words in this topic.</div>
          )}
        </div>
      )}

      {/* Collocations */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <TipBox type="info" title="Why Collocations Matter">
            Native speakers don't say "do a mistake" — they say "make a mistake". Collocations are words that naturally go together. Using them correctly raises your Lexical Resource score.
          </TipBox>
          {collocations.map(col => (
            <div key={col.baseWord} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-teal-600 dark:text-teal-400 text-lg capitalize">{col.baseWord}</span>
                <span className="text-gray-400 text-xs">+ ...</span>
              </div>
              <div className="space-y-2">
                {col.pairs.map(p => (
                  <div key={p.collocation} className="rounded-lg bg-teal-50 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800 px-3 py-2">
                    <div className="font-medium text-sm text-teal-700 dark:text-teal-300">{p.collocation}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{p.definition}</div>
                    <div className="text-xs italic text-gray-400 dark:text-gray-500 mt-0.5">e.g. {p.example}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upgrade Vocabulary */}
      {activeTab === 3 && (
        <div className="space-y-4">
          <TipBox type="tip" title="Upgrade Your Vocabulary">
            Replace simple, overused words with more sophisticated alternatives. This directly improves your Lexical Resource band score.
          </TipBox>
          {lessCommonVocabulary.map(item => (
            <div key={item.basic} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center gap-3 flex-wrap mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-mono text-sm line-through opacity-60">{item.basic}</span>
                  <span className="text-gray-400">→</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {String(item.advanced).split(' / ').map(a => (
                    <span key={a} className="text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 px-2 py-0.5 rounded-full">
                      {a.trim()}
                    </span>
                  ))}
                </div>
              </div>
              {item.example && (
                <p className="text-xs italic text-gray-400 dark:text-gray-500">{item.example}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
