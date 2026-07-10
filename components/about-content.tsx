'use client'

import { motion } from 'framer-motion'
import { Shield, Users, Target, Award } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Trusted Network',
    description: 'Vetted and verified insurance agents committed to your success.',
  },
  {
    icon: Users,
    title: 'Personal Service',
    description: 'Dedicated agents who understand your unique insurance needs.',
  },
  {
    icon: Target,
    title: 'Best Rates',
    description: 'Compare quotes from multiple agents to find your perfect match.',
  },
  {
    icon: Award,
    title: 'Expert Guidance',
    description: 'Professional advice from agents with decades of combined experience.',
  },
]

export default function AboutContent() {
  return (
    <>
      {/* What We Do Section */}
      <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#14213D] mb-8">
              What We Do
            </h2>
            <div className="space-y-6 text-lg text-[#5B6472] leading-relaxed">
              <p>
                InsureConnects connects consumers with verified insurance agents who provide personalized quotes and expert guidance. Our platform simplifies the insurance shopping process by matching you with professionals who understand your unique coverage needs.
              </p>
              <p>
                Whether you&apos;re looking for home insurance or auto coverage, we handle the heavy lifting. You answer a few simple questions, and our network of qualified agents competes for your business, giving you multiple options and competitive rates.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why InsureConnects Section */}
      <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-[#14213D] mb-12 text-center"
          >
            Why InsureConnects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#B8862B] flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#14213D] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[#5B6472]">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#14213D]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Our Commitment
            </h2>
            <p className="text-lg text-white/80 leading-relaxed mb-6">
              We&apos;re committed to connecting you with insurance professionals who genuinely care about protecting what matters most to you. Every agent in our network is vetted for expertise, reliability, and customer service excellence.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Your trust is everything. That&apos;s why we work tirelessly to ensure every interaction through InsureConnects exceeds your expectations.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  )
}
