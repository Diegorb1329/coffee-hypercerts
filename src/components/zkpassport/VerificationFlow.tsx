'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ZKPassport } from '@zkpassport/sdk'

export default function VerificationFlow() {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'requesting' | 'received' | 'generating' | 'verifying' | 'success' | 'error'>('idle')
  const [qrUrl, setQrUrl] = useState<string>('')
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const init = async () => {
      try {
        const zk = new ZKPassport(process.env.NEXT_PUBLIC_ZKPASSPORT_DOMAIN || window.location.hostname)

        const queryBuilder = await zk.request({
          name: 'Coffee Hypercerts',
          logo: 'https://avatars.githubusercontent.com/u/1?v=4',
          purpose: 'Verify that you are a real human',
          scope: 'proof-of-humanity',
        })

        const { url, onRequestReceived, onGeneratingProof, onResult, onReject, onError } = queryBuilder.done()

        setQrUrl(url)
        setStatus('requesting')

        onRequestReceived(() => setStatus('received'))
        onGeneratingProof(() => setStatus('generating'))

        onResult(async ({ uniqueIdentifier, verified }) => {
          if (verified) {
            setStatus('verifying')
            try {
              await fetch('/api/zkpassport/verify', {
                method: 'POST',
                body: JSON.stringify({ uniqueIdentifier, verified }),
              })
              setStatus('success')
              setTimeout(() => router.push('/dashboard'), 2000)
            } catch {
              setStatus('error')
              setError('Failed to store verification')
            }
          } else {
            setStatus('error')
            setError('Verification failed')
          }
        })

        onReject(() => {
          setStatus('error')
          setError('User rejected request')
        })

        onError((err) => {
          setStatus('error')
          setError(err)
        })
      } catch (err) {
        setStatus('error')
        setError('Initialization failed')
      }
    }

    init()
  }, [router])

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md dark:bg-gray-800 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">ZKPassport Verification</h2>
      
      {status === 'requesting' && qrUrl && (
        <div className="space-y-4 text-center">
          <p>Scan to verify humanity:</p>
          <a href={qrUrl} target="_blank" rel="noreferrer" className="text-blue-500 underline break-all">
            {qrUrl}
          </a>
        </div>
      )}

      {status === 'received' && <p>Check your phone...</p>}
      {status === 'generating' && <p>Generating proof...</p>}
      {status === 'success' && <p className="text-green-500">Verified successfully!</p>}
      {status === 'error' && <p className="text-red-500">Error: {error}</p>}
    </div>
  )
}

