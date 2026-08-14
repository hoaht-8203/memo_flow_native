import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ArrowRight, Layers, Zap, CheckCircle } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { TactilePressable } from '../ui/TactilePressable';
import { IdentitySpecimenProps } from './EditorialMemory';

/**
 * Direction B — Kinetic Memory
 * - Philosophy: Memory as physical force, mechanical plates & elastic tension.
 * - Composition: Physical tactile slabs, stack displacement (offset underlayer), mechanical notches.
 * - Accent: Mechanical Pressure Notches & Keycap Bottom Rails.
 * - Geometry: Stepped notches, mechanical chamfered tabs.
 */
export function KineticMemory({ onRatingSelect, onStartReview }: IdentitySpecimenProps) {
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
      {/* SPECIMEN 1: START LEARNING (TACTILE STACK) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.kineticDot, { backgroundColor: theme.colors.accent }]} />
          <Text variant="micro" weight="700" color="accent" style={styles.specimenLabel}>
            01 / KINETIC STACK PROMPT
          </Text>
        </View>

        {/* Tactile Slab with Physical Offset Underlayer */}
        <View style={styles.stackWrapper}>
          {/* Underlayer (Offset 4px) */}
          <View
            style={[
              styles.stackUnderlayer,
              {
                backgroundColor: theme.colors.borderStrong,
                borderColor: theme.colors.ink,
              },
            ]}
          />

          {/* Foreground Mechanical Plate */}
          <View
            style={[
              styles.kineticPlate,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.ink,
              },
            ]}
          >
            {/* Top Mechanical Notch */}
            <View style={styles.plateNotchRow}>
              <View style={[styles.pressureNotch, { backgroundColor: theme.colors.accent }]} />
              <Text variant="micro" weight="700" color="inkTertiary">
                PRESSURE LOAD: 42 DUE
              </Text>
            </View>

            <View style={styles.promptCountRow}>
              <Text variant="display" weight="700" color="ink" style={styles.hugeKineticNum}>
                42
              </Text>
              <View style={{ flex: 1 }}>
                <Text variant="title" weight="700" color="ink">
                  Pending Reviews
                </Text>
                <Text variant="caption" color="inkSecondary">
                  High retention load · 14d continuous
                </Text>
              </View>
            </View>

            {/* Stepped Categories */}
            <View style={styles.steppedCategoryList}>
              <View style={[styles.steppedRow, { backgroundColor: theme.colors.canvasSubtle }]}>
                <Text variant="body" weight="600" color="ink">
                  Japanese N3
                </Text>
                <View style={[styles.steppedCapsule, { backgroundColor: theme.colors.accentSubtle }]}>
                  <Text variant="caption" weight="700" color="accent">
                    18
                  </Text>
                </View>
              </View>

              <View style={[styles.steppedRow, { backgroundColor: theme.colors.canvasSubtle }]}>
                <Text variant="body" weight="600" color="ink">
                  English Collocations
                </Text>
                <View style={[styles.steppedCapsule, { backgroundColor: theme.colors.canvas }]}>
                  <Text variant="caption" weight="700" color="ink">
                    14
                  </Text>
                </View>
              </View>

              <View style={[styles.steppedRow, { backgroundColor: theme.colors.canvasSubtle }]}>
                <Text variant="body" weight="600" color="ink">
                  Backend Systems
                </Text>
                <View style={[styles.steppedCapsule, { backgroundColor: theme.colors.canvas }]}>
                  <Text variant="caption" weight="700" color="ink">
                    10
                  </Text>
                </View>
              </View>
            </View>

            {/* Heavy Keycap Mechanical Button */}
            <TactilePressable
              tactileMode="depression"
              haptic="medium"
              onPress={onStartReview}
              style={[
                styles.keycapButton,
                {
                  backgroundColor: theme.colors.accent,
                  borderBottomColor: theme.colors.accentPressed,
                  borderColor: theme.colors.ink,
                },
              ]}
            >
              <Text variant="body" weight="700" customColor={theme.colors.accentInk}>
                Discharge Queue (Start)
              </Text>
              <ArrowRight size={18} color={theme.colors.accentInk} />
            </TactilePressable>
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 2: QUESTION STATE (SEALED MECHANICAL TENSION) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.kineticDot, { backgroundColor: theme.colors.inkSecondary }]} />
          <Text variant="micro" weight="700" color="inkSecondary" style={styles.specimenLabel}>
            02 / QUESTION STATE (MECHANICAL TENSION)
          </Text>
        </View>

        <View style={styles.stackWrapper}>
          <View
            style={[
              styles.stackUnderlayer,
              {
                backgroundColor: theme.colors.borderStrong,
                borderColor: theme.colors.ink,
              },
            ]}
          />

          <View
            style={[
              styles.kineticPlate,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.ink,
                minHeight: 220,
                justifyContent: 'space-between',
              },
            ]}
          >
            <View style={styles.plateNotchRow}>
              <View style={[styles.pressureNotch, { backgroundColor: theme.colors.stateWarning }]} />
              <Text variant="micro" weight="700" color="inkTertiary">
                SLOT #03 · TENSION RESISTANCE 0.25
              </Text>
            </View>

            {/* Heavy Kanji Center */}
            <View style={styles.kineticKanjiCenter}>
              <Text variant="display" weight="700" align="center" style={styles.kineticKanji}>
                おもしろい
              </Text>
              <Text variant="callout" color="inkSecondary" align="center" style={{ marginTop: 6 }}>
                omoshiroi
              </Text>
            </View>

            {/* Split Seam Prompt */}
            <View style={[styles.kineticSplitSeam, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.canvasSubtle }]}>
              <Zap size={14} color={theme.colors.accent} style={{ marginRight: 6 }} />
              <Text variant="caption" weight="700" color="ink">
                PRESS TO SPLIT SEAM & REVEAL
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 3: REVEALED STATE (SPLIT MECHANICAL EXPANSION) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.kineticDot, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            03 / REVEALED STATE (EXPANDED SEAM)
          </Text>
        </View>

        <View style={styles.stackWrapper}>
          <View
            style={[
              styles.stackUnderlayer,
              {
                backgroundColor: theme.colors.borderStrong,
                borderColor: theme.colors.ink,
              },
            ]}
          />

          <View
            style={[
              styles.kineticPlate,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.ink,
              },
            ]}
          >
            <View style={styles.plateNotchRow}>
              <View style={[styles.pressureNotch, { backgroundColor: theme.colors.stateSuccess }]} />
              <Text variant="micro" weight="700" color="success">
                SEAM DISCHARGED · RATING OPEN
              </Text>
            </View>

            {/* Split Header */}
            <View style={{ alignItems: 'center', marginVertical: 8 }}>
              <Text variant="title" weight="700" color="ink">
                おもしろい
              </Text>
            </View>

            {/* Mechanical Reveal Cavity */}
            <View
              style={[
                styles.kineticCavity,
                {
                  backgroundColor: theme.colors.canvasSubtle,
                  borderColor: theme.colors.ink,
                },
              ]}
            >
              <Text variant="heading" weight="700" align="center" color="ink">
                Thú vị · Hấp dẫn
              </Text>
              <Text variant="body" color="inkSecondary" align="center" style={{ marginTop: 6 }}>
                「この小説はとてもおもしろい。」
              </Text>
            </View>

            {/* 4 Mechanical Push Buttons */}
            <View style={styles.mechanicalSwitchGrid}>
              {[
                { key: 'again', label: 'Lại', hint: 'Fail', color: theme.colors.stateDestructive },
                { key: 'hard', label: 'Khó', hint: '2d', color: theme.colors.stateWarning },
                { key: 'good', label: 'Tốt', hint: '6d', color: theme.colors.accent },
                { key: 'easy', label: 'Dễ', hint: '12d', color: theme.colors.stateMastered },
              ].map((sw) => {
                const isSelected = chosenRating === sw.key;
                return (
                  <TactilePressable
                    key={sw.key}
                    tactileMode="depression"
                    haptic="selection"
                    onPress={() => handleRating(sw.key)}
                    style={[
                      styles.mechanicalSwitch,
                      {
                        backgroundColor: isSelected ? sw.color : theme.colors.surface,
                        borderColor: theme.colors.ink,
                        borderBottomWidth: isSelected ? 1 : 3,
                        borderBottomColor: theme.colors.ink,
                      },
                    ]}
                  >
                    <Text
                      variant="caption"
                      weight="700"
                      customColor={isSelected ? '#FFFFFF' : theme.colors.ink}
                    >
                      {sw.label}
                    </Text>
                    <Text
                      variant="micro"
                      customColor={isSelected ? '#FFFFFF' : theme.colors.inkTertiary}
                    >
                      {sw.hint}
                    </Text>
                  </TactilePressable>
                );
              })}
            </View>
          </View>
        </View>
      </View>

      {/* =================================================================== */}
      {/* SPECIMEN 4: COMPLETION (SETTLED MECHANICAL BALANCE) */}
      {/* =================================================================== */}
      <View style={styles.specimenSection}>
        <View style={styles.specimenTagRow}>
          <View style={[styles.kineticDot, { backgroundColor: theme.colors.stateSuccess }]} />
          <Text variant="micro" weight="700" color="success" style={styles.specimenLabel}>
            04 / COMPLETION (EQUILIBRIUM)
          </Text>
        </View>

        <View style={styles.stackWrapper}>
          <View
            style={[
              styles.stackUnderlayer,
              {
                backgroundColor: theme.colors.borderStrong,
                borderColor: theme.colors.ink,
              },
            ]}
          />

          <View
            style={[
              styles.kineticPlate,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.ink,
                padding: 20,
              },
            ]}
          >
            <View style={{ alignItems: 'center', marginBottom: 16 }}>
              <CheckCircle size={28} color={theme.colors.stateSuccess} />
              <Text variant="title" weight="700" color="ink" style={{ marginTop: 8 }}>
                Stack Equilibrium Reached
              </Text>
              <Text variant="caption" color="inkSecondary">
                12 items resolved in this physical cycle
              </Text>
            </View>

            {/* Stepped Mechanical Counters */}
            <View style={styles.equilibriumRow}>
              <View style={[styles.equilibriumBox, { borderColor: theme.colors.ink }]}>
                <Text variant="heading" weight="700" color="ink">
                  12
                </Text>
                <Text variant="micro" color="inkTertiary">
                  PROCESSED
                </Text>
              </View>

              <View style={[styles.equilibriumBox, { borderColor: theme.colors.ink, backgroundColor: theme.colors.stateSuccessSubtle }]}>
                <Text variant="heading" weight="700" color="success">
                  9
                </Text>
                <Text variant="micro" color="success">
                  STABILIZED
                </Text>
              </View>

              <View style={[styles.equilibriumBox, { borderColor: theme.colors.ink, backgroundColor: theme.colors.stateWarningSubtle }]}>
                <Text variant="heading" weight="700" color="warning">
                  3
                </Text>
                <Text variant="micro" color="warning">
                  UNSTABLE
                </Text>
              </View>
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
  kineticDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  specimenLabel: {
    letterSpacing: 1,
  },
  stackWrapper: {
    position: 'relative',
  },
  stackUnderlayer: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
    borderWidth: 1.5,
    borderRadius: 6,
  },
  kineticPlate: {
    borderWidth: 1.5,
    borderRadius: 6,
    padding: 18,
    gap: 16,
  },
  plateNotchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pressureNotch: {
    width: 14,
    height: 4,
    borderRadius: 1,
  },
  promptCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  hugeKineticNum: {
    fontSize: 56,
    lineHeight: 60,
  },
  steppedCategoryList: {
    gap: 8,
  },
  steppedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 4,
  },
  steppedCapsule: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  keycapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 4,
    borderWidth: 1.5,
    borderBottomWidth: 4,
    gap: 8,
  },
  kineticKanjiCenter: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  kineticKanji: {
    fontSize: 38,
    lineHeight: 44,
  },
  kineticSplitSeam: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderRadius: 4,
  },
  kineticCavity: {
    padding: 16,
    borderRadius: 4,
    borderWidth: 1,
    marginVertical: 4,
  },
  mechanicalSwitchGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  mechanicalSwitch: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 4,
    borderWidth: 1.5,
  },
  equilibriumRow: {
    flexDirection: 'row',
    gap: 8,
  },
  equilibriumBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1.5,
    borderRadius: 4,
  },
});
