'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works-section' },
    { label: 'Our Coverage', href: '#insurance-cards' },
    { label: 'Contact Us', href: '#contact-section' },
    { label: 'FAQ', href: '#faq-section' },
  ]

  return (
    <motion.header
      animate={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
        backdropFilter: isScrolled ? 'blur(10px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#14213D] rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-[#B8862B] font-bold text-base">IC</span>
          </div>
          <span className="text-[#14213D] font-bold text-lg hidden sm:inline">InsureConnects</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#14213D] hover:text-[#B8862B] text-sm font-medium transition-colors group relative"
            >
              {link.label}
              <motion.span
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B8862B] origin-left"
              />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <motion.button
          whileHover={{ backgroundColor: '#B8862B', color: 'white' }}
          className="hidden md:block px-6 py-2.5 bg-[#B8862B] text-white font-semibold uppercase text-sm tracking-wider rounded-lg transition-colors"
        >
          Get a Free Quote
        </motion.button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-[#14213D] p-2"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isMobileMenuOpen ? 'auto' : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-white backdrop-blur-lg border-t border-gray-200"
      >
        <nav className="flex flex-col gap-4 px-4 sm:px-6 py-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[#14213D] hover:text-[#B8862B] text-sm font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <motion.button
            whileHover={{ backgroundColor: '#14213D', color: 'white' }}
            className="mt-4 px-6 py-2.5 bg-[#B8862B] text-white font-semibold uppercase text-sm tracking-wider rounded-lg transition-colors w-full"
          >
            Get a Free Quote
          </motion.button>
        </nav>
      </motion.div>
    </motion.header>
  )
}
