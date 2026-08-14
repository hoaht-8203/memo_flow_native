import React, { useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
  ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { Flashcard } from '../../types/domain';
import { StudyPhase, RecallOutcome } from '../../types/study';

interface StudyCardProps {
  card: Flashcard;
  nextCard?: Flashcard;
  phase: StudyPhase;
  selectedOutcome?: RecallOutcome;
  onReveal: () => void;
  index: number;
  total: number;
}

export function StudyCard({
  card,
  nextCard,
  phase,
  selectedOutcome,
  onReveal,
  index,
  total,
}: StudyCardProps) {
  const { theme } = useTheme();

  // Animation values for physical transitions
  const pressY = useRef(new Animated.Value(0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  // Reveal expansion animation
  const revealProgress = useRef(new Animated.Value(0)).current;
  const meaningOpacity = useRef(new Animated.Value(0)).current;
  const meaningTranslateY = useRef(new Animated.Value(8)).current;

  // Card resolution exit animation
  const exitTranslateX = useRef(new Animated.Value(0)).current;
  const exitTranslateY = useRef(new Animated.Value(0)).current;
  const exitOpacity = useRef(new Animated.Value(1)).current;

  // Backplate settling animation
  const backplateScale = useRef(new Animated.Value(0.985)).current;
  const backplateOffsetY = useRef(new Animated.Value(4)).current;

  const isRevealed = phase === 'revealed' || phase === 'resolving';

  // Adaptive typography tier
  const isShortPrompt = card.front.length <= 14;
  const isMediumPrompt = card.front.length > 14 && card.front.length <= 28;

  // Handle Reveal Animation
  useEffect(() => {
    if (isRevealed) {
      Animated.parallel([
        Animated.timing(revealProgress, {
          toValue: 1,
          duration: 180,
          useNativeDriver: false,
        }),
        Animated.timing(meaningOpacity, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.spring(meaningTranslateY, {
          toValue: 0,
          friction: 7,
          tension: 120,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      revealProgress.setValue(0);
      meaningOpacity.setValue(0);
      meaningTranslateY.setValue(8);
      exitTranslateX.setValue(0);
      exitTranslateY.setValue(0);
      exitOpacity.setValue(1);
    }
  }, [isRevealed, card.id]);

  // Handle Resolving Exit Animation
  useEffect(() => {
    if (phase === 'resolving' && selectedOutcome) {
      const targetY = selectedOutcome === 'forgotten' ? 20 : -22;

      Animated.parallel([
        Animated.timing(exitTranslateY, {
          toValue: targetY,
          duration: 160,
          useNativeDriver: true,
        }),
        Animated.timing(exitOpacity, {
          toValue: 0,
          duration: 160,
          useNativeDriver: true,
        }),
        // Backplate springs into foreground
        Animated.spring(backplateScale, {
          toValue: 1,
          friction: 6,
          tension: 140,
          useNativeDriver: true,
        }),
        Animated.spring(backplateOffsetY, {
          toValue: 0,
          friction: 6,
          tension: 140,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [phase, selectedOutcome]);

  const handlePressIn = () => {
    if (isRevealed) return;
    if (Platform.OS !== 'web') {
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }

    Animated.parallel([
      Animated.timing(pressY, {
        toValue: 2,
        duration: 70,
        useNativeDriver: true,
      }),
      Animated.timing(pressScale, {
        toValue: 0.988,
        duration: 70,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (isRevealed) return;

    Animated.parallel([
      Animated.spring(pressY, {
        toValue: 0,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.spring(pressScale, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleCardTap = () => {
    if (!isRevealed) {
      if (Platform.OS !== 'web') {
        try {
          Haptics.selectionAsync();
        } catch {}
      }
      onReveal();
    }
  };

  return (
    <View style={styles.stackContainer}>
      {/* 1 subtle Next Card Backplate (follows adaptive card geometry) */}
      {nextCard && (
        <Animated.View
          style={[
            styles.backplate,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              transform: [
                { scale: backplateScale },
                { translateY: backplateOffsetY },
              ],
            },
          ]}
        />
      )}

      {/* Primary Active Knowledge Object (Natural Adaptive Height) */}
      <Animated.View
        style={[
          styles.activeCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            shadowColor: theme.colors.ink,
            opacity: exitOpacity,
            transform: [
              { translateY: Animated.add(pressY, exitTranslateY) },
              { translateX: exitTranslateX },
              { scale: pressScale },
            ],
          },
        ]}
      >
        {/* Left Persimmon Seam (Runs precisely along adaptive card height) */}
        <View style={[styles.leftSeam, { backgroundColor: theme.colors.accent }]} />

        <TouchableOpacity
          activeOpacity={isRevealed ? 1 : 0.94}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleCardTap}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={`Thẻ học: ${card.front}. ${isRevealed ? '' : 'Chạm vào bất kỳ đâu trên thẻ để xem đáp án'}`}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.cardContent}
          >
            {/* Top Marginal Context (Tag / Category) */}
            <View style={styles.cardTopHeader}>
              <Text variant="micro" weight="700" color="inkTertiary" style={{ letterSpacing: 0.8 }}>
                {card.tags && card.tags[0] ? `§ ${card.tags[0].toUpperCase()}` : '§ BÀI HỌC'}
              </Text>
            </View>

            {/* =========================================================== */}
            {/* QUESTION SECTION (Natural Document Flow)                    */}
            {/* =========================================================== */}
            <View style={styles.questionContainer}>
              <Text
                variant={isShortPrompt ? 'display' : isMediumPrompt ? 'largeTitle' : 'title'}
                weight="700"
                customColor={theme.colors.ink}
                style={[
                  styles.frontText,
                  isShortPrompt ? styles.frontTextLarge : styles.frontTextAdaptive,
                ]}
              >
                {card.front}
              </Text>

              {card.pronunciation && (
                <Text
                  variant="callout"
                  weight="600"
                  color="accent"
                  style={styles.pronunciationText}
                >
                  {card.pronunciation}
                </Text>
              )}
            </View>

            {/* =========================================================== */}
            {/* REVEALED MEANING & EXAMPLE SECTION (Split Seam Expansion)    */}
            {/* =========================================================== */}
            {isRevealed && (
              <Animated.View
                style={[
                  styles.meaningSection,
                  {
                    opacity: meaningOpacity,
                    transform: [{ translateY: meaningTranslateY }],
                  },
                ]}
              >
                {/* Baseline Hairline Separator */}
                <View style={[styles.seamDivider, { backgroundColor: theme.colors.divider }]} />

                {/* Back / Meaning */}
                <View style={styles.meaningRow}>
                  <Text variant="largeTitle" weight="700" color="ink" style={{ lineHeight: 30 }}>
                    {card.back}
                  </Text>
                </View>

                {/* Example Sentence & Translation */}
                {card.exampleSentence && (
                  <View style={styles.exampleBlock}>
                    <Text variant="body" weight="600" color="ink" style={{ lineHeight: 22 }}>
                      {card.exampleSentence}
                    </Text>
                    {card.exampleTranslation && (
                      <Text variant="caption" color="inkSecondary" style={{ marginTop: 2, lineHeight: 18 }}>
                        {card.exampleTranslation}
                      </Text>
                    )}
                  </View>
                )}

                {/* Editorial Inset Note */}
                {card.notes && (
                  <View style={[styles.editorialNoteBlock, { borderLeftColor: theme.colors.borderStrong }]}>
                    <Text variant="micro" weight="700" color="inkTertiary" style={{ letterSpacing: 0.6 }}>
                      GHI CHÚ
                    </Text>
                    <Text variant="caption" color="inkSecondary" style={{ marginTop: 2, lineHeight: 18 }}>
                      {card.notes}
                    </Text>
                  </View>
                )}
              </Animated.View>
            )}
          </ScrollView>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  stackContainer: {
    width: '100%',
    paddingHorizontal: 20,
    position: 'relative',
  },
  backplate: {
    position: 'absolute',
    top: 4,
    left: 24,
    right: 24,
    bottom: -4,
    borderRadius: 8,
    borderWidth: 1,
    opacity: 0.45,
  },
  activeCard: {
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 160,
    maxHeight: 460,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    shadowOpacity: 0.05,
    elevation: 2,
  },
  leftSeam: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    zIndex: 2,
  },
  cardContent: {
    padding: 22,
    paddingLeft: 26,
    gap: 12,
  },
  cardTopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 18,
  },
  questionContainer: {
    paddingVertical: 4,
    gap: 4,
  },
  frontText: {
    letterSpacing: -0.5,
  },
  frontTextLarge: {
    lineHeight: 40,
  },
  frontTextAdaptive: {
    lineHeight: 32,
  },
  pronunciationText: {
    letterSpacing: 0.2,
  },
  meaningSection: {
    gap: 12,
    paddingTop: 4,
  },
  seamDivider: {
    height: 1,
    width: '100%',
    marginVertical: 4,
  },
  meaningRow: {
    gap: 4,
  },
  exampleBlock: {
    paddingVertical: 4,
    gap: 2,
  },
  editorialNoteBlock: {
    borderLeftWidth: 2.5,
    paddingLeft: 10,
    paddingVertical: 2,
    marginTop: 4,
  },
});
