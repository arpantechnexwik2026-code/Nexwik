'use client'

import { useActionState, useState } from 'react'
import { saveAgreement } from '@/app/actions/onboarding'
import { DocumentUploadField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { initialApplicationFormState } from '@/lib/application-state'
import type { UploadDocumentKey } from '@/lib/onboarding'

type AgreementDocumentCardProps = {
  applicationId: string
  initialValue: string
  initialPreviewUrls: Partial<Record<UploadDocumentKey, string>>
}

export function AgreementDocumentCard({ applicationId, initialValue, initialPreviewUrls }: AgreementDocumentCardProps) {
  const [state, formAction, isPending] = useActionState(saveAgreement, initialApplicationFormState)
  const [value, setValue] = useState(initialValue)

  return (
    <StepCard applicationId={applicationId} stepNumber={10} title="Upload Agreement" submitLabel="Next Step" action={formAction} state={state} isPending={isPending} isValid={Boolean(value)}>
      <DocumentUploadField applicationId={applicationId} documentKey="agreement" name="agreementPathname" label="Signed agreement" uploadLabel="Upload Agreement" value={value} initialPreviewUrl={initialPreviewUrls.agreement} onUploaded={setValue} />
    </StepCard>
  )
}
