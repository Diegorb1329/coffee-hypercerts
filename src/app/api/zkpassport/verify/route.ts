import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { uniqueIdentifier, verified } = await request.json()
    if (!verified) return NextResponse.json({ error: 'Not verified' }, { status: 400 })

    const supabase = await createClient()
    if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 500 })

    // Ideally we get the wallet address from the session/cookie here
    // For MVP we might need to pass it or store it in a cookie during login
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}

