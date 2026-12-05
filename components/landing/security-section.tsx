import { Eye, FileLock2, Fingerprint, Network, ScrollText, UsersRound } from 'lucide-react'
import { Reveal } from './reveal'

const safeguards = [
  { icon: UsersRound, title: 'Maker-checker approvals', body: 'One person creates a payout, another approves it.' },
  { icon: Fingerprint, title: 'Two-factor login', body: 'OTP verification on every sign-in and approval.' },
  { icon: Network, title: 'IP whitelisting', body: 'Allow access only from your office network.' },
  { icon: FileLock2, title: 'Encrypted data', body: 'Your details are encrypted in storage and in transit.' },
  { icon: ScrollText, title: 'Full audit trail', body: 'Every action is logged with who, what and when.' },
  { icon: Eye, title: 'Role-based access', body: 'Give finance, ops and owners only what they need.' },
]

export function SecuritySection() {
  return (
    <section id="security" aria-labelledby="security-title" className="bg-hero px-4 py-24 text-hero-foreground md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-semibold tracking-widest text-hero-accent uppercase">Security</p>
          <h2 id="security-title" className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            Your money, protected at every step.
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-hero-foreground/75">
            Funds are held with regulated partner banks, and every payout passes through controls you set.
          </p>
        </Reveal>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-hero-foreground/10 bg-hero-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {safeguards.map(({ icon: Icon, title, body }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 80}
              className="group flex flex-col gap-3 bg-hero p-8 transition-colors duration-300 hover:bg-hero-foreground/5"
            >
              <Icon
                aria-hidden="true"
                className="size-7 text-hero-accent transition-transform duration-300 group-hover:-translate-y-1"
              />
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-hero-foreground/65">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
