export const ACCOUNT_TYPES = [
  'Payout',
  'Payin',
  'PayinINC',
  'Verification Services',
  'Connected Banking',
] as const

export type AccountType = (typeof ACCOUNT_TYPES)[number]

export const PURPOSE_MIN_LENGTH = 100
export const PURPOSE_MAX_LENGTH = 2000

export function isAccountType(value: string): value is AccountType {
  return (ACCOUNT_TYPES as readonly string[]).includes(value)
}
