'use client'

import { motion } from 'framer-motion'
import { useCountUp } from '@/hooks/use-count-up'

const stats = [
  {
    value: 50000,
    label: 'Happy Customers',
    suffix: '+',
  },
  {
    value: 25,
    label: 'Years of Experience',
    suffix: '',
  },
  {
    value: 98,
    label: 'Satisfaction Rating',
    suffix: '%',
  },
  {
    value: 24,
    label: 'Hour Claims Support',
    suffix: '/7',
  },
]

function StatCard({ stat, delay }: { stat: typeof stats[0]; delay: number }) {
  const count = useCountUp({
    end: stat.value,
    duration: 2500,
    delay: delay,
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="text-center"
    >
      {/* Stat Number - Using IBM Plex Mono */}
      <div className="mb-3 font-[var(--font-ibm-plex-mono)] text-5xl md:text-6xl lg:text-7xl font-bold text-white">
        {count}
        <span className="text-[#B8862B]">{stat.suffix}</span>
      </div>

      {/* Label */}
      <p className="text-white/80 text-base md:text-lg">
        {stat.label}
      </p>
    </motion.div>
  )
}

export default function TrustSection() {
  return (
    <section className="bg-[#14213D] py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
            Why Choose InsureConnects?
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Trusted by thousands. Backed by decades of insurance expertise and unmatched customer care.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} delay={index} />
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="my-16 md:my-24 h-1 bg-gradient-to-r from-transparent via-[#B8862B] to-transparent origin-center"
        />

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-white/60 text-sm uppercase tracking-widest mb-6">
            Industry Recognition
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {['BBB Accredited', 'Top Rated', 'ISO Certified'].map((badge, idx) => (
              <div
                key={idx}
                className="px-6 py-3 rounded-lg bg-white/10 border border-white/20 text-white font-semibold text-sm md:text-base"
              >
                ✓ {badge}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
