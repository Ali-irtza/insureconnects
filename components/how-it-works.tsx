'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Choose Your Insurance Type',
    description: 'Select Home or Auto insurance to get started.',
    position: 'left',
  },
  {
    number: '02',
    title: 'Fill In Your Information',
    description: 'Answer a few quick questions about your property or vehicle.',
    position: 'right',
  },
  {
    number: '03',
    title: 'Submit Your Info',
    description: 'Your details are securely submitted in just a few clicks.',
    position: 'left',
  },
  {
    number: '04',
    title: "We'll Contact You Within 24 Hours",
    description: 'A licensed agent will reach out to help you find the right coverage.',
    position: 'right',
  },
]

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
    <section className="w-full bg-[#14213D] py-24 md:py-32 px-4 sm:px-6 lg:px-8">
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
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            How We Work
          </h2>
          <p className="text-lg text-[#4FA8D8] max-w-3xl mx-auto">
            A collaborative four-step journey from initial vision to final reveal, ensuring every detail reflects your unique story.
          </p>
        </motion.div>

        {/* Zigzag Timeline */}
        <div className="relative">
          {/* Vertical Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#B8862B] via-[#B8862B] to-transparent transform -translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12 md:space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={itemVariants}
                className={`flex ${step.position === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-start md:items-center`}
              >
                {/* Content */}
                <div className={`flex-1 ${step.position === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-[#4FA8D8] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Gold Badge */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-[#B8862B] text-white font-bold text-2xl shadow-lg"
                >
                  {step.number}
                </motion.div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
