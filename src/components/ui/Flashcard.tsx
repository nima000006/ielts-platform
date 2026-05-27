import { useState } from 'react';

interface FlashcardProps {
  front: string;
  back: string;
  hint?: string;
  onKnow?: () => void;
  onStudyMore?: () => void;
}

export default function Flashcard({ front, back, hint, onKnow, onStudyMore }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Card */}
      <div
        className="w-full max-w-lg cursor-pointer select-none"
        style={{ perspective: '1000px' }}
        onClick={() => setFlipped(f => !f)}
      >
        <div
          className="relative w-full transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            minHeight: '200px',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex flex-col items-center justify-center p-6 text-white shadow-lg"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-xs uppercase tracking-widest mb-3 opacity-70">Question — tap to reveal</div>
            <div className="text-xl font-bold text-center leading-relaxed">{front}</div>
            {hint && <div className="mt-3 text-sm opacity-70 italic">Hint: {hint}</div>}
          </div>
          {/* Back */}
          <div
            className="absolute inset-0 bg-white dark:bg-gray-800 rounded-2xl flex flex-col items-center justify-center p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="text-xs uppercase tracking-widest mb-3 text-gray-400">Answer</div>
            <div className="text-lg font-semibold text-gray-800 dark:text-white text-center leading-relaxed">{back}</div>
          </div>
        </div>
      </div>

      {/* Action buttons (shown after flip) */}
      {flipped && (
        <div className="flex gap-3 animate-fade-in">
          <button
            onClick={(e) => { e.stopPropagation(); onStudyMore?.(); setFlipped(false); }}
            className="px-5 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
          >
            😕 Study More
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onKnow?.(); setFlipped(false); }}
            className="px-5 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl text-sm font-medium hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
          >
            ✅ I Know This!
          </button>
        </div>
      )}
      {!flipped && (
        <p className="text-sm text-gray-400">Click the card to reveal the answer</p>
      )}
    </div>
  );
}
