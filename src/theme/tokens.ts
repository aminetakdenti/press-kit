export const tokens = {
  colors: {
    primary: '#2563EB',
    onPrimary: '#FFFFFF',

    background: '#FFFFFF',
    surface: '#F9FAFB',

    textPrimary: '#111827',
    textSecondary: '#6B7280',

    border: '#E5E7EB',
    disabled: '#9CA3AF',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },

  radius: {
    sm: 6,
    md: 10,
    lg: 14,
    full: 999,
  },

  typography: {
    sizes: {
      sm: 14,
      md: 16,
      lg: 18,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
    },
  },
} as const;
