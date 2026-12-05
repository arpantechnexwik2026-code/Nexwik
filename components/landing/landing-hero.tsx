import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { FloatingCards } from './floating-cards'

export function LandingHero() {
  return (
    <section className="hero-gradient relative overflow-hidden px-4 pt-36 md:pt-48">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <h1
          className="animate-fade-up text-5xl font-bold tracking-tight text-balance text-hero-foreground md:text-6xl lg:text-7xl xl:text-8xl"
          style={{ animationDelay: '0.15s' }}
        >
          Payouts, without the <span className="text-hero-accent">chaos.</span>
        </h1>

        <p
          className="animate-fade-up max-w-4xl text-lg leading-relaxed text-pretty text-hero-foreground/90 md:text-2xl"
          style={{ animationDelay: '0.3s' }}
        >
          Experience the next generation of financial transactions.
          <br className="hidden md:block" /> Instant payouts, bank-grade security, and seamless
          integration for your business.
        </p>

        <Link
          href="/signup"
          className="animate-fade-up group mt-6 inline-flex items-center gap-3 rounded-2xl border border-hero-foreground/70 px-8 py-4 text-lg font-medium text-hero-foreground transition-colors hover:bg-hero-foreground/10"
          style={{ animationDelay: '0.45s' }}
        >
          Book a Demo
          <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl pb-16 md:mt-24">
        <div className="animate-laptop-rise mix-blend-multiply" style={{ animationDelay: '0.6s' }}>
          <Image
            src="/images/dashboard-laptop.png"
            alt="Edge payouts dashboard showing total, successful, pending and failed transactions"
            width={1376}
            height={768}
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            className="mx-auto w-full max-w-4xl"
          />
        </div>
        <FloatingCards />
      </div>
    </section>
  )
}
