import type { ViewStyle } from 'react-native';

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const radius = { sm: 8, md: 12, lg: 20, pill: 999 } as const;

// A soft shadow for cards (shadow* works on iPhone, elevation on Android)
export const shadow: { card: ViewStyle } = {
  card: {
    shadowColor: '#10233A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
};