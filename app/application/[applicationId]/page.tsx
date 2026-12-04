import { notFound } from 'next/navigation'
import { AccountPreferenceCard } from '@/components/account-preference-card'
import { OnboardingShell } from '@/components/onboarding-shell'
import { VerifyEmailCard } from '@/components/verify-email-card'
import { maskEmail } from '@/lib/application-state'
import { getApplicationsCollection } from '@/lib/db'

const APPLICATION_ID_PATTERN = /^TXR\d{11}$/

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
      },
    },
  )

  if (!application) {
    notFound()
  }

  const isVerified = application.email_verified_at !== null

  return (
    <OnboardingShell
      currentStep={isVerified ? 2 : 1}
      applicationId={application.application_id}
    >
      {isVerified ? (
        <AccountPreferenceCard
          applicationId={application.application_id}
          initialAccountTypes={application.account_types}
          initialPurpose={application.purpose ?? ''}
        />
      ) : (
        <VerifyEmailCard
          applicationId={application.application_id}
          maskedEmail={maskEmail(application.email)}
        />
      )}
    </OnboardingShell>
  )
}
