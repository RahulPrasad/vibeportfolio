import React from 'react'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  viewport?: boolean
}

// Simple div wrapper for server-side rendering
// Animation will be added via CSS or client-side hydration
export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`animate-fade-in ${className}`}>
      {children}
    </div>
  )
}

export const AnimatedGrid: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = '' }) => {
  return (
    <div className={className}>
      {React.Children.map(children, (child, index) => (
        <div
          key={index}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {child}
        </div>
      ))}
    </div>
  )
} 