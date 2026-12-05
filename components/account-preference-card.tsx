'use client'

import { useActionState, useState } from 'react'
import { saveAccountPreference } from '@/app/actions/application'
import { FormMessage } from '@/components/form-message'
import { PendingFormOverlay } from '@/components/loading-overlay'
import { Button } from '@/components/ui/button'
import {
  ACCOUNT_TYPES,
  type AccountType,
  PURPOSE_MAX_LENGTH,
  PURPOSE_MIN_LENGTH,
  isAccountType,
} from '@/lib/account-preferences'
import { initialApplicationFormState } from '@/lib/application-state'
import { cn } from '@/lib/utils'

type AccountPreferenceCardProps = {
  applicationId: string
  initialAccountTypes: string[]
  initialPurpose: string
}

export function AccountPreferenceCard({
  applicationId,
  initialAccountTypes,
  initialPurpose,
}: AccountPreferenceCardProps) {
  const [selectedTypes, setSelectedTypes] = useState<AccountType[]>(() =>
    initialAccountTypes.filter(isAccountType),
  )
  const [purpose, setPurpose] = useState(initialPurpose)
  const [state, formAction, isPending] = useActionState(
    saveAccountPreference,
    initialApplicationFormState,
  )

  const trimmedPurpose = purpose.trim()
  const remainingCharacters = Math.max(PURPOSE_MIN_LENGTH - trimmedPurpose.length, 0)
  const hasAccountType = selectedTypes.length > 0
  const isComplete = hasAccountType && remainingCharacters === 0
  const allSelected = selectedTypes.length === ACCOUNT_TYPES.length

  function toggleAccountType(type: AccountType) {
    setSelectedTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type],
    )
  }

  function toggleAllAccountTypes(checked: boolean) {
    setSelectedTypes(checked ? [...ACCOUNT_TYPES] : [])
  }

  return (
    <section
      aria-labelledby="account-preference-title"
      className="flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-sm md:p-10"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h2 id="account-preference-title" className="text-xl font-semibold text-foreground md:text-2xl">
          Step 2 : Account preferences
        </h2>
        <p className="text-sm text-muted-foreground">
          Note<span className="text-destructive">*</span> : All fields in this form are mandatory.
        </p>
      </div>

      <form action={formAction} className="flex flex-col gap-8">
        <PendingFormOverlay />
        <input type="hidden" name="applicationId" value={applicationId} />

        <fieldset className="flex flex-col gap-4">
          <legend className="text-base font-semibold text-foreground">
            Account Type <span className="text-destructive">*</span>
          </legend>

          <div className="flex flex-wrap gap-3">
            {ACCOUNT_TYPES.map((type) => {
              const isChecked = selectedTypes.includes(type)

              return (
                <label
                  key={type}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
                    isChecked
                      ? 'border-brand bg-brand/10 text-foreground'
                      : 'border-border text-muted-foreground hover:border-brand',
                  )}
                >
                  <input
                    type="checkbox"
                    name="accountTypes"
                    value={type}
                    checked={isChecked}
                    onChange={() => toggleAccountType(type)}
                    className="size-4 accent-brand"
                  />
                  {type}
                </label>
              )
            })}

            <label
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors',
                allSelected
                  ? 'border-brand bg-brand/10 text-foreground'
                  : 'border-border text-muted-foreground hover:border-brand',
              )}
            >
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(event) => toggleAllAccountTypes(event.target.checked)}
                className="size-4 accent-brand"
              />
              All
            </label>
          </div>

          {!hasAccountType && (
            <p className="text-sm text-destructive">Please select at least one account type</p>
          )}
        </fieldset>

        <div className="flex flex-col gap-3">
          <label htmlFor="purpose" className="text-base font-semibold text-foreground">
            Purpose of Account <span className="text-destructive">*</span>
          </label>
          <textarea
            id="purpose"
            name="purpose"
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
            maxLength={PURPOSE_MAX_LENGTH}
            rows={6}
            placeholder={`Please describe the purpose of this account (minimum ${PURPOSE_MIN_LENGTH} characters)`}
            aria-describedby="purpose-status"
            aria-invalid={remainingCharacters > 0}
            className="min-h-40 w-full resize-y rounded-xl border border-input bg-background px-4 py-3 leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          <div id="purpose-status" className="flex flex-col gap-1 sm:flex-row sm:justify-between">
            {remainingCharacters > 0 && (
              <p className="text-sm text-destructive">
                Purpose must be at least {PURPOSE_MIN_LENGTH} characters long
              </p>
            )}
            <p
              className={cn(
                'text-sm sm:ml-auto',
                remainingCharacters > 0 ? 'text-destructive' : 'text-muted-foreground',
              )}
            >
              {remainingCharacters > 0
                ? `${remainingCharacters} characters remaining`
                : 'Minimum length reached'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <FormMessage state={state} />
          <Button
            type="submit"
            disabled={!isComplete || isPending}
            className="h-11 px-8 sm:ml-auto"
          >
            {isPending ? 'Saving...' : 'Next Step'}
          </Button>
        </div>
      </form>
    </section>
  )
}
