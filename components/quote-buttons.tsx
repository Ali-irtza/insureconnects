'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface QuoteButtonsProps {
  currentStep: number
  totalSteps: number
  onPrevious: () => void
  onNext: () => void
  isLoading?: boolean
  isFirstStep?: boolean
  isLastStep?: boolean
}

export default function QuoteButtons({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  isLoading = false,
  isFirstStep = false,
  isLastStep = false,
}: QuoteButtonsProps) {
  return (
    <div className="flex gap-4 justify-between">
      <motion.button
        whileHover={!isFirstStep ? { x: -4 } : {}}
        whileTap={!isFirstStep ? { scale: 0.98 } : {}}
        onClick={onPrevious}
        disabled={isFirstStep || isLoading}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold uppercase tracking-wider transition-all ${
          isFirstStep
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-gray-200 text-[#14213D] hover:bg-gray-300'
        }`}
      >
        <ChevronLeft size={20} />
        Previous
      </motion.button>

      <motion.button
        whileHover={!isLastStep ? { x: 4 } : {}}
        whileTap={!isLastStep ? { scale: 0.98 } : {}}
        onClick={onNext}
        disabled={isLoading}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold uppercase tracking-wider transition-all ${
          isLastStep
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-[#B8862B] text-white hover:bg-opacity-90'
        }`}
      >
        {isLastStep ? (
          <>
            Submit Quote
            <ChevronRight size={20} />
          </>
        ) : (
          <>
            Next
            <ChevronRight size={20} />
          </>
        )}
      </motion.button>
    </div>
  )
}
