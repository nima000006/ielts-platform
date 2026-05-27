import { useState } from 'react';
import { useProgress } from '../../context/ProgressContext';
import type { QuizQuestion } from '../../types';

interface Props {
  quizId: string;
  title: string;
  questions: QuizQuestion[];
}

export default function QuizComponent({ quizId, title, questions }: Props) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const { saveQuizScore, progress } = useProgress();

  const q = questions[current];
  const score = answers.filter(Boolean).length;
  const pct = Math.round((score / questions.length) * 100);
  const prevBest = progress.quizScores[quizId] || 0;

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
  };

  const handleNext = () => {
    if (!selected) return;
    const correct = selected === q.correctAnswer;
    const newAnswers = [...answers, correct];
    setAnswers(newAnswers);
    setSelected(null);
    if (current + 1 >= questions.length) {
      const finalScore = newAnswers.filter(Boolean).length;
      saveQuizScore(quizId, finalScore);
      setDone(true);
    } else {
      setCurrent(c => c + 1);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setDone(false);
  };

  if (done) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center">
        <div className="text-5xl mb-3">{pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚'}</div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Quiz Complete!</h3>
        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 my-3">
          {score}/{questions.length} <span className="text-lg text-gray-500">({pct}%)</span>
        </div>
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
          pct >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
          pct >= 60 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good effort!' : 'Keep studying!'}
        </div>
        {score > prevBest && <div className="text-sm text-green-600 dark:text-green-400 mb-3">🏆 New personal best!</div>}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Previous best: {prevBest}/{questions.length}</p>
        {/* Answer Review */}
        <div className="text-left space-y-3 mb-5 max-h-64 overflow-y-auto">
          {questions.map((qu, i) => (
            <div key={qu.id} className={`p-3 rounded-xl text-sm ${answers[i] ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
              <div className="font-medium text-gray-800 dark:text-gray-200">{answers[i] ? '✅' : '❌'} {qu.question}</div>
              {!answers[i] && <div className="text-green-700 dark:text-green-400 mt-1">Correct: {qu.correctAnswer}</div>}
              <div className="text-gray-500 dark:text-gray-400 mt-1 text-xs">{qu.explanation}</div>
            </div>
          ))}
        </div>
        <button onClick={restart} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-sm font-medium transition-colors">
          Try Again
        </button>
      </div>
    );
  }

  const isCorrect = selected === q.correctAnswer;
  const isWrong = selected !== null && selected !== q.correctAnswer;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-4">
        <div className="flex items-center justify-between text-white">
          <span className="text-sm font-medium opacity-80">{title}</span>
          <span className="text-sm font-bold">{current + 1}/{questions.length}</span>
        </div>
        <div className="mt-2 bg-white/20 rounded-full h-1.5">
          <div className="bg-white rounded-full h-1.5 transition-all" style={{ width: `${((current) / questions.length) * 100}%` }} />
        </div>
      </div>

      {/* Question */}
      <div className="p-5">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{q.type.replace('-', ' ')}</div>
        <p className="text-base font-medium text-gray-900 dark:text-white mb-4 leading-relaxed">{q.question}</p>

        {/* Options */}
        {q.options && q.options.length > 0 ? (
          <div className="space-y-2">
            {q.options.map(opt => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm border-2 transition-all ${
                  selected === opt.id
                    ? opt.id === q.correctAnswer
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                      : 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                    : selected && opt.id === q.correctAnswer
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                }`}
              >
                <span className="font-semibold mr-2">{opt.id}.</span>{opt.text}
              </button>
            ))}
          </div>
        ) : (
          // Fill-blank / short answer
          <div>
            <input
              type="text"
              placeholder="Type your answer..."
              className="w-full border-2 border-gray-200 dark:border-gray-600 rounded-xl px-4 py-3 text-sm bg-transparent text-gray-800 dark:text-gray-200 focus:outline-none focus:border-blue-400"
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  const val = (e.target as HTMLInputElement).value.trim();
                  if (val) handleSelect(val);
                }
              }}
            />
            <p className="text-xs text-gray-400 mt-1">Press Enter to submit</p>
          </div>
        )}

        {/* Explanation */}
        {selected && (
          <div className={`mt-4 p-3 rounded-xl text-sm animate-fade-in ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'}`}>
            <strong>{isCorrect ? '✅ Correct!' : `❌ Incorrect. Answer: ${q.correctAnswer}`}</strong>
            <p className="mt-1 opacity-80">{q.explanation}</p>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={!selected}
          className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {current + 1 === questions.length ? 'See Results →' : 'Next Question →'}
        </button>
      </div>
    </div>
  );
}
