import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { staggerContainer, fadeIn } from '../utils/animations'

interface PricingTier {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$3,000',
    period: '/month',
    description: 'Perfect for growing manufacturers',
    features: [
      'Up to 100 suppliers',
      '5 users',
      'Email support',
      'CSV data upload',
      'Basic risk dashboard',
      'Weekly reports',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '$6,000',
    period: '/month',
    description: 'Most popular for mid-market teams',
    features: [
      'Up to 500 suppliers',
      '15 users',
      'Priority support',
      'Advanced analytics',
      'Custom alerts',
      'Daily reports',
      'API access',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$10,000',
    period: '/month',
    description: 'For large-scale operations',
    features: [
      'Unlimited suppliers',
      'Unlimited users',
      'Dedicated CSM',
      'Custom integrations',
      'White-label options',
      'Real-time reports',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
  },
]

interface ComparisonRow {
  feature: string
  supplierIQ: string
  enterprise: string
}

const comparisonData: ComparisonRow[] = [
  {
    feature: 'Annual Cost',
    supplierIQ: '$36K - $120K',
    enterprise: '$100K - $500K+',
  },
  {
    feature: 'Time to Deploy',
    supplierIQ: 'Days',
    enterprise: '6-18 months',
  },
  {
    feature: 'IT Integration',
    supplierIQ: 'Simple CSV upload',
    enterprise: 'Complex ERP integration',
  },
  {
    feature: 'Setup Complexity',
    supplierIQ: 'Minimal',
    enterprise: 'Extensive',
  },
]

export const Pricing = () => {
  const handleCTAClick = (tierName: string) => {
    const subject = encodeURIComponent(`Supplier IQ ${tierName} Plan Inquiry`)
    const body = encodeURIComponent(
      `Hi,\n\nI'm interested in learning more about the ${tierName} plan for Supplier IQ.\n\nBest regards`
    )
    window.location.href = `mailto:info@lumaralabs.eu?subject=${subject}&body=${body}`
  }

  return (
    <Section id="pricing" background="gray" padding="xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 sm:mb-16 px-4"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4 sm:mb-6 leading-tight">
          Enterprise Intelligence, Mid-Market Pricing
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-neutral-600 max-w-3xl mx-auto">
          Get predictive supplier risk intelligence without the enterprise price tag
        </p>
      </motion.div>

      {/* Pricing Cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20"
      >
        {pricingTiers.map((tier) => (
          <motion.div
            key={tier.name}
            variants={fadeIn}
            className="relative"
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </span>
              </div>
            )}
            
            <Card
              hover
              padding="lg"
              className={`h-full flex flex-col ${
                tier.popular
                  ? 'border-2 border-primary-500 shadow-xl lg:scale-105 bg-white'
                  : 'bg-white'
              }`}
            >
              {/* Tier Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2">
                  {tier.name}
                </h3>
                <p className="text-neutral-600 text-xs sm:text-sm mb-4">{tier.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl sm:text-5xl font-bold text-neutral-900">
                    {tier.price}
                  </span>
                  <span className="text-lg sm:text-xl text-neutral-600 ml-2">
                    {tier.period}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 mr-2 sm:mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm sm:text-base text-neutral-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                variant={tier.popular ? 'primary' : 'secondary'}
                size="lg"
                fullWidth
                onClick={() => handleCTAClick(tier.name)}
              >
                {tier.cta}
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-4xl mx-auto"
      >
        <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 text-center mb-6 sm:mb-8 px-4">
          Supplier IQ vs. Enterprise Solutions
        </h3>
        
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" role="table" aria-label="Comparison of Supplier IQ versus Enterprise Solutions">
              <thead>
                <tr className="bg-neutral-100">
                  <th scope="col" className="px-6 py-4 text-left text-sm font-semibold text-neutral-900">
                    Feature
                  </th>
                  <th scope="col" className="px-6 py-4 text-center text-sm font-semibold text-primary-600">
                    Supplier IQ
                  </th>
                  <th scope="col" className="px-6 py-4 text-center text-sm font-semibold text-neutral-600">
                    Enterprise Solutions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {comparisonData.map((row, index) => (
                  <motion.tr
                    key={row.feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="hover:bg-neutral-50 transition-colors"
                  >
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-neutral-900 text-left">
                      {row.feature}
                    </th>
                    <td className="px-6 py-4 text-sm text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-semibold">
                        {row.supplierIQ}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-neutral-600">
                      {row.enterprise}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-neutral-600 mb-6">
            Not sure which plan is right for you?
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => handleCTAClick('Custom')}
          >
            Schedule a Consultation
          </Button>
        </motion.div>
      </motion.div>
    </Section>
  )
}
