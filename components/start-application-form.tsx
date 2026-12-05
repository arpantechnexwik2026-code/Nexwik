'use client'

import { Mail } from 'lucide-react'
import { useActionState } from 'react'
import { startApplication } from '@/app/actions/application'
import { FormMessage } from '@/components/form-message'
import { PendingFormOverlay } from '@/components/loading-overlay'
import { LabeledInput } from '@/components/labeled-input'
import { Button } from '@/components/ui/button'
import { initialApplicationFormState } from '@/lib/application-state'

export function StartApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    startApplication,
    initialApplicationFormState,
  )

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <PendingFormOverlay />
      <LabeledInput
        id="start-email"
        name="email"
        type="email"
        label="Email Address"
        icon={Mail}
        placeholder="you@example.com"
        autoComplete="email"
        required
      />
      <Button
        type="submit"
        disabled={isPending}
        className="h-11 w-full border-0 bg-linear-to-r from-accent-teal to-brand text-white hover:opacity-90"
      >
        {isPending ? 'Starting...' : 'Start Application'}
      </Button>
      <FormMessage state={state} />
    </form>
  )
}
