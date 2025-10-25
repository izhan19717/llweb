import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  ogImage?: string
  ogType?: string
  twitterCard?: string
  canonicalUrl?: string
  noindex?: boolean
}

const defaultSEO = {
  title: 'Lumara Labs | AI-Powered Supply Chain Intelligence',
  description: 'Predict supplier failures 30-90 days in advance with Supplier IQ. AI-powered risk intelligence for mid-market manufacturers. Starting at $36K/year.',
  keywords: [
    'supplier risk management',
    'supply chain AI',
    'predictive analytics',
    'supplier intelligence',
    'manufacturing software',
    'procurement software',
    'supplier risk management software',
    'predict supplier failures',
    'mid-market procurement software',
  ],
  ogImage: '/og-image.png',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  canonicalUrl: 'https://lumaralabs.eu',
}

export function SEO({
  title,
  description,
  keywords,
  ogImage,
  ogType = defaultSEO.ogType,
  twitterCard = defaultSEO.twitterCard,
  canonicalUrl = defaultSEO.canonicalUrl,
  noindex = false,
}: SEOProps) {
  const seoTitle = title || defaultSEO.title
  const seoDescription = description || defaultSEO.description
  const seoKeywords = keywords || defaultSEO.keywords
  const seoOgImage = ogImage || defaultSEO.ogImage

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords.join(', ')} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={seoOgImage} />
      <meta property="og:site_name" content="Lumara Labs" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoOgImage} />
      <meta name="twitter:site" content="@lumaralabs" />
      <meta name="twitter:creator" content="@lumaralabs" />

      {/* Additional Meta Tags */}
      <meta name="author" content="Lumara Labs" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="theme-color" content="#22c55e" />
    </Helmet>
  )
}
