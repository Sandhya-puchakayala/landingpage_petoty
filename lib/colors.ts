/**
 * CENTRALIZED COLOR CONFIGURATION
 * Update colors here to change the entire landing page appearance
 */

export const colors = {
  // Primary Background & Text
  background: '#FFFFFF',
  foreground: '#1A1A1A',
  
  // Navbar Colors
  navbarDark: '#F5E6D3',
  navbarLight: '#F9F5F0',
  navbarAccent: '#9B9B9B',
  
  // Hero Section Colors
  heroLavender: '#E8D5F2',
  heroSwirl: '#D4C5E2',
  
  // UI Component Colors
  card: '#FFFFFF',
  border: '#E5E5E5',
  muted: '#F5F5F5',
  mutedForeground: '#808080',
} as const;

// Tailwind CSS variables mapping
export const colorVariables = {
  '--background': colors.background,
  '--foreground': colors.foreground,
  '--navbar-dark': colors.navbarDark,
  '--navbar-light': colors.navbarLight,
  '--navbar-accent': colors.navbarAccent,
  '--hero-lavender': colors.heroLavender,
  '--hero-swirl': colors.heroSwirl,
  '--card': colors.card,
  '--border': colors.border,
  '--muted': colors.muted,
  '--muted-foreground': colors.mutedForeground,
} as const;
