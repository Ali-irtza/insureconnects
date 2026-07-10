'use client'

import { motion } from 'framer-motion'

interface QuoteProgressProps {
  currentStep: number
  totalSteps: number
  steps: { number: number; title: string; description: string }[]
}

export default function QuoteProgress({
  currentStep,
  totalSteps,
  steps,
}: QuoteProgressProps) {
  return (
    <div className="w-full bg-white py-8 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
      <div className="max-w-2xl mx-auto">
        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center flex-1">
                <motion.div
                  animate={{
                    backgroundColor:
                      currentStep >= step.number ? '#B8862B' : '#E5E7EB',
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-2"
                >
                  {step.number}
                </motion.div>
                <span className="text-xs md:text-sm font-semibold text-[#14213D] text-center">
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className="absolute top-5 left-[calc(50%+20px)] right-[calc(-50%+20px)] h-0.5 bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="bg-[#B8862B] h-2 rounded-full"
          />
        </div>

        {/* Current Step Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[#5B6472]">
            Step {currentStep} of {totalSteps}
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-[#14213D] mt-2">
            {steps[currentStep - 1]?.title}
          </h2>
          <p className="text-sm md:text-base text-[#5B6472] mt-1">
            {steps[currentStep - 1]?.description}
          </p>
        </div>
      </div>
    </div>
  )
}
