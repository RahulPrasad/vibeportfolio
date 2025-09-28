import React from 'react'
import Head from 'next/head'

export interface SEOProps {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  tags?: string[]
  noindex?: boolean
}

const defaultSEO = {
  title: 'VibePortfolio - Modern Portfolio Template',
  description:
    'A modern, production-ready portfolio template built with Next.js, TypeScript, and Tailwind CSS. Perfect for developers, designers, and creators.',
  ogImage: '/images/og-image.png',
  ogType: 'website' as const,
}

export const SEOHead: React.FC<SEOProps> = ({
  title = defaultSEO.title,
  description = defaultSEO.description,
  canonical,
  ogImage = defaultSEO.ogImage,
  ogType = defaultSEO.ogType,
  publishedTime,
  modifiedTime,
  author,
  tags = [],
  noindex = false,
}) => {
  const fullTitle = title === defaultSEO.title ? title : `${title} | VibePortfolio`
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${process.env.NEXT_PUBLIC_SITE_URL}${ogImage}`

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ogType === 'article' ? 'Article' : 'WebSite',
    headline: title,
    description,
    image: fullOgImage,
    ...(ogType === 'article' && {
      author: {
        '@type': 'Person',
        name: author || 'VibePortfolio',
      },
      publisher: {
        '@type': 'Organization',
        name: 'VibePortfolio',
        logo: {
          '@type': 'ImageObject',
          url: `${process.env.NEXT_PUBLIC_SITE_URL}/images/logo.png`,
        },
      },
      datePublished: publishedTime,
      dateModified: modifiedTime,
      keywords: tags.join(', '),
    }),
    ...(ogType === 'website' && {
      url: process.env.NEXT_PUBLIC_SITE_URL,
      name: 'VibePortfolio',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${process.env.NEXT_PUBLIC_SITE_URL}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    }),
  }

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Robots */}
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow'} />
      
      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:url" content={canonical || process.env.NEXT_PUBLIC_SITE_URL} />
      <meta property="og:site_name" content="VibePortfolio" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      
      {/* Article specific */}
      {ogType === 'article' && (
        <>
          {publishedTime && (
            <meta property="article:published_time" content={publishedTime} />
          )}
          {modifiedTime && (
            <meta property="article:modified_time" content={modifiedTime} />
          )}
          {author && <meta property="article:author" content={author} />}
          {tags.map((tag) => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}
      
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      
      {/* Favicon and Icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="theme-color" content="#3b82f6" />
      
      {/* Viewport and Mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="format-detection" content="telephone=no" />
    </Head>
  )
} 