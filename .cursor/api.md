# VibePortfolio API Rules

## Data Layer Architecture

### API Client Pattern
- All data fetching must go through `@/lib/api-client.ts`
- Abstract data sources to allow easy switching (JSON → CMS → API)
- Use TypeScript interfaces for all data shapes
- Implement proper error handling and loading states

Example:
```typescript
// lib/api-client.ts
export interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
}

export async function getProjects(): Promise<Project[]> {
  try {
    // Currently reads from local JSON, but can be swapped to CMS/API
    const projects = await import('@/content/projects.json')
    return projects.default
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    return []
  }
}
```

### API Routes (Next.js)
- Use proper HTTP status codes
- Validate input with Zod schemas
- Implement rate limiting for public endpoints
- Never expose sensitive data in responses
- Use TypeScript for request/response types

Example:
```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  message: z.string().min(1).max(1000),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = contactSchema.parse(body)
    
    // Process contact form (send email, save to DB, etc.)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

### Content Management
- Use MDX for blog posts and project content
- Include frontmatter for metadata
- Generate RSS feeds automatically
- Implement content validation

### Caching Strategy
- Use Next.js built-in caching for static content
- Implement stale-while-revalidate for dynamic content
- Cache API responses appropriately
- Use proper cache headers

### Security Guidelines
- Validate all inputs server-side
- Use environment variables for secrets
- Implement CORS properly
- Sanitize user-generated content
- Use HTTPS in production 