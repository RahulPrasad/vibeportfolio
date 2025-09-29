import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, Github, Calendar, Tag } from 'lucide-react'

import { Project } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  priority?: boolean
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, priority = false }) => {
  const statusColors = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    planned: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300',
  }

  return (
    <div className="group transition-transform duration-300 hover:-translate-y-2">
      <div className="h-full overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-md transition-shadow duration-300 hover:shadow-lg">
        {/* Project Image */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Status Badge */}
          <div className="absolute left-4 top-4">
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[project.status]}`}>
              {project.status === 'in-progress' ? 'In Progress' : project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute right-4 top-4">
              <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Project Content */}
        <div className="p-6">
          {/* Project Title */}
          <h3 className="mb-2 text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          {/* Project Description */}
          <p className="mb-4 text-sm text-muted-foreground line-clamp-3">
            {project.description}
          </p>

          {/* Project Meta */}
          <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(project.date)}</span>
            </div>
            {project.category && (
              <div className="flex items-center gap-1">
                <Tag className="h-3 w-3" />
                <span>{project.category}</span>
              </div>
            )}
          </div>

          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                    +{project.technologies.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Project Links */}
          <div className="flex items-center justify-between">
            <Link
              href={`/projects/${project.id}`}
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View Details →
            </Link>
            
            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="View on GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  aria-label="View live demo"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 