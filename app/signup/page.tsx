import type { Metadata } from 'next'
import { EmailStepCard } from '@/components/email-step-card'
import { OnboardingShell } from '@/components/onboarding-shell'

export const metadata: Metadata = {
  title: 'Sign up as a Customer | Trexo Edge',
  description:
    'Start or continue your Trexo Edge account application online. Enter your email or Application ID to begin.',
}

type SignupPageProps = {
  searchParams: Promise<{ verification?: string }>
}

export default async function SignupPage({ searchParams }: SignupPageProps) {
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
