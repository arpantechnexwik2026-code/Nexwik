import { headers } from 'next/headers'

export async function getRequestOrigin() {
  const requestHeaders = await headers()
  const host =
    requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host') ?? 'localhost:3000'
  const isLocalHost = host.startsWith('localhost') || host.startsWith('127.0.0.1')
  const protocol = isLocalHost ? 'http' : (requestHeaders.get('x-forwarded-proto') ?? 'https')

  return `${protocol}://${host}`
}
