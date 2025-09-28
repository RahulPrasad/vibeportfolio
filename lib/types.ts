export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  image: string
  images?: string[]
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  category: string
  date: string
  status: 'completed' | 'in-progress' | 'planned'
}

export interface BlogPost {
  id: string
  title: string
  description: string
  content: string
  image?: string
  author: string
  date: string
  readingTime: string
  tags: string[]
  category: string
  featured: boolean
  published: boolean
  slug: string
}

export interface Author {
  name: string
  bio: string
  avatar: string
  social: {
    github?: string
    twitter?: string
    linkedin?: string
    email?: string
    website?: string
  }
}

export interface SiteConfig {
  name: string
  description: string
  url: string
  ogImage: string
  author: Author
  nav: NavItem[]
  social: SocialLink[]
}

export interface NavItem {
  name: string
  href: string
  external?: boolean
}

export interface SocialLink {
  name: string
  href: string
  icon: string
}

export interface ContactFormData {
  name: string
  email: string
  subject?: string
  message: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface SearchParams {
  query?: string
  category?: string
  tag?: string
  page?: number
  limit?: number
}

export interface BrandingConfig {
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  fonts: {
    heading: string
    body: string
    mono: string
  }
  logo: {
    text: string
    image?: string
  }
  favicon: string
  ogImage: string
} 