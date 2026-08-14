import React, { useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, CheckCircle2, BookOpen } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Screen, Text, KineticCTA, Divider, TactilePressable } from '../../components/ui';
import { useStudySession } from '../../context/StudySessionContext';
import { MOCK_LEARNING_STATS } from '../../mocks';

export default function TodayScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const isNavigatingRef = useRef(false);

  const {
    totalDueToday,
    dailyGoalCompleted,
    dailyGoalTotal,
    streakDays,
    notebooks,
    activeSession,
    hasActiveSession,
    startNewSession,
    resumeSession,
  } = useStudySession();

  const progressRatio = Math.min(1, dailyGoalCompleted / dailyGoalTotal);
  const progressPercent = `${Math.round(progressRatio * 100)}%` as `${number}%`;

  const remainingInSession = activeSession
    ? activeSession.cards.length - activeSession.currentIndex
    : totalDueToday;

  const handleStartOrResume = () => {
    if (isNavigatingRef.current) return;
    isNavigatingRef.current = true;

    if (hasActiveSession) {
      resumeSession();
    } else {
      startNewSession();
    }

    router.push('/study');

    setTimeout(() => {
      isNavigatingRef.current = false;
    }, 500);
  };

  return (
    <Screen scrollable backgroundColor={theme.colors.canvas}>
      <View style={styles.container}>
        {/* ================================================================= */}
        {/* TOP CONTEXT BAR (Editorial Date & Streak)                         */}
        {/* ================================================================= */}
        <View style={styles.topContextBar}>
          <Text variant="micro" weight="700" color="inkTertiary" style={styles.dateLabel}>
            HÔM NAY · THỨ SÁU, 14 THÁNG 8
          </Text>
          <Text variant="caption" weight="600" color="inkSecondary">
            Chuỗi {streakDays} ngày liên tục
          </Text>
        </View>

        {/* ================================================================= */}
        {/* HERO COMPOSITION: DUE COUNT & DAILY GOAL TRACE                    */}
        {/* ================================================================= */}
        {totalDueToday > 0 || hasActiveSession ? (
          <View style={styles.heroSection}>
            {/* Large Numeral with baseline aligned text */}
            <View style={styles.heroNumeralRow}>
              <Text
                variant="display"
                weight="700"
                customColor={theme.colors.ink}
                style={styles.heroDueCount}
                accessibilityLabel={`${hasActiveSession ? remainingInSession : totalDueToday} thẻ cần ôn`}
              >
                {hasActiveSession ? remainingInSession : totalDueToday}
              </Text>
              <View style={styles.heroLabelCol}>
                <Text variant="title" weight="700" color="ink">
                  thẻ cần ôn
                </Text>
                <Text variant="body" color="inkSecondary" style={{ marginTop: 2 }}>
                  {hasActiveSession
                    ? `Còn ${remainingInSession} thẻ trong phiên đang học dở`
                    : `${totalDueToday} thẻ đang chờ ôn`}
                </Text>
              </View>
            </View>

            {/* Daily Goal Slim Living Trace */}
            <View style={styles.goalTraceContainer}>
              <View style={styles.goalTextRow}>
                <Text variant="caption" weight="600" color="inkSecondary">
                  Mục tiêu ngày: {dailyGoalCompleted} / {dailyGoalTotal} thẻ
                </Text>
                <Text variant="caption" weight="700" color="accent">
                  {Math.round(progressRatio * 100)}%
                </Text>
              </View>
              <View style={[styles.goalTrack, { backgroundColor: theme.colors.border }]}>
                <View
                  style={[
                    styles.goalFill,
                    {
                      width: progressPercent,
                      backgroundColor: theme.colors.accent,
                    },
                  ]}
                />
              </View>
            </View>

            {/* Refined Kinetic Primary Action */}
            <View style={styles.ctaWrapper}>
              <KineticCTA
                label={hasActiveSession ? 'Tiếp tục phiên học' : 'Bắt đầu ôn tập'}
                sublabel={
                  hasActiveSession
                    ? `Đã ôn ${activeSession?.reviewedCount || 0} / ${activeSession?.cards.length || 0} thẻ`
                    : `Ước tính ~${Math.ceil(totalDueToday * 0.4)} phút tập trung`
                }
                variant={hasActiveSession ? 'resume' : 'primary'}
                rightIcon={<ArrowRight size={18} color={theme.colors.accent} />}
                onPress={handleStartOrResume}
              />
            </View>
          </View>
        ) : (
          /* =============================================================== */
          /* ZERO-DUE STATE (CALM EDITORIAL COMPLETION)                      */
          /* =============================================================== */
          <View style={styles.zeroDueSection}>
            <View style={[styles.zeroDueHeader, { borderTopColor: theme.colors.ink, borderTopWidth: 2 }]}>
              <CheckCircle2 size={28} color={theme.colors.stateSuccess} style={{ marginTop: 6 }} />
              <Text variant="largeTitle" weight="700" color="ink" style={{ marginTop: 10 }}>
                Hôm nay đã xong.
              </Text>
              <Text variant="body" color="inkSecondary" style={{ marginTop: 4 }}>
                Bạn đã hoàn thành toàn bộ mục tiêu hôm nay ({dailyGoalCompleted} / {dailyGoalTotal} thẻ).
              </Text>
            </View>

            {/* Next Scheduled Review Info */}
            <View style={[styles.nextScheduleBox, { backgroundColor: theme.colors.canvasSubtle, borderColor: theme.colors.border }]}>
              <Text variant="micro" weight="700" color="inkTertiary" style={{ letterSpacing: 0.8 }}>
                LỊCH ÔN TIẾP THEO
              </Text>
              <Text variant="body" weight="600" color="ink" style={{ marginTop: 4 }}>
                Ngày mai có {MOCK_LEARNING_STATS.weeklyForecast[1]?.dueCount || 28} thẻ đến hạn
              </Text>
            </View>

            <View style={styles.zeroActionRow}>
              <KineticCTA
                label="Khám phá thêm trong Thư viện"
                variant="secondary"
                rightIcon={<BookOpen size={18} color={theme.colors.ink} />}
                onPress={() => router.push('/(tabs)/library')}
              />
            </View>
          </View>
        )}

        <Divider spacing={14} color={theme.colors.divider} />

        {/* ================================================================= */}
        {/* NOTEBOOK BREAKDOWN (Editorial Marginal Rows)                      */}
        {/* ================================================================= */}
        {totalDueToday > 0 && (
          <View style={styles.breakdownSection}>
            <View style={styles.breakdownHeaderRow}>
              <Text variant="micro" weight="700" color="inkTertiary" style={styles.sectionHeading}>
                HÀNG ĐỢI THEO NOTEBOOK
              </Text>
              <Text variant="micro" color="inkTertiary">
                {notebooks.length} BỘ THẺ
              </Text>
            </View>

            <View style={[styles.notebookList, { borderTopColor: theme.colors.border, borderBottomColor: theme.colors.border }]}>
              {notebooks.map((nb, index) => {
                const indexStr = `0${index + 1}`.slice(-2);
                const hasDue = nb.dueCardsCount > 0;

                return (
                  <TactilePressable
                    key={nb.id}
                    tactileMode="depression"
                    haptic="selection"
                    onPress={hasDue ? handleStartOrResume : undefined}
                    style={[
                      styles.notebookRow,
                      index > 0 && { borderTopColor: theme.colors.divider, borderTopWidth: 1 },
                    ]}
                  >
                    <View style={styles.notebookRowLeft}>
                      <Text variant="caption" weight="600" color="inkTertiary" style={styles.rowIdx}>
                        {indexStr}
                      </Text>
                      <View style={{ flex: 1 }}>
                        <Text variant="body" weight="600" color="ink">
                          {nb.title}
                        </Text>
                        <Text variant="caption" color="inkTertiary" style={{ marginTop: 2 }}>
                          {nb.totalCards} thẻ tổng cộng
                        </Text>
                      </View>
                    </View>

                    <View style={styles.notebookRowRight}>
                      <Text
                        variant="heading"
                        weight="700"
                        customColor={hasDue ? theme.colors.accent : theme.colors.inkTertiary}
                      >
                        {nb.dueCardsCount}
                      </Text>
                      <Text variant="micro" color="inkTertiary" style={{ marginLeft: 4 }}>
                        thẻ
                      </Text>
                    </View>
                  </TactilePressable>
                );
              })}
            </View>
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 18,
  },
  topContextBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
  },
  dateLabel: {
    letterSpacing: 0.8,
  },
  heroSection: {
    gap: 14,
    paddingTop: 2,
  },
  heroNumeralRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
  },
  heroDueCount: {
    fontSize: 68,
    lineHeight: 72,
    letterSpacing: -1,
  },
  heroLabelCol: {
    paddingBottom: 8,
    flex: 1,
  },
  goalTraceContainer: {
    gap: 6,
  },
  goalTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goalTrack: {
    height: 3,
    width: '100%',
    overflow: 'hidden',
  },
  goalFill: {
    height: '100%',
  },
  ctaWrapper: {
    marginTop: 4,
  },
  zeroDueSection: {
    gap: 16,
    paddingTop: 4,
  },
  zeroDueHeader: {
    paddingTop: 12,
  },
  nextScheduleBox: {
    padding: 14,
    borderRadius: 6,
    borderWidth: 1,
    gap: 2,
  },
  zeroActionRow: {
    marginTop: 4,
  },
  breakdownSection: {
    gap: 8,
  },
  breakdownHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  sectionHeading: {
    letterSpacing: 1.2,
  },
  notebookList: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  notebookRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  notebookRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
    marginRight: 12,
  },
  rowIdx: {
    width: 24,
  },
  notebookRowRight: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  bottomSpacer: {
    height: 24,
  },
});
