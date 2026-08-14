import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../../theme';
import { Screen, Text, Badge, Divider, TactilePressable } from '../../components/ui';
import { MOCK_NOTEBOOKS } from '../../mocks';
import { BookOpen, Plus, ChevronRight } from 'lucide-react-native';

export default function LibraryScreen() {
  const { theme } = useTheme();

  return (
    <Screen scrollable backgroundColor={theme.colors.canvas}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="micro" weight="700" color="inkTertiary" style={styles.headerTag}>
            KHO TRI THỨC
          </Text>
          <View style={styles.titleRow}>
            <Text variant="largeTitle" weight="700" color="ink">
              Thư viện Notebooks
            </Text>
            <TactilePressable
              tactileMode="scale"
              haptic="light"
              style={[
                styles.addBtn,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
              ]}
            >
              <Plus size={18} color={theme.colors.ink} />
            </TactilePressable>
          </View>
          <Text variant="body" color="inkSecondary" style={{ marginTop: 4 }}>
            3 bộ thẻ đang hoạt động · {MOCK_NOTEBOOKS.reduce((acc, n) => acc + n.totalCards, 0)} thẻ tổng cộng
          </Text>
        </View>

        <Divider spacing={12} color={theme.colors.divider} />

        {/* Notebooks List (Editorial Style - No nested rounded cards) */}
        <View style={styles.listSection}>
          {MOCK_NOTEBOOKS.map((nb, index) => {
            const indexStr = `0${index + 1}`.slice(-2);
            return (
              <TactilePressable
                key={nb.id}
                tactileMode="depression"
                haptic="selection"
                style={[
                  styles.notebookItem,
                  {
                    borderBottomColor: theme.colors.divider,
                  },
                ]}
              >
                <View style={styles.itemLeftCol}>
                  <Text variant="caption" weight="600" color="inkTertiary" style={styles.indexNum}>
                    {indexStr}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <Text variant="heading" weight="700" color="ink">
                      {nb.title}
                    </Text>
                    <Text variant="caption" color="inkSecondary" numberOfLines={1} style={{ marginTop: 2 }}>
                      {nb.description}
                    </Text>
                    <View style={styles.itemMetaRow}>
                      <Badge label={`${nb.totalCards} thẻ`} variant="neutral" size="sm" />
                      <View style={{ width: 6 }} />
                      {nb.dueCardsCount > 0 && (
                        <Badge label={`${nb.dueCardsCount} đến hạn`} variant="accent" size="sm" />
                      )}
                    </View>
                  </View>
                </View>
                <ChevronRight size={18} color={theme.colors.inkTertiary} />
              </TactilePressable>
            );
          })}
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listSection: {
    gap: 0,
  },
  notebookItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  itemLeftCol: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    marginRight: 12,
    gap: 12,
  },
  indexNum: {
    width: 24,
    paddingTop: 2,
  },
  itemMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  phasePlaceholderBox: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
