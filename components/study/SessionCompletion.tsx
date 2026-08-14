import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Text } from '../ui/Text';
import { KineticCTA } from '../ui/KineticCTA';
import { Divider } from '../ui/Divider';

interface SessionCompletionProps {
  reviewedCount: number;
  rememberedCount: number;
  learningCount: number;
  dailyGoalCompleted: number;
  dailyGoalTotal: number;
  remainingDueCount: number;
  onFinish: () => void;
  onRestart: () => void;
}

export function SessionCompletion({
  reviewedCount,
  rememberedCount,
  learningCount,
  dailyGoalCompleted,
  dailyGoalTotal,
  remainingDueCount,
  onFinish,
  onRestart,
}: SessionCompletionProps) {
  const { theme } = useTheme();

  const isGoalReached = dailyGoalCompleted >= dailyGoalTotal;
  const goalPercent = Math.round((dailyGoalCompleted / dailyGoalTotal) * 100);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <CheckCircle2 size={36} color={theme.colors.stateSuccess} />
        <Text variant="display" weight="700" color="ink" style={{ marginTop: 12 }}>
          Hoàn thành phiên học
        </Text>
        <Text variant="body" color="inkSecondary" style={{ marginTop: 4 }}>
          Bạn đã hoàn thành {reviewedCount} lượt ôn tập trong phiên này.
        </Text>
      </View>

      <Divider spacing={16} color={theme.colors.divider} />

      {/* Editorial Summary Table (Math 100% reconciled) */}
      <View style={[styles.statsTable, { borderTopColor: theme.colors.ink, borderBottomColor: theme.colors.divider }]}>
        <View style={styles.statCol}>
          <Text variant="display" weight="700" color="ink">
            {reviewedCount}
          </Text>
          <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
            Tổng đã ôn
          </Text>
        </View>

        <View style={styles.statCol}>
          <Text variant="display" weight="700" color="success">
            {rememberedCount}
          </Text>
          <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
            Nhớ được
          </Text>
        </View>

        <View style={styles.statCol}>
          <Text variant="display" weight="700" color="warning">
            {learningCount}
          </Text>
          <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
            Cần củng cố
          </Text>
        </View>
      </View>

      {/* Daily Goal Context (Dynamic, not hardcoded) */}
      <View style={[styles.goalContextCard, { backgroundColor: theme.colors.canvasSubtle, borderColor: theme.colors.border }]}>
        <Text variant="micro" weight="700" color="inkTertiary" style={{ letterSpacing: 0.8 }}>
          MỤC TIÊU HÔM NAY
        </Text>
        <Text variant="body" weight="600" color="ink" style={{ marginTop: 4 }}>
          {dailyGoalCompleted} / {dailyGoalTotal} thẻ ({goalPercent}% {isGoalReached ? '— Đã đạt mục tiêu ngày!' : 'hoàn thành'})
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionCol}>
        <KineticCTA
          label="Về Hôm nay"
          sublabel="Trở lại tổng quan lịch học"
          variant="primary"
          rightIcon={<ArrowRight size={18} color={theme.colors.accent} />}
          onPress={onFinish}
        />

        <KineticCTA
          label={remainingDueCount > 0 ? 'Ôn thêm phiên tiếp theo' : 'Ôn thêm thẻ tự chọn'}
          sublabel={remainingDueCount > 0 ? `Còn ${remainingDueCount} thẻ đang chờ` : 'Củng cố kiến thức đã thuộc'}
          variant="secondary"
          rightIcon={<RotateCcw size={16} color={theme.colors.ink} />}
          onPress={onRestart}
          style={{ marginTop: 8 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  header: {
    paddingTop: 4,
  },
  statsTable: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 18,
    borderTopWidth: 2,
    borderBottomWidth: 1,
    marginVertical: 4,
  },
  statCol: {
    alignItems: 'center',
  },
  goalContextCard: {
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    gap: 2,
  },
  actionCol: {
    gap: 4,
    paddingTop: 12,
  },
});
