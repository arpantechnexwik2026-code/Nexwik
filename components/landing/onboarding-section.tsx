import { Reveal } from './reveal'
import { GetStartedButton } from './get-started-button'

const steps = [
  { title: 'Enter your email address', body: 'Start an application or resume one with your ID.' },
  { title: 'Account preference', body: 'Choose the account type that fits your business.' },
  { title: 'Basic information', body: 'Tell us who is setting up the account.' },
  { title: 'Company information', body: 'Registered name, PAN, GST and address.' },
  { title: "Director's information", body: 'Details of the directors or partners.' },
  { title: 'Security & compliance', body: 'Set approval rules and confirm declarations.' },
  { title: 'Business details', body: 'Expected volumes and how you plan to use payouts.' },
  { title: 'Documents for KYC', body: 'Upload documents and submit for verification.' },
]

export function OnboardingSection() {
  return (
    <section
      id="onboarding"
      aria-labelledby="onboarding-title"
      className="bg-hero px-4 py-24 text-hero-foreground md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <p className="text-sm font-semibold tracking-widest text-hero-accent uppercase">Onboarding</p>
          <h2 id="onboarding-title" className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            Open your business account in 8 simple steps.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-hero-foreground/75">
            Fully digital KYC with no branch visits. Save your progress at any step and continue later with your
            application ID.
          </p>
          <div>
            <GetStartedButton size="large" />
          </div>
        </Reveal>

        <ol className="relative flex flex-col gap-2">
          <span
            aria-hidden="true"
            className="animate-timeline-grow absolute top-6 bottom-6 left-6 w-px origin-top bg-hero-accent/40"
          />
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 70}
              className="group relative flex items-start gap-5 rounded-2xl p-3 transition-colors hover:bg-hero-foreground/5"
            >
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-hero-accent/50 bg-hero font-semibold text-hero-accent transition-colors group-hover:bg-hero-accent group-hover:text-hero">
                {index + 1}
              </span>
              <div className="flex flex-col gap-1 pt-2">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="leading-relaxed text-hero-foreground/65">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
