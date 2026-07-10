'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const footerLinks = {
  Product: [
    { label: 'Home Insurance', href: '/quote/home' },
    { label: 'Auto Insurance', href: '/quote/auto' },
    { label: 'Get Quote', href: '/#' },
  ],
  Legal: [
    { label: 'About Us', href: '/about' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-and-conditions' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#14213D] text-white">
      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Footer Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-20">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 md:col-span-1"
            >
              <div className="text-2xl font-bold text-[#B8862B] mb-4">
                IC
              </div>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                Protect what matters most.
              </p>
              <p className="text-white/70 text-xs leading-relaxed">
                InsureConnects connects you with verified insurance agents who provide personalized quotes and expert guidance. Get insured with confidence and peace of mind.
              </p>
            </motion.div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (idx + 1) * 0.05 }}
              >
                <h3 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/70 hover:text-[#B8862B] transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8 md:mb-12"
          />

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* Copyright */}
            <p className="text-white/60 text-sm">
              &copy; 2024 InsureConnects. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
