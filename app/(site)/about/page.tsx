import React from 'react'
import { Metadata } from 'next'
import Image from 'next/image'
import { Download, ExternalLink } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AnimatedSection } from '@/components/layout/AnimatedSection'

export const metadata: Metadata = {
  title: 'About | VibePortfolio',
  description: 'Learn more about my background, skills, and experience in web development and software engineering.',
}

const skills = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vue.js']
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'GraphQL']
  },
  {
    category: 'Tools & Services',
    items: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma', 'Linear']
  },
  {
    category: 'Mobile',
    items: ['React Native', 'Expo', 'iOS', 'Android']
  }
]

const experience = [
  {
    title: 'Senior Full-Stack Developer',
    company: 'TechCorp Inc.',
    period: '2022 - Present',
    description: 'Leading development of modern web applications using React, Next.js, and Node.js. Mentoring junior developers and architecting scalable solutions.'
  },
  {
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    period: '2020 - 2022',
    description: 'Built responsive web applications and mobile apps. Collaborated with designers to implement pixel-perfect UI/UX designs.'
  },
  {
    title: 'Junior Developer',
    company: 'WebAgency',
    period: '2019 - 2020',
    description: 'Developed custom websites and web applications for various clients. Learned best practices in web development and project management.'
  }
]

const achievements = [
  '🏆 Built 50+ web applications and websites',
  '🚀 Launched 5 successful SaaS products',
  '📱 Published 3 mobile apps with 10K+ downloads',
  '🎯 Contributed to 20+ open-source projects',
  '📝 Written 100+ technical blog posts',
  '🎤 Spoken at 5 tech conferences and meetups'
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      {/* Header */}
      <AnimatedSection className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          About Me
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Get to know the person behind the code
        </p>
      </AnimatedSection>

      {/* Hero Section */}
      <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <AnimatedSection>
          <div className="relative">
            <Image
              src="/images/profile.jpg"
              alt="Profile"
              width={500}
              height={600}
              className="rounded-2xl object-cover"
              priority
            />
          </div>
        </AnimatedSection>

        <AnimatedSection className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-foreground">
            Hello, I&apos;m Alex Developer
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            I&apos;m a passionate full-stack developer with over 5 years of experience building modern web applications. 
            I love creating digital experiences that are both beautiful and functional.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, 
            or sharing my knowledge through blog posts and talks at tech conferences.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            I believe in writing clean, maintainable code and creating user experiences that make people&apos;s lives easier. 
            I&apos;m always eager to learn new technologies and take on challenging projects.
          </p>

          <div className="mt-8 flex gap-4">
            <Button asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/contact">
                Get In Touch
              </a>
            </Button>
          </div>
        </AnimatedSection>
      </div>

      {/* Skills Section */}
      <section className="mt-32">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-foreground">Skills & Technologies</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Technologies I work with to bring ideas to life
          </p>
        </AnimatedSection>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skillGroup, index) => (
            <AnimatedSection key={skillGroup.category} delay={index * 0.1}>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{skillGroup.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="mt-32">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-foreground">Work Experience</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My professional journey in software development
          </p>
        </AnimatedSection>

        <div className="mt-16 space-y-8">
          {experience.map((job, index) => (
            <AnimatedSection key={job.title} delay={index * 0.1}>
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <p className="text-lg font-medium text-primary">{job.company}</p>
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                      {job.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{job.description}</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="mt-32">
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold text-foreground">Achievements</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Some milestones I&apos;m proud of
          </p>
        </AnimatedSection>

        <AnimatedSection className="mt-16">
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-muted/50 p-4"
                >
                  <span className="text-2xl">{achievement.split(' ')[0]}</span>
                  <span className="text-foreground">{achievement.slice(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* CTA Section */}
      <AnimatedSection className="mt-32">
        <div className="mx-auto max-w-2xl text-center rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8">
          <h2 className="text-2xl font-bold text-foreground">
            Let&apos;s Build Something Amazing Together
          </h2>
          <p className="mt-4 text-muted-foreground">
            I&apos;m always interested in new opportunities and exciting projects. 
            Whether you have a specific project in mind or just want to chat about technology, I&apos;d love to hear from you.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <a href="/contact">
                Start a Conversation
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                View GitHub
              </a>
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
} 