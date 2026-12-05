'use client'

import { useActionState } from 'react'
import { saveCompanyInformation } from '@/app/actions/onboarding'
import {
  ChoiceCardGroup,
  DocumentUploadField,
  SelectField,
  TextField,
  YES_NO_OPTIONS,
} from '@/components/onboarding/form-fields'
import { StepCard } from '@/components/onboarding/step-card'
import { useStepForm } from '@/components/onboarding/use-step-form'
import { initialApplicationFormState } from '@/lib/application-state'
import {
  COMPANY_TYPES,
  type CompanyInformation,
  EMPTY_COMPANY_INFORMATION,
  validateCompanyInformation,
} from '@/lib/onboarding'

type CompanyInformationCardProps = {
  applicationId: string
  initialDeclarationPathname: string
  initialDeclarationPreviewUrl?: string
}

export function CompanyInformationCard({
  applicationId,
  initialDeclarationPathname,
  initialDeclarationPreviewUrl,
}: CompanyInformationCardProps) {
  const [state, formAction, isPending] = useActionState(
    saveCompanyInformation,
    initialApplicationFormState,
  )
  const { values, setField, touchField, errorFor, isValid } = useStepForm(
    { ...EMPTY_COMPANY_INFORMATION, declarationPathname: initialDeclarationPathname },
    validateCompanyInformation,
  )

  return (
    <StepCard
      applicationId={applicationId}
      stepNumber={4}
      title="Company information"
      action={formAction}
      state={state}
      isPending={isPending}
      isValid={isValid}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <SelectField
          id="companyType"
          name="companyType"
          label="Company Type"
          placeholder="Select company type"
          options={COMPANY_TYPES}
          value={values.companyType}
          error={errorFor('companyType')}
          onChange={(value) => setField('companyType', value)}
          onBlur={() => touchField('companyType')}
        />

        <TextField
          id="cin"
          name="cin"
          label="CIN (Corporate Identity Number)"
          placeholder="Enter CIN"
          value={values.cin}
          onChange={(event) => setField('cin', event.target.value.toUpperCase())}
          onBlur={() => touchField('cin')}
          error={errorFor('cin')}
        />

        <TextField
          id="companyName"
          name="companyName"
          label="Company Name"
          placeholder="Enter Company Name"
          value={values.companyName}
          onChange={(event) => setField('companyName', event.target.value)}
          onBlur={() => touchField('companyName')}
          error={errorFor('companyName')}
        />

        <TextField
          id="companyEmail"
          name="companyEmail"
          label="Company Email ID"
          placeholder="Enter Company Email ID"
          type="email"
          autoComplete="email"
          value={values.companyEmail}
          onChange={(event) => setField('companyEmail', event.target.value)}
          onBlur={() => touchField('companyEmail')}
          error={errorFor('companyEmail')}
        />

        <div className="md:col-span-2">
          <TextField
            id="registeredAddress"
            name="registeredAddress"
            label="Registered Address"
            placeholder="Enter Registered Address"
            value={values.registeredAddress}
            onChange={(event) => setField('registeredAddress', event.target.value)}
            onBlur={() => touchField('registeredAddress')}
            error={errorFor('registeredAddress')}
          />
        </div>

        <div className="md:col-span-2">
          <TextField
            id="communicationAddress"
            name="communicationAddress"
            label="Communication Address"
            placeholder="Enter Communication Address"
            value={values.communicationAddress}
            onChange={(event) => setField('communicationAddress', event.target.value)}
            onBlur={() => touchField('communicationAddress')}
            error={errorFor('communicationAddress')}
          />
        </div>

        <ChoiceCardGroup
          legend="GSTIN"
          name="hasGstin"
          options={YES_NO_OPTIONS}
          value={values.hasGstin}
          error={errorFor('hasGstin')}
          onChange={(value) => setField('hasGstin', value)}
          onBlur={() => touchField('hasGstin')}
        />

        <TextField
          id="companyPan"
          name="companyPan"
          label="Company PAN"
          placeholder="Type Your Company PAN Number"
          maxLength={10}
          value={values.companyPan}
          onChange={(event) => setField('companyPan', event.target.value.toUpperCase())}
          onBlur={() => touchField('companyPan')}
          error={errorFor('companyPan')}
        />

        {values.hasGstin === 'yes' && (
          <div className="md:col-span-2">
            <TextField
              id="gstin"
              name="gstin"
              label="GSTIN Number"
              placeholder="Enter 15-character GSTIN"
              maxLength={15}
              value={values.gstin}
              onChange={(event) => setField('gstin', event.target.value.toUpperCase())}
              onBlur={() => touchField('gstin')}
              error={errorFor('gstin')}
            />
          </div>
        )}

        {values.hasGstin === 'no' && (
          <div className="flex flex-col gap-4 rounded-xl border border-border p-4 md:col-span-2 md:p-6">
            <DocumentUploadField
              applicationId={applicationId}
              documentKey="declaration"
              name="declarationPathname"
              label="Upload Declaration (If No GSTIN)"
              value={values.declarationPathname}
              initialPreviewUrl={initialDeclarationPreviewUrl}
              error={errorFor('declarationPathname')}
              onUploaded={(pathname) => {
                setField('declarationPathname', pathname)
                touchField('declarationPathname')
              }}
            />
            <p className="text-sm text-muted-foreground">
              Don&apos;t have a declaration?{' '}
              <a
                href="/documents/no-gstin-declaration.txt"
                download
                className="font-medium text-brand underline underline-offset-4"
              >
                Download Now
              </a>
            </p>
          </div>
        )}

        <div className="md:col-span-2">
          <TextField
            id="udyamNumber"
            name="udyamNumber"
            label="Udyam Aadhaar Number"
            placeholder="Enter Udyam Aadhaar Number"
            maxLength={19}
            value={values.udyamNumber}
            onChange={(event) => setField('udyamNumber', event.target.value.toUpperCase())}
            onBlur={() => touchField('udyamNumber')}
            error={errorFor('udyamNumber')}
          />
        </div>
      </div>
    </StepCard>
  )
}
