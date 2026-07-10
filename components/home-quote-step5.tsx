'use client'

import { HomeQuoteData } from '@/lib/quote-utils'

interface Step5Props {
  formData: HomeQuoteData
  setFormData: (data: HomeQuoteData) => void
}

export default function HomeQuoteStep5({ formData, setFormData }: Step5Props) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-2">
            First Name
          </label>
          <input
            type="text"
            value={formData.firstName || ''}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            placeholder="John"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#14213D] mb-2">
            Last Name
          </label>
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            placeholder="Doe"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          Email Address
        </label>
        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          placeholder="john@example.com"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          value={formData.phone || ''}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          placeholder="(555) 000-0000"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#14213D] mb-2">
          ZIP Code
        </label>
        <input
          type="text"
          value={formData.zipCode || ''}
          onChange={(e) =>
            setFormData({ ...formData, zipCode: e.target.value })
          }
          placeholder="90210"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8862B]"
        />
      </div>
    </div>
  )
}
