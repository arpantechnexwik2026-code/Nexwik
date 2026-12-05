import { ApiSection } from '@/components/landing/api-section'
import { CtaSection } from '@/components/landing/cta-section'
import { FaqSection } from '@/components/landing/faq-section'
import { FeaturesSection } from '@/components/landing/features-section'
import { LandingHero } from '@/components/landing/landing-hero'
import { OnboardingSection } from '@/components/landing/onboarding-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-hero">
      <SiteHeader />
      <main>
        <LandingHero />
        <FeaturesSection />
        <OnboardingSection />
        <ApiSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}
