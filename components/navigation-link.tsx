'use client'

import NextLink from 'next/link'
import type { ComponentProps } from 'react'
import { PendingLinkOverlay } from '@/components/loading-overlay'

export default function NavigationLink({ children, ...props }: ComponentProps<typeof NextLink>) {
  return (
    <NextLink {...props}>
      {children}
      <PendingLinkOverlay />
    </NextLink>
  )
}
