import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { staggerContainer, fadeIn, slideUp } from '../utils/animations'

interface MarketData {
  label: string
  value: string
  description: string
  color: string
}

interface CompetitorValidation {
  name: string
  achievement: string
}

const marketSizes: MarketData[] = [
  {
    label: 'TAM',
    value: '$15.33B',
    description: 'Total Addressable Market by 2031',
    color: 'from-primary-400 to-primary-500',
  },
  {
    label: 'SAM',
    value: '$400M-$500M',
    description: 'Mid-market manufacturers',
    color: 'from-primary-500 to-primary-600',
  },
  {
    label: 'SOM',
    value: '$50M-$150M',
    description: '5-year target market',
    color: 'from-primary-600 to-primary-700',
  },
]

const competitors: CompetitorValidation[] = [
  { name: 'Interos', achievement: '$1B valuation, $204M raised' },
  { name: 'Everstream', achievement: '$74M raised' },
  { name: 'Prewave', achievement: '$87M raised' },
  { name: 'Coupa', achievement: 'Acquired for $8.2B' },
]

export const MarketOpportunity = () => {
  return (
    <Section id="market" background="white" padding="xl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 mb-6"
          >
            A $15B Market Opportunity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl sm:text-2xl text-neutral-600 max-w-3xl mx-auto"
          >
            Supply chain intelligence is rapidly growing at 15.8% CAGR, driven by increasing disruptions and regulatory requirements
          </motion.p>
        </div>

        {/* Market Size Visualization - Concentric Circles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
          role="img"
          aria-label="Market size visualization showing TAM of $15.33B, SAM of $400M-$500M, and SOM of $50M-$150M"
        >
          <div className="relative max-w-4xl mx-auto">
            {/* Concentric circles visualization */}
            <div className="relative aspect-square max-w-2xl mx-auto">
              {/* TAM - Largest circle */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-5xl sm:text-6xl font-bold text-primary-700 mb-2">
                    $15.33B
                  </div>
                  <div className="text-lg sm:text-xl font-semibold text-primary-800">TAM</div>
                  <div className="text-sm text-primary-700 mt-1">by 2031 (15.8% CAGR)</div>
                </div>
              </motion.div>

              {/* SAM - Medium circle */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute inset-[15%] rounded-full bg-gradient-to-br from-primary-300 to-primary-400 flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                    $400M-$500M
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-white">SAM</div>
                  <div className="text-xs sm:text-sm text-primary-50 mt-1">Mid-market focus</div>
                </div>
              </motion.div>

              {/* SOM - Smallest circle */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute inset-[35%] rounded-full bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center shadow-2xl"
              >
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    $50M-$150M
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-white">SOM</div>
                  <div className="text-xs text-primary-100 mt-1">5-year target</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Market Size Cards - Alternative view for mobile */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 lg:hidden"
        >
          {marketSizes.map((market, index) => (
            <motion.div key={index} variants={slideUp}>
              <Card hover padding="lg" className="h-full text-center">
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${market.color} text-white font-bold text-sm mb-4`}>
                  {market.label}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-3">
                  {market.value}
                </div>
                <p className="text-neutral-600">
                  {market.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Growth Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <Card padding="lg" className="bg-gradient-to-br from-neutral-50 to-primary-50">
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-8 text-center">
              Market Growth Trajectory
            </h3>
            
            {/* Growth Chart */}
            <div className="relative h-64 sm:h-80 flex items-end justify-between space-x-2 sm:space-x-4 px-4">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-neutral-500 pr-2">
                <span>$20B</span>
                <span>$15B</span>
                <span>$10B</span>
                <span>$5B</span>
                <span>$0</span>
              </div>

              {/* Bars */}
              <div className="flex-1 flex items-end justify-between space-x-2 sm:space-x-4 ml-12">
                {[
                  { year: '2024', value: 45, amount: '$6.8B' },
                  { year: '2025', value: 52, amount: '$7.9B' },
                  { year: '2026', value: 60, amount: '$9.1B' },
                  { year: '2027', value: 69, amount: '$10.5B' },
                  { year: '2028', value: 79, amount: '$12.2B' },
                  { year: '2029', value: 87, amount: '$13.3B' },
                  { year: '2030', value: 93, amount: '$14.2B' },
                  { year: '2031', value: 100, amount: '$15.3B' },
                ].map((data, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${data.value}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: 'easeOut' }}
                      className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg relative group cursor-pointer hover:from-primary-700 hover:to-primary-500 transition-all"
                      style={{ minHeight: '20px' }}
                    >
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                        {data.amount}
                      </div>
                    </motion.div>
                    <div className="text-xs sm:text-sm text-neutral-600 mt-2 font-medium">
                      {data.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Growth rate indicator */}
            <div className="text-center mt-8">
              <div className="inline-flex items-center space-x-2 bg-primary-100 px-6 py-3 rounded-full">
                <span className="text-2xl" role="img" aria-label="Growth chart">📈</span>
                <span className="text-lg font-bold text-primary-700">15.8% CAGR</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Market Validation - Competitors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-4">
              Validated by Market Leaders
            </h3>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Proven demand with billions in funding and acquisitions
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {competitors.map((competitor, index) => (
              <motion.div key={index} variants={fadeIn}>
                <Card 
                  hover 
                  padding="lg" 
                  className="h-full text-center group transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center group-hover:from-primary-200 group-hover:to-primary-300 transition-all">
                    <span className="text-2xl font-bold text-primary-700">
                      {competitor.name.charAt(0)}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-neutral-900 mb-2">
                    {competitor.name}
                  </h4>
                  <p className="text-sm text-neutral-600">
                    {competitor.achievement}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Key insight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Card padding="lg" className="inline-block bg-gradient-to-r from-primary-50 to-primary-100 border-2 border-primary-200">
              <p className="text-lg sm:text-xl text-neutral-800">
                <span className="font-bold text-primary-700">$365M+</span> in venture funding validates the massive opportunity in supply chain intelligence
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  )
}
