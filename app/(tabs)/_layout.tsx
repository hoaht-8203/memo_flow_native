import React from 'react';
import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { BookOpen, Library, TrendingUp, SlidersHorizontal } from 'lucide-react-native';
import { useTheme } from '../../theme';
import { Text } from '../../components/ui/Text';

export default function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.canvas,
          borderTopColor: theme.colors.divider,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: theme.colors.ink,
        tabBarInactiveTintColor: theme.colors.inkTertiary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.2,
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Hôm nay',
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconWrapper}>
              <BookOpen size={20} color={color} strokeWidth={focused ? 2.2 : 1.8} />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: theme.colors.accent }]} />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Thư viện',
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconWrapper}>
              <Library size={20} color={color} strokeWidth={focused ? 2.2 : 1.8} />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: theme.colors.accent }]} />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Tiến độ',
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconWrapper}>
              <TrendingUp size={20} color={color} strokeWidth={focused ? 2.2 : 1.8} />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: theme.colors.accent }]} />
              )}
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Cài đặt',
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.tabIconWrapper}>
              <SlidersHorizontal size={20} color={color} strokeWidth={focused ? 2.2 : 1.8} />
              {focused && (
                <View style={[styles.activeDot, { backgroundColor: theme.colors.accent }]} />
              )}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: 24,
  },
  activeDot: {
    position: 'absolute',
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
});
