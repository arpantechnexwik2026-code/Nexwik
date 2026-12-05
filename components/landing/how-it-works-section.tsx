import { BadgeCheck, CheckCheck, UploadCloud, Wallet } from 'lucide-react'
import { Reveal } from './reveal'

const steps = [
  {
    icon: Wallet,
    title: 'Add funds',
    body: 'Load your Edge wallet from your current account. Your balance is visible at all times.',
  },
  {
    icon: UploadCloud,
    title: 'Add beneficiaries',
    body: 'Enter one payee or upload a sheet with thousands. Bank details are checked before you pay.',
  },
  {
    icon: CheckCheck,
    title: 'Approve',
    body: 'A second person reviews and approves the batch, so no payment leaves without sign-off.',
  },
  {
    icon: BadgeCheck,
    title: 'Money delivered',
    body: 'Funds reach the account in seconds and every payee gets a confirmation with the UTR.',
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-card px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">How it works</p>
          <h2 id="how-title" className="text-4xl font-bold tracking-tight text-balance text-card-foreground md:text-5xl">
            From wallet to bank account in four steps.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            No bank portals, no cheques, no waiting for the next working day.
          </p>
        </Reveal>

        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="flow-line absolute top-7 right-[12.5%] left-[12.5%] hidden h-0.5 origin-left bg-brand/30 lg:block"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map(({ icon: Icon, title, body }, index) => (
              <li
                key={title}
                className="flow-step relative flex flex-col items-start gap-4 lg:items-center lg:text-center"
                style={{ transitionDelay: `${300 + index * 200}ms` }}
              >
                <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-brand text-primary-foreground shadow-lg ring-8 ring-card">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span className="text-xs font-semibold tracking-widest text-brand uppercase">Step {index + 1}</span>
                <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
                <p className="leading-relaxed text-pretty text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
