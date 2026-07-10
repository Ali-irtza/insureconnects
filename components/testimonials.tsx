'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    rating: 5,
    text: 'The entire process was seamless and transparent. I got my home insurance quote in minutes and the coverage options were clearly explained. Highly recommended!',
    attribution: 'Verified Customer',
  },
  {
    rating: 5,
    text: 'I switched my auto insurance and saved over 30% on my premiums. The agent was incredibly knowledgeable and helped me understand all my coverage options.',
    attribution: 'Verified Customer',
  },
  {
    rating: 5,
    text: 'Best insurance experience I\'ve had. No hassle, no confusing jargon, just straightforward coverage that protects what matters most to me and my family.',
    attribution: 'Verified Customer',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="w-full bg-[#FAF9F6] py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-[#B8862B] font-semibold uppercase tracking-wider text-sm mb-4">
            What Our Customers Say
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-[#14213D] mb-6">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-[#5B6472] max-w-2xl mx-auto">
            Real customers sharing their experience with InsureConnects.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-lg p-8 md:p-12 shadow-md border border-gray-200"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[currentIndex].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-[#B8862B] text-[#B8862B]"
                    />
                  )
                )}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg md:text-xl text-[#5B6472] mb-8 leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B8862B] to-[#4FA8D8]" />
                <div>
                  <p className="font-semibold text-[#14213D]">
                    {testimonials[currentIndex].attribution}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows - Desktop */}
          <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between px-4 pointer-events-none">
            <button
              onClick={handlePrevious}
              className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow -translate-x-20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-[#14213D]" />
            </button>
            <button
              onClick={handleNext}
              className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow translate-x-20"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="text-[#14213D]" />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#B8862B] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="flex md:hidden justify-between gap-4 mt-8">
            <button
              onClick={handlePrevious}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={20} className="text-[#14213D]" />
              <span className="text-sm font-semibold text-[#14213D]">Previous</span>
            </button>
            <button
              onClick={handleNext}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-[#B8862B] text-white hover:opacity-90 transition-opacity"
            >
              <span className="text-sm font-semibold">Next</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
