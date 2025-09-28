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
      <div className="h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-shadow duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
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

        <div className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold leading-tight text-gray-900 group-hover:text-blue-600 transition-colors dark:text-white dark:group-hover:text-blue-400">
                {project.title}
              </h3>
              <div className="mt-2 flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(project.date)}
                </div>
                <div className="flex items-center gap-1">
                  <Tag className="h-4 w-4" />
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          <p className="text-gray-600 line-clamp-3 dark:text-gray-400">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-900 dark:bg-gray-700 dark:text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 pt-0 pb-6">
          <div className="flex gap-2">
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              >
                <Github className="h-4 w-4" />
                Code
              </Link>
            )}
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              >
                <ExternalLink className="h-4 w-4" />
                Demo
              </Link>
            )}
          </div>

          <Link 
            href={`/projects/${project.id}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Learn More →
          </Link>
        </div>
              </div>
      </div>
    )
  } 