import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'
import { staggerContainer, fadeIn, slideUp } from '../utils/animations'
import { useSectionTracking } from '../hooks/useSectionTracking'

interface Statistic {
  value: string
  label: string
  source?: string
}

interface PainPoint {
  icon: string
  title: string
  description: string
}

const statistics: Statistic[] = [
  {
    value: '90%',
    label: 'of companies experienced supply chain disruptions in 2024',
  },
  {
    value: '$184M',
    label: 'average annual loss from supplier disruptions',
  },
  {
    value: '74%',
    label: 'still rely on manual supplier assessment',
  },
]

const painPoints: PainPoint[] = [
  {
    icon: '🔥',
    title: 'Reactive Firefighting',
    description: 'Constantly surprised by supplier failures, scrambling for alternatives',
  },
  {
    icon: '👁️',
    title: 'Limited Visibility',
    description: 'Managing 100-500 suppliers in spreadsheets without predictive insights',
  },
  {
    icon: '⚙️',
    title: 'Enterprise Solutions Too Complex',
    description: '$100K+ platforms take 6-12 months to implement',
  },
  {
    icon: '📋',
    title: 'Regulatory Pressure',
    description: 'CSDDD, CSRD compliance requirements without proper tools',
  },
]

export const Problem = () => {
  const sectionRef = useSectionTracking('Problem');
  
  return (
    <Section ref={sectionRef} id="problem" background="white" padding="xl">
      <div className="text-center mb-12 sm:mb-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight"
        >
          The $184M Problem Mid-Market Manufacturers Face
        </motion.h2>
      </div>

      {/* Statistics Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20 px-4"
      >
        {statistics.map((stat, index) => (
          <motion.div
            key={index}
            variants={slideUp}
            className="text-center py-4"
          >
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-500 mb-3 sm:mb-4">
              {stat.value}
            </div>
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-xs mx-auto px-2">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Pain Points Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {painPoints.map((point, index) => (
          <motion.div key={index} variants={fadeIn}>
            <Card hover padding="lg" className="h-full">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4" role="img" aria-label={point.title}>{point.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 mb-2 sm:mb-3">
                {point.title}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {point.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
