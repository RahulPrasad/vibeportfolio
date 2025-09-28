# VibePortfolio Base Rules

## Project Overview
This is a modern React/Next.js 15 portfolio template built for developers, designers, and freelancers. The codebase emphasizes clean code, accessibility, performance, and extensibility.

## Core Principles

### TypeScript First
- Always use TypeScript with strict mode enabled
- Never use `any` type - prefer `unknown` or proper typing
- Use Zod for runtime schema validation
- Export types and interfaces from dedicated `.types.ts` files

### Component Architecture
- Use functional components with `React.FC<Props>` typing
- Prefer composition over inheritance
- Keep components small and focused (single responsibility)
- Use custom hooks for complex logic extraction

### File Naming Conventions
- Components: PascalCase (e.g., `ProjectCard.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useLocalStorage.ts`)
- Utilities: camelCase (e.g., `formatDate.ts`)
- Constants: SCREAMING_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)

### Import Organization
```typescript
// 1. React and Next.js imports
import React from 'react'
import { Metadata } from 'next'

// 2. Third-party libraries
import { motion } from 'framer-motion'
import { z } from 'zod'

// 3. Internal imports (absolute paths with @/)
import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { getProjects } from '@/lib/api-client'

// 4. Relative imports
import './styles.css'
```

### Error Handling
- Always handle async operations with try/catch
- Use Result pattern for functions that can fail
- Provide meaningful error messages
- Log errors appropriately (never expose sensitive data)

### Performance
- Use Next.js Image component for all images
- Implement proper loading states
- Use React.memo for expensive components
- Prefer CSS modules or Tailwind over runtime styling libraries 