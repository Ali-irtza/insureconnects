'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { sanitizePhoneNumber } from '@/lib/utils'

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

export default function AutoQuotePage() {
  const [formData, setFormData] = useState({
    fullName: '',
    currentAddress: '',
    dateOfBirth: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    vin: '',
    currentInsurer: '',
    phone: '',
    email: '',
    consent: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    else if (!/^[a-zA-Z\s'-]+$/.test(formData.fullName.trim()))
      newErrors.fullName = 'Full name can only contain letters, spaces, hyphens, and apostrophes'
    if (!formData.currentAddress.trim()) newErrors.currentAddress = 'Address is required'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
    if (!formData.vehicleMake.trim()) newErrors.vehicleMake = 'Vehicle make is required'
    if (!formData.vehicleModel.trim()) newErrors.vehicleModel = 'Vehicle model is required'
    if (!formData.vehicleYear) newErrors.vehicleYear = 'Vehicle year is required'
    const phoneDigits = formData.phone.replace(/\D/g, '')
    if (!phoneDigits) newErrors.phone = 'Phone number is required'
    else if (!/^(1\d{10}|\d{10})$/.test(phoneDigits))
      newErrors.phone = 'Enter a valid US phone number'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim()))
      newErrors.email = 'Enter a valid email'
    if (!formData.consent) newErrors.consent = 'You must agree to the terms'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, type } = e.target
    let value: string | boolean = type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value

    if (typeof value === 'string') {
      if (name === 'fullName') {
        value = value.replace(/[^a-zA-Z\s'-]/g, '')
      }
      if (name === 'phone') {
        const digits = value.replace(/\D/g, '')
        value = digits.slice(0, 11)

        let phoneError = ''
        if (!value) {
          phoneError = 'Phone number is required'
        } else if (value.length < 10) {
          phoneError = 'Enter a valid US phone number'
        } else if (value.length === 11 && !value.startsWith('1')) {
          phoneError = 'Enter a valid US phone number'
        }

        if (phoneError) {
          setErrors(prev => ({ ...prev, phone: phoneError }))
        } else {
          setErrors(prev => {
            const newErrors = { ...prev }
            delete newErrors.phone
            return newErrors
          })
        }
      }
    }

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name] && name !== 'phone') {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      const payload = {
        ...formData,
        phone: sanitizePhoneNumber(formData.phone),
      }

      const response = await fetch('/api/quotes/auto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FAF9F6]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-[#14213D] font-fraunces mb-3">
                Auto Insurance Quote
              </h1>
              <p className="text-lg text-[#5B6472]">
                Fill out the form below and a licensed agent will contact you within 24 hours.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

              {/* 2. Current Address */}
              <div>
                <label htmlFor="currentAddress" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Current Address
                </label>
                <input
                  id="currentAddress"
                  type="text"
                  name="currentAddress"
                  value={formData.currentAddress}
                  onChange={handleChange}
                  placeholder="123 Main St, City, State ZIP"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.currentAddress && <p className="text-red-500 text-xs mt-1">{errors.currentAddress}</p>}
              </div>

              {/* 3. Date of Birth */}
              <div>
                <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Date of Birth
                </label>
                <input
                  id="dateOfBirth"
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-gray-900"
                />
                {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
              </div>

              {/* 4. Vehicle Make, Model, Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="vehicleMake" className="block text-sm font-semibold text-[#14213D] mb-2">
                    Vehicle Make
                  </label>
                  <input
                    id="vehicleMake"
                    type="text"
                    name="vehicleMake"
                    value={formData.vehicleMake}
                    onChange={handleChange}
                    placeholder="e.g., Honda"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                  />
                  {errors.vehicleMake && <p className="text-red-500 text-xs mt-1">{errors.vehicleMake}</p>}
                </div>
                <div>
                  <label htmlFor="vehicleModel" className="block text-sm font-semibold text-[#14213D] mb-2">
                    Vehicle Model
                  </label>
                  <input
                    id="vehicleModel"
                    type="text"
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleChange}
                    placeholder="e.g., Civic"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                  />
                  {errors.vehicleModel && <p className="text-red-500 text-xs mt-1">{errors.vehicleModel}</p>}
                </div>
              </div>

              {/* Vehicle Year */}
              <div>
                <label htmlFor="vehicleYear" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Vehicle Year
                </label>
                <select
                  id="vehicleYear"
                  name="vehicleYear"
                  value={formData.vehicleYear}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-gray-900"
                >
                  <option value="">Select year</option>
                  {years.map(year => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                {errors.vehicleYear && <p className="text-red-500 text-xs mt-1">{errors.vehicleYear}</p>}
              </div>

              {/* 5. VIN (Optional) */}
              <div>
                <label htmlFor="vin" className="block text-sm font-semibold text-[#14213D] mb-2">
                  VIN <span className="text-[#5B6472] font-normal">(Optional)</span>
                </label>
                <input
                  id="vin"
                  type="text"
                  name="vin"
                  value={formData.vin}
                  onChange={handleChange}
                  placeholder="Vehicle Identification Number"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
              </div>

              {/* 6. Current Insurance Company */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Current Insurance Company
                </label>
                <input
                  type="text"
                  name="currentInsurer"
                  value={formData.currentInsurer}
                  onChange={handleChange}
                  placeholder="Enter company name or leave blank if none"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
              </div>

              {/* 7. Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={11}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* 8. Email Address */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6B7280] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* 9. Consent Checkbox */}
              <div className="bg-[#FAF9F6] p-4 rounded-lg">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1 flex-shrink-0"
                  />
                  <span className="text-sm text-[#14213D]">
                    I agree to the{' '}
                    <Link
                      href="/terms-and-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#6B7280] hover:underline"
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#6B7280] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    , which include consent to be contacted by phone, text, or email regarding insurance quotes.
                  </span>
                </label>
                {errors.consent && <p className="text-red-500 text-xs mt-2">{errors.consent}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !formData.consent}
                className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
                  isSubmitting || !formData.consent
                    ? 'bg-[#6B7280] opacity-50 cursor-not-allowed'
                    : 'bg-[#6B7280] hover:bg-[#5a6f7d] cursor-pointer'
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit My Information'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
