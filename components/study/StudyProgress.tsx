import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';

interface StudyProgressProps {
  current: number;
  total: number;
}

export function StudyProgress({ current, total }: StudyProgressProps) {
  const { theme } = useTheme();

  const currentStr = `0${current}`.slice(-2);
  const totalStr = `0${total}`.slice(-2);
  const ratio = total > 0 ? Math.min(1, current / total) : 0;
  const progressPercent = `${Math.round(ratio * 100)}%` as `${number}%`;

  return (
    <View style={styles.container}>
      <View style={styles.metaRow}>
        <Text variant="caption" weight="700" color="ink">
          {currentStr} <Text variant="caption" color="inkTertiary">/ {totalStr}</Text>
        </Text>
        <Text variant="micro" weight="700" color="inkTertiary" style={{ letterSpacing: 0.8 }}>
          THẺ ĐẾN HẠN
        </Text>
      </View>

      {/* Slim 2.5px Progress Trace */}
      <View style={[styles.track, { backgroundColor: theme.colors.divider }]}>
        <View
          style={[
            styles.fill,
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
  container: {
    gap: 6,
    flex: 1,
    marginHorizontal: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  track: {
    height: 2.5,
    borderRadius: 1.5,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
  },
});
