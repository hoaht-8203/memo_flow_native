import { LearningStats } from '../types/domain';

export const MOCK_LEARNING_STATS: LearningStats = {
  totalCardsCount: 515,
  masteredCount: 418,
  learningCount: 39,
  overdueCount: 42,
  retentionRate7Days: 0.91,
  studyStreak: 14,
  weeklyForecast: [
    { date: '2026-08-14', dayLabel: 'Hôm nay', dueCount: 42 },
    { date: '2026-08-15', dayLabel: 'T7', dueCount: 28 },
    { date: '2026-08-16', dayLabel: 'CN', dueCount: 35 },
    { date: '2026-08-17', dayLabel: 'T2', dueCount: 19 },
    { date: '2026-08-18', dayLabel: 'T3', dueCount: 22 },
    { date: '2026-08-19', dayLabel: 'T4', dueCount: 15 },
    { date: '2026-08-20', dayLabel: 'T5', dueCount: 12 },
  ],
  recentHistory: [
    { date: '2026-08-13', cardsReviewed: 38, targetGoal: 35, retentionRate: 0.92, timeSpentMinutes: 14 },
    { date: '2026-08-12', cardsReviewed: 45, targetGoal: 35, retentionRate: 0.89, timeSpentMinutes: 18 },
    { date: '2026-08-11', cardsReviewed: 35, targetGoal: 35, retentionRate: 0.94, timeSpentMinutes: 12 },
    { date: '2026-08-10', cardsReviewed: 20, targetGoal: 35, retentionRate: 0.85, timeSpentMinutes: 8 },
    { date: '2026-08-09', cardsReviewed: 50, targetGoal: 35, retentionRate: 0.96, timeSpentMinutes: 22 },
  ],
};
