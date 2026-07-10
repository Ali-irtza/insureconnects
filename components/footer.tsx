'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  Product: [
    { label: 'Home Insurance', href: '/quote/home' },
    { label: 'Auto Insurance', href: '/quote/auto' },
    { label: 'Get Quote', href: '/#' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Careers', href: '#careers' },
    { label: 'Press', href: '#press' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Service', href: '#terms' },
    { label: 'Cookie Policy', href: '#cookies' },
    { label: 'Compliance', href: '#compliance' },
  ],
  Support: [
    { label: 'Help Center', href: '#help' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Claims', href: '#claims' },
  ],
}

const socialLinks = [
  { label: 'Facebook', href: '#facebook' },
  { label: 'Twitter', href: '#twitter' },
  { label: 'LinkedIn', href: '#linkedin' },
]

export default function Footer() {
  return (
    <footer className="bg-[#14213D] text-white">
      {/* Main Footer Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Footer Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-16 md:mb-20">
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
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                Protect what matters. Get insured with confidence.
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                  <Phone size={16} />
                  <a href="tel:+18885550123">1-888-555-0123</a>
                </div>
                <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                  <Mail size={16} />
                  <a href="mailto:support@insureconnects.com">support@insureconnects.com</a>
                </div>
                <div className="flex items-start gap-2 text-white/70">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span>123 Insurance Lane<br />San Francisco, CA 94102</span>
                </div>
              </div>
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
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white/60 text-sm text-center md:text-left"
            >
              &copy; 2024 InsureConnects. All rights reserved.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex gap-6"
            >
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-white/70 hover:text-[#B8862B] transition-colors text-sm font-semibold"
                  aria-label={social.label}
                >
                  {social.label}
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}
