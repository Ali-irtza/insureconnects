'use client'

import { HomeQuoteData } from '@/lib/quote-utils'

interface Step4Props {
  formData: HomeQuoteData
  setFormData: (data: HomeQuoteData) => void
}

export default function HomeQuoteStep4({ formData, setFormData }: Step4Props) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          Number of Occupants
        </label>
        <select
          value={formData.numberOfOccupants || ''}
          onChange={(e) =>
            setFormData({ ...formData, numberOfOccupants: e.target.value })
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        >
          <option value="">Select number</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5+</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={formData.haveSecuritySystem || false}
          onChange={(e) =>
            setFormData({ ...formData, haveSecuritySystem: e.target.checked })
          }
          className="w-5 h-5 rounded border-gray-300 text-[#B8862B] focus:ring-[#B8862B]"
        />
        <label className="text-sm font-semibold text-[#14213D]">
          Do you have a security system?
        </label>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={formData.smokingInHome || false}
          onChange={(e) =>
            setFormData({ ...formData, smokingInHome: e.target.checked })
          }
          className="w-5 h-5 rounded border-gray-300 text-[#B8862B] focus:ring-[#B8862B]"
        />
        <label className="text-sm font-semibold text-[#14213D]">
          Is smoking permitted in the home?
        </label>
      </div>
    </div>
  )
}
