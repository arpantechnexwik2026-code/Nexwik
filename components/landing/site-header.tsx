import Link from '@/components/navigation-link'
import { EdgeLogo } from './edge-logo'
import { GetStartedButton } from './get-started-button'

export function SiteHeader() {
  return (
    <header className="animate-header-drop fixed inset-x-0 top-0 z-40 px-2 md:px-2">
      <div className="mx-auto flex items-center justify-between rounded-b-3xl bg-hero-glass/60 px-5 py-4 backdrop-blur-md md:px-16 lg:px-24">
        <EdgeLogo />
        <nav aria-label="Account" className="flex items-center gap-4 md:gap-10">
          <Link
            href="/signup"
            className="text-sm font-semibold text-hero-foreground transition-opacity hover:opacity-80 md:text-lg"
          >
            Log In
          </Link>
          <GetStartedButton />
        </nav>
      </div>
    </header>
  )
}
