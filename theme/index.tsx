import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { PaletteKey, Theme } from '../types/theme';
import { PALETTES, PALETTE_WARM_EDITORIAL } from './palettes';
import { TYPOGRAPHY_TOKENS, FONT_FAMILY, FONT_FAMILY_MONO } from './typography';
import { SPACING_TOKENS } from './spacing';
import { RADIUS_TOKENS } from './radius';
import { DEPTH_TOKENS } from './depth';
import { MOTION_TOKENS } from './motion';

export function createTheme(paletteKey: PaletteKey = 'warm-editorial'): Theme {
  const paletteDef = PALETTES[paletteKey] || PALETTE_WARM_EDITORIAL;
  return {
    name: paletteDef.key,
    label: paletteDef.label,
    description: paletteDef.rationale,
    colors: paletteDef.colors,
    typography: TYPOGRAPHY_TOKENS,
    spacing: SPACING_TOKENS,
    radius: RADIUS_TOKENS,
    depth: DEPTH_TOKENS,
    motion: MOTION_TOKENS,
  };
}

export const DEFAULT_THEME = createTheme('warm-editorial');

interface ThemeContextType {
  theme: Theme;
  paletteKey: PaletteKey;
  setPaletteKey: (key: PaletteKey) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: DEFAULT_THEME,
  paletteKey: 'warm-editorial',
  setPaletteKey: () => {},
});

export function ThemeProvider({
  children,
  initialPalette = 'warm-editorial',
}: {
  children: ReactNode;
  initialPalette?: PaletteKey;
}) {
  const [paletteKey, setPaletteKey] = useState<PaletteKey>(initialPalette);

  const theme = useMemo(() => createTheme(paletteKey), [paletteKey]);

  return (
    <ThemeContext.Provider value={{ theme, paletteKey, setPaletteKey }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export * from './palettes';
export * from './typography';
export * from './spacing';
export * from './radius';
export * from './depth';
export * from './motion';
