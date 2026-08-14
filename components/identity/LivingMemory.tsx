import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ArrowRight, Sparkles, Heart } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { TactilePressable } from '../ui/TactilePressable';
import { IdentitySpecimenProps } from './EditorialMemory';

/**
 * Direction C — Living Memory
 * - Philosophy: Knowledge as a living organism with retention lifecycle states (Dormant, Active, Retained, Evergreen).
 * - Composition: Open breathing space, floating rhythm beads, baseline connectors. ZERO outer Cards.
 * - Accent: Retention Pulse Beads & Soft Organic Rails.
 * - Geometry: Asymmetric capsule notches, rhythm dots.
 */
export function LivingMemory({ onRatingSelect, onStartReview }: IdentitySpecimenProps) {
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
      {/* SPECIMEN 1: START LEARNING (ORGANIC PULSE) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.pulseCircle, { backgroundColor: theme.colors.accent }]} />
          <Text variant="micro" weight="700" color="accent" style={styles.specimenLabel}>
            01 / LIVING PULSE PROMPT
          </Text>
        </View>

        <View style={styles.livingPromptCanvas}>
          {/* Centered Organic Numeral with Retention Pulse Rings */}
          <View style={styles.livingHeroContainer}>
            <View style={[styles.pulseHalo, { borderColor: theme.colors.accentSubtle }]}>
              <Text variant="display" weight="700" color="accent" style={styles.livingHugeNum}>
                42
              </Text>
            </View>
            <Text variant="title" weight="700" color="ink" style={{ marginTop: 8 }}>
              Memory Seeds Due
            </Text>
            <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
              Ready for retention watering · 14d cycle
            </Text>
          </View>

          {/* Organic Constellation Nodes (No rectangular cards) */}
          <View style={styles.constellationGrid}>
            <View style={[styles.constellationItem, { backgroundColor: theme.colors.canvasSubtle }]}>
              <View style={[styles.constellationDot, { backgroundColor: theme.colors.accent }]} />
              <View style={{ flex: 1 }}>
                <Text variant="body" weight="600" color="ink">
                  Japanese N3
                </Text>
                <Text variant="micro" color="inkTertiary">
                  18 due for review
                </Text>
              </View>
            </View>

            <View style={[styles.constellationItem, { backgroundColor: theme.colors.canvasSubtle }]}>
              <View style={[styles.constellationDot, { backgroundColor: theme.colors.stateWarning }]} />
              <View style={{ flex: 1 }}>
                <Text variant="body" weight="600" color="ink">
                  English Collocations
                </Text>
                <Text variant="micro" color="inkTertiary">
                  14 due for review
                </Text>
              </View>
            </View>

            <View style={[styles.constellationItem, { backgroundColor: theme.colors.canvasSubtle }]}>
              <View style={[styles.constellationDot, { backgroundColor: theme.colors.stateMastered }]} />
              <View style={{ flex: 1 }}>
                <Text variant="body" weight="600" color="ink">
                  Backend Systems
                </Text>
                <Text variant="micro" color="inkTertiary">
                  10 due for review
                </Text>
              </View>
            </View>
          </View>

          {/* Soft Organic Pill Action */}
          <TactilePressable
            tactileMode="depression"
            haptic="medium"
            onPress={onStartReview}
            style={[
              styles.livingPrimaryPill,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: 24,
              },
            ]}
          >
            <Text variant="body" weight="700" customColor={theme.colors.accentInk}>
              Nurture Memories (Start)
            </Text>
            <ArrowRight size={18} color={theme.colors.accentInk} />
          </TactilePressable>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 2: QUESTION STATE (DORMANT SEED FOCUS) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.pulseCircle, { backgroundColor: theme.colors.inkSecondary }]} />
          <Text variant="micro" weight="700" color="inkSecondary" style={styles.specimenLabel}>
            02 / QUESTION STATE (DORMANT FOCUS)
          </Text>
        </View>

        <View style={[styles.livingStudySpace, { backgroundColor: theme.colors.canvasSubtle }]}>
          {/* Subtle Life Ring Indicator */}
          <View style={styles.livingStateBeads}>
            <View style={[styles.bead, { backgroundColor: theme.colors.stateMastered }]} />
            <Text variant="micro" weight="600" color="inkTertiary">
              STABILITY: 6 DAYS · HEALTH: ACTIVE
            </Text>
          </View>

          {/* Central Floating Kanji Anchor */}
          <View style={styles.livingKanjiAnchor}>
            <Text variant="display" weight="700" color="ink" style={styles.livingKanji}>
              おもしろい
            </Text>
            <Text variant="callout" color="inkSecondary" style={{ marginTop: 6 }}>
              omoshiroi
            </Text>
          </View>

          {/* Dissolve Prompt */}
          <View style={styles.livingPromptFoot}>
            <Text variant="caption" weight="600" color="accent">
              ✦ Tap to awaken meaning
            </Text>
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 3: REVEALED STATE (BLOOM CONTEXT) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.pulseCircle, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            03 / REVEALED STATE (BLOOM EXPANSION)
          </Text>
        </View>

        <View style={[styles.livingStudySpace, { backgroundColor: theme.colors.canvasSubtle }]}>
          <View style={styles.livingStateBeads}>
            <View style={[styles.bead, { backgroundColor: theme.colors.stateSuccess }]} />
            <Text variant="micro" weight="600" color="success">
              MEMORY TRACE AWAKENED
            </Text>
          </View>

          <View style={styles.livingKanjiAnchor}>
            <Text variant="title" weight="700" color="ink">
              おもしろい
            </Text>
          </View>

          {/* Gentle Bloom Meaning Display */}
          <View style={styles.livingMeaningBloom}>
            <Text variant="heading" weight="700" align="center" color="ink">
              Thú vị · Hấp dẫn · Vui vẻ
            </Text>
            <Text variant="body" color="inkSecondary" align="center" style={{ marginTop: 8 }}>
              「この小説はとてもおもしろい。」
            </Text>
            <Text variant="caption" color="inkTertiary" align="center" style={{ marginTop: 2 }}>
              Cuốn tiểu thuyết này rất thú vị.
            </Text>
          </View>

          {/* 4 State Transition Beads */}
          <View style={styles.livingRatingGrid}>
            {[
              { key: 'again', label: 'Lại', time: '<10p', color: theme.colors.stateDestructive },
              { key: 'hard', label: 'Khó', time: '2d', color: theme.colors.stateWarning },
              { key: 'good', label: 'Tốt', time: '6d', color: theme.colors.accent },
              { key: 'easy', label: 'Dễ', time: '12d', color: theme.colors.stateMastered },
            ].map((bd) => {
              const isSelected = chosenRating === bd.key;
              return (
                <TactilePressable
                  key={bd.key}
                  tactileMode="scale"
                  haptic="selection"
                  onPress={() => handleRating(bd.key)}
                  style={[
                    styles.livingRatingBead,
                    {
                      backgroundColor: isSelected ? bd.color : theme.colors.surface,
                      borderColor: isSelected ? bd.color : theme.colors.border,
                      borderRadius: 16,
                    },
                  ]}
                >
                  <Text
                    variant="caption"
                    weight="700"
                    customColor={isSelected ? '#FFFFFF' : bd.color}
                  >
                    {bd.label}
                  </Text>
                  <Text
                    variant="micro"
                    customColor={isSelected ? '#FFFFFF' : theme.colors.inkTertiary}
                  >
                    {bd.time}
                  </Text>
                </TactilePressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 4: COMPLETION (ORGANIC FLOURISH) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.pulseCircle, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            04 / COMPLETION (FLOURISH RESTRAINT)
          </Text>
        </View>

        <View style={[styles.livingCompletionLayout, { backgroundColor: theme.colors.canvasSubtle }]}>
          <View style={{ alignItems: 'center' }}>
            <View style={[styles.flourishDot, { backgroundColor: theme.colors.stateSuccess }]} />
            <Text variant="title" weight="700" color="ink" style={{ marginTop: 10 }}>
              12 Seeds Deepened
            </Text>
            <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
              Daily retention equilibrium maintained
            </Text>
          </View>

          {/* Floating Organic Stat Clusters */}
          <View style={styles.flourishStatRow}>
            <View style={styles.flourishStatCol}>
              <Text variant="title" weight="700" color="ink">
                12
              </Text>
              <Text variant="micro" color="inkTertiary">
                NURTURED
              </Text>
            </View>

            <View style={styles.flourishStatCol}>
              <Text variant="title" weight="700" color="success">
                9
              </Text>
              <Text variant="micro" color="success">
                EVERGREEN
              </Text>
            </View>

            <View style={styles.flourishStatCol}>
              <Text variant="title" weight="700" color="warning">
                3
              </Text>
              <Text variant="micro" color="warning">
                GROWING
              </Text>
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
  pulseCircle: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  specimenLabel: {
    letterSpacing: 1,
  },
  livingPromptCanvas: {
    gap: 20,
  },
  livingHeroContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  pulseHalo: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  livingHugeNum: {
    fontSize: 44,
    lineHeight: 48,
  },
  constellationGrid: {
    gap: 8,
  },
  constellationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    gap: 12,
  },
  constellationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  livingPrimaryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  livingStudySpace: {
    padding: 24,
    borderRadius: 20,
    minHeight: 240,
    justifyContent: 'space-between',
  },
  livingStateBeads: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bead: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  livingKanjiAnchor: {
    alignItems: 'center',
    marginVertical: 12,
  },
  livingKanji: {
    fontSize: 38,
    lineHeight: 44,
  },
  livingPromptFoot: {
    alignItems: 'center',
    paddingTop: 8,
  },
  livingMeaningBloom: {
    paddingVertical: 12,
  },
  livingRatingGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  livingRatingBead: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  livingCompletionLayout: {
    padding: 24,
    borderRadius: 20,
    gap: 20,
  },
  flourishDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  flourishStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  flourishStatCol: {
    alignItems: 'center',
  },
});
