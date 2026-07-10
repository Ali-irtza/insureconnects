'use client'

import { HomeQuoteData } from '@/lib/quote-utils'

interface Step3Props {
  formData: HomeQuoteData
  setFormData: (data: HomeQuoteData) => void
}

export default function HomeQuoteStep3({ formData, setFormData }: Step3Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={formData.floodInsurance || false}
          onChange={(e) =>
            setFormData({ ...formData, floodInsurance: e.target.checked })
          }
          className="w-5 h-5 rounded border-gray-300 text-[#B8862B] focus:ring-[#B8862B]"
        />
        <label className="text-sm font-semibold text-[#14213D]">
          Flood Insurance
        </label>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={formData.earthquakeInsurance || false}
          onChange={(e) =>
            setFormData({ ...formData, earthquakeInsurance: e.target.checked })
          }
          className="w-5 h-5 rounded border-gray-300 text-[#B8862B] focus:ring-[#B8862B]"
        />
        <label className="text-sm font-semibold text-[#14213D]">
          Earthquake Insurance
        </label>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={formData.umbrellaLiability || false}
          onChange={(e) =>
            setFormData({ ...formData, umbrellaLiability: e.target.checked })
          }
          className="w-5 h-5 rounded border-gray-300 text-[#B8862B] focus:ring-[#B8862B]"
        />
        <label className="text-sm font-semibold text-[#14213D]">
          Umbrella Liability Coverage
        </label>
      </div>
    </div>
  )
}
