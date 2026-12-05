'use client'

import { useId, type ReactNode } from 'react'
import { FormMessage } from '@/components/form-message'
import { PendingFormOverlay } from '@/components/loading-overlay'
import { Button } from '@/components/ui/button'
import type { ApplicationFormState } from '@/lib/application-state'

type StepCardProps = {
  applicationId: string
  stepNumber: number
  title: string
  submitLabel?: string
  action: (formData: FormData) => void
  previousAction?: (formData: FormData) => void | Promise<void>
  trialAction?: (formData: FormData) => void | Promise<void>
  state: ApplicationFormState
  isPending: boolean
  isValid: boolean
  children: ReactNode
}

export function StepCard({
  applicationId,
  stepNumber,
  title,
  submitLabel = 'Next Step',
  action,
  previousAction,
  trialAction,
  state,
  isPending,
  isValid,
  children,
}: StepCardProps) {
  const titleId = useId()

  return (
    <form action={action} className="flex flex-col gap-6">
      <PendingFormOverlay />
      <input type="hidden" name="applicationId" value={applicationId} />

      <section
        aria-labelledby={titleId}
        className="flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-sm md:p-10"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <h2 id={titleId} className="text-xl font-semibold text-foreground md:text-2xl">
            {`Step ${stepNumber} : ${title}`}
          </h2>
          <p className="text-sm text-muted-foreground">
            Note<span className="text-destructive">*</span> : All fields in this form are mandatory.
          </p>
        </div>

        {children}
      </section>

      <div className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-sm sm:flex-row sm:items-center">
        <FormMessage state={state} />
        <div className="flex gap-3 sm:ml-auto">
          {previousAction && (
            <Button
              type="submit"
              variant="outline"
              formAction={previousAction}
              formNoValidate
              disabled={isPending}
              className="h-11 px-8"
            >
              Previous
            </Button>
          )}
          {trialAction && (
            <Button
              type="submit"
              variant="outline"
              formAction={trialAction}
              formNoValidate
              disabled={isPending}
              className="h-11 px-8"
            >
              Trial
            </Button>
          )}
          <Button type="submit" disabled={!isValid || isPending} className="h-11 px-8">
            {isPending ? 'Saving...' : submitLabel}
          </Button>
        </div>
      </div>
    </form>
  )
}
