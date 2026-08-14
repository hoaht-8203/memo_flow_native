import { RadiusTokens } from '../types/theme';

/**
 * Geometric radius vocabulary:
 * - Avoids indiscriminate 24px roundness
 * - md (10px) is the sweet spot for tactile cards
 * - lg (14px) for prominent study containers
 * - pill (9999px) strictly for status chips and counter capsules
 */
export const RADIUS_TOKENS: RadiusTokens = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  pill: 9999,
};
