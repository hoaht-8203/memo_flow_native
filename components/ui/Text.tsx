import React, { ReactNode } from 'react';
import { Text as RNText, TextStyle, StyleProp, TextProps as RNTextProps } from 'react-native';
import { useTheme, FONT_FAMILY, FONT_FAMILY_MONO } from '../../theme';
import { TypographyTokens } from '../../types/theme';

export type TextVariant = keyof TypographyTokens;

export type TextColor =
  | 'ink'
  | 'inkSecondary'
  | 'inkTertiary'
  | 'inkInverse'
  | 'accent'
  | 'success'
  | 'warning'
  | 'destructive';

export interface TextProps extends Omit<RNTextProps, 'style'> {
  children?: ReactNode;
  variant?: TextVariant;
  color?: TextColor;
  customColor?: string;
  weight?: TextStyle['fontWeight'];
  align?: TextStyle['textAlign'];
  mono?: boolean;
  style?: StyleProp<TextStyle>;
}

export function Text({
  children,
  variant = 'body',
  color = 'ink',
  customColor,
  weight,
  align,
  mono = false,
  style,
  ...rest
}: TextProps) {
  const { theme } = useTheme();

  const tokenStyle = theme.typography[variant] || theme.typography.body;

  let resolvedColor = theme.colors.ink;
  switch (color) {
    case 'inkSecondary':
      resolvedColor = theme.colors.inkSecondary;
      break;
    case 'inkTertiary':
      resolvedColor = theme.colors.inkTertiary;
      break;
    case 'inkInverse':
      resolvedColor = theme.colors.inkInverse;
      break;
    case 'accent':
      resolvedColor = theme.colors.accent;
      break;
    case 'success':
      resolvedColor = theme.colors.stateSuccess;
      break;
    case 'warning':
      resolvedColor = theme.colors.stateWarning;
      break;
    case 'destructive':
      resolvedColor = theme.colors.stateDestructive;
      break;
    case 'ink':
    default:
      resolvedColor = theme.colors.ink;
      break;
  }

  if (customColor) {
    resolvedColor = customColor;
  }

  const computedStyle: TextStyle = {
    fontFamily: mono ? FONT_FAMILY_MONO : FONT_FAMILY,
    fontSize: tokenStyle.fontSize,
    lineHeight: tokenStyle.lineHeight,
    letterSpacing: tokenStyle.letterSpacing,
    fontWeight: weight || tokenStyle.fontWeight,
    color: resolvedColor,
    textAlign: align,
  };

  return (
    <RNText style={[computedStyle, style]} {...rest}>
      {children}
    </RNText>
  );
}
