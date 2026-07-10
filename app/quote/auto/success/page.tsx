'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { CheckCircle } from 'lucide-react'

export default function AutoQuoteSuccessPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-6" />
          </motion.div>

          <h1 className="text-4xl font-bold text-[#14213D] mb-4">
            Quote Submitted!
          </h1>

          <p className="text-lg text-[#5B6472] mb-4">
            Thank you for submitting your auto insurance quote. Our team of verified agents will review your information and contact you within 24 hours with personalized quotes.
          </p>

          <p className="text-sm text-[#5B6472] mb-8">
            We&apos;re committed to helping you find the best coverage for your vehicle at competitive rates.
          </p>

          <div className="space-y-4">
            <Link href="/">
              <motion.button
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#6B7280] text-white font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-opacity-90 transition-all"
              >
                Back to Home
              </motion.button>
            </Link>

            <Link href="/#contact-section">
              <motion.button
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gray-200 text-[#14213D] font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-gray-300 transition-all"
              >
                Get in Touch
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}
