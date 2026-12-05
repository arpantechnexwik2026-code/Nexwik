'use client'

import { useActionState } from 'react'
import { resendVerification } from '@/app/actions/application'
import { FormMessage } from '@/components/form-message'
import { PendingFormOverlay } from '@/components/loading-overlay'
import { Button } from '@/components/ui/button'
import { initialApplicationFormState } from '@/lib/application-state'

type VerifyEmailCardProps = {
  applicationId: string
  maskedEmail: string
}

export function VerifyEmailCard({ applicationId, maskedEmail }: VerifyEmailCardProps) {
  const [state, formAction, isPending] = useActionState(
    resendVerification,
    initialApplicationFormState,
  )

  return (
    <section
      aria-labelledby="verify-email-title"
      className="flex flex-col gap-6 rounded-2xl bg-card p-6 shadow-sm md:p-10"
    >
      <h2 id="verify-email-title" className="text-xl font-semibold text-foreground md:text-2xl">
        Step 1 : Verify your email address
      </h2>

      <p className="leading-relaxed text-muted-foreground">
        We sent a verification link to{' '}
        <span className="font-medium text-foreground">{maskedEmail}</span>. Open the link in that
        email to continue to Account preferences. The link expires in 24 hours.
      </p>

      <form action={formAction} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PendingFormOverlay />
        <input type="hidden" name="applicationId" value={applicationId} />
        <FormMessage state={state} />
        <Button type="submit" variant="outline" disabled={isPending} className="h-11 px-6 sm:ml-auto">
          {isPending ? 'Sending...' : 'Resend verification email'}
        </Button>
      </form>
    </section>
  )
}
