import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { staggerContainer, fadeIn } from '../utils/animations'
import { useSectionTracking } from '../hooks/useSectionTracking'

interface Feature {
  icon: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: '📊',
    title: 'Instant Data Ingestion',
    description: 'Simple CSV upload, no IT integration required',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Risk Analysis',
    description: 'Ensemble ML models analyze supplier patterns',
  },
  {
    icon: '⚠️',
    title: 'Predictive Alerts',
    description: '30-90 day advance warning of supplier failures',
  },
  {
    icon: '📈',
    title: 'Actionable Dashboard',
    description: 'Real-time risk scores across your entire portfolio',
  },
]

export const Solution = () => {
  const sectionRef = useSectionTracking('Solution');
  
  return (
    <Section 
      ref={sectionRef}
      id="solution" 
      background="gradient-light" 
      padding="xl"
      className="!bg-gradient-to-br !from-primary-50 !to-primary-100"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Column - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4 sm:mb-6 leading-tight">
            Meet Supplier IQ: Predictive Intelligence for Your Supply Chain
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-neutral-700 mb-8 sm:mb-12 leading-relaxed">
            Know which suppliers will fail 30-90 days before it happens—without enterprise complexity or cost.
          </p>

          {/* Feature Grid - 2x2 Layout */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card 
                  hover 
                  padding="md" 
                  className="h-full bg-white/80 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:shadow-lg hover:scale-105"
                >
                  <div className="text-4xl mb-3" role="img" aria-label={feature.title}>{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - Product Preview/Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
          role="img"
          aria-label="Supplier IQ dashboard preview showing risk metrics and supplier alerts"
        >
          {/* Animated Product Preview Container */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-6">
            {/* Dashboard Mockup */}
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">SQ</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">Supplier IQ</h4>
                    <p className="text-xs text-neutral-500">Risk Dashboard</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                </div>
              </div>

              {/* Risk Metrics */}
              <div className="grid grid-cols-3 gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="bg-green-50 rounded-lg p-3"
                >
                  <div className="text-2xl font-bold text-green-600">342</div>
                  <div className="text-xs text-neutral-600">Low Risk</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="bg-yellow-50 rounded-lg p-3"
                >
                  <div className="text-2xl font-bold text-yellow-600">28</div>
                  <div className="text-xs text-neutral-600">Watch</div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="bg-red-50 rounded-lg p-3"
                >
                  <div className="text-2xl font-bold text-red-600">7</div>
                  <div className="text-xs text-neutral-600">Critical</div>
                </motion.div>
              </div>

              {/* Alert List */}
              <div className="space-y-2">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg border border-red-200"
                >
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-neutral-900">Acme Manufacturing</div>
                    <div className="text-xs text-neutral-600">High risk detected - 45 days</div>
                  </div>
                  <div className="text-xs font-semibold text-red-600">92%</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200"
                >
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-neutral-900">Global Parts Co.</div>
                    <div className="text-xs text-neutral-600">Moderate risk - 67 days</div>
                  </div>
                  <div className="text-xs font-semibold text-yellow-600">68%</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                  className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-neutral-900">Reliable Supplies Inc.</div>
                    <div className="text-xs text-neutral-600">Low risk - stable</div>
                  </div>
                  <div className="text-xs font-semibold text-green-600">12%</div>
                </motion.div>
              </div>

              {/* Chart Placeholder */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.0 }}
                className="bg-neutral-50 rounded-lg p-4 h-32 flex items-end justify-between space-x-2"
              >
                {[65, 45, 78, 52, 88, 42, 70, 55, 82, 48, 75, 38].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.1 + i * 0.05, duration: 0.5 }}
                    className="flex-1 bg-primary-500 rounded-t"
                    style={{ minHeight: '4px' }}
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="absolute -top-6 -right-6 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary-300 rounded-full blur-3xl opacity-40"
          />
        </motion.div>
      </div>
    </Section>
  )
}
