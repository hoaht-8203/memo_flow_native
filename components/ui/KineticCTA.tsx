import React, { useRef, ReactNode } from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
  StyleProp,
  GestureResponderEvent,
  Platform,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../theme';
import { Text } from './Text';

export interface KineticCTAProps {
  label: string;
  sublabel?: string;
  rightIcon?: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  variant?: 'primary' | 'resume' | 'secondary';
  accessibilityLabel?: string;
}

export function KineticCTA({
  label,
  sublabel,
  rightIcon,
  onPress,
  disabled = false,
  style,
  variant = 'primary',
  accessibilityLabel,
}: KineticCTAProps) {
  const { theme } = useTheme();

  // Native driver animated values for refined kinetic compression
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const triggerHaptic = () => {
    if (Platform.OS === 'web') return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Haptics fallback
    }
  };

  const handlePressIn = (e: GestureResponderEvent) => {
    if (disabled) return;
    triggerHaptic();

    // Physical kinetic compression
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 2,
        duration: 75,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.985,
        duration: 75,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0.92,
        duration: 75,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    if (disabled) return;

    // Physical elastic spring return
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        friction: 7,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 140,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const isResume = variant === 'resume';
  const isSecondary = variant === 'secondary';

  const bgColor = isSecondary
    ? theme.colors.surface
    : theme.colors.ink;

  const textColor = isSecondary
    ? theme.colors.ink
    : theme.colors.inkInverse;

  const seamColor = isResume
    ? theme.colors.stateLearning
    : theme.colors.accent;

  return (
    <Animated.View
      style={[
        styles.outerShadow,
        {
          shadowColor: theme.colors.ink,
          transform: [{ translateY }, { scale }],
          opacity,
        },
        style,
      ]}
    >
      <View
        onTouchStart={handlePressIn}
        onTouchEnd={(e) => {
          handlePressOut(e);
          if (!disabled) {
            onPress?.();
          }
        }}
        onTouchCancel={handlePressOut}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || label}
        accessibilityState={{ disabled }}
        style={[
          styles.plate,
          {
            backgroundColor: bgColor,
            borderColor: isSecondary ? theme.colors.borderStrong : theme.colors.ink,
            opacity: disabled ? 0.45 : 1,
          },
        ]}
      >
        {/* Left Persimmon Trace / Seam */}
        <View
          style={[
            styles.seam,
            {
              backgroundColor: seamColor,
            },
          ]}
        />

        {/* Label Content */}
        <View style={styles.labelCol}>
          <Text
            variant="heading"
            weight="600"
            customColor={textColor}
            style={styles.mainLabel}
          >
            {label}
          </Text>
          {sublabel && (
            <Text
              variant="caption"
              customColor={isSecondary ? theme.colors.inkSecondary : theme.colors.inkTertiary}
              style={{ marginTop: 1 }}
            >
              {sublabel}
            </Text>
          )}
        </View>

        {/* Right Icon Landmark */}
        {rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outerShadow: {
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: 0.05,
    elevation: 2,
    minHeight: 48,
  },
  plate: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 48,
  },
  seam: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3.5,
  },
  labelCol: {
    flex: 1,
    paddingLeft: 6,
    justifyContent: 'center',
  },
  mainLabel: {
    letterSpacing: -0.1,
  },
  iconContainer: {
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
