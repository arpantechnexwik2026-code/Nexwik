'use client'

import { useActionState } from 'react'
import { saveBusinessDetails } from '@/app/actions/onboarding'
import { SelectField, TextAreaField, TextField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { initialApplicationFormState } from '@/lib/application-state'
import {
  BUSINESS_NATURES,
  type BusinessDetails,
  EMPLOYEE_COUNTS,
  EMPTY_BUSINESS_DETAILS,
  EXPECTED_MONTHLY_VOLUMES,
  validateBusinessDetails,
} from '@/lib/onboarding'

type BusinessDetailsCardProps = {
  applicationId: string
}

export function BusinessDetailsCard({ applicationId }: BusinessDetailsCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveBusinessDetails,
    initialApplicationFormState,
  )
  const { values, setField, touchField, errorFor, isValid } = useStepForm<BusinessDetails>(
    EMPTY_BUSINESS_DETAILS,
    validateBusinessDetails,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={7}
      title="Business details"
      action={formAction}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <SelectField
          id="natureOfBusiness"
          name="natureOfBusiness"
          label="Nature of Business"
          placeholder="Select nature of business"
          options={BUSINESS_NATURES}
          value={values.natureOfBusiness}
          error={errorFor('natureOfBusiness')}
          onChange={(value) => setField('natureOfBusiness', value)}
          onBlur={() => touchField('natureOfBusiness')}
        />

        <TextField
          id="websiteUrl"
          name="websiteUrl"
          label="Website URL"
          placeholder="https://example.com"
          type="url"
          autoComplete="url"
          value={values.websiteUrl}
          onChange={(event) => setField('websiteUrl', event.target.value)}
          onBlur={() => touchField('websiteUrl')}
          error={errorFor('websiteUrl')}
        />

        <TextField
          id="dateOfIncorporation"
          name="dateOfIncorporation"
          label="Date Of Incorporation"
          type="date"
          value={values.dateOfIncorporation}
          onChange={(event) => setField('dateOfIncorporation', event.target.value)}
          onBlur={() => touchField('dateOfIncorporation')}
          error={errorFor('dateOfIncorporation')}
        />

        <SelectField
          id="expectedMonthlyVolume"
          name="expectedMonthlyVolume"
          label="Expected Monthly Transaction Volume"
          placeholder="Select expected volume"
          options={EXPECTED_MONTHLY_VOLUMES}
          value={values.expectedMonthlyVolume}
          error={errorFor('expectedMonthlyVolume')}
          onChange={(value) => setField('expectedMonthlyVolume', value)}
          onBlur={() => touchField('expectedMonthlyVolume')}
        />

        <SelectField
          id="employeeCount"
          name="employeeCount"
          label="Number Of Employees"
          placeholder="Select employee count"
          options={EMPLOYEE_COUNTS}
          value={values.employeeCount}
          error={errorFor('employeeCount')}
          onChange={(value) => setField('employeeCount', value)}
          onBlur={() => touchField('employeeCount')}
        />

        <div className="md:col-span-2">
          <TextAreaField
            id="businessDescription"
            name="businessDescription"
            label="Business Description"
            placeholder="Describe what your business does, who your customers are and how you earn revenue"
            maxLength={500}
            rows={5}
            value={values.businessDescription}
            onChange={(event) => setField('businessDescription', event.target.value)}
            onBlur={() => touchField('businessDescription')}
            error={errorFor('businessDescription')}
          />
        </div>
      </div>
    </StepCard>
  )
}
