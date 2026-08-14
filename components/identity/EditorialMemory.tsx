import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { TactilePressable } from '../ui/TactilePressable';

export interface IdentitySpecimenProps {
  onRatingSelect?: (rating: string) => void;
  onStartReview?: () => void;
}

/**
 * Direction A — Editorial Memory
 * - Philosophy: Knowledge as contemporary annotated codex.
 * - Composition: Open canvas, Edge Index Rail, Marginal Notes, Baseline Rules. ZERO outer Cards.
 * - Accent: Persimmon Edge Seam (3px left rail) & Underline Landmark.
 * - Geometry: Asymmetric margin tabs & clean baseline hairlines.
 */
export function EditorialMemory({ onRatingSelect, onStartReview }: IdentitySpecimenProps) {
  const { theme } = useTheme();
  const [revealed, setRevealed] = useState(false);
  const [chosenRating, setChosenRating] = useState<string | null>(null);

  const handleRating = (r: string) => {
    setChosenRating(r);
    onRatingSelect?.(r);
  };

  return (
    <View style={styles.container}>
      {/* =================================================================== */}
      {/* SPECIMEN 1: START LEARNING PROMPT */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.indexIndicator, { backgroundColor: theme.colors.accent }]} />
          <Text variant="micro" weight="700" color="accent" style={styles.specimenLabel}>
            01 / DAILY CODEX PROMPT
          </Text>
        </View>

        {/* Typographic Hero: Asymmetric Large Numeral on Open Canvas */}
        <View style={styles.editorialPromptBlock}>
          <View style={styles.numeralBaselineRow}>
            <Text
              variant="display"
              weight="700"
              customColor={theme.colors.ink}
              style={styles.editorialHugeNumber}
            >
              42
            </Text>
            <View style={styles.numeralLabelCol}>
              <Text variant="title" weight="700" color="ink">
                reviews due
              </Text>
              <Text variant="caption" color="inkSecondary">
                curated for today · 14d streak
              </Text>
            </View>
          </View>

          {/* Baseline Marginalia Rows (No nested cards) */}
          <View style={[styles.marginaliaList, { borderTopColor: theme.colors.ink, borderBottomColor: theme.colors.border }]}>
            <View style={styles.marginaliaRow}>
              <Text variant="caption" weight="600" color="inkTertiary" style={styles.marginaliaIndex}>
                § 01
              </Text>
              <Text variant="body" weight="500" color="ink" style={{ flex: 1 }}>
                Japanese N3 Kanji
              </Text>
              <Text variant="body" weight="700" color="accent">
                18
              </Text>
            </View>

            <View style={[styles.marginaliaRow, { borderTopColor: theme.colors.divider, borderTopWidth: 1 }]}>
              <Text variant="caption" weight="600" color="inkTertiary" style={styles.marginaliaIndex}>
                § 02
              </Text>
              <Text variant="body" weight="500" color="ink" style={{ flex: 1 }}>
                English Collocations
              </Text>
              <Text variant="body" weight="700" color="ink">
                14
              </Text>
            </View>

            <View style={[styles.marginaliaRow, { borderTopColor: theme.colors.divider, borderTopWidth: 1 }]}>
              <Text variant="caption" weight="600" color="inkTertiary" style={styles.marginaliaIndex}>
                § 03
              </Text>
              <Text variant="body" weight="500" color="ink" style={{ flex: 1 }}>
                Backend Patterns
              </Text>
              <Text variant="body" weight="700" color="ink">
                10
              </Text>
            </View>
          </View>

          {/* Editorial Action Rail */}
          <TactilePressable
            tactileMode="depression"
            haptic="medium"
            onPress={onStartReview}
            style={[
              styles.editorialPrimaryCta,
              {
                backgroundColor: theme.colors.ink,
                borderLeftColor: theme.colors.accent,
              },
            ]}
          >
            <Text variant="body" weight="600" customColor={theme.colors.inkInverse}>
              Begin Daily Session
            </Text>
            <ArrowRight size={18} color={theme.colors.accent} />
          </TactilePressable>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 2: QUESTION STATE */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.indexIndicator, { backgroundColor: theme.colors.inkSecondary }]} />
          <Text variant="micro" weight="700" color="inkSecondary" style={styles.specimenLabel}>
            02 / QUESTION STATE (FOCUS & ANTICIPATION)
          </Text>
        </View>

        <View
          style={[
            styles.editorialStudyCanvas,
            {
              borderLeftColor: theme.colors.accent,
              borderLeftWidth: 3,
              backgroundColor: theme.colors.canvasSubtle,
            },
          ]}
        >
          {/* Marginal note on top edge */}
          <View style={styles.editorialMarginalTop}>
            <Text variant="micro" weight="600" color="inkTertiary">
              INDEX 03/18 · JLPT-N3 ADJECTIVE · 6-DAY STABILITY
            </Text>
          </View>

          {/* Central Typographic Study Anchor */}
          <View style={styles.editorialWordAnchor}>
            <Text
              variant="display"
              weight="700"
              align="center"
              style={styles.editorialKanjiDisplay}
            >
              おもしろい
            </Text>
            <View style={[styles.accentUnderlineMarker, { backgroundColor: theme.colors.accent }]} />
            <Text variant="callout" color="inkSecondary" align="center" style={{ marginTop: 8 }}>
              omoshiroi · (面白い)
            </Text>
          </View>

          {/* Prompt to reveal */}
          <View style={styles.editorialAnticipationFoot}>
            <Text variant="caption" weight="600" color="inkTertiary">
              [ Recall meaning & context before turning page ]
            </Text>
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 3: REVEALED STATE */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.indexIndicator, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            03 / REVEALED STATE (ANNOTATED CONTEXT)
          </Text>
        </View>

        <View
          style={[
            styles.editorialStudyCanvas,
            {
              borderLeftColor: theme.colors.accent,
              borderLeftWidth: 3,
              backgroundColor: theme.colors.canvasSubtle,
            },
          ]}
        >
          {/* Top header */}
          <View style={styles.editorialMarginalTop}>
            <Text variant="micro" weight="600" color="accent">
              EXPOSING ANNOTATION · ACTIVE MEMORY
            </Text>
          </View>

          {/* Front text remains as contextual anchor */}
          <View style={styles.editorialWordAnchor}>
            <Text variant="title" weight="700" align="center" color="ink">
              おもしろい
            </Text>
            <Text variant="caption" color="inkTertiary" align="center">
              omoshiroi
            </Text>
          </View>

          {/* Expanded Editorial Translation */}
          <View style={[styles.editorialAnnotationBox, { borderTopColor: theme.colors.border, borderBottomColor: theme.colors.border }]}>
            <Text variant="heading" weight="700" align="center" color="ink">
              Thú vị · Hấp dẫn · Vui vẻ
            </Text>
            <Text variant="body" color="inkSecondary" align="center" style={{ marginTop: 8, fontStyle: 'normal' }}>
              「この小説はとてもおもしろい。」
            </Text>
            <Text variant="caption" color="inkTertiary" align="center" style={{ marginTop: 2 }}>
              Cuốn tiểu thuyết này rất thú vị.
            </Text>
          </View>

          {/* Editorial Rating Steppers (Ranked indices 1 to 4) */}
          <View style={styles.editorialRatingRow}>
            {[
              { key: 'again', num: '1', label: 'Lại', hint: '<10m' },
              { key: 'hard', num: '2', label: 'Khó', hint: '2d' },
              { key: 'good', num: '3', label: 'Tốt', hint: '6d' },
              { key: 'easy', num: '4', label: 'Dễ', hint: '12d' },
            ].map((item) => {
              const isSelected = chosenRating === item.key;
              return (
                <TactilePressable
                  key={item.key}
                  tactileMode="depression"
                  haptic="selection"
                  onPress={() => handleRating(item.key)}
                  style={[
                    styles.editorialRatingTab,
                    {
                      backgroundColor: isSelected ? theme.colors.ink : theme.colors.surface,
                      borderColor: isSelected ? theme.colors.ink : theme.colors.border,
                    },
                  ]}
                >
                  <Text
                    variant="caption"
                    weight="700"
                    customColor={isSelected ? theme.colors.accent : theme.colors.inkSecondary}
                  >
                    {item.num}
                  </Text>
                  <Text
                    variant="callout"
                    weight="600"
                    customColor={isSelected ? theme.colors.inkInverse : theme.colors.ink}
                  >
                    {item.label}
                  </Text>
                  <Text
                    variant="micro"
                    customColor={isSelected ? theme.colors.inkTertiary : theme.colors.inkTertiary}
                  >
                    {item.hint}
                  </Text>
                </TactilePressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 4: SESSION COMPLETION */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.indexIndicator, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            04 / COMPLETION (EDITORIAL RESTRAINT)
          </Text>
        </View>

        <View style={[styles.editorialCompletionLayout, { borderTopColor: theme.colors.ink, borderTopWidth: 2 }]}>
          <View style={styles.completionHeaderLine}>
            <Text variant="largeTitle" weight="700" color="ink">
              Session Closed.
            </Text>
            <Text variant="body" color="inkSecondary" style={{ marginTop: 4 }}>
              12 items consolidated into long-term memory trace.
            </Text>
          </View>

          {/* Minimalist Tabular Breakdown */}
          <View style={[styles.completionStatsTable, { borderBottomColor: theme.colors.divider }]}>
            <View style={styles.tableCol}>
              <Text variant="title" weight="700" color="ink">
                12
              </Text>
              <Text variant="caption" color="inkSecondary">
                reviewed
              </Text>
            </View>
            <View style={styles.tableCol}>
              <Text variant="title" weight="700" color="success">
                9
              </Text>
              <Text variant="caption" color="inkSecondary">
                retained
              </Text>
            </View>
            <View style={styles.tableCol}>
              <Text variant="title" weight="700" color="warning">
                3
              </Text>
              <Text variant="caption" color="inkSecondary">
                learning
              </Text>
            </View>
          </View>

          {/* Single Subtle Line Progress */}
          <View style={styles.dailyGoalBaseline}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text variant="caption" weight="600" color="ink">
                Daily Ledger
              </Text>
              <Text variant="caption" weight="700" color="accent">
                35 / 35 cards complete
              </Text>
            </View>
            <View style={[styles.hairlineProgressTrack, { backgroundColor: theme.colors.border }]}>
              <View style={[styles.hairlineProgressFill, { backgroundColor: theme.colors.accent, width: '100%' }]} />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 32,
  },
  specimenSection: {
    gap: 12,
  },
  specimenTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  indexIndicator: {
    width: 6,
    height: 6,
    borderRadius: 1,
  },
  specimenLabel: {
    letterSpacing: 1,
  },
  editorialPromptBlock: {
    gap: 16,
  },
  numeralBaselineRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
  },
  editorialHugeNumber: {
    fontSize: 64,
    lineHeight: 68,
  },
  numeralLabelCol: {
    paddingBottom: 6,
  },
  marginaliaList: {
    borderTopWidth: 2,
    borderBottomWidth: 1,
    paddingVertical: 4,
  },
  marginaliaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  marginaliaIndex: {
    width: 36,
  },
  editorialPrimaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderLeftWidth: 4,
    borderRadius: 4,
  },
  editorialStudyCanvas: {
    padding: 24,
    minHeight: 240,
    justifyContent: 'space-between',
  },
  editorialMarginalTop: {
    marginBottom: 16,
  },
  editorialWordAnchor: {
    alignItems: 'center',
    marginVertical: 16,
  },
  editorialKanjiDisplay: {
    fontSize: 40,
    lineHeight: 46,
  },
  accentUnderlineMarker: {
    width: 32,
    height: 3,
    marginTop: 8,
    borderRadius: 1.5,
  },
  editorialAnticipationFoot: {
    alignItems: 'center',
    paddingTop: 12,
  },
  editorialAnnotationBox: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 16,
    marginVertical: 12,
  },
  editorialRatingRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  editorialRatingTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 4,
  },
  editorialCompletionLayout: {
    paddingTop: 16,
    gap: 20,
  },
  completionHeaderLine: {},
  completionStatsTable: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  tableCol: {
    alignItems: 'center',
  },
  dailyGoalBaseline: {
    paddingTop: 4,
  },
  hairlineProgressTrack: {
    height: 3,
    width: '100%',
    overflow: 'hidden',
  },
  hairlineProgressFill: {
    height: '100%',
  },
});
