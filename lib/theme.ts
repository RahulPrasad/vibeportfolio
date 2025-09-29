/**
 * Theme Configuration
 * Industry-standard theme system with semantic tokens and design system principles
 */

export const themes = {
  light: {
    colors: {
      // Base colors
      background: 'hsl(0 0% 100%)',
      foreground: 'hsl(222.2 84% 4.9%)',
      
      // Card colors
      card: 'hsl(0 0% 100%)',
      'card-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Popover colors
      popover: 'hsl(0 0% 100%)',
      'popover-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Primary colors
      primary: 'hsl(221.2 83.2% 53.3%)',
      'primary-foreground': 'hsl(210 40% 98%)',
      
      // Secondary colors
      secondary: 'hsl(210 40% 96%)',
      'secondary-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Muted colors
      muted: 'hsl(210 40% 96%)',
      'muted-foreground': 'hsl(215.4 16.3% 46.9%)',
      
      // Accent colors
      accent: 'hsl(210 40% 96%)',
      'accent-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Destructive colors
      destructive: 'hsl(0 84.2% 60.2%)',
      'destructive-foreground': 'hsl(210 40% 98%)',
      
      // Border and input
      border: 'hsl(214.3 31.8% 91.4%)',
      input: 'hsl(214.3 31.8% 91.4%)',
      ring: 'hsl(221.2 83.2% 53.3%)',
      
      // Custom semantic colors
      'hero-bg': 'hsl(0 0% 100%)',
      'hero-gradient-from': 'hsl(214 100% 97%)',
      'hero-gradient-via': 'hsl(0 0% 100%)',
      'hero-gradient-to': 'hsl(226 100% 97%)',
      'section-bg': 'hsl(0 0% 100%)',
      'section-bg-alt': 'hsl(210 40% 98%)',
      'navbar-bg': 'hsl(0 0% 100% / 0.95)',
      'navbar-border': 'hsl(214.3 31.8% 91.4%)',
    },
  },
  dark: {
    colors: {
      // Base colors
      background: 'hsl(222.2 84% 4.9%)',
      foreground: 'hsl(210 40% 98%)',
      
      // Card colors
      card: 'hsl(222.2 84% 4.9%)',
      'card-foreground': 'hsl(210 40% 98%)',
      
      // Popover colors
      popover: 'hsl(222.2 84% 4.9%)',
      'popover-foreground': 'hsl(210 40% 98%)',
      
      // Primary colors
      primary: 'hsl(217.2 91.2% 59.8%)',
      'primary-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Secondary colors
      secondary: 'hsl(217.2 32.6% 17.5%)',
      'secondary-foreground': 'hsl(210 40% 98%)',
      
      // Muted colors
      muted: 'hsl(217.2 32.6% 17.5%)',
      'muted-foreground': 'hsl(215 20.2% 65.1%)',
      
      // Accent colors
      accent: 'hsl(217.2 32.6% 17.5%)',
      'accent-foreground': 'hsl(210 40% 98%)',
      
      // Destructive colors
      destructive: 'hsl(0 62.8% 30.6%)',
      'destructive-foreground': 'hsl(210 40% 98%)',
      
      // Border and input
      border: 'hsl(217.2 32.6% 17.5%)',
      input: 'hsl(217.2 32.6% 17.5%)',
      ring: 'hsl(224.3 76.3% 94.1%)',
      
      // Custom semantic colors
      'hero-bg': 'hsl(222.2 84% 4.9%)',
      'hero-gradient-from': 'hsl(222.2 84% 4.9%)',
      'hero-gradient-via': 'hsl(222.2 84% 4.9%)',
      'hero-gradient-to': 'hsl(217.2 32.6% 17.5%)',
      'section-bg': 'hsl(222.2 84% 4.9%)',
      'section-bg-alt': 'hsl(217.2 32.6% 17.5%)',
      'navbar-bg': 'hsl(222.2 84% 4.9% / 0.95)',
      'navbar-border': 'hsl(217.2 32.6% 17.5%)',
    },
  },
} as const

export type ThemeColors = typeof themes.light.colors
export type ThemeName = keyof typeof themes

/**
 * Design tokens for consistent spacing, typography, and other design elements
 */
export const designTokens = {
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  borderRadius: {
    sm: 'calc(var(--radius) - 4px)',
    md: 'calc(var(--radius) - 2px)',
    lg: 'var(--radius)',
    xl: 'calc(var(--radius) + 4px)',
  },
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1' }],
    '6xl': ['3.75rem', { lineHeight: '1' }],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  boxShadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },
} as const

/**
 * Component-specific theme configurations
 */
export const componentThemes = {
  navbar: {
    light: {
      background: 'var(--navbar-bg)',
      border: 'var(--navbar-border)',
      backdropBlur: 'blur(16px)',
    },
    dark: {
      background: 'var(--navbar-bg)',
      border: 'var(--navbar-border)',
      backdropBlur: 'blur(16px)',
    },
  },
  hero: {
    light: {
      background: 'linear-gradient(to bottom right, var(--hero-gradient-from), var(--hero-gradient-via), var(--hero-gradient-to))',
    },
    dark: {
      background: 'linear-gradient(to bottom right, var(--hero-gradient-from), var(--hero-gradient-via), var(--hero-gradient-to))',
    },
  },
  section: {
    light: {
      primary: 'var(--section-bg)',
      secondary: 'var(--section-bg-alt)',
    },
    dark: {
      primary: 'var(--section-bg)',
      secondary: 'var(--section-bg-alt)',
    },
  },
} as const

/**
 * Utility function to get theme-aware styles
 */
export const getThemeStyles = (component: keyof typeof componentThemes, variant: 'light' | 'dark') => {
  return componentThemes[component][variant]
}

/**
 * CSS custom properties generator
 */
export const generateCSSVariables = (theme: ThemeName) => {
  const colors = themes[theme].colors
  return Object.entries(colors).reduce((acc, [key, value]) => {
    acc[`--${key}`] = value
    return acc
  }, {} as Record<string, string>)
} 