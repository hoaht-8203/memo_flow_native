import { StudySession } from '../types/domain';

export const MOCK_STUDY_SESSION: StudySession = {
  id: 'sess-today-01',
  notebookId: 'nb-jp-n3',
  startedAt: new Date(Date.now() - 15 * 60000).toISOString(),
  completedAt: new Date().toISOString(),
  totalCards: 12,
  reviewedCount: 12,
  againCount: 1,
  hardCount: 2,
  goodCount: 6,
  easyCount: 3,
  logs: [
    {
      cardId: 'fc-jp-01',
      rating: 'good',
      reviewedAt: new Date(Date.now() - 12 * 60000).toISOString(),
      durationMs: 4200,
      previousState: 'review',
      nextState: 'review',
    },
    {
      cardId: 'fc-jp-02',
      rating: 'again',
      reviewedAt: new Date(Date.now() - 10 * 60000).toISOString(),
      durationMs: 8500,
      previousState: 'review',
      nextState: 'learning',
    },
  ],
};
