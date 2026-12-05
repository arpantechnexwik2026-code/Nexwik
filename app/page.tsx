import { LandingHero } from '@/components/landing/landing-hero'
import { SiteHeader } from '@/components/landing/site-header'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-hero">
      <SiteHeader />
      <main>
        <LandingHero />
      </main>
    </div>
  )
}
