import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { RecallOutcome, RECALL_OPTIONS, RecallOptionMeta } from '../../types/study';
import { Eye, Check, X, ArrowRight } from 'lucide-react-native';

interface RecallRailProps {
  isRevealed: boolean;
  onReveal: () => void;
  onSelectRecall: (outcome: RecallOutcome) => void;
  disabled?: boolean;
}

export function RecallRail({
  isRevealed,
  onReveal,
  onSelectRecall,
  disabled = false,
}: RecallRailProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {!isRevealed ? (
        /* ============================================================= */
        /* LOWER-THUMB REVEAL AFFORDANCE (Question State)                */
        /* ============================================================= */
        <RevealBar onReveal={onReveal} disabled={disabled} />
      ) : (
        /* ============================================================= */
        /* BINARY RECALL CONTROLS (Revealed State)                       */
        /* ============================================================= */
        <View style={styles.binaryRow}>
          <RecallKey
            meta={RECALL_OPTIONS[0]} // Chưa thuộc
            onPress={() => onSelectRecall('forgotten')}
            disabled={disabled}
          />
          <RecallKey
            meta={RECALL_OPTIONS[1]} // Thuộc
            onPress={() => onSelectRecall('remembered')}
            disabled={disabled}
          />
        </View>
      )}
    </View>
  );
}

/**
 * RevealBar: Primary thumb-zone affordance to trigger reveal
 */
function RevealBar({
  onReveal,
  disabled,
}: {
  onReveal: () => void;
  disabled: boolean;
}) {
  const { theme } = useTheme();
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const triggerHaptic = () => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.selectionAsync();
    } catch {}
  };

  const handlePressIn = () => {
    if (disabled) return;
    triggerHaptic();

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 2,
        duration: 75,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.985,
        duration: 75,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (disabled) return;

    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Animated.View
      style={[
        styles.revealBarWrapper,
        {
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onReveal}
        disabled={disabled}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Xem đáp án. Chạm để mở đáp án."
        style={[
          styles.revealBarPlate,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.ink,
          },
        ]}
      >
        {/* Left Persimmon Trace */}
        <View style={[styles.revealSeam, { backgroundColor: theme.colors.accent }]} />

        <View style={styles.revealLabelRow}>
          <Eye size={18} color={theme.colors.ink} style={{ marginRight: 8 }} />
          <Text variant="heading" weight="700" color="ink">
            Xem đáp án
          </Text>
        </View>

        <Text variant="caption" color="inkTertiary">
          Chạm vào đây hoặc thẻ
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

/**
 * RecallKey: Binary choice (Chưa thuộc / Thuộc)
 */
function RecallKey({
  meta,
  onPress,
  disabled,
}: {
  meta: RecallOptionMeta;
  onPress: () => void;
  disabled: boolean;
}) {
  const { theme } = useTheme();
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const isRemembered = meta.outcome === 'remembered';

  const triggerHaptic = () => {
    if (Platform.OS === 'web') return;
    try {
      if (meta.haptic === 'medium') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch {}
  };

  const handlePressIn = () => {
    if (disabled) return;
    triggerHaptic();

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: meta.displacementY,
        duration: 75,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.97,
        duration: 75,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    if (disabled) return;

    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const borderColor = isRemembered ? theme.colors.ink : theme.colors.borderStrong;
  const accentTopSeam = isRemembered ? theme.colors.accent : 'transparent';
  const labelColor = isRemembered ? 'ink' : 'inkSecondary';
  const iconColor = isRemembered ? theme.colors.accent : theme.colors.inkTertiary;

  return (
    <Animated.View
      style={[
        styles.keyWrapper,
        {
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.88}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={disabled}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`${meta.label}. Đánh dấu rằng bạn ${meta.label.toLowerCase()} đáp án.`}
        style={[
          styles.keyPlate,
          {
            backgroundColor: isRemembered ? theme.colors.surface : theme.colors.canvasSubtle,
            borderColor,
          },
        ]}
      >
        {/* Top Accent Seam for Remembered */}
        {isRemembered && (
          <View style={[styles.topSeam, { backgroundColor: accentTopSeam }]} />
        )}

        <View style={styles.keyContentRow}>
          {isRemembered ? (
            <Check size={16} color={iconColor} style={{ marginRight: 6 }} />
          ) : (
            <X size={16} color={iconColor} style={{ marginRight: 6 }} />
          )}
          <Text
            variant="heading"
            weight={isRemembered ? '700' : '600'}
            color={labelColor}
          >
            {meta.label}
          </Text>
        </View>

        <Text variant="caption" color="inkTertiary" style={{ marginTop: 2 }}>
          {meta.sublabel}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  revealBarWrapper: {
    width: '100%',
  },
  revealBarPlate: {
    height: 56,
    borderRadius: 6,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingLeft: 20,
    position: 'relative',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: 0.05,
    elevation: 2,
  },
  revealSeam: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  revealLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  binaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  keyWrapper: {
    flex: 1,
  },
  keyPlate: {
    height: 58,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  topSeam: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
  },
  keyContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
