import React, { useState, ReactNode } from 'react';
import {
  Pressable,
  PressableProps,
  ViewStyle,
  StyleProp,
  GestureResponderEvent,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';

export type TactileMode = 'depression' | 'scale' | 'opacity' | 'none';
export type HapticType = 'light' | 'medium' | 'selection' | 'success' | 'warning';

export interface TactilePressableProps extends Omit<PressableProps, 'style'> {
  children?: ReactNode | ((state: { pressed: boolean }) => ReactNode);
  tactileMode?: TactileMode;
  haptic?: HapticType;
  style?: StyleProp<ViewStyle> | ((state: { pressed: boolean }) => StyleProp<ViewStyle>);
  minTouchTarget?: boolean;
}

export function TactilePressable({
  children,
  tactileMode = 'depression',
  haptic,
  style,
  disabled,
  onPressIn,
  onPressOut,
  onPress,
  minTouchTarget = true,
  hitSlop = 6,
  ...rest
}: TactilePressableProps) {
  const { theme } = useTheme();
  const [isPressed, setIsPressed] = useState(false);

  const triggerHaptic = () => {
    if (!haptic || Platform.OS === 'web') return;
    try {
      switch (haptic) {
        case 'light':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'selection':
          Haptics.selectionAsync();
          break;
        case 'success':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
      }
    } catch {
      // Haptics not supported or failed silently
    }
  };

  const handlePressIn = (event: GestureResponderEvent) => {
    if (!disabled) {
      setIsPressed(true);
      triggerHaptic();
    }
    onPressIn?.(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    if (!disabled) {
      setIsPressed(false);
    }
    onPressOut?.(event);
  };

  const getTactileTransform = (pressed: boolean): ViewStyle => {
    if (!pressed || disabled || tactileMode === 'none') {
      return {};
    }

    switch (tactileMode) {
      case 'depression':
        return {
          transform: [
            { translateY: theme.motion.translatePressedY },
            { scale: theme.motion.scalePressed },
          ],
          opacity: 0.94,
        };
      case 'scale':
        return {
          transform: [{ scale: theme.motion.scalePressed }],
        };
      case 'opacity':
        return {
          opacity: 0.7,
        };
      default:
        return {};
    }
  };

  return (
    <Pressable
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      hitSlop={minTouchTarget ? hitSlop : 0}
      style={(state) => {
        const baseStyle = typeof style === 'function' ? style(state) : style;
        const dynamicTactile = getTactileTransform(state.pressed);
        const disabledStyle: ViewStyle = disabled ? { opacity: 0.45 } : {};

        return [
          minTouchTarget && { minHeight: 44, minWidth: 44, justifyContent: 'center' },
          baseStyle,
          dynamicTactile,
          disabledStyle,
        ];
      }}
      {...rest}
    >
      {typeof children === 'function' ? children({ pressed: isPressed }) : children}
    </Pressable>
  );
}
