import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { walletAddress } = await request.json()

    if (!walletAddress) {
      return NextResponse.json({ error: 'Wallet address required' }, { status: 400 })
    }

    const supabase = await createClient()
    if (!supabase) {
        return NextResponse.json({ error: 'Supabase client not initialized' }, { status: 500 })
    }

    // Check if user exists
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('wallet_address', walletAddress)
      .single()

    if (existingUser) {
      return NextResponse.json({ 
        user: existingUser, 
        isNew: false,
        needsRole: !existingUser.role 
      })
    }

    // Create new user
    const { data: newUser, error: insertError } = await supabase
      .from('users')
      .insert([{ wallet_address: walletAddress }])
      .select()
      .single()

    if (insertError) {
      console.error('Error creating user:', insertError)
      return NextResponse.json({ error: 'Failed to create user' }, { status: 500 })
    }

    return NextResponse.json({ 
      user: newUser, 
      isNew: true,
      needsRole: true 
    })

  } catch (error) {
    console.error('Sync error:', error)
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 })
  }
}

