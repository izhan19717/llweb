import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'
import { Card } from '../components/ui/Card'

interface TeamExpertise {
  icon: string
  title: string
  description: string
}

const teamExpertise: TeamExpertise[] = [
  {
    icon: '🔗',
    title: 'Supply Chain Experts',
    description: 'Decades of combined experience managing complex supply chains at global manufacturing companies, understanding the real-world challenges firsthand.',
  },
  {
    icon: '🔬',
    title: 'Research Scientists',
    description: 'PhD-level researchers specializing in predictive analytics and operations research, bringing academic rigor to practical solutions.',
  },
  {
    icon: '🤖',
    title: 'Machine Learning Engineers',
    description: 'World-class ML engineers who have built production AI systems at scale, ensuring our predictions are both accurate and actionable.',
  },
  {
    icon: '💻',
    title: 'Full-Stack Engineers',
    description: 'Experienced software engineers who have built enterprise platforms, delivering a seamless and reliable user experience.',
  },
]

export const Team = () => {
  return (
    <Section id="team" background="white" padding="xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
          Built by a Team Who's Lived the Problem
        </h2>
        <p className="text-xl sm:text-2xl text-neutral-600 max-w-3xl mx-auto">
          Deep supply chain expertise meets cutting-edge AI technology
        </p>
      </motion.div>

      {/* Team Description */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-4xl mx-auto mb-16"
      >
        <Card padding="lg" className="bg-gradient-to-br from-primary-50 to-white border-2 border-primary-100">
          <p className="text-lg sm:text-xl text-neutral-700 leading-relaxed text-center">
            Supplier IQ is built by a multidisciplinary team of supply chain experts, research scientists, 
            machine learning engineers, and full-stack engineers who have experienced these challenges at scale. 
            We've lived through supplier disruptions at global manufacturing companies and understand the 
            $184M problem mid-market manufacturers face daily. Our team combines decades of real-world 
            supply chain experience with cutting-edge AI expertise to deliver a solution that actually works.
          </p>
        </Card>
      </motion.div>

      {/* Team Expertise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {teamExpertise.map((expertise, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * index }}
          >
            <Card hover padding="lg" className="bg-white h-full">
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div 
                  className="text-5xl flex-shrink-0" 
                  role="img" 
                  aria-label={expertise.title}
                >
                  {expertise.icon}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3">
                    {expertise.title}
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                    {expertise.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-16 text-center"
      >
        <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
          We're passionate about solving supply chain disruptions because we've been there. 
          Let us help you transform your supplier risk management.
        </p>
      </motion.div>
    </Section>
  )
}
