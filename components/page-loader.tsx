export function PageLoader({ label = 'Loading' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-background"
    >
      <div className="relative size-16">
        <span aria-hidden="true" className="absolute inset-0 rounded-full border-4 border-brand/15" />
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand border-r-brand"
        />
        <span aria-hidden="true" className="absolute inset-4 animate-pulse rounded-full bg-brand/20" />
      </div>
      <p className="text-sm font-medium tracking-wide text-muted-foreground">{label}...</p>
    </div>
  )
}
