import { Reveal } from './reveal'

const modes = [
  { name: 'IMPS', speed: 'Instant', availability: '24 x 7, 365 days', limit: 'Up to ₹5 lakh per transfer', best: 'Everyday vendor and refund payments' },
  { name: 'UPI', speed: 'Instant', availability: '24 x 7, 365 days', limit: 'Up to ₹1 lakh per transfer', best: 'Small payouts to individuals' },
  { name: 'NEFT', speed: '30 min', availability: '24 x 7, half-hourly batches', limit: 'No upper limit', best: 'Salaries and scheduled bulk runs' },
  { name: 'RTGS', speed: 'Real time', availability: '24 x 7, 365 days', limit: 'Minimum ₹2 lakh', best: 'High-value supplier payments' },
]

export function PayoutModesSection() {
  return (
    <section id="payout-modes" aria-labelledby="modes-title" className="bg-card px-4 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">Payout modes</p>
          <h2 id="modes-title" className="text-4xl font-bold tracking-tight text-balance text-card-foreground md:text-5xl">
            Every rail, one place.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Pick the right mode for each payment, or let Edge choose the fastest one for you.
          </p>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modes.map((mode, index) => (
            <Reveal
              as="li"
              key={mode.name}
              delay={index * 90}
              className="group flex flex-col gap-5 rounded-3xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold tracking-tight text-foreground">{mode.name}</span>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">{mode.speed}</span>
              </div>
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">Availability</dt>
                  <dd className="font-medium text-foreground">{mode.availability}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">Limit</dt>
                  <dd className="font-medium text-foreground">{mode.limit}</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-t border-border pt-3">
                  <dt className="text-muted-foreground">Best for</dt>
                  <dd className="font-medium text-foreground">{mode.best}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
