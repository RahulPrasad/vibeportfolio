import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Clock, User, Tag } from 'lucide-react'

import { BlogPost } from '@/lib/types'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { formatDate } from '@/lib/utils'

interface BlogCardProps {
  post: BlogPost
  priority?: boolean
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, priority = false }) => {
  return (
    <div className="group transition-transform duration-300 hover:-translate-y-2">
      <Link href={`/blog/${post.slug}`} className="block">
        <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
          {/* Blog Post Image */}
          {post.image && (
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Featured Badge */}
              {post.featured && (
                <div className="absolute right-4 top-4">
                  <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                    Featured
                  </span>
                </div>
              )}

              {/* Category Badge */}
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm">
                  {post.category}
                </span>
              </div>
            </div>
          )}

          <CardHeader className="pb-4">
            <h3 className="text-xl font-semibold leading-tight text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>
            
            {/* Post Metadata */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {post.author}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <p className="text-muted-foreground line-clamp-3 mb-4">
              {post.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                >
                  <Tag className="mr-1 h-3 w-3" />
                  {tag}
                </span>
              ))}
              {post.tags.length > 3 && (
                <span className="inline-flex items-center rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                  +{post.tags.length - 3} more
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
} 