import { EmailStepCard } from '@/components/email-step-card'
import { OnboardingShell } from '@/components/onboarding-shell'

type HomePageProps = {
  searchParams: Promise<{ verification?: string }>
}

export default async function Page({ searchParams }: HomePageProps) {
  const { verification } = await searchParams

  return (
    <OnboardingShell currentStep={1}>
      {verification === 'invalid' && (
        <p
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-card px-6 py-4 text-sm text-destructive shadow-sm"
        >
          This verification link is invalid or has expired. Start again with your email, or continue
          with your Application ID.
        </p>
      )}
      <EmailStepCard />
    </OnboardingShell>
  )
}
