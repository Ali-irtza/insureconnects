'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/header'
import Footer from '@/components/footer'
import QuoteProgress from '@/components/quote-progress'
import QuoteButtons from '@/components/quote-buttons'
import { HomeQuoteData, homeQuoteSteps } from '@/lib/quote-utils'
import HomeQuoteStep1 from '@/components/home-quote-step1'
import HomeQuoteStep2 from '@/components/home-quote-step2'
import HomeQuoteStep3 from '@/components/home-quote-step3'
import HomeQuoteStep4 from '@/components/home-quote-step4'
import HomeQuoteStep5 from '@/components/home-quote-step5'

export default function HomeQuotePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<HomeQuoteData>({})
  const [isLoading, setIsLoading] = useState(false)

  const handleNext = async () => {
    if (currentStep === homeQuoteSteps.length) {
      // Submit form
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
      const response = await fetch('/api/quotes/home', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        // Redirect to success page
        window.location.href = '/quote/home/success'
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
    const props = { formData, setFormData }
    switch (currentStep) {
      case 1:
        return <HomeQuoteStep1 {...props} />
      case 2:
        return <HomeQuoteStep2 {...props} />
      case 3:
        return <HomeQuoteStep3 {...props} />
      case 4:
        return <HomeQuoteStep4 {...props} />
      case 5:
        return <HomeQuoteStep5 {...props} />
      default:
        return <HomeQuoteStep1 {...props} />
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <QuoteProgress
          currentStep={currentStep}
          totalSteps={homeQuoteSteps.length}
          steps={homeQuoteSteps}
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
              totalSteps={homeQuoteSteps.length}
              onNext={handleNext}
              onPrevious={handlePrevious}
              isLoading={isLoading}
              isFirstStep={currentStep === 1}
              isLastStep={currentStep === homeQuoteSteps.length}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
