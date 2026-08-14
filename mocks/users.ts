import { User } from '../types/domain';

export const MOCK_USER: User = {
  id: 'user-01',
  name: 'Minh Hoàng',
  avatarUrl: undefined,
  dailyReviewGoal: 35,
  streakDays: 14,
  lastStudiedAt: new Date().toISOString(),
};
