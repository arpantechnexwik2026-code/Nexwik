import Image from 'next/image'
import { EmailStepCard } from '@/components/email-step-card'
import { OnboardingSteps } from '@/components/onboarding-steps'
import { WelcomeHeader } from '@/components/welcome-header'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="flex min-w-0 flex-col gap-6 p-4 sm:p-6 lg:w-72 lg:shrink-0 lg:gap-8 lg:border-r-4 lg:border-brand lg:p-8">
        <div className="w-full max-w-64 rounded-2xl bg-card p-4 shadow-sm">
          <Image
            src="/images/nexwik-logo.jpeg"
            alt="Nexwik logo: Payments, Banking, Fintech, Technology"
            width={1600}
            height={534}
            priority
            sizes="256px"
            className="h-auto w-full"
          />
        </div>
        <OnboardingSteps currentStep={1} />
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-6 p-4 md:p-8">
        <div className="animate-fade-up">
          <WelcomeHeader />
        </div>
        <div className="animate-fade-up [animation-delay:150ms]">
          <EmailStepCard />
        </div>
      </main>
    </div>
  )
}
