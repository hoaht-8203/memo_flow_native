import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../theme';

export interface ProgressProps {
  value?: number; // 0.0 to 1.0
  current?: number;
  total?: number;
  height?: number;
  trackColor?: string;
  fillColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function Progress({
  value,
  current,
  total,
  height = 6,
  trackColor,
  fillColor,
  style,
}: ProgressProps) {
  const { theme } = useTheme();

  let ratio = 0;
  if (typeof value === 'number') {
    ratio = Math.max(0, Math.min(1, value));
  } else if (typeof current === 'number' && typeof total === 'number' && total > 0) {
    ratio = Math.max(0, Math.min(1, current / total));
  }

  const percentage = `${Math.round(ratio * 100)}%` as `${number}%`;

  return (
    <View
      style={[
        styles.track,
        {
          height,
          backgroundColor: trackColor || theme.colors.canvasSubtle,
          borderRadius: theme.radius.pill,
        },
        style,
      ]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100) }}
    >
      <View
        style={[
          styles.fill,
          {
            width: percentage,
            backgroundColor: fillColor || theme.colors.accent,
            borderRadius: theme.radius.pill,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
