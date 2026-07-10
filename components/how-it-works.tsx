'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, FileText, Shield, Zap } from 'lucide-react'

const steps = [
  {
    icon: FileText,
    title: 'Share Your Info',
    description: 'Answer a few quick questions about your home or vehicle. Takes less than 5 minutes.',
    number: '01',
  },
  {
    icon: Zap,
    title: 'Get Instant Quote',
    description: 'Receive personalized coverage options tailored to your specific needs.',
    number: '02',
  },
  {
    icon: Shield,
    title: 'Choose Coverage',
    description: 'Select the protection level that fits your budget and lifestyle.',
    number: '03',
  },
  {
    icon: CheckCircle2,
    title: 'Activate Policy',
    description: 'Confirm your choice and start your coverage immediately. That\'s it!',
    number: '04',
  },
]

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="bg-[#FAF9F6] py-20 md:py-32 px-4 sm:px-6 lg:px-8">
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
            How It Works
          </h2>
          <p className="text-lg md:text-xl text-[#5B6472] max-w-2xl mx-auto">
            Getting insured has never been easier. Four simple steps to protect what matters most.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-4 gap-6 md:gap-4"
        >
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Connector line (hidden on mobile, visible on desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] right-0 h-1 bg-gradient-to-r from-[#B8862B] to-transparent" />
                )}

                <div className="bg-white rounded-lg p-6 md:p-8 h-full shadow-sm hover:shadow-lg transition-shadow duration-300">
                  {/* Number Badge */}
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#B8862B] text-white font-bold text-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <Icon className="w-10 h-10 text-[#4FA8D8] mb-4" />

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#14213D] mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#5B6472] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
