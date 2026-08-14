import { Platform } from 'react-native';
import { DepthTokens } from '../types/theme';

/**
 * Depth philosophy:
 * - Crisp hairlines define physical boundaries.
 * - Tactile shadow: low blur, subtle downward offset (0 2px), zero glow.
 * - Avoids muddy AI drop-shadows.
 */
export const DEPTH_TOKENS: DepthTokens = {
  none: {},
  hairline: {
    borderWidth: 1,
  },
  subtle: Platform.select({
    ios: {
      shadowColor: '#1C1A17',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 2,
    },
    android: {
      elevation: 1,
    },
    default: {},
  }),
  tactileCard: Platform.select({
    ios: {
      shadowColor: '#1C1A17',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
  tactileButton: Platform.select({
    ios: {
      shadowColor: '#1C1A17',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    android: {
      elevation: 3,
    },
    default: {},
  }),
  elevated: Platform.select({
    ios: {
      shadowColor: '#1C1A17',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
    },
    android: {
      elevation: 6,
    },
    default: {},
  }),
};
