import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../theme';
import { StudySessionProvider } from '../context/StudySessionContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider initialPalette="warm-editorial">
        <StudySessionProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="study" options={{ presentation: 'fullScreenModal' }} />
            <Stack.Screen name="ui-lab" />
          </Stack>
        </StudySessionProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
