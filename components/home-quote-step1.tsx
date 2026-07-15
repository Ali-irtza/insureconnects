'use client'

import { HomeQuoteData } from '@/lib/quote-utils'

interface Step1Props {
  formData: HomeQuoteData
  setFormData: (data: HomeQuoteData) => void
}

export default function HomeQuoteStep1({ formData, setFormData }: Step1Props) {
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="propertyType" className="block text-sm font-semibold text-[#14213D] mb-2">
          Property Type
        </label>
        <select
          id="propertyType"
          value={formData.propertyType || ''}
          onChange={(e) =>
            setFormData({ ...formData, propertyType: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        >
          <option value="">Select property type</option>
          <option value="single-family">Single Family Home</option>
          <option value="condo">Condo</option>
          <option value="townhouse">Townhouse</option>
          <option value="apartment">Apartment</option>
        </select>
      </div>

      <div>
        <label htmlFor="yearBuilt" className="block text-sm font-semibold text-[#14213D] mb-2">
          Year Built
        </label>
        <input
          id="yearBuilt"
          type="number"
          value={formData.yearBuilt || ''}
          onChange={(e) =>
            setFormData({ ...formData, yearBuilt: e.target.value })
          }
          placeholder="2020"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        />
      </div>

      <div>
        <label htmlFor="squareFootage" className="block text-sm font-semibold text-[#14213D] mb-2">
          Square Footage
        </label>
        <input
          id="squareFootage"
          type="number"
          value={formData.squareFootage || ''}
          onChange={(e) =>
            setFormData({ ...formData, squareFootage: e.target.value })
          }
          placeholder="2500"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        />
      </div>
    </div>
  )
}
