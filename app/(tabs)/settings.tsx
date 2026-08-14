import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../theme';
import { Screen, Text, Divider, TactilePressable, Badge } from '../../components/ui';
import { Sliders, Bell, Sparkles, ChevronRight, Code } from 'lucide-react-native';

export default function SettingsScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <Screen scrollable backgroundColor={theme.colors.canvas}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="micro" weight="700" color="inkTertiary" style={styles.headerTag}>
            TÙY CHỈNH
          </Text>
          <Text variant="largeTitle" weight="700" color="ink" style={{ marginTop: 2 }}>
            Cài đặt ứng dụng
          </Text>
        </View>

        <Divider spacing={12} color={theme.colors.divider} />

        {/* Settings List */}
        <View style={styles.settingsList}>
          <View style={[styles.settingRow, { borderBottomColor: theme.colors.divider }]}>
            <View style={styles.settingTextCol}>
              <Text variant="body" weight="600" color="ink">
                Mục tiêu thẻ mỗi ngày
              </Text>
              <Text variant="caption" color="inkSecondary">
                35 thẻ / ngày
              </Text>
            </View>
            <ChevronRight size={18} color={theme.colors.inkTertiary} />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: theme.colors.divider }]}>
            <View style={styles.settingTextCol}>
              <Text variant="body" weight="600" color="ink">
                Nhắc nhở ôn tập thông minh
              </Text>
              <Text variant="caption" color="inkSecondary">
                20:00 hàng ngày
              </Text>
            </View>
            <ChevronRight size={18} color={theme.colors.inkTertiary} />
          </View>

          <View style={[styles.settingRow, { borderBottomColor: theme.colors.divider }]}>
            <View style={styles.settingTextCol}>
              <Text variant="body" weight="600" color="ink">
                Haptic feedback (Xúc giác)
              </Text>
              <Text variant="caption" color="inkSecondary">
                Bật phản hồi cơ học
              </Text>
            </View>
            <Badge label="BẬT" variant="success" size="sm" />
          </View>

          {/* Dev Lab Entry Point */}
          <TactilePressable
            tactileMode="depression"
            haptic="selection"
            onPress={() => router.push('/ui-lab')}
            style={[
              styles.settingRow,
              { borderBottomColor: theme.colors.divider },
            ]}
          >
            <View style={styles.settingTextCol}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Code size={16} color={theme.colors.accent} />
                <Text variant="body" weight="700" color="accent">
                  Mở UI Lab / Design System
                </Text>
              </View>
              <Text variant="caption" color="inkSecondary" style={{ marginTop: 2 }}>
                Kiểm thử tokens, typography matrix & identity specimens
              </Text>
            </View>
            <ChevronRight size={18} color={theme.colors.accent} />
          </TactilePressable>
        </View>

        <View style={styles.versionFooter}>
          <Text variant="micro" color="inkTertiary" align="center">
            MEMOFLOW NATIVE · V1.0.0 (PHASE 1 BUILD)
          </Text>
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
    gap: 16,
  },
  header: {
    gap: 4,
  },
  headerTag: {
    letterSpacing: 1.2,
  },
  settingsList: {
    gap: 0,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  settingTextCol: {
    flex: 1,
    paddingRight: 12,
  },
  versionFooter: {
    paddingTop: 24,
    alignItems: 'center',
  },
});
