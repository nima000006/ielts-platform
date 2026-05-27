import { useState } from 'react';
import { vocabularyItems, collocations, lessCommonVocabulary } from '../data/unit1/vocabulary';
import VocabularyCard from '../components/ui/VocabularyCard';
import Flashcard from '../components/ui/Flashcard';
import TipBox from '../components/ui/TipBox';
import { useProgress } from '../context/ProgressContext';

const tabs = ['All Words', 'Flashcards', 'Collocations', 'Upgrade Vocabulary'];

const topics = ['all', 'family', 'education', 'environment', 'general'];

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

      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${activeTab === i ? 'bg-teal-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* All Words */}
      {activeTab === 0 && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="Search words..."
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              className="flex-1 min-w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:border-teal-400"
            />
            {topics.map(t => (
              <button key={t} onClick={() => setActiveTopic(t)}
                className={`px-3 py-2 rounded-xl text-xs font-medium capitalize transition-colors ${activeTopic === t ? 'bg-teal-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{filtered.length} words found</div>
          <div className="grid gap-3">
            {filtered.map(item => <VocabularyCard key={item.id} item={item} />)}
          </div>
        </div>
      )}

      {/* Flashcards */}
      {activeTab === 1 && (
        <div className="space-y-6">
          <TipBox type="strategy" title="How to Use Flashcards">
            Study 10 cards per session. Mark cards you know — come back to the ones you don't. Repetition is key.
          </TipBox>
          {/* Topic filter */}
          <div className="flex gap-2 flex-wrap">
            {topics.map(t => (
              <button key={t} onClick={() => { setActiveTopic(t); setFlashIdx(0); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${activeTopic === t ? 'bg-teal-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {t}
              </button>
            ))}
          </div>
          {currentFlash && (
            <div>
              <div className="text-xs text-center text-gray-400 mb-3">{flashIdx + 1} / {flashcardItems.length}</div>
              <Flashcard
                front={currentFlash.word}
                back={currentFlash.definition}
                hint={currentFlash.partOfSpeech}
                onKnow={() => {
                  masterVocabulary(currentFlash.id);
                  setFlashIdx(i => Math.min(i + 1, flashcardItems.length - 1));
                }}
                onStudyMore={() => setFlashIdx(i => Math.min(i + 1, flashcardItems.length - 1))}
              />
              <div className="flex justify-center gap-3 mt-4">
                <button onClick={() => setFlashIdx(i => Math.max(i - 1, 0))} disabled={flashIdx === 0}
                  className="px-4 py-2 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 disabled:opacity-30">
                  ← Previous
                </button>
                <button onClick={() => setFlashIdx(i => Math.min(i + 1, flashcardItems.length - 1))} disabled={flashIdx === flashcardItems.length - 1}
                  className="px-4 py-2 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 disabled:opacity-30">
                  Next →
                </button>
              </div>
              <div className="mt-4 bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-xs text-gray-600 dark:text-gray-400">
                <span className="font-medium">Example:</span> {currentFlash.example}
              </div>
            </div>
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
            <div key={col.base} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-teal-600 dark:text-teal-400 text-lg">{col.base}</span>
                <span className="text-gray-400 text-xs">+ …</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {col.words.map(w => (
                  <span key={w} className="text-xs bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-800 px-2 py-1 rounded-lg">
                    {col.base} {w}
                  </span>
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
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-mono text-sm line-through opacity-60">{item.basic}</span>
                  <span className="text-gray-400">→</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.advanced.map(a => (
                    <span key={a} className="text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 px-2 py-0.5 rounded-full">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
