import { useState } from 'react';
import { writingLessons, writingBandDescriptors, linkingWords } from '../data/unit1/writing';
import TipBox from '../components/ui/TipBox';
import QuizComponent from '../components/ui/QuizComponent';
import type { QuizQuestion } from '../types';

const tabs = ['Lessons', 'Templates', 'Linking Words', 'Sample Essays', 'Band Descriptors', 'Quiz'];

const quizQuestions: QuizQuestion[] = [
  { id: 'wq1', type: 'multiple-choice', question: 'Task 2 requires a minimum of how many words?', options: [{ id: 'A', text: '150 words' }, { id: 'B', text: '200 words' }, { id: 'C', text: '250 words' }, { id: 'D', text: '300 words' }], correctAnswer: 'C', explanation: 'IELTS Writing Task 2 requires a minimum of 250 words. Task 1 requires 150 words.' },
  { id: 'wq2', type: 'multiple-choice', question: 'Which linking word introduces a CONTRAST?', options: [{ id: 'A', text: 'Furthermore' }, { id: 'B', text: 'Therefore' }, { id: 'C', text: 'Nevertheless' }, { id: 'D', text: 'Similarly' }], correctAnswer: 'C', explanation: '"Nevertheless" introduces a contrast or concession. "Furthermore" adds information; "Therefore" shows result; "Similarly" compares.' },
  { id: 'wq3', type: 'multiple-choice', question: 'In an opinion essay, your thesis statement should appear in the:', options: [{ id: 'A', text: 'Second body paragraph' }, { id: 'B', text: 'Conclusion only' }, { id: 'C', text: 'Introduction AND conclusion' }, { id: 'D', text: 'First body paragraph' }], correctAnswer: 'C', explanation: 'Your opinion (thesis) must be clear in BOTH the introduction and the conclusion. This ensures clarity and coherence.' },
  { id: 'wq4', type: 'multiple-choice', question: 'Which of the following is a COMMON MISTAKE in IELTS writing?', options: [{ id: 'A', text: 'Using linking words' }, { id: 'B', text: 'Including specific examples' }, { id: 'C', text: 'Copying the question word-for-word in the introduction' }, { id: 'D', text: 'Writing four paragraphs' }], correctAnswer: 'C', explanation: 'Copying the question is penalised. You must PARAPHRASE the question in your own words in the introduction.' },
  { id: 'wq5', type: 'multiple-choice', question: 'Task 2 is worth _____ than Task 1.', options: [{ id: 'A', text: 'The same' }, { id: 'B', text: 'Less' }, { id: 'C', text: 'More' }, { id: 'D', text: 'Double' }], correctAnswer: 'C', explanation: 'Task 2 is worth MORE marks than Task 1. Spend about 40 minutes on Task 2 and 20 minutes on Task 1.' },
];

