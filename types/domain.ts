export type LanguageCode = 'ja' | 'en' | 'vi' | 'zh' | 'ko' | 'de' | 'fr' | 'es';

export type CardState = 'new' | 'learning' | 'review' | 'relearning' | 'mastered';

export type StudyRating = 'again' | 'hard' | 'good' | 'easy';

export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
  dailyReviewGoal: number;
  streakDays: number;
  lastStudiedAt: string;
}

export interface Flashcard {
  id: string;
  notebookId: string;
  front: string;
  back: string;
  pronunciation?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  notes?: string;
  tags: string[];
  state: CardState;
  dueAt: string; // ISO date string
  lastReviewedAt?: string;
  reps: number;
  lapses: number;
  difficulty: number; // 0 to 1
  stability: number; // in days
}

export interface Notebook {
  id: string;
  title: string;
  description?: string;
  sourceLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  totalCards: number;
  dueCardsCount: number;
  newCardsCount: number;
  learningCardsCount: number;
  masteredCardsCount: number;
  accentColor?: string;
  iconName?: string;
  updatedAt: string;
}

export interface StudySessionLog {
  cardId: string;
  rating: StudyRating;
  reviewedAt: string;
  durationMs: number;
  previousState: CardState;
  nextState: CardState;
}

export interface StudySession {
  id: string;
  notebookId: string;
  startedAt: string;
  completedAt?: string;
  totalCards: number;
  reviewedCount: number;
  againCount: number;
  hardCount: number;
  goodCount: number;
  easyCount: number;
  logs: StudySessionLog[];
}

export interface DailyProgress {
  date: string; // YYYY-MM-DD
  cardsReviewed: number;
  targetGoal: number;
  retentionRate: number; // 0.0 to 1.0
  timeSpentMinutes: number;
}

export interface ReviewForecastDay {
  date: string;
  dayLabel: string; // e.g., 'Mon', 'Tue'
  dueCount: number;
}

export interface LearningStats {
  totalCardsCount: number;
  masteredCount: number;
  learningCount: number;
  overdueCount: number;
  retentionRate7Days: number;
  studyStreak: number;
  weeklyForecast: ReviewForecastDay[];
  recentHistory: DailyProgress[];
}
