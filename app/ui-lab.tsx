import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import {
  Sparkles,
  BookOpen,
  Layers,
  Palette,
  Eye,
  EyeOff,
  Compass,
  Zap,
  Leaf,
} from 'lucide-react-native';

import { useTheme, PALETTES } from '../theme';
import { PaletteKey } from '../types/theme';
import {
  Screen,
  Text,
  Badge,
  TactilePressable,
} from '../components/ui';
import { EditorialMemory } from '../components/identity/EditorialMemory';
import { KineticMemory } from '../components/identity/KineticMemory';
import { LivingMemory } from '../components/identity/LivingMemory';

export type IdentityDirectionKey = 'editorial' | 'kinetic' | 'living';

export default function UILabScreen() {
  const { theme, paletteKey, setPaletteKey } = useTheme();
  const { width: windowWidth } = useWindowDimensions();

  // Active Identity Direction: 'editorial' | 'kinetic' | 'living'
  const [activeDirection, setActiveDirection] = useState<IdentityDirectionKey>('editorial');

  // Focus Mode toggle: hides dev chrome so specimens can be evaluated purely
  const [focusMode, setFocusMode] = useState<boolean>(false);

  // Selected feedback rating state
  const [selectedRating, setSelectedRating] = useState<string | null>(null);

  const directionMetadata = {
    editorial: {
      title: 'Direction A: Editorial Memory',
      subtitle: 'Knowledge as an annotated codex · Open canvas · Margin Index Rail',
      accentMotif: 'Persimmon Left Seam & Baseline Landmark',
      geometry: 'Margin tabs & clean baseline hairlines',
      icon: BookOpen,
    },
    kinetic: {
      title: 'Direction B: Kinetic Memory',
      subtitle: 'Memory as physical force · Stack displacement · Mechanical tension',
      accentMotif: 'Pressure notches & 3D Keycap rails',
      geometry: 'Stepped chamfered notches & offset slabs',
      icon: Zap,
    },
    living: {
      title: 'Direction C: Living Memory',
      subtitle: 'Knowledge as living states · Constellation rhythm · Breathing space',
      accentMotif: 'Retention pulse beads & organic rails',
      geometry: 'Asymmetric capsule curves & rhythm nodes',
      icon: Leaf,
    },
  };

  const currentMeta = directionMetadata[activeDirection];
  const IconComponent = currentMeta.icon;

  return (
    <Screen scrollable backgroundColor={theme.colors.canvas}>
      {/* =================================================================== */}
      {/* DEV CHROME & CONTROLS (HIDDEN IN FOCUS MODE) */}
      {/* =================================================================== */}
      {!focusMode && (
        <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
          <View style={styles.headerTop}>
            <View style={styles.headerBadgeRow}>
              <Badge label="PHASE 0.5" variant="accent" size="sm" />
              <View style={{ width: 8 }} />
              <Badge label="IDENTITY LAB" variant="neutral" size="sm" />
            </View>

            <Text variant="title" weight="700" style={{ marginTop: 6 }}>
              MemoFlow DNA Exploration
            </Text>
            <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
              Viewport: {Math.round(windowWidth)}pt · Focus on Distinctiveness & Spatial Memory
            </Text>
          </View>

          {/* 3 Identity Directions Switcher */}
          <View style={[styles.directionTabBar, { backgroundColor: theme.colors.canvasSubtle }]}>
            {(['editorial', 'kinetic', 'living'] as const).map((dirKey) => {
              const isSelected = activeDirection === dirKey;
              const meta = directionMetadata[dirKey];
              return (
                <TactilePressable
                  key={dirKey}
                  tactileMode="scale"
                  haptic="selection"
                  onPress={() => setActiveDirection(dirKey)}
                  style={[
                    styles.directionTabItem,
                    isSelected && [
                      styles.directionTabItemSelected,
                      {
                        backgroundColor: theme.colors.surface,
                        borderColor: theme.colors.border,
                        ...theme.depth.subtle,
                      },
                    ],
                  ]}
                >
                  <Text
                    variant="caption"
                    weight={isSelected ? '700' : '500'}
                    color={isSelected ? 'accent' : 'inkSecondary'}
                  >
                    {dirKey === 'editorial'
                      ? 'A. Editorial'
                      : dirKey === 'kinetic'
                      ? 'B. Kinetic'
                      : 'C. Living'}
                  </Text>
                </TactilePressable>
              );
            })}
          </View>
        </View>
      )}

      {/* =================================================================== */}
      {/* FOCUS MODE FLOATING TOGGLE BAR */}
      {/* =================================================================== */}
      <View style={[styles.focusModeBar, { borderBottomColor: theme.colors.divider }]}>
        <View style={styles.focusModeLeft}>
          <IconComponent size={16} color={theme.colors.accent} style={{ marginRight: 6 }} />
          <Text variant="callout" weight="700" color="ink">
            {currentMeta.title.split(':')[1]}
          </Text>
        </View>

        <TactilePressable
          tactileMode="scale"
          haptic="selection"
          onPress={() => setFocusMode(!focusMode)}
          style={[
            styles.focusButton,
            {
              backgroundColor: focusMode ? theme.colors.ink : theme.colors.canvasSubtle,
              borderColor: theme.colors.border,
            },
          ]}
        >
          {focusMode ? (
            <>
              <Eye size={14} color={theme.colors.inkInverse} style={{ marginRight: 4 }} />
              <Text variant="caption" weight="600" customColor={theme.colors.inkInverse}>
                Exit Focus
              </Text>
            </>
          ) : (
            <>
              <EyeOff size={14} color={theme.colors.ink} style={{ marginRight: 4 }} />
              <Text variant="caption" weight="600" color="ink">
                Focus Mode
              </Text>
            </>
          )}
        </TactilePressable>
      </View>

      {/* =================================================================== */}
      {/* MAIN SPECIMENS CONTAINER */}
      {/* =================================================================== */}
      <View style={styles.bodyContainer}>
        {/* Direction Meta Description (Hidden in focus mode) */}
        {!focusMode && (
          <View style={[styles.metaBanner, { backgroundColor: theme.colors.canvasSubtle, borderColor: theme.colors.border }]}>
            <Text variant="callout" weight="700" color="ink">
              {currentMeta.title}
            </Text>
            <Text variant="body" color="inkSecondary" style={{ marginTop: 2 }}>
              {currentMeta.subtitle}
            </Text>
            <View style={styles.metaTraitsRow}>
              <Text variant="caption" color="accent" weight="600">
                ✦ Accent: {currentMeta.accentMotif}
              </Text>
            </View>
          </View>
        )}

        {/* 4 Unified Identity Specimens for Active Direction */}
        {activeDirection === 'editorial' && (
          <EditorialMemory
            onRatingSelect={setSelectedRating}
            onStartReview={() => {}}
          />
        )}

        {activeDirection === 'kinetic' && (
          <KineticMemory
            onRatingSelect={setSelectedRating}
            onStartReview={() => {}}
          />
        )}

        {activeDirection === 'living' && (
          <LivingMemory
            onRatingSelect={setSelectedRating}
            onStartReview={() => {}}
          />
        )}

        {/* =================================================================== */}
        {/* PALETTE DISCIPLINE NOTE (AT BOTTOM) */}
        {/* =================================================================== */}
        {!focusMode && (
          <View style={[styles.paletteFooterCard, { borderColor: theme.colors.border }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
              <Palette size={15} color={theme.colors.accent} style={{ marginRight: 6 }} />
              <Text variant="caption" weight="700" color="ink">
                Active Locked System: Warm Editorial & Persimmon Ember
              </Text>
            </View>
            <Text variant="caption" color="inkTertiary">
              Canvas: #FBF9F5 · Ink: #1C1A17 · Accent: #E25C38 · Mastered: #2E7D56.
              Tất cả 3 directions đều sử dụng chung palette chuẩn để đánh giá khách quan về Spatial, Typography & Tactile DNA.
            </Text>
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTop: {
    marginBottom: 12,
  },
  headerBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  directionTabBar: {
    flexDirection: 'row',
    borderRadius: 8,
    padding: 3,
  },
  directionTabItem: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  directionTabItemSelected: {
    borderWidth: 1,
  },
  focusModeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  focusModeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  focusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
    borderWidth: 1,
  },
  bodyContainer: {
    padding: 20,
    gap: 24,
  },
  metaBanner: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
  },
  metaTraitsRow: {
    marginTop: 4,
  },
  paletteFooterCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginTop: 12,
  },
  bottomSpacer: {
    height: 48,
  },
});
