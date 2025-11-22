'use client'

import { useEvmAddress } from '@coinbase/cdp-hooks'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function UserSync() {
  const { evmAddress } = useEvmAddress()
  const router = useRouter()

  useEffect(() => {
    if (evmAddress) {
      // Sync user with database
      fetch('/api/user/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress: evmAddress })
      })
      .then(res => res.json())
      .then(data => {
        if (data.needsRole) {
          router.push('/onboarding')
        }
      })
      .catch(err => console.error('Sync failed', err))
    }
  }, [evmAddress, router])

  return null // Headless component
}

