import { ContinueApplicationForm } from '@/components/continue-application-form'
import { StartApplicationForm } from '@/components/start-application-form'

function OrDivider() {
  return (
    <p className="flex items-center gap-3 self-center text-sm font-semibold text-brand">
      <span aria-hidden="true" className="h-px w-10 bg-border" />
      OR
      <span aria-hidden="true" className="h-px w-10 bg-border" />
    </p>
  )
}

export function EmailStepCard() {
  return (
    <section
      aria-labelledby="step-one-title"
      className="flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-sm md:p-10"
    >
      <h2 id="step-one-title" className="text-xl font-semibold text-foreground md:text-2xl">
        Step 1 : Enter your email address
      </h2>

      <div className="flex flex-col gap-8">
        <p className="leading-relaxed text-muted-foreground">
          To get started with your bank account, please fill out the form below. We will use the
          information you provide to create your account securely and ensure you can access all our
          services.
        </p>

        <div className="grid gap-6 rounded-xl border border-border p-6 md:grid-cols-[1fr_auto_1fr] md:p-8">
          <StartApplicationForm />
          <OrDivider />
          <ContinueApplicationForm />
        </div>
      </div>
    </section>
  )
}
