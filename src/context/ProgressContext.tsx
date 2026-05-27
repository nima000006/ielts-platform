import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { UserProgress } from '../types';

interface ProgressContextType {
  progress: UserProgress;
  markLessonComplete: (lessonId: string) => void;
  saveQuizScore: (quizId: string, score: number) => void;
  masterVocabulary: (wordId: string) => void;
  masterIdiom: (idiomId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
}

const defaultProgress: UserProgress = {
  completedLessons: [],
  quizScores: {},
  vocabularyMastered: [],
  idiomsMastered: [],
  lastVisited: {},
  streakDays: 1,
  totalPoints: 0,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem('ielts-progress');
      return saved ? JSON.parse(saved) : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem('ielts-progress', JSON.stringify(progress));
  }, [progress]);

  const markLessonComplete = (lessonId: string) => {
    setProgress(p => ({
      ...p,
      completedLessons: p.completedLessons.includes(lessonId)
        ? p.completedLessons
        : [...p.completedLessons, lessonId],
      totalPoints: p.completedLessons.includes(lessonId) ? p.totalPoints : p.totalPoints + 10,
    }));
  };

  const saveQuizScore = (quizId: string, score: number) => {
    setProgress(p => ({
      ...p,
      quizScores: { ...p.quizScores, [quizId]: Math.max(p.quizScores[quizId] || 0, score) },
      totalPoints: p.totalPoints + score * 2,
    }));
  };

  const masterVocabulary = (wordId: string) => {
    setProgress(p => ({
      ...p,
      vocabularyMastered: p.vocabularyMastered.includes(wordId)
        ? p.vocabularyMastered
        : [...p.vocabularyMastered, wordId],
      totalPoints: p.vocabularyMastered.includes(wordId) ? p.totalPoints : p.totalPoints + 5,
    }));
  };

  const masterIdiom = (idiomId: string) => {
    setProgress(p => ({
      ...p,
      idiomsMastered: p.idiomsMastered.includes(idiomId)
        ? p.idiomsMastered
        : [...p.idiomsMastered, idiomId],
      totalPoints: p.idiomsMastered.includes(idiomId) ? p.totalPoints : p.totalPoints + 5,
    }));
  };

  const isLessonComplete = (lessonId: string) => progress.completedLessons.includes(lessonId);

  return (
    <ProgressContext.Provider value={{ progress, markLessonComplete, saveQuizScore, masterVocabulary, masterIdiom, isLessonComplete }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
