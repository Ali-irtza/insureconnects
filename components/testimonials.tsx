'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronRight } from 'lucide-react'

const reviews = [
  {
    id: 1,
    text: 'Atelier Studio transformed our dated condo into a breathtaking modern sanctuary. Every detail was considered, from the custom millwork to the curated art collection. They truly understood our vision.',
    name: 'Victoria Harrington',
    title: 'Coral Gables Homeowner',
    rating: 5,
  },
  {
    id: 2,
    text: 'Working with Atelier on our new office was a revelation. The space perfectly balances professionalism with creativity, and our team morale has never been higher. They delivered on time and within budget.',
    name: 'Marcus Chen',
    title: 'CEO, TechWave Solutions',
    rating: 5,
  },
  {
    id: 3,
    text: 'The attention to detail is what sets Atelier apart. They sourced materials from around the world to create a truly one-of-a-kind living space. Our home feels like a luxury resort now.',
    name: 'Isabella Martinez',
    title: 'Miami Beach Homeowner',
    rating: 5,
  },
  {
    id: 4,
    text: 'From concept to completion, Atelier handled every aspect with professionalism and creativity. The team was responsive to our feedback and delivered results that exceeded our expectations.',
    name: 'James Patterson',
    title: 'Downtown Loft Owner',
    rating: 5,
  },
  {
    id: 5,
    text: 'We were impressed by how Atelier transformed our commercial space into something truly special. The design increases our productivity and client satisfaction has improved significantly.',
    name: 'Sarah Williams',
    title: 'Business Owner, Wynwood',
    rating: 5,
  },
  {
    id: 6,
    text: 'Atelier brought our dream home to life. Their team listened to every request and made our vision a reality. We couldn\'t be happier with the results and would recommend them to anyone.',
    name: 'Robert Thompson',
    title: 'Brickell Penthouse Resident',
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  // Get 3 visible testimonials
  const visibleReviews = [
    reviews[currentIndex],
    reviews[(currentIndex + 1) % reviews.length],
    reviews[(currentIndex + 2) % reviews.length],
  ]

  return (
    <section className="w-full bg-[#FAF9F6] py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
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

        {/* Testimonials Carousel */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, x: index === 0 ? -100 : 0 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                  }}
                  className="bg-white rounded-lg p-6 md:p-8 shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={24}
                        className="fill-[#B8862B] text-[#B8862B]"
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-base md:text-lg text-[#5B6472] mb-6 leading-relaxed">
                    "{review.text}"
                  </p>

                  {/* Attribution */}
                  <div>
                    <p className="font-semibold text-[#14213D]">
                      {review.name}
                    </p>
                    <p className="text-[#5B6472] text-sm">
                      {review.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-[#B8862B] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Next Reviews
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
