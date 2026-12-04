type WelcomeHeaderProps = {
  applicationId?: string
}

export function WelcomeHeader({ applicationId }: WelcomeHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 rounded-2xl bg-card px-6 py-5 shadow-sm">
      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold text-foreground md:text-xl">Welcome To Trexo Edge</h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>
      <p className="shrink-0 text-lg font-semibold text-brand">
        {applicationId ? `Customer (${applicationId})` : 'Customer'}
      </p>
    </header>
  )
}
