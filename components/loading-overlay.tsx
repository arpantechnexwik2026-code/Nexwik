'use client'

import { useLinkStatus } from 'next/link'
import { useFormStatus } from 'react-dom'
import { createPortal } from 'react-dom'

function LoadingOverlay() {
  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/15 px-6 text-foreground backdrop-blur-sm"
    >
      <div className="flex w-full max-w-xs flex-col items-center gap-4 rounded-3xl border border-card/70 bg-card/75 px-8 py-8 text-center shadow-2xl backdrop-blur-xl">
        <span
          aria-hidden="true"
          className="h-11 w-11 animate-spin rounded-full border-4 border-brand/20 border-t-brand motion-reduce:animate-none"
        />
        <div className="flex flex-col gap-1">
          <p className="text-base font-semibold">Just a moment</p>
          <p className="text-sm text-muted-foreground">Your page is loading</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function PendingFormOverlay() {
  const { pending } = useFormStatus()
  return pending ? <LoadingOverlay /> : null
}

export function PendingLinkOverlay() {
  const { pending } = useLinkStatus()
  return pending ? <LoadingOverlay /> : null
}
