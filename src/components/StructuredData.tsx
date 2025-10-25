import { Helmet } from 'react-helmet-async'

export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Lumara Labs',
    url: 'https://lumaralabs.eu',
    logo: 'https://lumaralabs.eu/logo.png',
    description: 'AI-powered supply chain intelligence platform providing predictive supplier risk management solutions.',
    email: 'info@lumaralabs.eu',
    foundingDate: '2024',
    sameAs: [
      'https://www.linkedin.com/company/lumara-labs',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EU',
    },
  }

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Supplier IQ',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Predictive supplier risk intelligence platform that provides 30-90 day advance warning of supplier failures for mid-market manufacturers.',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: '36000',
      highPrice: '120000',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '36000',
        priceCurrency: 'USD',
        unitText: 'YEAR',
      },
    },
    provider: {
      '@type': 'Organization',
      name: 'Lumara Labs',
      url: 'https://lumaralabs.eu',
    },
    featureList: [
      'Predictive supplier risk analysis',
      'AI-powered failure prediction',
      '30-90 day advance warnings',
      'Real-time risk scoring',
      'CSV data ingestion',
      'Automated risk alerts',
    ],
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Lumara Labs',
    url: 'https://lumaralabs.eu',
    description: 'AI-powered supply chain intelligence platform',
    publisher: {
      '@type': 'Organization',
      name: 'Lumara Labs',
    },
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(productSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
    </Helmet>
  )
}
