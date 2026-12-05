import { CtaSection } from '@/components/landing/cta-section'
import { FaqSection } from '@/components/landing/faq-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { HowItWorksSection } from '@/components/landing/how-it-works-section'
import { LandingHero } from '@/components/landing/landing-hero'
import { OnboardingSection } from '@/components/landing/onboarding-section'
import { PayoutModesSection } from '@/components/landing/payout-modes-section'
import { SecuritySection } from '@/components/landing/security-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'
import { UseCasesSection } from '@/components/landing/use-cases-section'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-hero">
      <SiteHeader />
      <main>
        <LandingHero />
        <FeaturesSection />
        <HowItWorksSection />
        <OnboardingSection />
        <UseCasesSection />
        <PayoutModesSection />
        <SecuritySection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}
