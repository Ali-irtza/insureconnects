'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

type HeroState = 'home' | 'auto'

const CYCLE_DURATION = 6000 // 6 seconds per state
const IMAGE_URLS = {
  home: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop',
  auto: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/victor-furtuna-0mchrVHAYzg-unsplash-n5YFnb16vFImj1lwj9YTWUb7jcEr2V.jpg',
}

const CONTENT = {
  home: {
    eyebrow: 'HOME INSURANCE',
    headline: 'YOUR HOME, PROTECTED.',
    subheadline: 'Comprehensive coverage for every room, every risk, every moment.',
    ctaText: 'GET HOME QUOTE',
    ctaLink: '/quote/home',
    accentColor: '#B8862B', // Gold
  },
  auto: {
    eyebrow: 'AUTO INSURANCE',
    headline: 'DRIVE WITH CONFIDENCE.',
    subheadline: 'Full-spectrum auto coverage that moves as fast as you do.',
    ctaText: 'GET AUTO QUOTE',
    ctaLink: '/quote/auto',
    accentColor: '#4FA8D8', // Sky Blue
  },
}

export default function HeroSection() {
  const [state, setState] = useState<HeroState>('home')
  const [progress, setProgress] = useState(0)
  const timerRef = useRef<NodeJS.Timeout>()
  const animationRef = useRef<NodeJS.Timeout>()

  // Auto-cycle logic
  useEffect(() => {
    const startTimer = () => {
      let elapsed = 0
      animationRef.current = setInterval(() => {
        elapsed += 50
        setProgress((elapsed / CYCLE_DURATION) * 100)

        if (elapsed >= CYCLE_DURATION) {
          clearInterval(animationRef.current!)
          setState((prev) => (prev === 'home' ? 'auto' : 'home'))
          elapsed = 0
          setProgress(0)
        }
      }, 50)
    }

    startTimer()

    return () => {
      if (animationRef.current) clearInterval(animationRef.current)
    }
  }, [state])

  const handleTabClick = (newState: HeroState) => {
    setState(newState)
    setProgress(0)
    if (animationRef.current) clearInterval(animationRef.current)
  }

  const currentContent = CONTENT[state]
  const imageUrl = IMAGE_URLS[state]

  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* Background Image with Ken Burns effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 h-[85vh] md:h-screen w-full"
        >
          <img
            src={imageUrl}
            alt={state === 'home' ? 'Home Insurance' : 'Auto Insurance'}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />

          {/* Dark gradient overlay - heavier on left for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#14213D]/85 via-[#14213D]/70 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content Container */}
      <div className="relative h-[85vh] md:h-screen flex flex-col items-start justify-center px-4 sm:px-6 lg:px-12 max-w-2xl">
        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 md:mb-12 flex gap-8 md:gap-16 w-full"
        >
          {(['home', 'auto'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className="relative group"
            >
              <motion.span
                animate={{
                  color: state === tab ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)',
                  fontSize: state === tab ? '1.125rem' : '1rem',
                }}
                transition={{ duration: 0.4 }}
                className="font-bold uppercase tracking-widest"
              >
                {tab === 'home' ? 'HOME INSURANCE' : 'AUTO INSURANCE'}
              </motion.span>

              {/* Animated Underline */}
              <motion.div
                initial={false}
                animate={{
                  scaleX: state === tab ? 1 : 0,
                  backgroundColor:
                    tab === 'home'
                      ? '#B8862B'
                      : '#4FA8D8',
                }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 left-0 right-0 h-1 origin-left"
              />
            </button>
          ))}
        </motion.div>

        {/* Eyebrow Label */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`eyebrow-${state}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xs md:text-sm font-semibold tracking-widest uppercase mb-4 md:mb-6"
            style={{ color: currentContent.accentColor }}
          >
            {currentContent.eyebrow}
          </motion.div>
        </AnimatePresence>

        {/* Headline */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={`headline-${state}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white mb-4 md:mb-6 max-w-3xl text-left text-balance"
          >
            {currentContent.headline}
          </motion.h1>
        </AnimatePresence>

        {/* Subheadline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`subheadline-${state}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg md:text-xl text-white/70 max-w-xl text-left mb-8 md:mb-12 text-balance"
          >
            {currentContent.subheadline}
          </motion.p>
        </AnimatePresence>

        {/* CTA Row */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`cta-${state}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto justify-start"
          >
            <Link href={currentContent.ctaLink}>
              <motion.button
                animate={{ backgroundColor: currentContent.accentColor }}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0, 0, 0, 0.3)' }}
                className="px-8 md:px-10 py-3 md:py-4 font-bold uppercase tracking-wider text-sm md:text-base text-[#14213D] rounded-lg w-full sm:w-max"
              >
                {currentContent.ctaText}
              </motion.button>
            </Link>

            <motion.a
              href="#learn-more"
              className="flex items-center justify-center sm:justify-start gap-2 text-white font-semibold uppercase tracking-wider text-sm md:text-base px-6 md:px-8 py-3 md:py-4 w-full sm:w-auto"
              whileHover={{ x: 4 }}
            >
              Learn More
              <motion.span
                className="inline-block"
                whileHover={{ x: 3 }}
              >
                <ArrowRight size={18} />
              </motion.span>
            </motion.a>
          </motion.div>
        </AnimatePresence>

        {/* Progress Indicator - Desktop */}
        <div className="hidden md:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-6">
          {(['home', 'auto'] as const).map((dot, index) => {
            const circumference = 2 * Math.PI * 14
            const offset = circumference * (1 - progress / 100)
            return (
              <div key={dot} className="relative">
                {/* Outer circle with progress ring */}
                <svg className="absolute -inset-3" width="32" height="32" viewBox="0 0 32 32">
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="1"
                  />
                  {state === dot && (
                    <motion.circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke={currentContent.accentColor}
                      strokeWidth="1.5"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      transition={{ ease: 'linear' }}
                    />
                  )}
                </svg>

                {/* Inner dot */}
                <motion.div
                  animate={{
                    backgroundColor:
                      state === dot ? currentContent.accentColor : 'rgba(255, 255, 255, 0.3)',
                    scale: state === dot ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-2 h-2 rounded-full"
                />
              </div>
            )
          })}
        </div>

        {/* Progress Indicator - Mobile */}
        <div className="md:hidden absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
          {(['home', 'auto'] as const).map((dot) => (
            <motion.div
              key={dot}
              animate={{
                backgroundColor:
                  state === dot ? currentContent.accentColor : 'rgba(255, 255, 255, 0.3)',
                scale: state === dot ? 1 : 0.7,
              }}
              transition={{ duration: 0.3 }}
              className="w-2 h-2 rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Scroll-triggered navbar background will be handled in the header component */}
    </section>
  )
}
