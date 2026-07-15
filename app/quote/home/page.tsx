'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { sanitizePhoneNumber } from '@/lib/utils'

const usStateOptions = [
  { code: 'AL', name: 'Alabama', counties: ['Jefferson', 'Mobile', 'Montgomery'] },
  { code: 'AK', name: 'Alaska', counties: ['Anchorage', 'Fairbanks North Star', 'Matanuska-Susitna'] },
  { code: 'AZ', name: 'Arizona', counties: ['Maricopa', 'Pima', 'Yavapai'] },
  { code: 'AR', name: 'Arkansas', counties: ['Pulaski', 'Benton', 'Washington'] },
  { code: 'CA', name: 'California', counties: ['Los Angeles', 'Orange', 'Riverside'] },
  { code: 'CO', name: 'Colorado', counties: ['Denver', 'El Paso', 'Arapahoe'] },
  { code: 'CT', name: 'Connecticut', counties: ['Hartford', 'New Haven', 'Fairfield'] },
  { code: 'DE', name: 'Delaware', counties: ['New Castle', 'Kent', 'Sussex'] },
  { code: 'FL', name: 'Florida', counties: ['Miami-Dade', 'Orange', 'Hillsborough'] },
  { code: 'GA', name: 'Georgia', counties: ['Fulton', 'Cobb', 'Gwinnett'] },
  { code: 'HI', name: 'Hawaii', counties: ['Honolulu', 'Maui', 'Hawaii'] },
  { code: 'ID', name: 'Idaho', counties: ['Ada', 'Boise', 'Kootenai'] },
  { code: 'IL', name: 'Illinois', counties: ['Cook', 'DuPage', 'Lake'] },
  { code: 'IN', name: 'Indiana', counties: ['Marion', 'Allen', 'Hamilton'] },
  { code: 'IA', name: 'Iowa', counties: ['Polk', 'Linn', 'Scott'] },
  { code: 'KS', name: 'Kansas', counties: ['Sedgwick', 'Johnson', 'Shawnee'] },
  { code: 'KY', name: 'Kentucky', counties: ['Jefferson', 'Fayette', 'Boone'] },
  { code: 'LA', name: 'Louisiana', counties: ['East Baton Rouge', 'Orleans', 'Jefferson'] },
  { code: 'ME', name: 'Maine', counties: ['Cumberland', 'Penobscot', 'York'] },
  { code: 'MD', name: 'Maryland', counties: ['Montgomery', 'Baltimore', 'Anne Arundel'] },
  { code: 'MA', name: 'Massachusetts', counties: ['Middlesex', 'Essex', 'Worcester'] },
  { code: 'MI', name: 'Michigan', counties: ['Wayne', 'Oakland', 'Macomb'] },
  { code: 'MN', name: 'Minnesota', counties: ['Hennepin', 'Ramsey', 'Dakota'] },
  { code: 'MS', name: 'Mississippi', counties: ['Hinds', 'Jackson', 'DeSoto'] },
  { code: 'MO', name: 'Missouri', counties: ['St. Louis', 'Jackson', 'Greene'] },
  { code: 'MT', name: 'Montana', counties: ['Yellowstone', 'Missoula', 'Gallatin'] },
  { code: 'NE', name: 'Nebraska', counties: ['Douglas', 'Lancaster', 'Sarpy'] },
  { code: 'NV', name: 'Nevada', counties: ['Clark', 'Washoe', 'Carson City'] },
  { code: 'NH', name: 'New Hampshire', counties: ['Hillsborough', 'Rockingham', 'Merrimack'] },
  { code: 'NJ', name: 'New Jersey', counties: ['Bergen', 'Essex', 'Middlesex'] },
  { code: 'NM', name: 'New Mexico', counties: ['Bernalillo', 'Doña Ana', 'Santa Fe'] },
  { code: 'NY', name: 'New York', counties: ['Queens', 'Kings', 'Nassau'] },
  { code: 'NC', name: 'North Carolina', counties: ['Mecklenburg', 'Wake', 'Forsyth'] },
  { code: 'ND', name: 'North Dakota', counties: ['Cass', 'Burleigh', 'Ward'] },
  { code: 'OH', name: 'Ohio', counties: ['Franklin', 'Cuyahoga', 'Hamilton'] },
  { code: 'OK', name: 'Oklahoma', counties: ['Oklahoma', 'Tulsa', 'Cleveland'] },
  { code: 'OR', name: 'Oregon', counties: ['Multnomah', 'Marion', 'Lane'] },
  { code: 'PA', name: 'Pennsylvania', counties: ['Philadelphia', 'Allegheny', 'Montgomery'] },
  { code: 'RI', name: 'Rhode Island', counties: ['Providence', 'Kent', 'Newport'] },
  { code: 'SC', name: 'South Carolina', counties: ['Richland', 'Greenville', 'Charleston'] },
  { code: 'SD', name: 'South Dakota', counties: ['Minnehaha', 'Pennington', 'Brown'] },
  { code: 'TN', name: 'Tennessee', counties: ['Davidson', 'Shelby', 'Knox'] },
  { code: 'TX', name: 'Texas', counties: ['Harris', 'Dallas', 'Travis'] },
  { code: 'UT', name: 'Utah', counties: ['Salt Lake', 'Utah', 'Davis'] },
  { code: 'VT', name: 'Vermont', counties: ['Chittenden', 'Rutland', 'Washington'] },
  { code: 'VA', name: 'Virginia', counties: ['Fairfax', 'Virginia Beach', 'Arlington'] },
  { code: 'WA', name: 'Washington', counties: ['King', 'Pierce', 'Spokane'] },
  { code: 'WV', name: 'West Virginia', counties: ['Kanawha', 'Monongalia', 'Berkeley'] },
  { code: 'WI', name: 'Wisconsin', counties: ['Milwaukee', 'Dane', 'Waukesha'] },
  { code: 'WY', name: 'Wyoming', counties: ['Laramie', 'Natrona', 'Campbell'] },
]

