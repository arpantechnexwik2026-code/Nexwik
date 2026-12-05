'use client'

import { useActionState } from 'react'
import { saveKycDocuments } from '@/app/actions/onboarding'
import { DocumentUploadField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { initialApplicationFormState } from '@/lib/application-state'
import {
  KYC_DOCUMENT_KEYS,
  type KycDocuments,
  type UploadDocumentKey,
  UPLOAD_DOCUMENT_LABELS,
  validateKycDocuments,
} from '@/lib/onboarding'

type KycDocumentsCardProps = {
  applicationId: string
  initialValues: KycDocuments
  initialPreviewUrls: Partial<Record<UploadDocumentKey, string>>
}

export function KycDocumentsCard({ applicationId, initialValues, initialPreviewUrls }: KycDocumentsCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveKycDocuments,
    initialApplicationFormState,
  )
  const { values, setField, touchField, errorFor, isValid } = useStepForm<KycDocuments>(
    initialValues,
    validateKycDocuments,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={8}
      title="Document for KYC verification"
      submitLabel="Submit Application"
      action={formAction}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {KYC_DOCUMENT_KEYS.map((key) => (
          <div key={key} className="rounded-xl border border-border p-4 md:p-6">
            <DocumentUploadField
              applicationId={applicationId}
              documentKey={key}
              name={`${key}Pathname`}
              label={UPLOAD_DOCUMENT_LABELS[key]}
              value={values[key]}
              initialPreviewUrl={initialPreviewUrls[key]}
              error={errorFor(key)}
              onUploaded={(pathname) => {
                setField(key, pathname)
                touchField(key)
              }}
            />
          </div>
        ))}
      </div>
    </StepCard>
  )
}
