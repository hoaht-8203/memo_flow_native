import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';

interface StudyHeaderProps {
  current: number;
  total: number;
  onClose: () => void;
}

export function StudyHeader({ current, total, onClose }: StudyHeaderProps) {
  const { theme } = useTheme();

  const currentStr = `0${current}`.slice(-2);
  const totalStr = `0${total}`.slice(-2);
  const ratio = total > 0 ? Math.min(1, current / total) : 0;
  const progressPercent = `${Math.round(ratio * 100)}%` as `${number}%`;

  // Close button tactile animation
  const closeScale = useRef(new Animated.Value(1)).current;
  const closeOpacity = useRef(new Animated.Value(0.85)).current;

  const triggerHaptic = () => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
  };

  const handlePressIn = () => {
    triggerHaptic();
    Animated.parallel([
      Animated.timing(closeScale, {
        toValue: 0.9,
        duration: 75,
        useNativeDriver: true,
      }),
      Animated.timing(closeOpacity, {
        toValue: 0.5,
        duration: 75,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(closeScale, {
        toValue: 1,
        friction: 6,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.timing(closeOpacity, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.headerContainer}>
      {/* Top Row: Close icon (left) & Page/Card Index (right) */}
      <View style={styles.topRow}>
        {/* Borderless Minimal Close Control (44x44pt hit target) */}
        <Animated.View
          style={[
            styles.closeWrapper,
            {
              transform: [{ scale: closeScale }],
              opacity: closeOpacity,
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onClose}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Đóng và tạm dừng phiên học"
            style={styles.closeHitTarget}
          >
            <X size={20} color={theme.colors.ink} strokeWidth={2} />
          </TouchableOpacity>
        </Animated.View>

        {/* Quiet Editorial Reading Index */}
        <View style={styles.indexContainer}>
          <Text variant="caption" weight="700" color="ink">
            {currentStr} <Text variant="caption" color="inkTertiary">/ {totalStr}</Text>
          </Text>
        </View>
      </View>

      {/* Editorial Ultra-Thin Baseline Hairline Progress Trace */}
      <View style={[styles.hairlineTrack, { backgroundColor: theme.colors.divider }]}>
        <View
          style={[
            styles.hairlineFill,
            {
              width: progressPercent,
              backgroundColor: theme.colors.accent,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 2,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 40,
  },
  closeWrapper: {
    width: 44,
    height: 44,
    marginLeft: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeHitTarget: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hairlineTrack: {
    height: 1.5,
    width: '100%',
    overflow: 'hidden',
    borderRadius: 1,
  },
  hairlineFill: {
    height: '100%',
  },
});
