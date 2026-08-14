import { ColorTokens, PaletteKey } from '../types/theme';

export interface PaletteDefinition {
  key: PaletteKey;
  label: string;
  subtitle: string;
  rationale: string;
  colors: ColorTokens;
}

/**
 * Palette A: "Warm Editorial & Persimmon Ember" (Canonical Hallmark Calm-Playful)
 * - Canvas: Warm cream alabaster with gentle tactile temperature
 * - Ink: Deep carbon obsidian + warm graphite secondary
 * - Accent: Vibrant Persimmon Ember (warm, punchy, energetic without being neon)
 * - Feedback: Leaf/Moss green for mastered, terracotta red for lapses
 */
export const PALETTE_WARM_EDITORIAL: PaletteDefinition = {
  key: 'warm-editorial',
  label: 'Warm Editorial & Persimmon',
  subtitle: 'Parchment Canvas · Carbon Ink · Persimmon Accent',
  rationale: 'Warm paper feel reduces eye strain in long 100+ review sessions. Persimmon gives playful tactile focus.',
  colors: {
    canvas: '#FBF9F5',
    canvasSubtle: '#F3EFE6',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceSunken: '#EDE7DC',

    ink: '#1C1A17',
    inkSecondary: '#5C5851',
    inkTertiary: '#8E887E',
    inkInverse: '#FBF9F5',

    border: '#E8E2D5',
    borderStrong: '#D1C8B8',
    divider: '#EFEAE0',

    accent: '#E25C38',
    accentSubtle: '#FBECE7',
    accentInk: '#FFFFFF',
    accentPressed: '#C74826',

    stateNew: '#3B82F6',
    stateLearning: '#E25C38',
    stateReview: '#D97706',
    stateMastered: '#2E7D56',

    stateSuccess: '#2E7D56',
    stateSuccessSubtle: '#E8F4EE',
    stateSuccessInk: '#FFFFFF',

    stateWarning: '#D97706',
    stateWarningSubtle: '#FEF3C7',
    stateWarningInk: '#FFFFFF',

    stateDestructive: '#D9383A',
    stateDestructiveSubtle: '#FEE2E2',
    stateDestructiveInk: '#FFFFFF',

    focusRing: '#E25C38',
    scrim: 'rgba(28, 26, 23, 0.45)',
  },
};

/**
 * Palette B: "Ochre Saffron & Midnight Navy"
 * - Canvas: Subtle golden parchment
 * - Ink: Deep midnight slate-navy
 * - Accent: Saffron Gold & Burnt Ochre (intellectual, curious, rich editorial)
 * - Feedback: Olive forest + burnt amber
 */
export const PALETTE_OCHRE_SAFFRON: PaletteDefinition = {
  key: 'ochre-saffron',
  label: 'Ochre Saffron & Midnight',
  subtitle: 'Golden Parchment · Midnight Ink · Saffron Accent',
  rationale: 'High distinctiveness with golden vintage bookshop character. Heavy contrast ratio.',
  colors: {
    canvas: '#F5F2EB',
    canvasSubtle: '#EBE5D8',
    surface: '#FCFAF5',
    surfaceElevated: '#FFFFFF',
    surfaceSunken: '#E2DACE',

    ink: '#111827',
    inkSecondary: '#475569',
    inkTertiary: '#78889B',
    inkInverse: '#F5F2EB',

    border: '#DFD8C9',
    borderStrong: '#C5BAA5',
    divider: '#E8E1D3',

    accent: '#D97706',
    accentSubtle: '#FEF3C7',
    accentInk: '#FFFFFF',
    accentPressed: '#B45309',

    stateNew: '#2563EB',
    stateLearning: '#D97706',
    stateReview: '#854D0E',
    stateMastered: '#15803D',

    stateSuccess: '#15803D',
    stateSuccessSubtle: '#DCFCE7',
    stateSuccessInk: '#FFFFFF',

    stateWarning: '#D97706',
    stateWarningSubtle: '#FEF3C7',
    stateWarningInk: '#FFFFFF',

    stateDestructive: '#C2410C',
    stateDestructiveSubtle: '#FFEDD5',
    stateDestructiveInk: '#FFFFFF',

    focusRing: '#D97706',
    scrim: 'rgba(17, 24, 39, 0.5)',
  },
};

/**
 * Palette C: "Calm Putty & Electric Coral"
 * - Canvas: Neutral mineral stone putty
 * - Ink: Deep crisp graphite
 * - Accent: Vibrant Coral Vermilion (contemporary, crisp, precise, playful punch)
 * - Feedback: Crisp emerald + bold rose
 */
export const PALETTE_CALM_CORAL: PaletteDefinition = {
  key: 'calm-coral',
  label: 'Calm Putty & Electric Coral',
  subtitle: 'Mineral Putty · Graphite Ink · Coral Accent',
  rationale: 'Clean modern aesthetic without generic SaaS blue. High crispness for mixed Asian scripts.',
  colors: {
    canvas: '#F4F4F6',
    canvasSubtle: '#E8E8EC',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    surfaceSunken: '#DFDFE5',

    ink: '#18181B',
    inkSecondary: '#52525B',
    inkTertiary: '#878794',
    inkInverse: '#FAFAFA',

    border: '#E2E2E8',
    borderStrong: '#C8C8D2',
    divider: '#ECECEF',

    accent: '#F43F5E',
    accentSubtle: '#FFE4E6',
    accentInk: '#FFFFFF',
    accentPressed: '#E11D48',

    stateNew: '#3B82F6',
    stateLearning: '#F43F5E',
    stateReview: '#8B5CF6',
    stateMastered: '#059669',

    stateSuccess: '#059669',
    stateSuccessSubtle: '#D1FAE5',
    stateSuccessInk: '#FFFFFF',

    stateWarning: '#F59E0B',
    stateWarningSubtle: '#FEF3C7',
    stateWarningInk: '#FFFFFF',

    stateDestructive: '#E11D48',
    stateDestructiveSubtle: '#FFE4E6',
    stateDestructiveInk: '#FFFFFF',

    focusRing: '#F43F5E',
    scrim: 'rgba(24, 24, 27, 0.45)',
  },
};

export const PALETTES: Record<PaletteKey, PaletteDefinition> = {
  'warm-editorial': PALETTE_WARM_EDITORIAL,
  'ochre-saffron': PALETTE_OCHRE_SAFFRON,
  'calm-coral': PALETTE_CALM_CORAL,
};
