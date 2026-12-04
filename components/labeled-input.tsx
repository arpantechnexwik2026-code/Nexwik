import type { LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type LabeledInputProps = ComponentProps<'input'> & {
  label: string
  icon: LucideIcon
}

export function LabeledInput({ label, icon: Icon, id, className, ...inputProps }: LabeledInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          id={id}
          className={cn(
            'h-11 w-full rounded-lg border border-border bg-card pr-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
            className,
          )}
          {...inputProps}
        />
      </div>
    </div>
  )
}
