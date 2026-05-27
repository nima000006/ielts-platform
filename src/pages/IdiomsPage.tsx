import { useState } from 'react';
import { idioms, phrasalVerbs } from '../data/unit1/idioms';
import Flashcard from '../components/ui/Flashcard';
import TipBox from '../components/ui/TipBox';
import { useProgress } from '../context/ProgressContext';

const tabs = ['All Idioms', 'Phrasal Verbs', 'Flashcards'];
const topics = ['all', 'money', 'family', 'education', 'environment', 'speaking', 'general'];

const difficultyColor: Record<string, string> = {
  easy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function IdiomsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeTopic, setActiveTopic] = useState('all');
  const [flashIdx, setFlashIdx] = useState(0);
  const { masterIdiom, progress } = useProgress();

  const filtered = idioms.filter(id => activeTopic === 'all' || id.topic === activeTopic);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">💬</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Idioms & Phrasal Verbs</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{idioms.length} idioms • {phrasalVerbs.length} phrasal verbs</p>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${activeTab === i ? 'bg-yellow-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* All Idioms */}
      {activeTab === 0 && (
        <div className="space-y-4">
          <TipBox type="strategy" title="Using Idioms in IELTS">
            Use 1-2 idioms per speaking answer. Make sure they sound NATURAL — forced idioms lose marks. In writing, idioms are less common; use them sparingly and accurately.
          </TipBox>
          <div className="flex gap-2 flex-wrap">
            {topics.map(t => (
              <button key={t} onClick={() => setActiveTopic(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${activeTopic === t ? 'bg-yellow-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{filtered.length} idioms</div>
          <div className="grid gap-3">
            {filtered.map(idiom => {
              const mastered = progress.idiomsMastered.includes(idiom.id);
              return (
                <div key={idiom.id} className={`bg-white dark:bg-gray-800 rounded-xl border transition-colors ${mastered ? 'border-green-300 dark:border-green-700' : 'border-gray-200 dark:border-gray-700'} p-4`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-gray-900 dark:text-white">"{idiom.phrase}"</span>
                      {idiom.difficulty && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColor[idiom.difficulty]}`}>{idiom.difficulty}</span>
                      )}
                      {idiom.topic && (
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">{idiom.topic}</span>
                      )}
                      {mastered && <span className="text-green-500 text-xs">✓ Mastered</span>}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2"><span className="font-medium">Meaning:</span> {idiom.meaning}</p>
                  <p className="text-sm italic text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2 mb-3">
                    "{idiom.example}"
                  </p>
                  <button
                    onClick={() => masterIdiom(idiom.id)}
                    className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors ${mastered ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-100'}`}>
                    {mastered ? '✓ Mastered' : 'Mark as Mastered +5pts'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Phrasal Verbs */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <TipBox type="info" title="Phrasal Verbs">
            Phrasal verbs (verb + preposition/adverb) are extremely common in IELTS speaking and are valued by examiners as they sound natural and idiomatic.
          </TipBox>
          <div className="grid gap-3">
            {phrasalVerbs.map(pv => (
              <div key={pv.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🔗</span>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-sm">to {pv.verb}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{pv.meaning}</div>
                    <div className="text-sm italic text-gray-500 dark:text-gray-400 mt-1.5 bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-1.5">
                      "{pv.example}"
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Flashcards */}
      {activeTab === 2 && (
        <div className="space-y-6">
          {/* Topic filter */}
          <div className="flex gap-2 flex-wrap">
            {topics.map(t => (
              <button key={t} onClick={() => { setActiveTopic(t); setFlashIdx(0); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${activeTopic === t ? 'bg-yellow-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="text-xs text-center text-gray-400">{flashIdx + 1} / {filtered.length}</div>
          {filtered[flashIdx] && (
            <Flashcard
              front={filtered[flashIdx].phrase}
              back={filtered[flashIdx].meaning}
              hint={filtered[flashIdx].topic}
              onKnow={() => {
                masterIdiom(filtered[flashIdx].id);
                setFlashIdx(i => Math.min(i + 1, filtered.length - 1));
              }}
              onStudyMore={() => setFlashIdx(i => Math.min(i + 1, filtered.length - 1))}
            />
          )}
          {filtered[flashIdx] && (
            <div className="mt-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-xs text-gray-600 dark:text-gray-400">
              <span className="font-medium">Example:</span> {filtered[flashIdx].example}
            </div>
          )}
          <div className="flex justify-center gap-3">
            <button onClick={() => setFlashIdx(i => Math.max(i - 1, 0))} disabled={flashIdx === 0}
              className="px-4 py-2 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 disabled:opacity-30">← Previous</button>
            <button onClick={() => setFlashIdx(i => Math.min(i + 1, filtered.length - 1))} disabled={flashIdx === filtered.length - 1}
              className="px-4 py-2 rounded-xl text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 disabled:opacity-30">Next →</button>
          </div>
        </div>
      )}
    </div>
  );
}
