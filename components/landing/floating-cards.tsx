export function FloatingCards() {
  return (
    <>
      <div
        className="animate-card-in absolute bottom-24 left-4 hidden w-72 md:block lg:w-80"
        style={{ animationDelay: '1s' }}
      >
        <div className="animate-float flex flex-col gap-4 rounded-2xl bg-card p-6 text-card-foreground shadow-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            BULK PAYOUT INTERFACE
          </p>
          <div className="flex flex-col gap-1 rounded-xl border border-brand/30 bg-brand/5 px-4 py-3">
            <p className="text-sm font-bold tracking-wider text-brand">UPLOAD SUCCESSFUL</p>
            <p className="text-xs text-muted-foreground">5,000 payouts processed</p>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total Amount</span>
            <span className="font-bold">₹1,25,00,000</span>
          </div>
        </div>
      </div>

      <div
        className="animate-card-in absolute right-4 bottom-32 hidden w-72 md:block lg:w-80"
        style={{ animationDelay: '1.2s' }}
      >
        <div
          className="animate-float flex flex-col gap-4 rounded-2xl bg-card p-6 text-card-foreground shadow-2xl"
          style={{ animationDelay: '-2s' }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            LIVE PAYOUT STATUS
          </p>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-3 py-1.5 text-sm font-medium text-brand">
            <span className="relative flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand/60" />
              <span className="relative inline-flex size-3 rounded-full bg-brand" />
            </span>
            Transfer Successful
          </span>
          <p className="text-3xl font-bold">₹2,48,000</p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="animate-progress-fill h-full rounded-full bg-accent-teal" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Processing time</span>
            <span className="font-semibold text-brand">0.4s</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Beneficiaries</span>
            <span className="font-semibold">1,240</span>
          </div>
        </div>
      </div>
    </>
  )
}
