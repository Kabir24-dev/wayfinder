import type { TextStyle } from 'react-native';
export const fonts = {
  heading: 'Outfit_600SemiBold', headingBold: 'Outfit_700Bold',
  body: 'Manrope_400Regular', bodyMedium: 'Manrope_500Medium', bodyBold: 'Manrope_700Bold',
} as const;
const t = (fontFamily: string, fontSize: number, lineHeight: number): TextStyle => ({ fontFamily, fontSize, lineHeight });
export const text = {
  h1: t(fonts.headingBold, 30, 38), h2: t(fonts.heading, 23, 30), h3: t(fonts.heading, 18, 25),
  body: t(fonts.body, 16, 24), bodySmall: t(fonts.body, 14, 20), label: t(fonts.bodyMedium, 14, 20),
  button: t(fonts.bodyBold, 16, 22), caption: t(fonts.body, 12, 16),
};