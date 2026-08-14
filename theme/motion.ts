import { MotionTokens } from '../types/theme';

/**
 * Motion Vocabulary:
 * - press: quick physical tactile depression (120ms, scale 0.98, translateY 1.5)
 * - reveal: crisp state unmasking (200ms)
 * - completion: celebratory settle (300ms)
 * - reduced-motion: instant or simple opacity fade
 */
export const MOTION_TOKENS: MotionTokens = {
  durationFast: 120,
  durationBase: 200,
  durationSlow: 300,
  scalePressed: 0.98,
  translatePressedY: 1.5,
};
