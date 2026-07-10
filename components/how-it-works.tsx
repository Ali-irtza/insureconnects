'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Design',
    description: 'Our team develops detailed concept boards, floor plans, 3D renderings, and material palettes that bring your vision to life before any work begins.',
    position: 'left',
  },
  {
    number: '02',
    title: 'Consult',
    description: 'We begin with an in-depth conversation to understand your vision, lifestyle, and goals. This discovery phase shapes every decision that follows.',
    position: 'right',
  },
  {
    number: '03',
    title: 'Execute',
    description: 'We manage the entire implementation process, coordinating with artisans, contractors, and suppliers to deliver a flawless final result.',
    position: 'left',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Through iterative reviews and collaborative feedback sessions, we fine-tune every element until the design perfectly captures your aesthetic.',
    position: 'right',
  },
]

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section className="bg-[#14213D] py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-20 md:mb-32 text-center"
        >
          <span className="text-[#B8862B] font-semibold text-sm md:text-base uppercase tracking-widest block mb-4">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How We Work
          </h2>
          <p className="text-lg md:text-xl text-[#4FA8D8] max-w-2xl mx-auto leading-relaxed">
            A collaborative four-step journey from initial vision to final reveal, ensuring every detail reflects your unique story.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative"
        >
          {/* Vertical Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B8862B] via-[#B8862B] to-transparent transform -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12 md:space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex ${step.position === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-start md:items-center`}
              >
                {/* Content */}
                <div className={`flex-1 ${step.position === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-[#4FA8D8] leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </div>

                {/* Badge */}
                <div className="flex-shrink-0 flex justify-center md:flex-col md:items-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center justify-center w-20 h-20 rounded-full bg-[#B8862B] text-white font-bold text-2xl shadow-lg"
                  >
                    {step.number}
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
