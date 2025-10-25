import { BrowserRouter as Router } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { Navigation, Footer, ScrollProgressIndicator, SEO, StructuredData, SkipToContent } from './components'
import { Hero, Problem, Solution } from './sections'
import { MinimalLoadingFallback } from './utils/lazyLoad'
import { initAnalytics } from './utils/analytics'
import { useScrollDepth } from './hooks/useScrollDepth'
import type { NavigationSection } from './types/navigation'

// Lazy load below-fold sections for better initial load performance
const ProductShowcase = lazy(() => import('./sections/ProductShowcase').then(m => ({ default: m.ProductShowcase })))
const TechnologyStack = lazy(() => import('./sections/TechnologyStack').then(m => ({ default: m.TechnologyStack })))
const Team = lazy(() => import('./sections/Team').then(m => ({ default: m.Team })))
const Contact = lazy(() => import('./sections/Contact').then(m => ({ default: m.Contact })))

const navigationSections: NavigationSection[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'problem', label: 'Problem', href: '#problem' },
  { id: 'solution', label: 'Solution', href: '#solution' },
  { id: 'product', label: 'Product', href: '#product' },
  { id: 'technology', label: 'Technology', href: '#technology' },
  { id: 'team', label: 'Team', href: '#team' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

function App() {
  // Initialize analytics on mount
  useEffect(() => {
    initAnalytics();
  }, []);

  // Track scroll depth
  useScrollDepth();

  return (
    <Router>
      <SEO />
      <StructuredData />
      <SkipToContent />
      <div className="min-h-screen bg-white">
        <ScrollProgressIndicator />
        <Navigation sections={navigationSections} />
        
        {/* Main Content - Accessible landmark */}
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {/* Hero Section */}
          <Hero />

          {/* Problem Section */}
          <Problem />

          {/* Solution Section */}
          <Solution />

          {/* Product Section - Lazy loaded */}
          <Suspense fallback={<MinimalLoadingFallback />}>
            <ProductShowcase />
          </Suspense>

          {/* Technology Stack Section - Lazy loaded */}
          <Suspense fallback={<MinimalLoadingFallback />}>
            <TechnologyStack />
          </Suspense>

          {/* Team Section - Lazy loaded */}
          <Suspense fallback={<MinimalLoadingFallback />}>
            <Team />
          </Suspense>

          {/* Contact Section - Lazy loaded */}
          <Suspense fallback={<MinimalLoadingFallback />}>
            <Contact />
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  )
}

export default App
