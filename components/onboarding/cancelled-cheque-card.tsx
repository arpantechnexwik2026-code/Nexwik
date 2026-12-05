'use client'

import { useActionState, useState } from 'react'
import { saveCancelledCheque } from '@/app/actions/onboarding'
import { DocumentUploadField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { initialApplicationFormState } from '@/lib/application-state'
import type { UploadDocumentKey } from '@/lib/onboarding'

type CancelledChequeCardProps = {
  applicationId: string
  initialValue: string
  initialPreviewUrls: Partial<Record<UploadDocumentKey, string>>
}

export function CancelledChequeCard({ applicationId, initialValue, initialPreviewUrls }: CancelledChequeCardProps) {
  const [state, formAction, isPending] = useActionState(saveCancelledCheque, initialApplicationFormState)
  const [value, setValue] = useState(initialValue)

  return (
    <StepCard applicationId={applicationId} stepNumber={9} title="Upload Cancelled Cheque" submitLabel="Next Step" action={formAction} state={state} isPending={isPending} isValid={Boolean(value)}>
      <DocumentUploadField applicationId={applicationId} documentKey="cancelledCheque" name="cancelledChequePathname" label="Cancelled cheque" uploadLabel="Upload Cancel Check" value={value} initialPreviewUrl={initialPreviewUrls.cancelledCheque} onUploaded={setValue} />
    </StepCard>
  )
}
