import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Container } from '../components/ui/Container'
import { Section } from '../components/ui/Section'

interface ProductTab {
  id: string
  label: string
  description: string
  image: string
  benefits: string[]
}

const productTabs: ProductTab[] = [
  {
    id: 'dashboard',
    label: 'Risk Dashboard',
    description: 'Get a comprehensive view of your entire supplier portfolio with real-time risk intelligence.',
    image: '/images/dashboard-preview.svg',
    benefits: [
      'Real-time supplier risk distribution across your portfolio',
      'Value-at-risk calculations for financial impact assessment',
      'Temporal trend analysis to identify emerging patterns',
      'Interactive visualizations for quick decision-making'
    ]
  },
  {
    id: 'alerts',
    label: 'Predictive Alerts',
    description: 'Receive advance warnings 30-90 days before supplier failures with AI-powered predictions.',
    image: '/images/alerts-preview.svg',
    benefits: [
      'Critical, Watch, and Normal tier classifications',
      'SHAP explanations for each prediction to understand the "why"',
      'Recommended actions for each risk level',
      'Automated email notifications for critical alerts'
    ]
  },
  {
    id: 'analytics',
    label: 'Supplier Analytics',
    description: 'Deep dive into individual supplier performance with comprehensive historical data.',
    image: '/images/analytics-preview.svg',
    benefits: [
      'Historical performance metrics and trends',
      'Delay patterns and volatility analysis',
      'Supplier comparison tools for sourcing decisions',
      'Custom KPI tracking for your specific needs'
    ]
  },
  {
    id: 'reports',
    label: 'Export & Reports',
    description: 'Generate executive summaries and export data for seamless integration with your workflows.',
    image: '/images/reports-preview.svg',
    benefits: [
      'CSV/Excel exports for further analysis',
      'Executive summaries for stakeholder communication',
      'Automated weekly reports delivered to your inbox',
      'Custom report templates for compliance requirements'
    ]
  }
]

export const ProductShowcase = () => {
  const [activeTab, setActiveTab] = useState(productTabs[0]!.id)

  const getActiveTabData = (): ProductTab => {
    return productTabs.find(tab => tab.id === activeTab) ?? productTabs[0]!
  }

  const activeTabData = getActiveTabData()

  return (
    <Section id="product" className="bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 px-4"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4 sm:mb-6 leading-tight">
            See Supplier IQ in Action
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-3xl mx-auto">
            Explore the powerful features that help you predict and prevent supplier disruptions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Tab Navigation - Side on desktop, top on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
              {productTabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * index }}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`tabpanel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  className={`
                    flex-shrink-0 text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl transition-all duration-300 min-h-[48px] flex items-center
                    focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                    ${activeTab === tab.id
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                      : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100 hover:shadow-md'
                    }
                  `}
                >
                  <div className="font-semibold text-sm sm:text-base md:text-lg whitespace-nowrap lg:whitespace-normal">
                    {tab.label}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          <div className="lg:col-span-8" role="tabpanel" id={`tabpanel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Image Preview */}
                <div className="relative rounded-2xl overflow-hidden bg-neutral-100 shadow-2xl">
                  <div className="aspect-video relative">
                    <img
                      src={activeTabData.image}
                      alt={`${activeTabData.label} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        const target = e.target as HTMLImageElement
                        target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="450"%3E%3Crect fill="%23f3f4f6" width="800" height="450"/%3E%3Ctext fill="%236b7280" font-family="Inter, sans-serif" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + activeTabData.label + '%3C/text%3E%3C/svg%3E'
                      }}
                    />
                  </div>
                </div>

                {/* Description and Benefits */}
                <div className="space-y-6">
                  <p className="text-lg text-neutral-700 leading-relaxed">
                    {activeTabData.description}
                  </p>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-neutral-900">
                      Key Benefits
                    </h3>
                    <ul className="space-y-3">
                      {activeTabData.benefits.map((benefit, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 * index }}
                          className="flex items-start gap-3"
                        >
                          <svg
                            className="w-6 h-6 text-primary-500 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="text-neutral-700 leading-relaxed">
                            {benefit}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  )
}
