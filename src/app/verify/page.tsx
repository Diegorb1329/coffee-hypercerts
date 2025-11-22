'use client'

import VerificationFlow from '@/components/zkpassport/VerificationFlow'
import Providers from '@/components/Providers'

export default function VerifyPage() {
  return (
    <Providers>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black">
        <VerificationFlow />
      </div>
    </Providers>
  )
}

