import { Briefcase, HandCoins, Receipt, ShoppingBag, Truck, Undo2 } from 'lucide-react'
import { Reveal } from './reveal'

const useCases = [
  {
    icon: Truck,
    title: 'Vendor & supplier payments',
    body: 'Clear invoices on time, every time, and keep supply chains moving.',
  },
  {
    icon: Briefcase,
    title: 'Salaries & reimbursements',
    body: 'Pay your whole team on payday, including contract and gig workers.',
  },
  {
    icon: Undo2,
    title: 'Customer refunds',
    body: 'Return money to customers within minutes, not after a week of follow-ups.',
  },
  {
    icon: HandCoins,
    title: 'Commissions & incentives',
    body: 'Reward agents, partners and distributors the moment targets are hit.',
  },
  {
    icon: ShoppingBag,
    title: 'Marketplace settlements',
    body: 'Split and settle earnings to every seller on your platform automatically.',
  },
  {
    icon: Receipt,
    title: 'Claims & loan disbursals',
    body: 'Disburse insurance claims and loans directly to verified bank accounts.',
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-title" className="bg-background px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">Use cases</p>
          <h2 id="use-cases-title" className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
            Built for every way your business pays.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Whether you send ten payments a month or ten thousand a day, Edge handles it the same way: fast, tracked and
            approved.
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {useCases.map(({ icon: Icon, title, body }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 70}
              className="group flex gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-transform duration-300 group-hover:scale-110">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold text-card-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
