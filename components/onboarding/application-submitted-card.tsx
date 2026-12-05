type ApplicationSubmittedCardProps = {
  applicationId: string
}

export function ApplicationSubmittedCard({ applicationId }: ApplicationSubmittedCardProps) {
  return (
    <section
      aria-labelledby="application-submitted-title"
      className="flex flex-col gap-4 rounded-2xl bg-card p-6 shadow-sm md:p-10"
    >
      <h2 id="application-submitted-title" className="text-xl font-semibold text-foreground md:text-2xl">
        Application submitted
      </h2>
      <p className="leading-relaxed text-muted-foreground">
        Thank you. Your application{' '}
        <span className="font-semibold text-foreground">{applicationId}</span> is now with our
        verification team. We will contact you at your registered email once the review is complete.
      </p>
    </section>
  )
}
