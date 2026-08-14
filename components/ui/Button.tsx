import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  View,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { useTheme } from '../../theme';
import { TactilePressable, HapticType } from './TactilePressable';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  success?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  haptic?: HapticType;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  success = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  haptic,
  style,
  labelStyle,
}: ButtonProps) {
  const { theme } = useTheme();

  // Size specifications
  let height = 48;
  let paddingHorizontal = theme.spacing.lg;
  let textVariant: 'callout' | 'body' | 'heading' = 'body';

  if (size === 'sm') {
    height = 40;
    paddingHorizontal = theme.spacing.md;
    textVariant = 'callout';
  } else if (size === 'lg') {
    height = 54;
    paddingHorizontal = theme.spacing.xl;
    textVariant = 'heading';
  }

  // Variant styling
  let containerBg = theme.colors.accent;
  let textColor = theme.colors.accentInk;
  let borderStyle: ViewStyle = {};
  let depthStyle: ViewStyle = theme.depth.tactileButton;

  if (variant === 'secondary') {
    containerBg = theme.colors.surface;
    textColor = theme.colors.ink;
    borderStyle = {
      borderWidth: 1,
      borderColor: theme.colors.borderStrong,
    };
    depthStyle = theme.depth.subtle;
  } else if (variant === 'ghost') {
    containerBg = 'transparent';
    textColor = theme.colors.ink;
    depthStyle = theme.depth.none;
  } else if (variant === 'destructive') {
    containerBg = theme.colors.stateDestructive;
    textColor = theme.colors.stateDestructiveInk;
    depthStyle = theme.depth.tactileButton;
  }

  if (success) {
    containerBg = theme.colors.stateSuccess;
    textColor = theme.colors.stateSuccessInk;
  }

  const defaultHaptic: HapticType =
    haptic || (variant === 'primary' ? 'light' : variant === 'destructive' ? 'warning' : 'selection');

  return (
    <TactilePressable
      onPress={onPress}
      disabled={disabled || loading}
      haptic={defaultHaptic}
      style={[
        styles.base,
        {
          height,
          paddingHorizontal,
          backgroundColor: containerBg,
          borderRadius: theme.radius.md,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        borderStyle,
        depthStyle,
        style,
      ]}
    >
      <View style={styles.contentRow}>
        {loading ? (
          <ActivityIndicator
            size="small"
            color={textColor}
            style={styles.spinner}
          />
        ) : (
          leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>
        )}

        <Text
          variant={textVariant}
          weight="600"
          customColor={textColor}
          style={[styles.label, labelStyle]}
        >
          {loading ? 'Đang tải...' : success ? '✓ Đã lưu' : label}
        </Text>

        {!loading && rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>
    </TactilePressable>
  );
}

const styles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    marginRight: 8,
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  label: {
    textAlign: 'center',
  },
});
