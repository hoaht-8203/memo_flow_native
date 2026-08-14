import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '../../theme';
import { Text } from './Text';

export type BadgeVariant =
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'outline';

export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Badge({
  label,
  variant = 'neutral',
  size = 'md',
  icon,
  style,
}: BadgeProps) {
  const { theme } = useTheme();

  let bg = theme.colors.canvasSubtle;
  let textColor = theme.colors.inkSecondary;
  let borderStyle: ViewStyle = {};

  switch (variant) {
    case 'accent':
      bg = theme.colors.accentSubtle;
      textColor = theme.colors.accent;
      break;
    case 'success':
      bg = theme.colors.stateSuccessSubtle;
      textColor = theme.colors.stateSuccess;
      break;
    case 'warning':
      bg = theme.colors.stateWarningSubtle;
      textColor = theme.colors.stateWarning;
      break;
    case 'destructive':
      bg = theme.colors.stateDestructiveSubtle;
      textColor = theme.colors.stateDestructive;
      break;
    case 'outline':
      bg = 'transparent';
      textColor = theme.colors.inkSecondary;
      borderStyle = {
        borderWidth: 1,
        borderColor: theme.colors.borderStrong,
      };
      break;
    case 'neutral':
    default:
      bg = theme.colors.canvasSubtle;
      textColor = theme.colors.inkSecondary;
      break;
  }

  const isSm = size === 'sm';

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: bg,
          borderRadius: theme.radius.pill,
          paddingVertical: isSm ? 2 : 4,
          paddingHorizontal: isSm ? 8 : 10,
        },
        borderStyle,
        style,
      ]}
    >
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text
        variant={isSm ? 'micro' : 'caption'}
        weight="600"
        customColor={textColor}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: 4,
  },
});
