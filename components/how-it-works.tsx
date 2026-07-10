'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Choose Your Insurance Type',
    description: 'Select Home or Auto insurance to get started.',
  },
  {
    number: '02',
    title: 'Fill In Your Information',
    description: 'Answer a few quick questions about your property or vehicle.',
  },
  {
    number: '03',
    title: 'Submit Your Info',
    description: 'Your details are securely submitted in just a few clicks.',
  },
  {
    number: '04',
    title: "We'll Contact You Within 24 Hours",
    description: 'A licensed agent will reach out to help you find the right coverage.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function HowItWorks() {
  return (
    <section id="how-it-works-section" className="w-full bg-white py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 md:mb-32"
        >
          <p className="text-[#B8862B] font-semibold uppercase tracking-wider text-sm mb-4">
            Our Process
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#14213D] mb-6">
            How We Work
          </h2>
          <p className="text-lg text-black max-w-3xl mx-auto">
            A collaborative four-step journey from initial vision to final reveal, ensuring every detail reflects your unique story.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: '0 12px 24px rgba(0, 0, 0, 0.1)' }}
              className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Step Number */}
              <div className="mb-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#B8862B] text-white font-bold text-lg">
                  {step.number}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-[#14213D] mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#5B6472] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
