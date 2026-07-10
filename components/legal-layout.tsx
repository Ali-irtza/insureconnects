'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface LegalSection {
  number: number
  title: string
  content: ReactNode
}

interface LegalLayoutProps {
  sections: LegalSection[]
}

export default function LegalLayout({ sections }: LegalLayoutProps) {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {sections.map((section, index) => (
          <motion.div
            key={section.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            className="mb-12 md:mb-16"
          >
            {/* Section Divider */}
            {index > 0 && (
              <div className="h-px bg-gray-200 mb-12 md:mb-16" />
            )}

            {/* Section Number and Title */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-[#14213D] mb-2">
                <span className="text-[#B8862B]">{section.number}.</span> {section.title}
              </h2>
            </div>

            {/* Section Content */}
            <div className="text-[#5B6472] leading-relaxed space-y-4">
              {typeof section.content === 'string' ? (
                <p>{section.content}</p>
              ) : (
                section.content
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
