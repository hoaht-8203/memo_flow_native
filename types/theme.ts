import { TextStyle, ViewStyle } from 'react-native';

export type PaletteKey = 'warm-editorial' | 'ochre-saffron' | 'calm-coral';

export interface ColorTokens {
  // Canvas & Surfaces
  canvas: string;
  canvasSubtle: string;
  surface: string;
  surfaceElevated: string;
  surfaceSunken: string;

  // Inks
  ink: string;
  inkSecondary: string;
  inkTertiary: string;
  inkInverse: string;

  // Lines & Dividers
  border: string;
  borderStrong: string;
  divider: string;

  // Accent & Action
  accent: string;
  accentSubtle: string;
  accentInk: string;
  accentPressed: string;

  // Feedback & SRS States
  stateNew: string;
  stateLearning: string;
  stateReview: string;
  stateMastered: string;

  stateSuccess: string;
  stateSuccessSubtle: string;
  stateSuccessInk: string;

  stateWarning: string;
  stateWarningSubtle: string;
  stateWarningInk: string;

  stateDestructive: string;
  stateDestructiveSubtle: string;
  stateDestructiveInk: string;

  // Focus & Accessibility
  focusRing: string;
  scrim: string;
}

export interface TypeVariant {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  fontWeight: TextStyle['fontWeight'];
}

export interface TypographyTokens {
  display: TypeVariant;
  largeTitle: TypeVariant;
  title: TypeVariant;
  heading: TypeVariant;
  bodyLarge: TypeVariant;
  body: TypeVariant;
  callout: TypeVariant;
  caption: TypeVariant;
  micro: TypeVariant;
}

export interface SpacingTokens {
  none: number;
  '3xs': number;
  '2xs': number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
  '3xl': number;
  '4xl': number;
  '5xl': number;
}

export interface RadiusTokens {
  none: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  pill: number;
}

export interface DepthTokens {
  none: ViewStyle;
  hairline: ViewStyle;
  subtle: ViewStyle;
  tactileCard: ViewStyle;
  tactileButton: ViewStyle;
  elevated: ViewStyle;
}

export interface MotionTokens {
  durationFast: number;
  durationBase: number;
  durationSlow: number;
  scalePressed: number;
  translatePressedY: number;
}

export interface Theme {
  name: PaletteKey;
  label: string;
  description: string;
  colors: ColorTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  radius: RadiusTokens;
  depth: DepthTokens;
  motion: MotionTokens;
}
