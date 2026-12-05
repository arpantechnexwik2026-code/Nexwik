import { type NextRequest, NextResponse } from 'next/server'
import { consumeVerificationToken } from '@/lib/verification'

const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token') ?? ''
  const invalidLinkUrl = new URL('/signup?verification=invalid', request.url)

  if (!TOKEN_PATTERN.test(token)) {
    return NextResponse.redirect(invalidLinkUrl)
  }

  try {
    const applicationId = await consumeVerificationToken(token)

    if (!applicationId) {
      return NextResponse.redirect(invalidLinkUrl)
    }

    return NextResponse.redirect(new URL(`/application/${applicationId}`, request.url))
  } catch (caughtError) {
    console.error('Failed to verify email', caughtError)
    return NextResponse.redirect(invalidLinkUrl)
  }
}
