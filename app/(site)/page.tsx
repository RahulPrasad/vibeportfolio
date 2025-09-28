import React from 'react'
import Link from 'next/link'
import { ArrowRight, Download, ExternalLink } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { BlogCard } from '@/components/cards/BlogCard'
import { AnimatedSection, AnimatedGrid } from '@/components/layout/AnimatedSection'
import { getFeaturedProjects, getFeaturedBlogPosts } from '@/lib/api-client'

export default async function HomePage() {
  const [featuredProjects, featuredPosts] = await Promise.all([
    getFeaturedProjects(),
    getFeaturedBlogPosts(),
  ])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 sm:py-32 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <AnimatedSection viewport={false} className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
                Building Digital
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  {' '}Experiences
                </span>
              </h1>
              
              <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
                I&apos;m a full-stack developer passionate about creating modern web applications
                with clean code, beautiful design, and exceptional user experiences.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link 
                  href="/projects"
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors"
                >
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link 
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-8 py-4 text-lg font-semibold text-gray-900 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                >
                  Get In Touch
                </Link>
              </div>

              <div className="flex items-center justify-center gap-4 pt-8">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Resume
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                Featured Projects
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                A showcase of my recent work and side projects
              </p>
            </AnimatedSection>

            <AnimatedGrid className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.slice(0, 3).map((project, index) => (
                <ProjectCard key={project.id} project={project} priority={index === 0} />
              ))}
            </AnimatedGrid>

            <div className="mt-12 text-center">
              <Button variant="outline" asChild>
                <Link href="/projects">
                  View All Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Featured Blog Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <AnimatedSection className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Latest Blog Posts
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Thoughts on web development, technology, and design
              </p>
            </AnimatedSection>

            <AnimatedGrid className="mt-16 grid gap-8 sm:grid-cols-2">
              {featuredPosts.slice(0, 2).map((post, index) => (
                <BlogCard key={post.id} post={post} priority={index === 0} />
              ))}
            </AnimatedGrid>

            <div className="mt-12 text-center">
              <Button variant="outline" asChild>
                <Link href="/blog">
                  View All Posts
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Let&apos;s Work Together
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              I&apos;m always interested in new opportunities and interesting projects.
              Let&apos;s discuss how we can bring your ideas to life.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start a Conversation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
} 