export default function WritingPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeLesson, setActiveLesson] = useState(0);
  const [essayBand, setEssayBand] = useState<'band6' | 'band7' | 'band8'>('band7');
  const [expandedTemplate, setExpandedTemplate] = useState<number | null>(null);

  const lesson = writingLessons[activeLesson];

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">✍️</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Writing</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Task 1 (150w, 20min) + Task 2 (250w, 40min)</p>
        </div>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)}
            className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${activeTab === i ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Lessons */}
      {activeTab === 0 && (
        <div className="space-y-5">
          <div className="flex gap-2 flex-wrap">
            {writingLessons.map((l, i) => (
              <button key={l.id} onClick={() => setActiveLesson(i)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${activeLesson === i ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {l.task.toUpperCase()}: {l.questionType}
              </button>
            ))}
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${lesson.task === 'task2' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                {lesson.task.toUpperCase()}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{lesson.questionType}</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{lesson.title}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{lesson.description}</p>

            {/* Structure Steps */}
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Essay Structure</h3>
            <div className="space-y-3">
              {lesson.structure.map(step => (
                <div key={step.step} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 border-l-4 border-green-400">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 bg-green-500 text-white rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0">{step.step}</span>
                    <span className="font-semibold text-gray-900 dark:text-white text-sm">{step.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{step.description}</p>
                  <div className="bg-white dark:bg-gray-700 rounded-lg p-3 text-xs text-gray-700 dark:text-gray-300 italic">
                    {step.example}
                  </div>
                  {step.linkingPhrases && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {step.linkingPhrases.map(p => (
                        <span key={p} className="text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">{p}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <TipBox type="warning" title="Common Mistakes">
              <ul className="space-y-1">{lesson.commonMistakes.map((m, i) => <li key={i}>❌ {m}</li>)}</ul>
            </TipBox>
            <TipBox type="tip" title="Expert Tips">
              <ul className="space-y-1">{lesson.tips.map((t, i) => <li key={i}>💡 {t}</li>)}</ul>
            </TipBox>
          </div>
        </div>
      )}

      {/* Templates */}
      {activeTab === 1 && (
        <div className="space-y-4">
          <TipBox type="info" title="How to Use Templates">
            Templates give you a STRUCTURE — not a script to memorise. Learn the structure, then fill in your own ideas and examples. Examiners can spot memorised templates.
          </TipBox>
          {writingLessons.flatMap(l => l.templates).map((template, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button onClick={() => setExpandedTemplate(expandedTemplate === i ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between text-left">
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white text-sm">{template.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{template.notes}</div>
                </div>
                <span className="text-gray-400">{expandedTemplate === i ? '▲' : '▼'}</span>
              </button>
              {expandedTemplate === i && (
                <div className="px-5 pb-5 animate-fade-in">
                  <pre className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed font-mono">
                    {template.template}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Linking Words */}
      {activeTab === 2 && (
        <div className="space-y-4">
          <TipBox type="tip" title="Using Linking Words Effectively">
            Don't just use "In addition" repeatedly. Vary your linkers and make sure they fit the LOGICAL relationship between your sentences.
          </TipBox>
          <div className="grid gap-4">
            {linkingWords.map(cat => (
              <div key={cat.category} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{cat.category}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.words.map(w => (
                    <span key={w} className="text-xs bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 px-2 py-0.5 rounded-full">{w}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sample Essays */}
      {activeTab === 3 && (
        <div className="space-y-5">
          {writingLessons.map(l => (
            <div key={l.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 italic">Question:</div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl px-4 py-3">
                {l.sampleEssay.question}
              </p>
              <div className="flex gap-2 mb-3">
                {(['band6', 'band7', 'band8'] as const).map(b => (
                  l.sampleEssay[b] && (
                    <button key={b} onClick={() => setEssayBand(b)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${essayBand === b ? (b === 'band8' ? 'bg-green-500 text-white' : b === 'band7' ? 'bg-blue-500 text-white' : 'bg-yellow-500 text-white') : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                      {b === 'band6' ? 'Band 6' : b === 'band7' ? 'Band 7' : 'Band 8+'}
                    </button>
                  )
                ))}
              </div>
              {l.sampleEssay[essayBand] && (
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {l.sampleEssay[essayBand]}
                </div>
              )}
              {l.sampleEssay.examinerComment && (
                <TipBox type="info" title="Examiner Comment">
                  {l.sampleEssay.examinerComment}
                </TipBox>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Band Descriptors */}
      {activeTab === 4 && (
        <div className="space-y-4">
          <TipBox type="info" title="4 Writing Criteria">
            IELTS Writing is marked on 4 equal criteria. Each is worth 25% of your Task score.
          </TipBox>
          {writingBandDescriptors.map(desc => (
            <div key={desc.criterion} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3">
                <h3 className="font-bold text-white text-sm">{desc.criterion}</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {[{ band: 'Band 9', text: desc.band9, color: 'text-green-600 dark:text-green-400' }, { band: 'Band 8', text: desc.band8, color: 'text-blue-600 dark:text-blue-400' }, { band: 'Band 7', text: desc.band7, color: 'text-yellow-600 dark:text-yellow-400' }, { band: 'Band 6', text: desc.band6, color: 'text-orange-600 dark:text-orange-400' }].map(b => (
                  <div key={b.band} className="px-4 py-3 flex gap-3">
                    <span className={`text-xs font-bold flex-shrink-0 ${b.color}`}>{b.band}</span>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{b.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quiz */}
      {activeTab === 5 && (
        <QuizComponent quizId="writing-quiz-1" title="Writing Quiz" questions={quizQuestions} />
      )}
    </div>
  );
}
