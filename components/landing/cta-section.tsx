import { Reveal } from './reveal'
import { GetStartedButton } from './get-started-button'

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="bg-background px-4 pb-24">
      <Reveal className="cta-glow mx-auto flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-hero px-6 py-16 text-center text-hero-foreground md:py-24">
        <h2 id="cta-title" className="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          Ready to make payouts <span className="text-hero-accent">effortless?</span>
        </h2>
        <p className="max-w-xl text-lg leading-relaxed text-pretty text-hero-foreground/75">
          Open your Edge account today. Fully digital onboarding, no paperwork at the branch.
        </p>
        <GetStartedButton size="large" />
      </Reveal>
    </section>
  )
}
