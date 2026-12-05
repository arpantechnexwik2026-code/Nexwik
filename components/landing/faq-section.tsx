import { Plus } from 'lucide-react'
import { Reveal } from './reveal'

const faqs = [
  {
    q: 'Who can open an Edge account?',
    a: 'Private limited companies, LLPs, partnerships and proprietorships registered in India can apply.',
  },
  {
    q: 'How long does KYC verification take?',
    a: 'Most applications are reviewed within 24 to 48 working hours once all documents are uploaded.',
  },
  {
    q: 'Can I stop my application and continue later?',
    a: 'Yes. Your progress is saved at every step. Use your application ID to pick up where you left off.',
  },
  {
    q: 'Which payout modes are supported?',
    a: 'IMPS, NEFT, RTGS and UPI, with automatic retries and real-time status for every transfer.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-background px-4 pb-24 md:pb-32">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <Reveal className="flex flex-col gap-4 text-center">
          <p className="text-sm font-semibold tracking-widest text-brand uppercase">FAQ</p>
          <h2 id="faq-title" className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
            Questions, answered.
          </h2>
        </Reveal>
        <div className="flex flex-col gap-3">
          {faqs.map((item, index) => (
            <Reveal key={item.q} delay={index * 80}>
              <details className="faq-item group rounded-2xl border border-border bg-card px-6 py-5 transition-colors open:border-brand/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-card-foreground">
                  {item.q}
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="pt-3 leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
