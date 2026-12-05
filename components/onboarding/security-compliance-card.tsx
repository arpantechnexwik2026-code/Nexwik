'use client'

import { useActionState } from 'react'
import { saveSecurityCompliance } from '@/app/actions/onboarding'
import { ChoiceCardGroup, YES_NO_OPTIONS } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { initialApplicationFormState } from '@/lib/application-state'
import { EMPTY_SECURITY_COMPLIANCE, validateSecurityCompliance } from '@/lib/onboarding'

type SecurityComplianceCardProps = {
  applicationId: string
}

const QUESTIONS = [
  {
    field: 'pepDeclaration',
    legend: 'Is any director, shareholder or beneficial owner a Politically Exposed Person (PEP)?',
  },
  {
    field: 'sanctionsDeclaration',
    legend: 'Is the company or any of its directors listed on a sanctions or watchlist?',
  },
  {
    field: 'legalProceedings',
    legend: 'Are there any pending legal proceedings or regulatory actions against the company or its directors?',
  },
] as const

export function SecurityComplianceCard({ applicationId }: SecurityComplianceCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveSecurityCompliance,
    initialApplicationFormState,
  )
  const { values, setField, touchField, errorFor, isValid } = useStepForm(
    EMPTY_SECURITY_COMPLIANCE,
    validateSecurityCompliance,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={6}
      title="Security & compliance"
      action={formAction}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="flex flex-col gap-8">
        {QUESTIONS.map(({ field, legend }) => (
          <ChoiceCardGroup
            key={field}
            legend={legend}
            name={field}
            options={YES_NO_OPTIONS}
            value={values[field]}
            error={errorFor(field)}
            onChange={(value) => setField(field, value)}
            onBlur={() => touchField(field)}
          />
        ))}

        <div className="flex flex-col gap-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground">
            <input
              type="checkbox"
              name="consent"
              value="true"
              checked={values.consent}
              onChange={(event) => setField('consent', event.target.checked)}
              onBlur={() => touchField('consent')}
              aria-describedby={errorFor('consent') ? 'consent-error' : undefined}
              className="mt-0.5 size-4 shrink-0 accent-brand"
            />
            I confirm that the information provided is accurate and I consent to KYC verification.
          </label>
          {errorFor('consent') && (
            <p id="consent-error" className="text-sm text-destructive">
              {errorFor('consent')}
            </p>
          )}
        </div>
      </div>
    </StepCard>
  )
}
