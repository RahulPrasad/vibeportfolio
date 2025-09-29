import { useTheme as useNextTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { themes, type ThemeName } from '../theme'

/**
 * Enhanced theme hook with additional utilities
 * Follows industry best practices for theme management
 */
export function useTheme() {
  const { theme, setTheme, resolvedTheme, systemTheme } = useNextTheme()
  const [mounted, setMounted] = useState(false)

  // Ensure we're mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = (resolvedTheme || theme) as ThemeName
  const isDark = currentTheme === 'dark'
  const isLight = currentTheme === 'light'
  const isSystem = theme === 'system'

  /**
   * Get theme colors for the current theme
   */
  const getThemeColors = () => {
    if (!mounted) return themes.light.colors
    return themes[currentTheme]?.colors || themes.light.colors
  }

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  /**
   * Set theme to a specific value
   */
  const setThemeMode = (newTheme: ThemeName | 'system') => {
    setTheme(newTheme)
  }

  /**
   * Get CSS custom property value
   */
  const getCSSVariable = (variable: string) => {
    if (typeof window === 'undefined') return ''
    return getComputedStyle(document.documentElement).getPropertyValue(`--${variable}`)
  }

  /**
   * Apply theme-specific styles
   */
  const getThemeClass = (lightClass: string, darkClass: string) => {
    if (!mounted) return lightClass
    return isDark ? darkClass : lightClass
  }

  return {
    // Next-themes exports
    theme,
    setTheme,
    resolvedTheme,
    systemTheme,
    
    // Enhanced utilities
    currentTheme,
    isDark,
    isLight,
    isSystem,
    mounted,
    
    // Theme utilities
    getThemeColors,
    toggleTheme,
    setThemeMode,
    getCSSVariable,
    getThemeClass,
    
    // Theme constants
    availableThemes: ['light', 'dark', 'system'] as const,
  }
}

/**
 * Hook for getting theme-aware values
 */
export function useThemeValue<T>(lightValue: T, darkValue: T): T {
  const { isDark, mounted } = useTheme()
  
  if (!mounted) return lightValue
  return isDark ? darkValue : lightValue
}

/**
 * Hook for theme-aware CSS classes
 */
export function useThemeClasses(lightClasses: string, darkClasses: string): string {
  const { getThemeClass } = useTheme()
  return getThemeClass(lightClasses, darkClasses)
} 