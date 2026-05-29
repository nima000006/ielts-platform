import { useState } from 'react';
import { writingLessons, writingBandDescriptors, linkingWords } from '../data/unit1/writing';
import TipBox from '../components/ui/TipBox';

const tabs = ['Lessons', 'Templates', 'Linking Words', 'Band Descriptors'];

const taskBadge: Record<string, string> = {
  task1: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  task2: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
};

export default function WritingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [expandedStep, setExpandedStep] = useState<number | null>(0);
  const [showSample, setShowSample] = useState<'band7' | 'band8' | null>(null);
  const [showTemplate, setShowTemplate] = useState<number | null>(0);

  const lesson = writingLessons[activeLessonIdx];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">✍️</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Writing</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Task 1 &amp; Task 2 — Structure, templates &amp; band-score guidance</p>
        </div>
      </div>

      {/* Quick tips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { icon: '⏱️', label: 'Task 1', value: '20 min', sub: '150 words min' },
          { icon: '🎯', label: 'Task 2', value: '40 min', sub: '250 words min' },
          { icon: '📊', label: 'Task 2 Weight', value: '⅔', sub: 'of writing score' },
          { icon: '🔤', label: 'Paraphrase', value: 'Always', sub: 'never copy question' },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-3 text-center">
            <div className="text-xl mb-1">{item.icon}</div>
            <div className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{item.label}</div>
            <div className="text-base font-black text-gray-900 dark:text-white">{item.value}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500">{item.sub}</div>
          </div>
        ))}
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

      {/* ── LESSONS TAB ─────────────────────────────────────────────── */}
      {activeTab === 0 && (
        <div className="space-y-5">
          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {writingLessons.map((l, i) => (
              <button
                key={l.id}
                onClick={() => { setActiveLessonIdx(i); setExpandedStep(0); setShowSample(null); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  activeLessonIdx === i
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                {l.title}
              </button>
            ))}
          </div>

          {lesson && (
            <>
              {/* Lesson header */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${taskBadge[lesson.task]}`}>
                    {lesson.task === 'task1' ? 'Task 1' : 'Task 2'}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.questionType}</span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{lesson.title}</h2>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{lesson.description}</p>
              </div>

              {/* Structure steps */}
              <div>
                <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">📋 Essay Structure</h3>
                <div className="space-y-2">
                  {lesson.structure.map((step, idx) => {
                    const isOpen = expandedStep === idx;
                    return (
                      <div key={step.step} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                        <button
                          onClick={() => setExpandedStep(isOpen ? null : idx)}
                          className="w-full text-left px-4 py-3 flex items-center gap-3"
                        >
                          <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {step.step}
                          </div>
                          <span className="font-semibold text-sm text-gray-800 dark:text-gray-100 flex-1">{step.name}</span>
                          <span className="text-gray-400 text-xs">{isOpen ? '▲' : '▼'}</span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3">
                            <p className="text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
                            {step.example && (
                              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Example</div>
                                <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{step.example}</p>
                              </div>
                            )}
                            {step.linkingPhrases && step.linkingPhrases.length > 0 && (
                              <div>
                                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Useful Phrases</div>
                                <div className="flex flex-wrap gap-1.5">
                                  {step.linkingPhrases.map(phrase => (
                                    <span key={phrase} className="text-xs bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                                      {phrase}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sample essay question */}
              {lesson.sampleEssay && (
                <div>
                  <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 uppercase tracking-wide mb-3">📝 Sample Essay</h3>
                  <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-3">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide mb-1">Question</div>
                    <p className="text-sm text-amber-800 dark:text-amber-200 italic">{lesson.sampleEssay.question}</p>
                  </div>
                  <div className="flex gap-2 mb-3">
                    {(['band7', 'band8'] as const).map(band => (
                      lesson.sampleEssay[band] && (
                        <button
                          key={band}
                          onClick={() => setShowSample(showSample === band ? null : band)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            showSample === band
                              ? band === 'band8' ? 'bg-orange-500 text-white' : 'bg-yellow-500 text-white'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {band === 'band7' ? 'Band 7' : 'Band 8'} Sample
                        </button>
                      )
                    ))}
                  </div>
                  {showSample && lesson.sampleEssay[showSample] && (
                    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                        {lesson.sampleEssay[showSample]}
                      </p>
                      {lesson.sampleEssay.examinerComment && (
                        <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Examiner Note</div>
                          <p className="text-xs italic text-gray-500 dark:text-gray-400">{lesson.sampleEssay.examinerComment}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Common mistakes */}
              {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
                <TipBox type="warning" title="Common Mistakes to Avoid">
                  <ul className="space-y-1.5">
                    {lesson.commonMistakes.map((m, i) => (
                      <li key={i} className="flex gap-2 items-start text-sm">
                        <span className="flex-shrink-0 text-red-400">✗</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </TipBox>
              )}
            </>
          )}
        </div>
      )}

      {/* ── TEMPLATES TAB ───────────────────────────────────────────── */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <TipBox type="tip" title="How to Use Templates">
            Memorise the structure — not the words. The template gives you a scaffold; your own ideas and vocabulary fill it. Never write a memorised essay — examiners are trained to spot them.
          </TipBox>

          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {writingLessons.map((l, i) => (
              <button
                key={l.id}
                onClick={() => setActiveLessonIdx(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  activeLessonIdx === i
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-transparent'
                }`}
              >
                {l.title}
              </button>
            ))}
          </div>

          {lesson && lesson.templates.map((tpl, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => setShowTemplate(showTemplate === idx ? null : idx)}
                className="w-full text-left px-5 py-4 flex items-center justify-between"
              >
                <span className="font-semibold text-sm text-gray-900 dark:text-white">{tpl.name}</span>
                <span className="text-gray-400 text-xs">{showTemplate === idx ? '▲' : '▼'}</span>
              </button>
              {showTemplate === idx && (
                <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-4 space-y-3">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono leading-relaxed text-xs">{tpl.template}</pre>
                  </div>
                  {tpl.notes && (
                    <div className="flex gap-2 items-start text-xs text-gray-500 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                      <span>📌</span>
                      <span>{tpl.notes}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── LINKING WORDS TAB ───────────────────────────────────────── */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <TipBox type="info" title="Using Linking Words Correctly">
            Overusing "Furthermore" and "Moreover" at the start of every sentence looks formulaic. Vary your linking devices — use pronouns, relative clauses, and subordinators too.
          </TipBox>
          {linkingWords.map(cat => (
            <div key={cat.category} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200 mb-3 capitalize">{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.words.map(word => (
                  <span key={word} className="text-xs bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-800 px-2.5 py-1 rounded-full font-medium">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── BAND DESCRIPTORS TAB ────────────────────────────────────── */}
      {activeTab === 3 && (
        <div className="space-y-4">
          <TipBox type="info" title="The 4 Writing Criteria">
            Your IELTS Writing score is based on: Task Achievement/Response (25%), Coherence &amp; Cohesion (25%), Lexical Resource (25%), and Grammatical Range &amp; Accuracy (25%).
          </TipBox>
          <div className="space-y-3">
            {writingBandDescriptors.map(desc => (
              <div key={desc.criterion} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">{desc.criterion}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[{band: 'Band 9', text: desc.band9, color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200'},
                    {band: 'Band 8', text: desc.band8, color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200'},
                    {band: 'Band 7', text: desc.band7, color: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200'},
                    ...(desc.band6 ? [{band: 'Band 6', text: desc.band6, color: 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200'}] : [])
                  ].map(b => (
                    <div key={b.band} className={"rounded-xl border p-3 " + b.color}>
                      <div className="text-xs font-bold mb-1 opacity-70">{b.band}</div>
                      <p className="text-xs leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
