import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../theme';
import {
  StudyCard,
  RecallRail,
  StudyHeader,
  SessionCompletion,
  ExitConfirmModal,
} from '../components/study';
import { StudyPhase, RecallOutcome } from '../types/study';
import { useStudySession } from '../context/StudySessionContext';

export default function StudySessionScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const {
    activeSession,
    totalDueToday,
    dailyGoalCompleted,
    dailyGoalTotal,
    recordRecall,
    pauseCurrentSession,
    finishCurrentSession,
    startNewSession,
  } = useStudySession();

  // Local interaction phase
  const [phase, setPhase] = useState<StudyPhase>('question');
  const [selectedOutcome, setSelectedOutcome] = useState<RecallOutcome | undefined>(undefined);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const isResolvingRef = useRef(false);

  // Response time tracking (Question displayed -> Outcome chosen)
  const cardStartTimeRef = useRef<number>(Date.now());

  // In-memory active session or fallback
  const session = activeSession;
  const cards = session?.cards || [];
  const currentIndex = session?.currentIndex || 0;
  const currentCard = cards[currentIndex];
  const nextCard = currentIndex + 1 < cards.length ? cards[currentIndex + 1] : undefined;
  const isComplete = phase === 'complete' || !currentCard;
  const isRevealed = phase === 'revealed' || phase === 'resolving';

  // Reset timer on new card
  useEffect(() => {
    cardStartTimeRef.current = Date.now();
  }, [currentIndex]);

  const handleReveal = () => {
    if (phase === 'question' && !isResolvingRef.current) {
      setPhase('revealed');
    }
  };

  const handleSelectRecall = (outcome: RecallOutcome) => {
    if (phase !== 'revealed' || !currentCard || isResolvingRef.current) return;

    isResolvingRef.current = true;
    const latencyMs = Date.now() - cardStartTimeRef.current;

    setSelectedOutcome(outcome);
    setPhase('resolving');

    // Update in-memory session via Context
    const isFinished = recordRecall(outcome, latencyMs);

    // Spatial transition to next card
    setTimeout(() => {
      isResolvingRef.current = false;
      if (!isFinished) {
        setPhase('question');
        setSelectedOutcome(undefined);
        cardStartTimeRef.current = Date.now();
      } else {
        setPhase('complete');
        setSelectedOutcome(undefined);
      }
    }, 180);
  };

  const handleClose = () => {
    if (isComplete) {
      finishCurrentSession();
      router.back();
    } else {
      setIsExitModalOpen(true);
    }
  };

  const handleConfirmExit = () => {
    setIsExitModalOpen(false);
    pauseCurrentSession();
    router.back();
  };

  const handleFinishCompletion = () => {
    finishCurrentSession();
    router.back();
  };

  const handleRestartNewSession = () => {
    startNewSession();
    setPhase('question');
    setSelectedOutcome(undefined);
    cardStartTimeRef.current = Date.now();
  };

  return (
    <SafeAreaView style={[styles.safeContainer, { backgroundColor: theme.colors.canvas }]}>
      {/* ================================================================= */}
      {/* COMPACT STUDY HEADER (Index + Hairline Trace + Close)             */}
      {/* ================================================================= */}
      {!isComplete && (
        <StudyHeader
          current={currentIndex + 1}
          total={cards.length}
          onClose={handleClose}
        />
      )}

      {/* ================================================================= */}
      {/* ADAPTIVE STUDY CARD REGION (Natural content height & breathing)   */}
      {/* ================================================================= */}
      {!isComplete && currentCard ? (
        <View style={styles.screenBody}>
          <View style={styles.cardArea}>
            <StudyCard
              card={currentCard}
              nextCard={nextCard}
              phase={phase}
              selectedOutcome={selectedOutcome}
              onReveal={handleReveal}
              index={currentIndex}
              total={cards.length}
            />
          </View>

          {/* STABLE LOWER THUMB INTERACTION ZONE */}
          <View style={styles.railArea}>
            <RecallRail
              isRevealed={isRevealed}
              onReveal={handleReveal}
              onSelectRecall={handleSelectRecall}
              disabled={phase === 'resolving'}
            />
          </View>
        </View>
      ) : (
        /* =============================================================== */
        /* SESSION COMPLETE STATE                                          */
        /* =============================================================== */
        <SessionCompletion
          reviewedCount={session?.reviewedCount || 5}
          rememberedCount={session?.rememberedCount || 4}
          learningCount={session?.learningCount || 1}
          dailyGoalCompleted={dailyGoalCompleted}
          dailyGoalTotal={dailyGoalTotal}
          remainingDueCount={totalDueToday}
          onFinish={handleFinishCompletion}
          onRestart={handleRestartNewSession}
        />
      )}

      {/* Exit Confirmation Bottom Sheet (Pause Flow) */}
      <ExitConfirmModal
        visible={isExitModalOpen}
        onContinue={() => setIsExitModalOpen(false)}
        onConfirmExit={handleConfirmExit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
  },
  screenBody: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cardArea: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 12,
  },
  railArea: {
    width: '100%',
  },
});
