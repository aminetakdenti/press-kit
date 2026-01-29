import { tokens } from './tokens';
import { motion } from './motion';

export const lightTheme = {
  colors: tokens.colors,
  spacing: tokens.spacing,
  radius: tokens.radius,
  typography: tokens.typography,
  motion,
};

export type Theme = typeof lightTheme;
