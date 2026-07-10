'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function HomeQuotePage() {
  const [formData, setFormData] = useState({
    propertyType: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    fullAddress: '',
    state: '',
    zipCode: '',
    homeType: 'primary',
    currentInsurer: '',
    purchaseTime: 'over60',
    phone: '',
    email: '',
    consent: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.propertyType) newErrors.propertyType = 'Property type is required'
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
    if (!formData.fullAddress.trim()) newErrors.fullAddress = 'Address is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required'
    else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode.replace(/\s/g, '')))
      newErrors.zipCode = 'Enter a valid zip code'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) 
      newErrors.phone = 'Enter a valid phone number'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Enter a valid email'
    if (!formData.consent) newErrors.consent = 'You must agree to the terms'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, type } = e.target
    const value = type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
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
      const response = await fetch('/api/quotes/home', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        window.location.href = '/quote/home/success'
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
                Home Insurance Quote
              </h1>
              <p className="text-lg text-[#5B6472]">
                Fill out the form below and a licensed agent will contact you within 24 hours.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Property Type */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Property Type
                </label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                >
                  <option value="">Select property type</option>
                  <option value="single-family">Single Family Home</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="mobile-home">Mobile Home</option>
                </select>
                {errors.propertyType && <p className="text-red-500 text-xs mt-1">{errors.propertyType}</p>}
              </div>

              {/* 2. First and Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#14213D] mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#14213D] mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              {/* 3. Date of Birth */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                />
                {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
              </div>

              {/* 4. Full Address */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Full Address
                </label>
                <input
                  type="text"
                  name="fullAddress"
                  value={formData.fullAddress}
                  onChange={handleChange}
                  placeholder="123 Main St, City, State ZIP"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                />
                {errors.fullAddress && <p className="text-red-500 text-xs mt-1">{errors.fullAddress}</p>}
              </div>

              {/* 5. Primary Home or Other */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-3">
                  Is this your primary home or another property?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="homeType"
                      value="primary"
                      checked={formData.homeType === 'primary'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span className="text-[#14213D]">Primary Home</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="homeType"
                      value="other"
                      checked={formData.homeType === 'other'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span className="text-[#14213D]">Other Property</span>
                  </label>
                </div>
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                />
              </div>

              {/* 7. When was home purchased */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-3">
                  When was the home purchased?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="purchaseTime"
                      value="new"
                      checked={formData.purchaseTime === 'new'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span className="text-[#14213D]">New Purchase</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="purchaseTime"
                      value="over60"
                      checked={formData.purchaseTime === 'over60'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span className="text-[#14213D]">More Than 60 Days Ago</span>
                  </label>
                </div>
              </div>

              {/* 8. Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-[#14213D] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* 9. Email Address */}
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* 10. Consent Checkbox */}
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
                      className="font-semibold text-[#B8862B] hover:underline"
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#B8862B] hover:underline"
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
                    ? 'bg-[#B8862B] opacity-50 cursor-not-allowed'
                    : 'bg-[#B8862B] hover:bg-[#9A6F1F] cursor-pointer'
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
