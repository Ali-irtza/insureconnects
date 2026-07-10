'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Car, ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function Header() {
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isQuoteDropdownOpen, setIsQuoteDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsQuoteDropdownOpen(false)
      }
    }

    if (isQuoteDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isQuoteDropdownOpen])

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works-section' },
    { label: 'Our Coverage', href: '#insurance-cards' },
    { label: 'Contact Us', href: '#contact-section' },
    { label: 'FAQ', href: '#faq-section' },
  ]

  return (
    <motion.header
      animate={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 1)',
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

        {/* Desktop CTA Button with Dropdown */}
        <div className="hidden md:block relative" ref={dropdownRef}>
          <button
            onClick={() => setIsQuoteDropdownOpen(!isQuoteDropdownOpen)}
            className="px-6 py-2.5 bg-white border-2 border-[#B8862B] text-[#B8862B] font-semibold text-sm rounded-lg transition-all duration-200 flex items-center gap-2 hover:bg-gradient-to-r hover:from-[#B8862B] hover:to-[#9A6F1F] hover:text-white hover:shadow-md hover:border-[#9A6F1F]"
          >
            Get a Free Quote
            <motion.div
              animate={{ rotate: isQuoteDropdownOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {isQuoteDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -4 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden z-50"
              >
                {/* Home Insurance Option */}
                <motion.button
                  whileHover={{ backgroundColor: '#FAFAF8' }}
                  onClick={() => {
                    setIsQuoteDropdownOpen(false)
                    router.push('/quote/home')
                  }}
                  className="w-full flex items-center gap-3 px-5 py-4 cursor-pointer transition-colors border-b border-gray-100 text-left hover:bg-[#FAFAF8]"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="w-8 h-8 rounded-full bg-[#B8862B]/10 flex items-center justify-center flex-shrink-0"
                  >
                    <Home size={16} className="text-[#B8862B]" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="font-bold text-[#14213D] text-sm">Home Insurance Quote</p>
                    <p className="text-xs text-[#5B6472]">Get home coverage</p>
                  </div>
                </motion.button>

                {/* Auto Insurance Option */}
                <motion.button
                  whileHover={{ backgroundColor: '#FAFAF8' }}
                  onClick={() => {
                    setIsQuoteDropdownOpen(false)
                    router.push('/quote/auto')
                  }}
                  className="w-full flex items-center gap-3 px-5 py-4 cursor-pointer transition-colors text-left hover:bg-[#FAFAF8]"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="w-8 h-8 rounded-full bg-[#6B7280]/10 flex items-center justify-center flex-shrink-0"
                  >
                    <Car size={16} className="text-[#6B7280]" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="font-bold text-[#14213D] text-sm">Auto Insurance Quote</p>
                    <p className="text-xs text-[#5B6472]">Get auto coverage</p>
                  </div>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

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

          {/* Mobile Quote Options */}
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
            <motion.button
              whileHover={{ backgroundColor: '#FAF9F6' }}
              onClick={() => {
                setIsMobileMenuOpen(false)
                router.push('/quote/home')
              }}
              className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg cursor-pointer transition-colors text-left hover:bg-[#FAF9F6]"
            >
              <div className="w-8 h-8 rounded-lg bg-[#B8862B] flex items-center justify-center flex-shrink-0">
                <Home size={16} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-[#14213D] text-sm">Home Insurance</p>
                <p className="text-xs text-[#5B6472]">Get quote</p>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ backgroundColor: '#FAF9F6' }}
              onClick={() => {
                setIsMobileMenuOpen(false)
                router.push('/quote/auto')
              }}
              className="w-full flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg cursor-pointer transition-colors text-left hover:bg-[#FAF9F6]"
            >
              <div className="w-8 h-8 rounded-lg bg-[#6B7280] flex items-center justify-center flex-shrink-0">
                <Car size={16} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-[#14213D] text-sm">Auto Insurance</p>
                <p className="text-xs text-[#5B6472]">Get quote</p>
              </div>
            </motion.button>
          </div>
        </nav>
      </motion.div>
    </motion.header>
  )
}
