import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../theme';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function Divider({
  orientation = 'horizontal',
  spacing,
  color,
  style,
}: DividerProps) {
  const { theme } = useTheme();

  const lineColor = color || theme.colors.divider;
  const isHorizontal = orientation === 'horizontal';

  return (
    <View
      style={[
        isHorizontal
          ? {
              height: 1,
              width: '100%',
              backgroundColor: lineColor,
              marginVertical: spacing ?? theme.spacing.md,
            }
          : {
              width: 1,
              height: '100%',
              backgroundColor: lineColor,
              marginHorizontal: spacing ?? theme.spacing.md,
            },
        style,
      ]}
    />
  );
}
