'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How quickly can I get a quote?',
    answer: 'You can get an instant personalized quote in just 5 minutes. Our fast assessment tool evaluates your specific needs and provides you with customized coverage options immediately.',
  },
  {
    question: 'Can I switch insurance providers?',
    answer: 'Absolutely! We make it easy to switch. Our team handles the transition for you, ensuring there\'s no gap in your coverage. Most customers complete the switch within 24-48 hours.',
  },
  {
    question: 'What discounts are available?',
    answer: 'We offer multiple discounts including bundling home and auto policies, safety features discounts, loyalty rewards, and good customer discounts. Many of our customers save 20-35% by consolidating their coverage with us.',
  },
  {
    question: 'How do I file a claim?',
    answer: 'Filing a claim is simple. You can do it online through your account dashboard, via our mobile app, or by calling our 24/7 claims support team. We aim to process claims within 48 hours.',
  },
  {
    question: 'Is my information secure?',
    answer: 'Yes. We use enterprise-grade encryption and comply with all data protection regulations. Your personal information is never shared with third parties without your explicit consent.',
  },
  {
    question: 'What payment options do you accept?',
    answer: 'We accept all major credit cards, bank transfers, and automatic monthly payment plans. You can choose to pay annually for a discount or set up flexible payment schedules.',
  },
]

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="border-b border-[#14213D]/20"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between gap-4 hover:bg-white/50 transition-colors duration-200"
      >
        <h3 className="text-left text-lg md:text-xl font-semibold text-[#14213D]">
          {item.question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-6 h-6 text-[#B8862B]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-[#5B6472] leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQSection() {
  return (
    <section className="bg-[#FAF9F6] py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#14213D] mb-4 md:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg md:text-xl text-[#5B6472]">
            Got questions? We have answers. Can&apos;t find what you&apos;re looking for? Contact our support team.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {faqs.map((faq, index) => (
            <FAQItem key={index} item={faq} index={index} />
          ))}
        </div>

        {/* Contact Suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-[#5B6472] text-base md:text-lg mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:support@insureconnects.com"
            className="inline-block px-8 py-3 md:py-4 bg-[#4FA8D8] text-white font-semibold uppercase tracking-wider rounded-lg hover:bg-opacity-90 transition-all duration-300"
          >
            Contact Our Team
          </a>
        </motion.div>
      </div>
    </section>
  )
}
