import Link from '@/components/navigation-link'

export function EdgeLogo() {
  return (
    <Link href="/" aria-label="Edge by Trexo, home" className="flex items-center gap-3">
      <span aria-hidden="true" className="flex w-11 flex-col gap-1">
        <span className="flex items-center gap-1">
          <span className="h-2.5 w-7 rounded-full bg-hero-accent" />
          <span className="size-2.5 rounded-full bg-hero-accent" />
        </span>
        <span className="h-2.5 w-11 rounded-full bg-hero-accent/80" />
        <span className="h-2.5 w-11 rounded-full bg-accent-teal/80" />
      </span>
      <span className="flex flex-col leading-none text-hero-foreground">
        <span className="text-2xl font-bold tracking-[0.35em] md:text-3xl">EDGE</span>
        <span className="mt-1 pl-1 text-[10px] font-medium tracking-[0.25em] text-hero-foreground/80">
          by TREXO
        </span>
      </span>
    </Link>
  )
}
