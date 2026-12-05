'use client'

import { useActionState } from 'react'
import {
  returnToAccountPreference,
  saveBasicInformation,
  skipBasicInformation,
} from '@/app/actions/onboarding'
import { ChoiceCardGroup, TextField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { Button } from '@/components/ui/button'
import { initialApplicationFormState } from '@/lib/application-state'
import {
  type BasicInformation,
  EMPTY_BASIC_INFORMATION,
  GENDERS,
  validateBasicInformation,
} from '@/lib/onboarding'

const GENDER_OPTIONS = GENDERS.map((gender) => ({ value: gender, label: gender }))

type BasicInformationCardProps = {
  applicationId: string
}

export function BasicInformationCard({ applicationId }: BasicInformationCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveBasicInformation,
    initialApplicationFormState,
  )
  const { values, errors, setField, touchField, errorFor, isValid } = useStepForm(
    EMPTY_BASIC_INFORMATION,
    validateBasicInformation,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={3}
      title="Basic information"
      action={formAction}
      previousAction={returnToAccountPreference}
      trialAction={skipBasicInformation}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          id="fullName"
          name="fullName"
          label="Full Name (authorized)"
          placeholder="Enter Your Full Name"
          autoComplete="name"
          value={values.fullName}
          onChange={(event) => setField('fullName', event.target.value)}
          onBlur={() => touchField('fullName')}
          error={errorFor('fullName')}
        />

        <div className="flex items-end gap-3">
          <div className="min-w-0 flex-1">
            <TextField
              id="phoneNumber"
              name="phoneNumber"
              label="Phone Number"
              placeholder="Enter Your Phone Number"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={values.phoneNumber}
              onChange={(event) =>
                setField('phoneNumber', event.target.value.replace(/\D/g, '').slice(0, 10))
              }
              onBlur={() => touchField('phoneNumber')}
              error={errorFor('phoneNumber')}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            disabled={Boolean(errors.phoneNumber)}
            className="h-11 shrink-0 px-5"
          >
            Verify
          </Button>
        </div>

        <ChoiceCardGroup
          legend="Gender"
          name="gender"
          options={GENDER_OPTIONS}
          value={values.gender}
          error={errorFor('gender')}
          onChange={(value) => setField('gender', value)}
          onBlur={() => touchField('gender')}
        />

        <TextField
          id="dateOfBirth"
          name="dateOfBirth"
          label="Date Of Birth"
          type="date"
          value={values.dateOfBirth}
          onChange={(event) => setField('dateOfBirth', event.target.value)}
          onBlur={() => touchField('dateOfBirth')}
          error={errorFor('dateOfBirth')}
        />

        <div className="md:col-span-2">
          <TextField
            id="addressLine1"
            name="addressLine1"
            label="Address Line 1"
            placeholder="Enter Your Address"
            autoComplete="address-line1"
            value={values.addressLine1}
            onChange={(event) => setField('addressLine1', event.target.value)}
            onBlur={() => touchField('addressLine1')}
            error={errorFor('addressLine1')}
          />
        </div>

        <div className="md:col-span-2">
          <TextField
            id="addressLine2"
            name="addressLine2"
            label="Address Line 2"
            placeholder="Enter Your Address"
            autoComplete="address-line2"
            value={values.addressLine2}
            onChange={(event) => setField('addressLine2', event.target.value)}
            onBlur={() => touchField('addressLine2')}
            error={errorFor('addressLine2')}
          />
        </div>
      </div>
    </StepCard>
  )
}
