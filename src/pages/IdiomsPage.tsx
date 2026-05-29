import { useState } from 'react';
import { idioms, phrasalVerbs, similes, proverbs } from '../data/unit1/idioms';
import { useProgress } from '../context/ProgressContext';

const tabs = [
  { label: 'Idioms', icon: '💬', count: 0 },
  { label: 'Phrasal Verbs', icon: '⚡', count: 0 },
  { label: 'Similes', icon: '🔥', count: 0 },
  { label: 'Proverbs', icon: '📜', count: 0 },
];

const topicColors: Record<string, string> = {
  money:       'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  personality: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  family:      'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  general:     'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  speaking:    'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  education:   'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  work:        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

const difficultyColors: Record<string, string> = {
  easy:   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  hard:   'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function IdiomsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [searchQ, setSearchQ] = useState('');
  const [activeTopic, setActiveTopic] = useState('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const { masterIdiom, progress } = useProgress();

  const idiomTopics = ['all', ...Array.from(new Set(idioms.map(i => i.topic || 'general')))];

  const filteredIdioms = idioms.filter(i => {
    const matchTopic = activeTopic === 'all' || i.topic === activeTopic;
    const matchSearch = !searchQ || i.phrase.toLowerCase().includes(searchQ.toLowerCase()) || i.meaning.toLowerCase().includes(searchQ.toLowerCase());
    return matchTopic && matchSearch;
  });

  const filteredPV = phrasalVerbs.filter(pv =>
    !searchQ || pv.phrase.toLowerCase().includes(searchQ.toLowerCase()) || pv.meaning.toLowerCase().includes(searchQ.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">💬</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Idioms &amp; Phrases</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {idioms.length} idioms · {phrasalVerbs.length} phrasal verbs · {similes.length} similes · {proverbs.length} proverbs
          </p>
        </div>
      </div>

      {/* IELTS Tip banner */}
      <div className="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 mb-5">
        <span className="text-xl flex-shrink-0">🎯</span>
        <div>
          <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-1">IELTS Band Score Tip</div>
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Using idioms naturally raises your <strong>Lexical Resource</strong> score. Aim to use 2–3 idioms per speaking topic — but only when they fit naturally. Forced idioms lower your score.
          </p>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search idioms, meanings, phrasal verbs..."
        value={searchQ}
        onChange={e => setSearchQ(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 mb-4"
      />

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1 mb-5 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(i)}
            className={`flex items-center gap-1.5 flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === i
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ── IDIOMS TAB ─────────────────────────────────────────────── */}
      {activeTab === 0 && (
        <div className="space-y-3">
          {/* Topic filter */}
          <div className="flex gap-2 flex-wrap">
            {idiomTopics.map(t => (
              <button
                key={t}
                onClick={() => setActiveTopic(t)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors capitalize ${
                  activeTopic === t
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">{filteredIdioms.length} idioms found</p>

          {filteredIdioms.map(idiom => {
            const mastered = progress.idiomsMastered.includes(idiom.id);
            const isOpen = expanded === idiom.id;
            return (
              <div
                key={idiom.id}
                className={`bg-white dark:bg-gray-800 rounded-xl border transition-all duration-200 ${
                  mastered ? 'border-green-300 dark:border-green-700' : 'border-gray-200 dark:border-gray-700'
                } hover:shadow-md`}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : idiom.id)}
                  className="w-full text-left p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-bold text-gray-900 dark:text-white text-sm">
                          &quot;{idiom.phrase}&quot;
                        </span>
                        {idiom.topic && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${topicColors[idiom.topic] || topicColors.general}`}>
                            {idiom.topic}
                          </span>
                        )}
                        {idiom.difficulty && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${difficultyColors[idiom.difficulty]}`}>
                            {idiom.difficulty}
                          </span>
                        )}
                        {mastered && <span className="text-green-500 text-xs font-semibold">✓ Mastered</span>}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{idiom.meaning}</p>
                    </div>
                    <span className="text-gray-400 text-xs flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3 space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Example</div>
                      <p className="text-sm italic text-gray-500 dark:text-gray-400">&quot;{idiom.example}&quot;</p>
                    </div>
                    <button
                      onClick={() => masterIdiom(idiom.id)}
                      className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
                        mastered
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                          : 'bg-amber-500 hover:bg-amber-600 text-white'
                      }`}
                    >
                      {mastered ? 'Mastered!' : 'Mark as Mastered +5pts'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── PHRASAL VERBS TAB ──────────────────────────────────────── */}
      {activeTab === 1 && (
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-3 mb-2">
            <span className="text-lg">⚡</span>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Phrasal verbs are essential for a natural-sounding IELTS answer. Verbs like <strong>cope with</strong>, <strong>build up</strong>, and <strong>carry out</strong> are high-frequency in both speaking and writing.
            </p>
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">{filteredPV.length} phrasal verbs</p>

          {filteredPV.map(pv => {
            const isOpen = expanded === pv.id;
            return (
              <div key={pv.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all">
                <button
                  onClick={() => setExpanded(isOpen ? null : pv.id)}
                  className="w-full text-left p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-bold text-gray-900 dark:text-white text-sm">to {pv.phrase}</span>
                        {pv.topic && (
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${topicColors[pv.topic] || topicColors.general}`}>
                            {pv.topic}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{pv.meaning}</p>
                    </div>
                    <span className="text-gray-400 text-xs flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Example</div>
                    <p className="text-sm italic text-gray-500 dark:text-gray-400">&quot;{pv.example}&quot;</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── SIMILES TAB ────────────────────────────────────────────── */}
      {activeTab === 2 && (
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl p-3 mb-2">
            <span className="text-lg">🔥</span>
            <p className="text-sm text-rose-800 dark:text-rose-200">
              Similes use <strong>as ... as ...</strong> or <strong>like ...</strong> to make comparisons vivid. Using them in speaking and writing demonstrates a wide range of vocabulary and fluency.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {similes.map((s, idx) => {
              const isOpen = expanded === `sim-${idx}`;
              return (
                <button
                  key={s.simile}
                  onClick={() => setExpanded(isOpen ? null : `sim-${idx}`)}
                  className="text-left bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-all"
                >
                  <div className="font-bold text-rose-600 dark:text-rose-400 text-sm mb-1">&quot;{s.simile}&quot;</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{s.meaning}</div>
                  {isOpen && (
                    <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                      <p className="text-xs italic text-gray-400 dark:text-gray-500">&quot;{s.example}&quot;</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── PROVERBS TAB ───────────────────────────────────────────── */}
      {activeTab === 3 && (
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-3 mb-2">
            <span className="text-lg">📜</span>
            <p className="text-sm text-purple-800 dark:text-purple-200">
              Proverbs demonstrate cultural knowledge and advanced language use. In IELTS Writing, starting a body paragraph with a relevant proverb can show strong Lexical Resource.
            </p>
          </div>

          {proverbs.map((p, idx) => {
            const isOpen = expanded === `prv-${idx}`;
            return (
              <div key={p.proverb} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-all">
                <button
                  onClick={() => setExpanded(isOpen ? null : `prv-${idx}`)}
                  className="w-full text-left p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-purple-700 dark:text-purple-400 text-sm mb-1">&quot;{p.proverb}&quot;</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{p.meaning}</div>
                    </div>
                    <span className="text-gray-400 text-xs flex-shrink-0">{isOpen ? '▲' : '▼'}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-700 pt-3">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">In Context</div>
                    <p className="text-sm italic text-gray-500 dark:text-gray-400">&quot;{p.example}&quot;</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
