'use client'

import { Plus } from 'lucide-react'
import { useActionState } from 'react'
import { continueApplication } from '@/app/actions/application'
import { FormMessage } from '@/components/form-message'
import { PendingFormOverlay } from '@/components/loading-overlay'
import { LabeledInput } from '@/components/labeled-input'
import { Button } from '@/components/ui/button'
import { initialApplicationFormState } from '@/lib/application-state'

export function ContinueApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    continueApplication,
    initialApplicationFormState,
  )

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <PendingFormOverlay />
      <LabeledInput
        id="continue-application-id"
        name="applicationId"
        label="Application ID"
        icon={Plus}
        placeholder="e.g., TXR00000000000"
        autoCapitalize="characters"
        spellCheck={false}
        required
      />
      <Button type="submit" disabled={isPending} className="h-11 w-full">
        {isPending ? 'Checking...' : 'Continue Application'}
      </Button>
      <FormMessage state={state} />
    </form>
  )
}
