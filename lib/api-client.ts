import { Project, BlogPost, ContactFormData, ApiResponse, SearchParams } from './types'

// This is the main API client that abstracts data sources
// Currently uses local JSON files but can be easily swapped to CMS or API

class ApiClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || ''
  }

  // Projects
  async getProjects(params?: SearchParams): Promise<Project[]> {
    try {
      // For now, use local JSON data
      // In production, this would call an API or CMS
      const { default: projects } = await import('@/content/projects.json')
      
      let filteredProjects = projects as Project[]

      // Apply filters
      if (params?.category) {
        filteredProjects = filteredProjects.filter(
          (project) => project.category === params.category
        )
      }

      if (params?.query) {
        const query = params.query.toLowerCase()
        filteredProjects = filteredProjects.filter(
          (project) =>
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.technologies.some((tech) =>
              tech.toLowerCase().includes(query)
            )
        )
      }

      return filteredProjects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      return []
    }
  }

  async getProject(id: string): Promise<Project | null> {
    try {
      const projects = await this.getProjects()
      return projects.find((project) => project.id === id) || null
    } catch (error) {
      console.error('Failed to fetch project:', error)
      return null
    }
  }

  async getFeaturedProjects(): Promise<Project[]> {
    try {
      const projects = await this.getProjects()
      return projects.filter((project) => project.featured)
    } catch (error) {
      console.error('Failed to fetch featured projects:', error)
      return []
    }
  }

  // Blog Posts
  async getBlogPosts(params?: SearchParams): Promise<BlogPost[]> {
    try {
      const { default: posts } = await import('@/content/blog.json')
      
      let filteredPosts = (posts as BlogPost[]).filter((post) => post.published)

      // Apply filters
      if (params?.category) {
        filteredPosts = filteredPosts.filter(
          (post) => post.category === params.category
        )
      }

      if (params?.tag) {
        filteredPosts = filteredPosts.filter((post) =>
          post.tags.includes(params.tag!)
        )
      }

      if (params?.query) {
        const query = params.query.toLowerCase()
        filteredPosts = filteredPosts.filter(
          (post) =>
            post.title.toLowerCase().includes(query) ||
            post.description.toLowerCase().includes(query) ||
            post.content.toLowerCase().includes(query)
        )
      }

      return filteredPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    } catch (error) {
      console.error('Failed to fetch blog posts:', error)
      return []
    }
  }

  async getBlogPost(slug: string): Promise<BlogPost | null> {
    try {
      const posts = await this.getBlogPosts()
      return posts.find((post) => post.slug === slug) || null
    } catch (error) {
      console.error('Failed to fetch blog post:', error)
      return null
    }
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    try {
      const posts = await this.getBlogPosts()
      return posts.filter((post) => post.featured)
    } catch (error) {
      console.error('Failed to fetch featured blog posts:', error)
      return []
    }
  }

  // Contact
  async submitContactForm(data: ContactFormData): Promise<ApiResponse<void>> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: result.error || 'Failed to send message',
        }
      }

      return { success: true }
    } catch (error) {
      console.error('Failed to submit contact form:', error)
      return {
        success: false,
        error: 'Failed to send message',
      }
    }
  }

  // Categories and Tags
  async getProjectCategories(): Promise<string[]> {
    try {
      const projects = await this.getProjects()
      const categories = [...new Set(projects.map((project) => project.category))]
      return categories.sort()
    } catch (error) {
      console.error('Failed to fetch project categories:', error)
      return []
    }
  }

  async getBlogCategories(): Promise<string[]> {
    try {
      const posts = await this.getBlogPosts()
      const categories = [...new Set(posts.map((post) => post.category))]
      return categories.sort()
    } catch (error) {
      console.error('Failed to fetch blog categories:', error)
      return []
    }
  }

  async getBlogTags(): Promise<string[]> {
    try {
      const posts = await this.getBlogPosts()
      const tags = [...new Set(posts.flatMap((post) => post.tags))]
      return tags.sort()
    } catch (error) {
      console.error('Failed to fetch blog tags:', error)
      return []
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export individual functions for convenience
export const getProjects = apiClient.getProjects.bind(apiClient)
export const getProject = apiClient.getProject.bind(apiClient)
export const getFeaturedProjects = apiClient.getFeaturedProjects.bind(apiClient)
export const getBlogPosts = apiClient.getBlogPosts.bind(apiClient)
export const getBlogPost = apiClient.getBlogPost.bind(apiClient)
export const getFeaturedBlogPosts = apiClient.getFeaturedBlogPosts.bind(apiClient)
export const submitContactForm = apiClient.submitContactForm.bind(apiClient)
export const getProjectCategories = apiClient.getProjectCategories.bind(apiClient)
export const getBlogCategories = apiClient.getBlogCategories.bind(apiClient)
export const getBlogTags = apiClient.getBlogTags.bind(apiClient) 