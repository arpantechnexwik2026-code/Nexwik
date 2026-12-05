import { useState } from 'react'
import type { FieldErrors } from '@/lib/onboarding'

export function useStepForm<T extends object>(
  initialValues: T,
  validate: (values: T) => FieldErrors<T>,
) {
  const [values, setValues] = useState<T>(initialValues)
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const errors = validate(values)

  function setField<K extends keyof T>(field: K, value: T[K]) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function touchField(field: keyof T) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  return {
    values,
    errors,
    setField,
    touchField,
    errorFor: (field: keyof T) => (touched[field] ? errors[field] : undefined),
    isValid: Object.keys(errors).length === 0,
  }
}
