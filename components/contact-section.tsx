'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#14213D] mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-[#5B6472]">
            Have questions? We&apos;re here to help.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#B8862B]/10 flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-[#B8862B]" />
            </div>
            <h3 className="text-xl font-bold text-[#14213D] mb-2">Phone</h3>
            <p className="text-[#5B6472] mb-3">Call us anytime</p>
            <a
              href="tel:+18885550123"
              className="text-lg font-semibold text-[#B8862B] hover:text-[#14213D] transition-colors"
            >
              1-888-555-0123
            </a>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#4FA8D8]/10 flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-[#4FA8D8]" />
            </div>
            <h3 className="text-xl font-bold text-[#14213D] mb-2">Email</h3>
            <p className="text-[#5B6472] mb-3">We respond quickly</p>
            <a
              href="mailto:support@insureconnects.com"
              className="text-lg font-semibold text-[#4FA8D8] hover:text-[#14213D] transition-colors"
            >
              support@insureconnects.com
            </a>
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-[#14213D]/10 flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-[#14213D]" />
            </div>
            <h3 className="text-xl font-bold text-[#14213D] mb-2">Address</h3>
            <p className="text-[#5B6472] mb-3">Visit us</p>
            <p className="text-lg font-semibold text-[#14213D]">
              123 Insurance Lane<br />
              San Francisco, CA 94102
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
