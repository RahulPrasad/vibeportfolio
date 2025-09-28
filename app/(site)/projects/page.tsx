import React from 'react'
import { Metadata } from 'next'

import { ProjectCard } from '@/components/cards/ProjectCard'
import { AnimatedSection, AnimatedGrid } from '@/components/layout/AnimatedSection'
import { getProjects, getProjectCategories } from '@/lib/api-client'

export const metadata: Metadata = {
  title: 'Projects | VibePortfolio',
  description: 'A showcase of my recent work, side projects, and open-source contributions. Built with modern web technologies.',
}

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    getProjects(),
    getProjectCategories(),
  ])

  return (
    <div className="container mx-auto px-4 py-20">
      {/* Header */}
      <AnimatedSection className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          My Projects
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          A collection of projects I&apos;ve worked on, from web applications to mobile apps and everything in between.
        </p>
      </AnimatedSection>

      {/* Categories */}
      {categories.length > 0 && (
        <AnimatedSection className="mt-16">
          <div className="flex flex-wrap justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
              All ({projects.length})
            </span>
            {categories.map((category) => {
              const count = projects.filter(p => p.category === category).length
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

      {/* Projects Grid */}
      {projects.length > 0 ? (
        <AnimatedGrid className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatedGrid>
      ) : (
        <AnimatedSection className="mt-20 text-center">
          <p className="text-lg text-muted-foreground">
            No projects found. Check back soon for updates!
          </p>
        </AnimatedSection>
      )}

      {/* Call to Action */}
      <AnimatedSection className="mt-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-foreground">
            Interested in Working Together?
          </h2>
          <p className="mt-4 text-muted-foreground">
            I&apos;m always excited to take on new challenges and collaborate on interesting projects.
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