export default function HomeQuotePage() {
  const [formData, setFormData] = useState({
    propertyType: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    fullAddress: '',
    state: '',
    county: '',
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

  const selectedStateCounties = formData.state
    ? usStateOptions.find((state) => state.code === formData.state)?.counties ?? []
    : []

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.propertyType) newErrors.propertyType = 'Property type is required'
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    else if (!/^[a-zA-Z\s'-]+$/.test(formData.firstName.trim()))
      newErrors.firstName = 'First name can only contain letters, spaces, hyphens, and apostrophes'
    if (formData.lastName.trim() && !/^[a-zA-Z\s'-]+$/.test(formData.lastName.trim()))
      newErrors.lastName = 'Last name can only contain letters, spaces, hyphens, and apostrophes'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
    if (!formData.fullAddress.trim()) newErrors.fullAddress = 'Address is required'
    if (!formData.state) newErrors.state = 'State is required'
    if (!formData.county.trim()) newErrors.county = 'County is required'
    else if (!/^[a-zA-Z\s'-]+$/.test(formData.county))
      newErrors.county = 'County can only contain letters, spaces, hyphens, and apostrophes'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required'
    else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode.replace(/\s/g, '')))
      newErrors.zipCode = 'Enter a valid zip code (e.g., 12345 or 12345-6789)'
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
      if (name === 'firstName' || name === 'lastName') {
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

      const response = await fetch('/api/quotes/home', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
                <label htmlFor="propertyType" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Property Type
                </label>
                <select
                  id="propertyType"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-gray-900"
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
                  <label htmlFor="firstName" className="block text-sm font-semibold text-[#14213D] mb-2">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-[#14213D] mb-2">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-gray-900"
                />
                {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
              </div>

              {/* 4. Full Address */}
              <div>
                <label htmlFor="fullAddress" className="block text-sm font-semibold text-[#14213D] mb-2">
                  Full Address
                </label>
                <input
                  id="fullAddress"
                  type="text"
                  name="fullAddress"
                  value={formData.fullAddress}
                  onChange={handleChange}
                  placeholder="123 Main St"
                  maxLength={255}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.fullAddress && <p className="text-red-500 text-xs mt-1">{errors.fullAddress}</p>}
              </div>

              {/* 5. State, County, and Zip Code */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="state" className="block text-sm font-semibold text-[#14213D] mb-2">
                    State
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={(e) => {
                      const selectedState = e.target.value
                      setFormData((prev) => ({ ...prev, state: selectedState, county: '' }))
                      if (errors.state) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.state
                          return newErrors
                        })
                      }
                      if (errors.county) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.county
                          return newErrors
                        })
                      }
                    }}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-gray-900"
                  >
                    <option value="">Select state</option>
                    {usStateOptions.map((state) => (
                      <option key={state.code} value={state.code}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                  {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="county" className="block text-sm font-semibold text-[#14213D] mb-2">
                    County
                  </label>
                  <select
                    id="county"
                    name="county"
                    value={formData.county}
                    onChange={(e) => {
                      const sanitized = e.target.value.slice(0, 50)
                      setFormData((prev) => ({ ...prev, county: sanitized }))
                      if (errors.county) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.county
                          return newErrors
                        })
                      }
                    }}
                    disabled={!formData.state}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {formData.state ? 'Select county' : 'Select a state first'}
                    </option>
                    {selectedStateCounties.map((county) => (
                      <option key={county} value={county}>
                        {county}
                      </option>
                    ))}
                  </select>
                  {errors.county && <p className="text-red-500 text-xs mt-1">{errors.county}</p>}
                </div>

                <div>
                  <label htmlFor="zipCode" className="block text-sm font-semibold text-[#14213D] mb-2">
                    Zip Code
                  </label>
                  <input
                    id="zipCode"
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => {
                      const sanitized = e.target.value.replace(/[^\d-]/g, '').slice(0, 10)
                      setFormData(prev => ({ ...prev, zipCode: sanitized }))
                      if (errors.zipCode) {
                        setErrors(prev => {
                          const newErrors = { ...prev }
                          delete newErrors.zipCode
                          return newErrors
                        })
                      }
                    }}
                    placeholder="12345 or 12345-6789"
                    maxLength={10}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                  />
                  {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
                </div>
              </div>

              {/* 6. Primary Home or Other */}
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

              {/* 7. Current Insurance Company */}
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
              </div>

              {/* 8. When was home purchased */}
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

              {/* 9. Phone Number */}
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* 10. Email Address */}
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
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B] focus:border-transparent transition-all text-[#14213D] placeholder:text-gray-400"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* 11. Consent Checkbox */}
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
