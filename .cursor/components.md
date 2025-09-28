# VibePortfolio Component Rules

## Component Development Guidelines

### UI Components (shadcn/ui)
- Always use shadcn/ui components as the base for custom components
- Extend shadcn components using the `cn()` utility for class merging
- Use class-variance-authority (cva) for component variants
- Export component props interfaces

Example:
```typescript
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground',
        outline: 'border border-input bg-background',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'
```

### Layout Components
- Navbar must be sticky and keyboard accessible
- Footer should be semantic with proper landmark roles
- Use proper heading hierarchy (h1, h2, h3...)
- Implement skip links for accessibility

### Card Components
- Use consistent spacing and border radius (rounded-2xl)
- Include hover states with subtle animations
- Implement proper loading and error states
- Use semantic HTML elements

### MDX Components
- Provide custom components for all markdown elements
- Include syntax highlighting for code blocks
- Add copy-to-clipboard functionality
- Use proper semantic markup

## Animation Guidelines
- Use Framer Motion for complex animations
- Prefer CSS transitions for simple hover effects
- Keep animations subtle and purposeful
- Respect `prefers-reduced-motion` setting

## Accessibility Requirements
- All interactive elements must be keyboard accessible
- Include proper ARIA labels and descriptions
- Maintain color contrast ratios (WCAG AA)
- Test with screen readers
- Include focus indicators 