'use client'

import { motion } from 'framer-motion'
import { useCountUp } from '@/hooks/use-count-up'

const stats = [
  { end: 500, label: 'Happy Customers', suffix: '+' },
  { end: 15, label: 'Years of Experience', suffix: '+' },
  { end: 24, label: 'Hour Response Time', suffix: ' HR' },
  { end: 100, label: 'Claims Success Rate', suffix: '%' },
]

export default function StatsStrip() {
  return (
    <section className="w-full bg-white py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Top Divider */}
      <div className="max-w-7xl mx-auto border-t border-gray-200 mb-12 md:mb-16" />

      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="mb-3">
                <StatNumber end={stat.end} suffix={stat.suffix} />
              </div>
              <p className="text-sm md:text-base text-[#5B6472] font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Divider */}
      <div className="max-w-7xl mx-auto border-b border-gray-200 mt-12 md:mt-16" />
    </section>
  )
}

function StatNumber({ end, suffix }: { end: number; suffix: string }) {
  const count = useCountUp({
    end,
    duration: 2,
    start: 0,
  })

  return (
    <div className="flex items-baseline justify-center gap-1">
      <span className="text-4xl md:text-5xl font-bold text-[#14213D]">
        {Math.floor(count)}
      </span>
      <span className="text-2xl md:text-3xl font-semibold text-[#B8862B]">
        {suffix}
      </span>
    </div>
  )
}
