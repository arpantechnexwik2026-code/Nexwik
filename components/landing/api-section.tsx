import { Check } from 'lucide-react'
import { Reveal } from './reveal'

const points = [
  'REST APIs with sandbox and live keys',
  'Signed webhooks for every status change',
  'Idempotent requests, safe to retry',
  'Plugins for Tally, Zoho and custom ERPs',
]

export function ApiSection() {
  return (
    <section id="developers" aria-labelledby="api-title" className="bg-background px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-6">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">Developers</p>
          <h2 id="api-title" className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
            Go live with a single API call.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Plug Edge into your product, ERP or marketplace. Clean docs and predictable responses mean your team
            ships in days.
          </p>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-brand text-primary-foreground">
                  <Check aria-hidden="true" className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="overflow-hidden rounded-3xl bg-primary shadow-2xl">
          <div className="flex items-center gap-2 border-b border-primary-foreground/10 px-5 py-4">
            <span className="size-3 rounded-full bg-primary-foreground/20" />
            <span className="size-3 rounded-full bg-primary-foreground/20" />
            <span className="size-3 rounded-full bg-primary-foreground/20" />
            <span className="ml-3 font-mono text-xs text-primary-foreground/60">POST /v1/payouts</span>
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-primary-foreground/85">
            <code>
              <span className="text-accent-teal">curl</span> https://api.trexoedge.com/v1/payouts \{'\n'}
              {'  '}-H <span className="text-hero-accent">{'"Authorization: Bearer sk_live_..."'}</span> \{'\n'}
              {'  '}-d <span className="text-hero-accent">{"'{"}</span>{'\n'}
              {'    '}<span className="text-hero-accent">{'"amount": 248000,'}</span>{'\n'}
              {'    '}<span className="text-hero-accent">{'"mode": "IMPS",'}</span>{'\n'}
              {'    '}<span className="text-hero-accent">{'"account": "125XXXXXX1232",'}</span>{'\n'}
              {'    '}<span className="text-hero-accent">{'"ifsc": "HDFC0001234"'}</span>{'\n'}
              {'  '}<span className="text-hero-accent">{"}'"}</span>{'\n\n'}
              <span className="text-primary-foreground/50">{'// Response · 0.4s'}</span>{'\n'}
              {'{ '}<span className="text-accent-teal">{'"status"'}</span>: <span className="text-hero-accent">{'"SUCCESS"'}</span>
              {', '}<span className="text-accent-teal">{'"utr"'}</span>: <span className="text-hero-accent">{'"4122XXXX"'}</span>
              {' }'}
            </code>
          </pre>
        </Reveal>
      </div>
    </section>
  )
}
