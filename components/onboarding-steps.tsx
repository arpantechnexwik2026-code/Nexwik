import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const ONBOARDING_STEPS = [
  'Enter Your Email Address',
  'Account Preference',
  'Basic Information',
  'Company Information',
  "Director's Information",
  'Security & Compliance',
  'Business Details',
  'Document For KYC Verification',
  'Upload Cancelled Cheque',
  'Upload Agreement',
  'BR',
  'Declaration',
  'Agreement',
  'Review',
  'Final Submit',
]

type OnboardingStepsProps = {
  currentStep: number
}

export function OnboardingSteps({ currentStep }: OnboardingStepsProps) {
  return (
    <nav aria-label="Application progress" className="min-w-0">
      <ol className="relative flex gap-4 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
        {ONBOARDING_STEPS.map((label, index) => {
          const stepNumber = index + 1
          const isCurrent = stepNumber === currentStep
          const isCompleted = stepNumber < currentStep
          const isCoveredByIndicator = stepNumber === currentStep || stepNumber === currentStep - 1
          const hasLineToNext = index < ONBOARDING_STEPS.length - 1 && !isCoveredByIndicator

          return (
            <li
              key={label}
              aria-current={isCurrent ? 'step' : undefined}
              className="relative flex w-24 shrink-0 flex-col items-center gap-2 text-center lg:h-16 lg:w-auto lg:flex-row lg:gap-4 lg:text-left"
            >
              {isCurrent && (
                <svg
                  key={currentStep}
                  aria-hidden="true"
                  viewBox="0 0 56 100"
                  fill="none"
                  className="pointer-events-none absolute -top-6 left-0 hidden h-25 w-14 overflow-visible lg:block"
                >
                  <path
                    pathLength={1}
                    d="M20 0C20 22 46 28 46 56C46 80 20 78 20 100"
                    className="animate-connector-draw stroke-brand"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              {hasLineToNext && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-13 left-5 hidden h-6 w-0.5 -translate-x-1/2 lg:block',
                    isCompleted ? 'bg-brand' : 'bg-border',
                  )}
                />
              )}
              <span
                className={cn(
                  'relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                  isCurrent || isCompleted
                    ? 'border-brand bg-brand text-white'
                    : 'border-border bg-card text-muted-foreground',
                  isCurrent && 'shadow-md',
                )}
              >
                {isCompleted ? <Check className="size-5" strokeWidth={2.5} aria-hidden="true" /> : stepNumber}
              </span>
              <span
                className={cn(
                  'text-xs leading-snug font-medium transition-colors lg:text-base',
                  isCurrent && 'font-semibold text-brand',
                  isCompleted && 'text-foreground',
                  !isCurrent && !isCompleted && 'text-muted-foreground',
                )}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
