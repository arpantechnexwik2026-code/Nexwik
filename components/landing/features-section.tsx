import { FileSpreadsheet, Gauge, Landmark, LineChart, RefreshCcw, ShieldCheck } from 'lucide-react'
import { Reveal } from './reveal'

const features = [
  {
    icon: Gauge,
    title: 'Instant payouts',
    body: 'Send money to any Indian bank account over IMPS, NEFT or RTGS, around the clock.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Bulk payouts',
    body: 'Upload a single CSV with thousands of beneficiaries and release them in one approval.',
  },
  {
    icon: Landmark,
    title: 'Virtual accounts',
    body: 'Dedicated account numbers for every customer or vendor, matched automatically.',
  },
  {
    icon: LineChart,
    title: 'Live tracking',
    body: 'Watch each transfer move from initiated to successful with real-time status updates.',
  },
  {
    icon: RefreshCcw,
    title: 'Auto reconciliation',
    body: 'Every credit and debit is tagged, so month-end closing takes minutes, not days.',
  },
  {
    icon: ShieldCheck,
    title: 'Bank-grade security',
    body: 'Maker-checker approvals, IP whitelisting and encrypted data on every request.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-background px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">Platform</p>
          <h2 id="features-title" className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
            One dashboard for every rupee that leaves your business.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Edge replaces spreadsheets, bank portals and manual follow-ups with a single, fast payouts workflow.
          </p>
        </Reveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 80}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-primary-foreground">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
