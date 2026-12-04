import type { ApplicationFormState } from '@/lib/application-state'
import { cn } from '@/lib/utils'

type FormMessageProps = {
  state: ApplicationFormState
}

export function FormMessage({ state }: FormMessageProps) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        'min-h-5 text-sm leading-relaxed',
        state.status === 'success' && 'text-brand',
        state.status === 'error' && 'text-destructive',
      )}
    >
      {state.message}
    </p>
  )
}
