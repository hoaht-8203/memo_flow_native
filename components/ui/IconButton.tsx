import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle, StyleProp, ActivityIndicator } from 'react-native';
import { useTheme } from '../../theme';
import { TactilePressable, HapticType } from './TactilePressable';

export type IconButtonVariant = 'ghost' | 'secondary' | 'primary' | 'destructive';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps {
  icon: ReactNode;
  onPress?: () => void;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  loading?: boolean;
  haptic?: HapticType;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  onPress,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  loading = false,
  haptic = 'selection',
  accessibilityLabel,
  style,
}: IconButtonProps) {
  const { theme } = useTheme();

  let dimension = 44;
  let borderRadius = theme.radius.md;

  if (size === 'sm') {
    dimension = 38;
    borderRadius = theme.radius.sm;
  } else if (size === 'lg') {
    dimension = 52;
    borderRadius = theme.radius.lg;
  }

  let bg = 'transparent';
  let borderStyle: ViewStyle = {};
  let depthStyle: ViewStyle = theme.depth.none;
  let spinnerColor = theme.colors.ink;

  if (variant === 'secondary') {
    bg = theme.colors.surface;
    borderStyle = {
      borderWidth: 1,
      borderColor: theme.colors.border,
    };
    depthStyle = theme.depth.subtle;
  } else if (variant === 'primary') {
    bg = theme.colors.accent;
    depthStyle = theme.depth.tactileButton;
    spinnerColor = theme.colors.accentInk;
  } else if (variant === 'destructive') {
    bg = theme.colors.stateDestructiveSubtle;
    spinnerColor = theme.colors.stateDestructive;
  }

  return (
    <TactilePressable
      onPress={onPress}
      disabled={disabled || loading}
      haptic={haptic}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      minTouchTarget={true}
      style={[
        styles.base,
        {
          width: dimension,
          height: dimension,
          backgroundColor: bg,
          borderRadius,
        },
        borderStyle,
        depthStyle,
        style,
      ]}
    >
      {loading ? <ActivityIndicator size="small" color={spinnerColor} /> : icon}
    </TactilePressable>
  );
}

const styles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
