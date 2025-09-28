import React from 'react'
import { Metadata } from 'next'

import { BlogCard } from '@/components/cards/BlogCard'
import { AnimatedSection, AnimatedGrid } from '@/components/layout/AnimatedSection'
import { getBlogPosts, getBlogCategories, getBlogTags } from '@/lib/api-client'

export const metadata: Metadata = {
  title: 'Blog | VibePortfolio',
  description: 'Thoughts on web development, technology, design, and the latest trends in software engineering.',
}

export default async function BlogPage() {
  const [posts, categories, tags] = await Promise.all([
    getBlogPosts(),
    getBlogCategories(),
    getBlogTags(),
  ])

  const featuredPosts = posts.filter(post => post.featured)
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <div className="container mx-auto px-4 py-20">
      {/* Header */}
      <AnimatedSection className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Thoughts on web development, technology, design, and the latest trends in software engineering.
        </p>
      </AnimatedSection>

      {/* Categories */}
      {categories.length > 0 && (
        <AnimatedSection className="mt-16">
          <div className="flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
              All ({posts.length})
            </span>
            {categories.map((category) => {
              const count = posts.filter(p => p.category === category).length
              return (
                <span
                  key={category}
                  className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground"
                >
                  {category} ({count})
                </span>
              )
            })}
          </div>
        </AnimatedSection>
      )}

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="mt-20">
          <AnimatedSection>
            <h2 className="text-2xl font-bold text-foreground mb-8">Featured Posts</h2>
          </AnimatedSection>
          <AnimatedGrid className="grid gap-8 sm:grid-cols-2">
            {featuredPosts.map((post) => (
              <BlogCard key={post.id} post={post} priority />
            ))}
          </AnimatedGrid>
        </section>
      )}

      {/* All Posts */}
      {regularPosts.length > 0 && (
        <section className={featuredPosts.length > 0 ? 'mt-20' : 'mt-16'}>
          {featuredPosts.length > 0 && (
            <AnimatedSection>
              <h2 className="text-2xl font-bold text-foreground mb-8">All Posts</h2>
            </AnimatedSection>
          )}
          <AnimatedGrid className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {regularPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </AnimatedGrid>
        </section>
      )}

      {/* No Posts */}
      {posts.length === 0 && (
        <AnimatedSection className="mt-20 text-center">
          <p className="text-lg text-muted-foreground">
            No blog posts yet. Check back soon for new content!
          </p>
        </AnimatedSection>
      )}

      {/* Popular Tags */}
      {tags.length > 0 && (
        <AnimatedSection className="mt-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-foreground mb-8">Popular Tags</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {tags.slice(0, 10).map((tag) => {
                const count = posts.filter(p => p.tags.includes(tag)).length
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    #{tag} ({count})
                  </span>
                )
              })}
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* Newsletter CTA */}
      <AnimatedSection className="mt-20">
        <div className="mx-auto max-w-2xl text-center rounded-2xl bg-muted/50 p-8">
          <h2 className="text-2xl font-bold text-foreground">
            Stay Updated
          </h2>
          <p className="mt-4 text-muted-foreground">
            Get notified when I publish new posts about web development, technology, and design.
          </p>
          <div className="mt-8">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
} 