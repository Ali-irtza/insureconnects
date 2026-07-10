'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/header'
import Footer from '@/components/footer'
import QuoteProgress from '@/components/quote-progress'
import QuoteButtons from '@/components/quote-buttons'

const autoQuoteSteps = [
  { number: 1, title: 'Vehicle Info', description: 'Tell us about your vehicle' },
  { number: 2, title: 'Driver Info', description: 'Your driving information' },
  { number: 3, title: 'Coverage', description: 'Select your coverage' },
  { number: 4, title: 'Additional Drivers', description: 'Any other drivers?' },
  { number: 5, title: 'Contact Info', description: 'How to reach you' },
]

export default function AutoQuotePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<any>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleNext = async () => {
    if (currentStep === autoQuoteSteps.length) {
      await handleSubmit()
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/quotes/auto', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        window.location.href = '/quote/auto/success'
      } else {
        alert('Error submitting quote. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting quote:', error)
      alert('Error submitting quote. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const renderStep = () => {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#14213D]">
          {autoQuoteSteps[currentStep - 1].title}
        </h2>
        <p className="text-lg text-[#5B6472]">
          {autoQuoteSteps[currentStep - 1].description}
        </p>
        
        <div className="bg-[#FAF9F6] rounded-lg p-8 text-center">
          <p className="text-[#5B6472]">Step {currentStep} content coming soon...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <QuoteProgress
          currentStep={currentStep}
          totalSteps={autoQuoteSteps.length}
          steps={autoQuoteSteps}
        />

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12">
            <QuoteButtons
              currentStep={currentStep}
              totalSteps={autoQuoteSteps.length}
              onNext={handleNext}
              onPrevious={handlePrevious}
              isLoading={isLoading}
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === autoQuoteSteps.length}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
