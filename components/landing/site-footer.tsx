import { Mail, MapPin, Phone } from 'lucide-react'
import Link from '@/components/navigation-link'
import { EdgeLogo } from './edge-logo'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Onboarding', href: '#onboarding' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Use cases', href: '#use-cases' },
      { label: 'Security', href: '#security' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Sign up as a Customer', href: '/signup' },
      { label: 'Continue application', href: '/signup' },
      { label: 'Log in', href: '/signup' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms of service', href: '#' },
      { label: 'Grievance redressal', href: '#' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-hero px-4 pt-20 pb-10 text-hero-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <EdgeLogo />
            <p className="max-w-sm leading-relaxed text-hero-foreground/65">
              Payouts, without the chaos. Instant transfers, bulk payouts and bank-grade security for Indian
              businesses.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-hero-foreground/75">
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="size-4 text-hero-accent" />
                <a href="mailto:support@trexoedge.com" className="hover:text-hero-accent">
                  support@trexoedge.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="size-4 text-hero-accent" />
                <a href="tel:+911800000000" className="hover:text-hero-accent">
                  1800 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin aria-hidden="true" className="size-4 text-hero-accent" />
                India
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <h2 className="text-sm font-semibold tracking-widest text-hero-accent uppercase">{column.title}</h2>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-hero-foreground/75 transition-colors hover:text-hero-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-hero-foreground/10 pt-8 text-sm text-hero-foreground/55 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Trexo Edge. All rights reserved.</p>
          <p>Banking services are provided by our partner banks.</p>
        </div>
      </div>
    </footer>
  )
}
