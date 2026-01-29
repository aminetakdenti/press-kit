import { type Theme } from '../../theme';

export function createButtonStyles(theme: Theme) {
  return {
    container: {
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.radius.md,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    text: {
      color: theme.colors.onPrimary,
      fontSize: theme.typography.sizes.md,
      fontWeight: theme.typography.weights.semibold as any,
    },
    disabled: {
      backgroundColor: theme.colors.disabled,
    },
  };
}
