import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Flashcard, Notebook } from '../types/domain';
import { RecallOutcome, RecallTelemetry } from '../types/study';
import { MOCK_FLASHCARDS, MOCK_NOTEBOOKS, MOCK_USER } from '../mocks';
import { ratingResolver } from '../services/ratingResolver';

export interface ActiveSession {
  id: string;
  cards: Flashcard[];
  currentIndex: number;
  reviewedCount: number;
  rememberedCount: number;
  learningCount: number;
  status: 'active' | 'paused' | 'completed';
  telemetryLogs: RecallTelemetry[];
}

interface StudySessionContextType {
  // Global Daily State
  totalDueToday: number;
  dailyGoalCompleted: number;
  dailyGoalTotal: number;
  streakDays: number;
  notebooks: Notebook[];

  // Active Session State
  activeSession: ActiveSession | null;
  hasActiveSession: boolean;

  // Actions
  startNewSession: () => ActiveSession;
  resumeSession: () => ActiveSession;
  recordRecall: (outcome: RecallOutcome, latencyMs: number) => boolean; // returns true if session completed
  pauseCurrentSession: () => void;
  finishCurrentSession: () => void;
  resetToDefaultMock: () => void;
}

const StudySessionContext = createContext<StudySessionContextType | undefined>(undefined);

export function StudySessionProvider({ children }: { children: ReactNode }) {
  const [totalDueToday, setTotalDueToday] = useState(42);
  const [dailyGoalCompleted, setDailyGoalCompleted] = useState(18);
  const [dailyGoalTotal] = useState(MOCK_USER.dailyReviewGoal || 35);
  const [streakDays] = useState(MOCK_USER.streakDays || 14);
  const [notebooks, setNotebooks] = useState<Notebook[]>(MOCK_NOTEBOOKS);

  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);

  const hasActiveSession = activeSession !== null && activeSession.status === 'paused';

  /**
   * Start a brand new session with mock cards
   */
  const startNewSession = (): ActiveSession => {
    const newSession: ActiveSession = {
      id: `session-${Date.now()}`,
      cards: [...MOCK_FLASHCARDS],
      currentIndex: 0,
      reviewedCount: 0,
      rememberedCount: 0,
      learningCount: 0,
      status: 'active',
      telemetryLogs: [],
    };
    setActiveSession(newSession);
    return newSession;
  };

  /**
   * Resume existing paused session
   */
  const resumeSession = (): ActiveSession => {
    if (activeSession && activeSession.status === 'paused') {
      const resumed: ActiveSession = {
        ...activeSession,
        status: 'active',
      };
      setActiveSession(resumed);
      return resumed;
    }
    return startNewSession();
  };

  /**
   * Record a binary recall outcome and update session & daily stats
   */
  const recordRecall = (outcome: RecallOutcome, latencyMs: number): boolean => {
    if (!activeSession) return true;

    const currentCard = activeSession.cards[activeSession.currentIndex];
    if (!currentCard) return true;

    // Log telemetry
    const telemetry: RecallTelemetry = {
      cardId: currentCard.id,
      outcome,
      latencyMs,
      timestamp: new Date().toISOString(),
    };

    // Route to scheduler boundary
    ratingResolver.resolve(currentCard, outcome, latencyMs);

    const nextIndex = activeSession.currentIndex + 1;
    const isFinished = nextIndex >= activeSession.cards.length;

    const updatedSession: ActiveSession = {
      ...activeSession,
      currentIndex: nextIndex,
      reviewedCount: activeSession.reviewedCount + 1,
      rememberedCount: outcome === 'remembered' ? activeSession.rememberedCount + 1 : activeSession.rememberedCount,
      learningCount: outcome === 'forgotten' ? activeSession.learningCount + 1 : activeSession.learningCount,
      telemetryLogs: [...activeSession.telemetryLogs, telemetry],
      status: isFinished ? 'completed' : 'active',
    };

    setActiveSession(updatedSession);

    // Increment daily progress
    setDailyGoalCompleted((prev) => Math.min(dailyGoalTotal, prev + 1));
    setTotalDueToday((prev) => Math.max(0, prev - 1));

    // Update notebook counts proportionally
    setNotebooks((prev) =>
      prev.map((nb, idx) => {
        if (idx === 0 && nb.dueCardsCount > 0) {
          return { ...nb, dueCardsCount: nb.dueCardsCount - 1 };
        }
        return nb;
      })
    );

    return isFinished;
  };

  /**
   * Pause session and keep state in memory for resume
   */
  const pauseCurrentSession = () => {
    if (activeSession && activeSession.status === 'active') {
      setActiveSession({
        ...activeSession,
        status: 'paused',
      });
    }
  };

  /**
   * Close completed session and clear active pointer
   */
  const finishCurrentSession = () => {
    setActiveSession(null);
  };

  const resetToDefaultMock = () => {
    setTotalDueToday(42);
    setDailyGoalCompleted(18);
    setNotebooks(MOCK_NOTEBOOKS);
    setActiveSession(null);
  };

  return (
    <StudySessionContext.Provider
      value={{
        totalDueToday,
        dailyGoalCompleted,
        dailyGoalTotal,
        streakDays,
        notebooks,
        activeSession,
        hasActiveSession,
        startNewSession,
        resumeSession,
        recordRecall,
        pauseCurrentSession,
        finishCurrentSession,
        resetToDefaultMock,
      }}
    >
      {children}
    </StudySessionContext.Provider>
  );
}

export function useStudySession() {
  const context = useContext(StudySessionContext);
  if (!context) {
    throw new Error('useStudySession must be used within a StudySessionProvider');
  }
  return context;
}
