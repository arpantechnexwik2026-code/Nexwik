export type ApplicationFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export const initialApplicationFormState: ApplicationFormState = {
  status: 'idle',
  message: '',
}

export function maskEmail(email: string) {
  const [localPart, domain] = email.split('@')
  const hidden = '*'.repeat(Math.max(localPart.length - 1, 3))
  return `${localPart.charAt(0)}${hidden}@${domain}`
}
