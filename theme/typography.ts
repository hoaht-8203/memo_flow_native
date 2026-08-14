import { Platform, TextStyle } from 'react-native';
import { TypographyTokens } from '../types/theme';

/**
 * System font stack for React Native iOS & Android:
 * - iOS: System (-apple-system, SF Pro, Hiragino Sans for JP)
 * - Android: Roboto, Noto Sans CJK JP
 *
 * Line-heights are intentionally generous (1.35x–1.45x ratio) to prevent
 * Vietnamese diacritic clipping (e.g., ể, ễ, ậ, ồ) and Kanji stroke crowding.
 */
export const FONT_FAMILY = Platform.select({
  ios: 'System',
  android: 'Roboto',
  default: 'System',
});

export const FONT_FAMILY_MONO = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'Courier',
});

export const TYPOGRAPHY_TOKENS: TypographyTokens = {
  display: {
    fontSize: 34,
    lineHeight: 42,
    letterSpacing: -0.6,
    fontWeight: '700',
  },
  largeTitle: {
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.4,
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.2,
    fontWeight: '600',
  },
  heading: {
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.1,
    fontWeight: '600',
  },
  bodyLarge: {
    fontSize: 17,
    lineHeight: 25,
    letterSpacing: 0,
    fontWeight: '400',
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0,
    fontWeight: '400',
  },
  callout: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
    fontWeight: '500',
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.15,
    fontWeight: '400',
  },
  micro: {
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.3,
    fontWeight: '600',
  },
};
