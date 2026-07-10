'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, Car, Check } from 'lucide-react'

const insuranceTypes = [
  {
    id: 'home',
    title: 'Home Insurance',
    icon: Home,
    accentColor: '#B8862B',
    buttonBg: '#B8862B',
    coverage: [
      'Dwelling protection up to your home\'s full value',
      'Personal property coverage for your belongings',
      'Liability protection for accidents on your property',
    ],
    cta: 'Get Home Quote',
    link: '/quote/home',
  },
  {
    id: 'auto',
    title: 'Auto Insurance',
    icon: Car,
    accentColor: '#4FA8D8',
    buttonBg: '#4FA8D8',
    coverage: [
      'Collision and comprehensive coverage included',
      'Liability protection for accidents you cause',
      '24/7 roadside assistance and claims support',
    ],
    cta: 'Get Auto Quote',
    link: '/quote/auto',
  },
]

export default function InsuranceCards() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30, x: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    }),
  }

  return (
    <section className="bg-white py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#14213D] mb-4 md:mb-6">
            Our Coverage Plans
          </h2>
          <p className="text-lg md:text-xl text-[#5B6472] max-w-2xl mx-auto">
            Comprehensive protection designed for your lifestyle, at prices that make sense.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-8 md:gap-6"
        >
          {insuranceTypes.map((plan, index) => {
            const Icon = plan.icon
            return (
              <motion.div
                key={plan.id}
                custom={index}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: '0 24px 48px rgba(0, 0, 0, 0.12)' }}
                className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                {/* Top Accent Border */}
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: plan.accentColor }}
                />

                {/* Content */}
                <div className="p-8 md:p-10">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-opacity-10" style={{ backgroundColor: plan.accentColor }}>
                    <Icon className="w-7 h-7" style={{ color: plan.accentColor }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-[#14213D] mb-4">
                    {plan.title}
                  </h3>

                  {/* Coverage Bullets */}
                  <div className="mb-8 space-y-3">
                    {plan.coverage.map((item, idx) => (
                      <div key={idx} className="flex gap-3 items-start">
                        <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: plan.accentColor }} />
                        <p className="text-[#5B6472] leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Link href={plan.link}>
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                      className="w-full py-3 md:py-4 px-6 font-bold uppercase tracking-wider text-sm md:text-base rounded-lg text-white transition-all duration-300"
                      style={{ backgroundColor: plan.buttonBg }}
                    >
                      {plan.cta}
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
