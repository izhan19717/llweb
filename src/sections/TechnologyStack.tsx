import { motion } from 'framer-motion'
import { Section } from '../components/ui/Section'

interface AICapability {
  icon: string
  title: string
  description: string
}

const aiCapabilities: AICapability[] = [
  {
    icon: '🎯',
    title: 'Predictive Intelligence',
    description: 'Advanced machine learning models analyze historical patterns and real-time data to predict supplier failures 30-90 days in advance with industry-leading accuracy.',
  },
  {
    icon: '🔍',
    title: 'Explainable AI',
    description: 'Every prediction comes with clear explanations of the factors driving the risk assessment, so you understand not just what will happen, but why.',
  },
  {
    icon: '⚡',
    title: 'Real-Time Processing',
    description: 'Our AI continuously monitors your supplier network, processing thousands of data points to deliver instant alerts when risk patterns emerge.',
  },
  {
    icon: '📊',
    title: 'Pattern Recognition',
    description: 'Sophisticated algorithms identify subtle trends and anomalies in supplier behavior that human analysis might miss, catching problems before they escalate.',
  },
  {
    icon: '🧠',
    title: 'Continuous Learning',
    description: 'The system gets smarter over time, learning from your specific supply chain patterns and adapting predictions to your unique business context.',
  },
  {
    icon: '🛡️',
    title: 'Risk Quantification',
    description: 'AI-powered models calculate precise financial exposure and value-at-risk metrics, helping you prioritize resources where they matter most.',
  },
]

export const TechnologyStack = () => {
  return (
    <Section
      id="technology"
      background="dark"
      padding="xl"
      className="!bg-gradient-to-br !from-neutral-900 !to-neutral-800"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Powered by Advanced AI
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
            Cutting-edge artificial intelligence that transforms your supply chain data into actionable predictions
          </p>
        </motion.div>

        {/* AI Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aiCapabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              {/* Capability Card */}
              <div className="relative bg-neutral-800/50 backdrop-blur-sm rounded-xl p-8 border border-neutral-700 transition-all duration-300 hover:border-primary-500 hover:bg-neutral-800 hover:shadow-xl hover:shadow-primary-500/20 hover:-translate-y-2 h-full">
                {/* Icon */}
                <div 
                  className="text-6xl mb-6 transition-transform duration-300 group-hover:scale-110" 
                  role="img" 
                  aria-label={capability.title}
                >
                  {capability.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4">
                  {capability.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-400 leading-relaxed">
                  {capability.description}
                </p>

                {/* Hover Indicator */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-8 border border-neutral-700">
            <h3 className="text-2xl font-bold text-white mb-4">
              Enterprise-Grade Infrastructure
            </h3>
            <p className="text-neutral-400 text-lg max-w-3xl mx-auto">
              Built on secure, scalable cloud infrastructure with enterprise-grade security and compliance. 
              Our platform continuously evolves with the latest advances in AI technology to keep you ahead of supply chain disruptions.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
