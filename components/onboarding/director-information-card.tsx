'use client'

import { useActionState } from 'react'
import { saveDirectorInformation } from '@/app/actions/onboarding'
import { SelectField, TextAreaField, TextField } from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { initialApplicationFormState } from '@/lib/application-state'
import {
  DIRECTOR_DESIGNATIONS,
  type DirectorInformation,
  EMPTY_DIRECTOR_INFORMATION,
  validateDirectorInformation,
} from '@/lib/onboarding'

type DirectorInformationCardProps = {
  applicationId: string
}

export function DirectorInformationCard({ applicationId }: DirectorInformationCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveDirectorInformation,
    initialApplicationFormState,
  )
  const { values, setField, touchField, errorFor, isValid } = useStepForm(
    EMPTY_DIRECTOR_INFORMATION,
    validateDirectorInformation,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={5}
      title="Director's information"
      action={formAction}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          id="directorFullName"
          name="fullName"
          label="Director Full Name"
          placeholder="Enter Director's Full Name"
          value={values.fullName}
          onChange={(event) => setField('fullName', event.target.value)}
          onBlur={() => touchField('fullName')}
          error={errorFor('fullName')}
        />

        <SelectField
          id="designation"
          name="designation"
          label="Designation"
          placeholder="Select designation"
          options={DIRECTOR_DESIGNATIONS}
          value={values.designation}
          error={errorFor('designation')}
          onChange={(value) => setField('designation', value)}
          onBlur={() => touchField('designation')}
        />

        <TextField
          id="din"
          name="din"
          label="DIN (Director Identification Number)"
          placeholder="Enter 8-digit DIN"
          inputMode="numeric"
          maxLength={8}
          value={values.din}
          onChange={(event) => setField('din', event.target.value.replace(/\D/g, ''))}
          onBlur={() => touchField('din')}
          error={errorFor('din')}
        />

        <TextField
          id="directorPan"
          name="pan"
          label="PAN"
          placeholder="Enter Director's PAN"
          maxLength={10}
          value={values.pan}
          onChange={(event) => setField('pan', event.target.value.toUpperCase())}
          onBlur={() => touchField('pan')}
          error={errorFor('pan')}
        />

        <TextField
          id="directorDateOfBirth"
          name="dateOfBirth"
          label="Date Of Birth"
          type="date"
          value={values.dateOfBirth}
          onChange={(event) => setField('dateOfBirth', event.target.value)}
          onBlur={() => touchField('dateOfBirth')}
          error={errorFor('dateOfBirth')}
        />

        <TextField
          id="directorMobile"
          name="mobileNumber"
          label="Mobile Number"
          placeholder="Enter Mobile Number"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          value={values.mobileNumber}
          onChange={(event) =>
            setField('mobileNumber', event.target.value.replace(/\D/g, '').slice(0, 10))
          }
          onBlur={() => touchField('mobileNumber')}
          error={errorFor('mobileNumber')}
        />

        <TextField
          id="directorEmail"
          name="email"
          label="Email ID"
          placeholder="Enter Email ID"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => setField('email', event.target.value)}
          onBlur={() => touchField('email')}
          error={errorFor('email')}
        />

        <div className="md:col-span-2">
          <TextAreaField
            id="residentialAddress"
            name="residentialAddress"
            label="Residential Address"
            placeholder="Enter Residential Address"
            rows={3}
            value={values.residentialAddress}
            onChange={(event) => setField('residentialAddress', event.target.value)}
            onBlur={() => touchField('residentialAddress')}
            error={errorFor('residentialAddress')}
          />
        </div>
      </div>
    </StepCard>
  )
}
