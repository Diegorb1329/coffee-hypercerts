import { ZKPassport } from '@zkpassport/sdk'

export function createZKPassportInstance(domain?: string) {
  return new ZKPassport(domain || process.env.NEXT_PUBLIC_ZKPASSPORT_DOMAIN || 'localhost:3000')
}

export async function createProofOfHumanityRequest(zkPassport: ZKPassport) {
  const queryBuilder = await zkPassport.request({
    name: 'Coffee Hypercerts',
    logo: 'https://avatars.githubusercontent.com/u/1?v=4', // Placeholder
    purpose: 'Verify that you are a real human to access the Coffee Hypercerts platform',
    scope: 'proof-of-humanity',
  })

  return queryBuilder.done()
}

