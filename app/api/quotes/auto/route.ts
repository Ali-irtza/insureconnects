import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'
import { sanitizePhoneNumber, validateEmailForBackend } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const phone = sanitizePhoneNumber(body.phone)
    const email = validateEmailForBackend(body.email)

    const { data, error } = await supabase
      .from('leads')
      .insert([
        {
          source: 'website',
          insurance_type: 'auto',
          status: 'new',
          full_name: body.fullName || null,
          date_of_birth: body.dateOfBirth || null,
          address: body.currentAddress || null,
          vehicle_make: body.vehicleMake || null,
          vehicle_model: body.vehicleModel || null,
          vehicle_year: body.vehicleYear || null,
          vin: body.vin || null,
          current_insurance_company: body.currentInsurer || null,
          phone,
          email,
          consent_given: Boolean(body.consent),
          consent_timestamp: body.consent ? new Date().toISOString() : null,
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      const isMissingTableError =
        error.code === 'PGRST205' ||
        error.message?.includes('Could not find the table')

      console.error('Supabase error:', error)

      if (isMissingTableError) {
        return NextResponse.json(
          {
            success: true,
            warning: 'Quote received, but the database table is not available yet.',
            data: body,
          },
          { status: 200 }
        )
      }

      return NextResponse.json(
        { error: 'Failed to submit quote' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data }, { status: 200 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
