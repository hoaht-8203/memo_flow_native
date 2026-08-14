import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import { Screen, Text, Divider, Progress } from '../../components/ui';
import { MOCK_LEARNING_STATS } from '../../mocks';

export default function ProgressScreen() {
  const { theme } = useTheme();

  return (
    <Screen scrollable backgroundColor={theme.colors.canvas}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="micro" weight="700" color="inkTertiary" style={styles.headerTag}>
            KẾT QUẢ TÍCH LŨY
          </Text>
          <Text variant="largeTitle" weight="700" color="ink" style={{ marginTop: 2 }}>
            Tiến trình học tập
          </Text>
          <Text variant="body" color="inkSecondary" style={{ marginTop: 4 }}>
            Chuỗi {MOCK_LEARNING_STATS.studyStreak} ngày liên tục · Tỷ lệ duy trì 7 ngày: {Math.round(MOCK_LEARNING_STATS.retentionRate7Days * 100)}%
          </Text>
        </View>

        <Divider spacing={12} color={theme.colors.divider} />

        {/* Minimal Tabular Summary (Editorial Restraint) */}
        <View style={[styles.summaryTable, { borderTopColor: theme.colors.ink, borderBottomColor: theme.colors.divider }]}>
          <View style={styles.summaryCol}>
            <Text variant="display" weight="700" color="ink">
              {MOCK_LEARNING_STATS.masteredCount}
            </Text>
            <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
              Đã thuộc lâu dài
            </Text>
          </View>

          <View style={styles.summaryCol}>
            <Text variant="display" weight="700" color="accent">
              {MOCK_LEARNING_STATS.learningCount}
            </Text>
            <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
              Đang củng cố
            </Text>
          </View>
        </View>

        {/* Weekly Forecast Minimalist Row */}
        <View style={styles.forecastSection}>
          <Text variant="heading" weight="700" color="ink">
            Dự báo lịch ôn tuần tới
          </Text>
          <View style={styles.forecastRow}>
            {MOCK_LEARNING_STATS.weeklyForecast.map((item, idx) => (
              <View key={idx} style={[styles.forecastItem, { borderBottomColor: theme.colors.divider }]}>
                <Text variant="caption" weight="600" color={idx === 0 ? 'accent' : 'inkSecondary'}>
                  {item.dayLabel}
                </Text>
                <Text variant="callout" weight="700" color="ink" style={{ marginTop: 4 }}>
                  {item.dueCount}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    gap: 4,
  },
  headerTag: {
    letterSpacing: 1.2,
  },
  summaryTable: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 18,
    borderTopWidth: 2,
    borderBottomWidth: 1,
  },
  summaryCol: {
    alignItems: 'center',
  },
  forecastSection: {
    gap: 12,
  },
  forecastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  forecastItem: {
    alignItems: 'center',
    paddingVertical: 8,
    flex: 1,
    borderBottomWidth: 1,
  },
  phasePlaceholderBox: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
