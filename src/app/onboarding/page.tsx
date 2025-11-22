'use client'

import { useEvmAddress } from '@coinbase/cdp-hooks'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Providers from '@/components/Providers'

function OnboardingContent() {
  const { evmAddress } = useEvmAddress()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const selectRole = async (role: 'farmer' | 'tester') => {
    setLoading(true)
    try {
      await fetch('/api/user/role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ walletAddress: evmAddress, role })
      })
      router.push('/') // Back to dashboard
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-2xl font-bold mb-6">Welcome to Coffee Hypercerts</h1>
        <p className="text-gray-600 mb-8">Please select your role to continue:</p>
        
        <div className="space-y-4">
          <button
            onClick={() => selectRole('farmer')}
            disabled={loading}
            className="w-full p-4 border-2 border-blue-100 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
          >
            <div className="text-left">
              <h3 className="font-semibold text-lg">I am a Farmer</h3>
              <p className="text-sm text-gray-500">I produce coffee and want to issue certificates.</p>
            </div>
            <span className="text-2xl group-hover:scale-110 transition-transform">👨‍🌾</span>
          </button>

          <button
            onClick={() => selectRole('tester')}
            disabled={loading}
            className="w-full p-4 border-2 border-green-100 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all flex items-center justify-between group"
          >
            <div className="text-left">
              <h3 className="font-semibold text-lg">I am a Tester</h3>
              <p className="text-sm text-gray-500">I want to explore the platform.</p>
            </div>
            <span className="text-2xl group-hover:scale-110 transition-transform">🧪</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <Providers>
      <OnboardingContent />
    </Providers>
  )
}

