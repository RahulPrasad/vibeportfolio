# Theme System Documentation

## Overview

This project implements an industry-standard theme system following modern design system principles and best practices. The theme system provides:

- **Semantic Color Tokens**: Meaningful color names that adapt to different themes
- **CSS Custom Properties**: Dynamic theming with CSS variables
- **Type Safety**: Full TypeScript support for theme configuration
- **Component-Specific Themes**: Specialized theming for different UI components
- **Design Tokens**: Consistent spacing, typography, and other design elements

## Architecture

### 1. Theme Configuration (`lib/theme.ts`)

The central theme configuration file defines:

```typescript
export const themes = {
  light: {
    colors: {
      // Base semantic colors
      background: 'hsl(0 0% 100%)',
      foreground: 'hsl(222.2 84% 4.9%)',
      
      // Component-specific colors
      card: 'hsl(0 0% 100%)',
      'card-foreground': 'hsl(222.2 84% 4.9%)',
      
      // Custom semantic colors
      'hero-bg': 'hsl(0 0% 100%)',
      'navbar-bg': 'hsl(0 0% 100% / 0.95)',
      // ... more colors
    }
  },
  dark: {
    // Dark theme variants
  }
}
```

### 2. CSS Custom Properties (`app/globals.css`)

CSS variables are automatically generated for each theme:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --hero-bg: 0 0% 100%;
  /* ... */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --hero-bg: 222.2 84% 4.9%;
  /* ... */
}
```

### 3. Enhanced Theme Hook (`lib/hooks/use-theme.ts`)

Custom hook providing additional utilities:

```typescript
const { 
  isDark, 
  isLight, 
  toggleTheme, 
  getThemeColors,
  getCSSVariable 
} = useTheme()
```

## Usage Guidelines

### 1. Using Semantic Colors

**✅ DO**: Use semantic color tokens
```tsx
<div className="bg-background text-foreground">
  <h1 className="text-primary">Title</h1>
  <p className="text-muted-foreground">Description</p>
</div>
```

**❌ DON'T**: Use hard-coded colors
```tsx
<div className="bg-white text-black dark:bg-gray-900 dark:text-white">
  <h1 className="text-blue-600 dark:text-blue-400">Title</h1>
</div>
```

### 2. Component Theming

Use semantic CSS classes for consistent theming:

```tsx
// Hero section with theme-aware gradient
<section className="bg-hero">
  <h1 className="text-foreground">Welcome</h1>
</section>

// Navbar with proper backdrop
<nav className="navbar-bg backdrop-blur-md">
  <span className="text-primary">Logo</span>
</nav>
```

### 3. Custom Theme Hook

```tsx
import { useTheme } from '@/lib/hooks/use-theme'

function MyComponent() {
  const { isDark, toggleTheme, getThemeColors } = useTheme()
  
  return (
    <button 
      onClick={toggleTheme}
      className={isDark ? 'moon-icon' : 'sun-icon'}
    >
      Toggle Theme
    </button>
  )
}
```

## Design Tokens

### Color System

| Token | Purpose | Light Value | Dark Value |
|-------|---------|-------------|------------|
| `background` | Main background | `hsl(0 0% 100%)` | `hsl(222.2 84% 4.9%)` |
| `foreground` | Main text | `hsl(222.2 84% 4.9%)` | `hsl(210 40% 98%)` |
| `primary` | Brand color | `hsl(221.2 83.2% 53.3%)` | `hsl(217.2 91.2% 59.8%)` |
| `muted-foreground` | Secondary text | `hsl(215.4 16.3% 46.9%)` | `hsl(215 20.2% 65.1%)` |

### Semantic Sections

| Token | Purpose | Usage |
|-------|---------|-------|
| `hero-bg` | Hero section background | Landing page hero |
| `section-bg` | Primary section background | Main content areas |
| `section-bg-alt` | Alternate section background | Alternating sections |
| `navbar-bg` | Navigation background | Sticky navigation |

## Best Practices

### 1. Semantic Naming

- Use purpose-based names (`primary`, `secondary`) over descriptive names (`blue`, `gray`)
- Create component-specific tokens when needed (`navbar-bg`, `hero-gradient-from`)
- Follow established design system conventions

### 2. CSS Custom Properties

- Use HSL color space for better manipulation
- Include alpha channel support (`/ 0.95`)
- Group related properties together
- Document the purpose of each token

### 3. Component Architecture

- Create reusable theme-aware components
- Use CSS classes over inline styles
- Implement proper fallbacks for SSR
- Test theme switching thoroughly

### 4. Accessibility

- Ensure sufficient contrast ratios in both themes
- Test with screen readers
- Provide system theme detection
- Include reduced motion preferences

## Migration Guide

### From Hard-coded Colors

1. **Identify color usage patterns**
2. **Map to semantic tokens**
3. **Update CSS classes**
4. **Test both themes**

Example migration:
```tsx
// Before
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">

// After  
<div className="bg-background text-foreground">
```

### Adding New Colors

1. **Define in theme configuration**
```typescript
// lib/theme.ts
export const themes = {
  light: {
    colors: {
      'custom-accent': 'hsl(280 100% 70%)',
    }
  },
  dark: {
    colors: {
      'custom-accent': 'hsl(280 100% 80%)',
    }
  }
}
```

2. **Add CSS variables**
```css
/* app/globals.css */
:root {
  --custom-accent: 280 100% 70%;
}

.dark {
  --custom-accent: 280 100% 80%;
}
```

3. **Update Tailwind config**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'custom-accent': 'hsl(var(--custom-accent))',
      }
    }
  }
}
```

## Testing

### Theme Switching
- Test all components in both themes
- Verify smooth transitions
- Check for flash of unstyled content (FOUC)

### Accessibility
- Run contrast ratio checks
- Test with screen readers
- Verify keyboard navigation

### Performance
- Monitor CSS bundle size
- Test theme switching performance
- Optimize CSS custom property usage

## Troubleshooting

### Common Issues

1. **FOUC (Flash of Unstyled Content)**
   - Ensure `suppressHydrationWarning` is set on `<html>`
   - Use `mounted` state in theme hook

2. **Contrast Issues**
   - Use tools like WebAIM Contrast Checker
   - Test with actual users
   - Provide high contrast mode option

3. **Theme Not Switching**
   - Check ThemeProvider setup
   - Verify CSS custom properties
   - Ensure proper class application

## Resources

- [Design Tokens W3C Specification](https://design-tokens.github.io/community-group/format/)
- [CSS Custom Properties MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [next-themes Documentation](https://github.com/pacocoursey/next-themes)
- [Tailwind CSS Theming](https://tailwindcss.com/docs/dark-mode) 