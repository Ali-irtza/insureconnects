'use client'

import { HomeQuoteData } from '@/lib/quote-utils'

interface Step2Props {
  formData: HomeQuoteData
  setFormData: (data: HomeQuoteData) => void
}

export default function HomeQuoteStep2({ formData, setFormData }: Step2Props) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          Dwelling Coverage ($)
        </label>
        <select
          value={formData.dwellingCoverage || ''}
          onChange={(e) =>
            setFormData({ ...formData, dwellingCoverage: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        >
          <option value="">Select coverage amount</option>
          <option value="300000">$300,000</option>
          <option value="400000">$400,000</option>
          <option value="500000">$500,000</option>
          <option value="600000">$600,000</option>
          <option value="750000">$750,000</option>
          <option value="1000000">$1,000,000</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          Personal Property Coverage ($)
        </label>
        <select
          value={formData.personalPropertyCoverage || ''}
          onChange={(e) =>
            setFormData({ ...formData, personalPropertyCoverage: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        >
          <option value="">Select coverage amount</option>
          <option value="50000">$50,000</option>
          <option value="100000">$100,000</option>
          <option value="150000">$150,000</option>
          <option value="200000">$200,000</option>
        </select>
      </div>
    </div>
  )
}
