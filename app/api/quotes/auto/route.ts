import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // Insert quote data into auto_quotes table
    const { data, error } = await supabase
      .from('auto_quotes')
      .insert([
        {
          full_name: body.fullName,
          current_address: body.currentAddress,
          date_of_birth: body.dateOfBirth,
          vehicle_make: body.vehicleMake,
          vehicle_model: body.vehicleModel,
          vehicle_year: body.vehicleYear,
          vin: body.vin,
          current_insurer: body.currentInsurer,
          phone: body.phone,
          email: body.email,
          created_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {
      console.error('Supabase error:', error)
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
