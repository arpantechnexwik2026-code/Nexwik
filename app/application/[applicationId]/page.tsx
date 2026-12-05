import { notFound } from 'next/navigation'
import { AccountPreferenceCard } from '@/components/account-preference-card'
import { ApplicationStepContent } from '@/components/application-step-content'
import { OnboardingShell } from '@/components/onboarding-shell'
import { VerifyEmailCard } from '@/components/verify-email-card'
import { maskEmail } from '@/lib/application-state'
import { getApplicationsCollection } from '@/lib/db'

const APPLICATION_ID_PATTERN = /^TXR\d{11}$/
const ACCOUNT_PREFERENCE_STEP = 2

type ApplicationPageProps = {
  params: Promise<{ applicationId: string }>
}

export default async function ApplicationPage({ params }: ApplicationPageProps) {
  const { applicationId: rawApplicationId } = await params
  const applicationId = rawApplicationId.toUpperCase()

  if (!APPLICATION_ID_PATTERN.test(applicationId)) {
    notFound()
  }

  const application = await (await getApplicationsCollection()).findOne(
    { application_id: applicationId },
    {
      projection: {
        application_id: 1,
        email: 1,
        email_verified_at: 1,
        account_types: 1,
        purpose: 1,
        current_step: 1,
      },
    },
  )

  if (!application) {
    notFound()
  }

  const isVerified = application.email_verified_at !== null
  const currentStep = isVerified ? Math.max(application.current_step ?? 1, ACCOUNT_PREFERENCE_STEP) : 1

  return (
    <OnboardingShell currentStep={currentStep} applicationId={application.application_id}>
      {!isVerified && (
        <VerifyEmailCard
          applicationId={application.application_id}
          maskedEmail={maskEmail(application.email)}
        />
      )}

      {isVerified && currentStep === ACCOUNT_PREFERENCE_STEP && (
        <AccountPreferenceCard
          applicationId={application.application_id}
          initialAccountTypes={application.account_types}
          initialPurpose={application.purpose ?? ''}
        />
      )}

      {isVerified && currentStep > ACCOUNT_PREFERENCE_STEP && (
        <ApplicationStepContent applicationId={application.application_id} currentStep={currentStep} />
      )}
    </OnboardingShell>
  )
}
