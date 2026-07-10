'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="bg-[#14213D] py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated Divider Top */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 md:mb-12 h-1 max-w-32 mx-auto bg-gradient-to-r from-[#B8862B] via-[#4FA8D8] to-[#B8862B]"
        />

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8"
        >
          Ready to Protect What Matters?
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/80 mb-12 md:mb-16 max-w-2xl mx-auto leading-relaxed"
        >
          Join thousands of satisfied customers who trust InsureConnects for their protection. Get your personalized quote in minutes.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center"
        >
          <Link href="/quote/home">
            <motion.button
              whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(184, 134, 43, 0.3)' }}
              whileTap={{ y: 0 }}
              className="px-8 md:px-12 py-4 md:py-5 bg-[#B8862B] text-[#14213D] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 group transition-all duration-300 w-full sm:w-auto"
            >
              Get Home Quote
              <motion.span
                group-hover={{ x: 2 }}
                className="inline-block"
              >
                <ArrowRight size={20} />
              </motion.span>
            </motion.button>
          </Link>

          <Link href="/quote/auto">
            <motion.button
              whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(79, 168, 216, 0.3)' }}
              whileTap={{ y: 0 }}
              className="px-8 md:px-12 py-4 md:py-5 bg-[#4FA8D8] text-white font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 group transition-all duration-300 w-full sm:w-auto"
            >
              Get Auto Quote
              <motion.span
                group-hover={{ x: 2 }}
                className="inline-block"
              >
                <ArrowRight size={20} />
              </motion.span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Trust Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 md:mt-16 text-white/60 text-sm md:text-base"
        >
          ✓ No spam • ✓ No hidden fees • ✓ Instant quotes • ✓ Cancel anytime
        </motion.p>

        {/* Animated Divider Bottom */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-12 md:mt-16 h-1 max-w-32 mx-auto bg-gradient-to-r from-[#B8862B] via-[#4FA8D8] to-[#B8862B]"
        />
      </div>
    </section>
  )
}
