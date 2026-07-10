'use client'

import { motion } from 'framer-motion'
import { MousePointerClick, ClipboardEdit, Send, PhoneCall } from 'lucide-react'

const steps = [
  {
    number: 1,
    title: 'Choose Your Insurance Type',
    description: 'Select Home or Auto insurance to get started.',
    icon: MousePointerClick,
  },
  {
    number: 2,
    title: 'Fill In Your Information',
    description: 'Answer a few quick questions about your property or vehicle.',
    icon: ClipboardEdit,
  },
  {
    number: 3,
    title: 'Submit Your Info',
    description: 'Your details are securely submitted in just a few clicks.',
    icon: Send,
  },
  {
    number: 4,
    title: "We'll Contact You Within 24 Hours",
    description: 'A licensed agent will reach out to help you find the right coverage.',
    icon: PhoneCall,
  },
]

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
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#FAF9F6] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-[#B8862B] font-semibold uppercase tracking-wider text-sm mb-4">
            The Process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#14213D] mb-6">
            How It Works
          </h2>
          <p className="text-lg text-[#5B6472] max-w-2xl mx-auto">
            A simple, transparent process designed to get you the right coverage quickly and easily.
          </p>
        </motion.div>

        {/* Steps Grid - 4 columns on desktop, stacked on mobile */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="flex flex-col items-center md:items-start text-center md:text-left"
              >
                {/* Numbered Circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full bg-[#14213D] flex items-center justify-center mb-6 flex-shrink-0 hover:shadow-lg transition-shadow"
                >
                  <span className="text-white font-bold text-xl">
                    {step.number}
                  </span>
                </motion.div>

                {/* Icon */}
                <div className="mb-4">
                  <Icon size={32} className="text-[#B8862B] mx-auto md:mx-0" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#14213D] mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[#5B6472] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
