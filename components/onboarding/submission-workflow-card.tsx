'use client'

import { useActionState } from 'react'
import { advanceSubmissionWorkflow } from '@/app/actions/onboarding'
import { StepCard } from '@/components/onboarding/step-card'
import { initialApplicationFormState } from '@/lib/application-state'

type SubmissionWorkflowCardProps = {
  applicationId: string
  stepNumber: number
  title: 'BR' | 'Declaration' | 'Agreement' | 'Review' | 'Final Submit'
}

const DESCRIPTIONS: Record<SubmissionWorkflowCardProps['title'], string> = {
  BR: 'Complete the BR step to continue your application review.',
  Declaration: 'Review and confirm the required declaration before continuing.',
  Agreement: 'Review the agreement details before continuing to the final review.',
  Review: 'Review your application details and documents before final submission.',
  'Final Submit': 'Confirm that your application is complete and ready to submit.',
}

export function SubmissionWorkflowCard({ applicationId, stepNumber, title }: SubmissionWorkflowCardProps) {
  const [state, formAction, isPending] = useActionState(
    advanceSubmissionWorkflow,
    initialApplicationFormState,
  )
  const isFinalStep = title === 'Final Submit'

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={stepNumber}
      title={title}
      submitLabel={isFinalStep ? 'Submit Application' : 'Next Step'}
      action={formAction}
      state={state}
      isPending={isPending}
      isValid
    >
      <input type="hidden" name="workflowStep" value={stepNumber} />
      <p className="leading-relaxed text-muted-foreground">{DESCRIPTIONS[title]}</p>
    </StepCard>
  )
}
